import type { Metadata } from "next";
import Link from "next/link";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { comparisonModels, modelChooser } from "@/lib/aed/primedic";
import { LINE_OA } from "@/lib/aed/line";
import { PriceViewTracker } from "@/app/components/PriceViewTracker";
import { ModelLadder } from "@/app/components/ModelLadder";
import { accessories } from "@/lib/aed/products";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { money, tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";
import { diffSpecRows } from "@/lib/i18n/products";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { products } = await getDictionary();
  const m = products.meta.index;
  return { title: m.title, description: m.description, alternates: alternatesFor("/aed", lang), ...robotsFor(lang) };
}

export default async function AedProductsPage() {
  const lang = await getLocale();
  const { products: p, common } = await getDictionary();
  const t = p.index;
  const L = (path: string) => localizePath(path, lang);
  const primedicDiffSpecs = diffSpecRows(p.specs, p.shared, lang);
  const y8Note = common.catalog.y8Note;
  // " (note)" after a Latin model name; Chinese takes full-width brackets.
  const paren = (x: string) => (lang === "zh" ? `（${x}）` : ` (${x})`);
  return <MarketPage>
    <MarketHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={t.hero.description} image="/images/jiaaed-hero-2026.png"><MarketButton href="#compare">{t.hero.ctaCompare}</MarketButton><MarketButton href="/aed/sets" secondary>{t.hero.ctaSets}</MarketButton></MarketHero>
    <section id="compare" className="market-section market-section-cream"><div className="market-container"><PriceViewTracker targetId="compare" /><div className="market-section-head"><div><p className="market-eyebrow">{t.choose.eyebrow}</p><h2>{t.choose.title}</h2></div><p>{t.choose.text}</p></div><ModelLadder /><p className="market-note">{y8Note} · <Link href={L("/aed/compare")} className="market-text-link">{t.choose.fullCompare}</Link></p><p className="market-note">{t.choose.priceNote}</p></div></section>
    <section className="market-section"><div className="market-container"><div className="market-section-head"><div><p className="market-eyebrow">{t.glance.eyebrow}</p><h2>{t.glance.title}</h2></div></div><div className="market-table-wrap"><table className="market-table"><thead><tr><th>{t.glance.compareHead}</th>{comparisonModels.map((m) => <th key={m.id} style={m.id === "primedic-y8" ? { opacity: 0.5 } : undefined}>{m.name}{m.id === "primedic-y8" ? paren(p.shared.y8Status) : m.id === "primedic-y2" ? " ⭐" : ""}</th>)}</tr></thead><tbody>{primedicDiffSpecs.map((row) => <tr key={row.label}><th>{row.label}</th>{comparisonModels.map((m) => { const v = row.values[m.id]; return <td key={m.id} style={m.id === "primedic-y8" ? { opacity: 0.5 } : undefined}>{v === true ? p.shared.yes : v === false ? "—" : v === "optional" ? p.shared.optional : v}</td>; })}</tr>)}</tbody></table></div><p className="market-note">{y8Note}</p><div className="market-grid-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>{modelChooser.map((c) => <article className={`market-card ${c.id === "primedic-y2" ? "market-card-featured" : ""}`} key={c.id}><div className="market-card-body"><h3>{p.chooser[c.id].title}</h3><ul>{p.chooser[c.id].pick.map((x) => <li key={x}>{x}</li>)}{p.chooser[c.id].skip.map((x) => <li key={x}>{x}</li>)}</ul>{c.id === "rent" && <Link href={L("/aed/rental")} className="market-card-link">{t.glance.rentLink} <span aria-hidden="true">↗</span></Link>}{c.id === "yuwell-gps" && <Link href={L("/aed/packages")} className="market-card-link">{t.glance.gpsLink} <span aria-hidden="true">↗</span></Link>}</div></article>)}</div><div className="market-mini-nav"><Link href={L("/docs")}>{t.glance.docs}</Link><a href={LINE_OA} target="_blank" rel="noopener noreferrer" data-line-cta="products_help">{t.glance.askLine}</a></div></div></section>
    <section id="accessories" className="market-section market-section-cream"><div className="market-container"><div className="market-section-head"><div><p className="market-eyebrow">{t.accessories.eyebrow}</p><h2>{t.accessories.title}</h2></div><p>{t.accessories.text}<Link href={L("/aed/sets")} className="market-text-link">{t.accessories.setsLink}</Link></p></div><div className="market-feature-grid">{accessories.filter((a) => a.price != null).map((a) => { const at = p.accessories[a.id as keyof typeof p.accessories]; return <article className="market-feature" key={a.id}><b>{at.name}</b><p>{at.description}</p><p><strong>{tpl(t.accessories.from, { price: money(a.price ?? 0, lang) })}</strong> {p.shared.exVat}</p><Link href={L("/quote")} className="market-text-link">{t.accessories.ask}</Link></article>; })}</div></div></section>
    <MarketLead title={t.lead.title} description={t.lead.description} />
  </MarketPage>;
}
