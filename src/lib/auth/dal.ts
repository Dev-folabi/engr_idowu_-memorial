import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isValidObjectId } from "mongoose";
import { connectDB } from "../db";
import { Session } from "../models/Session";
import { User } from "../models/User";
import { SESSION_COOKIE, decrypt } from "./token";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
}

/**
 * Data Access Layer: the single source of truth for "who is signed in".
 * Verifies the cookie signature AND that the session still exists in MongoDB.
 * Memoised per request with React `cache`.
 */
export const getAdmin = cache(async (): Promise<AdminUser | null> => {
  const payload = await decrypt((await cookies()).get(SESSION_COOKIE)?.value);
  if (!payload || !isValidObjectId(payload.sid)) return null;
  await connectDB();
  const session = await Session.findById(payload.sid).lean();
  if (!session || session.expiresAt.getTime() < Date.now()) return null;
  const user = await User.findById(session.userId).lean();
  if (!user) return null;
  return { id: user._id.toString(), name: user.name, email: user.email };
});

/** Use in admin pages: sends visitors without a valid session to the login page. */
export async function requireAdmin(): Promise<AdminUser> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
