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
import { PRIMEDIC_REGULATORY, regLine } from "@/lib/aed/regulatory";
import { primedicCertifications, primedicModels, Y8_ON_REQUEST_NOTE } from "@/lib/aed/primedic";
import { SURVIVOR_REWARD_ENABLED, survivorReward } from "@/lib/aed/promotion";

export const revalidate = 3600;

import { LINE_OA } from "@/lib/aed/line";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  BreadcrumbStructuredData,
  ProductStructuredData,
} from "@/app/components/StructuredData";

// Indexing follows the PRIMEDIC registration gate (PRIMEDIC_REGULATORY.published).
// Live under อย. 65-2-2-2-0013415 + ฆพ.2475/2569 (Y0/Y2) / ฆพ.287/2567 (Y8) —
// numbers live in lib/aed/regulatory.ts.
const modelPrice = Object.fromEntries(
  primedicModels.map((m) => [m.id, `฿${m.price.toLocaleString("en-US")}`]),
) as Record<(typeof primedicModels)[number]["id"], string>;

export const metadata: Metadata = {
  title: "AED Yuwell HeartSave Y2 / PRIMEDIC HeartSave Y0 — เทียบรุ่นและราคา",
  description:
    `AED กึ่งอัตโนมัติ เสียงนำทางภาษาไทย — รุ่นแนะนำ Yuwell HeartSave Y2 (${modelPrice["primedic-y2"]}) แผ่น CPR feedback + จอสีดูคุณภาพ CPR สด ๆ และรุ่นประหยัด Y0 (${modelPrice["primedic-y0"]})`,
  alternates: { canonical: "/aed/primedic" },
  robots: { index: PRIMEDIC_REGULATORY.published, follow: true },
};

