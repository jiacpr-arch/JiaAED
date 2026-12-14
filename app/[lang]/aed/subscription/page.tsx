import { pick } from "@/lib/i18n/pick";
import { MarketPage, MarketHero, MarketButton } from "@/app/components/MarketShell";
import type { Metadata } from "next";
import Image from "next/image";
import { CLOUD_DEVICE_SCREENSHOT, CLOUD_SNAPSHOT } from "@/lib/aed/monitoring-page";
import Link from "next/link";
import { SectionHeading } from "@/app/components/SectionHeading";
import { FeatureMatrix } from "@/app/components/FeatureMatrix";
import { RentVsBuyTableLocalized } from "@/app/components/RentVsBuyTableLocalized";
import { GpsBundleSection } from "@/app/components/GpsBundleSection";
import { CloudDashboardSection } from "@/app/components/CloudDashboardSection";
import { FaqAccordion } from "@/app/components/FaqAccordion";
import { MiniLeadForm } from "@/app/components/MiniLeadForm";
import { PriceViewTracker } from "@/app/components/PriceViewTracker";
import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { subscriptionFaqCategories } from "@/lib/aed/faqs";
import { SAFETY_CARE_DEPOSIT } from "@/lib/aed/packages";
import { rentVsBuy, subscriptionMatrix, subscriptionTiers, tiersWith } from "@/lib/aed/subscription";
import { RENTAL_PRICES } from "@/lib/aed/rental-prices";
import { subscriptionFaqCategoriesEn, subscriptionMatrixEn, subscriptionTierEn, rentVsBuyEn } from "@/lib/aed/rental-en";
import { subscriptionFaqCategoriesZh, subscriptionMatrixZh, subscriptionTierZh, rentVsBuyZh } from "@/lib/aed/rental-zh";
import { dashboardFeatures, gpsFeatures } from "@/lib/aed/gps";
import { dashboardFeaturesEn, gpsFeaturesEn } from "@/lib/aed/gps-en";
import { dashboardFeaturesZh, gpsFeaturesZh } from "@/lib/aed/gps-zh";
import { CLOUD_DEVICE_SCREENSHOT_ALT_EN, CLOUD_SCREENSHOT_ALT_EN } from "@/lib/aed/monitoring-page-en";
import { CLOUD_DEVICE_SCREENSHOT_ALT_ZH, CLOUD_SCREENSHOT_ALT_ZH } from "@/lib/aed/monitoring-page-zh";
import { CLOUD_SCREENSHOT } from "@/lib/aed/monitoring-page";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { formatDate, money, tpl } from "@/lib/i18n/format";
import { thaiDate } from "@/lib/aed/regulatory";

export const revalidate = 3600;

import { LINE_OA } from "@/lib/aed/line";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { rental } = await getDictionary();
  const m = rental.subscription.meta;
  return {
    title: tpl(m.title, { price: money(subscriptionTiers[0].pricePerMonth, lang) }),
    description: m.description,
    alternates: alternatesFor("/aed/subscription", lang),
    openGraph: {
      title: m.ogTitle,
      description: m.ogDescription,
      url: localizePath("/aed/subscription", lang),
      images: ["/images/og-cover.png"],
      type: "website",
    },
    ...robotsFor(lang),
  };
}

