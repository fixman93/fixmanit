import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export function CtaSection({
  locale,
  t,
  email,
  title,
  body,
}: {
  locale: Locale;
  t: Dictionary;
  email: string;
  title?: string;
  body?: string;
}) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="reveal bg-ink text-background dark:bg-surface-2 dark:text-ink relative overflow-hidden rounded-[1.75rem] px-6 py-14 sm:px-14 sm:py-20">
          <div
            aria-hidden
            className="bg-accent/40 pointer-events-none absolute -top-40 -right-24 size-[28rem] rounded-full blur-3xl"
          />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">
              {title ?? t.cta.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed opacity-80">{body ?? t.cta.body}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink
                href={localePath(locale, "/contact")}
                size="lg"
                className="bg-background text-ink hover:bg-accent hover:text-accent-ink dark:bg-accent dark:text-accent-ink"
              >
                {t.cta.button}
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              {email ? (
                <p className="text-sm opacity-80">
                  {t.cta.secondary}{" "}
                  <a
                    href={`mailto:${email}`}
                    className="font-semibold underline underline-offset-4"
                  >
                    {email}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
