import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getIndustries, getServices } from "@/content";
import { getPublishedProjects } from "@/data/projects";
import { getLatestPosts } from "@/data/blog";
import { getSettings } from "@/data/settings";
import { buildMetadata, localePath } from "@/lib/seo";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { HeroVisual } from "@/components/site/hero-visual";
import { ServiceCard } from "@/components/site/service-card";
import { ProjectCard } from "@/components/site/project-card";
import { ProcessSteps } from "@/components/site/process-steps";
import { CtaSection } from "@/components/site/cta-section";
import { PostCard } from "@/components/blog/post-card";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const settings = await getSettings();
  return buildMetadata({
    locale,
    path: "/",
    title: t.meta.siteTitle,
    absoluteTitle: true,
    description: t.home.seoDescription,
    image: settings.defaultOgImage || null,
    xHandle: settings.xHandle,
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const services = getServices(locale).slice(0, 6);
  const industries = getIndustries(locale);
  const [projects, posts, settings] = await Promise.all([
    getPublishedProjects(),
    getLatestPosts(locale, 3),
    getSettings(),
  ]);
  const featured = projects.filter((p) => p.featured).slice(0, 2);

  return (
    <>
      {/* 1 — Hero */}
      <section className="border-line relative overflow-hidden border-b">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
        <Container className="relative grid items-center gap-14 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:pt-24 lg:pb-28">
          <div className="animate-rise">
            <Eyebrow>{t.home.eyebrow}</Eyebrow>
            <h1 className="text-ink mt-7 text-[2.6rem] leading-[1.02] font-semibold sm:text-6xl lg:text-[4.4rem]">
              {t.home.heroTitleA} <span className="em-serif text-accent">{t.home.heroTitleEm}</span>{" "}
              {t.home.heroTitleB}
            </h1>
            <p className="text-muted mt-7 max-w-xl text-lg leading-relaxed sm:text-xl">
              {t.home.heroBody}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={localePath(locale, "/contact")} size="lg">
                {t.home.primaryCta}
                <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href={localePath(locale, "/projects")} size="lg" variant="secondary">
                {t.home.secondaryCta}
              </ButtonLink>
            </div>
            <ul className="text-ink-soft mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
              {t.home.heroPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <Check aria-hidden className="text-accent size-4" strokeWidth={2.5} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-rise [animation-delay:120ms]">
            <HeroVisual />
          </div>
        </Container>
      </section>

      {/* 2 — Introduction */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading index="01" eyebrow={t.home.introLabel} title={t.home.introTitle} />
          </div>
          <div className="text-ink-soft space-y-5 text-lg leading-relaxed lg:col-span-7 lg:pt-12">
            {t.home.introBody.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <dl className="rounded-card border-line bg-line grid grid-cols-2 gap-px overflow-hidden border pt-0 sm:grid-cols-4">
              {t.home.introFacts.map((fact) => (
                <div key={fact.label} className="bg-surface p-4">
                  <dt className="text-muted text-xs">{fact.label}</dt>
                  <dd className="text-ink mt-1 text-sm font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>

      {/* 3 — Services */}
      <Section className="border-line bg-surface/50 border-t">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              index="02"
              eyebrow={t.home.servicesLabel}
              title={t.home.servicesTitle}
              body={t.home.servicesBody}
            />
            <ButtonLink
              href={localePath(locale, "/services")}
              variant="outline"
              className="self-start md:self-auto"
            >
              {t.nav.allServices}
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <div key={service.slug} className="reveal">
                <ServiceCard locale={locale} service={service} index={i} />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4 — Featured projects */}
      <Section>
        <Container>
          <SectionHeading
            index="03"
            eyebrow={t.home.projectsLabel}
            title={t.home.projectsTitle}
            body={t.home.projectsBody}
          />
          <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-10">
            {featured.map((project) => (
              <div key={project.slug} className="reveal">
                <ProjectCard locale={locale} project={project} cta={t.common.readCaseStudy} />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5 — Industries */}
      <Section className="border-line bg-surface/50 border-y">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="04"
              eyebrow={t.home.industriesLabel}
              title={t.home.industriesTitle}
              body={t.home.industriesBody}
            />
          </div>
          <div className="grid gap-5 lg:col-span-7">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={localePath(locale, `/industries/${industry.slug}`)}
                className="reveal group rounded-card border-line bg-surface hover:border-line-strong flex gap-6 border p-7 transition-colors"
              >
                <span className="bg-accent-soft text-accent inline-flex size-12 shrink-0 items-center justify-center rounded-xl">
                  <Icon name={industry.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="text-ink group-hover:text-accent text-xl font-semibold">
                    {industry.name}
                  </h3>
                  <p className="text-muted mt-2 leading-relaxed">{industry.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6 — Process */}
      <Section>
        <Container>
          <SectionHeading index="05" eyebrow={t.home.processLabel} title={t.home.processTitle} />
          <div className="mt-14">
            <ProcessSteps steps={t.home.process} />
          </div>
        </Container>
      </Section>

      {/* 7 — Why FIXMAN */}
      <Section className="border-line bg-surface/50 border-t">
        <Container>
          <SectionHeading index="06" eyebrow={t.home.whyLabel} title={t.home.whyTitle} />
          <ul className="rounded-card border-line bg-line mt-14 grid gap-px overflow-hidden border sm:grid-cols-2 lg:grid-cols-3">
            {t.home.why.map((item) => (
              <li key={item.title} className="reveal bg-surface p-7">
                <h3 className="text-ink text-lg font-semibold">{item.title}</h3>
                <p className="text-muted mt-2 leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 8 — Technologies */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="07"
              eyebrow={t.home.techLabel}
              title={t.home.techTitle}
              body={t.home.techBody}
            />
          </div>
          <dl className="divide-line border-line divide-y border-y lg:col-span-7">
            {t.home.techGroups.map((group) => (
              <div key={group.name} className="reveal grid gap-3 py-5 sm:grid-cols-[10rem_1fr]">
                <dt className="text-muted text-sm font-semibold">{group.name}</dt>
                <dd className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border-line bg-surface text-ink rounded-full border px-3 py-1 text-sm font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* 9 — Blog */}
      <Section className="border-line border-t">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              index="08"
              eyebrow={t.home.blogLabel}
              title={t.home.blogTitle}
              body={t.home.blogBody}
            />
            {posts.length ? (
              <ButtonLink
                href={localePath(locale, "/blog")}
                variant="outline"
                className="self-start md:self-auto"
              >
                {t.common.viewAll}
              </ButtonLink>
            ) : null}
          </div>
          {posts.length ? (
            <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} locale={locale} post={post} minRead={t.common.minRead} />
              ))}
            </div>
          ) : (
            <p className="rounded-card border-line-strong text-muted mt-10 max-w-xl border border-dashed p-6">
              {t.home.blogEmpty}
            </p>
          )}
        </Container>
      </Section>

      {/* 10 — Contact CTA */}
      <CtaSection locale={locale} t={t} email={settings.contactEmail} />
    </>
  );
}
