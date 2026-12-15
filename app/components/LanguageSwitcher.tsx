"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { LOCALE_META, localeFromPathname, localizePath, locales, stripLocale, type Locale } from "@/lib/i18n/config";

// Short label and native name per locale. Every locale in config gets an entry (a new locale must add one here).
const OPTION_TEXT: Record<Locale, { label: string; name: string }> = {
  th: { label: "TH", name: "ภาษาไทย" },
  en: { label: "EN", name: "English" },
  zh: { label: "中文", name: "简体中文" },
};
const OPTIONS = locales.map((lang) => ({ lang, ...OPTION_TEXT[lang], code: LOCALE_META[lang].htmlLang, hreflang: LOCALE_META[lang].hreflang }));

/** "TH | EN | 中文" switch linking to the same page (query string and #hash included) in each language. */
export function LanguageSwitcher({ className = "market-lang" }: { className?: string }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const current = localeFromPathname(pathname);
  const base = stripLocale(pathname);

  // location.search/hash are unknown during SSR, so they are added to the href after hydration
  // (no mismatch); the click handler below reads them fresh, so a left click is always exact.
  const [suffix, setSuffix] = useState("");
  useEffect(() => {
    const read = () => setSuffix(window.location.search + window.location.hash);
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [pathname]);

  function onClick(e: MouseEvent<HTMLAnchorElement>, lang: Locale) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    router.push(localizePath(base, lang) + window.location.search + window.location.hash);
  }

  return (
    <div className={className} role="group" aria-label="Language / ภาษา">
      {OPTIONS.map((o, i) => (
        <span key={o.lang}>
          {i > 0 && <i aria-hidden="true">|</i>}
          {o.lang === current ? (
            <b aria-current="true" lang={o.code} title={o.name}>{o.label}</b>
          ) : (
            <Link
              href={localizePath(base, o.lang) + suffix}
              hrefLang={o.hreflang}
              lang={o.code}
              title={o.name}
              prefetch={false}
              onClick={(e) => onClick(e, o.lang)}
            >
              {o.label}
            </Link>
          )}
        </span>
      ))}
    </div>
  );
}
