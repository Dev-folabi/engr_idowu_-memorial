"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "../ui/Icon";
import type { IconName } from "@/content/types";

/** A doorway into a part of his story; the light follows the visitor's hand. */
export function DoorCard({ href, num, icon, title, cta, delay, children }: { href: string; num: string; icon: IconName; title: string; cta: string; delay: string; children: ReactNode }) {
  return (
    <Link
      className={`door rv ${delay}`}
      href={href}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <span className="num">{num}</span>
      <Icon name={icon} className="glyph" />
      <h3>{title}</h3>
      <p>{children}</p>
      <span className="go">
        {cta} <i><Icon name="arrow" size={18} /></i>
      </span>
    </Link>
  );
}
