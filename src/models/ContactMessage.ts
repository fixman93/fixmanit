import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const ContactMessageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    company: { type: String, trim: true, maxlength: 160, default: "" },
    projectType: { type: String, trim: true, maxlength: 80, default: "" },
    budget: { type: String, trim: true, maxlength: 80, default: "" },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    locale: { type: String, enum: ["en", "sl"], default: "en" },
    status: { type: String, enum: ["new", "read", "archived"], default: "new" },
    emailDelivered: { type: Boolean, default: false },
    // Stored as a salted hash for abuse investigation, never the raw IP (GDPR data minimisation).
    ipHash: { type: String, default: "" },
    userAgent: { type: String, maxlength: 300, default: "" },
  },
  { timestamps: true },
);

ContactMessageSchema.index({ status: 1, createdAt: -1 });
ContactMessageSchema.index({ createdAt: -1 });

export const ContactMessage: Model<InferSchemaType<typeof ContactMessageSchema>> =
  models.ContactMessage ?? model("ContactMessage", ContactMessageSchema);
