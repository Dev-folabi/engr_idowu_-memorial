import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const CandleSchema = new Schema(
  { name: { type: String, trim: true, maxlength: 60, default: "" } },
  { timestamps: { createdAt: true, updatedAt: false } },
);
CandleSchema.index({ createdAt: -1, _id: -1 });

export type CandleDoc = InferSchemaType<typeof CandleSchema> & { _id: mongoose.Types.ObjectId; createdAt: Date };

export const Candle: Model<CandleDoc> =
  (mongoose.models.Candle as Model<CandleDoc>) ?? mongoose.model<CandleDoc>("Candle", CandleSchema);
