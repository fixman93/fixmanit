import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { Types } from "mongoose";
import { tryQuery } from "@/lib/db";
import { LIFE } from "@/lib/cache-profiles";
import type { Locale } from "@/i18n/config";
import { BlogPost } from "@/models/BlogPost";
import { BlogCategory } from "@/models/BlogCategory";
import { BlogTag } from "@/models/BlogTag";
import { AdminUser } from "@/models/AdminUser";

// Ensure referenced models are registered before populate() runs.
void BlogCategory;
void BlogTag;
void AdminUser;

export const POSTS_TAG = "posts";
export const CATEGORIES_TAG = "categories";

export type PostImage = { url: string; alt: string; width?: number; height?: number };
export type CategoryRef = { id: string; slug: string; name: string };
export type TagRef = { id: string; slug: string; name: string };
export type AuthorRef = {
  name: string;
  slug: string;
  jobTitle: string;
  bio: string;
  avatarUrl: string;
  linkedinUrl: string;
};

export type PostSummary = {
  id: string;
  locale: Locale;
  slug: string;
  title: string;
  excerpt: string;
  featuredImage: PostImage | null;
  category: CategoryRef | null;
  tags: TagRef[];
  author: AuthorRef | null;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
};

export type PostDetail = PostSummary & {
  content: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  ogImage: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  noIndex: boolean;
  noFollow: boolean;
  translationKey: string;
  translations: { locale: Locale; slug: string }[];
};

export type Paginated<T> = { items: T[]; total: number; page: number; totalPages: number };

/* ─── Mapping ──────────────────────────────────────────────────────────── */

type Populated = Record<string, unknown> & {
  _id: Types.ObjectId;
  category?: { _id: Types.ObjectId; slug: string; name?: { en?: string; sl?: string } } | null;
  tags?: { _id: Types.ObjectId; slug: string; name: string }[];
  author?: {
    name: string;
    slug: string;
    jobTitle?: string;
    bio?: string;
    avatarUrl?: string;
    linkedinUrl?: string;
  } | null;
};

const str = (v: unknown): string => (typeof v === "string" ? v : "");
const iso = (v: unknown): string =>
  v instanceof Date ? v.toISOString() : new Date(0).toISOString();

function mapSummary(doc: Populated, locale: Locale): PostSummary {
  const img = doc.featuredImage as Partial<PostImage> | undefined;
  return {
    id: String(doc._id),
    locale: (doc.locale as Locale) ?? locale,
    slug: str(doc.slug),
    title: str(doc.title),
    excerpt: str(doc.excerpt),
    featuredImage: img?.url
      ? {
          url: img.url,
          alt: img.alt ?? "",
          width: img.width ?? undefined,
          height: img.height ?? undefined,
        }
      : null,
    category: doc.category
      ? {
          id: String(doc.category._id),
          slug: doc.category.slug,
          name: doc.category.name?.[locale] || doc.category.name?.en || doc.category.slug,
        }
      : null,
    tags: (doc.tags ?? []).map((t) => ({ id: String(t._id), slug: t.slug, name: t.name })),
    author: doc.author
      ? {
          name: doc.author.name,
          slug: doc.author.slug,
          jobTitle: doc.author.jobTitle ?? "",
          bio: doc.author.bio ?? "",
          avatarUrl: doc.author.avatarUrl ?? "",
          linkedinUrl: doc.author.linkedinUrl ?? "",
        }
      : null,
    publishedAt: iso(doc.publishedAt),
    updatedAt: iso(doc.updatedAt),
    readingTime: typeof doc.readingTime === "number" ? doc.readingTime : 1,
  };
}

const SUMMARY_FIELDS =
  "locale slug title excerpt featuredImage category tags author publishedAt updatedAt readingTime";
const AUTHOR_FIELDS = "name slug jobTitle bio avatarUrl linkedinUrl";

/** The only filter public queries may use: published and already live. */
function publicFilter(locale: Locale, now: Date): Record<string, unknown> {
  return { locale, status: "published", publishedAt: { $lte: now } };
}

/* ─── Queries ──────────────────────────────────────────────────────────── */

