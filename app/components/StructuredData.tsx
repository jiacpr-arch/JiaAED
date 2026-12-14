import { products } from "@/lib/aed/products";
import { listedPrimedicModels, yuwellGpsAed } from "@/lib/aed/primedic";
import { getFaqs, type FAQ } from "@/lib/aed/faqs";
import { PRIMEDIC_REGULATORY } from "@/lib/aed/regulatory";
import { LINE_OA } from "@/lib/aed/line";
import { jsonLd } from "@/lib/aed/json-ld";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { usesEnglishContent } from "@/lib/i18n/pick";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://jiaaed.com";
const BRAND = "JiaAED";
// Thai name, used by the article markup (phase-owned elsewhere); StructuredData reads the per-language name from the dictionary.
const ORG_NAME = "เจี่ยรักษา (JiaAED)";
const IN_LANGUAGE: Record<Locale, string> = { th: "th-TH", en: "en-US", zh: "zh-Hans" };
// Absolute URL of a site path in the page language.
const siteUrl = (path: string, lang: Locale) => `${SITE}${localizePath(path, lang) === "/" ? "" : localizePath(path, lang)}`;

/**
 * Site-wide JSON-LD (rendered from the root layout): Organization + WebSite
 * only (language-aware via `lang`). Product and FAQ markup must NOT be site-wide — Google flags rich
 * results whose content doesn't appear on the page — so those live in
 * `ProductStructuredData`, rendered only on pages that actually show them.
 */
export async function StructuredData({ lang = "th" }: { lang?: Locale } = {}) {
  const { common } = await getDictionaryFor(lang);
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: common.schema.orgName,
    alternateName: "JiaAED",
    url: SITE,
    logo: `${SITE}/images/jia-logo.webp`,
    // Distributor, not importer — Yuwell Medical (Thailand) is the registered
    // importer (see lib/aed/regulatory.ts).
    description: common.schema.orgDescription,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      availableLanguage: ["th", "en"],
      url: LINE_OA,
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "TH",
    },
    identifier: [
      // PRIMEDIC numbers are emitted only once the owner confirms them (published).
      // Amoul i7's own อย./ฆพ. identifier is no longer emitted here — it's
      // discontinued (Yuwell HeartSave Y2 replaced it, ก.ค. 2026).
      ...(PRIMEDIC_REGULATORY.published && PRIMEDIC_REGULATORY.fda
        ? [
            {
              "@type": "PropertyValue",
              name: common.schema.fdaIdentifier,
              value: PRIMEDIC_REGULATORY.fda,
            },
          ]
        : []),
      // ฆพ. emitted only when a real advertising-license number exists (never null).
      ...(PRIMEDIC_REGULATORY.published && PRIMEDIC_REGULATORY.adLicense
        ? [
            {
              "@type": "PropertyValue",
              name: common.schema.adIdentifier,
              value: PRIMEDIC_REGULATORY.adLicense,
            },
          ]
        : []),
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND,
    url: siteUrl("/", lang),
    inLanguage: IN_LANGUAGE[lang],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd([organization, website]) }}
    />
  );
}

/**
 * Product + FAQ JSON-LD — render only on pages whose visible content matches
 * (homepage shows every lineup and the FAQ section; /aed/primedic shows the
 * PRIMEDIC/Yuwell lineup).
 */
/**
 * FAQPage JSON-LD for a specific FAQ list — pass exactly the items the page
 * renders (same policy as above: markup must mirror visible content).
 */
export function FaqStructuredData({ items, lang = "th" }: { items: FAQ[]; lang?: Locale }) {
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: IN_LANGUAGE[lang],
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(faqPage) }}
    />
  );
}

/**
 * BreadcrumbList JSON-LD — helps search/AI engines understand where a page sits
 * in the site hierarchy. Pass paths relative to the site root (e.g. "/articles").
 */
export function BreadcrumbStructuredData({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.path}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }}
    />
  );
}

/**
 * Article JSON-LD for /articles/[slug] — datePublished/author/publisher are what
 * AI answer engines look for when deciding whether an article is citable.
 */
