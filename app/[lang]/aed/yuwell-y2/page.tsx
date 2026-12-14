import type { Metadata } from "next";
import Image from "next/image";
import { MiniLeadForm } from "@/app/components/MiniLeadForm";
import { PriceViewTracker } from "@/app/components/PriceViewTracker";
import { jsonLd } from "@/lib/aed/json-ld";
import { MarketPage, MarketButton } from "@/app/components/MarketShell";
import { BuyOnlineButton, WasPrice } from "@/app/components/BuyOnlineButton";
import {
  activePreviousPrice,
  primedicModels,
  primedicSharedSpecs,
  primedicCertifications,
} from "@/lib/aed/primedic";
import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { acquisitionPackages, RENT_TO_OWN_TERMS } from "@/lib/aed/packages";
import { faqs } from "@/lib/aed/faqs";
import { PRIMEDIC_REGULATORY, regLine, regulatoryStatement } from "@/lib/aed/regulatory";
import { lineOaUrl, LINE_DISPLAY_ID } from "@/lib/aed/line";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/aed/contact";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export const revalidate = 3600;

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://jiaaed.com";

// Single source of truth — price/copy comes from the catalog, never re-typed.
const y2 = primedicModels.find((m) => m.id === "primedic-y2")!;
const y2Installment = acquisitionPackages.find((p) => p.id === "pkg-start-y2")!;
const y2InstallmentTerms = RENT_TO_OWN_TERMS["pkg-start-y2"];
// The ฆพ. licence that names Y2 (the featured flyer below was approved under it).
const Y2_AD_LICENSE = PRIMEDIC_REGULATORY.adLicenses.find((l) => /Y2/.test(l.covers));
const Y2_PRICE = `฿${y2.price.toLocaleString()}`;
const Y2_WARRANTY_YEARS = y2.warrantyYears;

const LINE_Y2 = lineOaUrl(`สนใจ AED Yuwell HeartSave Y2 (จอสี EKG) ราคา ${Y2_PRICE} ขอใบเสนอราคาครับ`);
const LINE_Y2_GOV = lineOaUrl(
  "สนใจ AED Yuwell HeartSave Y2 สำหรับจัดซื้อหน่วยงาน ขอชุดเอกสารจัดซื้อ (ใบเสนอราคา / สเปกชีต / อย.) ครับ",
);
const LINE_Y2_INSTALLMENT = lineOaUrl("สนใจ AED Yuwell HeartSave Y2 แบบผ่อนชำระ 18 เดือน ขอรายละเอียดครับ");

