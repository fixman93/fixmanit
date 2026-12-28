import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { locales } from "@/i18n/config";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getIndustry, getService } from "@/content";
import { serviceSlugs } from "@/content/types";
import { getPublishedProjects } from "@/data/projects";
import { getSettings } from "@/data/settings";
import { buildMetadata, localePath } from "@/lib/seo";
import { serviceJsonLd } from "@/lib/jsonld";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/site/page-hero";
import { ItemGrid } from "@/components/site/item-grid";
import { ProcessSteps } from "@/components/site/process-steps";
import { ProjectCard } from "@/components/site/project-card";
import { Faq } from "@/components/site/faq";
import { CtaSection } from "@/components/site/cta-section";
import { JsonLd } from "@/components/site/json-ld";

export function generateStaticParams() {
  return locales.flatMap((locale) => serviceSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const service = getService(locale, slug);
  if (!service) return {};
  return buildMetadata({
    locale,
    path: `/services/${slug}`,
    title: service.seoTitle,
    description: service.seoDescription,
  });
}

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const service = getService(locale, slug);
  if (!service) notFound();
  const t = getDictionary(locale);
  const [projects, settings] = await Promise.all([getPublishedProjects(), getSettings()]);
  const related = projects.filter((p) => service.relatedProjects.includes(p.slug));
  const relatedServices = service.relatedServices
    .map((s) => getService(locale, s))
    .filter((s) => !!s);
  const relatedIndustries = service.relatedIndustries
    .map((s) => getIndustry(locale, s))
    .filter((s) => !!s);
  const path = `/services/${slug}`;

  return (
    <>
      <PageHero
        locale={locale}
        crumbLabel={t.breadcrumbs.label}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.services, path: "/services" },
          { name: service.name, path },
        ]}
        eyebrow={service.name}
        title={service.h1}
        body={<p>{service.intro[0]}</p>}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={localePath(locale, "/contact")} size="lg">
            {t.home.primaryCta}
            <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
          <ButtonLink href={localePath(locale, "/projects")} size="lg" variant="secondary">
            {t.home.secondaryCta}
          </ButtonLink>
        </div>
      </PageHero>

      {/* Introduction + problems */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={service.name} title={t.servicesPage.problemsTitle} />
            {service.intro.slice(1).map((p) => (
              <p key={p} className="text-ink-soft mt-6 text-lg leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-7">
            <ItemGrid items={service.problems} className="sm:grid-cols-1 lg:pt-14" />
          </div>
        </Container>
      </Section>

      {/* Detailed description */}
      <Section className="border-line bg-surface/50 border-t">
        <Container>
          <Eyebrow>{t.servicesPage.approachTitle}</Eyebrow>
          <div className="divide-line border-line mt-10 divide-y border-y">
            {service.sections.map((section) => (
              <div key={section.title} className="reveal grid gap-6 py-10 lg:grid-cols-12">
                <h2 className="text-ink text-2xl font-semibold lg:col-span-4">{section.title}</h2>
                <div className="text-ink-soft space-y-4 text-lg leading-relaxed lg:col-span-8">
                  {section.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section>
        <Container>
          <SectionHeading eyebrow={t.home.processLabel} title={t.servicesPage.processTitle} />
          <div className="mt-12">
            <ProcessSteps steps={service.process} />
          </div>
        </Container>
      </Section>

      {/* Benefits + technologies */}
      <Section className="border-line bg-surface/50 border-t">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={service.name} title={t.servicesPage.benefitsTitle} />
            <ItemGrid items={service.benefits} variant="check" className="mt-12" />
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-card border-line bg-surface border p-7">
              <h2 className="text-muted text-sm font-semibold tracking-[0.14em] uppercase">
                {t.common.technologies}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="border-line bg-background text-ink rounded-full border px-3 py-1 text-sm font-medium"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              {relatedIndustries.length ? (
                <>
                  <h2 className="text-muted mt-8 text-sm font-semibold tracking-[0.14em] uppercase">
                    {t.common.relatedIndustries}
                  </h2>
                  <ul className="mt-4 space-y-2">
                    {relatedIndustries.map((industry) => (
                      <li key={industry.slug}>
                        <Link
                          href={localePath(locale, `/industries/${industry.slug}`)}
                          className="text-ink hover:text-accent inline-flex items-center gap-2 font-semibold"
                        >
                          <Icon name={industry.icon} className="text-accent size-4" />
                          {industry.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
          </aside>
        </Container>
      </Section>

      {/* Case studies */}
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

      {/* FAQ */}
      <Section className="border-line border-t">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={t.common.faq} />
          </div>
          <div className="lg:col-span-8">
            <Faq items={service.faqs} />
          </div>
        </Container>
      </Section>

      {/* Related services */}
      <Section className="border-line bg-surface/50 border-t py-16 sm:py-20">
        <Container>
          <h2 className="text-muted text-sm font-semibold tracking-[0.14em] uppercase">
            {t.common.relatedServices}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {relatedServices.map((s) => (
              <li key={s.slug}>
                <Link
                  href={localePath(locale, `/services/${s.slug}`)}
                  className="group rounded-card border-line bg-surface hover:border-line-strong flex h-full items-start gap-4 border p-5"
                >
                  <Icon name={s.icon} className="text-accent mt-0.5 size-5 shrink-0" />
                  <span>
                    <span className="text-ink group-hover:text-accent block font-semibold">
                      {s.name}
                    </span>
                    <span className="text-muted mt-1 block text-sm leading-relaxed">
                      {s.summary}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaSection
        locale={locale}
        t={t}
        email={settings.contactEmail}
        title={service.cta.title}
        body={service.cta.body}
      />
      <JsonLd
        data={serviceJsonLd({
          locale,
          path,
          name: service.name,
          description: service.seoDescription,
          serviceType: service.name,
        })}
      />
    </>
  );
}
