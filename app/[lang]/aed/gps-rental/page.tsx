import { pick } from "@/lib/i18n/pick";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MarketPage } from "@/app/components/MarketShell";
import { BreadcrumbStructuredData, FaqStructuredData } from "@/app/components/StructuredData";
import { LINE_DISPLAY_ID, LINE_OA } from "@/lib/aed/line";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/aed/contact";
import { AED_INTENDED_USE, DEVICE_AD_WARNING, PRIMEDIC_REGULATORY, fdaLine, jiaaedAdLicenseLine, thaiDate } from "@/lib/aed/regulatory";
import { trainingImages, instructorCredential } from "@/lib/aed/training";
import {
  CLOUD_DEVICE_SCREENSHOT,
  CLOUD_SCREENSHOT,
  CLOUD_SNAPSHOT,
  MONITORING_PATH,
} from "@/lib/aed/monitoring-page";
import {
  BRAND,
  CLOUD_CAPABILITIES,
  EMERGENCY_REMINDER,
  ENTERPRISE_GROUPS,
  ENTERPRISE_ITEMS,
  GPS_LIMITS,
  GPS_RENTAL_FAQS,
  GPS_RENTAL_PATH,
  GPS_SCENARIO,
  PACKAGES,
  PACKAGE_FINE_PRINT,
  PAIN_NOTE,
  PAIN_POINTS,
  PRICE_FROM,
  PRICE_NOTE,
  PRODUCT_FEATURES,
  PRODUCT_NAME,
  PRODUCT_PHOTOS,
  QUOTE_NEEDS,
  RENT_AUDIENCES,
  SERVICE_ITEMS,
  SURVIVOR,
  SURVIVOR_ENABLED,
  TRAINING_COURSES,
  TRAINING_NOTE,
} from "@/lib/aed/gps-rental-page";
import { GpsQuoteForm } from "./GpsQuoteForm";
import { GpsRentalPageTracker } from "./PageTracker";
import {
  CLOUD_CAPABILITIES_EN,
  ENTERPRISE_GROUPS_EN,
  ENTERPRISE_ITEMS_EN,
  EMERGENCY_REMINDER_EN,
  GPS_LIMITS_EN,
  GPS_RENTAL_FAQS_EN,
  GPS_SCENARIO_EN,
  PACKAGES_EN,
  PACKAGE_FINE_PRINT_EN,
  PAIN_NOTE_EN,
  PAIN_POINTS_EN,
  PRICE_FROM_EN,
  PRICE_NOTE_EN,
  PRODUCT_FEATURES_EN,
  PRODUCT_PHOTOS_EN,
  QUOTE_NEEDS_EN,
  RENT_AUDIENCES_EN,
  SERVICE_ITEMS_EN,
  SURVIVOR_EN,
  TRAINING_COURSES_EN,
  TRAINING_NOTE_EN,
} from "@/lib/aed/gps-rental-page-en";
import {
  CLOUD_CAPABILITIES_ZH,
  ENTERPRISE_GROUPS_ZH,
  ENTERPRISE_ITEMS_ZH,
  EMERGENCY_REMINDER_ZH,
  GPS_LIMITS_ZH,
  GPS_RENTAL_FAQS_ZH,
  GPS_SCENARIO_ZH,
  PACKAGES_ZH,
  PACKAGE_FINE_PRINT_ZH,
  PAIN_NOTE_ZH,
  PAIN_POINTS_ZH,
  PRICE_FROM_ZH,
  PRICE_NOTE_ZH,
  PRODUCT_FEATURES_ZH,
  PRODUCT_PHOTOS_ZH,
  QUOTE_NEEDS_ZH,
  RENT_AUDIENCES_ZH,
  SERVICE_ITEMS_ZH,
  SURVIVOR_ZH,
  TRAINING_COURSES_ZH,
  TRAINING_NOTE_ZH,
} from "@/lib/aed/gps-rental-page-zh";
import { CLOUD_DEVICE_SCREENSHOT_ALT_EN, CLOUD_SCREENSHOT_ALT_EN } from "@/lib/aed/monitoring-page-en";
import { CLOUD_DEVICE_SCREENSHOT_ALT_ZH, CLOUD_SCREENSHOT_ALT_ZH } from "@/lib/aed/monitoring-page-zh";
import { instructorCredentialEn } from "@/lib/aed/training-en";
import { instructorCredentialZh } from "@/lib/aed/training-zh";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { formatDate, tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";
import { jiaaedAdLicences } from "@/lib/i18n/regulatory-text";
import type { Dictionary } from "@/lib/i18n/dictionaries/th";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { gps } = await getDictionary();
  const m = gps.meta;
  const vars = { price: pick({ th: PRICE_FROM, en: PRICE_FROM_EN, zh: PRICE_FROM_ZH }, lang), product: PRODUCT_NAME, brand: BRAND, id: LINE_DISPLAY_ID };
  return {
    title: tpl(m.title, vars),
    description: tpl(m.description, vars),
    alternates: alternatesFor(GPS_RENTAL_PATH, lang),
    openGraph: {
      title: tpl(m.ogTitle, vars),
      description: m.ogDescription,
      url: localizePath(GPS_RENTAL_PATH, lang),
      images: [{ url: CLOUD_SCREENSHOT.src, width: CLOUD_SCREENSHOT.width, height: CLOUD_SCREENSHOT.height }],
      type: "website",
    },
    ...robotsFor(lang),
  };
}

