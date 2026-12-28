import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

export const postStatuses = ["draft", "published"] as const;
export type PostStatus = (typeof postStatuses)[number];

const BlogPostSchema = new Schema(
  {
    locale: { type: String, enum: ["en", "sl"], required: true, default: "en" },
    // Posts that are translations of each other share a translationKey (drives hreflang).
    translationKey: { type: String, trim: true, maxlength: 96, default: "" },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    excerpt: { type: String, trim: true, maxlength: 400, default: "" },
    content: { type: String, default: "" }, // sanitized HTML
    featuredImage: {
      url: { type: String, trim: true, default: "" },
      alt: { type: String, trim: true, maxlength: 200, default: "" },
      width: { type: Number },
      height: { type: Number },
    },
    category: { type: Schema.Types.ObjectId, ref: "BlogCategory" },
    tags: [{ type: Schema.Types.ObjectId, ref: "BlogTag" }],
    author: { type: Schema.Types.ObjectId, ref: "AdminUser", required: true },
    /**
     * "published" with a publishedAt in the future = scheduled. Public queries
     * always require status=published AND publishedAt <= now.
     */
    status: { type: String, enum: postStatuses, default: "draft", required: true },
    publishedAt: { type: Date },
    seoTitle: { type: String, trim: true, maxlength: 70, default: "" },
    seoDescription: { type: String, trim: true, maxlength: 170, default: "" },
    canonicalUrl: { type: String, trim: true, maxlength: 500, default: "" },
    ogImage: { type: String, trim: true, maxlength: 500, default: "" },
    ogTitle: { type: String, trim: true, maxlength: 100, default: "" },
    ogDescription: { type: String, trim: true, maxlength: 200, default: "" },
    twitterTitle: { type: String, trim: true, maxlength: 100, default: "" },
    twitterDescription: { type: String, trim: true, maxlength: 200, default: "" },
    noIndex: { type: Boolean, default: false },
    noFollow: { type: Boolean, default: false },
    readingTime: { type: Number, default: 1 },
    // Where the post came from: written in the admin, imported from blog/posts, or drafted by the AI cron.
    source: { type: String, enum: ["manual", "import", "ai"], default: "manual" },
    // Points the reviewer should check before publishing (filled by the AI cron).
    reviewNotes: { type: String, maxlength: 4000, default: "" },
  },
  { timestamps: true },
);

BlogPostSchema.index({ locale: 1, slug: 1 }, { unique: true });
BlogPostSchema.index({ status: 1, locale: 1, publishedAt: -1 });
BlogPostSchema.index({ category: 1, status: 1, publishedAt: -1 });
BlogPostSchema.index({ tags: 1, status: 1, publishedAt: -1 });
BlogPostSchema.index({ translationKey: 1 });
BlogPostSchema.index({ updatedAt: -1 });

export const BlogPost: Model<InferSchemaType<typeof BlogPostSchema>> =
  models.BlogPost ?? model("BlogPost", BlogPostSchema);
