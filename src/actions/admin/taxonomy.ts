"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { AuthError, requireAdmin } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { slugify } from "@/lib/utils";
import { objectId, slugField } from "@/lib/validation/admin";
import { zodErrors, type FormState } from "@/lib/admin/form-state";
import { CATEGORIES_TAG, POSTS_TAG } from "@/data/blog";
import { BlogCategory } from "@/models/BlogCategory";
import { BlogTag } from "@/models/BlogTag";
import { BlogPost } from "@/models/BlogPost";

function fail(error: unknown): FormState {
  if (error instanceof AuthError) return { ok: false, message: error.message };
  console.error("[admin/taxonomy]", error);
  return { ok: false, message: "Something went wrong. Please try again." };
}

const CategorySchema = z.object({
  id: z.union([objectId, z.literal("")]).default(""),
  slug: z.string().trim().default(""),
  nameEn: z.string().trim().min(2, "English name is required.").max(80),
  nameSl: z.string().trim().max(80).default(""),
  descriptionEn: z.string().trim().max(300).default(""),
  descriptionSl: z.string().trim().max(300).default(""),
  order: z.coerce.number().int().min(0).max(999).default(0),
});

export async function saveCategory(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireAdmin("editor");
    const parsed = CategorySchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success)
      return {
        ok: false,
        message: "Please fix the highlighted fields.",
        errors: zodErrors(parsed.error.issues),
      };
    const d = parsed.data;
    const slug = slugField.safeParse(d.slug || slugify(d.nameEn));
    if (!slug.success)
      return { ok: false, errors: { slug: slug.error.issues[0]?.message ?? "Invalid slug." } };
    await connectDb();
    const clash = await BlogCategory.exists({
      slug: slug.data,
      ...(d.id ? { _id: { $ne: d.id } } : {}),
    });
    if (clash)
      return {
        ok: false,
        errors: { slug: "Slug already in use." },
        message: "Slug already in use.",
      };
    const doc = {
      slug: slug.data,
      name: { en: d.nameEn, sl: d.nameSl },
      description: { en: d.descriptionEn, sl: d.descriptionSl },
      order: d.order,
    };
    if (d.id) await BlogCategory.updateOne({ _id: d.id }, doc);
    else await BlogCategory.create(doc);
    updateTag(CATEGORIES_TAG);
    updateTag(POSTS_TAG);
    return { ok: true, message: d.id ? "Category updated." : "Category created." };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteCategory(formData: FormData): Promise<void> {
  await requireAdmin("editor");
  const id = objectId.parse(formData.get("id"));
  await connectDb();
  await BlogPost.updateMany({ category: id }, { $unset: { category: 1 } });
  await BlogCategory.deleteOne({ _id: id });
  updateTag(CATEGORIES_TAG);
  updateTag(POSTS_TAG);
}

const TagSchema = z.object({
  id: z.union([objectId, z.literal("")]).default(""),
  name: z.string().trim().min(1, "Name is required.").max(80),
  slug: z.string().trim().default(""),
});

export async function saveTag(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireAdmin("editor");
    const parsed = TagSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success)
      return {
        ok: false,
        message: "Please fix the highlighted fields.",
        errors: zodErrors(parsed.error.issues),
      };
    const d = parsed.data;
    const slug = slugField.safeParse(d.slug || slugify(d.name));
    if (!slug.success) return { ok: false, errors: { slug: "Invalid slug." } };
    await connectDb();
    const clash = await BlogTag.exists({
      slug: slug.data,
      ...(d.id ? { _id: { $ne: d.id } } : {}),
    });
    if (clash) return { ok: false, message: "A tag with this slug already exists." };
    if (d.id) await BlogTag.updateOne({ _id: d.id }, { name: d.name, slug: slug.data });
    else await BlogTag.create({ name: d.name, slug: slug.data });
    updateTag(POSTS_TAG);
    return { ok: true, message: d.id ? "Tag updated." : "Tag created." };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteTag(formData: FormData): Promise<void> {
  await requireAdmin("editor");
  const id = objectId.parse(formData.get("id"));
  await connectDb();
  await BlogPost.updateMany({ tags: id }, { $pull: { tags: id } });
  await BlogTag.deleteOne({ _id: id });
  updateTag(POSTS_TAG);
}
