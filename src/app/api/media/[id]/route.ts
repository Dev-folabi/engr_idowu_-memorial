import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { findPhoto } from "@/lib/media";
import { Tribute } from "@/lib/models/Tribute";
import { getAdmin } from "@/lib/auth/dal";

/**
 * GET /api/media/:id — serves an uploaded photo from GridFS.
 * Public only once its tribute is approved; admins can preview pending photos.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    await connectDB();
    const photo = await findPhoto(id);
    if (!photo) return new NextResponse("Not found", { status: 404 });

    const isPublic = await Tribute.exists({ photoId: photo.file._id, status: "approved" });
    if (!isPublic && !(await getAdmin())) return new NextResponse("Not found", { status: 404 });

    return new NextResponse(Readable.toWeb(photo.stream()) as ReadableStream, {
      headers: {
        "Content-Type": photo.contentType,
        "Content-Length": String(photo.file.length),
        "Cache-Control": isPublic ? "public, max-age=86400, stale-while-revalidate=604800" : "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    console.error("[media:get]", err);
    return new NextResponse("Error", { status: 500 });
  }
}
