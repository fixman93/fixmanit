import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../../globals.css";
import { htmlLang, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getSettings } from "@/data/settings";
import { manrope, newsreader } from "@/lib/fonts";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { localePath } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { getCurrentYear } from "@/lib/time";
import { cn } from "@/lib/utils";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { JsonLd } from "@/components/site/json-ld";
import { ThemeScript } from "@/components/site/theme-script";
import { ConsentAndAnalytics } from "@/components/site/consent-and-analytics";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0e15" },
  ],
  colorScheme: "light dark",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  const settings = await getSettings();
  const google =
    process.env.GOOGLE_SITE_VERIFICATION || settings.googleSiteVerification || undefined;
  const bing = process.env.BING_SITE_VERIFICATION || settings.bingSiteVerification || undefined;
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t.meta.siteTitle, template: `%s | ${siteConfig.name}` },
    description: t.meta.siteDescription,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
    creator: siteConfig.legalName,
    publisher: siteConfig.legalName,
    formatDetection: { email: false, address: false, telephone: false },
    verification: {
      google,
      ...(bing ? { other: { "msvalidate.01": bing } } : {}),
    },
    alternates: {
      types: {
        "application/rss+xml": [
          {
            url: localePath(locale, "/blog/feed.xml"),
            title: `${siteConfig.name} – ${t.blog.title}`,
          },
        ],
      },
    },
    openGraph: { siteName: siteConfig.name },
  };
}

export default async function SiteLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const [settings, year] = await Promise.all([getSettings(), getCurrentYear()]);

  return (
    <html
      lang={htmlLang[locale]}
      className={cn(manrope.variable, newsreader.variable)}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SiteHeader locale={locale} t={t} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} t={t} settings={settings} year={year} />
        <JsonLd data={[organizationJsonLd(settings), websiteJsonLd(locale)]} />
        <ConsentAndAnalytics
          gaId={process.env.NEXT_PUBLIC_GA_ID}
          gtmId={process.env.NEXT_PUBLIC_GTM_ID}
          labels={t.consent}
          privacyHref={localePath(locale, "/privacy-policy")}
        />
      </body>
    </html>
  );
}
