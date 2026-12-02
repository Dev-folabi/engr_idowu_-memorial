"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./Icon";

const noop = () => () => {};

/**
 * Accessible modal: Escape closes, focus moves in and returns, page scroll locks.
 * Rendered into <body> so `position: fixed` always means the screen, even when the
 * component that opens it sits inside an animated (transformed) section.
 */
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
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.classList.add("locked");
    const t = setTimeout(() => boxRef.current?.querySelector<HTMLElement>("input,button:not(.x),a")?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("locked");
      prev?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!mounted) return null;
  return createPortal(
    <div className={`modal ${className}${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-label={label} aria-hidden={!open}>
      <div className="scrim" onClick={onClose} />
      <div className="box" ref={boxRef}>
        <button className="x" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>
        {open && children}
      </div>
    </div>,
    document.body,
  );
}
