"use client";

import { useState } from "react";

const ITEMS = [
  { from: "remembrance", to: "action" },
  { from: "kindness", to: "opportunity" },
  { from: "his belief in education", to: "a lasting source of empowerment" },
];

export function Transforms() {
  const [on, setOn] = useState<Set<number>>(new Set());
  return (
    <div className="transforms">
      {ITEMS.map((t, i) => (
        <button
          key={t.from}
          className={`tf rv d${i + 1}${on.has(i) ? " on" : ""}`}
          aria-label={`${t.from} into ${t.to}`}
          aria-pressed={on.has(i)}
          onClick={() => setOn((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; })}
        >
          <span className="a"><small>From</small>{t.from}</span>
          <span className="b"><small>Into</small>{t.to}</span>
        </button>
      ))}
    </div>
  );
}
