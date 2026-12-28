import Link from "next/link";
import { locale as rootLocale } from "next/root-params";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export default async function NotFound() {
  const value = await rootLocale();
  const locale = isLocale(value) ? value : "en";
  const t = getDictionary(locale);
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <Container className="relative flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="text-accent text-sm font-semibold tracking-[0.16em] uppercase">404</p>
        <h1 className="text-ink mt-4 text-4xl font-semibold sm:text-6xl">{t.notFound.title}</h1>
        <p className="text-muted mt-5 max-w-lg text-lg">{t.notFound.body}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={localePath(locale)}>{t.notFound.home}</ButtonLink>
          <ButtonLink href={localePath(locale, "/contact")} variant="secondary">
            {t.notFound.contact}
          </ButtonLink>
        </div>
        <nav className="mt-14 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {(
            [
              ["/services", t.nav.services],
              ["/projects", t.nav.projects],
              ["/blog", t.nav.blog],
              ["/about", t.nav.about],
            ] as const
          ).map(([href, label]) => (
            <Link
              key={href}
              href={localePath(locale, href)}
              className="text-ink-soft hover:text-accent font-semibold"
            >
              {label} →
            </Link>
          ))}
        </nav>
      </Container>
    </section>
  );
}
