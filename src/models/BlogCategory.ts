import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const LocalizedText = {
  en: { type: String, trim: true, default: "" },
  sl: { type: String, trim: true, default: "" },
};

const BlogCategorySchema = new Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 96,
    },
    name: LocalizedText,
    description: LocalizedText,
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

BlogCategorySchema.index({ order: 1 });

export const BlogCategory: Model<InferSchemaType<typeof BlogCategorySchema>> =
  models.BlogCategory ?? model("BlogCategory", BlogCategorySchema);
