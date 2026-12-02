import "server-only";
import { connectDB } from "./db";
import { Tribute, type TributeDoc, type TributeStatus } from "./models/Tribute";
import { Candle } from "./models/Candle";
import { CATEGORY_IDS } from "@/content/types";
import type { CandleStats, PublicTribute } from "./types";

const catOrder = (c: string) => CATEGORY_IDS.indexOf(c as (typeof CATEGORY_IDS)[number]);

export function toPublic(t: TributeDoc): PublicTribute {
  return {
    id: t._id.toString(),
    cat: t.category,
    sub: t.subgroup ?? "",
    name: t.name,
    sign: t.sign || undefined,
    signPrefix: t.signPrefix || undefined,
    role: t.role ?? "",
    title: t.title,
    subtitle: t.subtitle || undefined,
    paras: t.paragraphs,
    photoUrl: t.photoId ? `/api/media/${t.photoId.toString()}` : undefined,
    holds: t.holds ?? 0,
  };
}

/** Approved tributes in chapter order (wife, children, family, friends, colleagues, community). */
export async function getPublishedTributes(): Promise<PublicTribute[]> {
  await connectDB();
  const docs = await Tribute.find({ status: "approved" }).sort({ order: 1, createdAt: 1 }).lean<TributeDoc[]>();
  return docs.sort((a, b) => catOrder(a.category) - catOrder(b.category)).map(toPublic);
}

export async function getCandleStats(): Promise<CandleStats> {
  await connectDB();
  const [count, recent] = await Promise.all([
    Candle.estimatedDocumentCount(),
    Candle.find().sort({ createdAt: -1 }).limit(48).lean(),
  ]);
  return {
    count,
    recent: recent.reverse().map((c) => ({ name: c.name ?? "", at: c.createdAt.toISOString() })),
  };
}

export async function getCandleCount() {
  await connectDB();
  return Candle.estimatedDocumentCount();
}

export async function getAdminCandles(requestedPage: number) {
  await connectDB();
  const pageSize = 30;
  const [totals] = await Candle.aggregate<{ total: number; named: number }>([
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        named: { $sum: { $cond: [{ $ne: [{ $trim: { input: { $ifNull: ["$name", ""] } } }, ""] }, 1, 0] } },
      },
    },
  ]);
  const { total, named } = totals ?? { total: 0, named: 0 };
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requestedPage, pageCount);
  const entries = await Candle.find()
    .select("name createdAt")
    .sort({ createdAt: -1, _id: -1 })
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .lean();

  return { total, named, page, pageCount, entries };
}

export interface AdminTribute extends PublicTribute {
  email?: string;
  relationship?: string;
  status: TributeStatus;
  source: "seed" | "submission";
  createdAt: string;
  reviewedAt?: string;
}

export async function getAdminTributes(status: TributeStatus): Promise<AdminTribute[]> {
  await connectDB();
  const docs = await Tribute.find({ status })
    .select("+email")
    .sort(status === "approved" ? { order: 1, createdAt: 1 } : { createdAt: -1 })
    .lean<TributeDoc[]>();
  const list = status === "approved" ? docs.sort((a, b) => catOrder(a.category) - catOrder(b.category)) : docs;
  return list.map((t) => ({
    ...toPublic(t),
    email: t.email ?? undefined,
    relationship: t.relationship ?? undefined,
    status: t.status,
    source: t.source,
    createdAt: (t as unknown as { createdAt: Date }).createdAt.toISOString(),
    reviewedAt: t.reviewedAt ? t.reviewedAt.toISOString() : undefined,
  }));
}

export async function getTributeCounts() {
  await connectDB();
  const rows = await Tribute.aggregate<{ _id: TributeStatus; n: number }>([{ $group: { _id: "$status", n: { $sum: 1 } } }]);
  const counts = { pending: 0, approved: 0, rejected: 0 };
  for (const r of rows) counts[r._id] = r.n;
  return counts;
}
