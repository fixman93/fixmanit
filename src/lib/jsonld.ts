import type { Locale } from "@/i18n/config";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { localePath } from "@/lib/seo";
import type { PublicSettings } from "@/data/settings";

type Json = Record<string, unknown>;

export const ORG_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

const AREA_SERVED = [
  { "@type": "City", name: "Maribor" },
  { "@type": "Country", name: "Slovenia" },
  { "@type": "Place", name: "European Union" },
];

export function organizationJsonLd(settings: PublicSettings): Json {
  const sameAs = [
    settings.linkedinUrl,
    settings.githubUrl,
    settings.xHandle ? `https://x.com/${settings.xHandle.replace(/^@/, "")}` : "",
  ].filter(Boolean);
  const hasAddress = settings.streetAddress || settings.city;
  return {
    "@context": "https://schema.org",
    // ProfessionalService is a LocalBusiness type, so Google can tie the company to its address.
    "@type": hasAddress ? ["Organization", "ProfessionalService"] : "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/og-image/en.png"),
    email: settings.contactEmail || undefined,
    telephone: settings.phone || undefined,
    ...(settings.vatId
      ? /^SI/i.test(settings.vatId)
        ? { vatID: settings.vatId }
        : { taxID: settings.vatId }
      : {}),
    ...(settings.registrationNumber ? { identifier: settings.registrationNumber } : {}),
    address: hasAddress
      ? {
          "@type": "PostalAddress",
          streetAddress: settings.streetAddress || undefined,
          postalCode: settings.postalCode || undefined,
          addressLocality: settings.city || undefined,
          addressCountry: siteConfig.country,
        }
      : { "@type": "PostalAddress", addressCountry: siteConfig.country },
    areaServed: AREA_SERVED,
    knowsLanguage: ["en", "sl"],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteJsonLd(locale: Locale): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: locale,
    publisher: { "@id": ORG_ID },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(locale: Locale, crumbs: Crumb[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(localePath(locale, c.path)),
    })),
  };
}

export function serviceJsonLd(args: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  serviceType: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: args.name,
    serviceType: args.serviceType,
    description: args.description,
    url: absoluteUrl(localePath(args.locale, args.path)),
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED,
    inLanguage: args.locale,
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleJsonLd(args: {
  locale: Locale;
  path: string;
  headline: string;
  description: string;
  image?: string | null;
  datePublished: string;
  dateModified: string;
  authorName?: string;
  section?: string;
  keywords?: string[];
}): Json {
  const url = absoluteUrl(localePath(args.locale, args.path));
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: args.headline.slice(0, 110),
    description: args.description,
    image: args.image ? [absoluteUrl(args.image)] : undefined,
    datePublished: args.datePublished,
    dateModified: args.dateModified,
    inLanguage: args.locale,
    author: args.authorName ? { "@type": "Person", name: args.authorName } : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    articleSection: args.section,
    keywords: args.keywords?.length ? args.keywords.join(", ") : undefined,
  };
}

export function caseStudyJsonLd(args: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  dateModified?: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: args.name,
    description: args.description,
    url: absoluteUrl(localePath(args.locale, args.path)),
    inLanguage: args.locale,
    creator: { "@id": ORG_ID },
    dateModified: args.dateModified,
  };
}

/** Serialise JSON-LD safely for inline <script> output (prevents </script> breakouts). */
export function serializeJsonLd(data: Json | Json[]): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
