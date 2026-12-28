import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const BlogTagSchema = new Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 96,
    },
    name: { type: String, required: true, trim: true, maxlength: 80 },
  },
  { timestamps: true },
);

export const BlogTag: Model<InferSchemaType<typeof BlogTagSchema>> =
  models.BlogTag ?? model("BlogTag", BlogTagSchema);
