import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Types } from "mongoose";
import { hasRole, requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { BlogPost } from "@/models/BlogPost";
import { BlogCategory } from "@/models/BlogCategory";
import { BlogTag } from "@/models/BlogTag";
import { AdminUser } from "@/models/AdminUser";
import { ArticleView } from "@/components/blog/article-view";

export const metadata: Metadata = { title: "Preview", robots: { index: false, follow: false } };
void BlogCategory;
void BlogTag;
void AdminUser;

/** Authenticated preview of any post (draft, scheduled or published), rendered with the public article layout. */
export default async function PreviewPage({ params }: PageProps<"/admin/posts/[id]/preview">) {
  const user = await requireAdminPage();
  const { id } = await params;
  if (!Types.ObjectId.isValid(id)) notFound();
  await connectDb();
  const post = await BlogPost.findById(id)
    .populate<{
      category: { _id: Types.ObjectId; slug: string; name?: { en?: string; sl?: string } } | null;
    }>("category", "slug name")
    .populate<{ tags: { _id: Types.ObjectId; slug: string; name: string }[] }>("tags", "slug name")
    .populate<{
      author: {
        name: string;
        slug: string;
        jobTitle?: string;
        bio?: string;
        avatarUrl?: string;
        linkedinUrl?: string;
      } | null;
    }>("author", "name slug jobTitle bio avatarUrl linkedinUrl")
    .lean();
  if (!post) notFound();
  if (
    !hasRole(user, "editor") &&
    String((post as unknown as { author: { _id: unknown } }).author?._id) !== user.id
  )
    notFound();
  const locale = post.locale as Locale;
  const t = getDictionary(locale);

  return (
    <div lang={locale}>
      <div className="bg-warning sticky top-0 z-50 flex items-center justify-between gap-4 px-5 py-2 text-sm font-semibold text-white">
        <span>Preview · {post.status === "draft" ? "Draft (not public)" : "Published post"}</span>
        <a href={`/admin/posts/${id}`} className="underline">
          Back to editor
        </a>
      </div>
      {post.reviewNotes ? (
        <div className="border-warning/40 bg-warning/10 mx-auto mt-6 max-w-3xl rounded-2xl border px-5 py-4 text-sm">
          <p className="font-semibold">Check before publishing (only visible here)</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {post.reviewNotes.split("\n").map((note, i) => (
              <li key={i}>{note}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <ArticleView
        locale={locale}
        t={t}
        related={[]}
        post={{
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt ?? "",
          content: post.content ?? "",
          featuredImage: post.featuredImage?.url
            ? { url: post.featuredImage.url, alt: post.featuredImage.alt ?? "" }
            : null,
          category: post.category
            ? {
                id: String(post.category._id),
                slug: post.category.slug,
                name: post.category.name?.[locale] || post.category.name?.en || post.category.slug,
              }
            : null,
          tags: (post.tags ?? []).map((tag) => ({
            id: String(tag._id),
            slug: tag.slug,
            name: tag.name,
          })),
          author: post.author
            ? {
                name: post.author.name,
                slug: post.author.slug,
                jobTitle: post.author.jobTitle ?? "",
                bio: post.author.bio ?? "",
                avatarUrl: post.author.avatarUrl ?? "",
                linkedinUrl: post.author.linkedinUrl ?? "",
              }
            : null,
          publishedAt: (post.publishedAt ?? post.updatedAt).toISOString(),
          updatedAt: post.updatedAt.toISOString(),
          readingTime: post.readingTime ?? 1,
        }}
      />
    </div>
  );
}
