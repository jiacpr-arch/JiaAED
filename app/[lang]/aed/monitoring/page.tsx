import { pick } from "@/lib/i18n/pick";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MarketPage } from "@/app/components/MarketShell";
import { MiniLeadForm } from "@/app/components/MiniLeadForm";
import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { LINE_DISPLAY_ID, LINE_OA } from "@/lib/aed/line";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/aed/contact";
import { AED_INTENDED_USE, DEVICE_AD_WARNING, PRIMEDIC_REGULATORY, fdaLine, jiaaedAdLicenseLine, thaiDate } from "@/lib/aed/regulatory";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { formatDate, tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";
import { jiaaedAdLicences } from "@/lib/i18n/regulatory-text";
import {
  APP_NAME_EN,
  CLOUD_DEVICE_SCREENSHOT_ALT_EN,
  CLOUD_SCREENSHOT_ALT_EN,
  SELF_TEST_INTERVAL_EN,
  appFeaturesEn,
  cloudGalleryLocalized,
  DASHBOARD_ACCESS_NOTE_EN,
  monitoredItemsEn,
  monitoringStepsEn,
} from "@/lib/aed/monitoring-page-en";
import {
  CLOUD_DEVICE_SCREENSHOT_ALT_ZH,
  CLOUD_SCREENSHOT_ALT_ZH,
  DASHBOARD_ACCESS_NOTE_ZH,
  SELF_TEST_INTERVAL_ZH,
  appFeaturesZh,
  cloudGalleryLocalizedZh,
  monitoredItemsZh,
  monitoringStepsZh,
} from "@/lib/aed/monitoring-page-zh";
import {
  APP_NAME,
  APP_SCREENSHOTS,
  CLOUD_DEVICE_SCREENSHOT,
  CLOUD_GALLERY,
  CLOUD_SCREENSHOT,
  CLOUD_SNAPSHOT,
  DASHBOARD_ACCESS_NOTE,
  MONITORING_LEAD,
  MONITORING_PATH,
  SELF_TEST_INTERVAL,
  appFeatures,
  monitoredItems,
  monitoringSteps,
} from "@/lib/aed/monitoring-page";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { monitoring } = await getDictionary();
  const m = monitoring.meta;
  return {
    title: m.title,
    description: tpl(m.description, { interval: pick({ th: SELF_TEST_INTERVAL, en: SELF_TEST_INTERVAL_EN, zh: SELF_TEST_INTERVAL_ZH }, lang) }),
    alternates: alternatesFor(MONITORING_PATH, lang),
    openGraph: {
      title: m.ogTitle,
      description: m.ogDescription,
      url: localizePath(MONITORING_PATH, lang),
      images: [{ url: CLOUD_SCREENSHOT.src, width: CLOUD_SCREENSHOT.width, height: CLOUD_SCREENSHOT.height }],
      type: "website",
    },
    ...robotsFor(lang),
  };
}

function SnapshotBadge({ text }: { text: string }) {
  return (
    <span className="rounded bg-amber-300 px-2 py-0.5 text-[11px] font-bold text-amber-950">
      {text}
    </span>
  );
}

function englishFdaLine(): string {
  const r = PRIMEDIC_REGULATORY;
  return `Thai FDA reg. ${r.fda}${r.fdaValidUntil ? ` (valid until ${formatDate(r.fdaValidUntil, "en")})` : ""}`;
}

function chineseFdaLine(): string {
  const r = PRIMEDIC_REGULATORY;
  return `泰国FDA注册号${r.fda}${r.fdaValidUntil ? `（有效期至${formatDate(r.fdaValidUntil, "zh")}）` : ""}`;
}

