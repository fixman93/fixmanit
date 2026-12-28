"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { href: string; label: string };

export function MobileNav({
  items,
  cta,
  labels,
}: {
  items: Item[];
  cta: Item;
  labels: { open: string; close: string };
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu after navigation (state derived during render, no effect needed).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
        className="text-ink hover:bg-surface-2 inline-flex size-10 items-center justify-center rounded-full"
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="border-line bg-background fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t px-5 pt-6 pb-10"
      >
        <nav>
          <ul className="divide-line border-line divide-y border-y">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname?.startsWith(item.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between py-4 text-xl font-semibold",
                    pathname?.startsWith(item.href) ? "text-accent" : "text-ink",
                  )}
                >
                  {item.label}
                  <span aria-hidden className="text-muted">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href={cta.href}
          className="bg-ink text-background dark:bg-accent dark:text-accent-ink mt-8 flex h-13 items-center justify-center rounded-full text-base font-semibold"
        >
          {cta.label}
        </Link>
      </div>
    </div>
  );
}
