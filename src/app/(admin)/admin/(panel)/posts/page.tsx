import type { Metadata } from "next";
import Link from "next/link";
import { FilePlus2 } from "lucide-react";
import { hasRole, requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { escapeRegExp } from "@/lib/utils";
import { setPostStatus } from "@/actions/admin/posts";
import { BlogPost } from "@/models/BlogPost";
import { BlogCategory } from "@/models/BlogCategory";
import { AdminUser } from "@/models/AdminUser";
import {
  AdminPage,
  AdminPagination,
  EmptyState,
  PostStatusBadge,
  Table,
  Td,
  Th,
} from "@/components/admin/ui";
import { ButtonLink } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/form";
import { AiDraftPanel } from "@/components/admin/ai-draft-button";
import { blogTopics } from "@/content/blog-topics";

export const metadata: Metadata = { title: "Blog posts" };
void BlogCategory;
void AdminUser;

const PER_PAGE = 20;
// The "Write next draft now" action runs on this page and can take a few minutes.
export const maxDuration = 300;

export default async function PostsPage({ searchParams }: PageProps<"/admin/posts">) {
  const user = await requireAdminPage();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const status = typeof sp.status === "string" ? sp.status : "";
  const locale = sp.locale === "en" || sp.locale === "sl" ? sp.locale : "";
  const page = Math.max(1, Number(sp.page) || 1);
  const isEditor = hasRole(user, "editor");

  const filter: Record<string, unknown> = {};
  if (!isEditor) filter.author = user.id;
  if (q)
    filter.$or = [
      { title: { $regex: escapeRegExp(q), $options: "i" } },
      { slug: { $regex: escapeRegExp(q), $options: "i" } },
    ];
  if (locale) filter.locale = locale;
  const now = new Date();
  if (status === "draft") filter.status = "draft";
  if (status === "published")
    Object.assign(filter, { status: "published", publishedAt: { $lte: now } });
  if (status === "scheduled")
    Object.assign(filter, { status: "published", publishedAt: { $gt: now } });

  await connectDb();
  const [posts, total] = await Promise.all([
    BlogPost.find(filter)
      .select("title slug locale status publishedAt updatedAt category author")
      .populate("category", "name slug")
      .populate("author", "name")
      .sort({ updatedAt: -1 })
      .skip((page - 1) * PER_PAGE)
      .limit(PER_PAGE)
      .lean(),
    BlogPost.countDocuments(filter),
  ]);
  const [usedKeys, pendingAi] = isEditor
    ? await Promise.all([
        BlogPost.distinct("translationKey"),
        BlogPost.distinct("translationKey", { source: "ai", status: "draft" }),
      ])
    : [[], []];
  const nextTopic = blogTopics.find((t) => !t.requires && !usedKeys.includes(t.key));
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const qs = (p: number) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (status) params.set("status", status);
    if (locale) params.set("locale", locale);
    if (p > 1) params.set("page", String(p));
    const s = params.toString();
    return `/admin/posts${s ? `?${s}` : ""}`;
  };

  return (
    <AdminPage
      title="Blog posts"
      description={`${total} post${total === 1 ? "" : "s"}${isEditor ? "" : " written by you"}`}
      actions={
        <ButtonLink href="/admin/posts/new" size="sm">
          <FilePlus2 aria-hidden className="size-4" /> New post
        </ButtonLink>
      }
    >
      {sp.deleted ? (
        <p role="status" className="bg-success/10 text-success mb-4 rounded-xl px-4 py-3 text-sm">
          Post deleted.
        </p>
      ) : null}
      {isEditor ? (
        <AiDraftPanel
          nextTopic={nextTopic ? (nextTopic.en ?? nextTopic.sl)!.title : null}
          pending={pendingAi.length}
        />
      ) : null}
      <form
        method="get"
        className="mb-5 grid gap-3 sm:grid-cols-[1fr_10rem_10rem_auto]"
        role="search"
      >
        <Input
          name="q"
          defaultValue={q}
          placeholder="Search by title or slug"
          aria-label="Search posts"
          className="h-10"
        />
        <Select name="status" defaultValue={status} aria-label="Status" className="h-10">
          <option value="">All statuses</option>
          <option value="published">Published</option>
          <option value="scheduled">Scheduled</option>
          <option value="draft">Drafts</option>
        </Select>
        <Select name="locale" defaultValue={locale} aria-label="Language" className="h-10">
          <option value="">All languages</option>
          <option value="en">English</option>
          <option value="sl">Slovenščina</option>
        </Select>
        <button
          type="submit"
          className="bg-ink text-background dark:bg-accent dark:text-accent-ink h-10 rounded-full px-5 text-sm font-semibold"
        >
          Filter
        </button>
      </form>
      {posts.length ? (
        <Table>
          <thead>
            <tr>
              <Th>Title</Th>
              <Th>Lang</Th>
              <Th>Category</Th>
              <Th>Author</Th>
              <Th>Status</Th>
              <Th>Updated</Th>
              {isEditor ? <Th className="text-right">Actions</Th> : null}
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => {
              const cat = p.category as unknown as { name?: { en?: string } } | null;
              const author = p.author as unknown as { name?: string } | null;
              return (
                <tr key={String(p._id)} className="hover:bg-surface-2/50">
                  <Td className="max-w-xs">
                    <Link
                      href={`/admin/posts/${p._id}`}
                      className="text-ink hover:text-accent font-semibold"
                    >
                      {p.title}
                    </Link>
                    <div className="text-muted truncate text-xs">/{p.slug}</div>
                  </Td>
                  <Td className="uppercase">{p.locale}</Td>
                  <Td>{cat?.name?.en ?? "—"}</Td>
                  <Td>{author?.name ?? "—"}</Td>
                  <Td>
                    <PostStatusBadge status={p.status} publishedAt={p.publishedAt} />
                  </Td>
                  <Td className="whitespace-nowrap">
                    {new Date(p.updatedAt).toLocaleDateString("en-GB")}
                  </Td>
                  {isEditor ? (
                    <Td className="text-right">
                      <form action={setPostStatus} className="inline">
                        <input type="hidden" name="id" value={String(p._id)} />
                        <input
                          type="hidden"
                          name="status"
                          value={p.status === "published" ? "draft" : "published"}
                        />
                        <button
                          type="submit"
                          className="text-accent text-sm font-medium hover:underline"
                        >
                          {p.status === "published" ? "Unpublish" : "Publish"}
                        </button>
                      </form>
                    </Td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </Table>
      ) : (
        <EmptyState>
          {q || status || locale ? "No posts match these filters." : "No posts yet."}
        </EmptyState>
      )}
      <AdminPagination page={page} totalPages={totalPages} hrefFor={qs} />
    </AdminPage>
  );
}
