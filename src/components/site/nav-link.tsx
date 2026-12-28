"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function NavLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname?.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative rounded-full px-3 py-2 text-[0.9rem] font-medium transition-colors",
        active ? "text-ink" : "text-ink-soft hover:text-ink",
        className,
      )}
    >
      {children}
      {active ? (
        <span aria-hidden className="bg-accent absolute inset-x-3 -bottom-px h-px" />
      ) : null}
    </Link>
  );
}
