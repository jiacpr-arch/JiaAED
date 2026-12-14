import { pick } from "@/lib/i18n/pick";
import type { Metadata } from "next";
import Link from "next/link";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { rentalContractClauses, rentalTermsTable, replacementValueLine } from "@/lib/aed/rental-terms";
import { rentalContractClausesEn, rentalTermsTableEn, replacementValueLineEn } from "@/lib/aed/rental-terms-en";
import { rentalContractClausesZh, rentalTermsTableZh, replacementValueLineZh } from "@/lib/aed/rental-terms-zh";
import { LINE_OA, LINE_DISPLAY_ID } from "@/lib/aed/line";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { rental } = await getDictionary();
  return { title: rental.terms.meta.title, description: rental.terms.meta.description, alternates: alternatesFor("/aed/rental/terms", lang), ...robotsFor(lang) };
}

export default async function RentalTermsPage() {
  const lang = await getLocale();
  const { rental } = await getDictionary();
  const d = rental.terms;
  const L = (path: string) => localizePath(path, lang);
  // Translations show a "Thai prevails" notice and link back to the Thai original.
  const translated = lang !== "th";
  const table = pick({ th: rentalTermsTable, en: rentalTermsTableEn, zh: rentalTermsTableZh }, lang);
  const clauses = pick({ th: rentalContractClauses, en: rentalContractClausesEn, zh: rentalContractClausesZh }, lang);
  const replacement = pick({ th: replacementValueLine, en: replacementValueLineEn, zh: replacementValueLineZh }, lang);
  const cols = [
    { key: "short", label: d.glance.colShort },
    { key: "flex", label: d.glance.colFlex },
    { key: "annual", label: d.glance.colAnnual },
  ] as const;
  return <MarketPage>
    <BreadcrumbStructuredData items={[{ name: d.breadcrumb.home, path: L("/") }, { name: d.breadcrumb.rental, path: L("/aed/rental") }, { name: d.breadcrumb.terms, path: L("/aed/rental/terms") }]} />
    <MarketHero eyebrow={d.hero.eyebrow} title={d.hero.title} description={d.hero.description}>
      <MarketButton href="/aed/rental" lineCta="terms_hero_plans">{d.hero.plans}</MarketButton>
      <MarketButton href={LINE_OA} lineCta="terms_hero_line" secondary>{tpl(d.hero.line, { id: LINE_DISPLAY_ID })}</MarketButton>
    </MarketHero>
    {translated && <div className="market-container"><p className="market-note" role="note" data-testid="english-notice"><strong>{rental.englishNotice}</strong></p></div>}

    <section className="market-section"><div className="market-container">
      <div className="market-section-head"><div><p className="market-eyebrow">{d.glance.eyebrow}</p><h2>{d.glance.title1}<br /><em>{d.glance.title2}</em></h2></div><p>{d.glance.lead}</p></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[640px] border-collapse text-sm bg-white border border-[#dfe5df]">
        <thead><tr className="bg-[#f4f1ea] text-left"><th className="p-3 w-1/5">{d.glance.colTopic}</th>{cols.map((c) => <th key={c.key} className="p-3">{c.label}</th>)}</tr></thead>
        <tbody>{table.map((r) => <tr key={r.topic} className="border-t border-[#dfe5df] align-top"><th scope="row" className="p-3 text-left font-bold text-[#26352b]">{r.topic}</th>{cols.map((c) => <td key={c.key} className="p-3 text-[#48584e]">{r[c.key]}</td>)}</tr>)}</tbody>
      </table></div>
      <p className="market-note">{replacement}{d.glance.noteSuffix}</p>
    </div></section>

    <section className="market-section market-section-cream"><div className="market-container">
      <div className="market-section-head"><div><p className="market-eyebrow">{d.full.eyebrow}</p><h2>{d.full.title1}<br /><em>{d.full.title2}</em></h2></div><p>{d.full.lead}</p></div>
      <div className="max-w-3xl space-y-8">
        {clauses.map((c) => <article key={c.title}>
          <h3 className="text-lg font-bold mb-2 text-[#26352b]">{c.title}</h3>
          {c.items.map((item) => <p key={item} className="text-sm leading-7 text-[#48584e] mb-2">{item}</p>)}
        </article>)}
      </div>
      <p className="market-note">{d.full.notePre}<Link href={L("/aed/rental/contract")} className="market-text-link">{d.full.noteLink}</Link></p>
      {translated && <p className="market-note"><Link href="/aed/rental/terms" className="market-text-link" hrefLang="th">{rental.thaiOriginal}</Link></p>}
    </div></section>

    <MarketLead title={d.lead.title} description={d.lead.description} />
  </MarketPage>;
}
