import type { Locale } from "@/i18n/config";
import type {
  IndustryContent,
  IndustrySlug,
  LegalDocument,
  ServiceContent,
  ServiceSlug,
} from "@/content/types";
import { services as servicesEn } from "@/content/en/services";
import { services as servicesSl } from "@/content/sl/services";
import { moreServices as moreServicesEn } from "@/content/en/services-more";
import { moreServices as moreServicesSl } from "@/content/sl/services-more";
import { serviceSlugs } from "@/content/types";
import { industries as industriesEn } from "@/content/en/industries";
import { industries as industriesSl } from "@/content/sl/industries";
import * as legalEn from "@/content/en/legal";
import * as legalSl from "@/content/sl/legal";

const ordered = (list: ServiceContent[]) =>
  [...list].sort((a, b) => serviceSlugs.indexOf(a.slug) - serviceSlugs.indexOf(b.slug));

const servicesByLocale: Record<Locale, ServiceContent[]> = {
  en: ordered([...servicesEn, ...moreServicesEn]),
  sl: ordered([...servicesSl, ...moreServicesSl]),
};
const industriesByLocale: Record<Locale, IndustryContent[]> = {
  en: industriesEn,
  sl: industriesSl,
};
const legalByLocale = { en: legalEn, sl: legalSl } as const;

export function getServices(locale: Locale): ServiceContent[] {
  return servicesByLocale[locale];
}

export function getService(locale: Locale, slug: string): ServiceContent | undefined {
  return servicesByLocale[locale].find((s) => s.slug === slug);
}

export function getServiceName(locale: Locale, slug: ServiceSlug | string): string {
  return getService(locale, slug)?.name ?? slug;
}

export function getIndustries(locale: Locale): IndustryContent[] {
  return industriesByLocale[locale];
}

export function getIndustry(locale: Locale, slug: string): IndustryContent | undefined {
  return industriesByLocale[locale].find((i) => i.slug === slug);
}

export function getIndustryName(locale: Locale, slug: IndustrySlug | string): string {
  return getIndustry(locale, slug)?.name ?? slug;
}

export function getLegal(locale: Locale, doc: "privacy" | "terms"): LegalDocument {
  const legal = legalByLocale[locale];
  return doc === "privacy" ? legal.privacyPolicy : legal.termsAndConditions;
}
