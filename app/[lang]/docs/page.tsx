import type { Metadata } from "next";
import Link from "next/link";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { documents, type DocumentItem } from "@/lib/aed/documents";
import { PRIMEDIC_REGULATORY } from "@/lib/aed/regulatory";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { formatDate, tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { misc } = await getDictionary();
  return {
    title: misc.docs.meta.title,
    description: misc.docs.meta.description,
    alternates: alternatesFor("/docs", lang),
    ...robotsFor(lang),
  };
}

// The catalog only holds documents for currently sold models (see lib/aed/documents.ts).
const currentDocuments = documents;

export default async function DocsPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const t = dict.misc.docs;
  // Thai copy comes from the catalogue; other languages read the dictionary.
  const translated = lang !== "th";
  const L = (path: string) => localizePath(path, lang);
  const reg = PRIMEDIC_REGULATORY;

  // Thai titles/descriptions come straight from the catalogue; English ones are in the dictionary (same document ids).
  const copy = (d: DocumentItem): { title: string; description: string } => {
    if (!translated) return { title: d.title, description: d.description };
    if (d.id === "fda-yuwell-aed") {
      const it = t.items["fda-yuwell-aed"];
      return {
        title: tpl(it.title, { fda: reg.fda ?? "" }),
        description: tpl(it.description, {
          importer: dict.common.regulatory.importer,
          validity: reg.fdaValidUntil ? tpl(it.validity, { date: formatDate(reg.fdaValidUntil, lang) }) : "",
        }),
      };
    }
    const it = t.items["aed-y2-specification-2026"];
    return { title: it.title, description: it.description };
  };

  return <MarketPage>
    <MarketHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={t.hero.description} image="/images/primedic-y2-open.jpg"><MarketButton href="#downloads">{t.hero.view}</MarketButton><MarketButton href="/quote" secondary>{t.hero.quote}</MarketButton></MarketHero>
    <section className="market-section market-section-cream" id="downloads"><div className="market-container"><div className="market-section-head"><div><p className="market-eyebrow">{t.downloads.eyebrow}</p><h2>{t.downloads.title}</h2></div><p>{t.downloads.description}{translated ? `${lang === "zh" ? "" : " "}${t.downloads.thaiNote}` : ""}</p></div><div className="market-doc-list">{currentDocuments.map((d) => { const c = copy(d); return <a className="market-doc" href={d.href} key={d.id} target="_blank" rel="noopener noreferrer" data-doc-download={d.id} data-doc-category={d.category}><b>{c.title}</b><p>{c.description}</p><span>{tpl(t.downloads.meta, { type: d.mime === "application/pdf" ? "PDF" : "DOCX", size: d.sizeLabel })}</span></a>; })}</div></div></section>
    <section className="market-section"><div className="market-container market-faq"><div><p className="market-eyebrow">{t.more.eyebrow}</p><h2>{t.more.title}</h2></div><div><p className="market-muted">{t.more.description}</p><div className="market-mini-nav"><Link href={L("/quote")}>{t.more.request}</Link><Link href={L("/aed")}>{t.more.compare}</Link></div></div></div></section>
    <MarketLead title={t.lead.title} description={t.lead.description} />
  </MarketPage>;
}
