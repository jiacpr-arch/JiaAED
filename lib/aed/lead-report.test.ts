import {describe,expect,it} from "vitest";
import {summarizeLeadConversions,type LeadReportRow} from "./lead-report";
const row=(id:string,patch:Partial<LeadReportRow>={}):LeadReportRow=>({id,source:"mini_form",status:"new",marketing_consent:false,gclid:null,fbclid:null,utm_source:null,...patch});
describe("persisted lead reporting",()=>{
  it("excludes abandoned/spam and duplicates, separates click evidence and actual LINE chat, and counts latest Meta result once",()=>{
    const rows=[row("a",{marketing_consent:true,gclid:"click",source:"quote_page_redesign"}),row("a",{marketing_consent:true,gclid:"click",source:"quote_page_redesign"}),row("b",{source:"line_chat"}),row("c",{source:"partial_quote"}),row("d",{status:"spam"}),row("e",{marketing_consent:true,fbclid:"fbclick"}),row("f",{gclid:"stale_unconsented"})];
    const event=(lead_id:string,status:string,created_at:string)=>({event_name:"meta_capi_delivery",properties:{lead_id,status},created_at});
    const summary=summarizeLeadConversions(rows,[event("a","failed","2026-12-16T00:00:00Z"),event("a","accepted","2026-12-17T00:00:00Z"),event("b","accepted","2026-12-17T00:00:00Z"),event("d","accepted","2026-12-17T00:00:00Z")]);
    expect(summary.total).toBe(4);
    expect(summary.consented).toBe(2);
    expect(summary.sources).toEqual(expect.arrayContaining([{label:"ฟอร์มขอใบเสนอราคา",n:1},{label:"LINE Chat ที่บันทึกจริง",n:1},{label:"ฟอร์มติดต่อ",n:2}]));
    expect(summary.evidence).toEqual(expect.arrayContaining([{label:"พบ Google click ID",n:1},{label:"พบ Meta click ID",n:1},{label:"ไม่ยินยอมการตลาด / ไม่ระบุที่มา",n:2}]));
    expect(summary.meta).toEqual(expect.arrayContaining([{label:"API ตอบรับ",n:1},{label:"ไม่มีบันทึกการส่ง",n:1}]));
  });
});
