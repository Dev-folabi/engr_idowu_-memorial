"use client";

import { useEffect, useState } from "react";
import { SAYINGS } from "@/content/life";

/** "The things he would say" — rotates every 7 seconds, pauses while the visitor lingers. */
export function VoiceCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SAYINGS.length), 7000);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="voice-stage" aria-live="polite">
        {SAYINGS.map((s, k) => (
          <figure key={k} className={`voice-quote${k === i ? " on" : ""}`} id={`vq${k}`} role="tabpanel" aria-hidden={k !== i}>
            <blockquote>{s.q}</blockquote>
            {s.tr && <div className="tr">“{s.tr}”</div>}
            <cite>{s.by}</cite>
          </figure>
        ))}
      </div>
      <div className={`voice-dots${paused ? " paused" : ""}`} role="tablist" aria-label="Choose a saying">
        {SAYINGS.map((_, k) => (
          <button key={`${k}-${k === i ? i : "x"}`} role="tab" aria-selected={k === i} aria-controls={`vq${k}`} aria-label={`Saying ${k + 1}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />
        ))}
      </div>
    </div>
  );
}
