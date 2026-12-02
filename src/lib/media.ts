import "server-only";
import mongoose from "mongoose";
import { connectDB } from "./db";

/**
 * Photos are stored in MongoDB GridFS (bucket "photos"), so the app needs no
 * external storage service and works on any host, including serverless.
 */
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

const SIGNATURES: { type: string; test: (b: Buffer) => boolean }[] = [
  { type: "image/jpeg", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { type: "image/png", test: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  { type: "image/webp", test: (b) => b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP" },
  { type: "image/gif", test: (b) => b.subarray(0, 6).toString() === "GIF87a" || b.subarray(0, 6).toString() === "GIF89a" },
];

/** Detects the real image type from the file's bytes (never trusts the browser). */
export function sniffImageType(buf: Buffer): string | null {
  return SIGNATURES.find((s) => s.test(buf))?.type ?? null;
}

async function bucket() {
  const conn = await connectDB();
  return new mongoose.mongo.GridFSBucket(conn.connection.db!, { bucketName: "photos" });
}

export async function savePhoto(buf: Buffer, contentType: string, filename: string) {
  const b = await bucket();
  return new Promise<mongoose.Types.ObjectId>((resolve, reject) => {
    const upload = b.openUploadStream(filename.slice(0, 120), { metadata: { contentType } });
    upload.on("error", reject);
    upload.on("finish", () => resolve(upload.id as mongoose.Types.ObjectId));
    upload.end(buf);
  });
}

export async function findPhoto(id: string) {
  if (!mongoose.isValidObjectId(id)) return null;
  const b = await bucket();
  const _id = new mongoose.Types.ObjectId(id);
  const [file] = await b.find({ _id }).limit(1).toArray();
  if (!file) return null;
  return {
    file,
    contentType: (file.metadata?.contentType as string) ?? "application/octet-stream",
    stream: () => b.openDownloadStream(_id),
  };
}

export async function deletePhoto(id: mongoose.Types.ObjectId | null | undefined) {
  if (!id) return;
  const b = await bucket();
  await b.delete(id).catch(() => undefined);
}
