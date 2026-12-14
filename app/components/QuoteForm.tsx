"use client";

import { useEffect, useRef, useState } from "react";
import { pixelLeadCreated } from "../openai-ads";
import { trackEvent } from "@/lib/aed/analytics-client";
import { readFbTracking, newEventId, fireMetaLead } from "@/lib/aed/fb-tracking";
import { hasMarketingConsent } from "@/lib/aed/consent";
import { readGaClientId } from "@/lib/aed/ga4";
import { GADS_LEAD_CONVERSION_LABEL, gadsConversionParams } from "@/lib/aed/google-ads-tag";

import { LINE_OA, LINE_DISPLAY_ID } from "@/lib/aed/line";
import { localeFromPathname } from "@/lib/i18n/config";
import { tpl } from "@/lib/i18n/format";
import type { Dictionary } from "@/lib/i18n/dictionaries/th";
import { LocaleLink } from "./LocaleLink";
const UTM_KEYS = ["source", "medium", "campaign", "term", "content"] as const;
// Submitted values stay Thai (what the sales team and lead records use); only the labels are translated.
const UNIT_OPTIONS = ["1 เครื่อง", "2–10 เครื่อง", "มากกว่า 10 เครื่อง"] as const;

type State = "idle" | "submitting" | "success" | "error";

function readTracking() {
  if (typeof window === "undefined") return { gclid: null, utm: {} as Record<string, string> };
  try {
    const gclid = localStorage.getItem("jiaaed_gclid");
    const utm: Record<string, string> = {};
    for (const k of UTM_KEYS) {
      const v = localStorage.getItem(`jiaaed_utm_${k}`);
      if (v) utm[k] = v;
    }
    return { gclid, utm };
  } catch {
    return { gclid: null, utm: {} as Record<string, string> };
  }
}

