import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { tryQuery } from "@/lib/db";
import { LIFE } from "@/lib/cache-profiles";
import { siteConfig } from "@/lib/site";
import { SiteSettings } from "@/models/SiteSettings";

export type PublicSettings = {
  contactEmail: string;
  phone: string;
  streetAddress: string;
  postalCode: string;
  city: string;
  vatId: string;
  registrationNumber: string;
  linkedinUrl: string;
  githubUrl: string;
  xHandle: string;
  defaultOgImage: string;
  googleSiteVerification: string;
  bingSiteVerification: string;
  blogPostsPerPage: number;
};

export const defaultSettings: PublicSettings = {
  contactEmail: siteConfig.defaultEmail,
  phone: "",
  streetAddress: siteConfig.address.street,
  postalCode: siteConfig.address.postalCode,
  city: siteConfig.address.city,
  vatId: siteConfig.taxNumber,
  registrationNumber: siteConfig.registrationNumber,
  linkedinUrl: "",
  githubUrl: "",
  xHandle: "",
  defaultOgImage: "",
  googleSiteVerification: "",
  bingSiteVerification: "",
  blogPostsPerPage: 9,
};

export const SETTINGS_TAG = "settings";

export async function getSettings(): Promise<PublicSettings> {
  "use cache";
  cacheTag(SETTINGS_TAG);
  const { data, failed } = await tryQuery(
    async () => {
      const doc = await SiteSettings.findOne({ key: "site" }).lean();
      if (!doc) return defaultSettings;
      return {
        contactEmail: doc.contactEmail || defaultSettings.contactEmail,
        phone: doc.phone ?? "",
        streetAddress: doc.streetAddress || defaultSettings.streetAddress,
        postalCode: doc.postalCode || defaultSettings.postalCode,
        city: doc.city || defaultSettings.city,
        vatId: doc.vatId || defaultSettings.vatId,
        registrationNumber: doc.registrationNumber || defaultSettings.registrationNumber,
        linkedinUrl: doc.linkedinUrl ?? "",
        githubUrl: doc.githubUrl ?? "",
        xHandle: doc.xHandle ?? "",
        defaultOgImage: doc.defaultOgImage ?? "",
        googleSiteVerification: doc.googleSiteVerification ?? "",
        bingSiteVerification: doc.bingSiteVerification ?? "",
        blogPostsPerPage: doc.blogPostsPerPage ?? 9,
      };
    },
    defaultSettings,
    "getSettings",
  );
  cacheLife(failed ? LIFE.failed : LIFE.stable);
  return data;
}
