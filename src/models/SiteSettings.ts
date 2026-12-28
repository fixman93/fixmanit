import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

/** Singleton document (key = "site"). */
const SiteSettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "site" },
    contactEmail: { type: String, trim: true, maxlength: 254, default: "" },
    phone: { type: String, trim: true, maxlength: 40, default: "" },
    streetAddress: { type: String, trim: true, maxlength: 200, default: "" },
    postalCode: { type: String, trim: true, maxlength: 20, default: "" },
    city: { type: String, trim: true, maxlength: 100, default: "" },
    vatId: { type: String, trim: true, maxlength: 40, default: "" },
    registrationNumber: { type: String, trim: true, maxlength: 40, default: "" },
    linkedinUrl: { type: String, trim: true, maxlength: 300, default: "" },
    githubUrl: { type: String, trim: true, maxlength: 300, default: "" },
    xHandle: { type: String, trim: true, maxlength: 40, default: "" },
    // SEO
    defaultOgImage: { type: String, trim: true, maxlength: 500, default: "" },
    googleSiteVerification: { type: String, trim: true, maxlength: 200, default: "" },
    bingSiteVerification: { type: String, trim: true, maxlength: 200, default: "" },
    blogPostsPerPage: { type: Number, min: 3, max: 48, default: 9 },
  },
  { timestamps: true },
);

export const SiteSettings: Model<InferSchemaType<typeof SiteSettingsSchema>> =
  models.SiteSettings ?? model("SiteSettings", SiteSettingsSchema);
