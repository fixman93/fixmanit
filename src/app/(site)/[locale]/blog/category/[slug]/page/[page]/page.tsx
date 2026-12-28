import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/config";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCategories, getCategoryWithPosts } from "@/data/blog";
import { getSettings } from "@/data/settings";
import { buildMetadata } from "@/lib/seo";
import { PLACEHOLDER, parsePage } from "@/lib/blog-params";
import { BlogIndex } from "@/components/blog/blog-index";

export async function generateStaticParams() {
  const settings = await getSettings();
  const params: { locale: string; slug: string; page: string }[] = [];
  for (const locale of locales) {
    for (const c of await getCategories(locale)) {
      const pages = Math.ceil(c.postCount / settings.blogPostsPerPage);
      for (let p = 2; p <= pages; p++) params.push({ locale, slug: c.slug, page: String(p) });
    }
  }
  return params.length ? params : [{ locale: "en", slug: PLACEHOLDER, page: "2" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/blog/category/[slug]/page/[page]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug, page: raw } = await params;
  const page = parsePage(raw);
  if (!page) return {};
  const t = getDictionary(locale);
  const data = await getCategoryWithPosts(locale, slug, 1, 1);
  if (!data) return {};
  return buildMetadata({
    locale,
    path: `/blog/category/${slug}/page/${page}`,
    title: `${data.category.name} – ${t.blog.title} – ${t.common.page} ${page}`,
    description: data.category.description || t.blog.seoDescription,
  });
}

export default async function CategoryPaginatedPage({
  params,
}: PageProps<"/[locale]/blog/category/[slug]/page/[page]">) {
  const locale = await resolveLocale(params);
  const { slug, page: raw } = await params;
  const page = parsePage(raw);
  if (slug === PLACEHOLDER || !page || page < 2) notFound();
  const t = getDictionary(locale);
  const settings = await getSettings();
  const [data, categories] = await Promise.all([
    getCategoryWithPosts(locale, slug, page, settings.blogPostsPerPage),
    getCategories(locale),
  ]);
  if (!data || data.posts.items.length === 0) notFound();
  return (
    <BlogIndex
      locale={locale}
      t={t}
      posts={data.posts}
      categories={categories}
      activeCategory={slug}
      title={`${data.category.name} · ${t.common.page} ${page}`}
      body={data.category.description || t.blog.body}
      basePath={`/blog/category/${slug}`}
      crumbs={[
        { name: t.nav.home, path: "/" },
        { name: t.nav.blog, path: "/blog" },
        { name: data.category.name, path: `/blog/category/${slug}` },
        { name: `${t.common.page} ${page}`, path: `/blog/category/${slug}/page/${page}` },
      ]}
    />
  );
}
