"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { AuthError, requireAdmin } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { imageUrl, optionalUrl } from "@/lib/validation/admin";
import { zodErrors, type FormState } from "@/lib/admin/form-state";
import { SETTINGS_TAG } from "@/data/settings";
import { SiteSettings } from "@/models/SiteSettings";

const t = (max: number) => z.string().trim().max(max).default("");

const SettingsSchema = z.object({
  contactEmail: z
    .union([z.literal(""), z.string().trim().pipe(z.email("Enter a valid email."))])
    .default(""),
  phone: t(40),
  streetAddress: t(200),
  postalCode: t(20),
  city: t(100),
  vatId: t(40),
  registrationNumber: t(40),
  linkedinUrl: optionalUrl.default(""),
  githubUrl: optionalUrl.default(""),
  xHandle: z
    .string()
    .trim()
    .max(40)
    .regex(/^@?[A-Za-z0-9_]*$/, "Letters, numbers and underscores only.")
    .default(""),
  defaultOgImage: imageUrl.default(""),
  googleSiteVerification: z
    .string()
    .trim()
    .max(200)
    .regex(/^[A-Za-z0-9_-]*$/, "Paste only the content value of the meta tag.")
    .default(""),
  bingSiteVerification: z
    .string()
    .trim()
    .max(200)
    .regex(/^[A-Za-z0-9_-]*$/, "Paste only the content value of the meta tag.")
    .default(""),
  blogPostsPerPage: z.coerce.number().int().min(3).max(48).default(9),
});

export async function saveSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireAdmin("admin");
    const parsed = SettingsSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success)
      return {
        ok: false,
        message: "Please fix the highlighted fields.",
        errors: zodErrors(parsed.error.issues),
      };
    await connectDb();
    await SiteSettings.updateOne(
      { key: "site" },
      { $set: { ...parsed.data, xHandle: parsed.data.xHandle.replace(/^@/, "") } },
      { upsert: true },
    );
    updateTag(SETTINGS_TAG);
    return { ok: true, message: "Settings saved. Public pages update on their next request." };
  } catch (e) {
    if (e instanceof AuthError) return { ok: false, message: e.message };
    console.error("[admin/settings]", e);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}
