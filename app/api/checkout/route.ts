/**
 * POST /api/checkout — start a Stripe Checkout session for one AED.
 *
 * Takes a plain HTML form post (productId) so the buy button works without
 * client JS, and answers with a 303 to the Stripe-hosted payment page.
 * Price comes from lib/aed/checkout.ts (the site price + 7% VAT) — the client
 * never sends an amount.
 */
import { NextResponse } from "next/server";
import { checkoutEnabled, findCheckoutItem } from "@/lib/aed/checkout";
import { parseCheckoutLang } from "@/lib/aed/checkout-locale";
import { createOrderSession } from "@/lib/aed/checkout-sessions";
import { receiptFromCookies } from "@/lib/aed/purchase-delivery.mjs";
import { purchaseOperation } from "@/lib/aed/purchase-receipt";
import { purchaseAttribution } from "@/lib/aed/paid-channel-input";
import { bindPaidChannels } from "@/lib/aed/paid-channel-delivery";
import { getStripe } from "@/lib/aed/stripe";

export const runtime = "nodejs";

async function readBody(req: Request): Promise<{ productId: unknown; lang: unknown; gclid?: unknown; gbraid?: unknown; wbraid?: unknown }> {
  const type = req.headers.get("content-type") ?? "";
  try {
    if (type.includes("application/json")) {
      const b = (await req.json()) as { productId?: unknown; lang?: unknown; gclid?: unknown; gbraid?: unknown; wbraid?: unknown };
      return { productId: b.productId, lang: b.lang, gclid:b.gclid, gbraid:b.gbraid, wbraid:b.wbraid };
    }
    const f = await req.formData();
    return { productId: f.get("productId"), lang: f.get("lang"), gclid:f.get("gclid"), gbraid:f.get("gbraid"), wbraid:f.get("wbraid") };
  } catch {
    return { productId: null, lang: null };
  }
}

export async function POST(req: Request) {
  const stripe = getStripe();
  if (!stripe || !checkoutEnabled()) {
    return NextResponse.json({ ok: false, error: "checkout_disabled" }, { status: 503 });
  }

  const body = await readBody(req);
  const lang = parseCheckoutLang(body.lang); // optional; default Thai
  const item = findCheckoutItem(body.productId);
  if (!item) return NextResponse.json({ ok: false, error: "unknown_product" }, { status: 400 });

  try {
    const liveHost = ["jiaaed.com","www.jiaaed.com"].includes(new URL(req.url).hostname);
    const managed = liveHost && process.env.OPENAI_ADS_WEBHOOK_ENABLED === "true";
    const channels = liveHost && process.env.AED_PAID_CHANNELS_ENABLED !== "false";
    const receipt = managed || channels ? receiptFromCookies(req.headers.get("cookie")) : null;
    if (receipt) {
      try { await purchaseOperation("register", {receipt: receipt.receipt}); }
      catch { console.warn("[AED] measurement consent unavailable"); }
    }
    const session = await createOrderSession(stripe, {item, lang, metadata: {
      openai_storefront: "1", ...(managed ? {openai_delivery: "webhook_v1"} : {}), ...(channels && receipt ? {aed_paid_channels:"v1"} : {})
    }});
    if (receipt && session.livemode) {
      try { if(managed) await purchaseOperation("bind", {session: session.id, ...receipt}); }
      catch { console.warn("[AED] measurement receipt unavailable"); }
      if(channels){
        try { await bindPaidChannels(session.id,receipt.receipt,purchaseAttribution(req.headers.get("cookie"),body)); }
        catch { console.warn("[AED] paid channel receipt unavailable"); }
      }
    }
    if (!session.url) throw new Error("Stripe returned no checkout URL");
    return NextResponse.redirect(session.url, 303);
  } catch (e) {
    console.error("[AED] checkout session failed:", e);
    return NextResponse.json({ ok: false, error: "stripe_error" }, { status: 502 });
  }
}
