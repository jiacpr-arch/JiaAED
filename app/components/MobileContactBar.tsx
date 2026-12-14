"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LINE_OA, LINE_DISPLAY_ID } from "@/lib/aed/line";
import { PHONE_HREF } from "@/lib/aed/contact";
import { stripLocale } from "@/lib/i18n/config";
import { tpl } from "@/lib/i18n/format";
import type { Dictionary } from "@/lib/i18n/dictionaries/th";

/**
 * Mobile-only sticky bottom bar: LINE (primary) + phone, one tap away on every
 * page. On mobile it replaces FloatingLineButton (hidden md:block there); the
 * WebChat bubble is lifted above this bar via bottom-20 md:bottom-5.
 *
 * Hidden until the visitor scrolls past most of the first screen: every hero
 * already carries its own LINE/phone CTAs, and stacking the bar on top of them
 * put 6–7 competing buttons in the first viewport.
 */
// Pages whose main goal is a quote request get "Request a quote" in place of the
// phone button (the phone stays in the page's own contact section).
const QUOTE_CTA_PATHS: Record<string, string> = { "/aed/gps-rental": "#quote" };

export function MobileContactBar({ t }: { t: Dictionary["common"]["mobileBar"] }) {
  const [shown, setShown] = useState(false);
  const quoteHref = QUOTE_CTA_PATHS[stripLocale(usePathname() ?? "")];

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      {/* Spacer so page content (footer) isn't hidden behind the fixed bar */}
      <div className="h-16 md:hidden" aria-hidden="true" />
      <div
        className={`fixed bottom-0 inset-x-0 z-40 md:hidden bg-gray-950/95 backdrop-blur border-t border-gray-800 pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ${
          shown ? "translate-y-0" : "translate-y-full"
        }`}
        aria-hidden={!shown}
        inert={!shown}
      >
        <div className="grid grid-cols-2 gap-2 px-3 py-2.5">
          <a
            href={LINE_OA}
            target="_blank"
            rel="noopener noreferrer"
            data-line-cta="mobile_sticky_bar"
            className="flex items-center justify-center gap-1.5 bg-[#06C755] text-white font-bold text-sm px-3 py-3 rounded-full hover:bg-[#05a847] transition-colors"
          >
            {tpl(t.line, { id: LINE_DISPLAY_ID })}
          </a>
          {quoteHref ? (
            <a
              href={quoteHref}
              data-cta="quote_mobile_sticky_bar"
              className="flex items-center justify-center gap-1.5 bg-[#f59e0b] text-[#0b2545] font-extrabold text-sm px-3 py-3 rounded-full"
            >
              {t.quote}
            </a>
          ) : (
            <a
              href={PHONE_HREF}
              data-cta="tel_mobile_sticky_bar"
              className="flex items-center justify-center gap-1.5 border border-gray-600 text-white font-bold text-sm px-3 py-3 rounded-full hover:border-yellow-400 transition-colors"
            >
              {t.call}
            </a>
          )}
        </div>
      </div>
    </>
  );
}
