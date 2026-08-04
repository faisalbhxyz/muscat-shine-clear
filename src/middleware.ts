import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n/config";

function getPreferredLocale(request: NextRequest): string {
  const header = request.headers.get("accept-language");
  if (!header) return defaultLocale;

  const preferred = header
    .split(",")
    .map((part) => part.trim().split(";")[0]?.toLowerCase())
    .filter(Boolean);

  for (const lang of preferred) {
    if (lang === "ar" || lang.startsWith("ar-")) return "ar";
    if (lang === "en" || lang.startsWith("en-")) return "en";
  }

  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Never run locale routing on SEO/static endpoints (GSC "Couldn't fetch" safeguard).
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/llms.txt" ||
    pathname === "/llms-full.txt" ||
    pathname.includes(".")
  ) {
    return;
  }

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  const heroPreload =
    "</portfolio/team-entrance-hero-lcp.webp>; rel=preload; as=image; fetchpriority=high; imagesrcset=\"/portfolio/team-entrance-hero-lcp.webp 412w, /portfolio/team-entrance-hero-desktop.webp 900w\"; imagesizes=\"100vw\"";

  if (pathnameHasLocale) {
    if (pathname === "/en" || pathname === "/ar") {
      const res = NextResponse.next();
      res.headers.set("Link", heroPreload);
      return res;
    }
    return;
  }

  const locale = getPreferredLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  // Homepage: rewrite (no redirect) so Lighthouse/PSI avoid redirect latency.
  // Other bare paths still redirect into the locale URL.
  if (pathname === "/") {
    const res = NextResponse.rewrite(url);
    res.headers.set("Link", heroPreload);
    return res;
  }

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|llms\\.txt|llms-full\\.txt|.*\\..*).*)",
  ],
};
