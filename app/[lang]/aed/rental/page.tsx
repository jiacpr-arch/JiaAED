import { pick } from "@/lib/i18n/pick";
import type { Metadata } from "next";
import Image from "next/image";
import { dashboardImage } from "@/lib/aed/gps";
import Link from "next/link";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { MiniLeadForm } from "@/app/components/MiniLeadForm";
import { BreadcrumbStructuredData, FaqStructuredData } from "@/app/components/StructuredData";
import {
  RENTAL_CREDIT_NOTE,
  RENTAL_EXPENSE_NOTE,
  RENTAL_PRICES,
  RENT_BOOKING_URL,
  RENTAL_DEPOSITS,
  SHORT_RENTAL_MAX_DAYS,
  THREE_YEAR_DISCOUNT,
  multiUnitPricing,
  rentToOwnBreakdowns,
  rentToOwnTotal,
} from "@/lib/aed/rental";
import { subscriptionMatrix, subscriptionTiers } from "@/lib/aed/subscription";
import { primedicModels } from "@/lib/aed/primedic";
import { SISTER_SITES, rentalAdvantages } from "@/lib/aed/ecosystem";
import { RENT_TO_OWN_CABINET_ADDON, RENT_TO_OWN_ELIGIBILITY, RENT_TO_OWN_OWNERSHIP_NOTE } from "@/lib/aed/packages";
import { LINE_OA, LINE_DISPLAY_ID } from "@/lib/aed/line";
import { PACKAGE_TRAINING_PERK } from "@/lib/aed/promotion";
import {
  PACKAGE_TRAINING_PERK_EN,
  RENTAL_CREDIT_NOTE_EN,
  RENTAL_EXPENSE_NOTE_EN,
  RENT_TO_OWN_ELIGIBILITY_EN,
  RENT_TO_OWN_OWNERSHIP_NOTE_EN,
  SISTER_LABELS_EN,
  rentalAdvantagesEn,
  rtoCashPriceLabelEn,
  subscriptionMatrixEn,
  subscriptionTierEn,
} from "@/lib/aed/rental-en";
import {
  PACKAGE_TRAINING_PERK_ZH,
  RENTAL_CREDIT_NOTE_ZH,
  RENTAL_EXPENSE_NOTE_ZH,
  RENT_TO_OWN_ELIGIBILITY_ZH,
  RENT_TO_OWN_OWNERSHIP_NOTE_ZH,
  SISTER_LABELS_ZH,
  rentalAdvantagesZh,
  rtoCashPriceLabelZh,
  subscriptionMatrixZh,
  subscriptionTierZh,
} from "@/lib/aed/rental-zh";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { money, tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { rental } = await getDictionary();
  return { title: rental.page.meta.title, description: rental.page.meta.description, alternates: alternatesFor("/aed/rental", lang), ...robotsFor(lang) };
}

const threeYearPct = Math.round(THREE_YEAR_DISCOUNT * 100);
const cheapestBuy = Math.min(...primedicModels.map((m) => m.price));

const tierImages: Record<string, string> = {
  "managed-basic": "/images/yuwell-gps-aed.webp",
  "managed-pro": "/images/primedic-y8-open.png",
  "managed-elite": dashboardImage,
};

