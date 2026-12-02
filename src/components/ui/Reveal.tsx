"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades in every `.rv` element as it scrolls into view and runs `[data-count]`
 * counters. Runs again after each navigation and when new content mounts.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const countUp = (el: HTMLElement) => {
      const to = Number(el.dataset.count);
      const dur = reduced ? 1 : 2200;
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))).toLocaleString("en-GB");
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const el = en.target as HTMLElement;
          el.classList.add("in");
          io.unobserve(el);
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
    );
    const scan = () => document.querySelectorAll(".rv:not(.in), .reveal-group:not(.in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
