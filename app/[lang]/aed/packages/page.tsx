import { MarketPage, MarketHero, MarketButton } from "@/app/components/MarketShell";
import type { Metadata } from "next";
import { dashboardImage } from "@/lib/aed/gps";
import Link from "next/link";
import { SectionHeading } from "@/app/components/SectionHeading";
import { PackageCard } from "@/app/components/PackageCard";
import { FaqAccordion } from "@/app/components/FaqAccordion";
import { RentVsBuyTable } from "@/app/components/RentVsBuyTable";
import { PriceViewTracker } from "@/app/components/PriceViewTracker";
import { MiniLeadForm } from "@/app/components/MiniLeadForm";
import { PromoBanner } from "@/app/components/PromoBanner";
import { PhotoStrip } from "@/app/components/PhotoStrip";
import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { acquisitionPackages } from "@/lib/aed/packages";
import { SURVIVOR_REWARD_ENABLED, survivorReward } from "@/lib/aed/promotion";
import { LINE_OA, LINE_DISPLAY_ID } from "@/lib/aed/line";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { LOCALE_META, defaultLocale, localizePath } from "@/lib/i18n/config";
import { tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";
import { packageFaqs } from "@/lib/i18n/products";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const m = (await getDictionary()).packages.meta.packages;
  return {
    title: m.title,
    description: m.description,
    alternates: alternatesFor("/aed/packages", lang),
    ...robotsFor(lang),
    // A page-level openGraph replaces the layout's, so it keeps its own image (as the Thai page always did).
    openGraph: {
      title: m.ogTitle,
      description: m.ogDescription,
      url: localizePath("/aed/packages", lang),
      images: ["/images/og-cover.png"],
      type: "website",
      ...(lang !== defaultLocale ? { locale: LOCALE_META[lang].ogLocale, siteName: "JiaAED" } : {}),
    },
  };
}

export default async function PackagesPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const { packages, products, common } = dict;
  const t = packages.page;
  const L = (path: string) => localizePath(path, lang);
  const photoSrc = ["/images/training-bls-3.jpg", "/images/yuwell-gps-aed.webp", dashboardImage];
  return (
    <MarketPage>
      <MarketHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={t.hero.description}><MarketButton href="/quote" lineCta="inner_hero_quote">{products.shared.askQuote}</MarketButton><MarketButton href="/aed" secondary>{t.hero.ctaCompare}</MarketButton></MarketHero>
      <div className="market-content">
      <BreadcrumbStructuredData
        items={[
          { name: products.shared.home, path: L("/") },
          { name: t.breadcrumb, path: L("/aed/packages") },
        ]}
      />

      <section className="max-w-6xl mx-auto px-4 py-10">

        <PriceViewTracker targetId="packages-price" />
        <p className="text-center text-gray-500 text-sm mt-6 mb-6">{t.priceNote}</p>
        <div id="packages-price" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {acquisitionPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
        <p className="text-center text-gray-600 text-xs mt-4">
          {t.footnote}
        </p>
      </section>

      {/* ฿10,000 survivor-reward promotion */}
      {SURVIVOR_REWARD_ENABLED && (
        <section className="max-w-6xl mx-auto px-4 py-4">
          <PromoBanner promo={survivorReward} />
        </section>
      )}

      {/* Rent vs buy */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <SectionHeading title={t.rentVsBuyTitle} />
        <div className="mt-6">
          <RentVsBuyTable />
        </div>
        <div className="text-center mt-6">
          <Link
            href={L("/aed/subscription")}
            className="inline-block bg-yellow-400/10 text-yellow-400 font-bold px-6 py-3 rounded-full border border-yellow-400/30 hover:bg-yellow-400/20"
          >
            {t.careLink}
          </Link>
        </div>
      </section>

      {/* What the packages offer — shown in photos, not another list. Inclusion
          differs per package/tier (see the cards + FAQ), so no "every package" claims. */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <PhotoStrip
          heightClass="h-44 md:h-56"
          photos={t.photos.map((p, i) => ({ src: photoSrc[i], alt: p.alt, caption: p.caption }))}
        />
      </section>

      {/* Equipment details */}
      <section className="max-w-3xl mx-auto px-4 py-6">
        <SectionHeading title={t.equipment.title} subtitle={t.equipment.subtitle} />
        <p className="text-center mt-3 text-sm"><Link href={L("/aed/compare")} className="text-yellow-400 hover:text-yellow-300 font-semibold">{t.equipment.link}</Link></p>
      </section>


      {/* Lead form */}
      <section className="max-w-2xl mx-auto px-4 py-6">
        <SectionHeading title={t.lead.title} subtitle={t.lead.subtitle} />
        <div className="mt-6">
          <MiniLeadForm t={dict.quote.mini} variant="packages_mini" />
        </div>
        <p className="text-center text-gray-500 text-sm mt-4">
          {t.lead.fullQuestion}{" "}
          <Link href={L("/quote")} className="text-yellow-400 hover:text-yellow-300 font-medium">
            {t.lead.fullLink}
          </Link>
        </p>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <SectionHeading title={packages.faq.title} />
        <div className="mt-6">
          <FaqAccordion categories={packageFaqs(packages, products.shared, common.catalog, lang)} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center py-10 px-4">
        <p className="text-gray-400 text-sm mb-4">{t.final.text}</p>
        <a
          href={LINE_OA}
          target="_blank"
          rel="noopener noreferrer"
          data-line-cta="packages_footer"
          className="inline-block bg-[#06C755] text-white font-bold text-lg px-10 py-4 rounded-full hover:bg-[#05a847] shadow-2xl shadow-[#06C755]/40"
        >
          {tpl(t.final.line, { id: LINE_DISPLAY_ID })}
        </a>
      </section>

      </div>
    </MarketPage>
  );
}
