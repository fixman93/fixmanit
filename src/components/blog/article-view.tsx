import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { PostDetail, PostSummary } from "@/data/blog";
import { addHeadingIds, sanitizeRichText } from "@/lib/sanitize";
import { localePath } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { Container, Section } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { PostCard } from "@/components/blog/post-card";

type ArticleData = Pick<
  PostDetail,
  | "title"
  | "excerpt"
  | "content"
  | "featuredImage"
  | "category"
  | "tags"
  | "author"
  | "publishedAt"
  | "updatedAt"
  | "readingTime"
  | "slug"
>;

export function ArticleView({
  locale,
  t,
  post,
  related,
}: {
  locale: Locale;
  t: Dictionary;
  post: ArticleData;
  related: PostSummary[];
}) {
  // Sanitised again at render time (defence in depth), then headings get anchor ids.
  const { html, toc } = addHeadingIds(sanitizeRichText(post.content));
  const showUpdated =
    new Date(post.updatedAt).getTime() - new Date(post.publishedAt).getTime() > 86_400_000;

  return (
    <article>
      <header className="border-line border-b">
        <Container className="pt-10 pb-12 sm:pt-14">
          <Breadcrumbs
            locale={locale}
            label={t.breadcrumbs.label}
            items={[
              { name: t.nav.home, path: "/" },
              { name: t.nav.blog, path: "/blog" },
              ...(post.category
                ? [{ name: post.category.name, path: `/blog/category/${post.category.slug}` }]
                : []),
              { name: post.title, path: `/blog/${post.slug}` },
            ]}
          />
          <div className="mt-12 max-w-3xl">
            {post.category ? (
              <Link
                href={localePath(locale, `/blog/category/${post.category.slug}`)}
                className="text-accent text-xs font-semibold tracking-[0.14em] uppercase"
              >
                {post.category.name}
              </Link>
            ) : null}
            <h1 className="text-ink mt-4 text-4xl leading-[1.08] font-semibold sm:text-5xl">
              {post.title}
            </h1>
            {post.excerpt ? (
              <p className="text-muted mt-6 text-xl leading-relaxed">{post.excerpt}</p>
            ) : null}
            <div className="text-muted mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              {post.author ? (
                <span className="flex items-center gap-2.5">
                  {post.author.avatarUrl ? (
                    <Image
                      src={post.author.avatarUrl}
                      alt=""
                      width={32}
                      height={32}
                      className="size-8 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="bg-accent-soft text-accent inline-flex size-8 items-center justify-center rounded-full text-xs font-semibold"
                    >
                      {post.author.name.charAt(0)}
                    </span>
                  )}
                  <span className="text-ink font-semibold">{post.author.name}</span>
                </span>
              ) : null}
              <span>
                {t.common.published}{" "}
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
              </span>
              {showUpdated ? (
                <span>
                  {t.common.updated}{" "}
                  <time dateTime={post.updatedAt}>{formatDate(post.updatedAt, locale)}</time>
                </span>
              ) : null}
              <span>
                {post.readingTime} {t.common.minRead}
              </span>
            </div>
          </div>
        </Container>
      </header>

      {post.featuredImage ? (
        <Container className="pt-10">
          <div className="rounded-card bg-surface-2 relative aspect-[16/8] overflow-hidden">
            <Image
              src={post.featuredImage.url}
              alt={post.featuredImage.alt || post.title}
              fill
              priority
              sizes="(min-width: 1216px) 1152px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      ) : null}

      <Section className="py-14 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <div
              className="prose-site prose prose-lg prose-headings:scroll-mt-24 prose-headings:font-semibold prose-a:font-medium prose-img:rounded-xl max-w-none"
              dangerouslySetInnerHTML={{ __html: html }}
            />
            {post.tags.length ? (
              <div className="border-line mt-12 border-t pt-8">
                <h2 className="text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                  {t.blog.tags}
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <li
                      key={tag.slug}
                      className="border-line text-ink-soft rounded-full border px-3 py-1 text-sm"
                    >
                      #{tag.name}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {post.author?.bio ? (
              <aside className="rounded-card border-line bg-surface mt-10 flex gap-5 border p-6">
                <div>
                  <h2 className="text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                    {t.blog.aboutAuthor}
                  </h2>
                  <p className="text-ink mt-2 font-semibold">
                    {post.author.name}
                    {post.author.jobTitle ? (
                      <span className="text-muted font-normal"> · {post.author.jobTitle}</span>
                    ) : null}
                  </p>
                  <p className="text-muted mt-2 leading-relaxed">{post.author.bio}</p>
                </div>
              </aside>
            ) : null}
          </div>
          {toc.length > 1 ? (
            <aside className="hidden lg:col-span-3 lg:col-start-10 lg:block">
              <nav aria-label={t.blog.toc} className="sticky top-24">
                <h2 className="text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                  {t.blog.toc}
                </h2>
                <ol className="border-line mt-4 space-y-2.5 border-l text-sm">
                  {toc.map((entry) => (
                    <li key={entry.id} className={entry.level === 3 ? "pl-7" : "pl-4"}>
                      <a
                        href={`#${entry.id}`}
                        className="text-ink-soft hover:border-accent hover:text-ink -ml-px block border-l border-transparent"
                      >
                        {entry.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          ) : null}
        </Container>
      </Section>

      {related.length ? (
        <Section className="border-line bg-surface/50 border-t py-16 sm:py-20">
          <Container>
            <h2 className="text-ink text-3xl font-semibold">{t.blog.related}</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.id} locale={locale} post={p} minRead={t.common.minRead} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </article>
  );
}
