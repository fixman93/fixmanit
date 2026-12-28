import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { LegalDocument } from "@/content/types";
import type { PublicSettings } from "@/data/settings";
import { siteConfig, taxIdLabel } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { Container, Section } from "@/components/ui/container";
import { PageHero } from "@/components/site/page-hero";

export function LegalPage({
  locale,
  t,
  doc,
  path,
  settings,
}: {
  locale: Locale;
  t: Dictionary;
  doc: LegalDocument;
  path: string;
  settings: PublicSettings;
}) {
  const address = [
    settings.streetAddress,
    [settings.postalCode, settings.city].filter(Boolean).join(" "),
    "Slovenija",
  ]
    .filter(Boolean)
    .join(", ");
  return (
    <>
      <PageHero
        locale={locale}
        crumbLabel={t.breadcrumbs.label}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: doc.title, path },
        ]}
        title={doc.title}
        body={
          <p className="text-base">
            {t.common.updated}:{" "}
            <time dateTime={doc.updated}>{formatDate(doc.updated, locale)}</time>
          </p>
        }
      />
      <Section>
        <Container>
          <article className="prose-site prose prose-lg max-w-3xl">
            {doc.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {doc.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.list ? (
                  <ul>
                    {section.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
            <h2>{t.about.companyTitle}</h2>
            <p>
              <strong>{siteConfig.legalName}</strong>
              <br />
              {address}
              {settings.vatId ? (
                <>
                  <br />
                  {taxIdLabel(settings.vatId, locale)}: {settings.vatId}
                </>
              ) : null}
              {settings.registrationNumber ? (
                <>
                  <br />
                  {locale === "sl" ? "Matična številka" : "Registration no."}:{" "}
                  {settings.registrationNumber}
                </>
              ) : null}
              <br />
              <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
            </p>
          </article>
        </Container>
      </Section>
    </>
  );
}
