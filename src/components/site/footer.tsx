import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { PublicSettings } from "@/data/settings";
import { getServices } from "@/content";
import { localePath } from "@/lib/seo";
import { siteConfig, taxIdLabel } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/site/logo";
import { LocaleSwitcher } from "@/components/site/locale-switcher";
import { CookieSettingsButton } from "@/components/site/cookie-settings-button";

export function SiteFooter({
  locale,
  t,
  settings,
  year,
}: {
  locale: Locale;
  t: Dictionary;
  settings: PublicSettings;
  year: number;
}) {
  const services = getServices(locale);
  const linkClass = "text-ink-soft transition-colors hover:text-ink";
  const address = [
    settings.streetAddress,
    [settings.postalCode, settings.city].filter(Boolean).join(" "),
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <footer className="border-line bg-surface border-t">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="text-muted mt-5 max-w-xs text-sm leading-relaxed">{t.footer.tagline}</p>
          <address className="text-ink-soft mt-6 space-y-1 text-sm not-italic">
            <div className="text-ink font-semibold">{siteConfig.legalName}</div>
            {address ? <div>{address}, Slovenija</div> : <div>Slovenija, EU</div>}
            {settings.contactEmail ? (
              <div>
                <a className="hover:text-accent" href={`mailto:${settings.contactEmail}`}>
                  {settings.contactEmail}
                </a>
              </div>
            ) : null}
            {settings.phone ? (
              <div>
                <a className="hover:text-accent" href={`tel:${settings.phone.replace(/\s+/g, "")}`}>
                  {settings.phone}
                </a>
              </div>
            ) : null}
          </address>
        </div>
        <nav aria-label={t.footer.services} className="md:col-span-3">
          <h2 className="text-muted text-xs font-semibold tracking-[0.14em] uppercase">
            {t.footer.services}
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link className={linkClass} href={localePath(locale, `/services/${s.slug}`)}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.company} className="md:col-span-2">
          <h2 className="text-muted text-xs font-semibold tracking-[0.14em] uppercase">
            {t.footer.company}
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {(
              [
                ["/about", t.nav.about],
                ["/industries", t.nav.industries],
                ["/projects", t.nav.projects],
                ["/blog", t.nav.blog],
                ["/contact", t.nav.contact],
              ] as const
            ).map(([href, label]) => (
              <li key={href}>
                <Link className={linkClass} href={localePath(locale, href)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.legal} className="md:col-span-3">
          <h2 className="text-muted text-xs font-semibold tracking-[0.14em] uppercase">
            {t.footer.legal}
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link className={linkClass} href={localePath(locale, "/privacy-policy")}>
                {t.footer.privacy}
              </Link>
            </li>
            <li>
              <Link className={linkClass} href={localePath(locale, "/terms-and-conditions")}>
                {t.footer.terms}
              </Link>
            </li>
            <li>
              <CookieSettingsButton
                label={t.footer.cookies}
                className={`${linkClass} cursor-pointer`}
              />
            </li>
          </ul>
          {settings.linkedinUrl || settings.githubUrl ? (
            <ul className="mt-6 flex gap-4 text-sm">
              {settings.linkedinUrl ? (
                <li>
                  <a
                    className={linkClass}
                    href={settings.linkedinUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    LinkedIn
                  </a>
                </li>
              ) : null}
              {settings.githubUrl ? (
                <li>
                  <a
                    className={linkClass}
                    href={settings.githubUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    GitHub
                  </a>
                </li>
              ) : null}
            </ul>
          ) : null}
        </nav>
      </Container>
      <div className="border-line border-t">
        <Container className="text-muted flex flex-col items-start justify-between gap-4 py-6 text-xs sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.legalName}. {t.footer.rights}
            {settings.vatId ? (
              <span>
                {" "}
                · {taxIdLabel(settings.vatId, locale, true)}: {settings.vatId}
              </span>
            ) : null}
            {settings.registrationNumber ? (
              <span>
                {" "}
                · {locale === "sl" ? "MŠ" : "Reg. no."}: {settings.registrationNumber}
              </span>
            ) : null}
          </p>
          <LocaleSwitcher current={locale} label={t.nav.language} />
        </Container>
      </div>
    </footer>
  );
}
