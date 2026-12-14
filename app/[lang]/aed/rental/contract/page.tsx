import { pick } from "@/lib/i18n/pick";
import type { Metadata } from "next";
import Link from "next/link";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { RENT_TO_OWN_CABINET_ADDON, RENT_TO_OWN_ELIGIBILITY } from "@/lib/aed/packages";
import { SAMPLE_CONTRACT_TERMS, sampleContractClauses, sampleContractDocuments } from "@/lib/aed/rent-to-own-contract";
import { SAMPLE_CONTRACT_MODEL_EN, sampleContractClausesEn, sampleContractDocumentsEn } from "@/lib/aed/rent-to-own-contract-en";
import { LINE_OA, LINE_DISPLAY_ID } from "@/lib/aed/line";
import { PACKAGE_TRAINING_PERK } from "@/lib/aed/promotion";
import { PACKAGE_TRAINING_PERK_EN, RENT_TO_OWN_ELIGIBILITY_EN } from "@/lib/aed/rental-en";
import { SAMPLE_CONTRACT_MODEL_ZH, sampleContractClausesZh, sampleContractDocumentsZh } from "@/lib/aed/rent-to-own-contract-zh";
import { PACKAGE_TRAINING_PERK_ZH, RENT_TO_OWN_ELIGIBILITY_ZH } from "@/lib/aed/rental-zh";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { money, tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { rental } = await getDictionary();
  return { title: rental.contract.meta.title, description: rental.contract.meta.description, alternates: alternatesFor("/aed/rental/contract", lang), ...robotsFor(lang) };
}

const s = SAMPLE_CONTRACT_TERMS;
const VAT = 0.07;

