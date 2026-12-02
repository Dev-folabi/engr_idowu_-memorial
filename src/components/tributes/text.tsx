import type { ReactNode } from "react";

/** Renders tribute paragraphs using the content conventions (~ salute, ## heading, > emphasis, - list). */
export function TributeText({ paras }: { paras: string[] }) {
  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = (key: string) => {
    if (!list.length) return;
    out.push(
      <p key={key} className="listy">
        {list.map((l, i) => (
          <span key={i}>{l}{i < list.length - 1 && <br />}</span>
        ))}
      </p>,
    );
    list = [];
  };
  paras.forEach((p, i) => {
    if (p.startsWith("- ")) return void list.push(p.slice(2));
    flush(`l${i}`);
    if (p.startsWith("## ")) out.push(<h5 key={i}>{p.slice(3)}</h5>);
    else if (p.startsWith("~ ")) out.push(<p key={i} className="salute">{p.slice(2)}</p>);
    else if (p.startsWith("> ")) out.push(<p key={i} className="em">{p.slice(2)}</p>);
    else out.push(<p key={i}>{p}</p>);
  });
  flush("end");
  return <>{out}</>;
}

export function excerpt(paras: string[]) {
  const p = paras.find((x) => !x.startsWith("~ ") && !x.startsWith("## ")) ?? paras[0] ?? "";
  const s = p.replace(/^[>\-]\s/, "");
  return s.length <= 170 ? s : s.slice(0, s.lastIndexOf(" ", 165)) + "…";
}

const TITLES = /^(Mrs?\.?|Dr\.?|Engr\.?|Pastor|Pst\.?|Mr\.?|The)\s+/gi;
export const initials = (n: string) =>
  n.replace(/\(.*?\)/g, "").replace(TITLES, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "♥";
