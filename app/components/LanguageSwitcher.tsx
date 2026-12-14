"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPathname, localizePath, stripLocale, type Locale } from "@/lib/i18n/config";

const OPTIONS: { lang: Locale; label: string; name: string }[] = [
  { lang: "th", label: "TH", name: "ภาษาไทย" },
  { lang: "en", label: "EN", name: "English" },
];

/** "TH | EN" toggle linking to the same page in the other language. */
export function LanguageSwitcher({ className = "market-lang" }: { className?: string }) {
  const pathname = usePathname() || "/";
  const current = localeFromPathname(pathname);
  const base = stripLocale(pathname);
  return (
    <div className={className} role="group" aria-label="Language / ภาษา">
      {OPTIONS.map((o, i) => (
        <span key={o.lang}>
          {i > 0 && <i aria-hidden="true">|</i>}
          {o.lang === current ? (
            <b aria-current="true" lang={o.lang} title={o.name}>{o.label}</b>
          ) : (
            <Link href={localizePath(base, o.lang)} hrefLang={o.lang} lang={o.lang} title={o.name} prefetch={false}>{o.label}</Link>
          )}
        </span>
      ))}
    </div>
  );
}
