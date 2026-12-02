"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";

/** Accessible modal: Escape closes, focus moves in and returns, page scroll locks. */
export function Modal({
  open,
  onClose,
  label,
  className = "",
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.classList.add("locked");
    const t = setTimeout(() => boxRef.current?.querySelector<HTMLElement>("input,button:not(.x),a")?.focus(), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("locked");
      prev?.focus?.();
    };
  }, [open, onClose]);

  return (
    <div className={`modal ${className}${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-label={label} aria-hidden={!open}>
      <div className="scrim" onClick={onClose} />
      <div className="box" ref={boxRef}>
        <button className="x" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>
        {open && children}
      </div>
    </div>
  );
}