export default async function PrimedicPage() {
  const miniFormDict = (await getDictionary()).quote.mini;
  return (
    <MarketPage>
      <MarketHero eyebrow="✨ ไลน์พรีเมียม" title={"Yuwell HeartSave Y2\nและ HeartSave Y0."} description="Yuwell HeartSave Y2 จอสีแสดงความเร็ว ความลึก และการคืนตัวของหน้าอกขณะทำ CPR · ทุกรุ่นกึ่งอัตโนมัติ เสียงนำทางภาษาไทย"><MarketButton href="/quote" lineCta="inner_hero_quote">ขอใบเสนอราคา</MarketButton><MarketButton href="/aed" secondary>เทียบรุ่นและราคา</MarketButton></MarketHero>
      <div className="market-content">
      <ProductStructuredData include="primedic" />
      <BreadcrumbStructuredData
        items={[
          { name: "หน้าแรก", path: "/" },
          { name: "AED Yuwell / PRIMEDIC HeartSave", path: "/aed/primedic" },
        ]}
      />

      <section className="max-w-6xl mx-auto px-4 py-10">

        <div className="grid md:grid-cols-2 gap-8 items-center mt-8">
          <div className="relative w-full h-72 rounded-2xl overflow-hidden border border-gray-800 bg-white">
            <Image
              src="/images/primedic-y-open-pads.webp"
              alt="PRIMEDIC HeartSave เปิดฝา พร้อมแผ่นอิเล็กโทรดผู้ใหญ่และเด็ก"
              fill
              className="object-contain p-6"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="space-y-4">
            <p className="text-gray-400 text-sm">
              ทุกรุ่นเป็นแบบ <span className="text-yellow-400 font-semibold">กึ่งอัตโนมัติ</span> (มีปุ่ม Shock)
            </p>
            {/* Same facts as the old paragraph, one scannable row per model */}
            <ul className="space-y-2">
              {(
                [
                  // Y2 ขึ้นก่อน = รุ่นแนะนำ (เจ้าของ 13 พ.ย. 2026). Y8 บอกตรง ๆ ว่าคือ Y0 + แผ่น feedback.
                  { model: "Yuwell HeartSave Y2", price: modelPrice["primedic-y2"], diff: "⭐ รุ่นแนะนำ — จอสี EKG เห็นคุณภาพ CPR สด ๆ (ความเร็ว/ความลึก/full recoil)", href: "/aed/yuwell-y2" },
                  { model: "Y0", price: modelPrice["primedic-y0"], diff: "รุ่นประหยัด — ช็อก + เสียงนำทางภาษาไทย (ไม่มีแผ่น feedback / จอ)" },
                ] as { model: string; price: string; diff: string; href?: string }[]
              ).map((m) => (
                <li key={m.model} className="flex items-start gap-3 rounded-xl border border-gray-800 bg-gray-900 px-4 py-3">
                  <span className="flex-shrink-0 font-black text-yellow-400 w-20">{m.model}</span>
                  <span className="flex-shrink-0 font-bold text-white w-20">{m.price}</span>
                  <span className="text-sm text-gray-300">
                    {m.diff}
                    {m.href && (
                      <>
                        {" "}
                        <Link href={m.href} className="text-yellow-400 hover:text-yellow-300 font-semibold whitespace-nowrap">
                          ดูรายละเอียดรุ่นนี้ →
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
              💬 สอบถามราคา / กำหนดวางจำหน่าย
            </a>
          </div>
        </div>

        {/* ทำไมต้อง Y2 — ขายด้วยคุณภาพการปั๊ม ไม่ใช่สเปก (เจ้าของ 13 พ.ย. 2026) */}
        <div className="mt-8 rounded-2xl border border-yellow-400/40 bg-yellow-400/5 p-5">
          <h2 className="text-lg font-extrabold text-white">ทำไมควรเลือก Yuwell HeartSave Y2</h2>
          <ul className="mt-3 space-y-2 text-sm text-gray-200">
            <li>• เครื่อง AED ช็อกแค่ไม่กี่วินาที — เวลาที่เหลือคือการปั๊มหัวใจ</li>
            <li>• คนที่ไม่ได้ทำ CPR บ่อยมักกดตื้นหรือเร็วเกินโดยไม่รู้ตัว — Y2 แสดงบนจอทันที ปรับท่าได้ระหว่างช่วยชีวิต</li>
            <li>• Y2 ได้ทั้งแผ่นวัดการกดหน้าอกและจอแสดงผลสด — เพิ่มจาก Y0 ประมาณ ฿10,000 ใช้ 4 ปี ตกวันละไม่ถึง 7 บาท</li>
            <li>• มาลองปั๊มหุ่นและดูจอ Y2 ได้ที่ JIA TRAINER CENTER เดอะสตรีท รัชดา</li>
          </ul>
          <p className="mt-3 text-xs text-gray-400">{Y8_ON_REQUEST_NOTE}</p>
          <Link href="/aed/yuwell-y2" className="mt-4 inline-block text-yellow-400 hover:text-yellow-300 font-semibold">
            ดูรายละเอียด Yuwell HeartSave Y2 →
          </Link>
        </div>

        {/* Regulatory line — real อย./ฆพ. once published, else a neutral pending note.
            When published, the importer/valid-until disclaimer rides along as a sub-line. */}
        {PRIMEDIC_REGULATORY.published ? (
          <div className="mt-6 rounded-xl border border-green-400/30 bg-green-400/5 px-4 py-3 text-sm text-green-200/90">
            ✅ PRIMEDIC HeartSave — {regLine(PRIMEDIC_REGULATORY)}
            {PRIMEDIC_REGULATORY.disclaimer && (
              <span className="mt-1 block text-green-200/70">{PRIMEDIC_REGULATORY.disclaimer}</span>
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
              alt="Yuwell HeartSave Y2 — ใบปลิวทางการ พร้อมเลขใบอนุญาตโฆษณา ฆพ.2475/2569"
              width={4749}
              height={5174}
              className="w-full h-auto"
            />
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">ใบปลิวทางการที่ได้รับอนุมัติ — ฆพ.2475/2569</p>
        </div>

        {PRIMEDIC_REGULATORY.published && (
          <a
            href="#ad-permits"
            className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-gray-800 bg-gray-900 px-4 py-4 text-white transition-colors hover:border-yellow-400/50"
          >
            <span>
              <span className="block font-semibold">เอกสารใบอนุญาตโฆษณา</span>
              <span className="mt-1 block text-sm text-gray-300">ดูเลขใบอนุญาตและเอกสารแยกตามรุ่น</span>
            </span>
            <span aria-hidden="true" className="text-lg text-yellow-400">↓</span>
          </a>
        )}

        {/* Product gallery. Keep individual assets separate from the permit links below. */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-2">
          {[
            { src: "/images/primedic-y2-open.jpg",       alt: "Yuwell HeartSave Y2 — เปิดฝาแสดงจอ EKG พร้อมแผ่นอิเล็กโทรด (รุ่นแนะนำ)", w: 1254, h: 1254 },
            { src: "/images/primedic-y2-electrodes.jpg",  alt: "Yuwell HeartSave Y2 — แผ่นอิเล็กโทรดในช่องเก็บด้านในฝาเครื่อง", w: 1254, h: 1254 },
            // primedic-y2-vital-launch.webp ถูกถอดออกชั่วคราว — โปสเตอร์ฝังราคาเก่า
            // ฿59,000 (ราคาใหม่ ฿59,999) ใส่กลับเมื่อเจ้าของทำเวอร์ชันราคาใหม่
            { src: "/images/yuwell-y2-features.webp", alt: "Yuwell HeartSave Y2 — สรุปจุดเด่น หน้าจอสี วิเคราะห์และช็อกได้รวดเร็ว ใช้ได้ทั้งผู้ใหญ่และเด็ก", w: 1536, h: 1024 },
            { src: "/images/primedic-y0-flyer-khop.jpg", alt: "PRIMEDIC HeartSave Y0 — ใบปลิวทางการ พร้อมเลขใบอนุญาตโฆษณา ฆพ.2475/2569", w: 1957, h: 2142 },
          ].map((img) => (
            <div key={img.src} className="rounded-xl overflow-hidden border border-gray-800 bg-white">
              <Image
                src={img.src}
                alt={img.alt}
                width={img.w}
                height={img.h}
                className="w-full h-auto"
              />
            </div>
          ))}
        </div>

        {/* Certifications — ISO 13485 / CE / อย. (from the official Yuwell docs) */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {primedicCertifications.map((c) => (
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
            <h2 className="text-sm font-bold text-gray-300 mb-2">ใบอนุญาตโฆษณาเครื่องมือแพทย์ (ฆพ.) ฉบับจริง</h2>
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
                    <div className="text-sm font-bold text-white">ฆพ.{l.number}</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">{l.covers} · ดูใบอนุญาตฉบับเต็ม →</div>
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
          title="แต่ละรุ่นต่างกันตรงไหน?"
          subtitle="ทุกรุ่นช็อกหัวใจได้และมีเสียงนำทางภาษาไทย — ต่างกันที่ช่วยให้ปั๊มหัวใจถูกได้แค่ไหน"
        />
        <div className="mt-8">
          <ModelLadder />
          <p className="mt-4 text-center text-sm">
            <Link href="/aed/compare" className="text-yellow-400 hover:text-yellow-300 font-semibold">ดูหน้าเปรียบเทียบเต็ม — ควรซื้อรุ่นไหน →</Link>
          </p>
        </div>
      </section>

      {/* 3-way lineup — Y0 vs Y8 vs GPS, each with its key difference called out */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <SectionHeading
          title="เลือกรุ่นไหนดี?"
          subtitle="เลือกให้เหมาะกับการใช้งานและงบประมาณ — ดูจุดต่างของแต่ละรุ่นได้ที่นี่"
        />
        <div className="mt-6">
          <PrimedicLineup />
        </div>
      </section>

      {/* Detailed spec comparison (Y2 vs Y0) */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <PriceViewTracker targetId="primedic-specs" />
        <div id="primedic-specs">
          <SectionHeading title="เปรียบเทียบสเปกละเอียด — Y2 vs Y0" />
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
        <SectionHeading title="สนใจ PRIMEDIC HeartSave?" subtitle="ฝากเบอร์ไว้ ทีมงานติดต่อกลับพร้อมราคาและกำหนดวางจำหน่าย" />
        <div className="mt-6">
          <MiniLeadForm t={miniFormDict} variant="primedic_mini" />
        </div>
        <p className="text-center text-gray-500 text-sm mt-4">
          ดู{" "}
          <Link href="/aed/packages" className="text-yellow-400 hover:text-yellow-300 font-medium">
            แพ็กเกจ AED + GPS
          </Link>{" "}
          หรือ{" "}
          <Link href="/aed/subscription" className="text-yellow-400 hover:text-yellow-300 font-medium">
            บริการดูแล AED ครบวงจร
          </Link>
        </p>
      </section>

      </div>
    </MarketPage>
  );
}
