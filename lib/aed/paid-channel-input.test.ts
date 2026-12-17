import {describe,expect,it} from "vitest";
import {purchaseAttribution} from "./paid-channel-input";
describe("checkout attribution",()=>{
  it("reads only bounded identifiers; never copies arbitrary checkout fields",()=>{
    expect(purchaseAttribution("_ga=GA1.1.123.456; _gcl_aw=GCL.100.ABC; _fbp=fb.1.100.123",{email:"synthetic@example.test",gbraid:"BRAID"})).toEqual(
      {google:{gclid:"ABC"},meta:{fbp:"fb.1.100.123"},ga4:{clientId:"123.456"}});
  });
  it("rejects malformed and repeated cookies and malformed click IDs",()=>{
    expect(purchaseAttribution("_fbc=wrong; _gcl_aw=GCL.1.A; _gcl_aw=GCL.1.B",{gclid:"invalid email",wbraid:"valid_id"})).toEqual(
      {google:{wbraid:"valid_id"},meta:{},ga4:{}});
  });
});