import { contentLocale, type Locale } from "./config";

/** Per-locale values: Thai and English are required, other locales are optional until translated. */
export type PerLocale<T> = { th: T; en: T } & Partial<Record<Exclude<Locale, "th" | "en">, T>>;

/**
 * Value for `lang`, falling back along the content chain: a locale's own value if given, else its content
 * fallback (zh → en), else Thai. `pick({ th, en }, "zh")` is the English value.
 */
export function pick<T>(values: PerLocale<T>, lang: Locale): T {
  const own = (values as Partial<Record<Locale, T>>)[lang];
  if (own !== undefined) return own;
  const fallback = (values as Partial<Record<Locale, T>>)[contentLocale(lang)];
  if (fallback !== undefined) return fallback;
  return values.th;
}

/** True when `lang` shows English content (English itself, or a locale that falls back to English). */
export const usesEnglishContent = (lang: Locale): boolean => contentLocale(lang) === "en";
