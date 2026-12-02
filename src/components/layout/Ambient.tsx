"use client";

import { useEffect, useRef } from "react";

/** Drifting motes of light, a soft glow that follows the cursor, and film grain. */
export function Ambient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cs = getComputedStyle(document.body);
    const MOTE = cs.getPropertyValue("--mote").trim() || "31,79,214";
    const WARM = cs.getPropertyValue("--mote-warm").trim() || "255,170,60";
    type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; ph: number; warm: boolean };
    let W = 0, H = 0, dpr = 1, parts: P[] = [], raf = 0, running = true;

    const spawn = (any: boolean): P => ({
      x: Math.random() * W, y: any ? Math.random() * H : H + 20, r: (Math.random() * 1.8 + 0.4) * dpr,
      vy: -(Math.random() * 0.25 + 0.05) * dpr, vx: (Math.random() - 0.5) * 0.12 * dpr,
      a: Math.random() * 0.5 + 0.15, ph: Math.random() * Math.PI * 2, warm: Math.random() < 0.12,
    });
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = c.width = innerWidth * dpr;
      H = c.height = innerHeight * dpr;
      c.style.width = innerWidth + "px";
      c.style.height = innerHeight + "px";
      parts = Array.from({ length: Math.round(Math.min(70, innerWidth / 18)) }, () => spawn(true));
    };
    const tick = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(t / 3000 + p.ph) * 0.08 * dpr;
        if (p.y < -20) Object.assign(p, spawn(false));
        const tw = p.a * (0.6 + 0.4 * Math.sin(t / 900 + p.ph));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        const col = p.warm ? WARM : MOTE;
        g.addColorStop(0, `rgba(${col},${tw})`);
        g.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
      if (running && !reduced) raf = requestAnimationFrame(tick);
    };
    const onVis = () => {
      running = !document.hidden;
      if (running && !reduced) raf = requestAnimationFrame(tick);
    };
    size();
    tick(0);
    addEventListener("resize", size);
    document.addEventListener("visibilitychange", onVis);

    // cursor glow
    let x = -999, y = -999, tx = -999, ty = -999, graf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") { tx = e.clientX; ty = e.clientY; }
    };
    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      if (glowRef.current) glowRef.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      graf = requestAnimationFrame(loop);
    };
    if (!reduced) {
      addEventListener("pointermove", onMove);
      loop();
    }
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(graf);
      removeEventListener("resize", size);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <>
      <canvas id="motes" ref={canvasRef} aria-hidden="true" />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
