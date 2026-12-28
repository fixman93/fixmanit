import { notFound } from "next/navigation";
import { locales } from "@/i18n/config";

/** Any unknown URL under a locale renders the localized 404 page with a 404 status. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale, rest: ["__not-found__"] }));
}

export default function CatchAll(): never {
  notFound();
}
