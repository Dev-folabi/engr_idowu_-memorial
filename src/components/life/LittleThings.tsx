"use client";

import { useState } from "react";
import { THINGS } from "@/content/life";
import { Icon } from "../ui/Icon";

export function LittleThings() {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const toggle = (k: number) =>
    setFlipped((s) => {
      const n = new Set(s);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });
  return (
    <div className="things" role="group" aria-label="Little things cards" aria-describedby="flip-hint">
      {THINGS.map((t, k) => (
        <button key={t.title} className={`thing${flipped.has(k) ? " flip" : ""}`} aria-pressed={flipped.has(k)} aria-label={t.title} aria-describedby={flipped.has(k) ? `little-memory-${k}` : undefined} onClick={() => toggle(k)}>
          <span className="in">
            <span className="fc">
              <Icon name={t.icon} />
              <span><small>{t.label}</small><h5>{t.title}</h5></span>
            </span>
            <span className="bc" id={`little-memory-${k}`}>
              <p>“{t.text}”</p>
              <span>— {t.by}</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
