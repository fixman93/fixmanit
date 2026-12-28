"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { AuthError, requireAdmin } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { createSession } from "@/lib/auth/session";
import { hashPassword, verifyPassword, PASSWORD_MIN_LENGTH } from "@/lib/auth/password";
import { slugify } from "@/lib/utils";
import { imageUrl, objectId, optionalUrl } from "@/lib/validation/admin";
import { zodErrors, type FormState } from "@/lib/admin/form-state";
import { POSTS_TAG } from "@/data/blog";
import { AdminUser, adminRoles } from "@/models/AdminUser";

const password = z
  .string()
  .min(PASSWORD_MIN_LENGTH, `Use at least ${PASSWORD_MIN_LENGTH} characters.`)
  .max(200)
  .refine((v) => /[a-zA-Z]/.test(v) && /\d/.test(v), "Use letters and at least one number.");

const ProfileSchema = z.object({
  name: z.string().trim().min(2, "Name is required.").max(120),
  jobTitle: z.string().trim().max(120).default(""),
  bio: z.string().trim().max(1000).default(""),
  avatarUrl: imageUrl.default(""),
  linkedinUrl: optionalUrl.default(""),
});

function fail(e: unknown): FormState {
  if (e instanceof AuthError) return { ok: false, message: e.message };
  console.error("[admin/users]", e);
  return { ok: false, message: "Something went wrong. Please try again." };
}

async function uniqueSlug(name: string, excludeId?: string): Promise<string> {
  const base = slugify(name) || "author";
  let slug = base;
  for (
    let i = 2;
    await AdminUser.exists({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) });
    i++
  )
    slug = `${base}-${i}`;
  return slug;
}

const CreateSchema = ProfileSchema.extend({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email.")),
  role: z.enum(adminRoles),
  password,
});

export async function createUser(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireAdmin("admin");
    const parsed = CreateSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success)
      return {
        ok: false,
        message: "Please fix the highlighted fields.",
        errors: zodErrors(parsed.error.issues),
      };
    const d = parsed.data;
    await connectDb();
    if (await AdminUser.exists({ email: d.email }))
      return { ok: false, errors: { email: "A user with this email already exists." } };
    await AdminUser.create({
      ...d,
      passwordHash: await hashPassword(d.password),
      slug: await uniqueSlug(d.name),
    });
    return {
      ok: true,
      message: `User ${d.email} created. Share the temporary password securely and ask them to change it.`,
    };
  } catch (e) {
    return fail(e);
  }
}

const UpdateSchema = ProfileSchema.extend({
  id: objectId,
  role: z.enum(adminRoles),
  active: z.literal("on").optional(),
  newPassword: z.union([password, z.literal("")]).default(""),
});

export async function updateUser(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    const me = await requireAdmin("admin");
    const parsed = UpdateSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success)
      return {
        ok: false,
        message: "Please fix the highlighted fields.",
        errors: zodErrors(parsed.error.issues),
      };
    const d = parsed.data;
    const active = d.active === "on";
    await connectDb();
    const target = await AdminUser.findById(d.id);
    if (!target) return { ok: false, message: "User not found." };
    if (target.id === me.id && (d.role !== "admin" || !active)) {
      return {
        ok: false,
        message: "You cannot remove your own admin role or deactivate yourself.",
      };
    }
    if (target.role === "admin" && (d.role !== "admin" || !active)) {
      const otherAdmins = await AdminUser.countDocuments({
        role: "admin",
        active: true,
        _id: { $ne: target._id },
      });
      if (otherAdmins === 0)
        return { ok: false, message: "At least one active admin is required." };
    }
    const revoke = target.role !== d.role || target.active !== active || !!d.newPassword;
    target.set({
      name: d.name,
      jobTitle: d.jobTitle,
      bio: d.bio,
      avatarUrl: d.avatarUrl,
      linkedinUrl: d.linkedinUrl,
      role: d.role,
      active,
    });
    if (d.newPassword) target.passwordHash = await hashPassword(d.newPassword);
    if (revoke) target.sessionVersion = (target.sessionVersion ?? 1) + 1; // signs the user out everywhere
    await target.save();
    updateTag(POSTS_TAG); // author names/bios appear on articles
    return {
      ok: true,
      message: revoke ? "User updated. Their existing sessions were signed out." : "User updated.",
    };
  } catch (e) {
    return fail(e);
  }
}

export async function updateOwnProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    const me = await requireAdmin("author");
    const parsed = ProfileSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success)
      return {
        ok: false,
        message: "Please fix the highlighted fields.",
        errors: zodErrors(parsed.error.issues),
      };
    await connectDb();
    await AdminUser.updateOne({ _id: me.id }, parsed.data);
    updateTag(POSTS_TAG);
    return { ok: true, message: "Profile saved." };
  } catch (e) {
    return fail(e);
  }
}

const PasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password."),
    newPassword: password,
    confirmPassword: z.string(),
  })
  .refine((v) => v.newPassword === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export async function changeOwnPassword(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    const me = await requireAdmin("author");
    const parsed = PasswordSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success)
      return {
        ok: false,
        message: "Please fix the highlighted fields.",
        errors: zodErrors(parsed.error.issues),
      };
    await connectDb();
    const user = await AdminUser.findById(me.id).select("+passwordHash role sessionVersion");
    if (!user || !(await verifyPassword(parsed.data.currentPassword, user.passwordHash))) {
      return { ok: false, errors: { currentPassword: "Current password is incorrect." } };
    }
    user.passwordHash = await hashPassword(parsed.data.newPassword);
    user.sessionVersion = (user.sessionVersion ?? 1) + 1; // other devices are signed out
    await user.save();
    await createSession({ sub: me.id, role: user.role, ver: user.sessionVersion });
    return { ok: true, message: "Password changed. Other sessions were signed out." };
  } catch (e) {
    return fail(e);
  }
}
