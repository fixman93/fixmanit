import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/config";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCategories, getCategoryWithPosts } from "@/data/blog";
import { getSettings } from "@/data/settings";
import { buildMetadata } from "@/lib/seo";
import { PLACEHOLDER } from "@/lib/blog-params";
import { BlogIndex } from "@/components/blog/blog-index";

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    for (const c of await getCategories(locale))
      if (c.postCount > 0) params.push({ locale, slug: c.slug });
  }
  return params.length ? params : [{ locale: "en", slug: PLACEHOLDER }];
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/blog/category/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const t = getDictionary(locale);
  const data = await getCategoryWithPosts(locale, slug, 1, 1);
  if (!data) return {};
  return buildMetadata({
    locale,
    path: `/blog/category/${slug}`,
    title: `${data.category.name} – ${t.blog.title}`,
    description: data.category.description || t.blog.seoDescription,
    // Empty categories are not worth indexing.
    noIndex: data.posts.total === 0,
  });
}

export default async function CategoryPage({
  params,
}: PageProps<"/[locale]/blog/category/[slug]">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const t = getDictionary(locale);
  const settings = await getSettings();
  const [data, categories] = await Promise.all([
    getCategoryWithPosts(locale, slug, 1, settings.blogPostsPerPage),
    getCategories(locale),
  ]);
  if (!data) notFound();
  return (
    <BlogIndex
      locale={locale}
      t={t}
      posts={data.posts}
      categories={categories}
      activeCategory={slug}
      title={data.category.name}
      body={data.category.description || t.blog.body}
      basePath={`/blog/category/${slug}`}
      crumbs={[
        { name: t.nav.home, path: "/" },
        { name: t.nav.blog, path: "/blog" },
        { name: data.category.name, path: `/blog/category/${slug}` },
      ]}
    />
  );
}