export function ArticleStructuredData({
  slug,
  title,
  description,
  publishedAt,
  image,
  lang = "th",
}: {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  image: string;
  lang?: Locale;
}) {
  const orgName = usesEnglishContent(lang) ? "Jia Raksa (JiaAED)" : ORG_NAME;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: `${SITE}${image}`,
    datePublished: publishedAt,
    inLanguage: IN_LANGUAGE[lang],
    mainEntityOfPage: siteUrl(`/articles/${slug}`, lang),
    author: { "@type": "Organization", name: orgName, url: SITE },
    publisher: {
      "@type": "Organization",
      name: orgName,
      url: SITE,
      logo: { "@type": "ImageObject", url: `${SITE}/images/jia-logo.webp` },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(article) }}
    />
  );
}

export async function ProductStructuredData({
  include = "all",
  lang = "th",
}: {
  include?: "all" | "primedic" | "homepage";
  lang?: Locale;
}) {
  const { common } = await getDictionaryFor(lang);
  const en = usesEnglishContent(lang);
  const modelText = (id: string, m: { summary: string; keyDiff: string; bestFor: string }) => {
    const e = common.catalog.models[id as keyof typeof common.catalog.models];
    return en && e ? e : m;
  };
  const productSchemas = products.map((p) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: `${p.description} ${p.features.join(" ")}`,
    image: `${SITE}/images/yuwell-y2-main.jpg`,
    brand: { "@type": "Brand", name: "Yuwell" },
    sku: p.id,
    category: "Medical Equipment / AED / Defibrillator",
    offers: {
      "@type": "Offer",
      url: `${siteUrl("/", lang)}#models`,
      priceCurrency: "THB",
      price: p.price,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: BRAND },
    },
  }));

  const primedicSchemas = [
    ...listedPrimedicModels.map((m) => ({
      "@context": "https://schema.org",
      "@type": "Product",
      name: m.name,
      description: `${modelText(m.id, m).summary} ${modelText(m.id, m).keyDiff} ${modelText(m.id, m).bestFor}`,
      image: `${SITE}${m.image}`,
      brand: { "@type": "Brand", name: m.id === "primedic-y2" ? "Yuwell" : "PRIMEDIC" },
      sku: m.id,
      category: "Medical Equipment / AED / Defibrillator",
      offers: {
        "@type": "Offer",
        url: siteUrl(m.id === "primedic-y2" ? "/aed/yuwell-y2" : "/aed/primedic", lang),
        priceCurrency: "THB",
        price: m.price,
        availability: "https://schema.org/InStock",
        seller: { "@type": "Organization", name: BRAND },
      },
    })),
    // Only while it has a published price — a Product without offers fails
    // Google's rich-result validation (price on request: see yuwellGpsAed).
    ...(yuwellGpsAed.price === null
      ? []
      : [
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: yuwellGpsAed.name,
            description: en
              ? `${common.catalog.gps.description} ${common.catalog.gps.features.join(" ")}`
              : `${yuwellGpsAed.description} ${yuwellGpsAed.features.join(" ")}`,
            image: `${SITE}${yuwellGpsAed.image}`,
            brand: { "@type": "Brand", name: "Yuwell" },
            sku: yuwellGpsAed.id,
            category: "Medical Equipment / AED / Defibrillator",
            offers: {
              "@type": "Offer",
              url: siteUrl("/aed/primedic", lang),
              priceCurrency: "THB",
              price: yuwellGpsAed.price,
              availability: "https://schema.org/InStock",
              seller: { "@type": "Organization", name: BRAND },
            },
          },
        ]),
  ];

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: IN_LANGUAGE[lang],
    mainEntity: getFaqs(lang).map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const blob = include === "homepage"
    ? primedicSchemas.slice(0, listedPrimedicModels.length)
    : include === "primedic"
      ? primedicSchemas
      : [faqPage, ...productSchemas, ...primedicSchemas];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(blob) }}
    />
  );
}
