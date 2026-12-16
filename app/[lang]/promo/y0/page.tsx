import type { Metadata } from "next";
import Image from "next/image";
import { MarketPage } from "@/app/components/MarketShell";
import { LocaleLink } from "@/app/components/LocaleLink";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/aed/contact";
import { LINE_DISPLAY_ID, LINE_OA } from "@/lib/aed/line";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { getLocale } from "@/lib/i18n/get-dictionary";
import {
  PROMO_Y0_END_LABEL,
  PROMO_Y0_POSTER,
  PROMO_Y0_PRICE,
  PROMO_Y0_SEPARATE_INC_VAT,
  PROMO_Y0_VIDEOS,
  PROMO_Y0_VIDEOS_UPLOADED,
  isPromoY0Active,
} from "@/lib/aed/promo-y0";

// Ad landing for the Dec 2026 "ชุด AED Y0 พร้อมตู้และป้าย" video campaign
// (Reel1–3, owner 16 ธ.ค. 2026). Copy and price match the clips. Thai only.
//
// Price shown INCLUDES VAT (as in the clips), unlike the rest of the site.
// The "ซื้อแยก" comparison uses the site's own part prices
// (Y0 ฿39,999 + wall cabinet ฿5,900, before VAT) so it stays true; the sign
// has no standalone price and is listed as a free extra.
//
// After PROMO_END the page keeps working but says the promo has ended and
// points to /aed/sets, so ads or shared links never land on a dead offer.
export const revalidate = 3600;

const PROMO_PRICE = PROMO_Y0_PRICE;
const SEPARATE_INC_VAT = PROMO_Y0_SEPARATE_INC_VAT;
const PROMO_END_LABEL = PROMO_Y0_END_LABEL;

const baht = (n: number) => `฿${n.toLocaleString("en-US")}`;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return {
    title: `โปรชุด AED Y0 พร้อมตู้และป้าย ${baht(PROMO_PRICE)} (รวม VAT) | JIA AED`,
    description: `ชุด AED Y0 + ตู้เก็บ AED ติดผนัง + ป้ายมุม AED ราคาโปร ${baht(PROMO_PRICE)} รวม VAT ถึง ${PROMO_END_LABEL} · ใช้ได้ทั้งเด็กและผู้ใหญ่ · ทัก LINE ${LINE_DISPLAY_ID}`,
    alternates: alternatesFor("/promo/y0", lang),
    ...robotsFor(lang),
  };
}

const parts = [
  { name: "เครื่อง AED HeartSave Y0", detail: "พร้อมแผ่นแปะและแบตเตอรี่ · เสียงพูดภาษาไทย · แผ่นเดียวใช้ได้ทั้งเด็กและผู้ใหญ่" },
  { name: "ตู้เก็บ AED ติดผนัง", detail: "เห็นชัด หยิบได้ทันทีเมื่อเกิดเหตุ" },
  { name: "ป้ายมุม AED", detail: "บอกตำแหน่งเครื่องจากระยะไกล", free: true },
];

const myths = [
  { wrong: "เก็บ AED ไว้ในห้องหัวหน้าก็พอ", right: "ต้องอยู่ที่เห็นชัด ใครก็หยิบได้ทันที — เพราะทุกนาทีสำคัญ" },
  { wrong: "AED ใช้กับเด็กไม่ได้", right: "Y0 แผ่นเดียวใช้ได้ทั้งเด็กและผู้ใหญ่" },
];

