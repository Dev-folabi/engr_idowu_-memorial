"use client";

import { useEffect, useRef } from "react";
import { JOURNEY } from "@/content/life";

/** A Life of Purpose: a filament of light that fills as the visitor scrolls. */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const wire = useRef<HTMLElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const j = ref.current;
      if (!j) return;
      const r = j.getBoundingClientRect();
      const mid = innerHeight * 0.6;
      const p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
      if (wire.current) wire.current.style.height = `${(p * 100).toFixed(2)}%`;
      j.querySelectorAll<HTMLElement>(".stop").forEach((s) => {
        const sr = s.getBoundingClientRect();
        s.classList.toggle("lit", sr.top + sr.height / 2 < mid);
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="journey" ref={ref}>
      <div className="wire" aria-hidden="true"><i ref={wire} /></div>
      {JOURNEY.map((s) => (
        <div key={s.title} className={`stop${s.last ? " last" : ""}`}>
          <span className="node" aria-hidden="true" />
          <div className="card">
            <div className="when">{s.when}</div>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
            <span className="src">{s.src}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
