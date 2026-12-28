import type { Metadata } from "next";
import { defaultLocale, htmlLang, locales, ogLocale, type Locale } from "@/i18n/config";
import { absoluteUrl, siteConfig } from "@/lib/site";

export type PageSeo = {
  locale: Locale;
  /** Path after the locale prefix, starting with "/" ("/" for the homepage). */
  path: string;
  title: string;
  description: string;
  /** Locales in which this page exists. Defaults to all locales (static pages). */
  availableLocales?: { locale: Locale; path: string }[];
  image?: string | null;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  noFollow?: boolean;
  canonical?: string;
  /** Use the title as-is, without the " | FIXMAN" template suffix. */
  absoluteTitle?: boolean;
  openGraph?: { title?: string; description?: string };
  twitter?: { title?: string; description?: string };
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    authors?: string[];
    section?: string;
    tags?: string[];
  };
  xHandle?: string;
};

export function localePath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** hreflang map, including x-default pointing at the default-locale version. */
export function languageAlternates(
  available: { locale: Locale; path: string }[],
): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const alt of available)
    languages[htmlLang[alt.locale]] = absoluteUrl(localePath(alt.locale, alt.path));
  const fallback = available.find((a) => a.locale === defaultLocale) ?? available[0];
  if (fallback) languages["x-default"] = absoluteUrl(localePath(fallback.locale, fallback.path));
  return languages;
}

export function buildMetadata(seo: PageSeo): Metadata {
  const url = absoluteUrl(localePath(seo.locale, seo.path));
  const available = seo.availableLocales ?? locales.map((l) => ({ locale: l, path: seo.path }));
  // Fall back to the generated brand image so every page has a social preview.
  const images = [
    seo.image
      ? { url: absoluteUrl(seo.image), alt: seo.imageAlt ?? seo.title }
      : {
          url: absoluteUrl(`/og-image/${seo.locale}.png`),
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
  ];
  const ogTitle = seo.openGraph?.title || seo.title;
  const ogDescription = seo.openGraph?.description || seo.description;

  return {
    title: seo.absoluteTitle ? { absolute: seo.title } : seo.title,
    description: seo.description,
    alternates: {
      canonical: seo.canonical || url,
      languages: available.length > 1 ? languageAlternates(available) : undefined,
    },
    robots: {
      index: !seo.noIndex,
      follow: !seo.noFollow,
      googleBot: {
        index: !seo.noIndex,
        follow: !seo.noFollow,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: seo.type ?? "website",
      url,
      siteName: siteConfig.name,
      title: ogTitle,
      description: ogDescription,
      locale: ogLocale[seo.locale],
      alternateLocale: available
        .filter((a) => a.locale !== seo.locale)
        .map((a) => ogLocale[a.locale]),
      images,
      ...(seo.type === "article" && seo.article
        ? {
            publishedTime: seo.article.publishedTime,
            modifiedTime: seo.article.modifiedTime,
            authors: seo.article.authors,
            section: seo.article.section,
            tags: seo.article.tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.twitter?.title || ogTitle,
      description: seo.twitter?.description || ogDescription,
      images: images.map((i) => i.url),
      ...(seo.xHandle ? { site: `@${seo.xHandle.replace(/^@/, "")}` } : {}),
    },
  };
}
