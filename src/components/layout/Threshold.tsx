"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CandleFigure } from "../ui/CandleFigure";
import { useCandles } from "../candles/CandleProvider";
import { SITE } from "@/content/site";

const HOLD_MS = 1300;
export const ENTERED_KEY = "sai:entered";

const noop = () => () => {};
const readEntered = () => {
  try { return sessionStorage.getItem(ENTERED_KEY) === "1"; } catch { return false; }
};

/**
 * The entrance: "Before you enter, light a candle for him."
 * Press and hold to light (this counts as a real candle), or enter quietly.
 * Shown once per browser session; an inline script in the layout hides it
 * before paint for returning visitors so it never flashes.
 */
export function Threshold() {
  const { light } = useCandles();
  // Backup to the pre-paint script: also hides the entrance if that script didn't run.
  const alreadyEntered = useSyncExternalStore(noop, readEntered, () => false);
  const [lit, setLit] = useState(false);
  const [gone, setGone] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [label, setLabel] = useState("Press & hold to light");
  const ringRef = useRef<SVGCircleElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const raf = useRef(0);
  const t0 = useRef(0);
  const done = useRef(false);

  useEffect(() => {
    // Already entered this session: CSS hides the entrance before paint.
    if (document.documentElement.classList.contains("th-seen") || readEntered()) {
      document.documentElement.classList.add("entered");
      return;
    }
    document.body.classList.add("locked");
    const t = setTimeout(() => btnRef.current?.focus(), 400);
    return () => clearTimeout(t);
  }, []);

  const enter = (withCandle: boolean) => {
    if (done.current) return;
    done.current = true;
    const go = () => {
      setGone(true);
      document.body.classList.remove("locked");
      document.documentElement.classList.add("entered");
      try { sessionStorage.setItem(ENTERED_KEY, "1"); } catch {}
      setTimeout(() => setRemoved(true), 1700);
    };
    if (withCandle) {
      setLit(true);
      setLabel("Thank you.");
      void light("");
      setTimeout(go, 1500);
    } else go();
  };

  const frame = (now: number) => {
    if (t0.current < 0) t0.current = now;
    const p = Math.min(1, (now - t0.current) / HOLD_MS);
    if (ringRef.current) ringRef.current.style.strokeDashoffset = String(100 - p * 100);
    if (p >= 0.35) setLit(true);
    if (p >= 1) return enter(true);
    raf.current = requestAnimationFrame(frame);
  };
  const start = (e: React.SyntheticEvent) => {
    if (done.current) return;
    e.preventDefault();
    t0.current = -1; // set from the first animation frame's timestamp
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(frame);
  };
  const cancel = () => {
    if (done.current) return;
    cancelAnimationFrame(raf.current);
    if (ringRef.current) ringRef.current.style.strokeDashoffset = "100";
    setLit(false);
  };

  if (removed || (alreadyEntered && !gone)) return null;

  return (
    <div className={`threshold${gone ? " gone" : ""}`} role="dialog" aria-modal="true" aria-labelledby="th-title">
      <div>
        <div className="kicker">In loving memory of</div>
        <h1 id="th-title">Engineer Samuel Abiodun Idowu</h1>
        <p>{SITE.born} – {SITE.died}</p>
        <div className={`candle-stage${lit ? " lit" : ""}`}>
          <CandleFigure />
        </div>
        <p style={{ marginBottom: 22 }}>Before you enter, light a candle for him.</p>
        <button
          ref={btnRef}
          className="hold-btn"
          aria-label="Press and hold to light a candle and enter"
          onPointerDown={start}
          onPointerUp={cancel}
          onPointerLeave={cancel}
          onPointerCancel={cancel}
          onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !e.repeat && start(e)}
          onKeyUp={(e) => (e.key === " " || e.key === "Enter") && cancel()}
          onContextMenu={(e) => e.preventDefault()}
        >
          <svg viewBox="0 0 36 36" aria-hidden="true">
            <circle className="ring-bg" cx="18" cy="18" r="15.9" fill="none" strokeWidth="2.5" />
            <circle ref={ringRef} className="ring" cx="18" cy="18" r="15.9" fill="none" strokeWidth="2.5" pathLength={100} strokeLinecap="round" />
          </svg>
          <span>{label}</span>
        </button>
        <button className="enter-quiet" onClick={() => enter(false)}>Enter quietly</button>
      </div>
      <div className="footnote">A life of service · Quiet strength · Discipline</div>
    </div>
  );
}

/** Runs before paint: skips the entrance for visitors who already entered this session. */
export const thresholdScript = `try{if(sessionStorage.getItem("${ENTERED_KEY}")){document.documentElement.classList.add("th-seen","entered")}}catch(e){}`;
