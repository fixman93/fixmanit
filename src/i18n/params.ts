import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";

/** Resolves and validates the [locale] segment, responding 404 for anything else. */
export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
