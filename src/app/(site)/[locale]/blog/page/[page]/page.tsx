import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/config";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCategories, getPublishedPosts } from "@/data/blog";
import { getSettings } from "@/data/settings";
import { buildMetadata } from "@/lib/seo";
import { parsePage } from "@/lib/blog-params";
import { BlogIndex } from "@/components/blog/blog-index";

export async function generateStaticParams() {
  const settings = await getSettings();
  const params: { locale: string; page: string }[] = [];
  for (const locale of locales) {
    const { totalPages } = await getPublishedPosts(locale, 1, settings.blogPostsPerPage);
    for (let p = 2; p <= totalPages; p++) params.push({ locale, page: String(p) });
  }
  // Cache Components requires at least one entry; page 2 of an empty blog renders a 404.
  return params.length ? params : [{ locale: "en", page: "2" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/blog/page/[page]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const page = parsePage((await params).page);
  if (!page) return {};
  const t = getDictionary(locale);
  return buildMetadata({
    locale,
    path: `/blog/page/${page}`,
    title: `${t.blog.seoTitle} – ${t.common.page} ${page}`,
    description: t.blog.seoDescription,
  });
}

export default async function BlogPaginatedPage({
  params,
}: PageProps<"/[locale]/blog/page/[page]">) {
  const locale = await resolveLocale(params);
  const page = parsePage((await params).page);
  if (!page || page < 2) notFound();
  const t = getDictionary(locale);
  const settings = await getSettings();
  const [posts, categories] = await Promise.all([
    getPublishedPosts(locale, page, settings.blogPostsPerPage),
    getCategories(locale),
  ]);
  if (page > posts.totalPages || posts.items.length === 0) notFound();
  return (
    <BlogIndex
      locale={locale}
      t={t}
      posts={posts}
      categories={categories}
      title={`${t.blog.title} · ${t.common.page} ${page}`}
      body={t.blog.body}
      basePath="/blog"
      crumbs={[
        { name: t.nav.home, path: "/" },
        { name: t.nav.blog, path: "/blog" },
        { name: `${t.common.page} ${page}`, path: `/blog/page/${page}` },
      ]}
    />
  );
}
