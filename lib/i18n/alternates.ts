import { LOCALE_META, defaultLocale, isPublished, localizePath, publishedAlternateLocales, type Locale } from "./config";

/**
 * Metadata `alternates` for a page. `path` is the Thai (unprefixed) path.
 * Canonical is the page's own language URL (relative to metadataBase); hreflang is emitted only for
 * published locales (see PUBLISHED), and only once at least one non-default locale is published.
 * x-default stays Thai.
 */
export function alternatesFor(path: string, lang: Locale = "th") {
  const th = localizePath(path, defaultLocale);
  const others = publishedAlternateLocales();
  const languages: Record<string, string> = { [LOCALE_META[defaultLocale].hreflang]: th };
  for (const l of others) languages[LOCALE_META[l].hreflang] = localizePath(path, l);
  languages["x-default"] = th;
  return {
    canonical: localizePath(path, lang),
    ...(others.length > 0 ? { languages } : {}),
  };
}

/**
 * Page-level `robots` override. A page's own `robots` replaces the layout's, so pages in an unpublished
 * locale must repeat the noindex (see PUBLISHED). Thai returns nothing (inherits the layout).
 */
export function robotsFor(lang: Locale = "th") {
  return !isPublished(lang) ? { robots: { index: false, follow: true } } : {};
}