async function listPosts(
  locale: Locale,
  page: number,
  perPage: number,
  extra: Record<string, unknown>,
  label: string,
): Promise<{ result: Paginated<PostSummary>; failed: boolean }> {
  const empty: Paginated<PostSummary> = { items: [], total: 0, page, totalPages: 0 };
  const { data, failed } = await tryQuery(
    async () => {
      const filter = { ...publicFilter(locale, new Date()), ...extra };
      const [docs, total] = await Promise.all([
        BlogPost.find(filter)
          .select(SUMMARY_FIELDS)
          .sort({ publishedAt: -1, _id: -1 })
          .skip((page - 1) * perPage)
          .limit(perPage)
          .populate("category", "slug name")
          .populate("tags", "slug name")
          .populate("author", AUTHOR_FIELDS)
          .lean(),
        BlogPost.countDocuments(filter),
      ]);
      return {
        items: docs.map((d) => mapSummary(d as unknown as Populated, locale)),
        total,
        page,
        totalPages: Math.max(1, Math.ceil(total / perPage)),
      };
    },
    empty,
    label,
  );
  return { result: data, failed };
}

export async function getPublishedPosts(
  locale: Locale,
  page: number,
  perPage: number,
): Promise<Paginated<PostSummary>> {
  "use cache";
  cacheTag(POSTS_TAG);
  const { result, failed } = await listPosts(locale, page, perPage, {}, "getPublishedPosts");
  cacheLife(failed ? LIFE.failed : LIFE.content);
  return result;
}

export async function getLatestPosts(locale: Locale, limit: number): Promise<PostSummary[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  const { result, failed } = await listPosts(locale, 1, limit, {}, "getLatestPosts");
  cacheLife(failed ? LIFE.failed : LIFE.content);
  return result.items;
}

export type PublicCategory = {
  id: string;
  slug: string;
  name: string;
  description: string;
  postCount: number;
};

export async function getCategories(locale: Locale): Promise<PublicCategory[]> {
  "use cache";
  cacheTag(CATEGORIES_TAG, POSTS_TAG);
  const { data, failed } = await tryQuery(
    async () => {
      const [cats, counts] = await Promise.all([
        BlogCategory.find().sort({ order: 1, slug: 1 }).lean(),
        BlogPost.aggregate<{ _id: Types.ObjectId; count: number }>([
          { $match: publicFilter(locale, new Date()) },
          { $group: { _id: "$category", count: { $sum: 1 } } },
        ]),
      ]);
      const countMap = new Map(counts.map((c) => [String(c._id), c.count]));
      return cats.map((c) => ({
        id: String(c._id),
        slug: c.slug,
        name: c.name?.[locale] || c.name?.en || c.slug,
        description: c.description?.[locale] || c.description?.en || "",
        postCount: countMap.get(String(c._id)) ?? 0,
      }));
    },
    [] as PublicCategory[],
    "getCategories",
  );
  cacheLife(failed ? LIFE.failed : LIFE.content);
  return data;
}

export async function getCategoryWithPosts(
  locale: Locale,
  slug: string,
  page: number,
  perPage: number,
): Promise<{ category: PublicCategory; posts: Paginated<PostSummary> } | null> {
  "use cache";
  cacheTag(CATEGORIES_TAG, POSTS_TAG);
  const categories = await getCategories(locale);
  const category = categories.find((c) => c.slug === slug);
  if (!category) {
    cacheLife(LIFE.content);
    return null;
  }
  const { result, failed } = await listPosts(
    locale,
    page,
    perPage,
    { category: new Types.ObjectId(category.id) },
    "getCategoryWithPosts",
  );
  cacheLife(failed ? LIFE.failed : LIFE.content);
  return { category, posts: result };
}

