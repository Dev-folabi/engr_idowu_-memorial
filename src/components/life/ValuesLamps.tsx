"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { VALUES } from "@/content/life";
import { Icon } from "../ui/Icon";

/** Five lamps — choose one to light it and see the value, echoed by those who knew him. */
export function ValuesLamps() {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const v = VALUES[i];
  const move = (e: KeyboardEvent) => {
    const d = ["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : ["ArrowUp", "ArrowLeft"].includes(e.key) ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + VALUES.length) % VALUES.length;
    setI(n);
    refs.current[n]?.focus();
  };
  return (
    <div className="values rv d2">
      <div className="lamps" role="tablist" aria-label="His values" onKeyDown={move}>
        {VALUES.map((val, k) => (
          <button
            key={val.name}
            ref={(el) => { refs.current[k] = el; }}
            className={`lamp${k === i ? " on" : ""}`}
            role="tab"
            id={`lamp${k}`}
            aria-selected={k === i}
            aria-controls="valuePanel"
            tabIndex={k === i ? 0 : -1}
            onClick={() => setI(k)}
          >
            <span className="bulb"><Icon name={val.icon} /></span>
            <strong>{val.name}</strong>
          </button>
        ))}
      </div>
      <div className="value-panel" id="valuePanel" role="tabpanel" aria-labelledby={`lamp${i}`} aria-live="polite">
        <div className="vfade" key={v.name}>
          <span className="eyebrow">Value {i + 1} of {VALUES.length}</span>
          <h3>{v.name}</h3>
          <p className="def">{v.def}</p>
          <div className="echo">
            <p>“{v.echo}”</p>
            <span>— {v.by}</span>
          </div>
        </div>
        <div className="vbig" aria-hidden="true">{v.name}</div>
      </div>
    </div>
  );
}
