"use client";

import { useState } from "react";

export function Bene() {
  const [show, setShow] = useState(false);
  return (
    <button className={`bene${show ? " show" : ""}`} aria-describedby="beneTip" onClick={() => setShow(!show)} onBlur={() => setShow(false)}>
      “Bene”
      <span className="tip" id="beneTip" role="tooltip">
        <b>Bene</b> — a nickname derived from his <b>benevolent</b> nature.
      </span>
    </button>
  );
}
