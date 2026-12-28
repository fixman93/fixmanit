"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { Types } from "mongoose";
import { z } from "zod";
import { AuthError, hasRole, requireAdmin } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { sanitizeRichText } from "@/lib/sanitize";
import { readingTime, slugify } from "@/lib/utils";
import { RESERVED_POST_SLUGS } from "@/lib/blog-params";
import { imageUrl, objectId, optionalUrl, slugField } from "@/lib/validation/admin";
import { zodErrors, type FormState } from "@/lib/admin/form-state";
import { CATEGORIES_TAG, POSTS_TAG } from "@/data/blog";
import { BlogPost } from "@/models/BlogPost";
import { BlogTag } from "@/models/BlogTag";
import { AdminUser } from "@/models/AdminUser";

const PostSchema = z.object({
  id: objectId.optional(),
  locale: z.enum(["en", "sl"]),
  translationKey: z
    .string()
    .trim()
    .max(96)
    .regex(/^[a-z0-9-]*$/, "Lowercase letters, numbers and hyphens only.")
    .default(""),
  title: z.string().trim().min(3, "Title must have at least 3 characters.").max(200),
  slug: slugField.refine((s) => !RESERVED_POST_SLUGS.includes(s), "This slug is reserved."),
  excerpt: z.string().trim().max(400).default(""),
  content: z.string().max(500_000).default(""),
  featuredImageUrl: imageUrl.default(""),
  featuredImageAlt: z.string().trim().max(200).default(""),
  categoryId: z.union([objectId, z.literal("")]).default(""),
  tagIds: z.array(objectId).max(20).default([]),
  newTags: z.array(z.string().trim().min(1).max(80)).max(10).default([]),
  authorId: z.union([objectId, z.literal("")]).default(""),
  status: z.enum(["draft", "published"]),
  publishedAt: z.string().trim().default(""),
  seoTitle: z.string().trim().max(70, "Keep the SEO title under 70 characters.").default(""),
  seoDescription: z
    .string()
    .trim()
    .max(170, "Keep the meta description under 170 characters.")
    .default(""),
  canonicalUrl: optionalUrl.default(""),
  ogImage: imageUrl.default(""),
  ogTitle: z.string().trim().max(100).default(""),
  ogDescription: z.string().trim().max(200).default(""),
  twitterTitle: z.string().trim().max(100).default(""),
  twitterDescription: z.string().trim().max(200).default(""),
  noIndex: z.boolean().default(false),
  noFollow: z.boolean().default(false),
});

export type PostInput = z.input<typeof PostSchema>;

function invalidate(locale: string, ...slugs: string[]) {
  updateTag(POSTS_TAG);
  updateTag(CATEGORIES_TAG);
  for (const slug of slugs) updateTag(`post:${locale}:${slug}`);
}

function authFailure(error: unknown): FormState {
  if (error instanceof AuthError) return { ok: false, message: error.message };
  console.error("[admin/posts]", error);
  return { ok: false, message: "Something went wrong while saving. Please try again." };
}

