import { createAdminClient } from "@/lib/supabase/admin";

import { LINE_OA_ID } from "./line";
import { staffLangNote } from "./staff-lang";
import type { Locale } from "@/lib/i18n/config";

type LineMessage = Record<string, unknown>;

/**
 * Resolve the full set of admin LINE user IDs that should receive notifications.
 *
 * Recipients come from two env vars, merged and de-duplicated:
 *  - AED_OWNER_LINE_USER_ID    — the primary owner (single ID, kept for back-compat)
 *  - AED_ADMIN_LINE_USER_IDS   — extra admins (comma/space/newline separated list)
 *
 * To add another admin: grab their LINE userId (from the follow-webhook log or
 * the "✅🎉 มีคนแอด LINE จริง!" alert) and append it to AED_ADMIN_LINE_USER_IDS.
 */
function getRecipients(): string[] {
  const owner = process.env.AED_OWNER_LINE_USER_ID ?? "";
  const extra = process.env.AED_ADMIN_LINE_USER_IDS ?? "";

  const ids = [owner, ...extra.split(/[,\s]+/)]
    .map((id) => id.trim())
    .filter(Boolean);

  return [...new Set(ids)];
}

/**
 * Push to every admin. Resolves true when at least one admin received it, so
 * callers that must not lose a message (the notify queue) can retry — one
 * admin who blocked the OA shouldn't make everyone else get it twice.
 */
async function pushMessages(messages: LineMessage[]): Promise<boolean> {
  const token = process.env.AED_LINE_CHANNEL_ACCESS_TOKEN ?? "";
  const recipients = getRecipients();

  if (!token || recipients.length === 0) {
    console.warn("[AED] admin notify skipped — env vars not set");
    return false;
  }

  const messagesToSend = messages.slice(0, 5);

  // One push per recipient so a single bad/blocked ID can't drop the whole batch.
  const results = await Promise.all(
    recipients.map(async (to) => {
      try {
        const res = await fetch("https://api.line.me/v2/bot/message/push", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body: JSON.stringify({ to, messages: messagesToSend }),
          signal: AbortSignal.timeout(10_000),
        });
        if (!res.ok) {
          console.error(`[AED] admin push failed (${to.slice(0, 8)}…):`, res.status, await res.text());
        }
        return res.ok;
      } catch (e) {
        console.error(`[AED] admin push threw (${to.slice(0, 8)}…):`, e);
        return false;
      }
    }),
  );
  return results.some(Boolean);
}

/**
 * Direct text push, bypassing the notify queue. Exported for the queue
 * flusher itself (which must not re-enqueue) — everything else should go
 * through notifyAnalyticsDigest/Alert or createNotifyBatch. Resolves whether
 * at least one admin got it.
 */
export async function pushToOwner(text: string): Promise<boolean> {
  return pushMessages([{ type: "text", text }]);
}

export const MAX_MESSAGES_PER_PUSH = 5; // LINE push API limit

/**
 * Push several texts as one LINE request per 5, so a reader gets them together
 * and (per admin) either all of a request arrives or none of it does. Callers
 * that need all-or-nothing delivery pass at most MAX_MESSAGES_PER_PUSH texts.
 */
export async function pushTextsToOwner(texts: string[]): Promise<boolean> {
  for (let i = 0; i < texts.length; i += MAX_MESSAGES_PER_PUSH) {
    const batch = texts.slice(i, i + MAX_MESSAGES_PER_PUSH).map((text) => ({ type: "text", text }));
    if (!(await pushMessages(batch))) return false;
  }
  return true;
}

function bkkNow(): string {
  return new Date().toLocaleString("th-TH", { timeZone: "Asia/Bangkok" });
}

function normalizeThaiPhone(phone: string | null): string | null {
  if (!phone) return null;
  let digits = phone.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("66") && digits.length >= 10) digits = "0" + digits.slice(2);
  if (digits.length < 9 || digits.length > 11) return null;
  return digits;
}

function infoRow(label: string, value: string): LineMessage {
  return {
    type: "box",
    layout: "baseline",
    spacing: "sm",
    contents: [
      { type: "text", text: label, color: "#888888", size: "sm", flex: 2 },
      { type: "text", text: value, color: "#111111", size: "sm", flex: 5, wrap: true },
    ],
  };
}

// ─── Escalation (existing — keep plain text) ───────────────────────────────────