// Palette from the brief: navy (trust), teal (cloud/monitoring), orange (CTA/price).
const NAVY = "#0b2545";
const H2 = "m-0 text-[clamp(26px,3.4vw,42px)] font-extrabold leading-tight tracking-[-0.03em] text-[#0b2545]";
const EYEBROW = "m-0 mb-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0f9b8e]";
const CTA_PRIMARY = "inline-flex items-center justify-center rounded-xl bg-[#f59e0b] px-6 py-3.5 text-base font-extrabold text-[#0b2545] transition hover:bg-[#fbbf24]";

function LineButton({ where, children }: { where: string; children: React.ReactNode }) {
  return (
    <a
      href={LINE_OA}
      target="_blank"
      rel="noopener noreferrer"
      data-line-cta={where}
      data-product="yuwell-gps"
      className="inline-flex items-center justify-center rounded-xl bg-[#06C755] px-6 py-3.5 text-base font-bold text-white transition hover:bg-[#05a847]"
    >
      {children}
    </a>
  );
}

function SnapshotBadge({ text }: { text: string }) {
  return (
    <span className="rounded bg-amber-300 px-2 py-0.5 text-[11px] font-bold text-amber-950">
      {text}
    </span>
  );
}

// Cabinet vs. where the unit is when it's used — the point of GPS on the unit.
function GpsDiagram({ t }: { t: Dictionary["gps"]["diagram"] }) {
  return (
    <svg viewBox="0 0 560 240" role="img" aria-label={t.aria} className="h-auto w-full">
      <rect x="0" y="0" width="560" height="240" rx="16" fill="#eef6f8" />
      <path d="M120 150 C 220 60, 330 220, 440 120" fill="none" stroke="#0f9b8e" strokeWidth="4" strokeDasharray="10 8" />
      <text x="280" y="200" textAnchor="middle" fontSize="15" fill="#334155">{t.carried}</text>
      <g>
        <rect x="80" y="110" width="80" height="80" rx="10" fill="#0b2545" />
        <rect x="98" y="126" width="44" height="48" rx="6" fill="#e5484d" />
        <text x="120" y="156" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">AED</text>
        <text x="120" y="96" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0b2545">{t.cabinet}</text>
      </g>
      <g>
        <circle cx="440" cy="120" r="34" fill="#f59e0b" opacity="0.25" />
        <circle cx="440" cy="120" r="12" fill="#f59e0b" />
        <text x="440" y="74" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0b2545">{t.inUse}</text>
        <text x="440" y="176" textAnchor="middle" fontSize="13" fill="#334155">{t.sends}</text>
      </g>
      <g>
        <path d="M480 40 q12 -14 24 0 M486 46 q6 -7 12 0" fill="none" stroke="#0f9b8e" strokeWidth="3" strokeLinecap="round" />
        <text x="508" y="62" textAnchor="end" fontSize="12" fill="#0f9b8e">4G</text>
      </g>
    </svg>
  );
}

