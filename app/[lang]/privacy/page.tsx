import { MarketPage } from "@/app/components/MarketShell";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/app/components/PageHero";
import { LINE_OA_ID } from "@/lib/aed/line";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { legal } = await getDictionary();
  return {
    title: legal.privacy.meta.title,
    description: legal.privacy.meta.description,
    alternates: alternatesFor("/privacy", lang),
    ...robotsFor(lang),
  };
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-bold text-white mt-10 mb-3">{children}</h2>;
}

export default async function PrivacyPage() {
  const lang = await getLocale();
  const t = (await getDictionary()).legal.privacy;
  // Translations show a "Thai prevails" notice and link back to the Thai original.
  const translated = lang !== "th";

  return (
    <MarketPage>
      <div className="market-content">

      <PageHero
        badge={t.badge}
        title={t.title}
        subtitle={tpl(t.subtitle, { date: t.updated })}
      />

      <section className="max-w-3xl mx-auto px-4 py-10">
        <div className="text-gray-300 text-sm leading-relaxed">
          {translated && (
            <p data-testid="english-notice" className="mb-6 rounded border border-yellow-400/40 bg-yellow-400/10 p-3 text-yellow-200">
              {t.notice}{" "}
              <Link href="/privacy" hrefLang="th" className="underline">{t.thaiOriginal}</Link>
            </p>
          )}
          <p>{t.intro}</p>

          <H2>{t.s1.title}</H2>
          <ul className="list-disc pl-5 space-y-2">
            {t.s1.items.map((it) => (
              <li key={it.label}>
                <strong className="text-white">{it.label}</strong> — {it.text}
              </li>
            ))}
          </ul>

          <H2>{t.s2.title}</H2>
          <ul className="list-disc pl-5 space-y-2">
            {t.s2.items.map((it) => <li key={it}>{it}</li>)}
          </ul>

          <H2>{t.s3.title}</H2>
          <p>{t.s3.lead}</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            {t.s3.items.map((it) => <li key={it}>{it}</li>)}
          </ul>
          <p className="text-gray-500 mt-2">{t.s3.note}</p>
          <p className="mt-2">{t.s3.para}</p>

          <H2>{t.s4.title}</H2>
          <p>{t.s4.text}</p>

          <H2>{t.s5.title}</H2>
          <p>{t.s5.text}</p>

          <H2>{t.s6.title}</H2>
          <p>{t.s6.text}</p>

          <H2>{t.s7.title}</H2>
          <ul className="list-disc pl-5 space-y-1">
            <li>{t.s7.controller}</li>
            <li>{tpl(t.s7.email, { email: "jiacpr@gmail.com" })}</li>
            <li>{tpl(t.s7.line, { id: LINE_OA_ID })}</li>
          </ul>

          <p className="mt-10 text-gray-500">{t.closing}</p>

          <p className="mt-6">
            <Link href={localizePath("/", lang)} className="text-yellow-400 hover:underline">{t.back}</Link>
          </p>
        </div>
      </section>

      </div>
    </MarketPage>
  );
}
