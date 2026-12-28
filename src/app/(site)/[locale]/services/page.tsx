import type { Metadata } from "next";
import { resolveLocale } from "@/i18n/params";
import { getDictionary } from "@/i18n/get-dictionary";
import { getServices } from "@/content";
import { getSettings } from "@/data/settings";
import { buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { PageHero } from "@/components/site/page-hero";
import { ServiceCard } from "@/components/site/service-card";
import { ProcessSteps } from "@/components/site/process-steps";
import { CtaSection } from "@/components/site/cta-section";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/services",
    title: t.servicesPage.seoTitle,
    description: t.servicesPage.seoDescription,
  });
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const services = getServices(locale);
  const settings = await getSettings();

  return (
    <>
      <PageHero
        locale={locale}
        crumbLabel={t.breadcrumbs.label}
        crumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.services, path: "/services" },
        ]}
        eyebrow={t.servicesPage.eyebrow}
        title={t.servicesPage.title}
        body={t.servicesPage.body}
      />
      <Section>
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} locale={locale} service={service} index={i} />
            ))}
          </div>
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