export async function getPost(locale: Locale, slug: string): Promise<PostDetail | null> {
  "use cache";
  cacheTag(POSTS_TAG, `post:${locale}:${slug}`);
  const { data, failed } = await tryQuery(
    async () => {
      const doc = await BlogPost.findOne({ ...publicFilter(locale, new Date()), slug })
        .populate("category", "slug name")
        .populate("tags", "slug name")
        .populate("author", AUTHOR_FIELDS)
        .lean();
      if (!doc) return null;
      const d = doc as unknown as Populated;
      const translationKey = str(d.translationKey);
      const translations = translationKey
        ? (
            await BlogPost.find({
              translationKey,
              status: "published",
              publishedAt: { $lte: new Date() },
              noIndex: { $ne: true },
            })
              .select("locale slug")
              .lean()
          ).map((t) => ({ locale: t.locale as Locale, slug: t.slug }))
        : [{ locale, slug }];
      return {
        ...mapSummary(d, locale),
        content: str(d.content),
        seoTitle: str(d.seoTitle),
        seoDescription: str(d.seoDescription),
        canonicalUrl: str(d.canonicalUrl),
        ogImage: str(d.ogImage),
        ogTitle: str(d.ogTitle),
        ogDescription: str(d.ogDescription),
        twitterTitle: str(d.twitterTitle),
        twitterDescription: str(d.twitterDescription),
        noIndex: d.noIndex === true,
        noFollow: d.noFollow === true,
        translationKey,
        translations,
      } satisfies PostDetail;
    },
    null,
    "getPost",
  );
  cacheLife(failed ? LIFE.failed : LIFE.content);
  return data;
}

/** Related articles: same category first, then shared tags, then most recent. */
export async function getRelatedPosts(
  locale: Locale,
  postId: string,
  categoryId: string | null,
  tagIds: string[],
  limit = 3,
): Promise<PostSummary[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  const { data, failed } = await tryQuery(
    async () => {
      const base = {
        ...publicFilter(locale, new Date()),
        _id: { $ne: new Types.ObjectId(postId) },
      };
      const or: Record<string, unknown>[] = [];
      if (categoryId) or.push({ category: new Types.ObjectId(categoryId) });
      if (tagIds.length) or.push({ tags: { $in: tagIds.map((t) => new Types.ObjectId(t)) } });
      const query = (filter: Record<string, unknown>, n: number, exclude: Types.ObjectId[] = []) =>
        BlogPost.find(
          exclude.length
            ? { ...filter, _id: { $nin: [new Types.ObjectId(postId), ...exclude] } }
            : filter,
        )
          .select(SUMMARY_FIELDS)
          .sort({ publishedAt: -1 })
          .limit(n)
          .populate("category", "slug name")
          .populate("author", AUTHOR_FIELDS)
          .lean();
      const primary = or.length ? await query({ ...base, $or: or }, limit) : [];
      const fill =
        primary.length < limit
          ? await query(
              base,
              limit - primary.length,
              primary.map((p) => p._id as Types.ObjectId),
            )
          : [];
      return [...primary, ...fill].map((d) => mapSummary(d as unknown as Populated, locale));
    },
    [] as PostSummary[],
    "getRelatedPosts",
  );
  cacheLife(failed ? LIFE.failed : LIFE.content);
  return data;
}

export type PostRef = {
  locale: Locale;
  slug: string;
  updatedAt: string;
  noIndex: boolean;
  translationKey: string;
};

/** Lightweight list of every live post (sitemap, static params, RSS alternates). */
export async function getAllPostRefs(): Promise<PostRef[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  const { data, failed } = await tryQuery(
    async () => {
      const docs = await BlogPost.find({ status: "published", publishedAt: { $lte: new Date() } })
        .select("locale slug updatedAt noIndex translationKey")
        .sort({ publishedAt: -1 })
        .limit(5000)
        .lean();
      return docs.map((d) => ({
        locale: d.locale as Locale,
        slug: d.slug,
        updatedAt: iso(d.updatedAt),
        noIndex: d.noIndex === true,
        translationKey: d.translationKey ?? "",
      }));
    },
    [] as PostRef[],
    "getAllPostRefs",
  );
  cacheLife(failed ? LIFE.failed : LIFE.content);
  return data;
}

/** Full posts for the RSS feed. */
export async function getFeedPosts(locale: Locale, limit = 30): Promise<PostSummary[]> {
  return getLatestPosts(locale, limit);
}
