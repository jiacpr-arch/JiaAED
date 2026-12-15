import { MarketPage, MarketHero, MarketButton } from "@/app/components/MarketShell";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/app/components/SectionHeading";
import { SpecComparisonTable } from "@/app/components/SpecComparisonTable";
import { PrimedicLineup } from "@/app/components/PrimedicLineup";
import { ModelLadder } from "@/app/components/ModelLadder";
import { PromoBanner } from "@/app/components/PromoBanner";
import { MiniLeadForm } from "@/app/components/MiniLeadForm";
import { PriceViewTracker } from "@/app/components/PriceViewTracker";
import { PRIMEDIC_REGULATORY } from "@/lib/aed/regulatory";
import { primedicModels } from "@/lib/aed/primedic";
import { SURVIVOR_REWARD_ENABLED, survivorReward } from "@/lib/aed/promotion";

export const revalidate = 3600;

import { LINE_OA } from "@/lib/aed/line";
import { alternatesFor } from "@/lib/i18n/alternates";
import { isPublished, localizePath, type Locale } from "@/lib/i18n/config";
import { money, tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";
import { certifications, regLineText } from "@/lib/i18n/products";
import { regulatoryDisclaimer } from "@/lib/i18n/regulatory-text";
import {
  BreadcrumbStructuredData,
  ProductStructuredData,
} from "@/app/components/StructuredData";

// Indexing follows the PRIMEDIC registration gate (PRIMEDIC_REGULATORY.published).
// Live under อย. 65-2-2-2-0013415 + ฆพ.2475/2569 (Y0/Y2) / ฆพ.287/2567 (Y8) —
// numbers live in lib/aed/regulatory.ts.
const modelPrice = (lang: Locale) =>
  Object.fromEntries(primedicModels.map((m) => [m.id, money(m.price, lang)])) as Record<(typeof primedicModels)[number]["id"], string>;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { products } = await getDictionary();
  const m = products.meta.primedic;
  const price = modelPrice(lang);
  return {
    title: m.title,
    description: tpl(m.description, { y2: price["primedic-y2"], y0: price["primedic-y0"] }),
    alternates: alternatesFor("/aed/primedic", lang),
    robots: !isPublished(lang) ? { index: false, follow: true } : { index: PRIMEDIC_REGULATORY.published, follow: true },
  };
}

