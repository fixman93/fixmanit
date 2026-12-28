import type { Metadata } from "next";
import Link from "next/link";
import { FilePlus2, Inbox, Settings } from "lucide-react";
import { requireAdminPage, hasRole } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { BlogPost } from "@/models/BlogPost";
import { ContactMessage } from "@/models/ContactMessage";
import { BlogCategory } from "@/models/BlogCategory";
import { AdminPage, Panel, PostStatusBadge, EmptyState } from "@/components/admin/ui";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage({ searchParams }: PageProps<"/admin">) {
  const user = await requireAdminPage();
  const { denied } = await searchParams;
  await connectDb();
  const now = new Date();
  const own = hasRole(user, "editor") ? {} : { author: user.id };
  const canMessages = hasRole(user, "editor");

  const [published, scheduled, drafts, categories, newMessages, recentPosts, recentMessages] =
    await Promise.all([
      BlogPost.countDocuments({ ...own, status: "published", publishedAt: { $lte: now } }),
      BlogPost.countDocuments({ ...own, status: "published", publishedAt: { $gt: now } }),
      BlogPost.countDocuments({ ...own, status: "draft" }),
      BlogCategory.countDocuments(),
      canMessages ? ContactMessage.countDocuments({ status: "new" }) : Promise.resolve(0),
      BlogPost.find(own)
        .select("title status publishedAt updatedAt locale")
        .sort({ updatedAt: -1 })
        .limit(6)
        .lean(),
      canMessages
        ? ContactMessage.find()
            .select("name company status createdAt projectType")
            .sort({ createdAt: -1 })
            .limit(6)
            .lean()
        : Promise.resolve([]),
    ]);

  const stats = [
    { label: "Published posts", value: published, href: "/admin/posts?status=published" },
    { label: "Scheduled", value: scheduled, href: "/admin/posts?status=scheduled" },
    { label: "Drafts", value: drafts, href: "/admin/posts?status=draft" },
    canMessages
      ? { label: "New messages", value: newMessages, href: "/admin/messages?status=new" }
      : { label: "Categories", value: categories, href: "/admin/posts" },
  ];

  return (
    <AdminPage
      title={`Welcome back, ${user.name.split(" ")[0]}`}
      description="Overview of your content and enquiries."
      actions={
        <ButtonLink href="/admin/posts/new" size="sm">
          <FilePlus2 aria-hidden className="size-4" /> New post
        </ButtonLink>
      }
    >
      {denied ? (
        <p role="alert" className="bg-warning/10 text-warning mb-6 rounded-xl px-4 py-3 text-sm">
          You do not have permission to open that page.
        </p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-card border-line bg-surface hover:border-line-strong border p-5 transition-colors"
          >
            <div className="text-muted text-sm">{s.label}</div>
            <div className="text-ink mt-2 text-3xl font-semibold tabular-nums">{s.value}</div>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Panel
          title="Recently edited posts"
          className="lg:col-span-2"
          actions={
            <Link href="/admin/posts" className="text-accent text-sm font-medium">
              All posts
            </Link>
          }
        >
          {recentPosts.length ? (
            <ul className="divide-line divide-y">
              {recentPosts.map((p) => (
                <li key={String(p._id)} className="flex items-center justify-between gap-4 py-3">
                  <Link
                    href={`/admin/posts/${p._id}`}
                    className="text-ink hover:text-accent min-w-0 truncate font-medium"
                  >
                    {p.title}
                  </Link>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="text-muted text-xs uppercase">{p.locale}</span>
                    <PostStatusBadge status={p.status} publishedAt={p.publishedAt} />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState>No posts yet. Create your first article.</EmptyState>
          )}
        </Panel>
        <Panel title="Quick actions">
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/admin/posts/new"
                className="hover:bg-surface-2 flex items-center gap-2 rounded-lg px-2 py-2 font-medium"
              >
                <FilePlus2 aria-hidden className="text-accent size-4" /> Write a new article
              </Link>
            </li>
            {canMessages ? (
              <li>
                <Link
                  href="/admin/messages"
                  className="hover:bg-surface-2 flex items-center gap-2 rounded-lg px-2 py-2 font-medium"
                >
                  <Inbox aria-hidden className="text-accent size-4" /> Review enquiries
                </Link>
              </li>
            ) : null}
            {hasRole(user, "admin") ? (
              <li>
                <Link
                  href="/admin/settings"
                  className="hover:bg-surface-2 flex items-center gap-2 rounded-lg px-2 py-2 font-medium"
                >
                  <Settings aria-hidden className="text-accent size-4" /> Site & SEO settings
                </Link>
              </li>
            ) : null}
          </ul>
        </Panel>
        {canMessages ? (
          <Panel
            title="Recent messages"
            className="lg:col-span-3"
            actions={
              <Link href="/admin/messages" className="text-accent text-sm font-medium">
                Inbox
              </Link>
            }
          >
            {recentMessages.length ? (
              <ul className="divide-line divide-y">
                {recentMessages.map((m) => (
                  <li key={String(m._id)} className="flex items-center justify-between gap-4 py-3">
                    <Link
                      href={`/admin/messages/${m._id}`}
                      className="text-ink hover:text-accent min-w-0 truncate font-medium"
                    >
                      {m.name}
                      {m.company ? <span className="text-muted"> · {m.company}</span> : null}
                    </Link>
                    <span className="text-muted shrink-0 text-xs">
                      {m.status === "new" ? (
                        <span className="text-accent mr-2 font-semibold">NEW</span>
                      ) : null}
                      {new Date(m.createdAt).toLocaleDateString("en-GB")}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState>No messages yet.</EmptyState>
            )}
          </Panel>
        ) : null}
      </div>
    </AdminPage>
  );
}
