import type { Metadata } from "next";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLegal } from "@/content";
import { getSettings } from "@/data/settings";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/site/legal-page";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/terms-and-conditions">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const doc = getLegal(locale, "terms");
  return buildMetadata({
    locale,
    path: "/terms-and-conditions",
    title: doc.seoTitle,
    description: doc.seoDescription,
  });
}

export default async function TermsPage({ params }: PageProps<"/[locale]/terms-and-conditions">) {
  const locale = await resolveLocale(params);
  const settings = await getSettings();
  return (
    <LegalPage
      locale={locale}
      t={getDictionary(locale)}
      doc={getLegal(locale, "terms")}
      path="/terms-and-conditions"
      settings={settings}
    />
  );
}
