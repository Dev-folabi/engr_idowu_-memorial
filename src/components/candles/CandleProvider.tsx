"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { CandleStats } from "@/lib/types";
import { CandleModal } from "./CandleModal";

interface CandleCtx {
  stats: CandleStats | null;
  light: (name?: string) => Promise<{ ok: boolean; error?: string }>;
  openModal: () => void;
}

const Ctx = createContext<CandleCtx>({ stats: null, light: async () => ({ ok: false }), openModal: () => {} });
export const useCandles = () => useContext(Ctx);

export function CandleProvider({ children }: { children: ReactNode }) {
  const [stats, setStats] = useState<CandleStats | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/candles", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((s: CandleStats | null) => s && setStats(s))
      .catch(() => undefined);
    return () => ctrl.abort();
  }, []);

  const light = useCallback(async (name = "") => {
    try {
      const res = await fetch("/api/candles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      if (!res.ok) return { ok: false, error: data.error as string };
      setStats(data as CandleStats);
      return { ok: true };
    } catch {
      return { ok: false, error: "You appear to be offline. Please try again." };
    }
  }, []);

  const openModal = useCallback(() => setOpen(true), []);

  return (
    <Ctx.Provider value={{ stats, light, openModal }}>
      {children}
      <CandleModal open={open} onClose={() => setOpen(false)} />
    </Ctx.Provider>
  );
}
