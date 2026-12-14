// Language flags on staff notifications (LINE + owner email). Staff always read Thai; a flag appears only
// when the visitor used a non-Thai page, so Thai notifications are unchanged.
import type { Locale } from "@/lib/i18n/config";

const NOTES: Partial<Record<Locale, string>> = {
  en: "EN — ตอบเป็นภาษาอังกฤษ",
  zh: "ZH — ลูกค้าจากหน้าภาษาจีน (ตอบเป็นภาษาจีนหรืออังกฤษ)",
};

/** "EN — ตอบเป็นภาษาอังกฤษ" / "ZH — ..." for a non-Thai visitor; null for Thai (or unknown). */
export function staffLangNote(lang: Locale | undefined): string | null {
  return (lang && NOTES[lang]) ?? null;
}

/** Short subject-line tag: "🌐 EN" / "🌐 ZH"; null for Thai. */
export function staffLangTag(lang: Locale | undefined): string | null {
  return lang && NOTES[lang] ? `🌐 ${lang.toUpperCase()}` : null;
}
