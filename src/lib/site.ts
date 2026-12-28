/**
 * Static company facts. Editable contact details live in SiteSettings (admin),
 * these are only the defaults used before settings are saved.
 */
export const siteConfig = {
  name: "FIXMAN",
  legalName: "FIXMAN, IT storitve in poslovno svetovanje, d.o.o.",
  // Registered company details. Defaults until changed in Admin → Settings.
  address: { street: "Ulica Vita Kraigherja 5", postalCode: "2000", city: "Maribor" },
  registrationNumber: "7378289000",
  taxNumber: "45280223",
  domain: "fixmanit.com",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fixmanit.com").replace(/\/$/, ""),
  country: "SI",
  defaultEmail: "info@fixmanit.com",
} as const;

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Label for the tax field: Slovenian VAT IDs carry the "SI" prefix; a plain number is
 * the tax number (davčna številka) of a company that is not VAT-registered.
 */
export function taxIdLabel(value: string, locale: string, short = false): string {
  const vat = /^SI/i.test(value.trim());
  if (locale === "sl") return vat ? "ID za DDV" : short ? "DŠ" : "Davčna številka";
  return vat ? "VAT ID" : short ? "Tax no." : "Tax number";
}
