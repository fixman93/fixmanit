import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const FeatureSchema = new Schema(
  {
    title: { type: String, trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 600 },
  },
  { _id: false },
);

const ProjectTranslationSchema = new Schema(
  {
    title: { type: String, trim: true, maxlength: 120, default: "" },
    tagline: { type: String, trim: true, maxlength: 200, default: "" },
    summary: { type: String, trim: true, maxlength: 600, default: "" },
    category: { type: String, trim: true, maxlength: 120, default: "" },
    challenge: [{ type: String, trim: true, maxlength: 1200 }],
    approach: [{ type: String, trim: true, maxlength: 1200 }],
    features: [FeatureSchema],
    outcome: [{ type: String, trim: true, maxlength: 1200 }],
    seoTitle: { type: String, trim: true, maxlength: 70, default: "" },
    seoDescription: { type: String, trim: true, maxlength: 170, default: "" },
  },
  { _id: false },
);

const ProjectSchema = new Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 96,
    },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    industries: [{ type: String, trim: true, maxlength: 60 }],
    services: [{ type: String, trim: true, maxlength: 60 }],
    technologies: [{ type: String, trim: true, maxlength: 60 }],
    websiteUrl: { type: String, trim: true, maxlength: 300, default: "" },
    coverImage: { type: String, trim: true, maxlength: 500, default: "" },
    translations: {
      en: { type: ProjectTranslationSchema, default: () => ({}) },
      sl: { type: ProjectTranslationSchema, default: () => ({}) },
    },
  },
  { timestamps: true },
);

ProjectSchema.index({ status: 1, order: 1 });

export const Project: Model<InferSchemaType<typeof ProjectSchema>> =
  models.Project ?? model("Project", ProjectSchema);
