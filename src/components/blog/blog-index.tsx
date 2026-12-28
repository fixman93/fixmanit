import Link from "next/link";
import { Rss } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Paginated, PostSummary, PublicCategory } from "@/data/blog";
import { localePath } from "@/lib/seo";
import type { Crumb } from "@/lib/jsonld";
import { cn } from "@/lib/utils";
import { Container, Section } from "@/components/ui/container";
import { PageHero } from "@/components/site/page-hero";
import { PostCard } from "@/components/blog/post-card";
import { Pagination } from "@/components/blog/pagination";

export function BlogIndex({
  locale,
  t,
  posts,
  categories,
  activeCategory,
  title,
  body,
  crumbs,
  basePath,
}: {
  locale: Locale;
  t: Dictionary;
  posts: Paginated<PostSummary>;
  categories: PublicCategory[];
  activeCategory?: string;
  title: string;
  body: string;
  crumbs: Crumb[];
  /** Path of page 1, e.g. "/blog" or "/blog/category/automation". */
  basePath: string;
}) {
  const visibleCategories = categories.filter((c) => c.postCount > 0);
  const chip = "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors";
  return (
    <>
      <PageHero
        locale={locale}
        crumbLabel={t.breadcrumbs.label}
        crumbs={crumbs}
        eyebrow={t.blog.eyebrow}
        title={title}
        body={body}
      >
        <a
          href={localePath(locale, "/blog/feed.xml")}
          className="text-muted hover:text-accent mt-6 inline-flex items-center gap-2 text-sm font-semibold"
        >
          <Rss aria-hidden className="size-4" /> {t.blog.rss}
        </a>
      </PageHero>
      <Section className="pt-12 sm:pt-14">
        <Container>
          {visibleCategories.length ? (
            <nav aria-label={t.blog.categories} className="mb-12 flex flex-wrap gap-2">
              <Link
                href={localePath(locale, "/blog")}
                aria-current={!activeCategory ? "page" : undefined}
                className={cn(
                  chip,
                  !activeCategory
                    ? "border-ink bg-ink text-background"
                    : "border-line text-ink-soft hover:border-line-strong",
                )}
              >
                {t.blog.all}
              </Link>
              {visibleCategories.map((c) => (
                <Link
                  key={c.slug}
                  href={localePath(locale, `/blog/category/${c.slug}`)}
                  aria-current={activeCategory === c.slug ? "page" : undefined}
                  className={cn(
                    chip,
                    activeCategory === c.slug
                      ? "border-ink bg-ink text-background"
                      : "border-line text-ink-soft hover:border-line-strong",
                  )}
                >
                  {c.name} <span className="opacity-60">{c.postCount}</span>
                </Link>
              ))}
            </nav>
          ) : null}
          {posts.items.length ? (
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {posts.items.map((post) => (
                <PostCard key={post.id} locale={locale} post={post} minRead={t.common.minRead} />
              ))}
            </div>
          ) : (
            <p className="rounded-card border-line-strong text-muted max-w-xl border border-dashed p-8">
              {t.blog.empty}
            </p>
          )}
          <Pagination
            page={posts.page}
            totalPages={posts.totalPages}
            hrefFor={(p) => localePath(locale, p === 1 ? basePath : `${basePath}/page/${p}`)}
            labels={{ previous: t.common.previous, next: t.common.next, page: t.common.page }}
          />
        </Container>
      </Section>
    </>
  );
}