export default async function GpsRentalPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const d = dict.gps;
  const L = (path: string) => localizePath(path, lang);
  const zh = lang === "zh";
  const translated = lang !== "th";
  const snapshotDate = translated ? formatDate(CLOUD_SNAPSHOT.date, lang) : thaiDate(CLOUD_SNAPSHOT.date, "long");
  const snapshotBadge = tpl(d.snapshotBadge, { date: snapshotDate });
  const reg = dict.common.regulatory;
  const p = <T,>(th: T, en: T, zhValue: T): T => pick<T>({ th, en, zh: zhValue }, lang);

  const priceFrom = p(PRICE_FROM, PRICE_FROM_EN, PRICE_FROM_ZH);
  const priceNote = p(PRICE_NOTE, PRICE_NOTE_EN, PRICE_NOTE_ZH);
  const audiences = p(RENT_AUDIENCES, RENT_AUDIENCES_EN, RENT_AUDIENCES_ZH);
  const painPoints = p(PAIN_POINTS, PAIN_POINTS_EN, PAIN_POINTS_ZH);
  const painNote = p(PAIN_NOTE, PAIN_NOTE_EN, PAIN_NOTE_ZH);
  const productFeatures = p(PRODUCT_FEATURES, PRODUCT_FEATURES_EN, PRODUCT_FEATURES_ZH);
  const photoCopy = p<Partial<(typeof PRODUCT_PHOTOS)[number]>[]>([], PRODUCT_PHOTOS_EN, PRODUCT_PHOTOS_ZH);
  const productPhotos = PRODUCT_PHOTOS.map((ph, i) => (photoCopy[i] ? { ...ph, ...photoCopy[i] } : ph));
  const heroPhoto = productPhotos[0];
  const cloudCapabilities = p(CLOUD_CAPABILITIES, CLOUD_CAPABILITIES_EN, CLOUD_CAPABILITIES_ZH);
  const scenario = p(GPS_SCENARIO, GPS_SCENARIO_EN, GPS_SCENARIO_ZH);
  const limits = p(GPS_LIMITS, GPS_LIMITS_EN, GPS_LIMITS_ZH);
  const emergency = p(EMERGENCY_REMINDER, EMERGENCY_REMINDER_EN, EMERGENCY_REMINDER_ZH);
  const packages = p(PACKAGES, PACKAGES_EN, PACKAGES_ZH);
  const finePrint = p(PACKAGE_FINE_PRINT, PACKAGE_FINE_PRINT_EN, PACKAGE_FINE_PRINT_ZH);
  const serviceItems = p(SERVICE_ITEMS, SERVICE_ITEMS_EN, SERVICE_ITEMS_ZH);
  const trainingCourses = p(TRAINING_COURSES, TRAINING_COURSES_EN, TRAINING_COURSES_ZH);
  const trainingNote = p(TRAINING_NOTE, TRAINING_NOTE_EN, TRAINING_NOTE_ZH);
  const credential = p(instructorCredential, instructorCredentialEn, instructorCredentialZh);
  const survivor = p(SURVIVOR, SURVIVOR_EN, SURVIVOR_ZH);
  const enterpriseGroups = p(ENTERPRISE_GROUPS, ENTERPRISE_GROUPS_EN, ENTERPRISE_GROUPS_ZH);
  const enterpriseItems = p(ENTERPRISE_ITEMS, ENTERPRISE_ITEMS_EN, ENTERPRISE_ITEMS_ZH);
  const faqs = p(GPS_RENTAL_FAQS, GPS_RENTAL_FAQS_EN, GPS_RENTAL_FAQS_ZH);
  const needs = p(QUOTE_NEEDS, QUOTE_NEEDS_EN, QUOTE_NEEDS_ZH);
  const cloudShotAlt = p(CLOUD_SCREENSHOT.alt, CLOUD_SCREENSHOT_ALT_EN, CLOUD_SCREENSHOT_ALT_ZH);
  const deviceShotAlt = p(CLOUD_DEVICE_SCREENSHOT.alt, CLOUD_DEVICE_SCREENSHOT_ALT_EN, CLOUD_DEVICE_SCREENSHOT_ALT_ZH);
  const fdaValid = PRIMEDIC_REGULATORY.fdaValidUntil ? formatDate(PRIMEDIC_REGULATORY.fdaValidUntil, lang) : "";
  const fdaText = translated && PRIMEDIC_REGULATORY.fda
    ? zh
      ? `泰国FDA注册号${PRIMEDIC_REGULATORY.fda}${fdaValid ? `（有效期至${fdaValid}）` : ""}`
      : `Thai FDA reg. ${PRIMEDIC_REGULATORY.fda}${fdaValid ? ` (valid until ${fdaValid})` : ""}`
    : fdaLine(PRIMEDIC_REGULATORY);

  const stats = [
    { label: d.stats.total, value: CLOUD_SNAPSHOT.total, tone: "text-[#0b2545]" },
    { label: d.stats.normal, value: CLOUD_SNAPSHOT.normal, tone: "text-[#0f9b8e]" },
    { label: d.stats.alert, value: CLOUD_SNAPSHOT.alert, tone: "text-[#e5484d]" },
  ];

  return (
    <MarketPage>
      <GpsRentalPageTracker />
      <BreadcrumbStructuredData
        items={[
          { name: d.breadcrumb.home, path: L("/") },
          { name: d.breadcrumb.rental, path: L("/aed/rental") },
          { name: d.breadcrumb.gps, path: L(GPS_RENTAL_PATH) },
        ]}
      />
      <FaqStructuredData items={faqs} lang={lang} />

      {/* ── 1. Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden text-white" style={{ background: `radial-gradient(circle at 80% 20%, #12507a 0%, ${NAVY} 55%)` }}>
        <div className="market-container grid items-center gap-6 py-8 md:grid-cols-[1.1fr_.9fr] md:gap-8 md:py-16">
          <div>
            <p className="m-0 mb-3 text-xs font-extrabold tracking-[0.16em] text-[#5eead4]">{BRAND} · {PRODUCT_NAME}</p>
            <h1 className="m-0 text-[clamp(32px,5vw,58px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
              {d.hero.title}
              <span className="mt-2 block text-[clamp(20px,2.6vw,30px)] font-bold leading-snug text-[#cfe8f3]">
                {d.hero.subtitle}
              </span>
            </h1>
            <p className="m-0 mt-5 text-[clamp(22px,2.6vw,30px)] font-extrabold">
              {d.hero.priceFrom}<span className="text-[#fbbf24]">{priceFrom}</span>{d.hero.perMonth}
            </p>
            <p className="m-0 mt-4 max-w-xl text-[15px] leading-[1.8] text-[#dbe7ef]">
              {tpl(d.hero.description, { product: PRODUCT_NAME })}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#quote" data-cta="gps_rental_hero_quote" className={CTA_PRIMARY}>{d.hero.quote}</a>
              <LineButton where="gps_rental_hero">{tpl(d.hero.line, { id: LINE_DISPLAY_ID })}</LineButton>
            </div>
            <Link href={L(MONITORING_PATH)} data-cta="gps_rental_hero_monitoring" className="mt-4 inline-block text-sm font-bold text-[#5eead4] underline underline-offset-4">
              {d.hero.monitoring}
            </Link>
            <p className="m-0 mt-4 max-w-xl text-[11px] leading-relaxed text-[#9fb6c8]" data-testid="hero-price-note">{priceNote}</p>
          </div>
          <div className="relative order-first mx-auto w-full max-w-[220px] md:order-none md:max-w-[460px]">
            <div className="absolute inset-6 rounded-full bg-[#0f9b8e] opacity-30 blur-3xl" aria-hidden="true" />
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-white">
              <Image src={heroPhoto.src} alt={heroPhoto.alt} fill priority sizes="(max-width: 768px) 220px, 460px" className="object-contain p-4 md:p-6" />
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 bg-black/15">
          <div className="market-container flex flex-wrap gap-2 py-4" aria-label={d.hero.audienceAria}>
            {audiences.map((a) => (
              <span key={a} className="rounded-full border border-white/20 px-3 py-1 text-xs text-[#dbe7ef]">{a}</span>
            ))}
            <a href="#enterprise" className="rounded-full border border-[#5eead4]/60 px-3 py-1 text-xs font-bold text-[#5eead4]">{d.hero.enterprise}</a>
          </div>
        </div>
      </section>

      {/* ── 2. Pain points ─────────────────────────────────────────────── */}
      <section className="market-section" aria-labelledby="pain-title">
        <div className="market-container">
          <h2 id="pain-title" className={H2}>{d.pain.title}</h2>
          <ol className="m-0 mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {painPoints.map((p, i) => (
              <li key={p.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="text-sm font-extrabold text-[#e5484d]">{String(i + 1).padStart(2, "0")}</span>
                <b className="mt-2 block text-base text-[#0b2545]">{p.title}</b>
                <p className="m-0 mt-1 text-sm text-slate-600">{p.desc}</p>
              </li>
            ))}
          </ol>
          <p className="m-0 mt-5 text-sm text-slate-600">{painNote}</p>
        </div>
      </section>

      {/* ── 3. Product ─────────────────────────────────────────────────── */}
      <section className="market-section bg-slate-50" aria-labelledby="product-title">
        <div className="market-container grid items-start gap-10 lg:grid-cols-2">
          <div>
            <p className={EYEBROW}>{d.product.eyebrow}</p>
            <h2 id="product-title" className={H2}>{PRODUCT_NAME}</h2>
            <ul className="m-0 mt-6 grid list-none gap-3 p-0">
              {productFeatures.map((f) => (
                <li key={f.title} className="rounded-xl border border-slate-200 bg-white p-4">
                  <b className="block text-sm text-[#0b2545]">{f.title}</b>
                  <span className="text-sm text-slate-600">{f.desc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {productPhotos.map((p) => (
              <figure key={p.src} className="m-0 rounded-2xl border border-slate-200 bg-white p-3">
                <div className="relative aspect-square">
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-contain" />
                </div>
                <figcaption className="mt-2 text-center text-xs text-slate-500">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. PRIMEDIC CLOUD ──────────────────────────────────────────── */}
      <section className="market-section" aria-labelledby="cloud-title">
        <div className="market-container">
          <p className={EYEBROW}>{d.cloud.eyebrow}</p>
          <h2 id="cloud-title" className={H2}>{d.cloud.title}</h2>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
            <figure className="m-0 overflow-hidden rounded-2xl border border-slate-200 bg-white" data-testid="cloud-snapshot">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-white" style={{ background: NAVY }}>
                <span className="text-sm font-bold">{d.cloud.mapTitle}</span>
                <SnapshotBadge text={snapshotBadge} />
              </div>
              <Image src={CLOUD_SCREENSHOT.src} width={CLOUD_SCREENSHOT.width} height={CLOUD_SCREENSHOT.height} alt={cloudShotAlt} className="h-auto w-full" sizes="(max-width: 1024px) 100vw, 60vw" />
              <div className="grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200">
                {stats.map((s) => (
                  <div key={s.label} className="px-2 py-4 text-center">
                    <div className={`text-3xl font-extrabold ${s.tone}`}>{s.value}</div>
                    <div className="text-xs text-slate-500">{s.label}</div>
                  </div>
                ))}
              </div>
              <figcaption className="border-t border-slate-200 px-4 py-2 text-[11px] text-slate-500">
                {tpl(d.cloud.mapCaption, { date: snapshotDate })}
              </figcaption>
            </figure>
            <div className="grid gap-4">
              <figure className="m-0 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <Image src={CLOUD_DEVICE_SCREENSHOT.src} width={CLOUD_DEVICE_SCREENSHOT.width} height={CLOUD_DEVICE_SCREENSHOT.height} alt={deviceShotAlt} className="h-auto w-full" sizes="(max-width: 1024px) 100vw, 38vw" />
                <figcaption className="border-t border-slate-200 px-4 py-2 text-[11px] text-slate-500">{tpl(d.cloud.deviceCaption, { date: snapshotDate })}</figcaption>
              </figure>
              <Link href={L(MONITORING_PATH)} data-cta="gps_rental_cloud_monitoring" className="rounded-xl border border-[#0f9b8e] px-4 py-3 text-center text-sm font-bold text-[#0f9b8e]">
                {d.cloud.more}
              </Link>
            </div>
          </div>
          <ul className="m-0 mt-8 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {cloudCapabilities.map((c) => (
              <li key={c.title} className="rounded-xl border-l-4 border-[#0f9b8e] bg-slate-50 p-4">
                <b className="block text-sm text-[#0b2545]">{c.title}</b>
                <span className="text-sm text-slate-600">{c.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 5. GPS 4G ──────────────────────────────────────────────────── */}
      <section className="market-section bg-slate-50" aria-labelledby="gps-title">
        <div className="market-container grid items-start gap-10 lg:grid-cols-2">
          <div>
            <p className={EYEBROW}>GPS 4G</p>
            <h2 id="gps-title" className={H2}>{d.gpsSection.title}</h2>
            <ol className="m-0 mt-6 grid list-none gap-2 p-0">
              {scenario.map((s, i) => (
                <li key={s} className="flex gap-3 text-sm text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0b2545] text-xs font-bold text-white">{i + 1}</span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <p className="m-0 mt-2 text-[11px] text-slate-500">{d.gpsSection.simulated}</p>
          </div>
          <div>
            <GpsDiagram t={d.diagram} />
            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4" data-testid="gps-limits">
              <b className="block text-sm text-amber-900">{d.gpsSection.limits}</b>
              <ul className="m-0 mt-2 list-disc pl-5 text-sm text-amber-900">
                {limits.map((l) => <li key={l}>{l}</li>)}
              </ul>
              <p className="m-0 mt-3 text-sm font-extrabold text-[#e5484d]">{emergency}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Pricing ─────────────────────────────────────────────────── */}
      <section id="pricing" className="market-section scroll-mt-4" aria-labelledby="pricing-title">
        <div className="market-container">
          <h2 id="pricing-title" className={H2}>{d.pricing.title}</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {packages.map((p) => (
              <article key={p.id} className={`flex flex-col rounded-2xl border bg-white p-6 ${p.featured ? "border-[#f59e0b] shadow-lg" : "border-slate-200"}`}>
                {p.featured && <span className="mb-2 self-start rounded-full bg-[#f59e0b] px-3 py-0.5 text-xs font-extrabold text-[#0b2545]">{d.pricing.featured}</span>}
                <h3 className="m-0 text-xl font-extrabold text-[#0b2545]">{p.name}</h3>
                <p className="m-0 mt-3 text-2xl font-extrabold text-[#c2410c]">{p.price}</p>
                <p className="m-0 text-xs text-slate-500">{p.priceNote}</p>
                <ul className="m-0 mt-4 flex-1 list-disc pl-5 text-sm leading-relaxed text-slate-700">
                  {p.points.map((x) => <li key={x}>{x}</li>)}
                </ul>
                <a href={`#quote-${p.need}`} data-cta={`gps_rental_pkg_${p.id}`} className={`${CTA_PRIMARY} mt-5 w-full`}>{p.cta}</a>
              </article>
            ))}
          </div>
          <p className="m-0 mt-5 text-xs leading-relaxed text-slate-500">
            {tpl(d.pricing.finePrint, { fine: finePrint })}<Link href={L("/aed/rental/terms")} className="underline">{d.pricing.terms}</Link> ·{" "}
            <Link href={L("/aed/rental")} className="underline">{d.pricing.plans}</Link>
          </p>
        </div>
      </section>

      {/* ── 7. After-sales ─────────────────────────────────────────────── */}
      <section className="market-section bg-slate-50" aria-labelledby="service-title">
        <div className="market-container">
          <h2 id="service-title" className={H2}>{d.service.title}</h2>
          <ul className="m-0 mt-8 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {serviceItems.map((s) => (
              <li key={s.title} className="rounded-xl border border-slate-200 bg-white p-4">
                <b className="block text-sm text-[#0b2545]">{s.title}</b>
                <span className="text-sm text-slate-600">{s.desc}</span>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-4 text-xs text-slate-500">{d.service.note}</p>
        </div>
      </section>

      {/* ── 8. Training ────────────────────────────────────────────────── */}
      <section className="market-section" aria-labelledby="training-title">
        <div className="market-container grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className={EYEBROW}>{d.training.eyebrow}</p>
            <h2 id="training-title" className={H2}>{d.training.title}</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {trainingCourses.map((c) => (
                <span key={c} className="rounded-full bg-[#0b2545] px-3 py-1 text-xs font-bold text-white">{c}</span>
              ))}
            </div>
            <p className="m-0 mt-4 text-sm text-slate-600">{credential.course} — {credential.issuer}</p>
            <p className="m-0 mt-3 text-sm text-slate-700">{trainingNote}</p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
            <Image src={trainingImages[0]} alt={d.training.imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* ── 9. Survivor programme ──────────────────────────────────────── */}
      {SURVIVOR_ENABLED && (
        <section className="bg-[#0f9b8e] py-12 text-white" aria-labelledby="survivor-title">
          <div className="market-container max-w-4xl">
            <p className="m-0 text-xs font-extrabold tracking-[0.14em] text-white/80">{d.survivor.eyebrow}</p>
            <h2 id="survivor-title" className="m-0 mt-2 text-[clamp(24px,3vw,36px)] font-extrabold">{survivor.title}</h2>
            <p className="m-0 mt-3 text-[15px] leading-relaxed text-white/95">{survivor.body}</p>
            <p className="m-0 mt-3 text-xs text-white/80">{survivor.note}</p>
          </div>
        </section>
      )}

      {/* ── 10. Government & enterprise ────────────────────────────────── */}
      <section id="enterprise" className="scroll-mt-4 py-16 text-white" style={{ background: NAVY }} aria-labelledby="enterprise-title">
        <div className="market-container">
          <p className="m-0 mb-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#5eead4]">{d.enterprise.eyebrow}</p>
          <h2 id="enterprise-title" className="m-0 max-w-3xl text-[clamp(26px,3.4vw,42px)] font-extrabold leading-tight">
            {d.enterprise.title}
          </h2>
          <p className="m-0 mt-3 max-w-3xl text-sm text-[#cfe8f3]">
            {tpl(d.enterprise.lead, { brand: BRAND })}
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <b className="text-sm text-[#5eead4]">{d.enterprise.suited}</b>
              <ul className="m-0 mt-2 list-disc pl-5 text-sm leading-relaxed text-[#dbe7ef]">
                {enterpriseGroups.map((g) => <li key={g}>{g}</li>)}
              </ul>
            </div>
            <div>
              <b className="text-sm text-[#5eead4]">{d.enterprise.included}</b>
              <ul className="m-0 mt-2 list-disc pl-5 text-sm leading-relaxed text-[#dbe7ef]">
                {enterpriseItems.map((g) => <li key={g}>{g}</li>)}
              </ul>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote-proposal" data-cta="gps_rental_ent_proposal" className={CTA_PRIMARY}>{d.enterprise.proposal}</a>
            <a href="#quote-demo" data-cta="gps_rental_ent_demo" className="inline-flex items-center justify-center rounded-xl border border-white/40 px-6 py-3.5 text-base font-bold text-white">{d.enterprise.demo}</a>
            <a href="#quote-project" data-cta="gps_rental_ent_project" className="inline-flex items-center justify-center rounded-xl border border-white/40 px-6 py-3.5 text-base font-bold text-white">{d.enterprise.project}</a>
          </div>
        </div>
      </section>

      {/* ── 11. Trust & proof + 12. Quote form ─────────────────────────── */}
      <section id="quote" className="market-section scroll-mt-4 bg-slate-50" aria-labelledby="quote-title">
        <div className="market-container grid items-start gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <h2 id="quote-title" className={H2}>{d.quote.title}</h2>
            <p className="m-0 mt-3 text-sm text-slate-600">{d.quote.leadPre}
              <a href={PHONE_HREF} data-cta="tel_gps_rental" className="font-bold underline">{PHONE_DISPLAY}</a>
            </p>
            <h3 className="m-0 mt-8 text-base font-extrabold text-[#0b2545]">{d.quote.verifiable}</h3>
            <ul className="m-0 mt-3 grid list-none gap-2 p-0 text-sm text-slate-700" data-testid="trust-list">
              <li>✓ {d.quote.photos}</li>
              {PRIMEDIC_REGULATORY.published && PRIMEDIC_REGULATORY.certificateHref && (
                <li>
                  ✓ <a href={PRIMEDIC_REGULATORY.certificateHref} target="_blank" rel="noopener noreferrer" className="underline">{tpl(d.quote.certificate, { fda: fdaText })}</a>
                </li>
              )}
              <li>✓ <Link href={L("/aed/rental/terms")} className="underline">{d.quote.termsLink}</Link>{d.quote.termsPost}</li>
              <li>✓ {d.quote.provider}<Link href={L("/about")} className="underline">{d.quote.about}</Link></li>
            </ul>
          </div>
          <GpsQuoteForm t={d.form} needs={needs} />
        </div>
      </section>

      {/* ── 13. FAQ ────────────────────────────────────────────────────── */}
      <section className="market-section" aria-labelledby="faq-title">
        <div className="market-container max-w-4xl">
          <h2 id="faq-title" className={H2}>{d.faq.title}</h2>
          <div className="mt-6">
            {faqs.map((f) => (
              <details key={f.question} className="border-b border-slate-200 py-4">
                <summary className="cursor-pointer text-[15px] font-bold text-[#0b2545]">{f.question}</summary>
                <p className="m-0 mt-2 text-sm leading-relaxed text-slate-600">{f.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" data-cta="gps_rental_faq_quote" className={CTA_PRIMARY}>{d.hero.quote}</a>
            <LineButton where="gps_rental_faq">{tpl(d.hero.line, { id: LINE_DISPLAY_ID })}</LineButton>
          </div>
        </div>
      </section>

      {/* ── Regulatory footnote ────────────────────────────────────────── */}
      <section className="border-t border-slate-200 py-8">
        <div className="market-container text-[11px] leading-relaxed text-slate-500">
          {PRIMEDIC_REGULATORY.published ? (
            <p className="m-0">
              {tpl(d.footnote.device, { fda: fdaText, importer: translated ? reg.importer : (PRIMEDIC_REGULATORY.importer ?? "") })}
              {tpl(d.footnote.adLicense, { licence: translated ? jiaaedAdLicences(reg) : jiaaedAdLicenseLine(), advertiser: translated ? reg.advertiser : (PRIMEDIC_REGULATORY.advertiser ?? "") })}
            </p>
          ) : (
            <p className="m-0">{PRIMEDIC_REGULATORY.pendingNote}</p>
          )}
          <p className="m-0 mt-1">{translated ? reg.intendedUse : AED_INTENDED_USE}</p>
          <p className="m-0 mt-1">{translated ? reg.deviceAdWarning : DEVICE_AD_WARNING}{d.footnote.provider}</p>
        </div>
      </section>
    </MarketPage>
  );
}
