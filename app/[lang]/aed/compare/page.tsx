import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { ModelLadder } from "@/app/components/ModelLadder";
import { PriceViewTracker } from "@/app/components/PriceViewTracker";
import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { modelChooser, primedicModels, yuwellGpsAed } from "@/lib/aed/primedic";
import { PRIMEDIC_REGULATORY } from "@/lib/aed/regulatory";
import { LINE_OA } from "@/lib/aed/line";
import { alternatesFor } from "@/lib/i18n/alternates";
import { isPublished, localizePath, type Locale } from "@/lib/i18n/config";
import { money, tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

// One-page "which AED should I buy" sheet (owner, 15 พ.ย. 2026): the Y0 → Y8 →
// Y2 ladder with photos, a plain-language table and who-should-buy-what, in one
// place the sales team can send as a link. Prices come from primedic.ts.
// Warranty is left off on purpose until Yuwell confirms Y0/Y8 terms.

export const revalidate = 3600;

const price = (id: string, lang: Locale) => money(primedicModels.find((m) => m.id === id)!.price, lang);

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { products } = await getDictionary();
  const m = products.meta.compare;
  return {
    title: m.title,
    description: tpl(m.description, { y2: price("primedic-y2", lang), y0: price("primedic-y0", lang), y8Status: products.shared.y8Status }),
    alternates: alternatesFor("/aed/compare", lang),
    robots: !isPublished(lang) ? { index: false, follow: true } : { index: PRIMEDIC_REGULATORY.published, follow: true },
  };
}

type Cell = string | boolean;

function show(v: Cell) {
  if (v === true) return <span style={{ color: "#16a34a", fontWeight: 800 }}>✓</span>;
  if (v === false) return <span style={{ color: "#9ca3af" }}>—</span>;
  return v;
}

export default async function ComparePage() {
  const lang = await getLocale();
  const { products: p, common } = await getDictionary();
  const t = p.compare;
  const L = (path: string) => localizePath(path, lang);
  const gpsPrice = yuwellGpsAed.price === null ? common.catalog.priceOnRequest : money(yuwellGpsAed.price, lang);
  const r = t.table.rows;
  const rows: { label: string; y0: Cell; y8: Cell; y2: Cell; gps: Cell }[] = [
    { label: r.body.label, y0: r.body.y0, y8: r.body.y8, y2: r.body.y2, gps: r.body.gps },
    { label: r.shock, y0: true, y8: true, y2: true, gps: true },
    { label: r.child, y0: true, y8: true, y2: true, gps: true },
    { label: r.pads.label, y0: r.pads.y0, y8: r.pads.y8, y2: r.pads.y2, gps: r.pads.gps },
    { label: r.feedback.label, y0: p.shared.optional, y8: r.feedback.y8, y2: r.feedback.y2, gps: r.feedback.gps },
    { label: r.live, y0: false, y8: false, y2: true, gps: false },
    { label: r.ekg, y0: false, y8: false, y2: true, gps: false },
    { label: r.gps, y0: false, y8: false, y2: false, gps: true },
    { label: r.tor.label, y0: r.tor.ask, y8: "—", y2: true, gps: r.tor.ask },
    { label: r.price, y0: price("primedic-y0", lang), y8: p.shared.y8Status, y2: price("primedic-y2", lang), gps: gpsPrice },
  ];
  const y8Note = common.catalog.y8Note;
  return (
    <MarketPage>
      <BreadcrumbStructuredData
        items={[
          { name: p.shared.home, path: L("/") },
          { name: t.breadcrumb.buy, path: L("/aed") },
          { name: t.breadcrumb.compare, path: L("/aed/compare") },
        ]}
      />
      <MarketHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        description={t.hero.description}
      >
        <MarketButton href="/quote" lineCta="compare_hero_quote">{t.hero.ctaQuote}</MarketButton>
        <MarketButton href={LINE_OA} lineCta="compare_hero_line" secondary>{t.hero.ctaLine}</MarketButton>
      </MarketHero>

      <section id="ladder" className="market-section market-section-cream">
        <div className="market-container">
          <PriceViewTracker targetId="ladder" />
          <div className="market-section-head">
            <div>
              <p className="market-eyebrow">{t.ladder.eyebrow}</p>
              <h2>{t.ladder.title}</h2>
            </div>
            <p>{t.ladder.text}</p>
          </div>
          <ModelLadder />
          <p className="market-note">{y8Note}</p>
        </div>
      </section>

      <section className="market-section">
        <div className="market-container">
          <div className="market-section-head">
            <div>
              <p className="market-eyebrow">{t.table.eyebrow}</p>
              <h2>{t.table.title}</h2>
            </div>
          </div>
          <div className="market-table-wrap">
            <table className="market-table">
              <thead>
                <tr>
                  <th>{t.table.head}</th>
                  <th>HeartSave Y0</th>
                  <th style={{ opacity: 0.5 }}>{lang === "zh" ? <>HeartSave Y8（{p.shared.y8Status}）</> : <>HeartSave Y8 ({p.shared.y8Status})</>}</th>
                  <th>{t.table.y2Head}</th>
                  <th>HeartSave Y8 GPS</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}>
                    <th>{r.label}</th>
                    <td>{show(r.y0)}</td>
                    <td style={{ opacity: 0.5 }}>{show(r.y8)}</td>
                    <td>{show(r.y2)}</td>
                    <td>{show(r.gps)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="market-section market-section-cream">
        <div className="market-container">
          <div className="market-section-head">
            <div>
              <p className="market-eyebrow">{t.who.eyebrow}</p>
              <h2>{t.who.title}</h2>
            </div>
          </div>
          <div className="market-grid-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            {modelChooser.map((c) => (
              <article className={`market-card ${c.id === "primedic-y2" ? "market-card-featured" : ""}`} key={c.id}>
                <div className="market-card-body">
                  <h3>{p.chooser[c.id].title}</h3>
                  <ul>
                    {p.chooser[c.id].pick.map((x) => <li key={x}>{x}</li>)}
                    {p.chooser[c.id].skip.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                  <Link
                    href={L(c.id === "rent" ? "/aed/rental" : c.id === "primedic-y2" ? "/aed/yuwell-y2" : c.id === "yuwell-gps" ? "/aed/packages" : "/aed/primedic")}
                    className="market-card-link"
                    data-cta={`compare_choose_${c.id}`}
                  >
                    {c.id === "rent" ? t.who.rentLink : t.who.detailLink} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="market-section">
        <div className="market-container market-split">
          <div className="market-split-photo">
            <Image src="/images/yuwell-y2-screen.png" alt={t.whyY2.imageAlt} fill sizes="(max-width: 700px) 100vw, 45vw" style={{ objectFit: "contain", background: "#fff" }} />
          </div>
          <div>
            <p className="market-eyebrow">{t.whyY2.eyebrow}</p>
            <h2>
              {t.whyY2.title1}
              <br />
              <em>{t.whyY2.title2}</em>
            </h2>
            <p>
              {t.whyY2.text}
            </p>
            <Link className="market-text-link" href={L("/aed/yuwell-y2")}>{t.whyY2.link}</Link>
          </div>
        </div>
      </section>

      <section className="market-section market-section-cream">
        <div className="market-container market-faq">
          <div>
            <p className="market-eyebrow">{t.faq.eyebrow}</p>
            <h2>{t.faq.title}</h2>
          </div>
          <div>
            {t.faq.items.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <MarketLead title={t.lead.title} description={t.lead.description} />
    </MarketPage>
  );
}
