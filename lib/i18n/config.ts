export const locales = ["th", "en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "th";

/** Locales that get a URL prefix (/en, /zh, ...). Thai, the default, is unprefixed. */
export const prefixedLocales = locales.filter((l) => l !== defaultLocale) as Exclude<Locale, "th">[];

/**
 * Whether a locale's pages are public. Non-default locales exist structurally under /<locale> but their
 * content is not translated yet. While false: /<locale>/* is noindex and no hreflang alternates are emitted
 * (metadata, sitemap, llms.txt), so Google never sees duplicated copy. Flip to true once the content ships.
 */
export const PUBLISHED: Record<Locale, boolean> = { th: true, en: false, zh: false };

/** @deprecated use `PUBLISHED.en` / `isPublished("en")`. Kept for compatibility. */
export const EN_PUBLISHED = PUBLISHED.en;

export const isPublished = (lang: Locale): boolean => PUBLISHED[lang];

/** Published locales other than the default, in `locales` order (used for hreflang, sitemap, llms.txt). */
export const publishedAlternateLocales = (): Locale[] => locales.filter((l) => l !== defaultLocale && PUBLISHED[l]);

export type LocaleMeta = {
  /** `<html lang>` value. */
  htmlLang: string;
  /** Open Graph `og:locale`. */
  ogLocale: string;
  /** hreflang code (sitemap / metadata alternates / switcher links). */
  hreflang: string;
  /** Native name. */
  label: string;
  /** Stripe Checkout `locale`. */
  stripe: "th" | "en" | "zh";
  /** Locale whose content (copy, articles, emails, formats) is used until this one is translated. */
  contentFallback: Locale;
};

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  th: { htmlLang: "th", ogLocale: "th_TH", hreflang: "th", label: "ไทย", stripe: "th", contentFallback: "th" },
  en: { htmlLang: "en", ogLocale: "en_US", hreflang: "en", label: "English", stripe: "en", contentFallback: "en" },
  zh: { htmlLang: "zh-Hans", ogLocale: "zh_CN", hreflang: "zh-Hans", label: "中文", stripe: "zh", contentFallback: "en" },
};

/** Locale whose content to show for `lang` (zh → en until Chinese content exists). */
export const contentLocale = (lang: Locale): Locale => LOCALE_META[lang].contentFallback;

export const hasLocale = (value: string | undefined | null): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);

const ANY_LOCALE_PREFIX = new RegExp(`^/(${locales.join("|")})(?=/|$)`);
const PREFIXED_LOCALE = new RegExp(`^/(${prefixedLocales.join("|")})(?=/|$)`);

/** Remove a leading locale segment (/th, /en, /zh; browser URLs never carry /th, but the prerender path can). */
export function stripLocale(pathname: string): string {
  const m = pathname.match(ANY_LOCALE_PREFIX);
  if (!m) return pathname || "/";
  return pathname.slice(m[0].length) || "/";
}

/** Locale of a public URL path: a leading /en, /zh, ... names that locale; everything else is Thai. */
export function localeFromPathname(pathname: string | null | undefined): Locale {
  const m = pathname ? pathname.match(PREFIXED_LOCALE) : null;
  return m ? (m[1] as Locale) : defaultLocale;
}

/** Public URL path for `path` in `lang`: Thai is unprefixed, other locales get /<locale>. */
export function localizePath(path: string, lang: Locale): string {
  const clean = stripLocale(path);
  if (lang === defaultLocale) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}