export default async function SubscriptionPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const d = dict.rental.subscription;
  const miniFormDict = dict.quote.mini;
  const L = (path: string) => localizePath(path, lang);
  const thb = (n: number) => money(n, lang);
  const tierCopy = pick<Record<string, Partial<(typeof subscriptionTiers)[number]>>>({ th: {}, en: subscriptionTierEn, zh: subscriptionTierZh }, lang);
  const tiers = subscriptionTiers.map((t) => ({ ...t, ...tierCopy[t.id] }));
  const matrix = pick({ th: subscriptionMatrix, en: subscriptionMatrixEn, zh: subscriptionMatrixZh }, lang);
  const snapshotDate = lang === "th" ? thaiDate(CLOUD_SNAPSHOT.date, "long") : formatDate(CLOUD_SNAPSHOT.date, lang);
  return (
    <MarketPage>
      <MarketHero eyebrow={d.hero.eyebrow} title={d.hero.title} description={d.hero.description}><MarketButton href="/quote" lineCta="inner_hero_quote">{d.hero.quote}</MarketButton><MarketButton href="/aed" secondary>{d.hero.compare}</MarketButton></MarketHero>
      <div className="market-content">
      <BreadcrumbStructuredData
        items={[
          { name: d.breadcrumb.home, path: L("/") },
          { name: d.breadcrumb.subscription, path: L("/aed/subscription") },
        ]}
      />



      <section className="max-w-6xl mx-auto px-4 py-10">

        {/* GPS AED + Cloud Dashboard flyer + the 4 things the service actually does */}
        <div className="mt-8 grid md:grid-cols-2 gap-8 items-center">
          {/* Real PRIMEDIC CLOUD screen (blurred) — replaced the flyer whose
              dashboard mock-up showed made-up 24/20/3/1 figures. */}
          <figure className="m-0 rounded-2xl overflow-hidden border border-gray-800 bg-white">
            <Image
              src={CLOUD_DEVICE_SCREENSHOT.src}
              alt={pick({ th: CLOUD_DEVICE_SCREENSHOT.alt, en: CLOUD_DEVICE_SCREENSHOT_ALT_EN, zh: CLOUD_DEVICE_SCREENSHOT_ALT_ZH }, lang)}
              width={CLOUD_DEVICE_SCREENSHOT.width}
              height={CLOUD_DEVICE_SCREENSHOT.height}
              className="w-full h-auto"
              priority
            />
            <figcaption className="bg-gray-900 px-4 py-2 text-[11px] text-gray-400">
              {d.figcaption}
              <Link href={L("/aed/monitoring")} className="underline">{d.figcaptionLink}</Link>
            </figcaption>
          </figure>
          <div className="space-y-3">
            {d.benefits.map((b, i) => (
              <div key={b.title} className="flex items-start gap-3 rounded-2xl border border-gray-800 bg-gray-900 p-4">
                <span className="text-2xl leading-none mt-0.5">{b.icon}</span>
                <div>
                  <div className="font-bold text-white">{b.title}</div>
                  <div className="text-sm text-gray-400 mt-0.5">{i === 0 ? tpl(b.desc, { tiers: tiersWith("HeartSave Y8 GPS ติดตามตำแหน่ง") }) : b.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <PriceViewTracker targetId="subscription-price" />
        <div id="subscription-price" className="mt-8">
          <FeatureMatrix tiers={tiers} matrix={matrix} labels={{ item: d.matrix.colItem, perMonth: d.matrix.perMonth, choose: d.matrix.choose }} money={thb} />
        </div>
        <p className="text-center text-gray-600 text-xs mt-4">
          {tpl(d.priceNote, { annual: thb(RENTAL_PRICES.annual), monthly: thb(subscriptionTiers[0].pricePerMonth), deposit: thb(SAFETY_CARE_DEPOSIT) })}
        </p>
      </section>

      {/* GPS */}
      <div className="py-6">
        <GpsBundleSection features={pick({ th: gpsFeatures, en: gpsFeaturesEn, zh: gpsFeaturesZh }, lang)} copy={d.gps} />
      </div>

      {/* Cloud dashboard */}
      <div className="py-6">
        <CloudDashboardSection
          features={pick({ th: dashboardFeatures, en: dashboardFeaturesEn, zh: dashboardFeaturesZh }, lang)}
          copy={d.cloud}
          monitoringHref={L("/aed/monitoring")}
          shotAlt={pick({ th: CLOUD_SCREENSHOT.alt, en: CLOUD_SCREENSHOT_ALT_EN, zh: CLOUD_SCREENSHOT_ALT_ZH }, lang)}
          caption={tpl(d.cloud.caption, { date: snapshotDate })}
        />
      </div>

      {/* Rent vs buy */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <SectionHeading
          title={d.rentVsBuy.title}
        />
        <div className="mt-6">
          <RentVsBuyTableLocalized
            rows={pick({ th: rentVsBuy, en: rentVsBuyEn, zh: rentVsBuyZh }, lang)}
            labels={{ dimension: d.rentVsBuy.colDimension, rent: d.rentVsBuy.colRent, buy: d.rentVsBuy.colBuy, rentShort: d.rentVsBuy.rentLabel, buyShort: d.rentVsBuy.buyLabel }}
          />
        </div>
        <div className="text-center mt-6">
          <Link
            href={L("/aed/packages")}
            className="inline-block bg-yellow-400/10 text-yellow-400 font-bold px-6 py-3 rounded-full border border-yellow-400/30 hover:bg-yellow-400/20"
          >
            {d.rentVsBuy.cta}
          </Link>
        </div>
      </section>


      {/* Lead form */}
      <section className="max-w-2xl mx-auto px-4 py-10">
        <SectionHeading title={d.form.title} subtitle={d.form.subtitle} />
        <div className="mt-6">
          <MiniLeadForm t={miniFormDict} variant="subscription_mini" />
        </div>
        <p className="text-center text-gray-500 text-sm mt-4">
          {d.form.morePre}
          <Link href={L("/quote")} className="text-yellow-400 hover:text-yellow-300 font-medium">
            {d.form.moreLink}
          </Link>
        </p>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <SectionHeading title={d.faqTitle} />
        <div className="mt-6">
          <FaqAccordion categories={pick({ th: subscriptionFaqCategories, en: subscriptionFaqCategoriesEn, zh: subscriptionFaqCategoriesZh }, lang)} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center py-10 px-4">
        <p className="text-gray-400 text-sm mb-4">{d.finalCta.text}</p>
        <a
          href={LINE_OA}
          target="_blank"
          rel="noopener noreferrer"
          data-line-cta="subscription_footer"
          className="inline-block bg-[#06C755] text-white font-bold text-lg px-10 py-4 rounded-full hover:bg-[#05a847] shadow-2xl shadow-[#06C755]/40"
        >
          {d.finalCta.button}
        </a>
      </section>

      </div>
    </MarketPage>
  );
}
