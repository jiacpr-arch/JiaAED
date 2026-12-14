"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { localeFromPathname, localizePath, type Locale } from "@/lib/i18n/config";

/** Current locale as seen in the browser URL (/en/... = English, otherwise Thai). */
export function useLocale(): Locale {
  return localeFromPathname(usePathname());
}

/** Prefix an internal path ("/aed") with the current locale; external/hash/mailto hrefs pass through. */
export function useLocalizedHref() {
  const lang = useLocale();
  return (href: string) => (href.startsWith("/") && !href.startsWith("//") ? localizePath(href, lang) : href);
}

/** next/link that keeps visitors inside the current language. */
export function LocaleLink({ href, ...props }: ComponentProps<typeof Link>) {
  const localize = useLocalizedHref();
  return <Link {...props} href={typeof href === "string" ? localize(href) : href} />;
}
