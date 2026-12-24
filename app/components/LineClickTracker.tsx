"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/aed/analytics-client";
import { readFbTracking, newEventId, fireMetaContact } from "@/lib/aed/fb-tracking";
import { clipLineTarget, currentClip } from "@/lib/aed/clip-visitor";
import { hasMarketingConsent } from "@/lib/aed/consent";
import {
  GADS_CALL_CLICK_CONVERSION_LABEL,
  GADS_LINE_CLICK_CONVERSION_LABEL,
  gadsConversionParams,
} from "@/lib/aed/google-ads-tag";
import { LineFallbackModal } from "./LineFallbackModal";
import type { Dictionary } from "@/lib/i18n/dictionaries/th";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function isMobile(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

export function LineClickTracker({ t }: { t: Dictionary["common"]["lineModal"] }) {
  const [showLineHelp, setShowLineHelp] = useState(false);

  useEffect(() => {
    currentClip(); // remember the clip before the visitor moves to another page

    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const lineAnchor = target.closest("a[data-line-cta]") as HTMLAnchorElement | null;
      if (lineAnchor) {
        const location = lineAnchor.dataset.lineCta || "unknown";
        const productId = lineAnchor.dataset.product || null;
        const clip = currentClip();
        const salesLine = clipLineTarget(clip, window.location.pathname);
        trackEvent("line_click", {
          location,
          product_id: productId ?? "none",
          ...(salesLine && clip ? { clip, target: "sales" } : {}),
        });

        // Report to the verified Jia1669.com "ไลน์" conversion (AW-873507669).
        if (hasMarketingConsent() && typeof window.gtag === "function") {
          window.gtag("event", "click_to_line", {
            cta_location: location,
            product_id: productId,
          });
          const conv = gadsConversionParams(GADS_LINE_CLICK_CONVERSION_LABEL);
          if (conv) {
            window.gtag("event", "conversion", conv);
          }
        }

        // Meta: a LINE click is reported as `Contact`, not `Lead` (owner,
        // 22 พ.ย. 2026). Lead is kept for forms the server actually stored, so
        // Lead-optimised ad sets learn from real enquiries and Meta's lead count
        // isn't padded with taps. Browser pixel + server CAPI share an eventId
        // for dedup. Both only with marketing consent — the server call sends
        // the visitor's IP/UA to Meta, so it follows the banner choice too.
        if (hasMarketingConsent()) {
          const fb = readFbTracking();
          const eventId = newEventId();
          fireMetaContact(eventId);
          fetch("/api/aed/meta-lead", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              source: "line_click",
              location,
              eventId,
              fbc: fb.fbc,
              fbp: fb.fbp,
              pageUrl: typeof window !== "undefined" ? window.location.href : null,
              marketingConsent: true,
            }),
            keepalive: true,
          }).catch(() => {});
        }

        // Visitors from a LINE clip go to the salesperson's own LINE. That page
        // shows its own QR on desktop, so the OA fallback modal is not needed.
        if (salesLine) {
          lineAnchor.href = salesLine;
          return;
        }

        // On desktop, line.me add-friend links open a dead page (they only work
        // inside the LINE mobile app). Intercept and show a QR / copy-ID / form
        // fallback instead of letting the click bounce. Mobile proceeds normally.
        if (!isMobile()) {
          e.preventDefault();
          setShowLineHelp(true);
        }
        return;
      }

      // Phone taps → shared "โทร" conversion. No return: a tel link may also
      // carry data-cta, which the cta_click tracking below still records.
      const telAnchor = target.closest('a[href^="tel:"]') as HTMLAnchorElement | null;
      if (telAnchor) {
        const location = telAnchor.dataset.cta || "unknown";
        trackEvent("call_click", { location });
        if (hasMarketingConsent()) {
          // A phone tap is Contact (secondary intent), never a completed Lead.
          // Do not send the dialed phone number to analytics providers.
          if (typeof window.gtag === "function") {
            window.gtag("event", "click_call", { cta_location: location });
            const conv = gadsConversionParams(GADS_CALL_CLICK_CONVERSION_LABEL);
            if (conv) window.gtag("event", "conversion", conv);
          }
          const fb = readFbTracking();
          const eventId = newEventId();
          fireMetaContact(eventId);
          fetch("/api/aed/meta-lead", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              source: "phone_click",
              location,
              eventId,
              fbc: fb.fbc,
              fbp: fb.fbp,
              pageUrl: typeof window !== "undefined" ? window.location.href : null,
              marketingConsent: true,
            }),
            keepalive: true,
          }).catch(() => {});
        }
      }

      const docAnchor = target.closest("a[data-doc-download]") as HTMLAnchorElement | null;
      if (docAnchor) {
        const docId = docAnchor.dataset.docDownload || "unknown";
        const docCategory = docAnchor.dataset.docCategory || "unknown";

        trackEvent("doc_download", {
          doc_id: docId,
          category: docCategory,
        });

        const gtag = window.gtag;
        if (typeof gtag === "function") {
          gtag("event", "doc_download", {
            doc_id: docId,
            doc_category: docCategory,
          });
        }
        return;
      }

      const ctaAnchor = target.closest("a[data-cta]") as HTMLAnchorElement | null;
      if (ctaAnchor) {
        trackEvent("cta_click", { name: ctaAnchor.dataset.cta || "unknown" });
      }
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return showLineHelp ? <LineFallbackModal onClose={() => setShowLineHelp(false)} t={t} /> : null;
}