export default async function MonitoringPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const miniFormDict = dict.quote.mini;
  const d = dict.monitoring;
  const translated = lang !== "th";
  const L = (path: string) => localizePath(path, lang);
  const reg = dict.common.regulatory;
  const snapshotDate = translated ? formatDate(CLOUD_SNAPSHOT.date, lang) : thaiDate(CLOUD_SNAPSHOT.date, "long");
  const badge = tpl(d.snapshotBadge, { date: snapshotDate });
  const steps = pick({ th: monitoringSteps, en: monitoringStepsEn, zh: monitoringStepsZh }, lang);
  const items = pick({ th: monitoredItems, en: monitoredItemsEn, zh: monitoredItemsZh }, lang);
  const appName = pick<string>({ th: APP_NAME, en: APP_NAME_EN, zh: APP_NAME }, lang);
  const features = pick({ th: appFeatures, en: appFeaturesEn, zh: appFeaturesZh }, lang);
  const gallery = lang === "zh" ? cloudGalleryLocalizedZh() : lang === "en" ? cloudGalleryLocalized() : CLOUD_GALLERY;
  const accessNote = pick({ th: DASHBOARD_ACCESS_NOTE, en: DASHBOARD_ACCESS_NOTE_EN, zh: DASHBOARD_ACCESS_NOTE_ZH }, lang);
  const stats = [
    { label: d.stats.total, value: CLOUD_SNAPSHOT.total, tone: "text-[#182923]" },
    { label: d.stats.normal, value: CLOUD_SNAPSHOT.normal, tone: "text-[#2f7a4c]" },
    { label: d.stats.alert, value: CLOUD_SNAPSHOT.alert, tone: "text-[#c6503c]" },
  ];

  return (
    <MarketPage>
      <BreadcrumbStructuredData
        items={[
          { name: d.breadcrumb.home, path: L("/") },
          { name: d.breadcrumb.rental, path: L("/aed/rental") },
          { name: d.breadcrumb.monitoring, path: L(MONITORING_PATH) },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#182822] text-white">
        <div className="market-container py-12 md:py-16">
          <p className="market-eyebrow">{d.hero.eyebrow}</p>
          <h1 className="m-0 max-w-3xl text-[clamp(30px,4.6vw,56px)] font-extrabold leading-[1.2] tracking-[-0.04em]">
            {d.hero.title1}
            <br />
            {d.hero.title2}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.85] text-[#e3e9e3]">
            {d.hero.description}
          </p>
          <div className="market-actions mt-6">
            <a href="#how" data-cta="monitoring_hero_how" className="market-button market-button-primary">
              {d.hero.how}<span aria-hidden="true">↓</span>
            </a>
            <a href="#screens" data-cta="monitoring_hero_screens" className="market-button market-button-outline">
              {d.hero.screens}<span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section id="how" className="market-section scroll-mt-4" aria-labelledby="how-title">
        <div className="market-container">
          <p className="market-eyebrow !text-[#c6503c]">{d.how.eyebrow}</p>
          <h2 id="how-title" className="m-0 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-tight tracking-[-0.04em]">
            {d.how.title}
          </h2>
          <ol className="m-0 mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border border-[var(--m-line)] bg-white p-5">
                <span className="text-sm font-extrabold text-[#eb624b]">{String(i + 1).padStart(2, "0")}</span>
                <b className="mt-2 block text-base">{s.title}</b>
                <p className="m-0 mt-2 text-sm leading-relaxed text-[var(--m-muted)]">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Real screens ─────────────────────────────────────────────────── */}
      <section id="screens" className="market-section market-section-cream scroll-mt-4" aria-labelledby="screens-title">
        <div className="market-container">
          <div className="max-w-3xl">
            <p className="market-eyebrow !text-[#c6503c]">{d.screens.eyebrow}</p>
            <h2 id="screens-title" className="m-0 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-tight tracking-[-0.04em]">
              {d.screens.title}
            </h2>
            <p className="market-muted mt-4">
              {d.screens.description}
            </p>
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
            <figure className="m-0 border border-[var(--m-line)] bg-white" data-testid="cloud-snapshot">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#182721] px-4 py-3 text-white">
                <span className="text-sm font-bold">{d.screens.mapTitle}</span>
                <SnapshotBadge text={badge} />
              </div>
              <Image
                src={CLOUD_SCREENSHOT.src}
                width={CLOUD_SCREENSHOT.width}
                height={CLOUD_SCREENSHOT.height}
                alt={pick({ th: CLOUD_SCREENSHOT.alt, en: CLOUD_SCREENSHOT_ALT_EN, zh: CLOUD_SCREENSHOT_ALT_ZH }, lang)}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="grid grid-cols-3 divide-x divide-[var(--m-line)] border-t border-[var(--m-line)]">
                {stats.map((s) => (
                  <div key={s.label} className="px-2 py-5 text-center sm:px-4">
                    <div className={`text-3xl font-extrabold sm:text-4xl ${s.tone}`}>{s.value}</div>
                    <div className="mt-1 text-[11px] leading-tight text-[var(--m-muted)] sm:text-xs">{s.label}</div>
                  </div>
                ))}
              </div>
              <figcaption className="border-t border-[var(--m-line)] px-4 py-3 text-[11px] leading-relaxed text-[var(--m-muted)]">
                {d.screens.mapCaption}
              </figcaption>
            </figure>

            <figure className="m-0 border border-[var(--m-line)] bg-white" data-testid="cloud-device">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#182721] px-4 py-3 text-white">
                <span className="text-sm font-bold">{d.screens.deviceTitle}</span>
                <SnapshotBadge text={badge} />
              </div>
              <Image
                src={CLOUD_DEVICE_SCREENSHOT.src}
                width={CLOUD_DEVICE_SCREENSHOT.width}
                height={CLOUD_DEVICE_SCREENSHOT.height}
                alt={pick({ th: CLOUD_DEVICE_SCREENSHOT.alt, en: CLOUD_DEVICE_SCREENSHOT_ALT_EN, zh: CLOUD_DEVICE_SCREENSHOT_ALT_ZH }, lang)}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 38vw"
              />
              <figcaption className="border-t border-[var(--m-line)] px-4 py-3 text-[11px] leading-relaxed text-[var(--m-muted)]">
                {d.screens.deviceCaption}
              </figcaption>
            </figure>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2" data-testid="cloud-gallery">
            {gallery.map((g) => (
              <figure key={g.src} className="m-0 border border-[var(--m-line)] bg-white">
                <Image src={g.src} width={g.width} height={g.height} alt={g.alt} className="h-auto w-full" sizes="(max-width: 768px) 100vw, 50vw" />
                <figcaption className="border-t border-[var(--m-line)] px-4 py-2 text-xs text-[var(--m-muted)]">
                  {g.caption} · {tpl(d.screens.gallerySnapshot, { date: snapshotDate })}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── What gets checked ───────────────────────────────────────────── */}
      <section className="market-section" aria-labelledby="items-title">
        <div className="market-container grid items-start gap-10 md:grid-cols-2">
          <div>
            <p className="market-eyebrow !text-[#c6503c]">{d.items.eyebrow}</p>
            <h2 id="items-title" className="m-0 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-tight tracking-[-0.04em]">
              {d.items.title}
            </h2>
            <p className="market-muted mt-4">
              {d.items.description}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[var(--m-muted)]">{accessNote}</p>
          </div>
          <ul className="m-0 grid list-none gap-3 p-0">
            {items.map((m) => (
              <li key={m.title} className="border border-[var(--m-line)] p-4">
                <b className="block text-sm">{m.title}</b>
                <span className="text-sm text-[var(--m-muted)]">{m.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Mobile app ───────────────────────────────────────────────────── */}
      <section className="market-section market-section-cream" aria-labelledby="app-title" data-testid="app-section">
        <div className="market-container">
          <div className="max-w-3xl">
            <p className="market-eyebrow !text-[#c6503c]">{tpl(d.app.eyebrow, { app: appName })}</p>
            <h2 id="app-title" className="m-0 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-tight tracking-[-0.04em]">
              {d.app.title}
            </h2>
            <p className="market-muted mt-4">
              {tpl(d.app.description, { app: appName })}
            </p>
          </div>
          <div className={`mt-8 grid items-start gap-6 ${APP_SCREENSHOTS.length ? "lg:grid-cols-[1fr_1fr]" : ""}`}>
            <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f.title} className="border border-[var(--m-line)] bg-white p-4">
                  <b className="block text-sm">{f.title}</b>
                  <span className="text-sm text-[var(--m-muted)]">{f.desc}</span>
                </li>
              ))}
            </ul>
            {APP_SCREENSHOTS.length > 0 && (
              <div className="grid grid-cols-2 gap-4">
                {APP_SCREENSHOTS.map((a) => (
                  <Image key={a.src} src={a.src} width={a.width} height={a.height} alt={a.alt} className="h-auto w-full border border-[var(--m-line)]" sizes="(max-width: 1024px) 50vw, 25vw" />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────────────────── */}
      <section className="market-section" aria-labelledby="contact-title">
        <div className="market-container grid items-start gap-10 md:grid-cols-2">
          <div>
            <h2 id="contact-title" className="m-0 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-tight tracking-[-0.04em]">
              {d.contact.title}
            </h2>
            <p className="market-muted mt-4">
              {d.contact.pre}
              <Link href={L("/aed/rental")} className="underline">{d.contact.rentalLink}</Link>
              {d.contact.mid}
              <Link href={L("/aed/subscription")} className="underline">{d.contact.careLink}</Link>
              {d.contact.post}
            </p>
            <div className="market-actions mt-6">
              <a
                href={LINE_OA}
                target="_blank"
                rel="noopener noreferrer"
                data-line-cta="monitoring_line"
                data-product="yuwell-gps"
                className="market-button market-button-primary !bg-[#06C755] hover:!bg-[#05a847]"
              >
                {tpl(d.contact.line, { id: LINE_DISPLAY_ID })}<span aria-hidden="true">↗</span>
              </a>
              <a href={PHONE_HREF} data-cta="tel_monitoring" className="text-sm font-bold text-[#326344] underline underline-offset-4">
                {tpl(d.contact.phone, { phone: PHONE_DISPLAY })}
              </a>
            </div>
          </div>
          <MiniLeadForm t={miniFormDict}
            theme="light"
            variant={MONITORING_LEAD.variant}
            source={MONITORING_LEAD.source}
            productId={MONITORING_LEAD.productId}
            askCompany
            messageTag="[ระบบตรวจเครื่องออนไลน์] ขอให้ทีมงานพาดูระบบ"
            title={d.form.title}
            subtitle={d.form.subtitle}
            submitLabel={d.form.submit}
          />
        </div>
      </section>

      {/* ── Regulatory footnote ──────────────────────────────────────────── */}
      <section className="border-t border-[var(--m-line)] py-8">
        <div className="market-container text-[11px] leading-relaxed text-[var(--m-muted)]">
          {PRIMEDIC_REGULATORY.published ? (
            <p className="m-0">
              {tpl(d.footnote.device, {
                fda: lang === "zh" ? chineseFdaLine() : translated ? englishFdaLine() : fdaLine(PRIMEDIC_REGULATORY),
                importer: translated ? reg.importer : (PRIMEDIC_REGULATORY.importer ?? ""),
                licence: translated ? jiaaedAdLicences(reg) : jiaaedAdLicenseLine(),
              })}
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
