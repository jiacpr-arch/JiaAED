import type { MetadataRoute } from "next";
import { articles } from "@/lib/aed/articles";
import { articlesEn } from "@/lib/aed/articles-en";
import { PRIMEDIC_REGULATORY } from "@/lib/aed/regulatory";
import { MONITORING_PATH } from "@/lib/aed/monitoring-page";
import { GPS_RENTAL_PATH } from "@/lib/aed/gps-rental-page";
import { EN_PUBLISHED, localizePath } from "@/lib/i18n/config";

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

  const entries = [...sectionEntries, ...docsEntry, ...articleEntries];
  // English is a single switch: while EN_PUBLISHED is false the output is exactly the Thai list above.
  // Once true, every Thai URL gets hreflang alternates and a matching /en entry — except articles that have
  // no English translation (they stay Thai-only: no /en entry, no alternates).
  if (!EN_PUBLISHED) return entries;
  const englishSlugs = new Set(articlesEn.map((a) => a.slug));
  const hasEnglish = (path: string) => {
    const m = path.match(/^\/articles\/(.+)$/);
    return !m || englishSlugs.has(m[1]);
  };
  const out: MetadataRoute.Sitemap = [];
  for (const e of entries) {
    const path = e.url.slice(SITE.length) || "/";
    if (!hasEnglish(path)) {
      out.push(e);
      continue;
    }
    const en = `${SITE}${localizePath(path, "en")}`;
    const languages = { th: e.url, en, "x-default": e.url };
    out.push({ ...e, alternates: { languages } });
    out.push({ ...e, url: en, alternates: { languages } });
  }
  return out;
}