export async function savePost(input: PostInput): Promise<FormState> {
  let user;
  try {
    user = await requireAdmin("author");
  } catch (e) {
    return authFailure(e);
  }
  const parsed = PostSchema.safeParse(input);
  if (!parsed.success)
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      errors: zodErrors(parsed.error.issues),
    };
  const data = parsed.data;
  const canPublish = hasRole(user, "editor");

  try {
    await connectDb();
    const existing = data.id
      ? await BlogPost.findById(data.id).select("author slug locale status publishedAt").lean()
      : null;
    if (data.id && !existing) return { ok: false, message: "This post no longer exists." };
    if (existing && !canPublish && String(existing.author) !== user.id) {
      return { ok: false, message: "You can only edit your own posts." };
    }

    // Authors may save drafts; publishing and scheduling require editor rights.
    let status = data.status;
    if (!canPublish && status === "published" && existing?.status !== "published") status = "draft";

    let publishedAt: Date | undefined;
    if (data.publishedAt) {
      const d = new Date(data.publishedAt);
      if (Number.isNaN(d.getTime()))
        return {
          ok: false,
          errors: { publishedAt: "Invalid date." },
          message: "Please fix the highlighted fields.",
        };
      publishedAt = d;
    } else if (status === "published") {
      publishedAt = existing?.publishedAt ?? new Date();
    }

    const clash = await BlogPost.exists({
      locale: data.locale,
      slug: data.slug,
      ...(data.id ? { _id: { $ne: data.id } } : {}),
    });
    if (clash)
      return {
        ok: false,
        errors: { slug: "Another post in this language already uses this slug." },
        message: "Please fix the highlighted fields.",
      };

    // Author: editors can assign any active user; authors are always themselves.
    let author = existing ? String(existing.author) : user.id;
    if (canPublish && data.authorId) {
      const found = await AdminUser.exists({ _id: data.authorId, active: true });
      if (!found)
        return {
          ok: false,
          errors: { authorId: "Unknown author." },
          message: "Please fix the highlighted fields.",
        };
      author = data.authorId;
    }

    // Create tags typed in the editor (editors only), then merge with selected ids.
    const tagIds = new Set(data.tagIds);
    if (data.newTags.length && canPublish) {
      for (const name of data.newTags) {
        const slug = slugify(name);
        if (!slug) continue;
        const tag = await BlogTag.findOneAndUpdate(
          { slug },
          { $setOnInsert: { slug, name } },
          { upsert: true, returnDocument: "after", lean: true },
        );
        if (tag) tagIds.add(String(tag._id));
      }
    }

    const content = sanitizeRichText(data.content);
    const doc = {
      locale: data.locale,
      translationKey: data.translationKey,
      title: data.title,
      slug: data.slug,
      excerpt: data.excerpt,
      content,
      featuredImage: { url: data.featuredImageUrl, alt: data.featuredImageAlt },
      category: data.categoryId ? new Types.ObjectId(data.categoryId) : undefined,
      tags: [...tagIds].map((t) => new Types.ObjectId(t)),
      author: new Types.ObjectId(author),
      status,
      publishedAt,
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription,
      canonicalUrl: data.canonicalUrl,
      ogImage: data.ogImage,
      ogTitle: data.ogTitle,
      ogDescription: data.ogDescription,
      twitterTitle: data.twitterTitle,
      twitterDescription: data.twitterDescription,
      noIndex: data.noIndex,
      noFollow: data.noFollow,
      readingTime: readingTime(content),
    };

    let id = data.id;
    if (id) {
      const unset: Record<string, 1> = {};
      if (!doc.category) unset.category = 1;
      if (!doc.publishedAt) unset.publishedAt = 1;
      await BlogPost.updateOne(
        { _id: id },
        { $set: doc, ...(Object.keys(unset).length ? { $unset: unset } : {}) },
      );
    } else {
      const created = await BlogPost.create(doc);
      id = String(created._id);
    }

    invalidate(
      data.locale,
      data.slug,
      ...(existing && existing.slug !== data.slug ? [existing.slug] : []),
    );
    const note =
      !canPublish && data.status === "published"
        ? " Saved as draft: an editor needs to publish it."
        : "";
    return { ok: true, id, message: `Post saved.${note}` };
  } catch (e) {
    return authFailure(e);
  }
}

export async function setPostStatus(formData: FormData): Promise<void> {
  const user = await requireAdmin("editor");
  const id = objectId.parse(formData.get("id"));
  const status = z.enum(["draft", "published"]).parse(formData.get("status"));
  await connectDb();
  const post = await BlogPost.findById(id).select("slug locale publishedAt");
  if (!post) return;
  post.status = status;
  if (status === "published" && !post.publishedAt) post.publishedAt = new Date();
  await post.save();
  void user;
  invalidate(post.locale, post.slug);
}

export async function deletePost(formData: FormData): Promise<void> {
  const user = await requireAdmin("author");
  const id = objectId.parse(formData.get("id"));
  await connectDb();
  const post = await BlogPost.findById(id).select("slug locale author status").lean();
  if (!post) redirect("/admin/posts");
  // Authors may delete only their own drafts.
  if (!hasRole(user, "editor") && (String(post.author) !== user.id || post.status !== "draft")) {
    throw new AuthError("You can only delete your own drafts.");
  }
  await BlogPost.deleteOne({ _id: id });
  invalidate(post.locale, post.slug);
  redirect("/admin/posts?deleted=1");
}
