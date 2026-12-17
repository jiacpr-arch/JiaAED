import {describe,expect,it,vi} from "vitest";
import type Stripe from "stripe";
import {deliverChannel,verifiedPaidSession} from "./paid-channel-delivery";
const paid=()=>({id:"cs_live_Synthetic",livemode:true,mode:"payment",payment_status:"paid",currency:"thb",amount_total:10000,
  metadata:{product_id:"primedic-y2",openai_storefront:"1",aed_paid_channels:"v1"},
  payment_intent:{status:"succeeded",amount_received:10000,latest_charge:{created:Math.floor(Date.now()/1000),amount_refunded:0}}}) as unknown as Stripe.Checkout.Session;
describe("confirmed online purchase",()=>{
  it("rejects test, pending, untagged or refunded sessions",()=>{
    expect(verifiedPaidSession(paid())).not.toBeNull();
    expect(verifiedPaidSession({...paid(),livemode:false})).toBeNull();
    expect(verifiedPaidSession({...paid(),payment_status:"unpaid"})).toBeNull();
    expect(verifiedPaidSession({...paid(),metadata:{product_id:"primedic-y2"}})).toBeNull();
    const s=paid(); (s.payment_intent as Stripe.PaymentIntent).amount_received=1;
    expect(verifiedPaidSession(s)).toBeNull();
    const refunded=paid(); ((refunded.payment_intent as Stripe.PaymentIntent).latest_charge as Stripe.Charge).amount_refunded=100;
    expect(verifiedPaidSession(refunded)).toBeNull();
  });
  it("retries failed delivery once and skips after acceptance",async()=>{
    let accepted=false;
    const op=vi.fn(async (name:string,args:Record<string,unknown>)=>{
      if(name==="claim") return accepted?{state:"skip"}:{state:"send",lease:"test",attribution:{gclid:"synthetic"}};
      if(name==="allowed") return true;
      if(name==="finish") accepted=args.status==="accepted";
      return {};
    });
    const submit=vi.fn().mockResolvedValueOnce("failed").mockResolvedValue("accepted");
    await expect(deliverChannel("cs_live_Synthetic","google",op,submit)).rejects.toThrow();
    await deliverChannel("cs_live_Synthetic","google",op,submit);
    await deliverChannel("cs_live_Synthetic","google",op,submit);
    expect(submit).toHaveBeenCalledTimes(2);
  });
  it("never submits after withdrawal",async()=>{
    const op=vi.fn(async (name:string)=>name==="claim"?{state:"send",lease:"test"}:false);
    const submit=vi.fn();
    await deliverChannel("cs_live_Synthetic","meta",op,submit);
    expect(submit).not.toHaveBeenCalled();
  });
});