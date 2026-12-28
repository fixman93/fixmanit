import type { Metadata } from "next";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLegal } from "@/content";
import { getSettings } from "@/data/settings";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/site/legal-page";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacy-policy">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const doc = getLegal(locale, "privacy");
  return buildMetadata({
    locale,
    path: "/privacy-policy",
    title: doc.seoTitle,
    description: doc.seoDescription,
  });
}

export default async function PrivacyPolicyPage({ params }: PageProps<"/[locale]/privacy-policy">) {
  const locale = await resolveLocale(params);
  const settings = await getSettings();
  return (
    <LegalPage
      locale={locale}
      t={getDictionary(locale)}
      doc={getLegal(locale, "privacy")}
      path="/privacy-policy"
      settings={settings}
    />
  );
}
