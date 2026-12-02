"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/content/site";
import { Icon } from "../ui/Icon";
import { EmblemMini } from "../ui/Emblem";
import { SoundToggle } from "./SoundToggle";
import { useCandles } from "../candles/CandleProvider";

export function Nav() {
  const pathname = usePathname();
  const { stats, openModal } = useCandles();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 30);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <Link className="brand" href="/" aria-label={`Home — ${SITE.shortName}`}>
        <EmblemMini />
        <span className="brand-text">
          <strong>{SITE.shortName}</strong>
          <span>{SITE.years}</span>
        </span>
      </Link>
      <nav aria-label="Main">
        <ul className={`nav-links${open ? " open" : ""}`} id="navLinks">
          {NAV.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link href={item.href} className={active ? "active" : undefined} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="nav-tools">
        <button className="candle-pill" onClick={openModal} aria-label="Light a candle">
          <span className="mini-flame" aria-hidden="true" />
          <span className="lbl">Light a candle</span>
          <span>{stats ? stats.count.toLocaleString("en-GB") : "·"}</span>
        </button>
        <SoundToggle />
        <button className="icon-btn menu-btn" aria-expanded={open} aria-controls="navLinks" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
