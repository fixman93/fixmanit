import type { Metadata } from "next";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getSettings } from "@/data/settings";
import { buildMetadata } from "@/lib/seo";
import { siteConfig, taxIdLabel } from "@/lib/site";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { PageHero } from "@/components/site/page-hero";
import { ProcessSteps } from "@/components/site/process-steps";
import { CtaSection } from "@/components/site/cta-section";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/about",
    title: t.about.seoTitle,
    description: t.about.seoDescription,
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const settings = await getSettings();
  const details = [
    { label: locale === "sl" ? "Naziv" : "Legal name", value: siteConfig.legalName },
    {
      label: locale === "sl" ? "Naslov" : "Address",
      value: [
        settings.streetAddress,
        [settings.postalCode, settings.city].filter(Boolean).join(" "),
        "Slovenija",
      ]
        .filter(Boolean)
        .join(", "),
    },
    { label: taxIdLabel(settings.vatId, locale), value: settings.vatId },
    {
      label: locale === "sl" ? "Matična številka" : "Registration no.",
      value: settings.registrationNumber,
    },
    { label: "Email", value: settings.contactEmail },
  ].filter((d) => d.value);

  return (
    <>
      <PageHero
        locale={locale}
        crumbLabel={t.breadcrumbs.label}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.about, path: "/about" },
        ]}
        eyebrow={t.about.eyebrow}
        title={t.about.title}
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="text-ink-soft space-y-6 text-xl leading-relaxed lg:col-span-7">
            {t.about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="rounded-card border-line bg-surface border p-7">
              <h2 className="text-muted text-sm font-semibold tracking-[0.14em] uppercase">
                {t.about.companyTitle}
              </h2>
              <dl className="mt-5 space-y-4">
                {details.map((d) => (
                  <div key={d.label}>
                    <dt className="text-muted text-xs">{d.label}</dt>
                    <dd className="text-ink mt-0.5 font-semibold">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </Container>
      </Section>
      <Section className="border-line bg-surface/50 border-t">
        <Container>
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.valuesTitle} />
          <ul className="rounded-card border-line bg-line mt-12 grid gap-px overflow-hidden border sm:grid-cols-2 lg:grid-cols-4">
            {t.about.values.map((v) => (
              <li key={v.title} className="reveal bg-surface p-7">
                <h3 className="text-ink text-lg font-semibold">{v.title}</h3>
                <p className="text-muted mt-2 leading-relaxed">{v.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={t.about.eyebrow} title={t.about.howTitle} />
          </div>
          <ul className="divide-line border-line divide-y border-y lg:col-span-8">
            {t.about.how.map((h, i) => (
              <li key={h.title} className="reveal grid gap-3 py-7 sm:grid-cols-[3rem_14rem_1fr]">
                <span className="text-accent text-sm font-semibold tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-ink text-lg font-semibold">{h.title}</h3>
                <p className="text-muted leading-relaxed">{h.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section className="border-line bg-surface/50 border-t">
        <Container>
          <SectionHeading eyebrow={t.home.processLabel} title={t.home.processTitle} />
          <div className="mt-12">
            <ProcessSteps steps={t.home.process} />
          </div>
        </Container>
      </Section>
      <CtaSection locale={locale} t={t} email={settings.contactEmail} />
    </>
  );
}