export async function notifyEscalation(p: {
  reason: string;
  urgency: "high" | "medium" | "low";
  summary: string;
  customerName: string | null;
  lineUserId: string;
}): Promise<void> {
  const icon = { high: "🔴", medium: "🟡", low: "🟢" }[p.urgency];
  await pushToOwner(
    [
      `${icon} Escalation (${p.urgency.toUpperCase()})`,
      ``,
      `👤 ลูกค้า: ${p.customerName ?? "ไม่ทราบชื่อ"}`,
      `📋 เหตุผล: ${p.reason}`,
      `📝 สรุป: ${p.summary}`,
      `🔗 LINE ID: ${p.lineUserId}`,
      `⏰ ${bkkNow()}`,
    ].join("\n"),
  );
}

// ─── New Quotation (upgrade to Flex with Pay button) ───────────────────────────

export async function notifyNewQuotation(p: {
  customerName: string | null;
  productName: string;
  quantity: number;
  grandTotal: number;
  quotationNumber: string;
}): Promise<void> {
  const total = `฿${p.grandTotal.toLocaleString("th-TH")}`;

  const bubble = {
    type: "bubble",
    size: "kilo",
    header: {
      type: "box",
      layout: "vertical",
      backgroundColor: "#06C755",
      paddingAll: "md",
      contents: [
        { type: "text", text: "🎉 ใบเสนอราคาใหม่", weight: "bold", size: "lg", color: "#FFFFFF" },
        { type: "text", text: p.quotationNumber, size: "xs", color: "#FFFFFFCC" },
      ],
    },
    body: {
      type: "box",
      layout: "vertical",
      spacing: "sm",
      contents: [
        infoRow("👤 ลูกค้า", p.customerName ?? "ลูกค้าใหม่"),
        infoRow("📦 สินค้า", `${p.productName} × ${p.quantity} เครื่อง`),
        infoRow("💰 รวม", `${total} (รวม VAT)`),
        infoRow("💬 ชำระ", `ลูกค้าจะนัดชำระผ่าน LINE ${LINE_OA_ID}`),
      ],
    },
  };

  await pushMessages([{ type: "flex", altText: `🎉 ใบเสนอราคาใหม่ ${total}`, contents: bubble }]);
}

// ─── Payment Received (keep plain text) ────────────────────────────────────────

export async function notifyPaymentReceived(p: {
  customerName: string | null;
  productName: string;
  quantity: number;
  grandTotal: number;
  dealId: string;
}): Promise<void> {
  await pushToOwner(
    [
      `✅ ชำระเงินแล้ว — แพ็คของด้วยนะครับ!`,
      `👤 ${p.customerName ?? "ลูกค้า"}`,
      `📦 ${p.productName} × ${p.quantity} เครื่อง`,
      `💰 ${p.grandTotal.toLocaleString("th-TH")} บาท`,
      `🆔 ${p.dealId.slice(0, 8)}`,
    ].join("\n"),
  );
}

// ─── New Lead (upgrade to Flex with Call/Email buttons) ────────────────────────

export async function notifyNewLead(p: {
  source: string;
  fullName: string | null;
  phone: string | null;
  email: string | null;
  company: string | null;
  productId: string | null;
  message: string | null;
  gclid: string | null;
  utmSource: string | null;
  utmCampaign: string | null;
  unitCount?: string | null;
  lang?: Locale;
}): Promise<void> {
  const adSource = p.gclid
    ? `Google Ads (gclid: ${p.gclid.slice(0, 12)}…)`
    : p.utmSource
    ? `${p.utmSource}${p.utmCampaign ? ` / ${p.utmCampaign}` : ""}`
    : "organic / direct";

  const cleanPhone = normalizeThaiPhone(p.phone);

  const rows: LineMessage[] = [
    infoRow("👤 ชื่อ", p.fullName ?? "ไม่ระบุ"),
    infoRow("📞 โทร", p.phone ?? "-"),
    infoRow("✉️ Email", p.email ?? "-"),
  ];
  if (p.company) rows.push(infoRow("🏢 บริษัท", p.company));
  if (p.productId) rows.push(infoRow("📦 รุ่น", p.productId));
  if (p.unitCount) rows.push(infoRow("🔢 จำนวนเครื่อง", p.unitCount));
  if (p.message) rows.push(infoRow("💬 ข้อความ", p.message));
  const langNote = staffLangNote(p.lang);
  if (langNote) rows.push(infoRow("🌐 ภาษา", langNote));
  rows.push(infoRow("🌐 ที่มา", adSource));
  rows.push(infoRow("⏰ เวลา", bkkNow()));

  const actions: LineMessage[] = [];
  if (cleanPhone) {
    actions.push({
      type: "button",
      style: "primary",
      color: "#06C755",
      height: "sm",
      action: { type: "uri", label: `📞 โทร ${p.phone}`, uri: `tel:${cleanPhone}` },
    });
  }
  // No email button: LINE Flex URI actions only accept http/https/tel/line
  // schemes — a `mailto:` uri makes LINE reject the whole push with 400, so the
  // owner gets nothing. The email is shown in the body row above; the admin can
  // long-press to copy it. (Keep this in mind before adding any uri action here.)

  const bubble = {
    type: "bubble",
    size: "kilo",
    header: {
      type: "box",
      layout: "vertical",
      backgroundColor: "#FFC107",
      paddingAll: "md",
      contents: [
        { type: "text", text: "🎯 Lead ใหม่", weight: "bold", size: "lg", color: "#111111" },
        { type: "text", text: p.source, size: "xs", color: "#333333" },
      ],
    },
    body: { type: "box", layout: "vertical", spacing: "sm", contents: rows },
    ...(actions.length > 0
      ? { footer: { type: "box", layout: "vertical", spacing: "sm", contents: actions } }
      : {}),
  };

  await pushMessages([
    { type: "flex", altText: `🎯 Lead ใหม่: ${p.fullName ?? "ลูกค้า"}`, contents: bubble },
  ]);
}

