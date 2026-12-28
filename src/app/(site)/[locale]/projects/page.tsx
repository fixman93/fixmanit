import type { Metadata } from "next";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getPublishedProjects } from "@/data/projects";
import { getSettings } from "@/data/settings";
import { buildMetadata } from "@/lib/seo";
import { Container, Section } from "@/components/ui/container";
import { PageHero } from "@/components/site/page-hero";
import { ProjectCard } from "@/components/site/project-card";
import { CtaSection } from "@/components/site/cta-section";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/projects",
    title: t.projectsPage.seoTitle,
    description: t.projectsPage.seoDescription,
  });
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const [projects, settings] = await Promise.all([getPublishedProjects(), getSettings()]);
  return (
    <>
      <PageHero
        locale={locale}
        crumbLabel={t.breadcrumbs.label}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.projects, path: "/projects" },
        ]}
        eyebrow={t.projectsPage.eyebrow}
        title={t.projectsPage.title}
        body={t.projectsPage.body}
      />
      <Section>
        <Container className="grid gap-16 md:grid-cols-2 md:gap-10">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              locale={locale}
              project={project}
              cta={t.common.readCaseStudy}
            />
          ))}
        </Container>
      </Section>
      <CtaSection locale={locale} t={t} email={settings.contactEmail} />
    </>
  );
}
