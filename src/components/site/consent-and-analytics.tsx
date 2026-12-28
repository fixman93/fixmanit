"use client";

import Link from "next/link";
import Script from "next/script";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { OPEN_CONSENT_EVENT } from "@/components/site/cookie-settings-button";

type Consent = "granted" | "denied" | null;
const STORAGE_KEY = "fixman-consent-v1";
const CHANGE_EVENT = "fixman:consent-change";

function readConsent(): Consent {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

type Labels = { title: string; body: string; accept: string; reject: string; more: string };

/**
 * Cookie consent + analytics loader.
 *
 * Google Analytics 4 / Tag Manager are only loaded after explicit consent
 * (GDPR / ePrivacy). Google Consent Mode v2 defaults are set to "denied" first
 * and updated when the visitor accepts. Nothing renders when no tracking IDs
 * are configured, so the banner only appears when it is actually needed.
 */
export function ConsentAndAnalytics({
  gaId,
  gtmId,
  labels,
  privacyHref,
}: {
  gaId?: string;
  gtmId?: string;
  labels: Labels;
  privacyHref: string;
}) {
  const consent = useSyncExternalStore<Consent>(subscribe, readConsent, () => "denied");
  const [reopened, setReopened] = useState(false);
  const enabled = Boolean(gaId || gtmId);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  const choose = useCallback((value: "granted" | "denied") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* storage unavailable */
    }
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.("consent", "update", {
      analytics_storage: value,
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    if (value === "denied") {
      // Remove analytics cookies that may already exist.
      document.cookie.split(";").forEach((c) => {
        const name = c.split("=")[0]?.trim();
        if (name && (name.startsWith("_ga") || name === "_gid")) {
          document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, "")}`;
          document.cookie = `${name}=; Max-Age=0; path=/`;
        }
      });
    }
    setReopened(false);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  if (!enabled) return null;
  const showBanner = consent === null || reopened;

  return (
    <>
      {consent === "granted" ? (
        <>
          <Script id="consent-defaults" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});`}
          </Script>
          {gtmId ? (
            <Script id="gtm" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});`}
            </Script>
          ) : null}
          {gaId && !gtmId ? (
            <>
              <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
                strategy="afterInteractive"
              />
              <Script id="ga4" strategy="afterInteractive">
                {`gtag('js', new Date());gtag('config', ${JSON.stringify(gaId)}, { anonymize_ip: true });`}
              </Script>
            </>
          ) : null}
        </>
      ) : null}

      {showBanner ? (
        <div
          role="dialog"
          aria-live="polite"
          aria-labelledby="consent-title"
          className="border-line bg-surface fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border p-5 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.35)] sm:inset-x-auto sm:right-5 sm:bottom-5"
        >
          <h2 id="consent-title" className="text-ink text-sm font-semibold">
            {labels.title}
          </h2>
          <p className="text-muted mt-2 text-sm leading-relaxed">
            {labels.body}{" "}
            <Link href={privacyHref} className="text-accent underline-offset-2 hover:underline">
              {labels.more}
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => choose("granted")}
              className="bg-ink text-background dark:bg-accent dark:text-accent-ink h-10 rounded-full px-4 text-sm font-semibold"
            >
              {labels.accept}
            </button>
            <button
              type="button"
              onClick={() => choose("denied")}
              className="border-line-strong text-ink hover:bg-surface-2 h-10 rounded-full border px-4 text-sm font-semibold"
            >
              {labels.reject}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
