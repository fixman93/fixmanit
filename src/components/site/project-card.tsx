import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { ProjectData } from "@/content/types";
import { localePath } from "@/lib/seo";
import { ProjectVisual } from "@/components/site/project-visual";

export function ProjectCard({
  locale,
  project,
  cta,
}: {
  locale: Locale;
  project: ProjectData;
  cta: string;
}) {
  const t = project.translations[locale].title
    ? project.translations[locale]
    : project.translations.en;
  return (
    <article className="group">
      <Link href={localePath(locale, `/projects/${project.slug}`)} className="rounded-card block">
        <ProjectVisual
          slug={project.slug}
          coverImage={project.coverImage}
          title={t.title}
          className="transition-transform duration-500 group-hover:scale-[1.01]"
        />
        <div className="text-muted mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-[0.12em] uppercase">
          {t.category}
        </div>
        <h3 className="text-ink mt-3 text-2xl font-semibold">
          {t.title}
          <span className="em-serif text-ink-soft"> — {t.tagline}</span>
        </h3>
        <p className="text-muted mt-3 leading-relaxed">{t.summary}</p>
        <span className="text-accent mt-5 inline-flex items-center gap-2 text-sm font-semibold">
          {cta}
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-1"
          />
        </span>
      </Link>
    </article>
  );
}
