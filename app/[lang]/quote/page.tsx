import type { Metadata } from "next";
import { QuoteForm } from "@/app/components/QuoteForm";
import { MarketHero, MarketPage } from "@/app/components/MarketShell";
import { LINE_OA } from "@/lib/aed/line";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/aed/contact";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { quote } = await getDictionary();
  return { title: quote.meta.title, description: quote.meta.description, alternates: alternatesFor("/quote", lang), ...robotsFor(lang) };
}

export default async function QuotePage() {
  const { quote } = await getDictionary();
  const p = quote.page;
  return <MarketPage>
    <MarketHero eyebrow={p.eyebrow} title={p.title} description={p.description} />
    <section className="market-section market-section-cream"><div className="market-container market-form-section"><div><p className="market-eyebrow">{p.howEyebrow}</p><h2>{p.howTitle1}<br />{p.howTitle2}</h2><p>{p.howText}</p><ul className="market-list">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul><p>{p.chatNow} <a href={LINE_OA} target="_blank" rel="noopener noreferrer" data-line-cta="quote_side" className="market-text-link">{p.lineLink}</a> {p.or} <a href={PHONE_HREF} data-cta="quote_phone" className="market-text-link">{tpl(p.callLink, { phone: PHONE_DISPLAY })}</a></p></div><div className="market-form-panel"><QuoteForm t={quote.form} variant="quote_page_redesign" /></div></div></section>
  </MarketPage>;
}
