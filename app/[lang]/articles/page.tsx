import { MarketPage } from "@/app/components/MarketShell";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { articleCover } from "@/lib/aed/articles";
import { getArticles } from "@/lib/aed/articles-en";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { articles: t } = await getDictionary();
  return {
    title: t.index.metaTitle,
    description: t.index.metaDescription,
    alternates: alternatesFor("/articles", lang),
    openGraph: {
      title: t.index.ogTitle,
      description: t.index.metaDescription,
      images: [{ url: "/images/primedic-y2-open.jpg", width: 1254, height: 1254, alt: t.index.imageAlt }],
    },
    ...robotsFor(lang),
  };
}

export default async function ArticlesIndex() {
  const lang = await getLocale();
  const { articles: t } = await getDictionary();
  const sorted = [...getArticles(lang)].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <MarketPage>
      <div className="market-content">

      <PageHero
        badge={t.index.badge}
        title={t.index.title}
        subtitle={t.index.subtitle}
      />

      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto space-y-5">
          {sorted.map((a) => (
            <Link
              key={a.slug}
              href={localizePath(`/articles/${a.slug}`, lang)}
              className="flex bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-yellow-400/40 rounded-xl overflow-hidden transition-colors"
            >
              <div className="relative w-28 sm:w-44 flex-shrink-0">
                <Image
                  src={articleCover(a.slug)}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="176px"
                />
              </div>
              <div className="p-5 sm:p-6 min-w-0">
                <div className="flex flex-wrap gap-2 mb-2">
                  {a.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-semibold bg-yellow-400/10 text-yellow-400 px-2 py-0.5 rounded border border-yellow-400/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-xl font-bold text-white mb-2">{a.title}</h2>
                <p className="text-gray-400 text-sm mb-3 leading-relaxed">{a.description}</p>
                <div className="text-xs text-gray-500 flex gap-3">
                  <span>{a.publishedAt}</span>
                  <span>·</span>
                  <span>{tpl(t.readTime, { n: a.readMinutes })}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      </div>
    </MarketPage>
  );
}
