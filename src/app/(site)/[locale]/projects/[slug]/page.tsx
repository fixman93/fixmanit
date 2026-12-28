import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { locales } from "@/i18n/config";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getIndustry, getService } from "@/content";
import { defaultProjects } from "@/content/projects";
import { getProjectBySlug, getPublishedProjects } from "@/data/projects";
import { getSettings } from "@/data/settings";
import { buildMetadata, localePath } from "@/lib/seo";
import { caseStudyJsonLd } from "@/lib/jsonld";
import { Container, Eyebrow, Section } from "@/components/ui/container";
import { PageHero } from "@/components/site/page-hero";
import { ProjectVisual } from "@/components/site/project-visual";
import { ProjectCard } from "@/components/site/project-card";
import { CtaSection } from "@/components/site/cta-section";
import { JsonLd } from "@/components/site/json-ld";

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  const slugs = projects.length ? projects.map((p) => p.slug) : defaultProjects.map((p) => p.slug);
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  const tr = project.translations[locale];
  return buildMetadata({
    locale,
    path: `/projects/${slug}`,
    title: tr.seoTitle || tr.title,
    description: tr.seoDescription || tr.summary,
    image: project.coverImage || null,
    imageAlt: tr.title,
    // Only advertise locales that have a translation.
    availableLocales: locales
      .filter((l) => project.translations[l].title)
      .map((l) => ({ locale: l, path: `/projects/${slug}` })),
  });
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  const tr = project?.translations[locale];
  if (!project || !tr?.title) notFound();
  const t = getDictionary(locale);
  const [all, settings] = await Promise.all([getPublishedProjects(), getSettings()]);
  const others = all.filter((p) => p.slug !== slug).slice(0, 2);
  const path = `/projects/${slug}`;

  const blocks: { label: string; paragraphs: string[] }[] = [
    { label: t.projectsPage.challenge, paragraphs: tr.challenge },
    { label: t.projectsPage.approach, paragraphs: tr.approach },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        crumbLabel={t.breadcrumbs.label}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.projects, path: "/projects" },
          { name: tr.title, path },
        ]}
        eyebrow={tr.category}
        title={
          <>
            {tr.title}
            <span className="em-serif text-ink-soft mt-2 block text-[0.6em] leading-tight">
              {tr.tagline}
            </span>
          </>
        }
        body={<p>{tr.summary}</p>}
      />

      <Section className="pb-0 sm:pb-0">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ProjectVisual
              slug={project.slug}
              coverImage={project.coverImage}
              title={tr.title}
              priority
            />
          </div>
          <dl className="rounded-card border-line bg-surface grid content-start gap-6 border p-7 lg:col-span-4">
            <div>
              <dt className="text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                {t.projectsPage.services}
              </dt>
              <dd className="mt-3 space-y-1.5">
                {project.services.map((s) => (
                  <Link
                    key={s}
                    href={localePath(locale, `/services/${s}`)}
                    className="text-ink hover:text-accent block font-medium"
                  >
                    {getService(locale, s)?.name ?? s}
                  </Link>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                {t.projectsPage.industries}
              </dt>
              <dd className="mt-3 space-y-1.5">
                {project.industries.map((i) => (
                  <Link
                    key={i}
                    href={localePath(locale, `/industries/${i}`)}
                    className="text-ink hover:text-accent block font-medium"
                  >
                    {getIndustry(locale, i)?.name ?? i}
                  </Link>
                ))}
              </dd>
            </div>
            {project.technologies.length ? (
              <div>
                <dt className="text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                  {t.common.technologies}
                </dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border-line text-ink-soft rounded-full border px-3 py-1 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            ) : null}
            {project.websiteUrl ? (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent inline-flex items-center gap-1.5 font-semibold"
              >
                {t.projectsPage.visit} <ArrowUpRight aria-hidden className="size-4" />
              </a>
            ) : null}
          </dl>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="divide-line border-line divide-y border-y">
            {blocks.map((block, i) => (
              <section key={block.label} className="reveal grid gap-6 py-12 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <Eyebrow index={String(i + 1).padStart(2, "0")}>{block.label}</Eyebrow>
                </div>
                <div className="text-ink-soft space-y-5 text-lg leading-relaxed lg:col-span-8">
                  <h2 className="sr-only">{block.label}</h2>
                  {block.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
            <section className="grid gap-6 py-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Eyebrow index="03">{t.projectsPage.features}</Eyebrow>
              </div>
              <div className="lg:col-span-8">
                <h2 className="sr-only">{t.projectsPage.features}</h2>
                <ul className="rounded-card border-line bg-line grid gap-px overflow-hidden border sm:grid-cols-2">
                  {tr.features.map((f) => (
                    <li key={f.title} className="bg-surface p-6">
                      <h3 className="text-ink font-semibold">{f.title}</h3>
                      <p className="text-muted mt-2 leading-relaxed">{f.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
            <section className="reveal grid gap-6 py-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Eyebrow index="04">{t.projectsPage.outcome}</Eyebrow>
              </div>
              <div className="text-ink-soft space-y-5 text-lg leading-relaxed lg:col-span-8">
                <h2 className="sr-only">{t.projectsPage.outcome}</h2>
                {tr.outcome.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          </div>
        </Container>
      </Section>

      {others.length ? (
        <Section className="border-line bg-surface/50 border-t">
          <Container>
            <h2 className="text-ink text-3xl font-semibold">{t.projectsPage.moreProjects}</h2>
            <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
              {others.map((p) => (
                <ProjectCard
                  key={p.slug}
                  locale={locale}
                  project={p}
                  cta={t.common.readCaseStudy}
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaSection locale={locale} t={t} email={settings.contactEmail} />
      <JsonLd
        data={caseStudyJsonLd({
          locale,
          path,
          name: tr.title,
          description: tr.seoDescription || tr.summary,
          dateModified: project.updatedAt,
        })}
      />
    </>
  );
}
