import { NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { Tribute } from "@/lib/models/Tribute";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, isSameOrigin } from "@/lib/request";

/** POST /api/tributes/:id/hold — "Hold this memory" (once per visitor per day). */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  const { id } = await params;
  if (!isValidObjectId(id)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  try {
    const ip = await clientIp();
    const allowed = (await rateLimit(`hold:${ip}`, 100, 60 * 60)) && (await rateLimit(`hold:${ip}:${id}`, 1, 24 * 60 * 60));
    await connectDB();
    const doc = allowed
      ? await Tribute.findOneAndUpdate({ _id: id, status: "approved" }, { $inc: { holds: 1 } }, { new: true }).lean()
      : await Tribute.findOne({ _id: id, status: "approved" }).lean();
    if (!doc) return NextResponse.json({ error: "Not found." }, { status: 404 });
    return NextResponse.json({ holds: doc.holds ?? 0, counted: allowed });
  } catch (err) {
    console.error("[tributes:hold]", err);
    return NextResponse.json({ error: "Please try again." }, { status: 500 });
  }
}
