export const locales = ["th", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "th";

/**
 * English pages exist structurally under /en but their content is not
 * translated yet. While false: /en/* is noindex and no hreflang alternates are
 * emitted (metadata or sitemap), so Google never sees Thai copy duplicated
 * under /en. Flip to true once English content ships.
 */
export const EN_PUBLISHED = false;

export const hasLocale = (value: string | undefined | null): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);

/** Remove a leading /th or /en segment (browser URLs never carry /th, but the prerender path can). */
export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(th|en)(?=\/|$)/);
  if (!m) return pathname || "/";
  return pathname.slice(m[0].length) || "/";
}

/** Locale of a public URL path: only a leading /en means English; everything else is Thai. */
export function localeFromPathname(pathname: string | null | undefined): Locale {
  return pathname && /^\/en(?=\/|$)/.test(pathname) ? "en" : "th";
}

/** Public URL path for `path` in `lang`: Thai is unprefixed, English gets /en. */
export function localizePath(path: string, lang: Locale): string {
  const clean = stripLocale(path);
  if (lang === "th") return clean;
  return clean === "/" ? "/en" : `/en${clean}`;
}
