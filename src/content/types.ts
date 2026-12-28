/** Display order: the first six are the core services shown on the home page. */
export const serviceSlugs = [
  "web-application-development",
  "mobile-app-development",
  "website-development",
  "software-maintenance",
  "ui-ux-design",
  "seo-optimization",
  "custom-software-development",
  "business-automation",
  "software-consulting",
  "dedicated-developers",
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export const industrySlugs = ["hospitality", "restaurant-management"] as const;
export type IndustrySlug = (typeof industrySlugs)[number];

export const defaultProjectSlugs = ["fixmanhr", "foodnesi"] as const;

export type IconName =
  | "code"
  | "browser"
  | "phone"
  | "compass"
  | "users"
  | "workflow"
  | "hotel"
  | "utensils"
  | "layout"
  | "wrench"
  | "palette"
  | "search";

export type Item = { title: string; description: string };
export type Faq = { question: string; answer: string };

export type ServiceContent = {
  slug: ServiceSlug;
  icon: IconName;
  name: string;
  /** One-sentence summary used on cards and in navigation. */
  summary: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string[];
  problems: Item[];
  sections: { title: string; body: string[] }[];
  process: Item[];
  technologies: string[];
  benefits: Item[];
  relatedProjects: string[];
  relatedServices: ServiceSlug[];
  relatedIndustries: IndustrySlug[];
  faqs: Faq[];
  cta: { title: string; body: string };
};

export type IndustryContent = {
  slug: IndustrySlug;
  icon: IconName;
  name: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string[];
  challenges: Item[];
  solutions: Item[];
  capabilities: string[];
  relatedServices: ServiceSlug[];
  relatedProjects: string[];
  faqs: Faq[];
};

export type ProjectTranslation = {
  title: string;
  tagline: string;
  summary: string;
  category: string;
  challenge: string[];
  approach: string[];
  features: Item[];
  outcome: string[];
  seoTitle: string;
  seoDescription: string;
};

export type ProjectData = {
  id?: string;
  slug: string;
  status: "draft" | "published";
  featured: boolean;
  order: number;
  industries: string[];
  services: string[];
  technologies: string[];
  websiteUrl: string;
  coverImage: string;
  translations: { en: ProjectTranslation; sl: ProjectTranslation };
  updatedAt?: string;
};

export type LegalSection = { title: string; body: string[]; list?: string[] };
export type LegalDocument = {
  seoTitle: string;
  seoDescription: string;
  title: string;
  updated: string;
  intro: string[];
  sections: LegalSection[];
};
