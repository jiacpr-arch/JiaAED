import { NextResponse, type NextRequest } from "next/server";
import { PUBLISHED, defaultLocale, localeFromPathname } from "@/lib/i18n/config";

// Amoul i7 is suspended by อย. order. Keep old links out in the wild from
// returning a 404 while ensuring new Yuwell campaigns remain on their intended
// landing pages.
const REMOVED_ADS_LANDING_PATH = "/aed/amoul-i7";

// i18n routing: Thai is the default locale and lives at unprefixed URLs
// (served internally from app/[lang] with lang="th"); every other locale in
// lib/i18n/config.ts lives under its own prefix (/en, /zh). Adding a locale is a
// config change. There is deliberately no Accept-Language redirect.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // "th" for unprefixed paths, otherwise the locale named by the leading segment.
  const prefixed = localeFromPathname(pathname);
  const prefix = prefixed === defaultLocale ? "" : `/${prefixed}`;

  if (pathname === `${prefix}${REMOVED_ADS_LANDING_PATH}`) {
    const url = req.nextUrl.clone();
    url.pathname = prefix || "/";
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  // Non-default locales: served as-is from app/[lang].
  if (prefix) {
    const res = NextResponse.next();
    // Some pages set their own `robots` metadata, which replaces the layout's —
    // the header guarantees an unpublished locale stays out of the index until it is translated.
    if (!PUBLISHED[prefixed]) res.headers.set("X-Robots-Tag", "noindex, follow");
    return res;
  }

  // /th is not a public URL — Thai is unprefixed. Redirect to the canonical path.
  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 301);
  }

  // Everything else is Thai: rewrite to /th/... (the browser URL is unchanged).
  const url = req.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // Skip Next internals, non-page route trees, top-level public assets and
    // any path with a file extension (.js, .png, .pdf, ...).
    "/((?!_next/|api/|admin(?:/|$)|embed/|feed/|llms\\.txt|sitemap\\.xml|robots\\.txt|favicon\\.ico|images/|documents/|.*\\.[^/]+$).*)",
  ],
};
