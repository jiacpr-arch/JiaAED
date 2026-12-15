import { usesEnglishContent } from "@/lib/i18n/pick";
import { MarketPage } from "@/app/components/MarketShell";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { createAdminClient } from "@/lib/supabase/admin";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

// News changes at most daily (news-feed cron) and admin hides are not urgent,
// so serve a cached render instead of querying Supabase on every visit.
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { misc } = await getDictionary();
  const m = misc.news.meta;
  return {
    title: m.title,
    description: m.description,
    alternates: alternatesFor("/news", lang),
    openGraph: {
      title: m.ogTitle,
      description: m.ogDescription,
      images: [{ url: "/images/primedic-y2-open.jpg", width: 1254, height: 1254, alt: m.imageAlt }],
    },
    ...robotsFor(lang),
  };
}

type NewsRow = {
  id: string;
  source_title: string;
  source_url: string;
  source_name: string | null;
  topic: string | null;
  our_blurb: string;
  published_at: string | null;
  created_at: string;
};

function fmtDate(iso: string | null, lang: Locale): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : usesEnglishContent(lang) ? "en-GB" : "th-TH", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(d);
}

async function getNews(): Promise<NewsRow[]> {
  // Any Supabase problem (missing env, network, query error) degrades to the
  // page's empty state instead of a 500 — news is never worth killing the page.
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("aed_news_items")
      .select("id,source_title,source_url,source_name,topic,our_blurb,published_at,created_at")
      .eq("hidden", false)
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false })
      .limit(60);

    if (error) {
      console.error("[news] query error:", error.message);
      return [];
    }
    return (data ?? []) as NewsRow[];
  } catch (e) {
    console.error("[news] failed to load:", e instanceof Error ? e.message : e);
    return [];
  }
}

export default async function NewsPage() {
  const lang = await getLocale();
  const t = (await getDictionary()).misc.news;
  const items = await getNews();

  return (
    <MarketPage>
      <div className="market-content">

      <PageHero
        badge={t.hero.badge}
        title={t.hero.title}
        subtitle={lang === "th" ? t.hero.subtitle : `${t.hero.subtitle}${lang === "zh" ? "" : " "}${t.thaiNote}`}
        backgroundImage="/images/jiaaed-hero-2026.png"
      />

      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto space-y-5">
          {items.length === 0 && (
            <p className="text-gray-500 text-sm">
              {t.empty}
            </p>
          )}

          {items.map((n) => (
            <article
              key={n.id}
              className="block bg-gray-900 border border-gray-800 hover:border-yellow-400/30 rounded-xl p-6 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {n.topic && (
                  <span className="text-[10px] font-semibold bg-yellow-400/10 text-yellow-400 px-2 py-0.5 rounded border border-yellow-400/20">
                    {n.topic}
                  </span>
                )}
                {n.published_at && (
                  <span className="text-[10px] text-gray-500">{fmtDate(n.published_at, lang)}</span>
                )}
              </div>

              <p className="text-white leading-relaxed mb-3">{n.our_blurb}</p>

              <div className="text-xs text-gray-500 mb-3">
                {t.reference} <span className="text-gray-400">{n.source_title}</span>
              </div>

              <a
                href={n.source_url}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-sm text-yellow-400 hover:text-yellow-300 inline-flex items-center gap-1"
              >
                {t.readOriginal}{n.source_name ? ` (${n.source_name})` : ""} →
              </a>
            </article>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-10 bg-gray-900 border border-yellow-400/20 rounded-xl p-6 text-center">
          <p className="text-gray-300 mb-4">
            {t.cta}
          </p>
          <Link
            href={localizePath("/#models", lang)}
            className="inline-block bg-yellow-400 text-gray-950 font-bold px-6 py-2.5 rounded-full hover:bg-yellow-300 transition-colors"
          >
            {t.ctaButton}
          </Link>
        </div>

        <p className="max-w-3xl mx-auto mt-6 text-center text-[11px] text-gray-600 leading-relaxed">
          {t.note}
        </p>
      </section>

      </div>
    </MarketPage>
  );
}
