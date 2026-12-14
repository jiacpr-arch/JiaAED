import { contentLocale, type Locale } from "./config";

/** Fill `{name}` placeholders. Dictionary strings use these instead of functions so they can cross the server/client boundary. */
export function tpl(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/**
 * Price label: Thai pages use the baht sign (as always), English pages spell out THB, Chinese pages write
 * "39,900 泰铢" (VAT wording comes from each caller's dictionary string).
 */
export function money(n: number, lang: Locale): string {
  const digits = n.toLocaleString("en-US");
  if (lang === "zh") return `${digits} 泰铢`;
  return contentLocale(lang) === "en" ? `THB ${digits}` : `฿${digits}`;
}

const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const TH_MONTHS = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];

/**
 * "2031-12-31" → "31 Dec 2031" (English, Gregorian), "31 ธ.ค. 2574" (Thai, Buddhist era) or "2031年12月31日"
 * (Chinese, Gregorian). No Intl, so server and client agree.
 */
export function formatDate(iso: string, lang: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (lang === "zh") return `${y}年${m}月${d}日`;
  return contentLocale(lang) === "en" ? `${d} ${EN_MONTHS[m - 1]} ${y}` : `${d} ${TH_MONTHS[m - 1]} ${y + 543}`;
}
