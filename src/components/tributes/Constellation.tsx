"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES } from "@/content/categories";
import type { PublicTribute } from "@/lib/types";

/** Every person a light around him. Select a light to read that tribute. */
export function Constellation({ tributes, onOpen }: { tributes: PublicTribute[]; onOpen: (id: string, trigger: HTMLButtonElement) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const N = tributes.length;
  const pts = size
    ? tributes.map((t, i) => {
        const cx = size.w / 2, cy = size.h / 2, ry = size.h * 0.4, rx = Math.min(size.w * 0.44, ry * 2.6);
        const ang = (i / N) * Math.PI * 2 - Math.PI / 2 + (((i * 37) % 7) - 3) * 0.03;
        const k = 0.55 + ((i * 53) % 10) / 22;
        return { t, x: cx + Math.cos(ang) * rx * k, y: cy + Math.sin(ang) * ry * k, color: CATEGORIES.find((c) => c.id === t.cat)?.color ?? "#fff" };
      })
    : [];
  const present = CATEGORIES.filter((c) => tributes.some((t) => t.cat === c.id));

  return (
    <>
      <div className="constellation rv" ref={box} aria-label="Every light is a person whose life he touched. Select one to read their tribute.">
        {size && (
          <svg className="lines" viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
            {pts.map((p) => (
              <line key={p.t.id} x1={size.w / 2} y1={size.h / 2} x2={p.x} y2={p.y} stroke={p.color} strokeOpacity=".16" strokeWidth="1" />
            ))}
          </svg>
        )}
        <div className="core"><Image src="/images/suit-face.jpg" alt="Engr. Samuel Abiodun Idowu" width={84} height={84} style={{ objectPosition: "50% 40%" }} /></div>
        {pts.map((p, i) => (
          <button
            key={p.t.id}
            className="star"
            style={{ left: p.x, top: p.y, ["--c" as string]: p.color, ["--t" as string]: `${3 + (i % 5)}s` }}
            aria-label={`${p.t.name} — read tribute`}
            onClick={(e) => onOpen(p.t.id, e.currentTarget)}
          >
            <span className="lbl">{p.t.name}</span>
          </button>
        ))}
      </div>
      <div className="const-legend">
        {present.map((c) => (
          <span key={c.id}><i style={{ background: c.color, color: c.color }} />{c.title.replace(/^From /, "")}</span>
        ))}
      </div>
    </>
  );
}
