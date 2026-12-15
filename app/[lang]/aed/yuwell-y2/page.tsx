import type { Metadata } from "next";
import Image from "next/image";
import { MiniLeadForm } from "@/app/components/MiniLeadForm";
import { PriceViewTracker } from "@/app/components/PriceViewTracker";
import { jsonLd } from "@/lib/aed/json-ld";
import { MarketPage, MarketButton } from "@/app/components/MarketShell";
import { BuyOnlineButton } from "@/app/components/BuyOnlineButton";
import { WasPriceI18n } from "@/app/components/WasPriceI18n";
import { activePreviousPrice, primedicModels } from "@/lib/aed/primedic";
import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { acquisitionPackages, RENT_TO_OWN_TERMS } from "@/lib/aed/packages";
import { getFaqs } from "@/lib/aed/faqs";
import { PRIMEDIC_REGULATORY } from "@/lib/aed/regulatory";
import { lineOaUrl, LINE_DISPLAY_ID } from "@/lib/aed/line";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/aed/contact";
import { alternatesFor } from "@/lib/i18n/alternates";
import { LOCALE_META, defaultLocale, isPublished, localizePath, type Locale } from "@/lib/i18n/config";
import { money, tpl } from "@/lib/i18n/format";
import { getDictionary, getDictionaryFor, getLocale } from "@/lib/i18n/get-dictionary";
import { certifications, packageText, regLineText, sharedSpecs } from "@/lib/i18n/products";
import { regulatoryDisclaimer } from "@/lib/i18n/regulatory-text";

export const revalidate = 3600;

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://jiaaed.com";

// Single source of truth — price/copy comes from the catalog, never re-typed.
const y2 = primedicModels.find((m) => m.id === "primedic-y2")!;
const y2Installment = acquisitionPackages.find((p) => p.id === "pkg-start-y2")!;
const y2InstallmentTerms = RENT_TO_OWN_TERMS["pkg-start-y2"];
// The ฆพ. licence that names Y2 (the featured flyer below was approved under it).
const Y2_AD_LICENSE = PRIMEDIC_REGULATORY.adLicenses.find((l) => /Y2/.test(l.covers));
const Y2_WARRANTY_YEARS = y2.warrantyYears;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { products } = await getDictionary();
  const m = products.meta.y2;
  const vars = { price: money(y2.price, lang), monthly: money(y2InstallmentTerms.monthly, lang), months: y2InstallmentTerms.months, line: LINE_DISPLAY_ID };
  return {
    title: tpl(m.title, vars),
    description: tpl(m.description, vars),
    alternates: alternatesFor("/aed/yuwell-y2", lang),
    // Indexing follows the PRIMEDIC registration gate; English also stays out of the index until it is published.
    robots: !isPublished(lang) ? { index: false, follow: true } : { index: PRIMEDIC_REGULATORY.published, follow: true },
    // A page-level openGraph replaces the layout's, so it keeps its own image (as the Thai page always did).
    openGraph: {
      title: tpl(m.ogTitle, vars),
      description: tpl(m.ogDescription, vars),
      url: localizePath("/aed/yuwell-y2", lang),
      images: [{ url: "/images/primedic-y2-open.jpg", width: 1254, height: 1254 }],
      type: "website",
      ...(lang !== defaultLocale ? { locale: LOCALE_META[lang].ogLocale, siteName: "JiaAED" } : {}),
    },
    twitter: { card: "summary_large_image" },
  };
}

// เอกสารสเปกจัดซื้อ อปท. (เจ้าของยืนยันครบทุกข้อ ก.ค. 2026) ↔ สเปกจริงของ Y2 — the rows live in the `products`
// dictionary (y2.gov.rows); ห้ามเคลมเกินข้อมูลใน lib/aed/primedic.ts

// ใบปลิวทางการ (ฆพ.2475/2569) แยกออกมาโชว์ใหญ่ต่างหาก — ไม่ครอบด้วย aspect-square
// เหมือนรูปอื่น เพราะเป็นเอกสารที่ต้องอ่านเลขใบอนุญาตได้ชัด
const FEATURED_KHOP_FLYER = {
  src: "/images/primedic-y2-flyer-khop.jpg",
  width: 4749,
  height: 5174,
};

const SPEC_PREVIEW_ROWS = 8;

// Clean photos only: text posters/infographics don't read at tile size.
// primedic-y2-vital-launch.webp is also out — it bakes in the old ฿59,000.
const gallery = ["/images/primedic-y2-open.jpg", "/images/primedic-y2-electrodes.jpg", "/images/yuwell-y2-main.jpg"];