// Org-level quote form: organization + unit count + special requirements up front.
// Posts to the same /api/aed/lead endpoint as LeadForm.
export function QuoteForm({
  t,
  variant = "quote_form",
  productId = "",
}: {
  t: Dictionary["quote"]["form"];
  variant?: string;
  productId?: string;
}) {
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showMore, setShowMore] = useState(false);
  const startedRef = useRef(false);
  const submittedRef = useRef(false);
  const viewedRef = useRef(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  function handleFieldFocus() {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("lead_form_start", { variant });
    }
  }

  // Abandoned-form capture — consent-gated and on `pagehide`; see MiniLeadForm.
  useEffect(() => {
    function onPageHide() {
      if (!startedRef.current || submittedRef.current) return;
      trackEvent("lead_form_abandon", { variant }, { beacon: true });
      if (!hasMarketingConsent()) return;
      const form = formRef.current;
      if (!form || typeof navigator.sendBeacon !== "function") return;
      const fd = new FormData(form);
      const phone = String(fd.get("phone") || "").trim();
      const email = String(fd.get("email") || "").trim();
      if (!phone && !email) return;
      const { gclid, utm } = readTracking();
      const payload = JSON.stringify({
        variant,
        fullName: String(fd.get("fullName") || "").trim(),
        phone,
        email,
        company: String(fd.get("company") || "").trim(),
        productId,
        unitCount: String(fd.get("unitCount") || "").trim(),
        message: String(fd.get("message") || "").trim(),
        gclid,
        utm,
        pageUrl: window.location.href,
        lang: localeFromPathname(window.location.pathname),
      });
      try {
        navigator.sendBeacon("/api/aed/lead-partial", new Blob([payload], { type: "application/json" }));
      } catch {
        // best-effort
      }
    }
    window.addEventListener("pagehide", onPageHide);
    return () => window.removeEventListener("pagehide", onPageHide);
  }, [variant, productId]);

  useEffect(() => {
    const el = formRef.current;
    if (!el || viewedRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !viewedRef.current) {
            viewedRef.current = true;
            trackEvent("lead_form_view", { variant });
            obs.disconnect();
            break;
          }
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [variant]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "submitting") return;

    const form = e.currentTarget;
    const fd = new FormData(form);
    const fullName = String(fd.get("fullName") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const company = String(fd.get("company") || "").trim();
    const unitCount = String(fd.get("unitCount") || "").trim();
    const requirements = String(fd.get("message") || "").trim();
    const hp = String(fd.get("hp_field") || "");

    if (!phone && !email) {
      setErrorMsg(t.errContact);
      setState("error");
      return;
    }

    setState("submitting");
    setErrorMsg(null);

    const { gclid, utm } = readTracking();
    const fb = readFbTracking();
    const eventId = newEventId();
    // Staff-facing prefix stays Thai; the visitor's language travels in `lang`.
    const message = requirements ? `ความต้องการพิเศษ: ${requirements}` : "";
    const lang = localeFromPathname(window.location.pathname);

    try {
      const res = await fetch("/api/aed/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          source: variant,
          fullName,
          phone,
          email,
          company,
          productId,
          unitCount,
          message,
          gclid,
          utm,
          fbclid: fb.fbclid,
          fbc: fb.fbc,
          fbp: fb.fbp,
          eventId,
          pageUrl: typeof window !== "undefined" ? window.location.href : null,
          lang,
          hp,
          // Lets the server skip Meta CAPI / Google enhanced matching without consent.
          marketingConsent: hasMarketingConsent(),
          gaClientId: readGaClientId(hasMarketingConsent()),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        skipped?: string;
        leadId?: string;
      };

      if (!res.ok || !json.ok) {
        // The API's own messages are Thai, so English visitors get the dictionary text instead.
        setErrorMsg((lang === "th" && json.message) || t.errSend);
        setState("error");
        return;
      }

      submittedRef.current = true;
      if (!json.skipped) {
        pixelLeadCreated(json.leadId);
        trackEvent("lead_form_submit", { variant, product_id: productId || "none" });
        const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
        if (hasMarketingConsent() && typeof gtag === "function") {
          gtag("event", "lead_form_submit", { product_id: productId || null });
          const conv = gadsConversionParams(GADS_LEAD_CONVERSION_LABEL);
          if (conv) {
            gtag("event", "conversion", conv);
          }
        }
        fireMetaLead(eventId);
      }

      setState("success");
      form.reset();
    } catch (err) {
      console.error("[quote form] submit failed:", err);
      setErrorMsg(t.errNetwork);
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="rounded-2xl border border-yellow-400/40 bg-yellow-400/5 p-8 text-center">
        <div className="text-5xl mb-3">🎉</div>
        <h3 className="text-2xl font-bold text-white mb-2">{t.successTitle}</h3>
        <p className="text-gray-300 mb-6">
          {t.successText}
        </p>
        <a
          href={LINE_OA}
          target="_blank"
          rel="noopener noreferrer"
          data-line-cta="quote_success"
          className="inline-block bg-[#06C755] text-white font-bold px-8 py-3 rounded-full hover:bg-[#05a847] transition-colors"
        >
          {tpl(t.successLine, { id: LINE_DISPLAY_ID })}
        </a>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onFocus={handleFieldFocus}
      className="rounded-2xl border border-gray-800 bg-gray-900 p-6 md:p-8 space-y-4"
      noValidate
    >
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px" }}>
        <label>
          {t.honeypot}
          <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="text-sm text-yellow-300/90 text-center">{t.quick}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label={t.phone} name="phone" type="tel" placeholder={t.phonePlaceholder} inputMode="tel" autoComplete="tel" />
        <Field label={t.name} name="fullName" placeholder={t.namePlaceholder} />
      </div>

      {/* Weekly review: 63 form views -> 1 start. Only phone is needed to call
          back; the rest is progressive-disclosure so it reads as a short ask. */}
      {showMore ? (
        <div className="space-y-4">
          <Field label={t.company} name="company" placeholder={t.companyPlaceholder} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label={t.email} name="email" type="email" placeholder={t.emailPlaceholder} autoComplete="email" />
            <div>
              <label htmlFor="unitCount" className="block text-sm font-semibold text-gray-300 mb-2">
                {t.unitCount}
              </label>
              <select
                id="unitCount"
                name="unitCount"
                defaultValue=""
                className="w-full rounded-xl bg-gray-950 border border-gray-700 px-4 py-3 text-white focus:border-yellow-400 focus:outline-none"
              >
                <option value="">{t.choose}</option>
                {UNIT_OPTIONS.map((u, i) => (
                  <option key={u} value={u}>
                    {t.unitOptions[i] ?? u}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
              {t.message}
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              placeholder={t.messagePlaceholder}
              className="w-full rounded-xl bg-gray-950 border border-gray-700 px-4 py-3 text-white focus:border-yellow-400 focus:outline-none resize-y"
            />
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowMore(true)}
          className="text-sm text-yellow-400/80 hover:text-yellow-300 font-medium"
        >
          {t.more}
        </button>
      )}

      {state === "error" && errorMsg && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="w-full bg-yellow-400 text-yellow-900 font-bold text-lg py-4 rounded-full hover:bg-yellow-300 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {state === "submitting" ? t.submitting : t.submit}
      </button>

      <p className="text-xs text-gray-400 text-center">
        {t.footer} <LocaleLink href="/privacy" className="underline hover:text-yellow-400">{t.privacy}</LocaleLink>
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  inputMode,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  inputMode?: "tel" | "text" | "email" | "numeric";
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-gray-300 mb-2">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        inputMode={inputMode}
        autoComplete={autoComplete}
        className="w-full rounded-xl bg-gray-950 border border-gray-700 px-4 py-3 text-white placeholder:text-gray-600 focus:border-yellow-400 focus:outline-none"
      />
    </div>
  );
}
