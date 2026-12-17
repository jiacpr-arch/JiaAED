import { gaClientIdFromCookie, GA4_MEASUREMENT_ID } from "./ga4";

export type PurchaseAttribution = { google: Record<string,string>; meta: Record<string,string>; ga4: Record<string,string> };
const clickId = (v: unknown): string | null => typeof v === "string" && /^[A-Za-z0-9_-]{1,512}$/.test(v) ? v : null;
const cookie = (header: string | null, name: string) => {
  const values=(header??"").split(";").map(s=>s.trim()).filter(s=>s.startsWith(name+"="));
  return values.length===1 ? values[0].slice(name.length+1) : null;
};
// GA4 Measurement Protocol accepts the full stream-specific session cookie.
// Use a strict bounded format; do not infer a session from unrelated streams.
function gaSessionCookie(header: string | null): string | null {
  const stream=GA4_MEASUREMENT_ID.match(/^G-([A-Z0-9]+)$/);
  if(!stream) return null;
  const raw=cookie(header,"_ga_"+stream[1]);
  if(!raw) return null;
  try {
    const value=decodeURIComponent(raw);
    return /^GS[12]\.\d+\.[A-Za-z0-9.$_-]{1,90}$/.test(value) && value.length<=100?value:null;
  } catch { return null; }
}
// This helper must only be called after receiptFromCookies confirms marketing consent.
export function purchaseAttribution(header: string | null, fields: Record<string, unknown>): PurchaseAttribution {
  const google: Record<string,string> = {};
  const gcl = cookie(header,"_gcl_aw")?.match(/^GCL\.\d+\.([A-Za-z0-9_-]{1,512})$/)?.[1];
  const gclid = clickId(fields.gclid) ?? clickId(gcl);
  const gbraid = clickId(fields.gbraid);
  const wbraid = clickId(fields.wbraid);
  if (gclid) google.gclid=gclid;
  else if (gbraid) google.gbraid=gbraid;
  else if (wbraid) google.wbraid=wbraid;
  const meta: Record<string,string> = {};
  for (const key of ["fbc","fbp"]) {
    const v=cookie(header,"_"+key);
    if (v && /^fb\.\d+\.\d+\.[A-Za-z0-9_-]{1,512}$/.test(v)) meta[key]=v;
  }
  const clientId=gaClientIdFromCookie(header);
  const sessionCookie=clientId?gaSessionCookie(header):null;
  return {google,meta,ga4:clientId?{clientId,...(sessionCookie?{sessionCookie}:{})}:{}};
}
