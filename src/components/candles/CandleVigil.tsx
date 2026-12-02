"use client";

import { useCandles } from "./CandleProvider";

/** The row of candles in "Remembering Him", lit by visitors from everywhere. */
export function CandleVigil() {
  const { stats, openModal } = useCandles();
  const n = stats?.count ?? 0;
  return (
    <>
      <div className="candle-row" aria-label="Candles lit in his memory">
        {stats?.recent.map((c, i) => (
          <span key={`${c.at}-${i}`} className="tiny-candle" title={c.name ? `Lit by ${c.name}` : "Lit in his memory"} style={{ animationDelay: `${i * 0.04}s` }} />
        ))}
      </div>
      <p className="count">
        {stats === null ? " " : n ? `${n.toLocaleString("en-GB")} ${n === 1 ? "candle has" : "candles have"} been lit in his memory.` : "Be the first to light a candle in his memory."}
      </p>
      <button className="btn btn-light" onClick={openModal} style={{ marginTop: 14 }}>
        <span className="mini-flame" aria-hidden="true" /> Light a candle for him
      </button>
    </>
  );
}
