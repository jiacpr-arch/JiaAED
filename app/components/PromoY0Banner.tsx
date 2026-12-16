import Image from "next/image";
import { LocaleLink } from "@/app/components/LocaleLink";
import {
  PROMO_Y0_END_LABEL,
  PROMO_Y0_PATH,
  PROMO_Y0_POSTER,
  PROMO_Y0_PRICE,
  isPromoY0Active,
} from "@/lib/aed/promo-y0";

// Promo strip for ชุด AED Y0 + ตู้ + ป้าย (Dec 2026). Shown on the homepage and
// /aed/sets, links to /promo/y0, and renders nothing once the promo has ended.
// Thai only — the promo is a Thai-market offer.
export function PromoY0Banner({ placement }: { placement: string }) {
  if (!isPromoY0Active()) return null;
  return (
    <section className="bg-[#0f1f3d] py-6 text-white" aria-label="โปรโมชั่นชุด AED Y0">
      <div className="market-container">
        <LocaleLink
          href={PROMO_Y0_PATH}
          data-cta={`promo_y0_banner_${placement}`}
          className="grid items-center gap-5 overflow-hidden rounded-2xl border border-yellow-400/50 bg-white/5 p-4 transition hover:bg-white/10 sm:grid-cols-[220px_1fr_auto] sm:p-5"
        >
          <Image
            src={PROMO_Y0_POSTER}
            alt="ชุด AED Y0 พร้อมตู้เก็บ AED และป้ายมุม AED"
            width={1122}
            height={1058}
            sizes="(max-width: 640px) 100vw, 220px"
            className="h-auto w-full rounded-xl"
          />
          <div>
            <span className="inline-block rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-yellow-900">
              โปรถึง {PROMO_Y0_END_LABEL}
            </span>
            <p className="mt-2 text-2xl font-black leading-snug sm:text-3xl">
              ชุด <span className="text-yellow-400">AED Y0</span> + ตู้ + ป้าย
            </p>
            <p className="mt-1 text-sm text-slate-300">ติดตู้ ติดป้าย ใครก็หยิบได้ทันทีเมื่อเกิดเหตุ</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-sm text-slate-300">ราคาโปร</p>
            <p className="text-4xl font-black text-yellow-300">
              {PROMO_Y0_PRICE.toLocaleString("en-US")} <span className="text-lg text-white">บาท</span>
            </p>
            <p className="text-xs text-slate-400">รวม VAT แล้ว</p>
            <span className="mt-3 inline-block rounded-full bg-yellow-400 px-5 py-2 text-sm font-bold text-yellow-900">ดูโปร ↗</span>
          </div>
        </LocaleLink>
      </div>
    </section>
  );
}
