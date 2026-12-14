import { NextResponse, type NextRequest } from "next/server";
import { EN_PUBLISHED } from "@/lib/i18n/config";

// Amoul i7 is suspended by อย. order. Keep old links out in the wild from
// returning a 404 while ensuring new Yuwell campaigns remain on their intended
// landing pages.
const REMOVED_ADS_LANDING_PATH = "/aed/amoul-i7";

// i18n routing: Thai is the default locale and lives at unprefixed URLs
// (served internally from app/[lang] with lang="th"); English lives under /en.
// There is deliberately no Accept-Language redirect.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === REMOVED_ADS_LANDING_PATH || pathname === `/en${REMOVED_ADS_LANDING_PATH}`) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.startsWith("/en") ? "/en" : "/";
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  // English: served as-is from app/[lang].
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const res = NextResponse.next();
    // Some pages set their own `robots` metadata, which replaces the layout's —
    // the header guarantees /en stays out of the index until it is translated.
    if (!EN_PUBLISHED) res.headers.set("X-Robots-Tag", "noindex, follow");
    return res;
  }

  // /th is not a public URL — Thai is unprefixed. Redirect to the canonical path.
  if (pathname === "/th" || pathname.startsWith("/th/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 301);
  }

  // Everything else is Thai: rewrite to /th/... (the browser URL is unchanged).
  const url = req.nextUrl.clone();
  url.pathname = `/th${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // Skip Next internals, non-page route trees, top-level public assets and
    // any path with a file extension (.js, .png, .pdf, ...).
    "/((?!_next/|api/|admin(?:/|$)|embed/|feed/|llms\\.txt|sitemap\\.xml|robots\\.txt|favicon\\.ico|images/|documents/|.*\\.[^/]+$).*)",
  ],
};
