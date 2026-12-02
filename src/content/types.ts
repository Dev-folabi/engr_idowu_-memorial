export const CATEGORY_IDS = ["wife", "children", "family", "friends", "colleagues", "community"] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export interface Category {
  id: CategoryId;
  roman: string;
  title: string;
  desc: string;
  color: string;
}

/**
 * Tribute text conventions (one string per paragraph):
 *   "~ text"  salutation line, e.g. "Daddy,"
 *   "## text" small heading inside a tribute
 *   "> text"  emphasised closing line
 *   "- text"  list line
 */
export interface TributeSeed {
  id: string;
  cat: CategoryId;
  sub?: string;
  name: string;
  sign?: string;
  signPrefix?: string;
  role: string;
  title: string;
  subtitle?: string;
  paras: string[];
}

export type IconName =
  | "arrow" | "close" | "left" | "right" | "menu" | "sound" | "mute" | "search" | "bulb" | "book" | "cap"
  | "shield" | "hand" | "family" | "leaf" | "cross" | "home" | "people" | "car" | "cup" | "music" | "pot"
  | "chat" | "bolt" | "ring" | "plane" | "heart" | "upload" | "seed" | "compass" | "check" | "link"
  | "sunrise" | "star" | "logout" | "trash" | "eye";
