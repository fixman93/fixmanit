import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, localeCookie, type Locale } from "@/i18n/config";
import { SESSION_COOKIE, readSessionToken } from "@/lib/auth/session-token";

function preferredLocale(request: NextRequest): Locale {
  const fromCookie = request.cookies.get(localeCookie)?.value;
  if (isLocale(fromCookie)) return fromCookie;
  const accept = request.headers.get("accept-language")?.toLowerCase() ?? "";
  // Slovenian if it is ranked before English (or English is absent).
  const sl = accept.search(/\bsl\b/);
  const en = accept.search(/\ben\b/);
  if (sl !== -1 && (en === -1 || sl < en)) return "sl";
  return defaultLocale;
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // ── Admin: optimistic session check (the Data Access Layer re-verifies everything).
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname === "/admin/login") return NextResponse.next();
    const session = await readSessionToken(
      request.cookies.get(SESSION_COOKIE)?.value,
      process.env.AUTH_SECRET,
    );
    if (!session) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = "";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // ── Public site: every page lives under a locale prefix.
  const first = pathname.split("/")[1];
  if (isLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  if (pathname === "/") {
    // Language negotiation for the bare domain: temporary, as it varies per visitor.
    url.pathname = `/${preferredLocale(request)}`;
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Vary", "Accept-Language, Cookie");
    return response;
  }
  // Unprefixed deep links are permanently moved to the default-locale URL.
  url.pathname = `/${defaultLocale}${pathname}`;
  url.search = search;
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: [
    // Everything except API routes, Next internals and files with an extension.
    "/((?!api|_next/static|_next/image|_next/data|.*\\..*).*)",
  ],
};
