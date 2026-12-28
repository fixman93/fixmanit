export const locales = ["en", "sl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** BCP-47 tags used in hreflang and <html lang>. */
export const htmlLang: Record<Locale, string> = { en: "en", sl: "sl" };

/** Open Graph locale identifiers. */
export const ogLocale: Record<Locale, string> = { en: "en_GB", sl: "sl_SI" };

export const localeNames: Record<Locale, string> = { en: "English", sl: "Slovenščina" };

export const localeCookie = "NEXT_LOCALE";
