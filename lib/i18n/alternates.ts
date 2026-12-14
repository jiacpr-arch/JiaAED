import { EN_PUBLISHED, localizePath, type Locale } from "./config";

/**
 * Metadata `alternates` for a page. `path` is the Thai (unprefixed) path.
 * Canonical is the page's own language URL (relative to metadataBase); hreflang
 * is only emitted once English is published (see EN_PUBLISHED).
 */
export function alternatesFor(path: string, lang: Locale = "th") {
  const th = localizePath(path, "th");
  const en = localizePath(path, "en");
  return {
    canonical: lang === "en" ? en : th,
    ...(EN_PUBLISHED ? { languages: { th, en, "x-default": th } } : {}),
  };
}
