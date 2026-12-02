"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** His portrait in an arch of light that turns gently toward the visitor. */
export function Portal() {
  const portal = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !portal.current || !inner.current) return;
      const r = portal.current.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, ((e.clientX - (r.left + r.width / 2)) / innerWidth) * 2));
      const dy = Math.max(-1, Math.min(1, ((e.clientY - (r.top + r.height / 2)) / innerHeight) * 2));
      inner.current.style.transform = `rotateY(${dx * 8}deg) rotateX(${-dy * 6}deg)`;
    };
    addEventListener("pointermove", onMove);
    return () => removeEventListener("pointermove", onMove);
  }, []);
  return (
    <div className="portal" ref={portal}>
      <div className="rays" aria-hidden="true" />
      <div className="portal-inner" ref={inner}>
        <div className="ring r2" aria-hidden="true" />
        <div className="ring" aria-hidden="true" />
        <div className="arch">
          <Image
            src="/images/standing-white-agbada-hero.jpg"
            alt="Engr. Samuel Abiodun Idowu standing in a white agbada and fila"
            fill
            priority
            sizes="(max-width: 900px) 74vw, 440px"
            style={{ objectPosition: "50% 0%" }}
          />
        </div>
      </div>
      <div className="portal-caption">“Bene” — forever our perfect gentleman</div>
    </div>
  );
}
