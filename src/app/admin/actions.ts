"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import { Tribute } from "@/lib/models/Tribute";
import { verifyPassword } from "@/lib/auth/password";
import { createSession, deleteSession } from "@/lib/auth/session";
import { getAdmin } from "@/lib/auth/dal";
import { deletePhoto } from "@/lib/media";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request";
import { AdminTributeUpdateSchema, LoginSchema, fieldErrors, toParagraphs } from "@/lib/validation";
import type { ActionResult } from "@/lib/types";

export type LoginState = { error?: string; fieldErrors?: Record<string, string>; email?: string } | undefined;

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const parsed = LoginSchema.safeParse({ email, password: formData.get("password") });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error), email };

  const ip = await clientIp();
  const allowed =
    (await rateLimit(`login:ip:${ip}`, 20, 15 * 60)) && (await rateLimit(`login:${parsed.data.email}`, 6, 15 * 60));
  if (!allowed) return { error: "Too many sign-in attempts. Please wait 15 minutes and try again.", email };

  await connectDB();
  const user = await User.findOne({ email: parsed.data.email }).select("+passwordHash");
  const ok = await verifyPassword(parsed.data.password, user?.passwordHash);
  if (!user || !ok) return { error: "That email and password don't match.", email };

  await createSession(user._id.toString());
  await User.updateOne({ _id: user._id }, { lastLoginAt: new Date() });

  const next = String(formData.get("next") ?? "");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}

function refreshPublicPages() {
  revalidatePath("/tributes");
  revalidatePath("/admin");
}

export async function updateTribute(input: unknown): Promise<ActionResult> {
  const admin = await getAdmin();
  if (!admin) return { ok: false, error: "Your session has ended. Please sign in again." };

  const parsed = AdminTributeUpdateSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Check the tribute fields and try again.", fieldErrors: fieldErrors(parsed.error) };
  const { id, status, body, ...fields } = parsed.data;

  await connectDB();
  const update: Record<string, unknown> = { ...fields };
  if (body !== undefined) update.paragraphs = toParagraphs(body);
  if (Object.keys(update).length) update.adminEdited = true;
  if (status) Object.assign(update, { status, reviewedAt: new Date(), reviewedBy: admin.id });
  const res = await Tribute.updateOne({ _id: id }, { $set: update }, { runValidators: true });
  if (!res.matchedCount) return { ok: false, error: "Tribute not found." };

  refreshPublicPages();
  return { ok: true, message: status === "approved" ? "Published." : status === "rejected" ? "Declined." : "Saved." };
}

export async function deleteTribute(id: string): Promise<ActionResult> {
  const admin = await getAdmin();
  if (!admin) return { ok: false, error: "Your session has ended. Please sign in again." };
  if (!/^[a-f\d]{24}$/i.test(id)) return { ok: false, error: "Invalid id." };

  await connectDB();
  const doc = await Tribute.findByIdAndDelete(id).lean();
  if (!doc) return { ok: false, error: "Tribute not found." };
  await deletePhoto(doc.photoId);

  refreshPublicPages();
  return { ok: true, message: "Deleted permanently." };
}