// ─── New LINE Follow (keep plain text) ─────────────────────────────────────────

export async function notifyNewFollow(lineUserId: string): Promise<void> {
  // This fires from the LINE follow webhook — a *confirmed* friend-add, the
  // real conversion. Make it stand out from the "clicked the LINE button"
  // hot-lead alerts so a genuine add is never lost in the noise.
  await pushToOwner(
    [
      `✅🎉 มีคนแอด LINE จริง!`,
      `ลูกค้าเพิ่มเพื่อนเรียบร้อย — รีบทักก่อนเงียบ`,
      ``,
      `🔗 LINE ID: ${lineUserId}`,
      `⏰ ${bkkNow()}`,
    ].join("\n"),
  );
}

// ─── Hot LINE conversation (plain text) ────────────────────────────────────────

// A LINE chat just crossed the "hot" score threshold — the AI has captured a
// phone / generated a quotation / etc. Distinct from the click-based hot-lead
// alerts (which are mere button intent): this person is mid-conversation right
// now, so speed to close matters most.
export async function notifyHotConversation(p: {
  customerName: string | null;
  lineUserId: string;
  score: number;
  intent: string;
  reasons: string[];
}): Promise<void> {
  await pushToOwner(
    [
      `🔥 แชต LINE มาแรง (score ${p.score})`,
      `ลูกค้ากำลังคุยอยู่ตอนนี้ — รีบปิดการขาย`,
      ``,
      `👤 ${p.customerName ?? "ลูกค้า"}`,
      `🎯 สนใจ: ${p.intent}`,
      `📊 สัญญาณ: ${p.reasons.slice(0, 6).join(", ")}`,
      `🔗 LINE ID: ${p.lineUserId}`,
      `⏰ ${bkkNow()}`,
    ].join("\n"),
  );
}

// ─── LINE processing failure (plain text) ──────────────────────────────────────

// Fired when a customer's LINE message blew up mid-processing (DB / AI / push
// error). The customer just got a generic "try again" reply — without this the
// owner would never know a real person reached out and hit a wall. A lost
// message here is a lost lead, so surface it immediately with enough to follow
// up by hand.
type ProcessingError = { lineUserId: string; userText: string; error: unknown };

function processingErrorText(p: ProcessingError): string {
  return [
    `🚨 ระบบตอบ LINE ขัดข้อง — มีลูกค้าทักแต่บอทตอบไม่ได้`,
    `รีบเข้าไปตอบเองใน LINE OA ด่วน`,
    ``,
    `🔗 LINE ID: ${p.lineUserId}`,
    `💬 ข้อความลูกค้า: ${p.userText.slice(0, 200)}`,
    // Capped: an alert listing many skipped tool calls must still fit LINE's 5000.
    `⚠️ ${(p.error instanceof Error ? p.error.message : String(p.error)).slice(0, 1500)}`,
    `⏰ ${bkkNow()}`,
  ].join("\n");
}

export async function notifyProcessingError(p: ProcessingError): Promise<void> {
  await pushToOwner(processingErrorText(p));
}

/** One alert per customer, sent 5 to a push request. */
export async function notifyProcessingErrors(list: ProcessingError[]): Promise<void> {
  await pushTextsToOwner(list.map(processingErrorText));
}

// ─── Analytics digest + alert (plain text) ─────────────────────────────────────

// Routine digests are never urgent — route them through the notify queue so
// digests from crons firing close together (e.g. daily-digest + weekly-review
// both at 02:00 UTC on Mondays) merge into one LINE push instead of one
// bubble per job. Alerts stay direct: a queue flush can lag a few minutes,
// and failures are exactly when the queue's DB dependency is least reliable.
export async function notifyAnalyticsDigest(text: string): Promise<void> {
  await enqueueNotification(text);
}

