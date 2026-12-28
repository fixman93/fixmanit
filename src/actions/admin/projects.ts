"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { AuthError, requireAdmin } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { imageUrl, objectId, optionalUrl, slugField } from "@/lib/validation/admin";
import { zodErrors, type FormState } from "@/lib/admin/form-state";
import { PROJECTS_TAG } from "@/data/projects";
import { defaultProjects } from "@/content/projects";
import { Project } from "@/models/Project";

const paragraphs = (v: string) =>
  v
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
const lines = (v: string) =>
  v
    .split(/[\n,]/)
    .map((p) => p.trim())
    .filter(Boolean);
/** "Title :: Description" per line. */
const features = (v: string) =>
  v
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [title, ...rest] = l.split("::");
      return { title: (title ?? "").trim(), description: rest.join("::").trim() };
    });

const text = (max: number) => z.string().trim().max(max).default("");

const TranslationSchema = z.object({
  title: text(120),
  tagline: text(200),
  summary: text(600),
  category: text(120),
  challenge: text(6000),
  approach: text(6000),
  features: text(8000),
  outcome: text(6000),
  seoTitle: text(70),
  seoDescription: text(170),
});

const ProjectSchema = z.object({
  id: z.union([objectId, z.literal("")]).default(""),
  slug: slugField,
  status: z.enum(["draft", "published"]),
  featured: z.literal("on").optional(),
  order: z.coerce.number().int().min(0).max(999).default(0),
  industries: text(500),
  services: text(500),
  technologies: text(800),
  websiteUrl: optionalUrl.default(""),
  coverImage: imageUrl.default(""),
  en: TranslationSchema.extend({
    title: z.string().trim().min(2, "English title is required.").max(120),
  }),
  sl: TranslationSchema,
});

function nested(formData: FormData): Record<string, unknown> {
  const out: Record<string, unknown> = { en: {}, sl: {} };
  for (const [key, value] of formData.entries()) {
    if (typeof value !== "string") continue;
    const [head, sub] = key.split(".");
    if (sub && (head === "en" || head === "sl")) (out[head] as Record<string, string>)[sub] = value;
    else if (!key.startsWith("$")) out[key] = value;
  }
  return out;
}

export async function saveProject(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireAdmin("editor");
    const parsed = ProjectSchema.safeParse(nested(formData));
    if (!parsed.success)
      return {
        ok: false,
        message: "Please fix the highlighted fields.",
        errors: zodErrors(parsed.error.issues),
      };
    const d = parsed.data;
    await connectDb();
    const clash = await Project.exists({ slug: d.slug, ...(d.id ? { _id: { $ne: d.id } } : {}) });
    if (clash)
      return {
        ok: false,
        errors: { slug: "Slug already in use." },
        message: "Slug already in use.",
      };
    const tr = (t: z.infer<typeof TranslationSchema>) => ({
      title: t.title,
      tagline: t.tagline,
      summary: t.summary,
      category: t.category,
      challenge: paragraphs(t.challenge),
      approach: paragraphs(t.approach),
      features: features(t.features),
      outcome: paragraphs(t.outcome),
      seoTitle: t.seoTitle,
      seoDescription: t.seoDescription,
    });
    const doc = {
      slug: d.slug,
      status: d.status,
      featured: d.featured === "on",
      order: d.order,
      industries: lines(d.industries),
      services: lines(d.services),
      technologies: lines(d.technologies),
      websiteUrl: d.websiteUrl,
      coverImage: d.coverImage,
      translations: { en: tr(d.en), sl: tr(d.sl) },
    };
    let id = d.id;
    if (id) await Project.updateOne({ _id: id }, doc);
    else id = String((await Project.create(doc))._id);
    updateTag(PROJECTS_TAG);
    return { ok: true, id, message: "Project saved." };
  } catch (e) {
    if (e instanceof AuthError) return { ok: false, message: e.message };
    console.error("[admin/projects]", e);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}

/** Copies the bundled default case studies into MongoDB (skips slugs that already exist). */
export async function importDefaultProjects(): Promise<void> {
  await requireAdmin("editor");
  await connectDb();
  for (const p of defaultProjects) {
    await Project.updateOne({ slug: p.slug }, { $setOnInsert: { ...p } }, { upsert: true });
  }
  updateTag(PROJECTS_TAG);
  redirect("/admin/projects?imported=1");
}

export async function deleteProject(formData: FormData): Promise<void> {
  await requireAdmin("editor");
  const id = objectId.parse(formData.get("id"));
  await connectDb();
  await Project.deleteOne({ _id: id });
  updateTag(PROJECTS_TAG);
  redirect("/admin/projects");
}
