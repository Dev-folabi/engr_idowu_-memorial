import "server-only";
import { connectDB } from "./db";
import { RateLimit } from "./models/RateLimit";

/**
 * Fixed-window rate limit stored in MongoDB, so it works across server instances
 * and serverless functions. Returns true when the request is allowed.
 */
export async function rateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  await connectDB();
  const now = new Date();
  const fresh = new Date(now.getTime() + windowSeconds * 1000);
  const doc = await RateLimit.collection.findOneAndUpdate(
    { key },
    [
      {
        $set: {
          count: { $cond: [{ $gt: ["$expiresAt", now] }, { $add: ["$count", 1] }, 1] },
          expiresAt: { $cond: [{ $gt: ["$expiresAt", now] }, "$expiresAt", fresh] },
        },
      },
    ],
    { upsert: true, returnDocument: "after" },
  );
  return (doc?.count ?? 1) <= limit;
}
