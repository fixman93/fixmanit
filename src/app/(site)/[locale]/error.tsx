"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const copy = {
  en: {
    title: "Something went wrong",
    body: "An unexpected error occurred. Please try again.",
    retry: "Try again",
    home: "Homepage",
  },
  sl: {
    title: "Prišlo je do napake",
    body: "Zgodila se je nepričakovana napaka. Poskusite znova.",
    retry: "Poskusi znova",
    home: "Domača stran",
  },
};

export default function ErrorBoundary({ error, retry }: { error: unknown; retry: () => void }) {
  const pathname = usePathname();
  const locale = pathname?.startsWith("/sl") ? "sl" : "en";
  const t = copy[locale];
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="max-w-site mx-auto flex min-h-[60vh] flex-col items-start justify-center px-5 py-24 sm:px-8">
      <h1 className="text-ink text-4xl font-semibold">{t.title}</h1>
      <p className="text-muted mt-4 text-lg">{t.body}</p>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="bg-ink text-background dark:bg-accent dark:text-accent-ink h-11 rounded-full px-5 font-semibold"
        >
          {t.retry}
        </button>
        <a
          href={`/${locale}`}
          className="border-line-strong text-ink inline-flex h-11 items-center rounded-full border px-5 font-semibold"
        >
          {t.home}
        </a>
      </div>
    </section>
  );
}
