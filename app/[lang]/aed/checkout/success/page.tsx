import { OpenAIPurchase } from "./OpenAIPurchase";
import type { Metadata } from "next";
import { MarketPage, MarketButton } from "@/app/components/MarketShell";
import { getStripe } from "@/lib/aed/stripe";
import { findCheckoutItem } from "@/lib/aed/checkout";
import { findRentalPlan, quoteSummary } from "@/lib/aed/rental-billing";
import { findHoldPackage, holdSummary } from "@/lib/aed/rental-holds";
import { lineOaUrl } from "@/lib/aed/line";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/aed/contact";
import { totalLabel } from "@/lib/aed/checkout-locale";
import { defaultLocale, hasLocale, type Locale } from "@/lib/i18n/config";
import { tpl } from "@/lib/i18n/format";
import { getDictionaryFor } from "@/lib/i18n/get-dictionary";
import type { Dictionary } from "@/lib/i18n/dictionaries/th";

// Explicit prop types: CI runs `tsc` before `next build`, so the generated global PageProps helper does not exist yet.
type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  const { checkout } = await getDictionaryFor(hasLocale(lang) ? lang : defaultLocale);
  return { title: checkout.success.metaTitle, robots: { index: false, follow: false } };
}

type View = {
  state: "paid" | "pending" | "unknown";
  /** Pre-formatted product label when it is a hold; otherwise the catalogue name. */
  product?: string;
  total?: number;
  email?: string | null;
  /** Set for a rental card-billing link: what will be charged from now on. */
  rental?: string;
  /** Event-rental card hold: nothing charged yet. */
  hold?: boolean;
  measurable?: boolean;
};

async function loadSession(id: string | undefined, t: Success): Promise<View> {
  const stripe = getStripe();
  if (!stripe || !id || !/^cs_[A-Za-z0-9_]+$/.test(id)) return { state: "unknown" };
  try {
    const s = await stripe.checkout.sessions.retrieve(id);
    if (s.metadata?.kind === "rental_hold" && s.status === "complete") {
      const pkg = findHoldPackage(s.metadata.package_id);
      return {
        state: "paid",
        product: pkg ? tpl(t.holdProduct, { label: pkg.label, days: s.metadata.days }) : t.holdProductFallback,
        rental: pkg ? holdSummary(pkg, Number(s.metadata.days), Number(s.metadata.units) || 1) : t.holdFallback,
        hold: true,
      };
    }
    const plan = s.metadata?.kind === "rental_billing" ? findRentalPlan(s.metadata.plan_id) : null;
    return {
      state: s.payment_status === "paid" ? "paid" : s.status === "complete" ? "pending" : "unknown",
      product: plan ? plan.label : findCheckoutItem(s.metadata?.product_id)?.name,
      rental: plan ? quoteSummary(plan, Number(s.metadata?.units) || 1) : undefined,
      total: s.amount_total != null ? s.amount_total / 100 : undefined,
      email: s.customer_details?.email,
      measurable: s.livemode && s.payment_status === "paid" && s.metadata?.openai_storefront === "1",
    };
  } catch {
    return { state: "unknown" };
  }
}

type Success = Dictionary["checkout"]["success"];

export default async function CheckoutSuccessPage({
  params,
  searchParams,
}: PageParams & { searchParams: Promise<{ session_id?: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Locale = hasLocale(rawLang) ? rawLang : defaultLocale;
  const { session_id } = await searchParams;
  const t = (await getDictionaryFor(lang)).checkout.success;
  const v = await loadSession(session_id, t);
  const ref = session_id ? session_id.slice(-8) : "";
  const line = lineOaUrl(tpl(t.lineMessage, { ref: ref ? tpl(t.lineMessageRef, { ref }) : "" }));
  const total = v.total != null ? totalLabel(v.total, lang) : "";
  // Chinese "（含增值税）" opens with a full-width bracket, which carries its own spacing.
  const vatGap = lang === "zh" ? "" : " ";

  return (
    <MarketPage lang={lang}>
      {v.measurable && session_id && <OpenAIPurchase sessionId={session_id} />}
      <section className="market-section">
        <div className="market-container" style={{ maxWidth: 640 }}>
          <p className="market-eyebrow">{v.state === "paid" ? t.eyebrowPaid : t.eyebrowReceived}</p>
          <h1 style={{ fontSize: "clamp(30px,5vw,46px)", lineHeight: 1.25, margin: "8px 0 16px" }}>
            {v.hold ? t.titleHold : v.state === "paid" ? t.titlePaid : v.state === "pending" ? t.titlePending : t.titleDefault}
          </h1>
          {v.rental ? (
            <>
              <p>
                <strong>{v.product}</strong>
                {v.total != null && <> · {t.paidToday} <strong>{total}</strong>{vatGap}{t.inclVat}</>}
              </p>
              {v.hold ? (
                <p>{v.rental} · {t.holdFollowUp}</p>
              ) : (
                <p>{t.rentalLinked} {v.rental} · {t.rentalReceipts}</p>
              )}
            </>
          ) : (
            <>
              {v.product && v.total != null && (
                <p>
                  <strong>AED {v.product}</strong> × 1 · {t.orderLine} <strong>{total}</strong>{vatGap}{t.inclVat}
                </p>
              )}
              <p>
                {t.nextSteps}
                {v.email ? <> · {tpl(t.stripeReceipt, { email: v.email })}</> : null}
              </p>
            </>
          )}
          {ref && <p style={{ fontSize: 13, color: "#68776d" }}>{tpl(t.reference, { ref })}</p>}
          <div className="market-actions market-actions-light" style={{ marginTop: 24 }}>
            <MarketButton href={line} lineCta="checkout_success_line">{t.lineButton}</MarketButton>
            <MarketButton href={PHONE_HREF} secondary>{tpl(t.callButton, { phone: PHONE_DISPLAY })}</MarketButton>
          </div>
        </div>
      </section>
    </MarketPage>
  );
}
