import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { NavLink } from "@/components/site/nav-link";
import { MobileNav } from "@/components/site/mobile-nav";
import { LocaleSwitcher } from "@/components/site/locale-switcher";
import { ThemeToggle } from "@/components/site/theme-toggle";

export function SiteHeader({ locale, t }: { locale: Locale; t: Dictionary }) {
  const items = [
    { href: localePath(locale, "/services"), label: t.nav.services },
    { href: localePath(locale, "/industries"), label: t.nav.industries },
    { href: localePath(locale, "/projects"), label: t.nav.projects },
    { href: localePath(locale, "/about"), label: t.nav.about },
    { href: localePath(locale, "/blog"), label: t.nav.blog },
  ];
  const cta = { href: localePath(locale, "/contact"), label: t.nav.cta };

  return (
    <header className="border-line/80 bg-background/85 supports-[backdrop-filter]:bg-background/70 sticky top-0 z-50 border-b backdrop-blur-md">
      <a
        href="#main"
        className="focus:bg-ink focus:text-background sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:px-4 focus:py-2"
      >
        {t.nav.skip}
      </a>
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          href={localePath(locale)}
          aria-label={`FIXMAN – ${t.nav.home}`}
          className="rounded-lg"
        >
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LocaleSwitcher current={locale} label={t.nav.language} />
          </div>
          <ThemeToggle label={t.nav.theme} />
          <ButtonLink href={cta.href} size="sm" className="hidden lg:inline-flex">
            {t.nav.contact}
          </ButtonLink>
          <MobileNav
            items={[...items, { href: localePath(locale, "/contact"), label: t.nav.contact }]}
            cta={cta}
            labels={{ open: t.nav.menu, close: t.nav.close }}
          />
        </div>
      </Container>
    </header>
  );
}
