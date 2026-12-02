import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { CATEGORY_IDS } from "@/content/types";

export const TRIBUTE_STATUSES = ["pending", "approved", "rejected"] as const;
export type TributeStatus = (typeof TRIBUTE_STATUSES)[number];

const TributeSchema = new Schema(
  {
    slug: { type: String, unique: true, sparse: true, trim: true },
    category: { type: String, enum: CATEGORY_IDS, required: true, index: true },
    subgroup: { type: String, trim: true, default: "" },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    sign: { type: String, trim: true, maxlength: 120 },
    signPrefix: { type: String, trim: true, maxlength: 80 },
    role: { type: String, trim: true, default: "", maxlength: 160 },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    subtitle: { type: String, trim: true, maxlength: 200 },
    paragraphs: { type: [String], required: true, validate: (v: string[]) => v.length > 0 },

    // Submission-only fields (never sent to the public site)
    email: { type: String, trim: true, lowercase: true, maxlength: 200, select: false },
    relationship: { type: String, trim: true, maxlength: 80 },
    consent: { type: Boolean, default: false },
    photoId: { type: Schema.Types.ObjectId, default: null },

    source: { type: String, enum: ["seed", "submission"], default: "submission" },
    adminEdited: { type: Boolean, default: false },
    status: { type: String, enum: TRIBUTE_STATUSES, default: "pending", index: true },
    order: { type: Number, default: 1000 },
    holds: { type: Number, default: 0, min: 0 },
    reviewedAt: { type: Date },
    reviewedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

TributeSchema.index({ status: 1, category: 1, order: 1, createdAt: 1 });

export type TributeDoc = InferSchemaType<typeof TributeSchema> & { _id: mongoose.Types.ObjectId };

export const Tribute: Model<TributeDoc> =
  (mongoose.models.Tribute as Model<TributeDoc>) ?? mongoose.model<TributeDoc>("Tribute", TributeSchema);
