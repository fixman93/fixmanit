import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/config";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getAllPostRefs, getPost, getRelatedPosts } from "@/data/blog";
import { getSettings } from "@/data/settings";
import { buildMetadata } from "@/lib/seo";
import { articleJsonLd } from "@/lib/jsonld";
import { PLACEHOLDER } from "@/lib/blog-params";
import { ArticleView } from "@/components/blog/article-view";
import { CtaSection } from "@/components/site/cta-section";
import { JsonLd } from "@/components/site/json-ld";

export async function generateStaticParams() {
  const refs = await getAllPostRefs();
  const params = refs
    .filter((r) => locales.includes(r.locale))
    .map((r) => ({ locale: r.locale, slug: r.slug }));
  // Cache Components needs at least one entry. Other slugs render on demand and are then cached.
  return params.length ? params : [{ locale: "en", slug: PLACEHOLDER }];
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/blog/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const post = await getPost(locale, slug);
  if (!post) return {};
  const settings = await getSettings();
  return buildMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    canonical: post.canonicalUrl || undefined,
    image: post.ogImage || post.featuredImage?.url || settings.defaultOgImage || null,
    imageAlt: post.featuredImage?.alt || post.title,
    type: "article",
    noIndex: post.noIndex,
    noFollow: post.noFollow,
    availableLocales: post.translations.map((tr) => ({
      locale: tr.locale,
      path: `/blog/${tr.slug}`,
    })),
    openGraph: { title: post.ogTitle, description: post.ogDescription },
    twitter: { title: post.twitterTitle, description: post.twitterDescription },
    xHandle: settings.xHandle,
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: post.author ? [post.author.name] : undefined,
      section: post.category?.name,
      tags: post.tags.map((t) => t.name),
    },
  });
}

export default async function BlogPostPage({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const post = await getPost(locale, slug);
  if (!post) notFound();
  const t = getDictionary(locale);
  const [related, settings] = await Promise.all([
    getRelatedPosts(
      locale,
      post.id,
      post.category?.id ?? null,
      post.tags.map((tag) => tag.id),
      3,
    ),
    getSettings(),
  ]);
  return (
    <>
      <ArticleView locale={locale} t={t} post={post} related={related} />
      <CtaSection locale={locale} t={t} email={settings.contactEmail} />
      <JsonLd
        data={articleJsonLd({
          locale,
          path: `/blog/${slug}`,
          headline: post.title,
          description: post.seoDescription || post.excerpt,
          image: post.ogImage || post.featuredImage?.url,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          authorName: post.author?.name,
          section: post.category?.name,
          keywords: post.tags.map((tag) => tag.name),
        })}
      />
    </>
  );
}
