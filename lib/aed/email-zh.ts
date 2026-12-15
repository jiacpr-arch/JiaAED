// Simplified Chinese variants of the customer-facing emails (the /zh site), translated from the Thai originals in
// email.ts (cross-checked with email-en.ts). Owner/internal emails stay Thai. No server-only deps so tests can import it.
import { LINE_OA } from "@/lib/aed/line";
import { PRIMEDIC_REGULATORY } from "./regulatory";
import type { BuiltMail } from "./email-en";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** "泰国FDA注册号：… · 广告许可证编号：…" — the Chinese counterpart of regLine(). */
export function regLineZh(): string {
  const r = PRIMEDIC_REGULATORY;
  if (!r.published || !r.fda) return r.pendingNote;
  return r.adLicense ? `泰国FDA注册号：${r.fda} · 广告许可证编号：${r.adLicense}` : `泰国FDA注册号：${r.fda}`;
}

const BODY_STYLE =
  "font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', Roboto, sans-serif; max-width:560px; margin:0 auto; padding:24px; color:#1a1a1a;";
const LINE_BTN =
  "display:inline-block; background:#06C755; color:#fff; font-weight:bold; text-decoration:none; padding:12px 28px; border-radius:24px;";

/** "尊敬的张先生" / "尊敬的客户". `safeName` must already be checked with looksLikeLink (null → generic greeting). */
const salutation = (safeName: string | null) => `尊敬的${safeName ?? "客户"}`;

export function leadAutoReplyZh(p: { safeName: string | null; productName: string | null }): BuiltMail {
  const greeting = salutation(p.safeName);
  const product = p.productName ? p.productName : "鱼跃（Yuwell）/ PRIMEDIC HeartSave自动体外除颤器（AED）";
  const html = `<!DOCTYPE html>
<html lang="zh-Hans">
<body style="${BODY_STYLE}">
  <h2 style="color:#b8860b;">${esc(greeting)}，您好 👋</h2>
  <p>感谢您关注 <strong>${esc(product)}</strong>。Jia Raksa团队将在24小时内与您联系。</p>
  <p>如有紧急需求，欢迎随时通过LINE与Jia AI在线沟通（24小时服务）：</p>
  <p style="text-align:center; margin: 24px 0;">
    <a href="${LINE_OA}" style="${LINE_BTN}">💬 添加LINE好友</a>
  </p>
  <hr style="border:none; border-top:1px solid #eee; margin:24px 0;">
  <p style="font-size:13px; color:#666;">
    JiaAED by Jia Raksa · ${esc(regLineZh())}<br>
    自动体外除颤器（AED）：鱼跃（Yuwell）/ PRIMEDIC HeartSave
  </p>
</body>
</html>`;
  const text = [
    `${greeting}，您好`,
    ``,
    `感谢您关注${product}。Jia Raksa团队将在24小时内与您联系。`,
    ``,
    `如有紧急需求，欢迎随时通过LINE联系我们：${LINE_OA}`,
    ``,
    `JiaAED by Jia Raksa`,
    regLineZh(),
  ].join("\n");
  return { subject: "JiaAED — 我们已收到您的信息", html, text };
}

export function orderConfirmationZh(p: { safeName: string | null; item: string; total: string; orderRef: string }): BuiltMail {
  const greeting = salutation(p.safeName);
  const steps = [
    "我们的团队将在1个工作日内致电确认订单，并预约配送/安装时间。",
    "设备送达时，我们将同时为您讲解使用方法。",
    "我们将根据您在结账时填写的信息开具税务发票。",
  ];
  const html = `<!DOCTYPE html>
<html lang="zh-Hans">
<body style="${BODY_STYLE}">
  <h2 style="color:#b8860b;">${esc(greeting)}，感谢您的订购 🙏</h2>
  <p>我们已收到您的订单及付款。</p>
  <table style="border-collapse:collapse; width:100%; font-size:14px; margin:16px 0;">
    <tr><td style="padding:6px 0; color:#666;">产品</td><td style="padding:6px 0;"><strong>${esc(p.item)}</strong></td></tr>
    <tr><td style="padding:6px 0; color:#666;">付款金额（含增值税）</td><td style="padding:6px 0;"><strong>${esc(p.total)}</strong></td></tr>
    <tr><td style="padding:6px 0; color:#666;">参考编号</td><td style="padding:6px 0;">${esc(p.orderRef)}</td></tr>
  </table>
  <p><strong>后续步骤</strong></p>
  <ol style="font-size:14px; line-height:1.8;">${steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
  <p>如有疑问，或希望自行指定配送日期，欢迎通过LINE联系我们：</p>
  <p style="text-align:center; margin: 24px 0;">
    <a href="${LINE_OA}" style="${LINE_BTN}">💬 LINE @jiaaed</a>
  </p>
  <hr style="border:none; border-top:1px solid #eee; margin:24px 0;">
  <p style="font-size:13px; color:#666;">JiaAED by Jia Raksa · ${esc(regLineZh())}</p>
</body>
</html>`;
  const text = [
    `${greeting}，感谢您的订购`,
    "",
    "我们已收到您的订单及付款。",
    `产品：${p.item}`,
    `付款金额（含增值税）：${p.total}`,
    `参考编号：${p.orderRef}`,
    "",
    "后续步骤",
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    "",
    `LINE联系方式：${LINE_OA}`,
    "",
    "JiaAED by Jia Raksa",
  ].join("\n");
  return { subject: "JiaAED — 我们已收到您的订单及付款", html, text };
}
