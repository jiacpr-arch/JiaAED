import { flushCustomerNotify } from "@/lib/aed/customer-notify";
import { flushNotifyQueue } from "@/lib/aed/notify-queue";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Called by the database (pg_net trigger) the moment it queues an urgent AED
 * alert — power-on, pads on a patient, a shock — so the LINE push goes out in
 * seconds instead of waiting for the 3-minute cron and its debounce.
 *
 * Deliberately needs no secret: it only sends rows already queued and marked
 * urgent, each at most once (rows are claimed before sending), so a stranger
 * calling it can at worst make a real alert arrive sooner. The cron at
 * /api/cron/flush-notify-queue still picks up anything this misses.
 */
export async function POST() {
  const customers = await flushCustomerNotify({ urgentOnly: true }).catch((err) => {
    console.error("[aed/notify-kick] customer alerts failed:", err);
    return { error: String(err) };
  });
  try {
    const owner = await flushNotifyQueue({ urgentOnly: true });
    return NextResponse.json({ ok: true, owner, customers });
  } catch (err) {
    console.error("[aed/notify-kick] owner alerts failed:", err);
    return NextResponse.json({ ok: false, error: String(err), customers }, { status: 500 });
  }
}
