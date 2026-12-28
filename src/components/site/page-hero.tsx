import type { Locale } from "@/i18n/config";
import type { Crumb } from "@/lib/jsonld";
import { Container, Eyebrow } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/site/breadcrumbs";

export function PageHero({
  locale,
  crumbs,
  crumbLabel,
  eyebrow,
  title,
  body,
  children,
}: {
  locale: Locale;
  crumbs: Crumb[];
  crumbLabel: string;
  eyebrow?: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-line relative overflow-hidden border-b">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative pt-10 pb-16 sm:pt-14 sm:pb-20">
        <Breadcrumbs locale={locale} items={crumbs} label={crumbLabel} />
        <div className="animate-rise mt-12 max-w-4xl">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h1 className="text-ink mt-5 text-4xl leading-[1.05] font-semibold sm:text-5xl lg:text-[3.6rem]">
            {title}
          </h1>
          {body ? (
            <div className="text-muted mt-6 max-w-2xl text-lg leading-relaxed">{body}</div>
          ) : null}
          {children}
        </div>
      </Container>
    </section>
  );
}