// This is an informational SAMPLE of the rent-to-own contract (the signed document is issued separately by
// the team). The English page is a convenience translation that always links back to the Thai original.
export default async function RentToOwnContractPage() {
  const lang = await getLocale();
  const { rental } = await getDictionary();
  const d = rental.contract;
  const L = (path: string) => localizePath(path, lang);
  // Translations show a "Thai prevails" notice and link back to the Thai original.
  const translated = lang !== "th";
  const thb = (n: number) => money(n, lang);
  const withVat = (n: number) => thb(Math.round(n * (1 + VAT) * 100) / 100);
  const clauses = pick({ th: sampleContractClauses, en: sampleContractClausesEn, zh: sampleContractClausesZh }, lang);
  const documents = pick({ th: sampleContractDocuments, en: sampleContractDocumentsEn, zh: sampleContractDocumentsZh }, lang);

  const summary: [string, string][] = [
    [d.summary.asset.k, tpl(d.summary.asset.v, { model: pick<string>({ th: s.model, en: SAMPLE_CONTRACT_MODEL_EN, zh: SAMPLE_CONTRACT_MODEL_ZH }, lang), cabinet: thb(RENT_TO_OWN_CABINET_ADDON) })],
    [d.summary.down.k, tpl(d.summary.down.v, { deposit: thb(s.deposit) })],
    [d.summary.monthly.k, tpl(d.summary.monthly.v, { monthly: thb(s.monthly), months: s.months })],
    [d.summary.total.k, tpl(d.summary.total.v, { total: thb(s.total), withVat: withVat(s.total) })],
    [d.summary.ownership.k, d.summary.ownership.v],
    [d.summary.warranty.k, tpl(d.summary.warranty.v, { years: s.warrantyYears })],
    [d.summary.care.k, d.summary.care.v],
    [d.summary.training.k, pick({ th: PACKAGE_TRAINING_PERK, en: PACKAGE_TRAINING_PERK_EN, zh: PACKAGE_TRAINING_PERK_ZH }, lang)],
    [d.summary.guarantor.k, d.summary.guarantor.v],
  ];

  return <MarketPage>
    <BreadcrumbStructuredData items={[{ name: d.breadcrumb.home, path: L("/") }, { name: d.breadcrumb.rental, path: L("/aed/rental") }, { name: d.breadcrumb.contract, path: L("/aed/rental/contract") }]} />
    <MarketHero eyebrow={d.hero.eyebrow} title={d.hero.title} description={d.hero.description}>
      <MarketButton href={LINE_OA} lineCta="contract_hero_line">{tpl(d.hero.line, { id: LINE_DISPLAY_ID })}</MarketButton>
      <MarketButton href="/aed/rental#own" secondary>{d.hero.prices}</MarketButton>
    </MarketHero>
    {translated && <div className="market-container"><p className="market-note" role="note" data-testid="english-notice"><strong>{rental.englishNotice}</strong> <Link href="/aed/rental/contract" className="market-text-link" hrefLang="th">{rental.thaiOriginal}</Link></p></div>}

    <section className="market-section"><div className="market-container">
      <div className="market-section-head"><div><p className="market-eyebrow">{d.glance.eyebrow}</p><h2>{d.glance.title1}<br /><em>{d.glance.title2}</em></h2></div><p>{pick({ th: RENT_TO_OWN_ELIGIBILITY, en: RENT_TO_OWN_ELIGIBILITY_EN, zh: RENT_TO_OWN_ELIGIBILITY_ZH }, lang)}</p></div>
      <div className="overflow-x-auto"><table className="w-full border-collapse text-sm bg-white border border-[#dfe5df]"><tbody>
        {summary.map(([k, v]) => <tr key={k} className="border-b border-[#dfe5df]"><th scope="row" className="text-left font-bold p-3 w-2/5 align-top text-[#26352b]">{k}</th><td className="p-3 text-[#48584e]">{v}</td></tr>)}
      </tbody></table></div>

      <h3 className="text-xl font-bold mt-12 mb-4 text-[#26352b]">{d.schedule.title}</h3>
      <div className="overflow-x-auto"><table className="w-full border-collapse text-sm bg-white border border-[#dfe5df]">
        <thead><tr className="bg-[#f4f1ea] text-left"><th className="p-3">{d.schedule.colInstalment}</th><th className="p-3 text-right">{d.schedule.colPrice}</th><th className="p-3 text-right">{d.schedule.colVat}</th><th className="p-3 text-right">{d.schedule.colTotal}</th></tr></thead>
        <tbody>
          <tr className="border-t border-[#dfe5df]"><td className="p-3">{d.schedule.down}</td><td className="p-3 text-right">{thb(s.deposit)}</td><td className="p-3 text-right">{thb(s.deposit * VAT)}</td><td className="p-3 text-right">{withVat(s.deposit)}</td></tr>
          <tr className="border-t border-[#dfe5df]"><td className="p-3">{tpl(d.schedule.monthly, { months: s.months })}</td><td className="p-3 text-right">{thb(s.monthly)}</td><td className="p-3 text-right">{thb(s.monthly * VAT)}</td><td className="p-3 text-right">{withVat(s.monthly)}</td></tr>
          <tr className="border-t border-[#dfe5df] font-bold"><td className="p-3">{d.schedule.total}</td><td className="p-3 text-right">{thb(s.total)}</td><td className="p-3 text-right">{thb(s.total * VAT)}</td><td className="p-3 text-right">{withVat(s.total)}</td></tr>
        </tbody>
      </table></div>
    </div></section>

    <section className="market-section market-section-cream"><div className="market-container">
      <div className="market-section-head"><div><p className="market-eyebrow">{d.full.eyebrow}</p><h2>{d.full.title1}<br /><em>{d.full.title2}</em></h2></div><p>{d.full.lead}</p></div>
      <div className="max-w-3xl space-y-8">
        {clauses.map((c) => <article key={c.title}>
          <h3 className="text-lg font-bold mb-2 text-[#26352b]">{c.title}</h3>
          {c.items.map((item) => <p key={item} className="text-sm leading-7 text-[#48584e] mb-2">{item}</p>)}
        </article>)}
      </div>
    </div></section>

    <section className="market-section"><div className="market-container">
      <div className="market-section-head"><div><p className="market-eyebrow">{d.paperwork.eyebrow}</p><h2>{d.paperwork.title1}<br /><em>{d.paperwork.title2}</em></h2></div><p>{d.paperwork.lead}</p></div>
      <ul className="list-disc pl-6 text-sm leading-8 text-[#48584e]">{documents.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="market-note">{d.paperwork.notePre}<Link href={L("/aed/rental#own")} className="market-text-link">{d.paperwork.noteLink}</Link></p>
    </div></section>

    <MarketLead title={d.lead.title} description={d.lead.description} />
  </MarketPage>;
}
