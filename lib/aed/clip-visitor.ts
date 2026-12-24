/**
 * คนที่มาจากคลิป LINE @jia1669 (owner, 24 ธ.ค. 2026): ปุ่ม LINE ทุกปุ่มพาไป
 * LINE ส่วนตัวของเซลล์แทน OA — ผู้เข้าชมทางอื่นยังไป LINE_OA ตามเดิม
 *
 * จำเฉพาะในแท็บนี้ (sessionStorage) จึงไม่ติดไปถึงการเข้าเว็บครั้งหน้าจากโฆษณา/Google
 */
export const CLIP_CAMPAIGN = "jia1669_clips";
export const CLIP_SALES_LINE = "https://line.me/ti/p/j49G_AG579";
const KEY = "jiaaed_clip";

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/** Clip id from a landing URL's query, or null when the visit is not from a clip. */
export function clipFromQuery(search: string): string | null {
  const p = new URLSearchParams(search);
  if (p.get("utm_campaign") !== CLIP_CAMPAIGN) return null;
  return (p.get("utm_content") || "").replace(/[^\w-]/g, "").slice(0, 40) || "unknown";
}

/** Remember the clip for this tab. A newer campaign link in the same tab wins. */
export function rememberClip(search: string, store: Store): void {
  const clip = clipFromQuery(search);
  if (clip) store.setItem(KEY, clip);
  else if (new URLSearchParams(search).has("utm_campaign")) store.removeItem(KEY);
}

/** Current clip id, reading the URL first so it works even when storage is blocked. */
export function currentClip(): string | null {
  if (typeof window === "undefined") return null;
  try {
    rememberClip(window.location.search, window.sessionStorage);
    return window.sessionStorage.getItem(KEY);
  } catch {
    return clipFromQuery(window.location.search);
  }
}

/** Order follow-ups stay with the OA: that link carries the order number. */
export function clipLineTarget(clip: string | null, pathname: string): string | null {
  return clip && !pathname.includes("/aed/checkout/") ? CLIP_SALES_LINE : null;
}
