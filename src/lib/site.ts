/**
 * Static company facts. Editable contact details live in SiteSettings (admin),
 * these are only the defaults used before settings are saved.
 */
export const siteConfig = {
  name: "FIXMAN",
  legalName: "FIXMAN d.o.o.",
  domain: "fixmanit.com",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fixmanit.com").replace(/\/$/, ""),
  country: "SI",
  defaultEmail: "info@fixmanit.com",
} as const;

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
