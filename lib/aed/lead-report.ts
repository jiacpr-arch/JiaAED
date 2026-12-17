// Reporting only: count persisted, non-partial and non-spam CRM rows, not clicked buttons or client beacons.
export type LeadReportRow = {id:string; source:string|null; status:string|null; marketing_consent:boolean|null; gclid:string|null; fbclid:string|null; utm_source:string|null};
export type LeadDeliveryEvent = {event_name:string;properties:Record<string,unknown>|null;created_at:string};
export function isReportableLead(lead:LeadReportRow):boolean {
  return !/^partial/i.test(lead.source??"") && (lead.status??"").toLowerCase()!=="spam";
}
export function leadEvidence(lead:LeadReportRow):string {
  if(!lead.marketing_consent) return "ไม่ยินยอมการตลาด / ไม่ระบุที่มา";
  const google=!!lead.gclid,meta=!!lead.fbclid;
  if(google && meta) return "พบทั้ง Google และ Meta click ID";
  if(google) return "พบ Google click ID";
  if(meta) return "พบ Meta click ID";
  if(lead.utm_source) return "มี UTM เท่านั้น";
  return "ไม่พบหลักฐานที่มา";
}
function leadSource(lead:LeadReportRow):string {
  const source=lead.source??"";
  if(source==="quote_page_redesign" || source==="quote_form" || source.startsWith("quote_")) return "ฟอร์มขอใบเสนอราคา";
  if(source==="mini_form" || source==="lead_form" || source.startsWith("mini_")) return "ฟอร์มติดต่อ";
  if(source==="line_chat") return "LINE Chat ที่บันทึกจริง";
  return "ช่องทางอื่น / ไม่ระบุ";
}
function counts(labels:string[]){
  const map=new Map<string,number>();
  for(const label of labels)map.set(label,(map.get(label)??0)+1);
  return [...map].map(([label,n])=>({label,n})).sort((a,b)=>b.n-a.n);
}
export function summarizeLeadConversions(rows:LeadReportRow[],events:LeadDeliveryEvent[]){
  const leads=[...new Map(rows.filter(isReportableLead).map(l=>[l.id,l])).values()];
  const consented=leads.filter(l=>l.marketing_consent);
  const ids=new Set(consented.map(l=>l.id));
  const latest=new Map<string,{status:string;time:number}>();
  for(const event of events){
    if(event.event_name!=="meta_capi_delivery")continue;
    const id=event.properties?.lead_id,status=event.properties?.status;
    const time=Date.parse(event.created_at);
    if(typeof id!=="string" || !ids.has(id) || typeof status!=="string" || !Number.isFinite(time))continue;
    const old=latest.get(id);
    if(!old || time>=old.time)latest.set(id,{status,time});
  }
  const delivery=consented.map(l=>{
    const status=latest.get(l.id)?.status;
    return status==="accepted"?"API ตอบรับ":status==="failed"?"ส่งไม่สำเร็จ":status?"ยังไม่ยืนยัน / ถูกข้าม":"ไม่มีบันทึกการส่ง";
  });
  return {total:leads.length,consented:consented.length,sources:counts(leads.map(leadSource)),evidence:counts(leads.map(leadEvidence)),meta:counts(delivery)};
}
