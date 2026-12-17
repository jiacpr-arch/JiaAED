import { gaClientIdFromCookie } from "./ga4";

export type PurchaseAttribution = { google: Record<string,string>; meta: Record<string,string>; ga4: Record<string,string> };
const clickId = (v: unknown): string | null => typeof v === "string" && /^[A-Za-z0-9_-]{1,512}$/.test(v) ? v : null;
const cookie = (header: string | null, name: string) => {
  const values=(header??"").split(";").map(s=>s.trim()).filter(s=>s.startsWith(name+"="));
  return values.length===1 ? values[0].slice(name.length+1) : null;
};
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
  return {google,meta,ga4:clientId?{clientId}:{}};
}