export default async function PrimedicPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const { products: p, common } = dict;
  const t = p.primedic;
  const miniFormDict = dict.quote.mini;
  const L = (path: string) => localizePath(path, lang);
  const modelPrices = modelPrice(lang);
  const certs = certifications(p.certs, PRIMEDIC_REGULATORY);
  const y8Note = common.catalog.y8Note;
  return (
    <MarketPage>
      <MarketHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={t.hero.description}><MarketButton href="/quote" lineCta="inner_hero_quote">{p.shared.askQuote}</MarketButton><MarketButton href="/aed" secondary>{p.shared.compareModels}</MarketButton></MarketHero>
      <div className="market-content">
      <ProductStructuredData include="primedic" lang={lang} />
      <BreadcrumbStructuredData
        items={[
          { name: p.shared.home, path: L("/") },
          { name: t.breadcrumb, path: L("/aed/primedic") },
        ]}
      />

      <section className="max-w-6xl mx-auto px-4 py-10">

        <div className="grid md:grid-cols-2 gap-8 items-center mt-8">
          <div className="relative w-full h-72 rounded-2xl overflow-hidden border border-gray-800 bg-white">
            <Image
              src="/images/primedic-y-open-pads.webp"
              alt={t.heroImageAlt}
              fill
              className="object-contain p-6"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="space-y-4">
            <p className="text-gray-400 text-sm">
              {t.semiBefore}<span className="text-yellow-400 font-semibold">{t.semi}</span>{t.semiAfter}
            </p>
            {/* Same facts as the old paragraph, one scannable row per model */}
            <ul className="space-y-2">
              {(
                [
                  // Y2 ขึ้นก่อน = รุ่นแนะนำ (เจ้าของ 13 พ.ย. 2026). Y8 บอกตรง ๆ ว่าคือ Y0 + แผ่น feedback.
                  { model: "Yuwell HeartSave Y2", price: modelPrices["primedic-y2"], diff: t.rowY2, href: "/aed/yuwell-y2" },
                  { model: "Y0", price: modelPrices["primedic-y0"], diff: t.rowY0 },
                ] as { model: string; price: string; diff: string; href?: string }[]
              ).map((m) => (
                <li key={m.model} className="flex items-start gap-3 rounded-xl border border-gray-800 bg-gray-900 px-4 py-3">
                  <span className="flex-shrink-0 font-black text-yellow-400 w-20">{m.model}</span>
                  <span className={`flex-shrink-0 font-bold text-white ${lang === "zh" ? "w-28 whitespace-nowrap" : "w-20"}`}>{m.price}</span>
                  <span className="text-sm text-gray-300">
                    {m.diff}
                    {m.href && (
                      <>
                        {" "}
                        <Link href={L(m.href)} className="text-yellow-400 hover:text-yellow-300 font-semibold whitespace-nowrap">
                          {t.rowDetail}
                        </Link>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href={LINE_OA}
              target="_blank"
              rel="noopener noreferrer"
              data-line-cta="primedic_hero"
              data-product="primedic-y2"
              className="inline-block bg-[#06C755] text-white font-bold text-lg px-8 py-4 rounded-full hover:bg-[#05a847] shadow-2xl shadow-[#06C755]/40"
            >
              {t.ask}
            </a>
          </div>
        </div>

        {/* ทำไมต้อง Y2 — ขายด้วยคุณภาพการปั๊ม ไม่ใช่สเปก (เจ้าของ 13 พ.ย. 2026) */}
        <div className="mt-8 rounded-2xl border border-yellow-400/40 bg-yellow-400/5 p-5">
          <h2 className="text-lg font-extrabold text-white">{t.whyTitle}</h2>
          <ul className="mt-3 space-y-2 text-sm text-gray-200">
            {t.whyPoints.map((x) => <li key={x}>• {x}</li>)}
          </ul>
          <p className="mt-3 text-xs text-gray-400">{y8Note}</p>
          <Link href={L("/aed/yuwell-y2")} className="mt-4 inline-block text-yellow-400 hover:text-yellow-300 font-semibold">
            {t.whyLink}
          </Link>
        </div>

        {/* Regulatory line — real อย./ฆพ. once published, else a neutral pending note.
            When published, the importer/valid-until disclaimer rides along as a sub-line. */}
        {PRIMEDIC_REGULATORY.published ? (
          <div className="mt-6 rounded-xl border border-green-400/30 bg-green-400/5 px-4 py-3 text-sm text-green-200/90">
            {tpl(t.regPrefix, { line: regLineText(p.reg, PRIMEDIC_REGULATORY) })}
            {PRIMEDIC_REGULATORY.disclaimer && (
              <span className="mt-1 block text-green-200/70">{regulatoryDisclaimer(common.regulatory, lang)}</span>
            )}
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-yellow-400/30 bg-yellow-400/5 px-4 py-3 text-sm text-yellow-200/90">
            ⚠️ {PRIMEDIC_REGULATORY.pendingNote}
          </div>
        )}

        {/* Y2 ใบปลิวทางการ (ฆพ.2475/2569) — โชว์ใหญ่เด่นเป็นพิเศษ แยกจากแกลเลอรีปกติ */}
        <div className="mt-8 max-w-sm mx-auto">
          <div className="rounded-xl overflow-hidden border-2 border-yellow-400/40 bg-white">
            <Image
              src="/images/primedic-y2-flyer-khop.jpg"
              alt={t.flyerAlt}
              width={4749}
              height={5174}
              className="w-full h-auto"
            />
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">{t.flyerCaption}</p>
        </div>

        {PRIMEDIC_REGULATORY.published && (
          <a
            href="#ad-permits"
            className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-gray-800 bg-gray-900 px-4 py-4 text-white transition-colors hover:border-yellow-400/50"
          >
            <span>
              <span className="block font-semibold">{t.permitsLink.title}</span>
              <span className="mt-1 block text-sm text-gray-300">{t.permitsLink.text}</span>
            </span>
            <span aria-hidden="true" className="text-lg text-yellow-400">↓</span>
          </a>
        )}

        {/* Product gallery. Keep individual assets separate from the permit links below. */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-2">
          {[
            { src: "/images/primedic-y2-open.jpg", w: 1254, h: 1254 },
            { src: "/images/primedic-y2-electrodes.jpg", w: 1254, h: 1254 },
            // primedic-y2-vital-launch.webp ถูกถอดออกชั่วคราว — โปสเตอร์ฝังราคาเก่า
            // ฿59,000 (ราคาใหม่ ฿59,999) ใส่กลับเมื่อเจ้าของทำเวอร์ชันราคาใหม่
            { src: "/images/yuwell-y2-features.webp", w: 1536, h: 1024 },
            { src: "/images/primedic-y0-flyer-khop.jpg", w: 1957, h: 2142 },
          ].map((img, i) => (
            <div key={img.src} className="rounded-xl overflow-hidden border border-gray-800 bg-white">
              <Image
                src={img.src}
                alt={t.gallery[i]}
                width={img.w}
                height={img.h}
                className="w-full h-auto"
              />
            </div>
          ))}
        </div>

        {/* Certifications — ISO 13485 / CE / อย. (from the official Yuwell docs) */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {certs.map((c) => (
            <div
              key={c.label}
              className="rounded-xl border border-gray-800 bg-gray-900 px-3 py-3 text-center"
            >
              <div className="text-base font-extrabold text-white">{c.label}</div>
              <div className="text-[11px] text-gray-400 mt-0.5">{c.sub}</div>
            </div>
          ))}
        </div>

        {/* ใบอนุญาตโฆษณา ฆพ. ตัวจริงจาก อย. — สำหรับผู้ซื้อภาครัฐ/องค์กรที่ต้องตรวจสอบ.
            Numbers + scans come from regulatory.ts and follow its `published` gate. */}
        {PRIMEDIC_REGULATORY.published && (
          <div id="ad-permits" className="mt-4 scroll-mt-24">
            <h2 className="text-sm font-bold text-gray-300 mb-2">{t.permits.title}</h2>
            <div className="grid grid-cols-2 gap-3">
              {PRIMEDIC_REGULATORY.adLicenses
                .filter((l) => l.documentHref)
                .map((l) => (
                  <a
                    key={l.number}
                    href={l.documentHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-gray-800 bg-gray-900 px-4 py-3 text-center hover:border-yellow-400/50 transition-colors"
                  >
                    <div className="text-sm font-bold text-white">{tpl(p.reg.adLicense, { number: l.number })}</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">{tpl(t.permits.view, { covers: l.covers })}</div>
                  </a>
                ))}
            </div>
          </div>
        )}
      </section>

      {/* ฿10,000 survivor-reward promotion */}
      {SURVIVOR_REWARD_ENABLED && (
        <section className="max-w-6xl mx-auto px-4 py-4">
          <PromoBanner promo={survivorReward} />
        </section>
      )}

      {/* What each model adds — Y0 → Y8 (งดจำหน่าย) → Y2, with photos */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <SectionHeading
          title={t.ladder.title}
          subtitle={t.ladder.subtitle}
        />
        <div className="mt-8">
          <ModelLadder />
          <p className="mt-4 text-center text-sm">
            <Link href={L("/aed/compare")} className="text-yellow-400 hover:text-yellow-300 font-semibold">{t.ladder.link}</Link>
          </p>
        </div>
      </section>

      {/* 3-way lineup — Y0 vs Y8 vs GPS, each with its key difference called out */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <SectionHeading
          title={t.lineup.title}
          subtitle={t.lineup.subtitle}
        />
        <div className="mt-6">
          <PrimedicLineup />
        </div>
      </section>

      {/* Detailed spec comparison (Y2 vs Y0) */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <PriceViewTracker targetId="primedic-specs" />
        <div id="primedic-specs">
          <SectionHeading title={t.specsTitle} />
          {/* The manufacturer's feature infographic used to sit here; it printed
              "8 year warranty" under a Y0 vs Y8 heading, while Jia's terms differ
              per model (see warrantyLine) — removed Oct 2026. */}
          <div className="mt-6">
            <SpecComparisonTable />
          </div>
        </div>
      </section>

      {/* Lead form */}
      <section className="max-w-2xl mx-auto px-4 py-10">
        <SectionHeading title={t.lead.title} subtitle={t.lead.subtitle} />
        <div className="mt-6">
          <MiniLeadForm t={miniFormDict} variant="primedic_mini" />
        </div>
        <p className="text-center text-gray-500 text-sm mt-4">
          {t.lead.see}{" "}
          <Link href={L("/aed/packages")} className="text-yellow-400 hover:text-yellow-300 font-medium">
            {t.lead.packagesLink}
          </Link>{" "}
          {t.lead.or}{" "}
          <Link href={L("/aed/subscription")} className="text-yellow-400 hover:text-yellow-300 font-medium">
            {t.lead.careLink}
          </Link>
        </p>
      </section>

      </div>
    </MarketPage>
  );
}
