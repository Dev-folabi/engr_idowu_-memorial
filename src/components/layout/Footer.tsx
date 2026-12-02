import Link from "next/link";
import { NAV, SITE } from "@/content/site";
import { Seal } from "../ui/Emblem";
import { Fragment } from "react";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Seal size="md" />
            <h4>{SITE.name}</h4>
            <div className="d">{SITE.born} – {SITE.died}</div>
            <p className="tag">Forever loved. Forever remembered. Forever our perfect gentleman.</p>
          </div>
          <nav aria-label="Footer">
            {NAV.map((n, i) => (
              <Fragment key={n.href}>
                {i > 0 && <span className="bar">|</span>}
                <Link href={n.href}>{n.label}</Link>
              </Fragment>
            ))}
          </nav>
        </div>
        <div className="legal">
          <span>Established in loving memory by his family.</span>
          <span>© 2026 Estate of Engineer Samuel Abiodun Idowu. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
