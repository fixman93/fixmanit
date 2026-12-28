import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { locales } from "@/i18n/config";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getIndustry, getService } from "@/content";
import { industrySlugs } from "@/content/types";
import { getPublishedProjects } from "@/data/projects";
import { getSettings } from "@/data/settings";
import { buildMetadata, localePath } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/site/page-hero";
import { ItemGrid } from "@/components/site/item-grid";
import { ProjectCard } from "@/components/site/project-card";
import { Faq } from "@/components/site/faq";
import { CtaSection } from "@/components/site/cta-section";

export function generateStaticParams() {
  return locales.flatMap((locale) => industrySlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/industries/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const industry = getIndustry(locale, slug);
  if (!industry) return {};
  return buildMetadata({
    locale,
    path: `/industries/${slug}`,
    title: industry.seoTitle,
    description: industry.seoDescription,
  });
}

export default async function IndustryPage({ params }: PageProps<"/[locale]/industries/[slug]">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const industry = getIndustry(locale, slug);
  if (!industry) notFound();
  const t = getDictionary(locale);
  const [projects, settings] = await Promise.all([getPublishedProjects(), getSettings()]);
  const related = projects.filter((p) => industry.relatedProjects.includes(p.slug));
  const services = industry.relatedServices.map((s) => getService(locale, s)).filter((s) => !!s);

  return (
    <>
      <PageHero
        locale={locale}
        crumbLabel={t.breadcrumbs.label}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.industries, path: "/industries" },
          { name: industry.name, path: `/industries/${slug}` },
        ]}
        eyebrow={industry.name}
        title={industry.h1}
        body={
          <div className="space-y-4">
            {industry.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        }
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={industry.name} title={t.industriesPage.challengesTitle} />
          </div>
          <div className="lg:col-span-8">
            <ItemGrid items={industry.challenges} />
          </div>
        </Container>
      </Section>
      <Section className="border-line bg-surface/50 border-t">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={industry.name} title={t.industriesPage.solutionsTitle} />
          </div>
          <div className="lg:col-span-8">
            <ItemGrid items={industry.solutions} variant="check" />
            <div className="rounded-card border-line bg-surface mt-14 border p-7">
              <h3 className="text-muted text-sm font-semibold tracking-[0.14em] uppercase">
                {t.industriesPage.capabilitiesTitle}
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {industry.capabilities.map((c) => (
                  <li key={c} className="text-ink-soft flex items-start gap-2.5">
                    <Check
                      aria-hidden
                      className="text-accent mt-1 size-4 shrink-0"
                      strokeWidth={2.5}
                    />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>
      {related.length ? (
        <Section>
          <Container>
            <SectionHeading eyebrow={t.nav.projects} title={t.common.relatedProjects} />
            <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
              {related.map((project) => (
                <ProjectCard
                  key={project.slug}
                  locale={locale}
                  project={project}
                  cta={t.common.readCaseStudy}
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
      <Section className="border-line border-t">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={t.common.faq} />
            <h2 className="text-muted mt-12 text-sm font-semibold tracking-[0.14em] uppercase">
              {t.common.relatedServices}
            </h2>
            <ul className="mt-4 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={localePath(locale, `/services/${s.slug}`)}
                    className="text-ink hover:text-accent inline-flex items-center gap-2.5 font-semibold"
                  >
                    <Icon name={s.icon} className="text-accent size-4" />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <Faq items={industry.faqs} />
          </div>
        </Container>
      </Section>
      <CtaSection locale={locale} t={t} email={settings.contactEmail} />
    </>
  );
}
