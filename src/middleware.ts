import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE } from "@/lib/i18n";

/**
 * Shareable language links: /en/... (or /de/...) stores the language in a cookie
 * and redirects to the same page without the prefix. Example: /en/referenzen.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const match = pathname.match(/^\/(en|de)(\/.*)?$/);
  if (!match) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = match[2] || "/";
  url.search = search;
  const response = NextResponse.redirect(url);
  response.cookies.set(LOCALE_COOKIE, match[1], { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return response;
}

export const config = {
  matcher: ["/en", "/en/:path*", "/de", "/de/:path*"],
};