export async function notifyAnalyticsAlert(text: string): Promise<void> {
  // Alerts can be long (e.g. the unit-expiry list grows with the fleet) and
  // LINE rejects a text over 5,000 chars outright — split instead of losing it.
  for (const chunk of chunkForLine(text)) await pushToOwner(chunk);
}

// ─── Batched notify (combine several messages from one cron run, then queue
// them for cross-run batching instead of one bubble per step / per run) ────

export const LINE_TEXT_LIMIT = 4900; // stay under LINE's 5000-char cap per text message
export const NOTIFY_BATCH_SEPARATOR = "\n\n━━━━━━━━━━\n\n";

export function chunkForLine(text: string): string[] {
  if (text.length <= LINE_TEXT_LIMIT) return [text];
  const chunks: string[] = [];
  let rest = text;
  while (rest.length > LINE_TEXT_LIMIT) {
    // Prefer a paragraph break, then a line break — but only one in the back
    // half of the window, or a header followed by one long list would burn a
    // whole message on the header.
    const minCut = LINE_TEXT_LIMIT / 2;
    const para = rest.lastIndexOf("\n\n", LINE_TEXT_LIMIT);
    const line = rest.lastIndexOf("\n", LINE_TEXT_LIMIT);
    const splitAt = para >= minCut ? para : line >= minCut ? line : LINE_TEXT_LIMIT;
    chunks.push(rest.slice(0, splitAt));
    rest = rest.slice(splitAt).replace(/^\n+/, "");
  }
  if (rest) chunks.push(rest);
  return chunks;
}

/**
 * Enqueues a message for /api/cron/flush-notify-queue to pick up and combine
 * with whatever else is pending from other cron runs. Falls back to sending
 * directly if the queue table/insert is unavailable, so a DB hiccup never
 * silently drops a notification.
 */
async function enqueueNotification(text: string): Promise<void> {
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("aed_notify_queue").insert({ text });
    if (error) throw error;
  } catch (e) {
    console.error("[AED] notify enqueue failed, sending directly instead:", e);
    for (const chunk of chunkForLine(text)) await pushToOwner(chunk);
  }
}

/**
 * Collects the text messages a single cron run would otherwise push one at a
 * time, and enqueues them as one combined entry on flush() (see
 * enqueueNotification). Create one per request, add() at each step instead
 * of calling notifyAnalytics* directly, and flush() once (typically in a
 * `finally`) before the handler returns.
 */
export function createNotifyBatch() {
  const parts: string[] = [];
  return {
    add(text: string | null | undefined | false): void {
      if (text && text.trim()) parts.push(text.trim());
    },
    async flush(): Promise<void> {
      if (parts.length === 0) return;
      const combined = parts.join(NOTIFY_BATCH_SEPARATOR);
      parts.length = 0;
      await enqueueNotification(combined);
    },
  };
}

export async function notifyAbandonedForm(p: {
  variant: string;
  fullName: string | null;
  phone: string | null;
  email: string | null;
  company: string | null;
  productId: string | null;
  message: string | null;
  utmSource: string | null;
  utmCampaign: string | null;
  pageUrl: string | null;
  unitCount?: string | null;
  lang?: Locale;
}): Promise<void> {
  const lines: string[] = [`⚠️ Form ทิ้งกลางทาง (${p.variant})`];
  const langNote = staffLangNote(p.lang);
  if (langNote) lines.push(`🌐 ${langNote}`);
  if (p.fullName) lines.push(`ชื่อ: ${p.fullName}`);
  const phone = normalizeThaiPhone(p.phone);
  if (phone) lines.push(`โทร: ${phone}`);
  if (p.email) lines.push(`อีเมล: ${p.email}`);
  if (p.company) lines.push(`บริษัท: ${p.company}`);
  if (p.productId) lines.push(`สนใจ: ${p.productId}`);
  if (p.unitCount) lines.push(`จำนวนเครื่อง: ${p.unitCount}`);
  if (p.message) lines.push(`ข้อความ: ${p.message.slice(0, 120)}`);
  if (p.utmSource) {
    const src = p.utmCampaign ? `${p.utmSource} / ${p.utmCampaign}` : p.utmSource;
    lines.push(`Source: ${src}`);
  }
  lines.push(`⏰ ${bkkNow()}`);
  lines.push(`💡 ลองโทร/อีเมลตามดูภายใน 1 ชม.`);
  await pushToOwner(lines.join("\n"));
}
