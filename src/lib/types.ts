import type { CategoryId } from "@/content/types";

/** A tribute as the public site sees it — no email or moderation fields. */
export interface PublicTribute {
  id: string;
  cat: CategoryId;
  sub: string;
  name: string;
  sign?: string;
  signPrefix?: string;
  role: string;
  title: string;
  subtitle?: string;
  paras: string[];
  photoUrl?: string;
  holds: number;
}

export interface CandleStats {
  count: number;
  recent: { name: string; at: string }[];
}

export type ActionResult<T = undefined> =
  | { ok: true; data?: T; message?: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };
