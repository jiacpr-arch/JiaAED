import { HomeEvidence, HomeSectors } from "@/app/components/HomeEvidence";
import { CostComparison } from "@/app/components/CostComparison";
import { PromoY0Banner } from "@/app/components/PromoY0Banner";
import { ShortVideo, ShortVideoRow } from "@/app/components/ShortVideo";
import { HOME_FAQ_VIDEOS, HOME_VIDEO_ROW, VIDEO_COPY } from "@/lib/aed/aed-videos";
import type { Metadata } from "next";
import Image from "next/image";
import { dashboardImage } from "@/lib/aed/gps";
import Link from "next/link";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { FaqStructuredData, ProductStructuredData } from "@/app/components/StructuredData";
import { PriceViewTracker } from "@/app/components/PriceViewTracker";
import { MiniLeadForm } from "@/app/components/MiniLeadForm";
import { listedPrimedicModels, primedicModels, yuwellGpsAed } from "@/lib/aed/primedic";
import { PRIMEDIC_REGULATORY } from "@/lib/aed/regulatory";
import { LINE_OA, LINE_DISPLAY_ID } from "@/lib/aed/line";
import { subscriptionTiers } from "@/lib/aed/subscription";
import { RENTAL_PRICES, THREE_YEAR_DISCOUNT } from "@/lib/aed/rental-prices";
import { RENT_TO_OWN_TERMS } from "@/lib/aed/packages";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/aed/contact";
import { localizePath } from "@/lib/i18n/config";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { tierBullets, tierText } from "@/lib/i18n/catalog";
import { money, tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { home } = await getDictionary();
  return {
    // The layout's "%s · JiaAED" template only applies to child segments, so the
    // root page has to carry the brand itself.
    title: { absolute: home.meta.title },
    description: home.meta.description,
    alternates: alternatesFor("/", lang),
    ...robotsFor(lang),
  };
}

// Buy-outright cards (owner, 15 พ.ย. 2026): Y2 recommended, Y0 budget, GPS for
// multi-site — Y8 is quote-only (see LISTED_MODEL_IDS).
const buyCards = [
  ...listedPrimedicModels.map((m) => ({ id: m.id, name: m.name, image: m.image, price: m.price as number | null, wasPrice: null as number | null })),
  { id: yuwellGpsAed.id, name: yuwellGpsAed.name, image: yuwellGpsAed.image, price: yuwellGpsAed.price, wasPrice: null as number | null },
];

// Home rental ladder (owner, 25 ต.ค. 2026: rental first, buying as the fallback
// for customers who hesitate). Prices and inclusions come from ./subscription.ts.
const standardMonthly = subscriptionTiers[0].pricePerMonth;
const tierImages: Record<string, string> = {
  "managed-basic": "/images/yuwell-gps-aed.webp",
  "managed-pro": "/images/primedic-y8-open.png",
  "managed-elite": dashboardImage,
};
const rtoY8 = RENT_TO_OWN_TERMS["pkg-start-y8"];

// Where each home FAQ's optional inline link points (labels live in the dictionary).
const homeFaqLinks = ["/aed/packages", null, "/docs", null] as const;

