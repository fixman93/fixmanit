"use client";

import { usePathname, useRouter } from "next/navigation";
import { localeCookie, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

function rememberLocale(target: Locale) {
  document.cookie = `${localeCookie}=${target}; path=/; max-age=31536000; samesite=lax`;
}

/**
 * Switches language while staying on the equivalent page. If the page declares an
 * hreflang alternate for the target language (e.g. a translated blog post with a
 * different slug) that URL is used; otherwise the locale prefix is swapped.
 */
export function LocaleSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() ?? `/${current}`;
  const router = useRouter();

  function hrefFor(target: Locale): string {
    const rest = pathname.replace(/^\/(en|sl)(?=\/|$)/, "");
    return `/${target}${rest}`;
  }

  function onSelect(event: React.MouseEvent<HTMLAnchorElement>, target: Locale) {
    rememberLocale(target);
    const alternate = document.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${target}"]`,
    );
    if (alternate?.href) {
      event.preventDefault();
      router.push(new URL(alternate.href).pathname);
    } else if (target !== current && /^\/(en|sl)\/blog\/(?!category|page)[^/]+$/.test(pathname)) {
      // An untranslated article: go to the blog index instead of a 404.
      event.preventDefault();
      router.push(`/${target}/blog`);
    }
  }

  return (
    <nav
      aria-label={label}
      className="border-line flex items-center rounded-full border p-0.5 text-xs font-semibold"
    >
      {locales.map((l) => (
        <a
          key={l}
          href={hrefFor(l)}
          hrefLang={l}
          lang={l}
          aria-current={l === current ? "true" : undefined}
          onClick={(e) => onSelect(e, l)}
          className={cn(
            "rounded-full px-2.5 py-1 uppercase transition-colors",
            l === current ? "bg-ink text-background" : "text-muted hover:text-ink",
          )}
        >
          {l}
        </a>
      ))}
    </nav>
  );
}
