import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getIndustries } from "@/content";
import { getSettings } from "@/data/settings";
import { buildMetadata, localePath } from "@/lib/seo";
import { Container, Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/site/page-hero";
import { CtaSection } from "@/components/site/cta-section";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/industries">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/industries",
    title: t.industriesPage.seoTitle,
    description: t.industriesPage.seoDescription,
  });
}

export default async function IndustriesPage({ params }: PageProps<"/[locale]/industries">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const industries = getIndustries(locale);
  const settings = await getSettings();
  return (
    <>
      <PageHero
        locale={locale}
        crumbLabel={t.breadcrumbs.label}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.industries, path: "/industries" },
        ]}
        eyebrow={t.industriesPage.eyebrow}
        title={t.industriesPage.title}
        body={t.industriesPage.body}
      />
      <Section>
        <Container className="grid gap-6 md:grid-cols-2">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={localePath(locale, `/industries/${industry.slug}`)}
              className="group rounded-card border-line bg-surface hover:border-line-strong flex flex-col border p-8 transition-colors sm:p-10"
            >
              <span className="bg-accent-soft text-accent inline-flex size-12 items-center justify-center rounded-xl">
                <Icon name={industry.icon} className="size-6" />
              </span>
              <h2 className="text-ink mt-8 text-2xl font-semibold">{industry.name}</h2>
              <p className="text-muted mt-3 flex-1 text-lg leading-relaxed">{industry.summary}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {industry.capabilities.slice(0, 4).map((c) => (
                  <li
                    key={c}
                    className="border-line text-ink-soft rounded-full border px-3 py-1 text-sm"
                  >
                    {c}
                  </li>
                ))}
              </ul>
              <span className="text-accent mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                {t.common.learnMore}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </Link>
          ))}
        </Container>
      </Section>
      <CtaSection locale={locale} t={t} email={settings.contactEmail} />
    </>
  );
}
