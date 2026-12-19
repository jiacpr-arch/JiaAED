import type { MetadataRoute } from "next";
import { sectorIds, sectorPath } from "@/lib/aed/home-sectors";
import { articles } from "@/lib/aed/articles";
import { getArticles } from "@/lib/aed/articles-en";
import { PRIMEDIC_REGULATORY } from "@/lib/aed/regulatory";
import { MONITORING_PATH } from "@/lib/aed/monitoring-page";
import { GPS_RENTAL_PATH } from "@/lib/aed/gps-rental-page";
import { LOCALE_META, defaultLocale, localizePath, publishedAlternateLocales, type Locale } from "@/lib/i18n/config";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://jiaaed.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Fragment URLs (/#foo) don't belong in a sitemap — search engines collapse
  // them all to "/" and several of the old anchors no longer exist.
  const sectionEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  const docsEntry: MetadataRoute.Sitemap = [
    {
      url: `${SITE}/aed`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE}/aed/sets`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE}/promo/y0`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE}/aed/packages`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE}/aed/subscription`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE}/aed/rental`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE}/aed/rental/terms`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE}/aed/rental/contract`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE}/training`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE}/quote`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE}/docs`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/articles`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE}/videos`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE}/news`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${SITE}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    // PRIMEDIC detail page enters the sitemap only once it's indexable (published).
    ...(PRIMEDIC_REGULATORY.published
      ? [
          {
            url: `${SITE}/aed/compare`,
            lastModified: now,
            changeFrequency: "weekly" as const,
            priority: 0.9,
          },
          {
            url: `${SITE}/aed/primedic`,
            lastModified: now,
            changeFrequency: "weekly" as const,
            priority: 0.9,
          },
          {
            url: `${SITE}/aed/yuwell-y2`,
            lastModified: now,
            changeFrequency: "weekly" as const,
            priority: 0.9,
          },
        ]
      : []),
    // How the team checks customers' machines online (PRIMEDIC CLOUD).
    { url: `${SITE}${MONITORING_PATH}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
    // Ad landing page: เช่า AED GPS 4G.
    { url: `${SITE}${GPS_RENTAL_PATH}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 },
  ];

  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE}/articles/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const sectorEntries: MetadataRoute.Sitemap = sectorIds.map(id => ({ url: SITE + sectorPath(id), changeFrequency: "monthly", priority: 0.8 }));
  const entries = [...sectionEntries, ...docsEntry, ...sectorEntries, ...articleEntries];
  // Other locales are a switch each (PUBLISHED in lib/i18n/config.ts): while none is published the output is
  // exactly the Thai list above. Once one is, every Thai URL gets hreflang alternates and a matching entry per
  // published locale — except articles with no version in that locale's content (they get no entry there).
  const published = publishedAlternateLocales();
  if (published.length === 0) return entries;
  const hasPage = (path: string, lang: Locale) => {
    const m = path.match(/^\/articles\/(.+)$/);
    return !m || getArticles(lang).some((a) => a.slug === m[1]);
  };
  const out: MetadataRoute.Sitemap = [];
  for (const e of entries) {
    const path = e.url.slice(SITE.length) || "/";
    const variants = published.filter((l) => hasPage(path, l)).map((l) => [l, `${SITE}${localizePath(path, l)}`] as const);
    if (variants.length === 0) {
      out.push(e);
      continue;
    }
    const languages: Record<string, string> = { [LOCALE_META[defaultLocale].hreflang]: e.url };
    for (const [l, url] of variants) languages[LOCALE_META[l].hreflang] = url;
    languages["x-default"] = e.url;
    out.push({ ...e, alternates: { languages } });
    for (const [, url] of variants) out.push({ ...e, url, alternates: { languages } });
  }
  return out;
}
