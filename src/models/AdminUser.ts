import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

export const adminRoles = ["admin", "editor", "author"] as const;
export type AdminRole = (typeof adminRoles)[number];

const AdminUserSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: adminRoles, default: "author", required: true },
    // Public author profile
    slug: { type: String, required: true, unique: true, trim: true, maxlength: 96 },
    jobTitle: { type: String, trim: true, maxlength: 120, default: "" },
    bio: { type: String, trim: true, maxlength: 1000, default: "" },
    avatarUrl: { type: String, trim: true, maxlength: 500, default: "" },
    linkedinUrl: { type: String, trim: true, maxlength: 300, default: "" },
    active: { type: Boolean, default: true },
    // Incremented to invalidate all existing sessions (logout everywhere / password change)
    sessionVersion: { type: Number, default: 1 },
    lastLoginAt: { type: Date },
    failedLoginCount: { type: Number, default: 0 },
    lockedUntil: { type: Date },
  },
  { timestamps: true },
);

export const AdminUser: Model<InferSchemaType<typeof AdminUserSchema>> =
  models.AdminUser ?? model("AdminUser", AdminUserSchema);
