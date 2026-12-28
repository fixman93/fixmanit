import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

/**
 * Service catalogue entries. Service landing pages are authored in code
 * (src/content) so they are versioned, reviewed and statically generated;
 * this collection stores operational metadata that editors can change without
 * a deploy (visibility, ordering, contact-form availability).
 */
const ServiceSchema = new Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 96,
    },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    showInContactForm: { type: Boolean, default: true },
    name: {
      en: { type: String, trim: true, default: "" },
      sl: { type: String, trim: true, default: "" },
    },
  },
  { timestamps: true },
);

export const Service: Model<InferSchemaType<typeof ServiceSchema>> =
  models.Service ?? model("Service", ServiceSchema);
