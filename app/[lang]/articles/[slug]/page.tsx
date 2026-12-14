import { MarketPage } from "@/app/components/MarketShell";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articles, articleCover } from "@/lib/aed/articles";
import { findArticle } from "@/lib/aed/articles-en";
import { renderMarkdown } from "@/lib/aed/markdown";
import {
  ArticleStructuredData,
  BreadcrumbStructuredData,
} from "@/app/components/StructuredData";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

// Static params are per-slug only; the root `lang` param is supplied by the layout. English slugs without a
// translation are not generated and 404 under /en (see findArticle).
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLocale();
  const article = findArticle(slug, lang);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: alternatesFor(`/articles/${article.slug}`, lang),
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.publishedAt,
      tags: article.tags,
      images: [articleCover(article.slug)],
    },
    ...robotsFor(lang),
  };
}

export default async function ArticlePage(
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const lang = await getLocale();
  const article = findArticle(slug, lang);
  if (!article) notFound();
  const { articles: t } = await getDictionary();
  const L = (path: string) => localizePath(path, lang);

  return (
    <MarketPage>
      <div className="market-content">
      <ArticleStructuredData
        slug={article.slug}
        title={article.title}
        description={article.description}
        publishedAt={article.publishedAt}
        image={articleCover(article.slug)}
        lang={lang}
      />
      <BreadcrumbStructuredData
        items={[
          { name: t.breadcrumb.home, path: L("/") },
          { name: t.breadcrumb.articles, path: L("/articles") },
          { name: article.title, path: L(`/articles/${article.slug}`) },
        ]}
      />

      <article className="py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <Link href={L("/articles")} className="text-sm text-yellow-400 hover:text-yellow-300 mb-6 inline-block">
            {t.backAll}
          </Link>

          <div className="flex flex-wrap gap-2 mb-3">
            {article.tags.map((tag) => (
              <span key={tag} className="text-[10px] font-semibold bg-yellow-400/10 text-yellow-400 px-2 py-0.5 rounded border border-yellow-400/20">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl md:text-4xl font-black mb-3">{article.title}</h1>
          <p className="text-lg text-gray-400 mb-3 leading-relaxed">{article.description}</p>
          <div className="text-xs text-gray-500 mb-6 flex gap-3 border-b border-gray-800 pb-6">
            <span>{article.publishedAt}</span>
            <span>·</span>
            <span>{tpl(t.readTime, { n: article.readMinutes })}</span>
          </div>

          <div className="relative w-full h-52 md:h-72 rounded-2xl overflow-hidden border border-gray-800 mb-8">
            <Image
              src={articleCover(article.slug)}
              alt={article.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>

          <div className="article-content">{renderMarkdown(article.content, lang)}</div>

          <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
            <Link href={L("/articles")} className="text-sm text-yellow-400 hover:text-yellow-300">
              {t.backOthers}
            </Link>
            <Link
              href={L("/quote")}
              className="bg-yellow-400 text-gray-950 font-bold px-5 py-2.5 rounded-full hover:bg-yellow-300 transition-colors text-sm"
            >
              {t.quote}
            </Link>
          </div>
        </div>
      </article>

      </div>
    </MarketPage>
  );
}