export default async function PromoY0Page() {
  const active = isPromoY0Active();
  const save = SEPARATE_INC_VAT - PROMO_PRICE;

  return (
    <MarketPage>
      <section className="bg-[#0f1f3d] text-white">
        <div className="market-container grid gap-10 py-14 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <p className="mb-3 inline-block rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-yellow-900">
              {active ? `โปรถึง ${PROMO_END_LABEL}` : "โปรนี้หมดเขตแล้ว"}
            </p>
            <h1 className="text-4xl font-black leading-tight md:text-5xl">
              ชุด <span className="text-yellow-400">AED Y0</span>
              <br />
              พร้อมตู้และป้าย
            </h1>
            <p className="mt-4 max-w-md text-base text-slate-300">
              ถ้ามีคนล้มหมดสติตรงหน้า ทุกคนต้องรู้ว่าเครื่อง AED อยู่ตรงไหน — ติดตู้ ติดป้าย ใครก็หยิบได้ทันที
            </p>

            <div className="mt-6 rounded-2xl border-2 border-yellow-400 bg-red-600 p-5 text-center shadow-xl">
              <p className="text-sm font-bold text-yellow-200">ราคาโปร</p>
              <p className="text-5xl font-black text-yellow-300">
                {PROMO_PRICE.toLocaleString("en-US")} <span className="text-2xl text-white">บาท</span>
              </p>
              <p className="mt-1 text-sm text-white">รวม VAT แล้ว · ได้ทั้งเครื่อง + ตู้ + ป้าย</p>
              <p className="mt-1 text-xs text-red-100">
                ซื้อแยกตามราคาเว็บ <del>{baht(SEPARATE_INC_VAT)}</del> (รวม VAT) · ประหยัด {baht(save)}
              </p>
            </div>

            {active ? (
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={LINE_OA}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-line-cta="promo_y0_hero"
                  data-product="promo-y0-set"
                  className="rounded-full bg-[#06C755] px-6 py-3 font-bold text-white shadow-lg hover:bg-[#05a847]"
                >
                  💬 ทัก LINE {LINE_DISPLAY_ID} รับโปร
                </a>
                <a href={PHONE_HREF} data-cta="promo_y0_tel" className="rounded-full border border-white/60 px-6 py-3 font-bold text-white hover:bg-white/10">
                  📞 โทร {PHONE_DISPLAY}
                </a>
              </div>
            ) : (
              <div className="mt-6">
                <LocaleLink href="/aed/sets" className="inline-block rounded-full bg-yellow-400 px-6 py-3 font-bold text-yellow-900">
                  ดูชุด AED ราคาปัจจุบัน ↗
                </LocaleLink>
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white/5 p-4">
            <Image
              src={PROMO_Y0_POSTER}
              alt="ชุด AED Y0 ประกอบด้วย ตู้เก็บ AED ป้ายมุม AED และเครื่อง AED Y0"
              width={1122}
              height={1058}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      </section>

      <section className="market-section market-section-cream">
        <div className="market-container">
          <p className="market-eyebrow">ในชุดมีอะไรบ้าง</p>
          <h2 className="mb-8 text-3xl font-extrabold">ครบ พร้อมติดตั้งใช้งาน</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {parts.map((p) => (
              <div key={p.name} className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold text-slate-900">
                  ✓ {p.name} {p.free && <span className="ml-1 rounded bg-green-100 px-2 py-0.5 text-xs text-green-800">แถมฟรี</span>}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="market-section">
        <div className="market-container">
          <p className="market-eyebrow">ดูคลิป</p>
          <h2 className="mb-8 text-3xl font-extrabold">ทำไมต้องติดตู้และป้าย AED</h2>
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0">
            {PROMO_Y0_VIDEOS.map((v) => (
              <figure key={v.id} className="m-0 w-[72%] shrink-0 snap-center sm:w-auto">
                <div className="relative mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-2xl bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
                <figcaption className="mx-auto mt-3 max-w-[320px] text-sm font-semibold text-slate-800">{v.title}</figcaption>
              </figure>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                PROMO_Y0_VIDEOS.map((v) => ({
                  "@context": "https://schema.org",
                  "@type": "VideoObject",
                  name: v.title,
                  description: v.description,
                  thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
                  uploadDate: PROMO_Y0_VIDEOS_UPLOADED,
                  contentUrl: `https://www.youtube.com/shorts/${v.id}`,
                  embedUrl: `https://www.youtube.com/embed/${v.id}`,
                })),
              ),
            }}
          />
        </div>
      </section>

      <section className="market-section">
        <div className="market-container">
          <p className="market-eyebrow">เข้าใจผิดเรื่อง AED</p>
          <h2 className="mb-8 text-3xl font-extrabold">หลายคนยังคิดแบบนี้อยู่</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {myths.map((m) => (
              <div key={m.wrong} className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-500">
                  <span className="mr-2 rounded bg-red-600 px-2 py-0.5 text-xs font-bold text-white">ผิด!</span>“{m.wrong}”
                </p>
                <p className="mt-3 font-semibold text-slate-900">✓ {m.right}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f1f3d] py-14 text-center text-white">
        <div className="market-container">
          <h2 className="text-3xl font-extrabold">
            {active ? `โปร ${baht(PROMO_PRICE)} ถึง ${PROMO_END_LABEL} เท่านั้น` : "โปรนี้หมดเขตแล้ว"}
          </h2>
          <p className="mt-2 text-slate-300">สอบถาม ขอใบเสนอราคา หรือสั่งซื้อได้ทาง LINE และโทรศัพท์</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={LINE_OA}
              target="_blank"
              rel="noopener noreferrer"
              data-line-cta="promo_y0_footer"
              data-product="promo-y0-set"
              className="rounded-full bg-[#06C755] px-6 py-3 font-bold text-white hover:bg-[#05a847]"
            >
              💬 LINE {LINE_DISPLAY_ID}
            </a>
            <a href={PHONE_HREF} data-cta="promo_y0_tel_footer" className="rounded-full border border-white/60 px-6 py-3 font-bold text-white hover:bg-white/10">
              📞 {PHONE_DISPLAY}
            </a>
            <LocaleLink href="/quote" className="rounded-full border border-white/60 px-6 py-3 font-bold text-white hover:bg-white/10">
              ขอใบเสนอราคา
            </LocaleLink>
          </div>
          <p className="mt-6 text-xs text-slate-400">ราคารวมภาษีมูลค่าเพิ่มแล้ว · ค่าจัดส่งและติดตั้งสอบถามทีมงาน · สินค้ามีทะเบียน อย.</p>
        </div>
      </section>
    </MarketPage>
  );
}
