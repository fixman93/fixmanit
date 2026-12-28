"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  FileText,
  FolderKanban,
  FolderTree,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Tags,
  UserCog,
  Users,
  X,
  ExternalLink,
} from "lucide-react";
import { logout } from "@/actions/auth";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/site/logo";
import { ThemeToggle } from "@/components/site/theme-toggle";

type Role = "admin" | "editor" | "author";
const rank: Record<Role, number> = { author: 1, editor: 2, admin: 3 };

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, min: "author" as Role, exact: true },
  { href: "/admin/posts", label: "Blog posts", icon: FileText, min: "author" as Role },
  { href: "/admin/categories", label: "Categories", icon: FolderTree, min: "editor" as Role },
  { href: "/admin/tags", label: "Tags", icon: Tags, min: "editor" as Role },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban, min: "editor" as Role },
  { href: "/admin/messages", label: "Messages", icon: Inbox, min: "editor" as Role },
  { href: "/admin/users", label: "Users & authors", icon: Users, min: "admin" as Role },
  { href: "/admin/settings", label: "Site & SEO settings", icon: Settings, min: "admin" as Role },
  { href: "/admin/account", label: "My account", icon: UserCog, min: "author" as Role },
];

export function AdminSidebar({
  user,
  newMessages,
}: {
  user: { name: string; email: string; role: Role };
  newMessages: number;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }
  const items = nav.filter((n) => rank[user.role] >= rank[n.min]);

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5">
        <Link href="/admin" aria-label="Admin dashboard">
          <Logo />
        </Link>
        <ThemeToggle label="Toggle dark mode" />
      </div>
      <nav aria-label="Admin" className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {items.map((item) => {
            const active = item.exact ? pathname === item.href : pathname?.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-ink text-background dark:bg-accent dark:text-accent-ink"
                      : "text-ink-soft hover:bg-surface-2 hover:text-ink",
                  )}
                >
                  <item.icon aria-hidden className="size-4" />
                  <span className="flex-1">{item.label}</span>
                  {item.href === "/admin/messages" && newMessages > 0 ? (
                    <span className="bg-accent text-accent-ink rounded-full px-2 py-0.5 text-[11px] font-semibold">
                      {newMessages}
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
        <a
          href="/en"
          target="_blank"
          rel="noopener"
          className="text-muted hover:bg-surface-2 hover:text-ink mt-6 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium"
        >
          <ExternalLink aria-hidden className="size-4" /> View website
        </a>
      </nav>
      <div className="border-line border-t p-4">
        <div className="text-ink text-sm font-semibold">{user.name}</div>
        <div className="text-muted truncate text-xs">
          {user.email} · <span className="capitalize">{user.role}</span>
        </div>
        <form action={logout} className="mt-3">
          <button
            type="submit"
            className="text-muted hover:text-danger flex items-center gap-2 text-sm font-medium"
          >
            <LogOut aria-hidden className="size-4" /> Sign out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <div className="border-line bg-surface sticky top-0 z-40 flex h-14 items-center justify-between border-b px-4 lg:hidden">
        <Logo />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="hover:bg-surface-2 inline-flex size-10 items-center justify-center rounded-full"
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="bg-ink/40 absolute inset-0"
            onClick={() => setOpen(false)}
          />
          <aside className="border-line bg-surface absolute inset-y-0 left-0 w-72 border-r">
            {content}
          </aside>
        </div>
      ) : null}
      <aside className="border-line bg-surface sticky top-0 hidden h-dvh w-64 shrink-0 border-r lg:block">
        {content}
      </aside>
    </>
  );
}
