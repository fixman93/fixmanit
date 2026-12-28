import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getSettings } from "@/data/settings";
import { buildMetadata, localePath } from "@/lib/seo";
import { Container, Section } from "@/components/ui/container";
import { PageHero } from "@/components/site/page-hero";
import { ContactForm } from "@/components/site/contact-form";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/contact",
    title: t.contact.seoTitle,
    description: t.contact.seoDescription,
  });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const settings = await getSettings();
  return (
    <>
      <PageHero
        locale={locale}
        crumbLabel={t.breadcrumbs.label}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.contact, path: "/contact" },
        ]}
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        body={t.contact.body}
      />
      <Section className="pt-12 sm:pt-16">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-8">
            <ContactForm
              locale={locale}
              labels={t.contact.form}
              privacyHref={localePath(locale, "/privacy-policy")}
            />
          </div>
          <aside className="space-y-10 lg:col-span-4">
            <div>
              <h2 className="text-muted text-sm font-semibold tracking-[0.14em] uppercase">
                {t.contact.nextTitle}
              </h2>
              <ol className="mt-5 space-y-5">
                {t.contact.next.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="bg-accent-soft text-accent inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold">
                      {i + 1}
                    </span>
                    <p className="text-ink-soft leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-card border-line bg-surface border p-6">
              <h2 className="text-muted text-sm font-semibold tracking-[0.14em] uppercase">
                {t.contact.directTitle}
              </h2>
              <a
                href={`mailto:${settings.contactEmail}`}
                className="text-ink hover:text-accent mt-4 inline-flex items-center gap-2.5 text-lg font-semibold"
              >
                <Mail aria-hidden className="text-accent size-5" />
                {settings.contactEmail}
              </a>
              {settings.phone ? <p className="text-ink-soft mt-2">{settings.phone}</p> : null}
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
