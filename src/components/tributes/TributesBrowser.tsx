"use client";

import { useDeferredValue, useMemo, useRef, useState } from "react";
import { CATEGORIES, SUBGROUPS } from "@/content/categories";
import type { CategoryId } from "@/content/types";
import type { PublicTribute } from "@/lib/types";
import { Icon } from "../ui/Icon";
import { Constellation } from "./Constellation";
import { TributeReader } from "./TributeReader";
import { excerpt, initials } from "./text";

type Filter = "all" | CategoryId;

export function TributesBrowser({ tributes }: { tributes: PublicTribute[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());
  const [reader, setReader] = useState<{ list: PublicTribute[]; index: number } | null>(null);
  const chaptersRef = useRef<HTMLDivElement>(null);

  const matches = (t: PublicTribute) => {
    if (filter !== "all" && t.cat !== filter) return false;
    if (!q) return true;
    const hay = `${t.name} ${t.role} ${t.title} ${t.paras.join(" ")}`.toLowerCase();
    return q.split(/\s+/).every((w) => hay.includes(w));
  };

  const chapters = useMemo(() => {
    return CATEGORIES.filter((c) => filter === "all" || filter === c.id)
      .map((c) => {
        const total = tributes.filter((t) => t.cat === c.id).length;
        const items = tributes.filter((t) => t.cat === c.id && matches(t));
        const order = SUBGROUPS[c.id] ?? [];
        const subs = [...new Set(items.map((t) => t.sub))].sort((a, b) => {
          const ia = order.indexOf(a), ib = order.indexOf(b);
          return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
        });
        return { c, total, groups: subs.map((s) => ({ sub: s, items: items.filter((t) => t.sub === s) })), count: items.length };
      })
      .filter((ch) => !(q && !ch.count));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tributes, filter, q]);

  const visible = chapters.flatMap((ch) => ch.groups.flatMap((g) => g.items));

  const open = (id: string, trigger: HTMLButtonElement) => {
    const list = visible.some((t) => t.id === id) ? visible : tributes;
    trigger.focus({ preventScroll: true });
    setReader({ list, index: list.findIndex((t) => t.id === id) });
  };

  const choose = (f: Filter) => {
    setFilter(f);
    const el = chaptersRef.current;
    if (el) {
      const top = el.getBoundingClientRect().top + scrollY - 170;
      if (scrollY > top) scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <Constellation tributes={tributes} onOpen={open} />

      <div className="trib-bar">
        <div className="chips" role="tablist" aria-label="Filter tributes">
          <button className={`chip${filter === "all" ? " on" : ""}`} role="tab" aria-selected={filter === "all"} onClick={() => choose("all")}>
            All <em>{tributes.length}</em>
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.id} className={`chip${filter === c.id ? " on" : ""}`} role="tab" aria-selected={filter === c.id} onClick={() => choose(c.id)}>
              {c.title.replace(/^From /, "")} <em>{tributes.filter((t) => t.cat === c.id).length}</em>
            </button>
          ))}
        </div>
        <label className="search">
          <span className="sr-only">Search tributes</span>
          <Icon name="search" />
          <input type="search" placeholder="Search a name or memory…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>

      <div ref={chaptersRef}>
        {chapters.map(({ c, total, groups }) => (
          <div className="chapter" id={`ch-${c.id}`} key={c.id}>
            <div className="chapter-head">
              <span className="roman" aria-hidden="true">{c.roman}</span>
              <div><h3>{c.title}</h3><p>{c.desc}</p></div>
            </div>
            {!total ? (
              <div className="empty-state">
                <p>Tributes in this chapter are still being gathered.</p>
                <a className="btn btn-ghost" href="#share">Share a Tribute</a>
              </div>
            ) : (
              groups.map((g) => (
                <div key={g.sub || "main"}>
                  {g.sub && <div className="subgroup">{g.sub}</div>}
                  <div className="tcards">
                    {g.items.map((t) => (
                      <button key={t.id} className="tcard" onClick={(e) => open(t.id, e.currentTarget)}>
                        <span className="tt">{t.title}</span>
                        <span className="ex">“{excerpt(t.paras)}”</span>
                        <span className="who">
                          <span className="avatar" aria-hidden="true">{initials(t.name)}</span>
                          <span><b>{t.name}</b>{t.role && <span>{t.role}</span>}</span>
                          <span className="read">Read →</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ))}
        {q && !visible.length && <div className="no-results" style={{ display: "block" }}>No tribute matches that search — try another name or word.</div>}
      </div>

      <TributeReader
        list={reader?.list ?? []}
        index={reader ? reader.index : null}
        onIndex={(i) => setReader((r) => (r ? { ...r, index: i } : r))}
        onClose={() => setReader(null)}
      />
    </>
  );
}
