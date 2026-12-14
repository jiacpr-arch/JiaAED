// English variants of the customer-facing emails (the /en site). The Thai originals live in email.ts and are
// pinned by email-customer.test.ts; owner/internal emails stay Thai. No server-only deps so tests can import it.
import { LINE_OA } from "@/lib/aed/line";
import { PRIMEDIC_REGULATORY } from "./regulatory";

export type BuiltMail = { subject: string; html: string; text: string };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** "Thai FDA reg. … · Ad licence no. …" — the English counterpart of regLine(). */
export function regLineEn(): string {
  const r = PRIMEDIC_REGULATORY;
  if (!r.published || !r.fda) return r.pendingNote;
  return r.adLicense ? `Thai FDA reg. ${r.fda} · Ad licence no. ${r.adLicense}` : `Thai FDA reg. ${r.fda}`;
}

const BODY_STYLE =
  "font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width:560px; margin:0 auto; padding:24px; color:#1a1a1a;";
const LINE_BTN =
  "display:inline-block; background:#06C755; color:#fff; font-weight:bold; text-decoration:none; padding:12px 28px; border-radius:24px;";

/** `safeName` must already be checked with looksLikeLink (null → generic greeting). */
export function leadAutoReplyEn(p: { safeName: string | null; productName: string | null }): BuiltMail {
  const greeting = p.safeName ? p.safeName : "there";
  const product = p.productName ? `the ${p.productName}` : "Yuwell / PRIMEDIC HeartSave AEDs";
  const html = `<!DOCTYPE html>
<html lang="en">
<body style="${BODY_STYLE}">
  <h2 style="color:#b8860b;">Hello ${esc(greeting)} 👋</h2>
  <p>Thank you for your interest in <strong>${esc(product)}</strong>. The Jia Raksa team will get back to you within 24 hours.</p>
  <p>If it is urgent, chat with Jia AI on LINE at any time, 24 hours a day:</p>
  <p style="text-align:center; margin: 24px 0;">
    <a href="${LINE_OA}" style="${LINE_BTN}">💬 Add us on LINE</a>
  </p>
  <hr style="border:none; border-top:1px solid #eee; margin:24px 0;">
  <p style="font-size:13px; color:#666;">
    JiaAED by Jia Raksa · ${esc(regLineEn())}<br>
    Automated external defibrillators (AED): Yuwell / PRIMEDIC HeartSave
  </p>
</body>
</html>`;
  const text = [
    `Hello ${greeting}`,
    ``,
    `Thank you for your interest in ${product}. The Jia Raksa team will get back to you within 24 hours.`,
    ``,
    `If it is urgent, chat with us on LINE any time: ${LINE_OA}`,
    ``,
    `JiaAED by Jia Raksa`,
    regLineEn(),
  ].join("\n");
  return { subject: "JiaAED — we have received your details", html, text };
}

export function orderConfirmationEn(p: { safeName: string | null; item: string; total: string; orderRef: string }): BuiltMail {
  const greeting = p.safeName ? p.safeName : "there";
  const steps = [
    "Our team will call to confirm your order and arrange delivery or installation within 1 business day.",
    "We deliver the unit together with a short orientation on how to use it.",
    "We issue a tax invoice using the details you entered at checkout.",
  ];
  const html = `<!DOCTYPE html>
<html lang="en">
<body style="${BODY_STYLE}">
  <h2 style="color:#b8860b;">Thank you, ${esc(greeting)} 🙏</h2>
  <p>We have received your order and payment.</p>
  <table style="border-collapse:collapse; width:100%; font-size:14px; margin:16px 0;">
    <tr><td style="padding:6px 0; color:#666;">Product</td><td style="padding:6px 0;"><strong>${esc(p.item)}</strong></td></tr>
    <tr><td style="padding:6px 0; color:#666;">Amount paid (incl. VAT)</td><td style="padding:6px 0;"><strong>${esc(p.total)}</strong></td></tr>
    <tr><td style="padding:6px 0; color:#666;">Reference</td><td style="padding:6px 0;">${esc(p.orderRef)}</td></tr>
  </table>
  <p><strong>What happens next</strong></p>
  <ol style="font-size:14px; line-height:1.8;">${steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
  <p>Questions, or want to choose the delivery date yourself? Message us on LINE:</p>
  <p style="text-align:center; margin: 24px 0;">
    <a href="${LINE_OA}" style="${LINE_BTN}">💬 LINE @jiaaed</a>
  </p>
  <hr style="border:none; border-top:1px solid #eee; margin:24px 0;">
  <p style="font-size:13px; color:#666;">JiaAED by Jia Raksa · ${esc(regLineEn())}</p>
</body>
</html>`;
  const text = [
    `Thank you, ${greeting}`,
    "",
    "We have received your order and payment.",
    `Product: ${p.item}`,
    `Amount paid (incl. VAT): ${p.total}`,
    `Reference: ${p.orderRef}`,
    "",
    "What happens next",
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    "",
    `Message us on LINE: ${LINE_OA}`,
    "",
    "JiaAED by Jia Raksa",
  ].join("\n");
  return { subject: "JiaAED — order and payment received", html, text };
}
