import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

/** Fixed-window rate-limit counters. Documents expire automatically via a TTL index. */
const RateLimitSchema = new Schema({
  key: { type: String, required: true, unique: true },
  count: { type: Number, default: 0 },
  expiresAt: { type: Date, required: true },
});

RateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RateLimit: Model<InferSchemaType<typeof RateLimitSchema>> =
  models.RateLimit ?? model("RateLimit", RateLimitSchema);
