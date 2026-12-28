import type { Metadata } from "next";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getCategories, getPublishedPosts } from "@/data/blog";
import { getSettings } from "@/data/settings";
import { buildMetadata } from "@/lib/seo";
import { BlogIndex } from "@/components/blog/blog-index";

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/blog",
    title: t.blog.seoTitle,
    description: t.blog.seoDescription,
  });
}

export default async function BlogPage({ params }: PageProps<"/[locale]/blog">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const settings = await getSettings();
  const [posts, categories] = await Promise.all([
    getPublishedPosts(locale, 1, settings.blogPostsPerPage),
    getCategories(locale),
  ]);
  return (
    <BlogIndex
      locale={locale}
      t={t}
      posts={posts}
      categories={categories}
      title={t.blog.title}
      body={t.blog.body}
      basePath="/blog"
      crumbs={[
        { name: t.nav.home, path: "/" },
        { name: t.nav.blog, path: "/blog" },
      ]}
    />
  );
}
