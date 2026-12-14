import { MarketPage } from "@/app/components/MarketShell";
import { LocaleLink } from "./LocaleLink";
import { LINE_OA, LINE_DISPLAY_ID } from "@/lib/aed/line";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { tpl } from "@/lib/i18n/format";

// Branded 404 — before this, dead links landed on Next's bare white default
// with no nav and no way back into the site.
export async function NotFoundContent({ lang }: { lang?: Locale } = {}) {
  const { common } = await getDictionary(lang);
  const t = common.notFound;
  return (
    <MarketPage lang={lang}>
      <div className="market-content">


      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-lg text-center">
          <div className="text-7xl mb-6">🔍</div>
          <p className="text-yellow-400 font-black text-6xl mb-3">404</p>
          <h1 className="text-2xl md:text-3xl font-black mb-3">{t.title}</h1>
          <p className="text-gray-400 mb-8">
            {t.text}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <LocaleLink
              href="/"
              className="inline-block bg-yellow-400 text-yellow-950 font-bold px-8 py-3.5 rounded-full hover:bg-yellow-300 transition-colors"
            >
              {t.home}
            </LocaleLink>
            <a
              href={LINE_OA}
              target="_blank"
              rel="noopener noreferrer"
              data-line-cta="not_found"
              className="inline-block bg-[#06C755] text-white font-bold px-8 py-3.5 rounded-full hover:bg-[#05a847] transition-colors"
            >
              {tpl(t.line, { id: LINE_DISPLAY_ID })}
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-10 text-sm text-gray-500">
            <LocaleLink href="/aed/packages" className="hover:text-yellow-400 transition-colors">{t.packages}</LocaleLink>
            <LocaleLink href="/aed/rental" className="hover:text-yellow-400 transition-colors">{t.rental}</LocaleLink>
            <LocaleLink href="/training" className="hover:text-yellow-400 transition-colors">{t.training}</LocaleLink>
            <LocaleLink href="/docs" className="hover:text-yellow-400 transition-colors">{t.docs}</LocaleLink>
          </div>
        </div>
      </div>


          </div>
    </MarketPage>
  );
}
