import "server-only";
import type Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { openAiPurchase } from "./openai-purchase";
import { isConfigured, uploadConversion } from "./google-ads";
import { GA4_MEASUREMENT_ID } from "./ga4";
import type { PurchaseAttribution } from "./paid-channel-input";

export const CHANNELS = ["google","meta","ga4"] as const;
type Channel = typeof CHANNELS[number];
export type Outcome = "accepted" | "failed" | "no_attribution" | "not_configured";
type Operation = (op: string,payload: Record<string,unknown>)=>Promise<unknown>;
export async function paidChannelOperation(op: string,payload: Record<string,unknown>) {
  const {data,error}=await createAdminClient().rpc("aed_paid_channel_op",{op,payload});
  if(error) throw new Error("Paid channel ledger unavailable");
  return data;
}
export async function bindPaidChannels(session:string,receipt:string,attr:PurchaseAttribution) {
  await paidChannelOperation("bind",{session,receipt,...attr});
}

export function verifiedPaidSession(session:Stripe.Checkout.Session) {
  // Same strict eligibility as the existing OpenAI webhook: rejects test mode,
  // refunded, stale, unpaid, mismatched amount and non-storefront sessions.
  const event=openAiPurchase(session,session.id,null);
  return session.metadata?.aed_paid_channels==="v1" && event ? event : null;
}
export async function deliverChannel(
  session:string,channel:Channel,operation:Operation,
  submit:(attr:Record<string,string>)=>Promise<Outcome>,
) {
  const claim=await operation("claim",{session,channel}) as {state:string;lease?:string;attribution?:Record<string,string>};
  if(claim.state==="skip") return;
  if(claim.state!=="send" || !claim.lease) throw new Error("Paid channel busy");
  const attempt={session,channel,lease:claim.lease};
  if(await operation("allowed",attempt)!==true) return;
  let status:Outcome;
  try {status=await submit(claim.attribution??{});} catch {status="failed";}
  await operation("finish",{...attempt,status});
  if(status==="failed") throw new Error("Paid channel retry");
}

async function deliverToPlatform(channel:Channel,attr:Record<string,string>,session:Stripe.Checkout.Session,event:NonNullable<ReturnType<typeof openAiPurchase>>):Promise<Outcome>{
  const value=event.data.amount/100;
  const seconds=Math.floor(event.timestamp_ms/1000);
  if(channel==="google"){
    const action=process.env.GOOGLE_ADS_ONLINE_PURCHASE_ACTION_ID?.trim();
    // Never reuse the offline lead/contract/payment action for a storefront sale.
    if(!action || !/^\d+$/.test(action) || !isConfigured() ||
      [process.env.GOOGLE_ADS_CONVERSION_ACTION_ID,process.env.GOOGLE_ADS_CONTRACT_ACTION_ID,process.env.GOOGLE_ADS_PAYMENT_ACTION_ID].includes(action)) return "not_configured";
    if(!attr.gclid && !attr.gbraid && !attr.wbraid) return "no_attribution";
    const date=new Date(event.timestamp_ms).toISOString().slice(0,19).replace("T"," ")+"+00:00";
    const result=await uploadConversion({conversionActionId:action,conversionDateTime:date,orderId:event.id,valueThb:value,
      gclid:attr.gclid,gbraid:attr.gbraid,wbraid:attr.wbraid});
    return result.ok?"accepted":"failed";
  }
  if(channel==="meta"){
    const pixel=process.env.NEXT_PUBLIC_META_PIXEL_ID;
    const token=process.env.META_CAPI_TOKEN;
    if(!pixel || !token || process.env.META_TEST_EVENT_CODE) return "not_configured";
    if(!attr.fbc && !attr.fbp) return "no_attribution";
    const response=await fetch("https://graph.facebook.com/v21.0/"+encodeURIComponent(pixel)+"/events",{
      method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},
      body:JSON.stringify({data:[{event_name:"Purchase",event_id:event.id,event_time:seconds,action_source:"website",
        event_source_url:"https://jiaaed.com/aed/checkout/success",user_data:attr,custom_data:{currency:"THB",value}}]}),
      signal:AbortSignal.timeout(10000)});
    const result=await response.json().catch(()=>({}));
    return response.ok && result.events_received===1 && !result.error?"accepted":"failed";
  }
  const secret=process.env.GA4_API_SECRET;
  if(!secret) return "not_configured";
  if(!attr.clientId) return "no_attribution";
  // GA4 purchase value excludes tax. The Stripe gross received is reported in the admin ledger.
  const vat=Number(session.metadata?.vat_thb);
  const tax=Number.isFinite(vat) && vat>=0 && vat<=value?vat:0;
  const net=Math.round((value-tax)*100)/100;
  const response=await fetch("https://www.google-analytics.com/mp/collect?measurement_id="+encodeURIComponent(GA4_MEASUREMENT_ID)+"&api_secret="+encodeURIComponent(secret),{
    method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({client_id:attr.clientId,timestamp_micros:event.timestamp_ms*1000,
      consent:{ad_user_data:"GRANTED",ad_personalization:"GRANTED"},
      events:[{name:"purchase",params:{transaction_id:event.id,currency:"THB",value:net,tax,
        ...(attr.sessionCookie ? {session_id:attr.sessionCookie} : {}),
        items:[{item_id:session.metadata?.product_id??"aed",price:net,quantity:1}]}}]}),signal:AbortSignal.timeout(10000)});
  // HTTP receipt is not a guarantee of GA4 processing/attribution.
  return response.ok?"accepted":"failed";
}

export async function reportPaidChannels(session:Stripe.Checkout.Session){
  const event=verifiedPaidSession(session);
  if(!event || process.env.AED_PAID_CHANNELS_ENABLED==="false") return;
  const results=await Promise.allSettled(CHANNELS.map(channel=>deliverChannel(session.id,channel,paidChannelOperation,
    attr=>deliverToPlatform(channel,attr,session,event))));
  if(results.some(r=>r.status==="rejected")) throw new Error("Paid channel retry");
}
