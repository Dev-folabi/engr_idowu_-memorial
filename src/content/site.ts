export const SITE = {
  name: "Engineer Samuel Abiodun Idowu, MNSE",
  shortName: "Engr. S. A. Idowu",
  born: "30 October 1943",
  died: "30 September 2026",
  years: "1943 — 2026",
  tagline: "A life of service. Quiet strength. Discipline.",
  moreTributesUrl: "https://www.forevermissed.com/engr-samuel-idowu/about",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/life", label: "Life & Memories" },
  { href: "/tributes", label: "Tributes" },
  { href: "/legacy", label: "Legacy" },
] as const;