export default async function Home() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const { home: h, common } = dict;
  const L = (path: string) => localizePath(path, lang);
  const $ = (n: number) => money(n, lang);
  // Rendered as the visible FAQ section AND as FAQPage JSON-LD, so the markup
  // always mirrors what's on the page (the weekly AI SEO check asserts it).
  const homeFaqs = dict.faq.home.items.map((f, i) => ({
    question: f.question,
    answer: tpl(f.answer, { price: $(standardMonthly) }),
    link: f.link && homeFaqLinks[i] ? { href: homeFaqLinks[i], label: f.link } : undefined,
    video: HOME_FAQ_VIDEOS[i] ?? null,
  }));
  const vt = VIDEO_COPY[lang];
  return <MarketPage>
    <ProductStructuredData include="homepage" lang={lang} />
    <FaqStructuredData lang={lang} items={homeFaqs.map((f) => ({ question: f.question, answer: f.link ? `${f.answer} ${f.link.label}` : f.answer }))} />
    <MarketHero eyebrow={h.hero.eyebrow} title={h.hero.title} description={h.hero.description} image="/images/jiaaed-hero-2026.png">
      <MarketButton href="/aed/rental#choose" lineCta="hero_rental">{h.hero.ctaRental}</MarketButton>
      <MarketButton href="/quote" lineCta="hero_quote" secondary>{h.hero.ctaQuote}</MarketButton>
      <MarketButton href={LINE_OA} lineCta="hero_line" secondary>{tpl(h.hero.ctaLine, { id: LINE_DISPLAY_ID })}</MarketButton>
      <p className="market-hero-price">{h.hero.rentFrom} <strong>{$(standardMonthly)}</strong>{h.hero.perMonth} · {h.hero.buyFrom} {$(Math.min(...primedicModels.map((m) => m.price)))} {h.hero.exVat}</p>
    </MarketHero>
    <PromoY0Banner placement="home" />
    <div className="market-trust"><div className="market-container market-trust-inner">
      <span><b>✓</b> {PRIMEDIC_REGULATORY.published ? tpl(h.trust.fda, { fda: PRIMEDIC_REGULATORY.fda ?? "" }) : PRIMEDIC_REGULATORY.pendingNote}</span>
      <span><b>✓</b> {h.trust.backup}</span><span><b>✓</b> {h.trust.consumables}</span><span><b>✓</b> {h.trust.taxInvoice}</span>
    </div></div>
    <HomeEvidence lang={lang} stats={common.trust.stats} />
    <section className="market-section market-section-cream" id="rental"><div className="market-container">
      <PriceViewTracker targetId="rental" />
      <div className="market-section-head"><div><p className="market-eyebrow">{h.rental.eyebrow}</p><h2>{h.rental.title1}<br /><em>{h.rental.title2}</em></h2></div><p>{h.rental.intro}</p></div>
      <div className="market-grid-3">{subscriptionTiers.map((t, i) => {
        const tt = tierText(common.catalog, t, $(RENTAL_PRICES.annual));
        return <article className={`market-card ${tt.badge ? "market-card-featured" : ""}`} key={t.id}>
        <div className="market-card-photo"><Image src={tierImages[t.id]} alt={tpl(h.rental.tierAlt, { name: t.name })} width={500} height={400} sizes="(max-width: 700px) 100vw, 33vw" />{tt.badge && <span className="market-card-tag">{tt.badge}</span>}</div>
        <div className="market-card-body"><span className="market-card-kicker">0{i + 1} / {t.name}</span><h3>{t.name}</h3><p>{tpl(h.rental.bestFor, { text: tt.bestFor })}</p><div className="market-price"><small>{i === 0 ? h.rental.average : h.rental.monthly}</small><strong>{$(t.pricePerMonth)}</strong><span>{h.rental.perMonthExVat}</span></div>{tt.specialNote && <p className="market-note">{tt.specialNote}</p>}<ul>{tierBullets(common.catalog, t.id).map((f) => <li key={f}>{f}</li>)}</ul><Link href={L("/aed/rental#yearly")} className="market-card-link" data-cta={`home_tier_${t.id}`}>{h.rental.detail} <span aria-hidden="true">↗</span></Link></div>
      </article>;
      })}</div>
      <div className="market-mini-nav"><Link href={L("/aed/rental#short")} data-cta="home_shortcut_short">{tpl(h.rental.shortcutShort, { day: $(RENTAL_PRICES.eventFirstDay), week: $(RENTAL_PRICES.eventWeekly), month: $(RENTAL_PRICES.oneMonth) })}</Link><Link href={L("/aed/rental#yearly")} data-cta="home_shortcut_yearly">{tpl(h.rental.shortcutYearly, { pct: Math.round(THREE_YEAR_DISCOUNT * 100) })}</Link><Link href={L("/aed/rental#own")} data-cta="home_shortcut_own">{tpl(h.rental.shortcutOwn, { monthly: $(rtoY8.monthly) })}</Link></div>
    </div></section>
    <section className="market-section" id="models"><div className="market-container">
      <div className="market-section-head"><div><p className="market-eyebrow">{h.models.eyebrow}</p><h2>{h.models.title1}<br /><em>{h.models.title2}</em></h2></div><p>{h.models.intro}</p></div>
      <div className="market-grid-3">{buyCards.map((m, i) => <article className={`market-card ${m.id === "primedic-y2" ? "market-card-featured" : ""}`} key={m.id}>
        <div className="market-card-photo"><Image src={m.image} alt={tpl(h.models.cardAlt, { name: m.name })} width={500} height={400} sizes="(max-width: 700px) 100vw, 33vw" />{m.id === "primedic-y2" && <span className="market-card-tag">{h.models.recommendedTag}</span>}</div>
        <div className="market-card-body"><span className="market-card-kicker">0{i + 1} / {h.models.kickers[m.id]}</span><h3>{m.name}</h3><p>{h.models.fits[m.id]}</p><div className="market-price">{m.wasPrice != null ? <small className="market-was">{h.models.wasPrice} <del>{$(m.wasPrice)}</del></small> : <small>{h.models.from}</small>}<strong>{m.price === null ? common.catalog.priceOnRequest : $(m.price)}</strong>{m.price !== null && <span>{h.models.exVat}</span>}</div><ul>{h.models.features[m.id].map((f) => <li key={f}>{f}</li>)}</ul><Link href={L(m.id === "primedic-y2" ? "/aed/yuwell-y2" : m.id === "yuwell-gps" ? "/aed/gps-rental" : "/aed/primedic")} className="market-card-link" data-cta={`home_model_${m.id}`}>{h.models.detail} <span aria-hidden="true">↗</span></Link></div>
      </article>)}</div>
      <p className="market-note">{common.catalog.y8Note} · <Link href={L("/aed/compare")} className="market-text-link">{h.models.compareAll}</Link></p>
      <p className="market-note">{h.models.priceNote} <Link href={L("/aed")} className="market-text-link">{h.models.specsLink}</Link></p>
    </div></section>
    <CostComparison lang={lang} />
    <HomeSectors lang={lang} />
    <div className="market-help"><div className="market-container market-help-inner"><strong>{h.help.title}</strong><p>{h.help.text}</p><a href={LINE_OA} target="_blank" rel="noopener noreferrer" data-line-cta="home_model_help">{h.help.cta}</a></div></div>
    <section className="market-section"><div className="market-container market-split"><div className="market-split-photo"><Image src="/images/training-bls-1.jpg" alt={h.more.photoAlt} fill sizes="(max-width: 700px) 100vw, 45vw" /></div><div><p className="market-eyebrow">{h.more.eyebrow}</p><h2>{h.more.title1}<br /><em>{h.more.title2}</em></h2><p>{h.more.body}</p><div className="market-step-list">{h.more.steps.map((s) => <div className="market-step" key={s.n}><b>{s.n}</b><strong>{s.title}</strong><span>{s.text}</span></div>)}</div><figure className="m-0 mt-6 w-full max-w-[260px]"><div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-black"><iframe src="https://www.youtube-nocookie.com/embed/ecBmx7YUlaM?rel=0" title={h.more.videoTitle} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="absolute inset-0 h-full w-full border-0" /></div><figcaption className="mt-3 text-sm font-semibold text-slate-800">{h.more.videoTitle}</figcaption></figure><Link className="market-text-link" href={L("/aed/rental#why")}>{h.more.link}</Link></div></div></section>
    <section className="market-section market-section-cream"><div className="market-container market-section-head"><div><p className="market-eyebrow">{h.start.eyebrow}</p><h2>{h.start.title1}<br /><em>{h.start.title2}</em></h2></div><div><p className="market-muted">{h.start.body}</p><div className="market-mini-nav"><Link href={L("/quote")}>{h.start.form}</Link><a href={PHONE_HREF} data-cta="home_phone">{tpl(h.start.call, { phone: PHONE_DISPLAY })}</a><Link href={L("/aed/packages")}>{h.start.compare}</Link></div></div></div></section>
    <section className="market-section market-section-cream" id="videos"><div className="market-container"><div className="market-section-head"><div><p className="market-eyebrow">{vt.homeEyebrow}</p><h2>{vt.homeTitle}</h2></div><p>{vt.homeText}</p></div><ShortVideoRow videos={HOME_VIDEO_ROW} /><div className="mt-6"><Link className="market-text-link" href={L("/videos")}>{vt.homeAll}</Link></div></div></section>
    <section className="market-section"><div className="market-container market-faq"><div><p className="market-eyebrow">{h.faq.eyebrow}</p><h2>{h.faq.title}</h2><p className="market-muted">{h.faq.text}</p></div><div>{homeFaqs.map((f) => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}{f.link && <> <Link href={L(f.link.href)} className="market-text-link">{f.link.label}</Link></>}</p>{f.video && <div className="mb-4"><p className="market-muted mb-2 text-xs font-semibold">{vt.faqWatch}</p><ShortVideo video={f.video} className="w-full max-w-[220px]" /></div>}</details>)}</div></div></section>
    <section className="market-section market-section-cream" id="contact"><div className="market-container market-form-section"><div><p className="market-eyebrow">{h.contact.eyebrow}</p><h2>{h.contact.title1}<br />{h.contact.title2}</h2><p>{h.contact.text}</p></div><div><MiniLeadForm t={dict.quote.mini} variant="home_purchase_redesign" theme="light" title={h.contact.formTitle} subtitle={h.contact.formSubtitle} /></div></div></section>
    <MarketLead />
  </MarketPage>;
}