// Owner, 25 ต.ค. 2026: visitors pick "how long" first, then see at most three
// prices. Rare durations (3 วัน, 14 วัน, 3–11 เดือน) are a line under the cards
// and are closed in chat; the bots still know every plan.
function LineLink({ cta, product, children }: { cta: string; product: string; children: React.ReactNode }) {
  return (
    <a href={LINE_OA} target="_blank" rel="noopener noreferrer" data-line-cta={cta} data-product={product} className="market-card-link">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default async function RentalPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const d = dict.rental.page;
  const miniFormDict = dict.quote.mini;
  const L = (path: string) => localizePath(path, lang);
  const thb = (n: number) => money(n, lang);

  const creditNote = pick({ th: RENTAL_CREDIT_NOTE, en: RENTAL_CREDIT_NOTE_EN, zh: RENTAL_CREDIT_NOTE_ZH }, lang);
  const expenseNote = pick({ th: RENTAL_EXPENSE_NOTE, en: RENTAL_EXPENSE_NOTE_EN, zh: RENTAL_EXPENSE_NOTE_ZH }, lang);
  const eligibility = pick({ th: RENT_TO_OWN_ELIGIBILITY, en: RENT_TO_OWN_ELIGIBILITY_EN, zh: RENT_TO_OWN_ELIGIBILITY_ZH }, lang);
  const ownershipNote = pick({ th: RENT_TO_OWN_OWNERSHIP_NOTE, en: RENT_TO_OWN_OWNERSHIP_NOTE_EN, zh: RENT_TO_OWN_OWNERSHIP_NOTE_ZH }, lang);
  const trainingPerk = pick({ th: PACKAGE_TRAINING_PERK, en: PACKAGE_TRAINING_PERK_EN, zh: PACKAGE_TRAINING_PERK_ZH }, lang);

  const deposits = {
    flex: tpl(dict.rental.deposits.flex, { flex: thb(RENTAL_DEPOSITS.flex), corporate: thb(RENTAL_DEPOSITS.flexCorporate) }),
    annual: tpl(dict.rental.deposits.annual, { annual: thb(RENTAL_DEPOSITS.annual) }),
  };
  const vars = {
    nextDay: thb(RENTAL_PRICES.eventNextDay),
    maxDays: SHORT_RENTAL_MAX_DAYS,
    cardHold: thb(RENTAL_DEPOSITS.eventCardHold),
    cash: thb(RENTAL_DEPOSITS.eventCash),
    weekend: thb(RENTAL_PRICES.eventWeekend),
    fortnight: thb(RENTAL_PRICES.eventFortnight),
    flexMin: RENTAL_PRICES.flexMinMonths,
    flexMonthly: thb(RENTAL_PRICES.flexMonthly),
  };

  const shortItems = [
    { id: "rent-day", ...d.short.day, deposit: tpl(d.short.day.deposit, vars), lines: d.short.day.lines.map((l) => tpl(l, vars)), price: RENTAL_PRICES.eventFirstDay },
    { id: "rent-week", ...d.short.week, deposit: tpl(d.short.week.deposit, vars), lines: d.short.week.lines.map((l) => tpl(l, vars)), price: RENTAL_PRICES.eventWeekly },
    { id: "rent-month", ...d.short.month, deposit: deposits.flex, lines: d.short.month.lines.map((l) => tpl(l, vars)), price: RENTAL_PRICES.oneMonth },
  ];

  const tierCopy = pick<Record<string, Partial<(typeof subscriptionTiers)[number]>>>({ th: {}, en: subscriptionTierEn, zh: subscriptionTierZh }, lang);
  const tiers = subscriptionTiers.map((t) => ({ ...t, ...tierCopy[t.id] }));
  const matrix = pick({ th: subscriptionMatrix, en: subscriptionMatrixEn, zh: subscriptionMatrixZh }, lang);
  const featureSep = lang === "zh" ? "：" : ": ";
  const tierBullets = (id: (typeof subscriptionTiers)[number]["id"]) =>
    matrix
      .filter((row) => row.values[id] !== false)
      .map((row) => (row.values[id] === true ? row.feature : `${row.feature.replace(/(?: \((ครั้ง|visits|sessions)\/(ปี|year)\)|（次\/年）)$/, "")}${featureSep}${row.values[id]}`));

  const advantages = pick({ th: rentalAdvantages, en: rentalAdvantagesEn, zh: rentalAdvantagesZh }, lang).map((r) => ({ item: r.item, jiaaed: r.jiaaed }));
  const sister = (k: keyof typeof SISTER_LABELS_EN) => pick({ th: SISTER_SITES[k].label as string, en: SISTER_LABELS_EN[k] as string, zh: SISTER_LABELS_ZH[k] }, lang);
  const cashLabel = (p: (typeof rentToOwnBreakdowns)[number]) =>
    pick({ th: p.cashPriceLabel, en: rtoCashPriceLabelEn(p.packageId, p.cashPrice), zh: rtoCashPriceLabelZh(p.packageId, p.cashPrice) }, lang);

  const rentalFaqs = [
    { question: d.faqs.minDays.question, answer: tpl(d.faqs.minDays.answer, { ...vars, firstDay: thb(RENTAL_PRICES.eventFirstDay), pct: threeYearPct }) },
    { question: d.faqs.credit.question, answer: creditNote },
    { question: d.faqs.deposit.question, answer: tpl(d.faqs.deposit.answer, { ...vars, month: deposits.flex, annual: deposits.annual }) },
    { question: d.faqs.expense.question, answer: expenseNote },
    { question: d.faqs.rentVsBuy.question, answer: tpl(d.faqs.rentVsBuy.answer, { months: rentToOwnBreakdowns[0].months }) },
  ];

  return <MarketPage>
    <FaqStructuredData items={rentalFaqs} lang={lang} />
    <BreadcrumbStructuredData items={[{ name: d.breadcrumb.home, path: L("/") }, { name: d.breadcrumb.aed, path: L("/aed") }, { name: d.breadcrumb.rental, path: L("/aed/rental") }]} />
    <MarketHero eyebrow={d.hero.eyebrow} title={d.hero.title} description={d.hero.description} image="/images/jiaaed-hero-2026.png">
      <MarketButton href="#choose" lineCta="rental_hero_choose">{d.hero.choose}</MarketButton>
      <MarketButton href={LINE_OA} lineCta="rental_hero_line" secondary>{tpl(d.hero.line, { id: LINE_DISPLAY_ID })}</MarketButton>
      <MarketButton href="/aed/gps-rental" lineCta="rental_hero_gps" secondary>{d.hero.gps}</MarketButton>
    </MarketHero>

    <nav id="choose" className="market-tabs" aria-label={d.tabs.aria}><div className="market-container market-tabs-inner">
      <a href="#short" data-cta="rental_tab_short"><small>{d.tabs.short.small}</small><b>{d.tabs.short.title}</b><span>{tpl(d.tabs.short.from, { price: thb(RENTAL_PRICES.eventFirstDay) })}</span></a>
      <a href="#yearly" data-cta="rental_tab_yearly"><small>{d.tabs.yearly.small}</small><b>{d.tabs.yearly.title}</b><span>{tpl(d.tabs.yearly.from, { price: thb(subscriptionTiers[0].pricePerMonth) })}</span></a>
      <a href="#own" data-cta="rental_tab_own"><small>{d.tabs.own.small}</small><b>{d.tabs.own.title}</b><span>{tpl(d.tabs.own.from, { price: thb(rentToOwnBreakdowns[0].monthly) })}</span></a>
    </div></nav>

    <section id="short" className="market-section market-section-cream"><div className="market-container">
      <div className="market-section-head"><div><p className="market-eyebrow">{d.short.eyebrow}</p><h2>{d.short.title1}<br /><em>{d.short.title2}</em></h2></div><p>{tpl(d.short.lead, { creditNote })}</p></div>
      <div className="market-grid-3">{shortItems.map((it) => <article className="market-card" key={it.id}>
        <div className="market-card-body"><span className="market-card-kicker">{it.kicker}</span><h3>{it.title}</h3><div className="market-price"><strong>{thb(it.price)}</strong><span>{it.unit}</span></div><ul>{it.lines.map((l) => <li key={l}>{l}</li>)}</ul><p>{tpl(d.short.depositLabel, { deposit: it.deposit })}</p><div style={{ marginTop: "auto" }}><LineLink cta={`rent_short_${it.id}`} product={it.id}>{it.cta}</LineLink></div></div>
      </article>)}</div>
      <p className="market-note">{d.short.catalogPre}<a href={RENT_BOOKING_URL} target="_blank" rel="noopener noreferrer" data-cta="rent_catalog_aed" className="market-text-link">{d.short.catalogLink} <span aria-hidden="true">↗</span></a>{d.short.catalogPost}</p>
      <p className="market-note">{tpl(d.short.otherPre, vars)}<a href={LINE_OA} target="_blank" rel="noopener noreferrer" data-line-cta="rent_short_other" className="market-text-link">{d.short.otherLink}</a>{d.short.otherPost}</p>
    </div></section>

    <section id="yearly" className="market-section"><div className="market-container">
      <div className="market-section-head"><div><p className="market-eyebrow">{d.yearly.eyebrow}</p><h2>{d.yearly.title1}<br /><em>{d.yearly.title2}</em></h2></div><p>{d.yearly.lead}</p></div>
      <div className="market-grid-3">{tiers.map((t, i) => <article className={`market-card ${t.badge ? "market-card-featured" : ""}`} key={t.id}>
        <div className="market-card-photo"><Image src={tierImages[t.id]} alt={tpl(d.yearly.imageAlt, { tier: t.name })} width={500} height={400} sizes="(max-width: 700px) 100vw, 33vw" />{t.badge && <span className="market-card-tag">{t.badge}</span>}</div>
        <div className="market-card-body"><span className="market-card-kicker">{tpl(d.yearly.bestFor, { bestFor: t.bestFor })}</span><h3>{t.name}</h3><div className="market-price"><small>{i === 0 ? d.yearly.average : d.yearly.perMonthLabel}</small><strong>{thb(t.pricePerMonth)}</strong><span>{d.yearly.perMonth}</span></div><p className="market-note">{t.specialNote ? `${t.specialNote} · ` : ""}{tpl(d.yearly.threeYear, { price: thb(t.threeYearPerMonth) })}</p><ul>{tierBullets(t.id).map((f) => <li key={f}>{f}</li>)}</ul><LineLink cta={`rent_yearly_${t.id}`} product={t.id}>{d.yearly.cta}</LineLink></div>
      </article>)}</div>
      <div className="market-feature-grid market-rental-extras">
        <div className="market-feature"><b>{d.yearly.multiTitle}</b><p>{tpl(d.yearly.multiPrefix, { tiers: multiUnitPricing.map((m, i) => tpl(d.yearly.multiLine, { units: d.yearly.multiUnits[i], price: thb(m.pricePerUnit) })).join(" · ") })}</p></div>
        <div className="market-feature"><b>{tpl(d.yearly.threeYearTitle, { pct: threeYearPct })}</b><p>{d.yearly.threeYearText}</p></div>
        <div className="market-feature"><b>{d.yearly.expenseTitle}</b><p>{expenseNote}</p></div>
      </div>
      <p className="market-note">{tpl(d.yearly.note, { deposit: deposits.annual })}<Link href={L("/aed/subscription")} className="market-text-link">{d.yearly.noteLink}</Link></p>
    </div></section>

    {/* Which machine you get when renting (owner, 15 พ.ย. 2026): rentals ship the
        Y8 GPS — same unit as Y0/Y8, with feedback pads and remote tracking. */}
    <section id="machine" className="market-section"><div className="market-container">
      <div className="market-section-head"><div><p className="market-eyebrow">{d.machine.eyebrow}</p><h2>{d.machine.title}</h2></div><p>{d.machine.leadPre}<b>{d.machine.leadBold}</b>{d.machine.leadPost}</p></div>
      <p className="market-note" style={{ textAlign: "center" }}><Link href={L("/aed/compare")} className="market-text-link">{d.machine.compare}</Link></p>
    </div></section>
    <section id="why" className="market-section market-section-cream"><div className="market-container">
      <div className="market-section-head"><div><p className="market-eyebrow">{d.why.eyebrow}</p><h2>{d.why.title1}<br /><em>{d.why.title2}</em></h2></div><p>{d.why.lead}</p></div>
      <div className="market-table-wrap"><table className="market-table"><thead><tr><th scope="col">{d.why.colItem}</th><th scope="col">{d.why.colJia}</th></tr></thead><tbody>{advantages.map((r) => <tr key={r.item}><th scope="row">{r.item}</th><td>{r.jiaaed}</td></tr>)}</tbody></table></div>
      <div className="market-feature-grid market-rental-extras">
        <a className="market-feature" href={SISTER_SITES.onlineCpr.url} target="_blank" rel="noopener noreferrer" data-cta="rental_eco_cpr"><b>{sister("onlineCpr")} ↗</b><p>{d.why.cprText}</p></a>
        <a className="market-feature" href={SISTER_SITES.onlineFirstAid.url} target="_blank" rel="noopener noreferrer" data-cta="rental_eco_firstaid"><b>{sister("onlineFirstAid")} ↗</b><p>{d.why.firstAidText}</p></a>
        <a className="market-feature" href={SISTER_SITES.accessories.url} target="_blank" rel="noopener noreferrer" data-cta="rental_eco_accessories"><b>{sister("accessories")} ↗</b><p>{d.why.accessoriesText}</p></a>
      </div>
    </div></section>

    <section id="own" className="market-section"><div className="market-container">
      <div className="market-section-head"><div><p className="market-eyebrow">{d.own.eyebrow}</p><h2>{d.own.title1}<br /><em>{d.own.title2}</em></h2></div><p>{d.own.lead}</p></div>
      <div className="market-grid-3">
        {rentToOwnBreakdowns.map((p) => <article className="market-card" key={p.packageId}><div className="market-card-body"><span className="market-card-kicker">{d.own.kicker}</span><h3>{p.model}</h3><div className="market-price"><small>{d.own.perMonthLabel}</small><strong>{thb(p.monthly)}</strong><span>{tpl(d.own.times, { months: p.months })}</span></div><ul><li>{tpl(d.own.down, { deposit: thb(p.deposit) })}</li><li>{tpl(d.own.total, { total: thb(rentToOwnTotal(p)), cashLabel: cashLabel(p) })}</li><li>{tpl(d.own.cabinet, { price: thb(RENT_TO_OWN_CABINET_ADDON) })}</li><li>{tpl(d.own.training, { perk: trainingPerk })}</li><li>{d.own.owner}</li></ul><LineLink cta={`rent_own_${p.packageId}`} product={p.packageId}>{d.own.cta}</LineLink></div></article>)}
        <article className="market-card"><div className="market-card-body"><span className="market-card-kicker">{d.own.buyKicker}</span><h3>{d.own.buyTitle}</h3><div className="market-price"><small>{d.own.buyFrom}</small><strong>{thb(cheapestBuy)}</strong><span>{d.own.buyUnit}</span></div><ul>{d.own.buyLines.map((l) => <li key={l}>{l}</li>)}</ul><Link href={L("/aed")} className="market-card-link" data-cta="rent_own_buy">{d.own.buyCta} <span aria-hidden="true">↗</span></Link></div></article>
      </div>
      <p className="market-note">{eligibility} · {ownershipNote}{d.own.notePost}<Link href={L("/aed/rental/contract")} className="market-text-link" data-cta="rent_own_contract">{d.own.noteLink}</Link></p>
    </div></section>

    <section className="market-section market-section-cream"><div className="market-container market-faq"><div><p className="market-eyebrow">{d.faq.eyebrow}</p><h2>{d.faq.title}</h2><p className="market-note"><Link href={L("/aed/rental/terms")} className="market-text-link" data-cta="rental_terms">{d.faq.terms}</Link></p></div><div>{rentalFaqs.map((f) => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div></div></section>
    <section className="market-section"><div className="market-container market-form-section"><div><p className="market-eyebrow">{d.form.eyebrow}</p><h2>{d.form.title1}<br />{d.form.title2}</h2><p>{d.form.lead}</p><div className="market-mini-nav"><Link href={L("/quote")}>{d.form.full}</Link><Link href={L("/aed")}>{d.form.compare}</Link></div></div><MiniLeadForm t={miniFormDict} variant="rental_redesign" theme="light" title={d.form.miniTitle} /></div></section>
    <MarketLead title={d.lead.title} description={d.lead.description} />
  </MarketPage>;
}
