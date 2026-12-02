"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { categoryById } from "@/content/categories";
import type { PublicTribute } from "@/lib/types";
import { Icon } from "../ui/Icon";
import { useToast } from "../ui/Toast";
import { TributeText, initials } from "./text";

const HELD_KEY = "sai:held";
const readHeld = (): string[] => {
  try { return JSON.parse(localStorage.getItem(HELD_KEY) ?? "[]"); } catch { return []; }
};

/** Full-screen reading mode with previous/next, reading progress and "Hold this memory". */
export function TributeReader({ list, index, onIndex, onClose }: { list: PublicTribute[]; index: number | null; onIndex: (i: number) => void; onClose: () => void }) {
  const toast = useToast();
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [progress, setProgress] = useState(0);
  const [held, setHeld] = useState<string[]>(() => (typeof window === "undefined" ? [] : readHeld()));
  const [holds, setHolds] = useState<Record<string, number>>({});
  const t = index === null ? null : list[index];
  const open = Boolean(t);

  const go = (i: number) => {
    setProgress(0);
    onIndex(i);
  };

  useEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    const prev = document.activeElement as HTMLElement | null;
    const wasLocked = document.body.classList.contains("locked");
    document.body.classList.add("locked");
    el.showModal();
    closeBtn.current?.focus();
    return () => {
      el.close();
      if (!wasLocked) document.body.classList.remove("locked");
      prev?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (body.current) body.current.scrollTop = 0;
  }, [index]);


  const hold = async () => {
    if (!t || held.includes(t.id)) return;
    const next = [...held, t.id];
    setHeld(next);
    try { localStorage.setItem(HELD_KEY, JSON.stringify(next)); } catch {}
    toast(`You held ${t.sign ?? t.name}’s memory of him.`, true);
    try {
      const res = await fetch(`/api/tributes/${t.id}/hold`, { method: "POST" });
      if (res.ok) {
        const data = (await res.json()) as { holds: number };
        setHolds((h) => ({ ...h, [t.id]: data.holds }));
      }
    } catch {}
  };

  const cat = t ? categoryById(t.cat) : null;
  const hasPrevious = index !== null && index > 0;
  const hasNext = index !== null && index < list.length - 1;
  const move = (step: number) => {
    if (index === null || index + step < 0 || index + step >= list.length) return;
    go(index + step);
  };
  const isHeld = t ? held.includes(t.id) : false;
  const holdCount = t ? holds[t.id] ?? t.holds : 0;

  return (
    <dialog
      ref={dialog}
      className="reader"
      aria-labelledby="rTitle"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        move(e.key === "ArrowLeft" ? -1 : 1);
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <article className="sheet">
        <div className="sheet-top">
          <span className="cat">{cat?.title}{t?.sub ? ` · ${t.sub}` : ""}</span>
          <span className="sp" />
          <button type="button" ref={closeBtn} onClick={onClose} aria-label="Close tribute"><Icon name="close" /></button>
          <div className="progress" style={{ ["--rp" as string]: `${progress}%` }} />
        </div>
        <div
          className="sheet-body"
          ref={body}
          tabIndex={0}
          aria-label="Tribute text"
          onScroll={(e) => {
            const el = e.currentTarget;
            const m = el.scrollHeight - el.clientHeight;
            setProgress(m > 0 ? (el.scrollTop / m) * 100 : 100);
          }}
        >
          {t && (
            <>
              <h2 className="t-title" id="rTitle">{t.title}</h2>
              {t.subtitle && <div className="t-sub">{t.subtitle}</div>}
              <div className="t-text">
                <TributeText paras={t.paras} />
                {t.photoUrl && (
                  <div className="tribute-reader-photo">
                    <Image src={t.photoUrl} alt={`Photograph shared by ${t.name}`} fill sizes="(max-width: 760px) 90vw, 680px" unoptimized />
                  </div>
                )}
              </div>
              <div className="sign">
                <span className="avatar" aria-hidden="true">{initials(t.name)}</span>
                <div>
                  {t.signPrefix && <span>{t.signPrefix}</span>}
                  <b>{t.sign ?? t.name}</b>
                  {t.role && <span>{t.role}</span>}
                </div>
              </div>
            </>
          )}
        </div>
        <div className="sheet-foot">
          <button type="button" className={`honour${isHeld ? " done" : ""}`} onClick={hold} aria-pressed={isHeld}>
            <span className="mini-flame" aria-hidden="true" />
            <span>{isHeld ? "Memory held" : "Hold this memory"}{holdCount > 0 ? ` · ${holdCount}` : ""}</span>
          </button>
          <button type="button" className="nav-t nav-t-prev" aria-disabled={!hasPrevious} onClick={() => move(-1)} aria-label="Previous tribute">
            <Icon name="left" /><span>Previous</span>
          </button>
          <span className="reader-position" role="status">
            {index !== null && `${index + 1} of ${list.length}`}
            {t && <span className="sr-only"> · {t.title}</span>}
          </span>
          <button type="button" className="nav-t nav-t-next" aria-disabled={!hasNext} onClick={() => move(1)} aria-label="Next tribute">
            <span>Next</span><Icon name="right" />
          </button>
        </div>
      </article>
    </dialog>
  );
}
