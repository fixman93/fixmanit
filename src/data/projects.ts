import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { tryQuery } from "@/lib/db";
import { LIFE } from "@/lib/cache-profiles";
import { defaultProjects } from "@/content/projects";
import type { ProjectData, ProjectTranslation } from "@/content/types";
import { Project } from "@/models/Project";

export const PROJECTS_TAG = "projects";

const emptyTranslation: ProjectTranslation = {
  title: "",
  tagline: "",
  summary: "",
  category: "",
  challenge: [],
  approach: [],
  features: [],
  outcome: [],
  seoTitle: "",
  seoDescription: "",
};

type ProjectLean = {
  _id: unknown;
  slug: string;
  status?: string | null;
  featured?: boolean | null;
  order?: number | null;
  industries?: string[] | null;
  services?: string[] | null;
  technologies?: string[] | null;
  websiteUrl?: string | null;
  coverImage?: string | null;
  translations?: {
    en?: Partial<ProjectTranslation> | null;
    sl?: Partial<ProjectTranslation> | null;
  } | null;
  updatedAt?: Date | null;
};

function toTranslation(t: Partial<ProjectTranslation> | null | undefined): ProjectTranslation {
  return {
    ...emptyTranslation,
    ...Object.fromEntries(Object.entries(t ?? {}).filter(([, v]) => v !== null && v !== undefined)),
    features: (t?.features ?? []).map((f) => ({
      title: f?.title ?? "",
      description: f?.description ?? "",
    })),
  } as ProjectTranslation;
}

export function toProjectData(doc: ProjectLean): ProjectData {
  return {
    id: String(doc._id),
    slug: doc.slug,
    status: doc.status === "published" ? "published" : "draft",
    featured: !!doc.featured,
    order: doc.order ?? 0,
    industries: [...(doc.industries ?? [])],
    services: [...(doc.services ?? [])],
    technologies: [...(doc.technologies ?? [])],
    websiteUrl: doc.websiteUrl ?? "",
    coverImage: doc.coverImage ?? "",
    translations: {
      en: toTranslation(doc.translations?.en),
      sl: toTranslation(doc.translations?.sl),
    },
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
  };
}

/**
 * Published projects. Falls back to the bundled defaults until projects are
 * imported into the database, so the site is complete from the first deploy.
 */
export async function getPublishedProjects(): Promise<ProjectData[]> {
  "use cache";
  cacheTag(PROJECTS_TAG);
  const { data: fromDb, failed } = await tryQuery(
    async () => {
      const docs = await Project.find({ status: "published" })
        .sort({ order: 1, createdAt: 1 })
        .lean();
      return docs.map((d) => toProjectData(d as unknown as ProjectLean));
    },
    [] as ProjectData[],
    "getPublishedProjects",
  );
  cacheLife(failed ? LIFE.failed : LIFE.stable);
  if (fromDb.length > 0) return fromDb;
  return defaultProjects.filter((p) => p.status === "published");
}

export async function getProjectBySlug(slug: string): Promise<ProjectData | null> {
  const projects = await getPublishedProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}
