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

/** Promo Shorts on the Jia1669 YouTube channel, in display order. The first is the
 *  ไอ้กล่อง ad (A1) also run as a YouTube ad; swap in the A/B winner when known. */
const PROMO_Y0_REELS_UPLOADED = "2026-12-16T22:00:00+07:00";
const PROMO_Y0_ADS_UPLOADED = "2026-12-16T23:59:00+07:00";
const PROMO_Y0_B_UPLOADED = "2026-12-18T07:58:00+07:00";
export const PROMO_Y0_VIDEOS = [
  { id: "tJeoca4AtmU", title: "ตู้ AED ตึกคุณอยู่ไหน? ชุด AED Y0 + ตู้ + ป้าย 44,199", description: "ตู้ AED ต้องอยู่ที่ทุกคนเห็นและหยิบได้ทันที ชุด Y0 มาพร้อมตู้และป้าย ราคา 44,199 รวม VAT", uploaded: PROMO_Y0_ADS_UPLOADED },
  { id: "ecBmx7YUlaM", title: "ใช้ AED ไม่เป็น? เปิดเครื่อง ติดแผ่น ทำตามเสียง", description: "ใช้เครื่อง AED ได้ใน 3 ขั้น: เปิดเครื่อง ติดแผ่นตามรูป และห้ามแตะตัวผู้ป่วยเมื่อเครื่องบอก", uploaded: PROMO_Y0_B_UPLOADED },
  { id: "7pxZ_CzFzpM", title: "คนล้มต่อหน้า AED อยู่ไหน? ชุด AED Y0 พร้อมตู้และป้าย", description: "ติดตู้ ติดป้าย ใครก็หยิบเครื่อง AED ได้ทันทีเมื่อมีคนหมดสติ", uploaded: PROMO_Y0_REELS_UPLOADED },
  { id: "L6Q7AXTtgyA", title: "หัวใจหยุดเต้น ไม่กี่นาทีแรกตัดสินทุกอย่าง", description: "ยิ่งได้ใช้เครื่อง AED เร็ว โอกาสรอดยิ่งสูง", uploaded: PROMO_Y0_REELS_UPLOADED },
  { id: "Kh_hWVbHVQc", title: "เรื่องเข้าใจผิดเกี่ยวกับ AED ที่หลายคนยังเชื่อ", description: "AED ต้องอยู่ที่เห็นชัด และ Y0 แผ่นเดียวใช้ได้ทั้งเด็กและผู้ใหญ่", uploaded: PROMO_Y0_REELS_UPLOADED },
] as const;
