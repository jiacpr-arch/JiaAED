// ─── Dec 2026 promo: ชุด AED Y0 + ตู้ติดผนัง + ป้ายมุม (owner, 16 ธ.ค. 2026) ──
// Shared by /promo/y0 and the PromoY0Banner on the homepage and /aed/sets.
// Price INCLUDES VAT (as in the video ads), unlike the rest of the site.
// "ซื้อแยก" uses the site's own part prices (Y0 ฿39,999 + wall cabinet ฿5,900,
// before VAT) so the comparison stays true; the sign is a free extra.
export const PROMO_Y0_PRICE = 44_199; // incl. VAT
export const PROMO_Y0_SEPARATE_EX_VAT = 39_999 + 5_900;
export const PROMO_Y0_SEPARATE_INC_VAT = Math.round(PROMO_Y0_SEPARATE_EX_VAT * 1.07); // 49,112
export const PROMO_Y0_END = new Date("2026-12-31T23:59:59+07:00");
export const PROMO_Y0_END_LABEL = "31 ธ.ค. 2569";
export const PROMO_Y0_PATH = "/promo/y0";
export const PROMO_Y0_POSTER = "/images/promo-y0-poster.webp";

/** Checked per request (pages revalidate hourly), so banners hide and the page flips by itself after the end date. */
export function isPromoY0Active(now: number = Date.now()): boolean {
  return now <= PROMO_Y0_END.getTime();
}
