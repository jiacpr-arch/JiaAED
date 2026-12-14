import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";
import { regulatoryDisclaimer } from "@/lib/i18n/regulatory-text";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { about } = await getDictionary();
  return { title: about.meta.title, description: about.meta.description, alternates: alternatesFor("/about", lang), ...robotsFor(lang) };
}

export default async function AboutPage() {
  const lang = await getLocale();
  const { about: a, common } = await getDictionary();
  const L = (path: string) => localizePath(path, lang);
  return <MarketPage>
    <MarketHero eyebrow={a.hero.eyebrow} title={a.hero.title} description={a.hero.description} image="/images/jiaaed-hero-2026.png"><MarketButton href="#story">{a.hero.ctaStory}</MarketButton><MarketButton href="/quote" secondary>{a.hero.ctaTalk}</MarketButton></MarketHero>
    <div className="market-trust"><div className="market-container market-trust-inner">{common.trust.stats.map((s) => <span key={s.label}><b>{s.value}</b> {s.label}</span>)}</div></div>
    <section className="market-section" id="story"><div className="market-container market-split"><div className="market-split-photo"><Image src="/images/training-bls-2.jpg" alt={a.story.photoAlt} fill sizes="(max-width: 700px) 100vw, 45vw" /></div><div><p className="market-eyebrow">{a.story.eyebrow}</p><h2>{a.story.title1}<br /><em>{a.story.title2}</em></h2><p>{common.trust.trustedBy} {a.story.body}</p><div className="market-step-list">{a.story.steps.map((s) => <div className="market-step" key={s.n}><b>{s.n}</b><strong>{s.title}</strong><span>{s.text}</span></div>)}</div></div></div></section>
    <section className="market-section market-section-cream"><div className="market-container"><div className="market-section-head"><div><p className="market-eyebrow">{a.explore.eyebrow}</p><h2>{a.explore.title}</h2></div></div><div className="market-feature-grid"><div className="market-feature"><b>{a.explore.buy.title}</b><p>{a.explore.buy.text}</p><Link href={L("/aed")} className="market-text-link">{a.explore.buy.link}</Link></div><div className="market-feature"><b>{a.explore.rental.title}</b><p>{a.explore.rental.text}</p><Link href={L("/aed/rental")} className="market-text-link">{a.explore.rental.link}</Link></div><div className="market-feature"><b>{a.explore.training.title}</b><p>{a.explore.training.text}</p><Link href={L("/training")} className="market-text-link">{a.explore.training.link}</Link></div></div><p className="market-note">{regulatoryDisclaimer(common.regulatory, lang)}</p></div></section>
    <MarketLead title={a.lead.title} description={a.lead.description} />
  </MarketPage>;
}