// Y2-only Product JSON-LD — do NOT reuse ProductStructuredData (it emits the
// whole PRIMEDIC lineup, which doesn't appear on this page).
async function Y2StructuredData({ lang }: { lang: Locale }) {
  const { common } = await getDictionaryFor(lang);
  const text = common.catalog.models["primedic-y2"];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: y2.name,
    description: `${text.summary} ${text.keyDiff}`,
    image: `${SITE}${y2.image}`,
    brand: { "@type": "Brand", name: "Yuwell" },
    sku: y2.id,
    category: "Medical Equipment / AED / Defibrillator",
    offers: {
      "@type": "Offer",
      url: `${SITE}${localizePath("/aed/yuwell-y2", lang)}`,
      priceCurrency: "THB",
      price: y2.price,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "JiaAED" },
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
    />
  );
}

export default async function YuwellY2Landing() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const { products: p, packages, common } = dict;
  const t = p.y2;
  const miniFormDict = dict.quote.mini;
  const L = (path: string) => localizePath(path, lang);
  const $ = (n: number) => money(n, lang);
  const y2Price = $(y2.price);
  const y2Text = common.catalog.models["primedic-y2"];
  const lineMessages = p.shared.lineMessages;
  const LINE_Y2 = lineOaUrl(tpl(lineMessages.y2Quote, { price: y2Price }));
  const LINE_Y2_GOV = lineOaUrl(lineMessages.y2Gov);
  const LINE_Y2_INSTALLMENT = lineOaUrl(tpl(lineMessages.y2Installment, { months: y2InstallmentTerms.months }));
  const installment = packageText(packages, lang, y2Installment, common.catalog.priceOnRequest);
  const specs = sharedSpecs(p.specs, PRIMEDIC_REGULATORY);
  const certs = certifications(p.certs, PRIMEDIC_REGULATORY);
  const faqs = getFaqs(lang);
  const statement = regulatoryDisclaimer(common.regulatory, lang);
  const fdaPart = PRIMEDIC_REGULATORY.published && PRIMEDIC_REGULATORY.fda ? tpl(t.gov.fdaPart, { fda: PRIMEDIC_REGULATORY.fda }) : "";
  // Evaluated per (ISR) render so the strike disappears after its showUntil date.
  const wasPrice = activePreviousPrice(y2);
  return (
    <MarketPage>
      {PRIMEDIC_REGULATORY.published && <Y2StructuredData lang={lang} />}
      <BreadcrumbStructuredData
        items={[
          { name: p.shared.home, path: L("/") },
          { name: t.breadcrumb, path: L("/aed/yuwell-y2") },
        ]}
      />

      <section className="market-product-hero">
        <div className="market-container market-product-grid">
          <div><p className="market-eyebrow">{t.eyebrow}</p>
            <h1>{t.h1a}<br /><em>{t.h1b}</em></h1>
            <p>{tpl(t.lead, { keyDiff: y2Text.keyDiff })}</p>
            <div className="market-product-price">{wasPrice != null && <span className="market-was">{p.shared.wasPrice} <WasPriceI18n amount={wasPrice} lang={lang} label={p.shared.wasPrice} /></span>}<strong style={lang === "zh" ? { whiteSpace: "nowrap" } : undefined}>{y2Price}</strong><span>{p.shared.exVat}</span></div>
            <p>{tpl(t.installment, { priceLabel: installment.priceLabel, months: y2InstallmentTerms.months, deposit: $(y2InstallmentTerms.deposit) })}</p>
            <BuyOnlineButton productId="primedic-y2" className="market-button market-button-primary market-buy" noteClassName="market-buy-note" lang={lang} />
            <div className="market-actions"><MarketButton href={LINE_Y2} lineCta="y2_hero" product="primedic-y2">{t.ctaAsk}</MarketButton><MarketButton href={PHONE_HREF} secondary>{tpl(t.call, { phone: PHONE_DISPLAY })}</MarketButton></div>
          </div>
          <div className="market-product-photo"><Image src="/images/primedic-y2-open.jpg" alt={t.heroAlt} width={1254} height={1254} priority sizes="(max-width: 700px) 100vw, 50vw" /></div>
        </div>
      </section>
      <div className="market-trust"><div className="market-container market-trust-inner"><span>{tpl(t.trust.fda, { fda: PRIMEDIC_REGULATORY.fda ?? "" })}</span><span>{t.trust.ce}</span><span>{t.trust.invoice}</span><span>{t.trust.gov}</span></div></div>
      <div className="market-content market-content-y2">
      {/* Key features */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-8">
            {t.why.before}<span className="text-red-600">{t.why.name}</span>
          </h2>
          {/* Numbered points instead of emoji icons; two columns even on phones
              so the four reasons fit in roughly one screen. */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {t.keyFeatures.map((f, i) => (
              <div key={f.title} className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6">
                <div className="text-red-600 text-sm font-semibold tabular-nums mb-2">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-bold text-gray-900 text-sm md:text-base leading-snug mb-1">{f.title}</h3>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-8">{t.gallery.title}</h2>

        <div className="grid grid-cols-3 gap-2 md:gap-3">
          {gallery.map((src, i) => (
            <div
              key={src}
              className="relative aspect-square rounded-2xl overflow-hidden border border-gray-200 bg-white"
            >
              <Image
                src={src}
                alt={t.gallery.alts[i]}
                fill
                className="object-contain p-2 md:p-6"
                sizes="33vw"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Government procurement spec checklist */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <p className="text-green-700 text-xs md:text-sm font-semibold tracking-wide mb-3">
              {t.gov.eyebrow}
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance">
              {t.gov.title1}<span className="text-green-600">{t.gov.title2}</span>
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              {t.gov.intro}
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl divide-y divide-gray-100 overflow-hidden">
            {t.gov.rows.map((row) => (
              <div key={row.spec} className="flex items-start gap-4 p-4 md:p-5">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-green-50 text-green-600 flex items-center justify-center font-bold">
                  ✓
                </span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm md:text-base">{row.spec}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{tpl(t.gov.evidencePrefix, { evidence: tpl(row.evidence, { fdaPart }) })}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-6">
            <a
              href={LINE_Y2_GOV}
              target="_blank"
              rel="noopener noreferrer"
              data-line-cta="y2_gov"
              data-product="primedic-y2"
              className="inline-block bg-[#06C755] text-white font-bold px-8 py-3.5 rounded-full hover:bg-[#05a847]"
            >
              {t.gov.cta}
            </a>
          </div>
        </div>
      </section>

      {/* Detailed spec table */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-8">{t.specsTitle}</h2>
        {/* Headline specs up front; the full sheet stays in the DOM (SEO) but folded. */}
        <div className="border border-gray-200 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-gray-100">
              {specs.slice(0, SPEC_PREVIEW_ROWS).map((s) => (
                <tr key={s.label}>
                  <td className="py-3 px-4 md:px-5 text-gray-500 w-1/2 align-top">{s.label}</td>
                  <td className="py-3 px-4 md:px-5 text-gray-900 font-medium">{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {specs.length > SPEC_PREVIEW_ROWS && (
            <details className="group border-t border-gray-100">
              <summary className="cursor-pointer list-none px-4 md:px-5 py-3 text-sm font-semibold text-red-600 hover:bg-gray-50 flex justify-between items-center">
                <span>{tpl(t.showAllSpecs, { n: specs.length })}</span>
                <span className="text-lg transition-transform group-open:rotate-45">+</span>
              </summary>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100 border-t border-gray-100">
                  {specs.slice(SPEC_PREVIEW_ROWS).map((s) => (
                    <tr key={s.label}>
                      <td className="py-3 px-4 md:px-5 text-gray-500 w-1/2 align-top">{s.label}</td>
                      <td className="py-3 px-4 md:px-5 text-gray-900 font-medium">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          )}
        </div>
      </section>

      {/* Price & installment */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <PriceViewTracker targetId="y2-price" />
          <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-2">{t.pay.title}</h2>
          <p className="text-center text-gray-500 text-sm mb-8">
            {t.pay.subtitle}
          </p>

          <div id="y2-price" className="grid md:grid-cols-2 gap-5">
            {/* Cash */}
            <div className="bg-white border-2 border-gray-900 rounded-2xl p-6 flex flex-col relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs font-bold px-4 py-1 rounded-full">
                {t.pay.cashBadge}
              </div>
              <h3 className="font-bold text-lg mt-2 mb-1">{t.pay.cashTitle}</h3>
              {wasPrice != null && (
                <div className="text-sm text-gray-500">
                  {p.shared.wasPrice} <WasPriceI18n amount={wasPrice} lang={lang} label={p.shared.wasPrice} /> · {t.pay.save} {$(wasPrice - y2.price)}
                </div>
              )}
              <div className="flex items-end gap-2 mb-1">
                <span className="text-4xl font-black text-gray-900">{y2Price}</span>
                <span className="text-sm text-gray-500 mb-1.5">{p.shared.exVat}</span>
              </div>
              <ul className="space-y-1.5 my-4 flex-1 text-sm text-gray-700">
                {t.pay.bullets.map((b) => (
                  <li key={b} className="flex gap-2"><span className="text-green-600">✓</span> {tpl(b, { n: Y2_WARRANTY_YEARS })}</li>
                ))}
              </ul>
              <BuyOnlineButton
                productId="primedic-y2"
                className="block w-full bg-red-600 text-white font-bold text-center py-3 rounded-full hover:bg-red-700 transition-colors mb-1"
                noteClassName="text-center text-xs text-gray-500 mb-3"
                lang={lang}
              />
              <a
                href={LINE_Y2}
                target="_blank"
                rel="noopener noreferrer"
                data-line-cta="y2_price_cash"
                data-product="primedic-y2"
                className="block bg-gray-900 text-white font-bold text-center py-3 rounded-full hover:bg-gray-700 transition-colors"
              >
                {t.ctaAsk}
              </a>
            </div>

            {/* Installment (rent-to-own) */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                {installment.badge}
              </div>
              <h3 className="font-bold text-lg mt-2 mb-1">{installment.nameLocal}</h3>
              <div className="flex items-end gap-2 mb-1">
                <span className="text-4xl font-black text-red-600">{installment.priceLabel}</span>
              </div>
              <p className="text-xs text-gray-500 mb-1">{installment.priceNote}</p>
              <ul className="space-y-1.5 my-4 flex-1 text-sm text-gray-700">
                {installment.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-green-600">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href={LINE_Y2_INSTALLMENT}
                target="_blank"
                rel="noopener noreferrer"
                data-line-cta="y2_price_installment"
                data-product="primedic-y2"
                className="block bg-red-600 text-white font-bold text-center py-3 rounded-full hover:bg-red-500 transition-colors"
              >
                {t.pay.askInstallment}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-8">{t.certs.title}</h2>
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {certs.map((c) => (
            <div key={c.label} className="border border-gray-200 rounded-2xl px-3 py-5 text-center">
              <div className="text-xl md:text-2xl font-extrabold text-gray-900">{c.label}</div>
              <div className="text-[11px] md:text-xs text-gray-500 mt-1">{c.sub}</div>
            </div>
          ))}
        </div>
        {/* regulatoryDisclaimer honours the `published` gate (the raw disclaimer doesn't). */}
        {statement && (
          <p className="text-xs text-gray-400 text-center mt-4">{statement}</p>
        )}

        {/* ใบปลิวทางการ ฆพ.2475/2569 — อยู่คู่กับข้อมูลใบอนุญาต แสดงขนาดใหญ่ให้อ่านเลขใบอนุญาตได้ชัด */}
        {PRIMEDIC_REGULATORY.published && (
          <>
            <div className="max-w-md mx-auto mt-8">
              <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white">
                <Image
                  src={FEATURED_KHOP_FLYER.src}
                  alt={t.certs.flyerAlt}
                  width={FEATURED_KHOP_FLYER.width}
                  height={FEATURED_KHOP_FLYER.height}
                  className="w-full h-auto"
                  sizes="(max-width: 768px) 100vw, 448px"
                />
              </div>
              <p className="text-center text-xs text-gray-500 mt-2">{tpl(t.certs.flyerCaption, { number: Y2_AD_LICENSE?.number ?? "" })}</p>
            </div>
            {Y2_AD_LICENSE?.documentHref && (
              <div className="text-center mt-4">
                <a
                  href={Y2_AD_LICENSE.documentHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-red-600 hover:text-red-700 font-semibold underline"
                >
                  {tpl(t.certs.licenceLink, { number: Y2_AD_LICENSE.number })}
                </a>
              </div>
            )}
          </>
        )}
      </section>

      {/* Lead form */}
      <section className="max-w-2xl mx-auto px-4 pb-12">
        <MiniLeadForm t={miniFormDict}
          variant="y2_mini"
          theme="light"
          title={t.leadForm.title}
          subtitle={p.shared.mini.subtitle24h}
        />
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 pb-12">
        <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-8">{t.faqTitle}</h2>
        <div className="space-y-3">
          {faqs.slice(0, 7).map((f) => (
            <details key={f.question} className="border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-sm text-gray-900 cursor-pointer list-none flex justify-between items-center gap-3">
                {f.question}
                <span className="text-red-600 group-open:rotate-45 transition-transform flex-shrink-0">+</span>
              </summary>
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 py-12 text-center">
          <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance mb-2">
            {t.final.title}
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            {t.final.text}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={LINE_Y2}
              target="_blank"
              rel="noopener noreferrer"
              data-line-cta="y2_footer"
              data-product="primedic-y2"
              className="inline-block bg-[#06C755] text-white font-bold text-lg px-10 py-4 rounded-full hover:bg-[#05a847] shadow-lg shadow-[#06C755]/30"
            >
              {tpl(t.final.line, { id: LINE_DISPLAY_ID })}
            </a>
            <a
              href={PHONE_HREF}
              data-cta="tel_y2_footer"
              className="inline-block border-2 border-gray-300 hover:border-gray-900 text-gray-900 font-bold text-lg px-10 py-4 rounded-full transition-colors"
            >
              📞 {PHONE_DISPLAY}
            </a>
          </div>
          <p className="text-xs text-gray-400 mt-6">
            {regLineText(p.reg, PRIMEDIC_REGULATORY)} · {tpl(p.reg.distributedBy, { advertiser: common.regulatory.advertiser })}
          </p>
        </div>
      </section>

      </div>
    </MarketPage>
  );
}
