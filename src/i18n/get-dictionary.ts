import type { Locale } from "@/i18n/config";
import { en, type Dictionary } from "@/i18n/dictionaries/en";
import { sl } from "@/i18n/dictionaries/sl";

const dictionaries: Record<Locale, Dictionary> = { en, sl };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
