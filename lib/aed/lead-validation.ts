// Shared input validation for the lead-capture routes (app/api/aed/lead +
// lead-partial). Extracted so the money-path validation has one source of truth
// and can be unit-tested directly instead of only through a live HTTP request.

import { createHash } from "crypto";
import { products, accessories } from "@/lib/aed/products";
import { defaultLocale, hasLocale, type Locale } from "@/lib/i18n/config";

// Sellable ids the quote/lead forms may reference. Beyond the homepage product
// grid (`products`) this also accepts accessories and the package/subscription
// pseudo-products + PRIMEDIC models so corporate quote submissions don't 400.
const EXTRA_PRODUCT_IDS = [
  "pkg-premium",
  "pkg-start",
  "pkg-care",
  // ดูแลครบ subscription tiers (STANDARD — id managed-basic — / PRO / ELITE)
  "managed-basic",
  "managed-pro",
  "managed-elite",
  // แผนอีเวนต์ event packages
  "event-day",
  "event-weekend",
  "event-weekly",
  "event-extended",
  "primedic-y0",
  "primedic-y8",
  "primedic-y2",
  "yuwell-gps",
  // Y2 rent-to-own package (see ./packages.ts)
  "pkg-start-y2",
];

export const VALID_PRODUCT_IDS = new Set<string>([
  ...products.map((p) => p.id),
  ...accessories.map((a) => a.id),
  ...EXTRA_PRODUCT_IDS,
]);

// Language of the page the visitor submitted from. Only a literal non-default locale code ("en", "zh") counts;
// anything else (missing, wrong type, "th", "fr") is Thai — the site default and the language staff reply in
// unless told otherwise. Stored as-is (aed_leads.lang is free text).
export type LeadLang = Locale;
export function parseLang(v: unknown): LeadLang {
  return typeof v === "string" && v !== defaultLocale && hasLocale(v) ? v : defaultLocale;
}

// True when an insert failed only because aed_leads has no `lang` column yet (supabase/aed_leads_lang.sql not run):
// Postgres undefined_column (42703) or PostgREST's schema-cache miss (PGRST204). Callers retry without the column.
export function isMissingLangColumn(err: { code?: string | null; message?: string | null } | null | undefined): boolean {
  if (!err) return false;
  const mentionsLang = /\blang\b/i.test(err.message ?? "");
  return (err.code === "42703" || err.code === "PGRST204") && mentionsLang;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone is accepted as free-form digits + separators; min length differs by
// route (full lead form is stricter than the partial/abandon capture). Returns
// false for anything outside the allowed charset or length window.
export function isValidPhone(phone: string, minLen = 8, maxLen = 20): boolean {
  if (phone.length < minLen || phone.length > maxLen) return false;
  return /^[0-9+\-() ]+$/.test(phone);
}

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email);
}

// Trim, reject empties/non-strings, and cap length. Returns null when there's no
// usable value so callers can treat "absent" and "blank" identically.
export function clean(v: unknown, max = 500): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  if (!t) return null;
  return t.slice(0, max);
}

// Hash an IP for privacy-preserving dedup/rate context. Salted so the same IP
// isn't trivially reversible; truncated to keep the stored value compact. The
// salt must be secret — the IPv4 space is small enough to brute-force against
// a known salt, and this repo is public — so when LEAD_IP_SALT is unset fall
// back to another server secret rather than a constant. (The hashes only key
// short rate-limit windows, so a salt change just resets those counts.)
export function hashIp(ip: string | null): string | null {
  if (!ip) return null;
  const salt = process.env.LEAD_IP_SALT || process.env.SUPABASE_SERVICE_ROLE_KEY || "jiaaed-dev";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}
