"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MOMENTS } from "@/content/life";
import { Icon } from "../ui/Icon";
import { Modal } from "../ui/Modal";

const TILT = [-2.5, 1.8, -1.2, 2.6, -1.8, 1.2, -2.2, 2];

/** Moments in Time: a draggable film strip of photographs with a lightbox. */
export function MomentsStrip() {
  const strip = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: 0 });
  const [open, setOpen] = useState<number | null>(null);

  const step = () => Math.min((strip.current?.clientWidth ?? 600) * 0.8, 700);
  const show = useCallback((n: number) => setOpen(((n % MOMENTS.length) + MOMENTS.length) % MOMENTS.length), []);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!drag.current.down || !strip.current) return;
      drag.current.moved = Math.abs(e.clientX - drag.current.x);
      strip.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
    };
    const up = () => {
      drag.current.down = false;
      strip.current?.classList.remove("drag");
    };
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
    };
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") show(open - 1);
      if (e.key === "ArrowRight") show(open + 1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, show]);

  const m = open !== null ? MOMENTS[open] : null;

  return (
    <div className="strip-wrap rv">
      <div
        className="strip"
        ref={strip}
        aria-label="Photographs — drag or scroll sideways"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || !strip.current) return;
          drag.current = { down: true, x: e.clientX, left: strip.current.scrollLeft, moved: 0 };
          strip.current.classList.add("drag");
        }}
      >
        {MOMENTS.map((mo, i) => (
          <button
            key={i}
            className="moment"
            style={{ ["--rot" as string]: `${TILT[i % TILT.length]}deg` }}
            onClick={() => drag.current.moved <= 6 && setOpen(i)}
          >
            <span className="ph">
              {mo.whole && (
                <Image src={mo.src} alt="" aria-hidden fill sizes="320px" draggable={false} className="ph-backdrop" style={{ objectFit: "cover" }} />
              )}
              <Image
                src={mo.src}
                alt={`${mo.chapter} — ${mo.cap}`}
                fill
                sizes="320px"
                draggable={false}
                style={{ objectFit: mo.whole ? "contain" : "cover", objectPosition: mo.pos ?? "50% 50%", filter: mo.filter }}
              />
            </span>
            <span className="cap"><small>{mo.chapter}</small>{mo.cap}</span>
          </button>
        ))}
      </div>
      <div className="strip-ctrl">
        <button className="icon-btn" aria-label="Previous photographs" onClick={() => strip.current?.scrollBy({ left: -step(), behavior: "smooth" })}><Icon name="left" /></button>
        <button className="icon-btn" aria-label="Next photographs" onClick={() => strip.current?.scrollBy({ left: step(), behavior: "smooth" })}><Icon name="right" /></button>
      </div>

      <Modal open={open !== null} onClose={() => setOpen(null)} label="Photograph" className="lightbox">
        {m && (
          <>
            <button className="lb-nav lb-prev" aria-label="Previous photograph" onClick={() => show(open! - 1)}><Icon name="left" /></button>
            <div className="lb-photo">
              <Image key={m.src} src={m.src} alt={`${m.chapter} — ${m.cap}`} width={0} height={0} sizes="(max-width: 1000px) 100vw, 1000px" loading="eager" style={{ filter: m.filter }} />
            </div>
            <button className="lb-nav lb-next" aria-label="Next photograph" onClick={() => show(open! + 1)}><Icon name="right" /></button>
            <div className="lb-cap"><small>{m.chapter} · {open! + 1} / {MOMENTS.length}</small>{m.cap}</div>
          </>
        )}
      </Modal>
    </div>
  );
}
