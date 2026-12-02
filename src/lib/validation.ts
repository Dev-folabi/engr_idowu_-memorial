import { z } from "zod";
import { CATEGORY_IDS } from "@/content/types";

export const RELATIONSHIPS = [
  "Family",
  "Friend & Loved One",
  "Colleague & Professional Associate",
  "Community",
  "Church",
  "Other",
] as const;

/** Where a visitor's chosen relationship files the tribute (admins can change it). */
export const RELATIONSHIP_TO_CATEGORY: Record<(typeof RELATIONSHIPS)[number], { category: (typeof CATEGORY_IDS)[number]; subgroup: string }> = {
  Family: { category: "family", subgroup: "" },
  "Friend & Loved One": { category: "friends", subgroup: "Friends & Personal Associates" },
  "Colleague & Professional Associate": { category: "colleagues", subgroup: "" },
  Community: { category: "community", subgroup: "New-Dawn Community Association" },
  Church: { category: "community", subgroup: "Church Associates" },
  Other: { category: "friends", subgroup: "" },
};

export const TributeSubmissionSchema = z.object({
  name: z.string().trim().min(2, "Please share your name.").max(120),
  relationship: z.enum(RELATIONSHIPS, { error: "Please choose how you knew him." }),
  email: z.string().trim().toLowerCase().max(200).pipe(z.email("Please enter a valid email address.")),
  tribute: z.string().trim().min(4, "Please write a few words — even one memory is enough.").max(12000, "Please keep your tribute under 12,000 characters."),
  consent: z.literal(true, { error: "Please give consent so we can publish your tribute." }),
  // Hidden field humans never fill in.
  website: z.string().max(0).optional(),
});

export const CandleSchema = z.object({
  name: z.string().trim().max(60).optional().default(""),
});

export const LoginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter your email address.")),
  password: z.string().min(1, "Enter your password.").max(200),
});

export const AdminTributeUpdateSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i),
  status: z.enum(["pending", "approved", "rejected"]).optional(),
  category: z.enum(CATEGORY_IDS).optional(),
  subgroup: z.string().trim().max(80).optional(),
  name: z.string().trim().min(1, "Enter the tribute author’s name.").max(120).optional(),
  title: z.string().trim().min(1).max(200).optional(),
  subtitle: z.string().trim().max(200).optional(),
  role: z.string().trim().max(160).optional(),
  sign: z.string().trim().max(120).optional(),
  signPrefix: z.string().trim().max(80).optional(),
  body: z.string().trim().min(1, "Enter the tribute text.").max(12000).optional(),
});

/** Split a free-text tribute into paragraphs. */
export const toParagraphs = (text: string) =>
  text
    .replace(/\r\n/g, "\n")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

/** First Zod issue per field, for showing under each input. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const k = String(issue.path[0] ?? "form");
    if (!out[k]) out[k] = issue.message;
  }
  return out;
}
