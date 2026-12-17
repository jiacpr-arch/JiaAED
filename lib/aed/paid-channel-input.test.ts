import {describe,expect,it} from "vitest";
import {purchaseAttribution} from "./paid-channel-input";
import {GA4_MEASUREMENT_ID} from "./ga4";
describe("checkout attribution",()=>{
  it("reads only bounded identifiers; never copies arbitrary checkout fields",()=>{
    expect(purchaseAttribution("_ga=GA1.1.123.456; _gcl_aw=GCL.100.ABC; _fbp=fb.1.100.123",{email:"synthetic@example.test",gbraid:"BRAID"})).toEqual(
      {google:{gclid:"ABC"},meta:{fbp:"fb.1.100.123"},ga4:{clientId:"123.456"}});
  });
  it("rejects malformed and repeated cookies and malformed click IDs",()=>{
    expect(purchaseAttribution("_fbc=wrong; _gcl_aw=GCL.1.A; _gcl_aw=GCL.1.B",{gclid:"invalid email",wbraid:"valid_id"})).toEqual(
      {google:{wbraid:"valid_id"},meta:{},ga4:{}});
  });
  it("preserves only the consented GA4 stream session cookie and client ID",()=>{
    const name="_ga_"+GA4_MEASUREMENT_ID.slice(2);
    const gs2="GS2.1.s1797490000$o1$g1$t1797490050";
    expect(purchaseAttribution("_ga=GA1.1.123.456; "+name+"="+encodeURIComponent(gs2),{}).ga4).toEqual({clientId:"123.456",sessionCookie:gs2});
    const gs1="GS1.1.1797490000.1.0.1797490050.0.0.0";
    expect(purchaseAttribution("_ga=GA1.1.123.456; "+name+"="+gs1,{}).ga4).toEqual({clientId:"123.456",sessionCookie:gs1});
    for(const cookie of [
      "_ga_OTHER="+gs2,
      name+"=invalid%ZZ",
      name+"="+gs2+"; "+name+"="+gs1,
      name+"=GS2.1."+ "a".repeat(101),
      name+"=GS2.1.s1@example.test"
    ]) expect(purchaseAttribution("_ga=GA1.1.123.456; "+cookie,{}).ga4).toEqual({clientId:"123.456"});
    expect(purchaseAttribution(name+"="+gs2,{}).ga4).toEqual({});
  });
});