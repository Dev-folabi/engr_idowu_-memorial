import type { Category } from "./types";

export const CATEGORIES: Category[] = [
  { id:"wife",       roman:"I",   title:"From His Wife",       desc:"Remembering a cherished husband, lifelong companion and trusted friend.", color:"#ffd27a" },
  { id:"children",   roman:"II",  title:"From His Children",   desc:"Remembering a loving father, a source of wisdom, a guiding presence and a man whose values will continue to shape our lives.", color:"#ffffff" },
  { id:"family",     roman:"III", title:"From His Family",     desc:"Heartfelt memories from those who shared in his life’s journey and cherished the bond of family.", color:"#a9dcff" },
  { id:"friends",    roman:"IV",  title:"From Friends & Loved Ones", desc:"Celebrating a man whose kindness, warmth and generosity created meaningful and lasting friendships.", color:"#69c3ff" },
  { id:"colleagues", roman:"V",   title:"From Colleagues & Professional Associates", desc:"Honouring his professional contributions, integrity, dedication and the relationships he built throughout his career.", color:"#c9b8ff" },
  { id:"community",  roman:"VI",  title:"From His Community",  desc:"Remembering his commitment to service, community development and the wellbeing of those around him.", color:"#9fe3c1" }
];

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id);

/** Sub-groups used inside chapters, in display order. */
export const SUBGROUPS: Record<string, string[]> = {
  family: ["Grandchildren", "Extended Family"],
  friends: ["Friends & Personal Associates"],
  community: ["Church Associates", "New-Dawn Community Association"],
};
