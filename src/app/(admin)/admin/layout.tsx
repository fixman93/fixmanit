import type { Metadata } from "next";
import "../../globals.css";
import { manrope, newsreader } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { ThemeScript } from "@/components/site/theme-script";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · FIXMAN Admin" },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="en" className={cn(manrope.variable, newsreader.variable)} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="bg-background min-h-dvh">{children}</body>
    </html>
  );
}
