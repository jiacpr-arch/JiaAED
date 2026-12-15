import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/app/globals.css";
import "@/app/market.css";
import { CookieConsent } from "@/app/components/CookieConsent";
import { LineClickTracker } from "@/app/components/LineClickTracker";
import { StructuredData } from "@/app/components/StructuredData";
import { WebChat } from "@/app/components/WebChat";
import { FloatingLineButton } from "@/app/components/FloatingLineButton";
import { MobileContactBar } from "@/app/components/MobileContactBar";
import { PublicOnly } from "@/app/components/PublicOnly";
import { ScrollDepthTracker } from "@/app/components/ScrollDepthTracker";
import { ZhFont } from "@/app/components/zh-font/ZhFont";
import { PRIMEDIC_REGULATORY } from "@/lib/aed/regulatory";
import { LOCALE_META, defaultLocale, hasLocale, isPublished, localizePath, locales, type Locale } from "@/lib/i18n/config";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import type { Dictionary } from "@/lib/i18n/dictionaries/th";

// Thai body font — the previous Arial fallback rendered Thai text cramped and
// was a big reason the site felt like a wall of text. Its "latin" subset also
// covers English, so no second (Geist) font is preloaded on every page.
const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://jiaaed.com";

// The proxy only ever hands this layout a known locale, so an unknown value can
// only come from Next's internal 404 rendering (which may render the layout
// without a `lang`). Fall back to Thai there rather than calling notFound()
// from inside the layout.
async function resolveLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  return hasLocale(lang) ? lang : defaultLocale;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Thai (the default, unprefixed) metadata is byte-identical to the previous
// static `metadata` export; English gets equivalents from its dictionary.
// Explicit prop types: CI runs `tsc` before `next build`, so the generated
// global LayoutProps helper does not exist yet there.
type LangParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = (await getDictionaryFor(lang)).meta;
  const url = lang === defaultLocale ? SITE_URL : `${SITE_URL}${localizePath("/", lang)}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      // ~60 chars — longer titles get truncated in Google results
      default: t.titleDefault,
      template: t.titleTemplate,
    },
    description:
      t.description +
      (PRIMEDIC_REGULATORY.published && PRIMEDIC_REGULATORY.fda ? t.fdaSuffix(PRIMEDIC_REGULATORY.fda) : ""),
    keywords: t.keywords,
    authors: [{ name: t.authorName }],
    openGraph: {
      type: "website",
      locale: LOCALE_META[lang].ogLocale,
      url,
      siteName: "JiaAED",
      title: t.ogTitle,
      description: t.ogDescription,
      images: [
        {
          // 1200x630 banner made for link previews — the portrait product shot
          // that used to sit here got cropped to nothing in LINE/Facebook cards.
          url: "/images/og-cover.png",
          width: 1200,
          height: 630,
          alt: t.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.ogTitle,
      description: t.twitterDescription,
      images: ["/images/og-cover.png"],
    },
    // Unpublished locales (English, Chinese: not translated yet) stay out of the index (see PUBLISHED).
    // hreflang alternates are emitted per page via alternatesFor() — not here,
    // because a layout-level alternates would leak onto pages without their own.
    robots: !isPublished(lang) ? { index: false, follow: true } : { index: true, follow: true },
  };
}

// fab:false — the footer's cookie-settings button reopens settings; no extra floating button.
// Thai keeps the exact config it always had (the script's built-in Thai strings); other locales add
// `strings` (and a localized policy link, e.g. /en/privacy, /zh/privacy) so every label the script renders
// is translated (Chinese uses the English strings from its dictionary until translated).
function consentConfig(lang: Locale, cookie: Dictionary["common"]["cookie"], strings: Dictionary["common"]["consent"]) {
  const text = cookie.compactText.replace(/'/g, "\\'");
  const base = `window.JIA_CONSENT={color:'#eb624b',onColor:'#ffffff',simple:true,compact:true,fab:false,bannerBottom:84,policyUrl:'${localizePath("/privacy", lang)}',compactText:'${text}'`;
  return lang === defaultLocale ? `${base}};` : `${base},strings:${JSON.stringify(strings)}};`;
}

export default async function RootLayout({
  children,
  params,
}: LangParams & { children: React.ReactNode }) {
  const lang = await resolveLang(params);
  const { common, chat } = await getDictionaryFor(lang);
  return (
    <html lang={LOCALE_META[lang].htmlLang}>
      <head>
        {/* Shared JIA cookie consent (PDPA) — one compact bar on every JIA site.
            Loaded synchronously so Consent Mode defaults land before any tag;
            CookieConsent mirrors the choice and gates the trackers. */}
        <script dangerouslySetInnerHTML={{ __html: consentConfig(lang, common.cookie, common.consent) }} />
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- consent defaults must land before tags */}
        <script src="/jia-consent.js" />
        <StructuredData lang={lang} />
      </head>
      <body
        className={`${notoSansThai.variable} antialiased`}
      >
        {/* Simplified Chinese font (Noto Sans SC): code-split so its CSS is linked on /zh only. */}
        {lang === "zh" && <ZhFont />}
        {/* PDPA: trackers (gtag / Meta Pixel / PostHog) live behind the consent gate */}
        <CookieConsent />
        <LineClickTracker t={common.lineModal} />
        <ScrollDepthTracker />
        {children}
        <PublicOnly>
          <MobileContactBar t={common.mobileBar} />
          <WebChat t={chat} />
          <FloatingLineButton t={common.floatingLine} />
        </PublicOnly>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
