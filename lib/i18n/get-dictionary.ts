import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/th";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  th: () => import("./dictionaries/th").then((m) => m.default),
  en: () => import("./dictionaries/en").then((m) => m.default),
};

export const getDictionaryFor = (locale: Locale): Promise<Dictionary> => dictionaries[locale]();

/** Current request's locale (from the root `[lang]` param). Server Components only. */
export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return locale;
}

/**
 * Dictionary for the current request's locale. Server Components only.
 * Pass `lang` only where there is no `[lang]` segment to read (app/global-not-found.tsx).
 */
export async function getDictionary(lang?: Locale): Promise<Dictionary> {
  return getDictionaryFor(lang ?? (await getLocale()));
}