export const metadata: Metadata = {
  title: `AED Yuwell HeartSave Y2 ราคา ${Y2_PRICE} — จอสี EKG ตรงสเปกจัดซื้อภาครัฐ`,
  description:
    `AED Yuwell HeartSave Y2 (You Too) รุ่นแนะนำ จอสี EKG ดูคุณภาพ CPR สด ๆ ราคา ${Y2_PRICE} (ex VAT) ` +
    `หรือผ่อน ฿${y2InstallmentTerms.monthly.toLocaleString()}/เดือน × ${y2InstallmentTerms.months} เดือน · สเปกตรงเอกสารจัดซื้อภาครัฐ · ขึ้นทะเบียน อย. · CE / ISO 13485 · ` +
    `โทร 090-979-1212 หรือ LINE ${LINE_DISPLAY_ID}`,
  alternates: { canonical: "/aed/yuwell-y2" },
  robots: { index: PRIMEDIC_REGULATORY.published, follow: true },
  openGraph: {
    title: `AED Yuwell HeartSave Y2 ราคา ${Y2_PRICE} — จอสี EKG · ซื้อสดหรือผ่อนได้`,
    description:
      `รุ่นแนะนำ จอสี EKG ดูคุณภาพ CPR สด ๆ สเปกตรงเอกสารจัดซื้อภาครัฐ ขึ้นทะเบียน อย. — ผ่อน ฿${y2InstallmentTerms.monthly.toLocaleString()}/เดือน × ${y2InstallmentTerms.months} เดือน`,
    url: "/aed/yuwell-y2",
    images: [{ url: "/images/primedic-y2-open.jpg", width: 1254, height: 1254 }],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

// เอกสารสเปกจัดซื้อ อปท. (เจ้าของยืนยันครบทุกข้อ ก.ค. 2026) ↔ สเปกจริงของ Y2
// จาก primedicSharedSpecs — ห้ามเคลมเกินข้อมูลใน lib/aed/primedic.ts
const govSpecChecklist: { spec: string; evidence: string }[] = [
  {
    spec: "ตัวเครื่องรวมแบตเตอรี่ทำจากวัสดุแข็งแรง มีหูหิ้วในตัว ขนาดกะทัดรัด น้ำหนักไม่เกิน 3 กิโลกรัม",
    evidence: "น้ำหนัก ~2.5 กก. (รวมโมดูลพลังงานและแผ่น) · 22 × 9.7 × 29.6 ซม. · มีหูหิ้วในตัว",
  },
  {
    spec: "ใช้กระตุกหัวใจได้ทั้งเด็กและผู้ใหญ่",
    evidence: "ปุ่มเลือกโหมดเด็ก — เด็ก 50→70→100J / ผู้ใหญ่ 200→300→360J · แผ่นรองรับเด็กอายุ 3 ปีขึ้นไป",
  },
  {
    spec: "วิเคราะห์คลื่นไฟฟ้าหัวใจและแนะนำการช็อกด้วยไฟฟ้าแบบอัตโนมัติ พร้อมระบบแนะนำการปฏิบัติงานด้วยเสียง",
    evidence: "Single Channel ECG วิเคราะห์จังหวะหัวใจอัตโนมัติ · เสียงนำทาง CPR ทีละขั้นตอน · ปุ่ม Shock กึ่งอัตโนมัติ",
  },
  {
    spec: "มีระบบทดสอบความพร้อมของเครื่องแบบอัตโนมัติ (Self-Test) ทุก 24 ชั่วโมง",
    evidence: "Self-test อัตโนมัติทุก 24 ชั่วโมง · บันทึกผลได้ถึง 3,650 ครั้ง",
  },
  {
    spec: "ให้คำแนะนำการปฏิบัติงานเป็นเสียงภาษาไทย",
    evidence: "เสียงนำทางภาษาไทย (เลือกได้ 4 ภาษา: ไทย / อังกฤษ / จีน / เยอรมัน)",
  },
  {
    spec: "มาตรฐาน/ทะเบียนของเครื่อง และแนวทาง CPR ที่เครื่องใช้",
    evidence: `CE · ISO 13485${PRIMEDIC_REGULATORY.published && PRIMEDIC_REGULATORY.fda ? ` · อย. ${PRIMEDIC_REGULATORY.fda}` : ""} · โปรแกรมเสียงนำ CPR ตาม AHA Guideline 2010/2015 (ตามเอกสารผู้ผลิต)`,
  },
  {
    spec: "หน้าจอ Backlight แสดงผลดิจิตอล ใช้งานง่ายแม้ในที่มืด",
    evidence: "จอสี Backlight แสดงคลื่น EKG + คุณภาพ CPR สด ๆ อ่านง่ายแม้ในที่มืด",
  },
  {
    spec: "เปลี่ยนแบตเตอรี่ได้ พร้อมปุ่มเปิดเครื่องและดูค่าการทำงานย้อนหลัง",
    evidence: "แบตเตอรี่เปลี่ยนได้ (LiMnO₂ มีอะไหล่แท้) · บันทึกข้อมูลย้อนหลังใน SD card 16GB ดึงผ่าน USB",
  },
];

const keyFeatures: { title: string; desc: string }[] = [
  {
    title: "จอสี EKG — ดูคุณภาพ CPR สด ๆ",
    desc: "แสดงความเร็ว / ความลึก / การปล่อยสุด (full recoil) และคลื่น EKG เรียลไทม์ ปรับท่าปั๊มได้ทันที",
  },
  {
    title: "เสียงนำทางภาษาไทย",
    desc: "แนะนำทีละขั้นตอน (เลือกได้ 4 ภาษา)",
  },
  {
    title: "วิเคราะห์เร็ว พร้อมช็อกใน ≤ 5 วินาที",
    desc: "วิเคราะห์คลื่นหัวใจถึงชาร์จ 200J พร้อมช็อกภายใน ≤ 5 วินาที (ตามข้อมูลผู้ผลิต)",
  },
  {
    title: "ใช้ได้ทั้งเด็กและผู้ใหญ่",
    desc: "ปุ่มสลับโหมดเด็กในตัว — เด็ก 50–100J / ผู้ใหญ่ 200–360J",
  },
];

// ใบปลิวทางการ (ฆพ.2475/2569) แยกออกมาโชว์ใหญ่ต่างหาก — ไม่ครอบด้วย aspect-square
// เหมือนรูปอื่น เพราะเป็นเอกสารที่ต้องอ่านเลขใบอนุญาตได้ชัด
const FEATURED_KHOP_FLYER = {
  src: "/images/primedic-y2-flyer-khop.jpg",
  alt: "Yuwell HeartSave Y2 — ใบปลิวทางการ พร้อมเลขใบอนุญาตโฆษณา ฆพ.2475/2569",
  width: 4749,
  height: 5174,
};

const SPEC_PREVIEW_ROWS = 8;

const gallery: { src: string; alt: string }[] = [
  { src: "/images/primedic-y2-open.jpg", alt: "Yuwell HeartSave Y2 — เปิดฝาแสดงจอ EKG พร้อมแผ่นอิเล็กโทรด (รุ่นแนะนำ)" },
  { src: "/images/primedic-y2-electrodes.jpg", alt: "Yuwell HeartSave Y2 — แผ่นอิเล็กโทรดในช่องเก็บด้านในฝาเครื่อง" },
  // Clean photos only: text posters/infographics don't read at tile size.
  // primedic-y2-vital-launch.webp is also out — it bakes in the old ฿59,000.
  { src: "/images/yuwell-y2-main.jpg", alt: "Yuwell HeartSave Y2 — ตัวเครื่องเปิดฝาพร้อมใช้งาน" },
];

// Y2-only Product JSON-LD — do NOT reuse ProductStructuredData (it emits the
// whole PRIMEDIC lineup, which doesn't appear on this page).
function Y2StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: y2.name,
    description: `${y2.summary} ${y2.keyDiff}`,
    image: `${SITE}${y2.image}`,
    brand: { "@type": "Brand", name: "Yuwell" },
    sku: y2.id,
    category: "Medical Equipment / AED / Defibrillator",
    offers: {
      "@type": "Offer",
      url: `${SITE}/aed/yuwell-y2`,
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
  const miniFormDict = (await getDictionary()).quote.mini;
  // Evaluated per (ISR) render so the strike disappears after its showUntil date.
  const wasPrice = activePreviousPrice(y2);
  return (
    <MarketPage>
      {PRIMEDIC_REGULATORY.published && <Y2StructuredData />}
      <BreadcrumbStructuredData
        items={[
          { name: "หน้าแรก", path: "/" },
          { name: "AED Yuwell HeartSave Y2", path: "/aed/yuwell-y2" },
        ]}
      />

      <section className="market-product-hero">
        <div className="market-container market-product-grid">
          <div><p className="market-eyebrow">รุ่นแนะนำ · จอสี EKG · You Too</p>
            <h1>AED Yuwell HeartSave Y2<br /><em>เครื่องกระตุกหัวใจไฟฟ้าอัตโนมัติ</em></h1>
            <p>{y2.keyDiff} — สเปกตรงเอกสารจัดซื้อภาครัฐ พร้อมเอกสารครบ ใบเสนอราคา / สเปกชีต / อย.</p>
            <div className="market-product-price">{wasPrice != null && <span className="market-was">ราคาเดิม <WasPrice amount={wasPrice} /></span>}<strong>{Y2_PRICE}</strong><span>ex VAT</span></div>
            <p>หรือผ่อน {y2Installment.priceLabel} × {y2InstallmentTerms.months} เดือน (ดาวน์ ฿{y2InstallmentTerms.deposit.toLocaleString()}) แล้วเป็นเจ้าของ</p>
            <BuyOnlineButton productId="primedic-y2" className="market-button market-button-primary market-buy" noteClassName="market-buy-note" />
            <div className="market-actions"><MarketButton href={LINE_Y2} lineCta="y2_hero" product="primedic-y2">สอบถาม / ขอใบเสนอราคา</MarketButton><MarketButton href={PHONE_HREF} secondary>โทร {PHONE_DISPLAY}</MarketButton></div>
          </div>
          <div className="market-product-photo"><Image src="/images/primedic-y2-open.jpg" alt="AED Yuwell HeartSave Y2 เปิดฝาแสดงจอสี EKG พร้อมแผ่นอิเล็กโทรด" width={1254} height={1254} priority sizes="(max-width: 700px) 100vw, 50vw" /></div>
        </div>
      </section>
      <div className="market-trust"><div className="market-container market-trust-inner"><span>อย. {PRIMEDIC_REGULATORY.fda}</span><span>CE / ISO 13485</span><span>ออกใบกำกับภาษีได้</span><span>รองรับจัดซื้อภาครัฐ</span></div></div>
      <div className="market-content market-content-y2">
      {/* Key features */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-8">
            ทำไมต้อง <span className="text-red-600">Yuwell HeartSave Y2</span>
          </h2>
          {/* Numbered points instead of emoji icons; two columns even on phones
              so the four reasons fit in roughly one screen. */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {keyFeatures.map((f, i) => (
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
        <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-8">รูปสินค้าจริง</h2>

        <div className="grid grid-cols-3 gap-2 md:gap-3">
          {gallery.map((img) => (
            <div
              key={img.src}
              className="relative aspect-square rounded-2xl overflow-hidden border border-gray-200 bg-white"
            >
              <Image
                src={img.src}
                alt={img.alt}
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
              สำหรับหน่วยงานราชการ / อปท. / โรงพยาบาล
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance">
              เทียบสเปกจัดซื้อภาครัฐ <span className="text-green-600">ทีละข้อ</span>
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              เทียบกับรายละเอียดคุณลักษณะทั่วไปในเอกสารจัดซื้ออุปกรณ์ช่วยชีวิตขั้นพื้นฐาน (AED)
              เครื่องฟื้นคืนคลื่นหัวใจด้วยไฟฟ้าชนิดอัตโนมัติ
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl divide-y divide-gray-100 overflow-hidden">
            {govSpecChecklist.map((row) => (
              <div key={row.spec} className="flex items-start gap-4 p-4 md:p-5">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-green-50 text-green-600 flex items-center justify-center font-bold">
                  ✓
                </span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm md:text-base">{row.spec}</p>
                  <p className="text-sm text-gray-500 mt-0.5">Yuwell HeartSave Y2: {row.evidence}</p>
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
              📋 ขอชุดเอกสารจัดซื้อ (ใบเสนอราคา / สเปกชีต / อย.)
            </a>
          </div>
        </div>
      </section>

      {/* Detailed spec table */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-8">ข้อมูลจำเพาะ (Technical Data)</h2>
        {/* Headline specs up front; the full sheet stays in the DOM (SEO) but folded. */}
        <div className="border border-gray-200 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-gray-100">
              {primedicSharedSpecs.slice(0, SPEC_PREVIEW_ROWS).map((s) => (
                <tr key={s.label}>
                  <td className="py-3 px-4 md:px-5 text-gray-500 w-1/2 align-top">{s.label}</td>
                  <td className="py-3 px-4 md:px-5 text-gray-900 font-medium">{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {primedicSharedSpecs.length > SPEC_PREVIEW_ROWS && (
            <details className="group border-t border-gray-100">
              <summary className="cursor-pointer list-none px-4 md:px-5 py-3 text-sm font-semibold text-red-600 hover:bg-gray-50 flex justify-between items-center">
                <span>ดูสเปกทั้งหมด ({primedicSharedSpecs.length} รายการ)</span>
                <span className="text-lg transition-transform group-open:rotate-45">+</span>
              </summary>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100 border-t border-gray-100">
                  {primedicSharedSpecs.slice(SPEC_PREVIEW_ROWS).map((s) => (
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
          <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-2">เลือกวิธีชำระที่สะดวก</h2>
          <p className="text-center text-gray-500 text-sm mb-8">
            ราคา ex VAT · ออกใบกำกับภาษีได้ · รองรับจัดซื้อภาครัฐ
          </p>

          <div id="y2-price" className="grid md:grid-cols-2 gap-5">
            {/* Cash */}
            <div className="bg-white border-2 border-gray-900 rounded-2xl p-6 flex flex-col relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs font-bold px-4 py-1 rounded-full">
                จ่ายครั้งเดียว
              </div>
              <h3 className="font-bold text-lg mt-2 mb-1">ซื้อสด</h3>
              {wasPrice != null && (
                <div className="text-sm text-gray-500">
                  ราคาเดิม <WasPrice amount={wasPrice} /> · ลด ฿{(wasPrice - y2.price).toLocaleString()}
                </div>
              )}
              <div className="flex items-end gap-2 mb-1">
                <span className="text-4xl font-black text-gray-900">{Y2_PRICE}</span>
                <span className="text-sm text-gray-500 mb-1.5">ex VAT</span>
              </div>
              <ul className="space-y-1.5 my-4 flex-1 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-green-600">✓</span> เป็นเจ้าของทันที จบในครั้งเดียว</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> ออกใบกำกับภาษี / ใบเสนอราคา</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> รับประกันตัวเครื่อง {Y2_WARRANTY_YEARS} ปี</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> เพิ่มคอร์สอบรม CPR &amp; AED ถึงที่ได้ (สอบถามทีมขาย)</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> ราคาพิเศษสำหรับหน่วยงาน / ซื้อหลายเครื่อง</li>
              </ul>
              <BuyOnlineButton
                productId="primedic-y2"
                className="block w-full bg-red-600 text-white font-bold text-center py-3 rounded-full hover:bg-red-700 transition-colors mb-1"
                noteClassName="text-center text-xs text-gray-500 mb-3"
              />
              <a
                href={LINE_Y2}
                target="_blank"
                rel="noopener noreferrer"
                data-line-cta="y2_price_cash"
                data-product="primedic-y2"
                className="block bg-gray-900 text-white font-bold text-center py-3 rounded-full hover:bg-gray-700 transition-colors"
              >
                สอบถาม / ขอใบเสนอราคา
              </a>
            </div>

            {/* Installment (rent-to-own) */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                {y2Installment.badge}
              </div>
              <h3 className="font-bold text-lg mt-2 mb-1">{y2Installment.nameTh}</h3>
              <div className="flex items-end gap-2 mb-1">
                <span className="text-4xl font-black text-red-600">{y2Installment.priceLabel}</span>
              </div>
              <p className="text-xs text-gray-500 mb-1">{y2Installment.priceNote}</p>
              <ul className="space-y-1.5 my-4 flex-1 text-sm text-gray-700">
                {y2Installment.features.map((f) => (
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
                สอบถามผ่อนชำระ
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-8">มาตรฐานและการรับรอง</h2>
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {primedicCertifications.map((c) => (
            <div key={c.label} className="border border-gray-200 rounded-2xl px-3 py-5 text-center">
              <div className="text-xl md:text-2xl font-extrabold text-gray-900">{c.label}</div>
              <div className="text-[11px] md:text-xs text-gray-500 mt-1">{c.sub}</div>
            </div>
          ))}
        </div>
        {/* regulatoryStatement honours the `published` gate (the raw disclaimer doesn't). */}
        {regulatoryStatement(PRIMEDIC_REGULATORY) && (
          <p className="text-xs text-gray-400 text-center mt-4">{regulatoryStatement(PRIMEDIC_REGULATORY)}</p>
        )}

        {/* ใบปลิวทางการ ฆพ.2475/2569 — อยู่คู่กับข้อมูลใบอนุญาต แสดงขนาดใหญ่ให้อ่านเลขใบอนุญาตได้ชัด */}
        {PRIMEDIC_REGULATORY.published && (
          <>
            <div className="max-w-md mx-auto mt-8">
              <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white">
                <Image
                  src={FEATURED_KHOP_FLYER.src}
                  alt={FEATURED_KHOP_FLYER.alt}
                  width={FEATURED_KHOP_FLYER.width}
                  height={FEATURED_KHOP_FLYER.height}
                  className="w-full h-auto"
                  sizes="(max-width: 768px) 100vw, 448px"
                />
              </div>
              <p className="text-center text-xs text-gray-500 mt-2">ใบปลิวทางการที่ได้รับอนุมัติ — ฆพ.{Y2_AD_LICENSE?.number}</p>
            </div>
            {Y2_AD_LICENSE?.documentHref && (
              <div className="text-center mt-4">
                <a
                  href={Y2_AD_LICENSE.documentHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-red-600 hover:text-red-700 font-semibold underline"
                >
                  📄 ดูใบอนุญาตโฆษณาเครื่องมือแพทย์ ฆพ.{Y2_AD_LICENSE.number} ฉบับเต็ม (สำหรับหน่วยงานจัดซื้อ)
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
          title="📞 ฝากเบอร์ไว้ รับใบเสนอราคา Yuwell HeartSave Y2"
          subtitle="ทีมงานเจี่ยรักษาติดต่อกลับภายใน 24 ชม."
        />
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 pb-12">
        <h2 className="text-3xl md:text-5xl font-semibold leading-[1.12] tracking-[-0.02em] text-balance text-center mb-8">คำถามที่พบบ่อย</h2>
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
            พร้อมส่ง พร้อมเอกสารครบ — สอบถามได้เลย
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            ใบเสนอราคา / สเปกชีต / เอกสาร อย. สำหรับจัดซื้อหน่วยงาน · นัดดูเครื่องจริงได้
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
              💬 ทัก LINE {LINE_DISPLAY_ID}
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
            {regLine(PRIMEDIC_REGULATORY)} · จัดจำหน่ายโดย {PRIMEDIC_REGULATORY.advertiser}
          </p>
        </div>
      </section>

      </div>
    </MarketPage>
  );
}
