const MODEL = "muse-video-2.0";
const BASE = "https://api.meta.ai/v1";
const RATE_CENTS = 8;
const RATIOS = ["16:9", "9:16", "4:3", "3:4", "1:1", "21:9"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const VID = /^video_[A-Za-z0-9_-]{1,200}$/;
const config = env => {
  const budget = Number(env.VIDEO_MONTHLY_BUDGET_USD || 0);
  const validBudget = Number.isFinite(budget) && budget > 0 && budget <= 10000;
  const key = typeof env.META_MODEL_API_KEY === "string" && env.META_MODEL_API_KEY.trim().length > 0;
  return { key_configured: key, paid_enabled: env.VIDEO_GENERATION_ENABLED === "true" && key && validBudget,
    budget_cents: validBudget ? Math.floor(budget * 100) : 0, database_ready: !!env.DB, archive_ready: !!env.BUCKET };
};
const json = (data, status = 200) => Response.json(data,{status,headers:{"cache-control":"no-store","x-content-type-options":"nosniff"}});
const fail = message => { throw new Error(message); };
const now = () => Date.now();
const month = () => new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit"}).format(new Date());
const dollars = cents => cents / 100;
const checkedId = id => { if (typeof id !== "string" || !UUID.test(id)) fail("Invalid JIA job ID."); return id; };
function requireDB(env) { if (!env.DB) fail("Database is not ready."); return env.DB; }
function owner(req) { const id = req.headers.get("oai-authenticated-user-id"); if (!id) fail("Sign in to the private JIA site."); return id; }
function checkObject(args) { if (!args || typeof args !== "object" || Array.isArray(args)) fail("Invalid arguments."); }
function httpsRefs(list, max, field) {
  if (list === undefined) return [];
  if (!Array.isArray(list) || list.length > max) fail(field+" exceeds the supported maximum.");
  return list.map(value => {
    if (typeof value !== "string" || value.length > 2048) fail("Invalid reference URL.");
    let u; try { u = new URL(value); } catch { fail("Reference must be a public HTTPS URL."); }
    const host=u.hostname.toLowerCase();
    if (u.protocol !== "https:" || u.username || u.password || u.port || !host.includes(".") || /^\d/.test(host) || /(^|\.)(localhost|local|internal|test|invalid)$/.test(host)) fail("Reference must be a public HTTPS URL without credentials.");
    return { [field]: u.toString() };
  });
}
export function makeRequest(args, previous = null) {
  checkObject(args);
  if (typeof args.prompt !== "string" || !args.prompt.trim() || args.prompt.length > 6000) fail("Prompt must be 1–6000 characters.");
  if (!Number.isInteger(args.duration) || args.duration < 4 || args.duration > 30) fail("Duration must be an integer between 4 and 30 seconds.");
  const ratio=args.ratio??"16:9";
  if (!RATIOS.includes(ratio)) fail("Unsupported aspect ratio.");
  const mode=args.mode??"create";
  if (!["create","continue","edit"].includes(mode)) fail("Unsupported mode.");
  const images=httpsRefs(args.image_urls,20,"image_url"), audios=httpsRefs(args.audio_urls,5,"audio_url");
  if (mode === "create" && args.source_job_id !== undefined) fail("Create mode does not accept a source job.");
  if (mode !== "create" && (!previous || previous.provider_status !== "completed" || !VID.test(previous.provider_id) || previous.duration < 4 || previous.duration > 30)) fail("A completed JIA video job is required for editing or continuation.");
  if (mode === "continue" && previous && JSON.parse(previous.request_json).ratio !== ratio) fail("Continuation must use the same aspect ratio as the source.");
  const body={model:MODEL,prompt:args.prompt.trim(),duration:args.duration,ratio,resolution:"720p"};
  if(images.length) body.reference_images=images;
  if(audios.length) body.reference_audios=audios;
  if(mode==="continue") body.previous_video={video_id:previous.provider_id};
  if(mode==="edit") body.reference_videos=[{video_id:previous.provider_id}];
  const input_seconds=mode==="create"?0:previous.duration;
  return {body,input_seconds,cost_cents:(args.duration+input_seconds)*RATE_CENTS};
}
const reqSchema = {type:"object",additionalProperties:false,required:["prompt","duration"],properties:{
  prompt:{type:"string",minLength:1,maxLength:6000,description:"Shot description, dialogue and visual direction. For medical training use reviewed material and manikins; output requires human review."},
  duration:{type:"integer",minimum:4,maximum:30},ratio:{type:"string",enum:RATIOS,default:"16:9"},
  mode:{type:"string",enum:["create","continue","edit"],default:"create"},source_job_id:{type:"string",description:"JIA job ID of a completed video for edit or continuation."},
  image_urls:{type:"array",maxItems:20,items:{type:"string",format:"uri"},description:"Public HTTPS URLs for images you own or have permission to use; refer to @Image1 etc."},
  audio_urls:{type:"array",maxItems:5,items:{type:"string",format:"uri"},description:"Public HTTPS URLs for authorized audio; refer to @Audio1 etc."}
}};
const jobSchema={type:"object",additionalProperties:false,required:["job_id"],properties:{job_id:{type:"string",format:"uuid"}}};
const empty={type:"object",additionalProperties:false,properties:{}};
function tool(name,title,description,inputSchema,readOnlyHint=false,idempotentHint=false,openWorldHint=false){
  return {name,title,description,inputSchema,annotations:{title,readOnlyHint,destructiveHint:false,idempotentHint,openWorldHint}};
}
export const tools=[
  tool("video_connection_status","JIA connection status","Check setup, available budget configuration, and whether paid generation is enabled. Never exposes credentials.",empty,true,true),
  tool("estimate_video","Estimate video price","Calculate a Muse Video 2 estimate and create a private 15-minute quote. No provider request or charge. Show price and request explicit user approval before calling generate_video.",reqSchema),
  tool("generate_video","Generate paid Muse Video 2 clip","Submit exactly one paid video job using an unexpired quote. ONLY call after the user explicitly approves this exact quote and price. Do not invent approvals or retry a submission with unknown status. Never publishes.",{type:"object",additionalProperties:false,required:["quote_id","approved_max_usd","confirm_paid_generation"],properties:{quote_id:{type:"string",format:"uuid"},approved_max_usd:{type:"number",minimum:0.32,maximum:4.8},confirm_paid_generation:{type:"boolean",const:true}}},false,true,true),
  tool("video_status","Check video status","Check latest job state and return an authenticated download link when completed; no new render. Poll at most every 15 seconds.",jobSchema,true,true,true),
  tool("list_video_jobs","List your video jobs","List up to 50 recent jobs and estimates for your own account.",{type:"object",additionalProperties:false,properties:{limit:{type:"integer",minimum:1,maximum:50,default:20}}},true,true),
  tool("get_video_budget","Check monthly video budget","Report conservative reserved spend for this Bangkok calendar month, configured budget and remaining estimated amount. Not a Meta invoice.",empty,true,true),
  tool("archive_video","Archive completed video","Copy a completed clip into the private JIA media archive. Requires explicit request. Never publishes. Storage usage may incur hosting charges.",jobSchema,false,true,true)
];
function view(row, origin) {
  if (!row) return null;
  return {job_id:row.id, state:row.state, provider_status:row.provider_status??null, duration:row.duration,
    estimated_cost_usd:dollars(row.cost_cents), quoted_at:new Date(row.created_at).toISOString(), expires_at:new Date(row.expires_at).toISOString(),
    archived:!!row.archived, download_url:row.provider_status==="completed" ? origin+"/download/"+row.id : null};
}
async function getJob(env, user,id) {
  const row=await requireDB(env).prepare("SELECT * FROM video_jobs WHERE id=? AND owner=?").bind(checkedId(id),user).first();
  if(!row) fail("Job not found.");
  return row;
}
async function budget(env) {
  const cfg=config(env);
  const row=await requireDB(env).prepare("SELECT COALESCE(SUM(cost_cents),0) AS used FROM video_jobs WHERE month=? AND state!='quoted'").bind(month()).first();
  const used=Number(row?.used??0);
  return {month:month(),monthly_limit_usd:dollars(cfg.budget_cents),reserved_usd:dollars(used),
    remaining_usd:dollars(Math.max(0,cfg.budget_cents-used)),paid_enabled:cfg.paid_enabled, note:"Reservation ledger, not provider-confirmed charges. Failed/ambiguous requests remain reserved until manually reconciled."};
}
async function provider(env,path,opts={}) {
  if (!config(env).key_configured) fail("Meta API key is not configured.");
  return fetch(BASE+path,{method:opts.method??"GET",headers:{Authorization:"Bearer "+env.META_MODEL_API_KEY,...(opts.body?{"content-type":"application/json"}:{})},
    body:opts.body?JSON.stringify(opts.body):undefined,redirect:"error",signal:AbortSignal.timeout(25000)});
}
async function refresh(env,row,user) {
  if (!row.provider_id || row.provider_status==="completed" || row.provider_status==="failed") return row;
  const res=await provider(env,"/videos/"+encodeURIComponent(row.provider_id));
  if (!res.ok) fail("Provider status currently unavailable (HTTP "+res.status+"). No new render was started.");
  const data=await res.json();
  if (!["queued","in_progress","completed","failed"].includes(data.status)) fail("Unrecognized provider status.");
  await env.DB.prepare("UPDATE video_jobs SET provider_status=?,state=?,updated_at=? WHERE id=? AND owner=? AND (provider_status IS NULL OR provider_status NOT IN ('completed','failed'))")
    .bind(data.status,data.status,now(),row.id,user).run();
  return getJob(env,user,row.id);
}
async function execute(name,args,req,env){
  checkObject(args);
  const origin=new URL(req.url).origin;
  if(name==="video_connection_status") {
    const cfg=config(env);
    return {model:MODEL,price_per_second_usd:0.08,key_configured:cfg.key_configured,paid_enabled:cfg.paid_enabled,monthly_limit_usd:dollars(cfg.budget_cents),
      database_ready:cfg.database_ready,archive_ready:cfg.archive_ready,live_api_tested:false,note:"This checks local configuration only. No paid render is performed. Enable only after setting a Meta API key and budget."};
  }
  const user=owner(req);
  if(name==="estimate_video"){
    const source=args.source_job_id===undefined?null:await getJob(env,user,args.source_job_id);
    const quote=makeRequest(args,source);
    quote.body.safety_identifier="jia_"+Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(user)))).map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,48);
    const id=crypto.randomUUID(), ts=now();
    await requireDB(env).prepare("INSERT INTO video_jobs(id,owner,request_json,duration,input_seconds,cost_cents,state,created_at,expires_at,updated_at) VALUES(?,?,?,?,?,?,'quoted',?,?,?)")
      .bind(id,user,JSON.stringify(quote.body),args.duration,quote.input_seconds,quote.cost_cents,ts,ts+15*60*1000,ts).run();
    return {quote_id:id, model:MODEL, output_seconds:args.duration, input_video_seconds:quote.input_seconds, estimated_cost_usd:dollars(quote.cost_cents),
      expires_at:new Date(ts+15*60*1000).toISOString(),paid_enabled:config(env).paid_enabled, note:"No charge. Obtain explicit user approval before generating."};
  }
  if(name==="get_video_budget") return budget(env);
  if(name==="list_video_jobs"){
    const limit=args.limit??20;
    if(!Number.isInteger(limit)||limit<1||limit>50) fail("Invalid limit.");
    const rows=await requireDB(env).prepare("SELECT * FROM video_jobs WHERE owner=? ORDER BY created_at DESC LIMIT ?").bind(user,limit).all();
    return {jobs:rows.results.map(x=>view(x,origin))};
  }
  if(name==="generate_video") {
    const cfg=config(env);
    if(!cfg.paid_enabled) fail("Paid generation disabled. Configure META_MODEL_API_KEY, VIDEO_MONTHLY_BUDGET_USD and VIDEO_GENERATION_ENABLED=true first.");
    if(args.confirm_paid_generation!==true) fail("Explicit approval required.");
    const row=await getJob(env,user,args.quote_id);
    if(row.state!=="quoted") return {...view(row,origin),note:"Quote already used. No duplicate render submitted. If submission is unknown, reconcile with Meta before another attempt."};
    if(typeof args.approved_max_usd!=="number" || !Number.isFinite(args.approved_max_usd) || Math.round(args.approved_max_usd*100)<row.cost_cents || args.approved_max_usd>4.8) fail("Approved amount is insufficient or invalid.");
    const ts=now(),m=month();
    // One atomic SQL update reserves the cost across all callers before network I/O.
    const result=await env.DB.prepare("UPDATE video_jobs SET state='submitting',month=?,updated_at=? WHERE id=? AND owner=? AND state='quoted' AND expires_at>=? AND cost_cents+(SELECT COALESCE(SUM(cost_cents),0) FROM video_jobs WHERE month=? AND state!='quoted')<=?")
      .bind(m,ts,row.id,user,ts,m,cfg.budget_cents).run();
    if(result.meta?.changes!==1){
      const latest=await getJob(env,user,row.id);
      if(latest.state!=="quoted") return {...view(latest,origin),note:"Already reserved; no duplicate render."};
      fail("Quote expired or monthly budget exceeded. Request a fresh estimate or check budget.");
    }
    try {
      const response=await provider(env,"/videos",{method:"POST",body:JSON.parse(row.request_json)});
      if(!response.ok) fail("Provider returned HTTP "+response.status);
      const data=await response.json();
      if(!VID.test(data.id)||!["queued","in_progress","completed","failed"].includes(data.status)) fail("Unrecognized provider response.");
      await env.DB.prepare("UPDATE video_jobs SET provider_id=?,provider_status=?,state=?,updated_at=? WHERE id=? AND owner=?")
        .bind(data.id,data.status,data.status,now(),row.id,user).run();
      return view(await getJob(env,user,row.id),origin);
    } catch {
      await env.DB.prepare("UPDATE video_jobs SET state='submission_unknown',updated_at=? WHERE id=? AND owner=? AND state='submitting'").bind(now(),row.id,user).run();
      return {...view(await getJob(env,user,row.id),origin),note:"Submission unverified. Budget reserved; do not retry automatically. Check Meta developer console first."};
    }
  }
  if(name==="video_status") return view(await refresh(env,await getJob(env,user,args.job_id),user),origin);
  if(name==="archive_video"){
    let row=await refresh(env,await getJob(env,user,args.job_id),user);
    if(row.provider_status!=="completed") fail("Video not yet completed.");
    if(!env.BUCKET) fail("Archive storage not configured.");
    if(!row.archived){
      const res=await provider(env,"/videos/"+encodeURIComponent(row.provider_id)+"/content");
      if(!res.ok||!res.body) fail("Provider video is unavailable, perhaps expired.");
      await env.BUCKET.put("videos/"+row.id+".mp4",res.body,{httpMetadata:{contentType:"video/mp4"}});
      await env.DB.prepare("UPDATE video_jobs SET archived=1,updated_at=? WHERE id=? AND owner=?").bind(now(),row.id,user).run();
      row=await getJob(env,user,row.id);
    }
    return view(row,origin);
  }
  fail("Unknown tool.");
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function page(env){
  const cfg=config(env);
  return `<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>JIA Video MCP</title><style>
  :root{font-family:system-ui,sans-serif;color:#18243a;background:#f4f7fb}body{margin:0}header{background:#142b4c;color:#fff;padding:26px 5vw;font-size:20px;font-weight:750}main{max-width:700px;margin:48px auto;padding:0 24px}h1{font-size:36px;color:#142b4c;margin:0 0 12px}p{line-height:1.65}section{background:white;border:1px solid #dce3ed;border-radius:16px;padding:24px;margin:24px 0}h2{font-size:20px;margin:0 0 12px}.status{display:inline-block;padding:8px 12px;border-radius:8px;background:#e9f1fb;color:#195189;font-weight:700}code{overflow-wrap:anywhere;background:#eef2f8;border-radius:4px;padding:2px 5px}a{color:#1654a2}li{line-height:1.8}small{color:#56647b}</style><header>JIA · VIDEO MCP</header><main><h1>ผลิตวิดีโอด้วย Muse Video 2</h1><p>ระบบส่วนตัวสำหรับสั่งสร้างวิดีโอจาก ChatGPT และ Codex พร้อมประเมินต้นทุนก่อนส่งงาน</p>
  <section><h2>สถานะการเชื่อมต่อ</h2><span class="status">${cfg.paid_enabled?"เปิดการสร้างแบบมีค่าใช้จ่าย":"ยังไม่เปิดการสร้างแบบมีค่าใช้จ่าย"}</span><p>API Key: ${cfg.key_configured?"ตั้งค่าแล้ว":"ยังไม่ได้ตั้งค่า"} · ฐานข้อมูล: ${cfg.database_ready?"มี binding":"ยังไม่พร้อม"} · คลังวิดีโอ: ${cfg.archive_ready?"มี binding":"ยังไม่พร้อม"}</p><p>วงเงินเดือนนี้: $ ${esc(dollars(cfg.budget_cents))} · ค่าบริการ Meta $0.08/วินาทีวิดีโอเข้าและออก</p><small>สถานะนี้ไม่ได้ยืนยันการเรียก API จริง</small></section>
  <section><h2>ใช้งานผ่าน ChatGPT</h2><ol><li>เลือกปลั๊กอิน <strong>JIA Video MCP</strong></li><li>ขอประเมินราคาวิดีโอก่อนสร้าง เช่น คลิปแนะนำ JIA ความยาว 10 วินาที</li><li>อนุมัติราคา แล้วสั่งสร้างและตรวจสถานะ; เมื่อเสร็จดาวน์โหลดหรือเก็บเข้าคลัง</li></ol><p><strong>ไม่มีการเผยแพร่วิดีโออัตโนมัติ</strong> กรุณาตรวจความถูกต้องของสื่อทางการแพทย์ก่อนนำไปใช้</p></section>
  <section><h2>สำหรับผู้ดูแล</h2><p>ตั้งค่า secret <code>META_MODEL_API_KEY</code> ที่ระบบ Environment variables เท่านั้น ตั้ง <code>VIDEO_MONTHLY_BUDGET_USD</code> เป็นวงเงินที่อนุมัติ และ <code>VIDEO_GENERATION_ENABLED</code> เป็น <code>true</code> แล้ว deploy ใหม่</p></section></main></html>`;
}
export default {async fetch(req,env){
  const url=new URL(req.url);
  if(req.method==="GET"&&url.pathname==="/") return new Response(page(env),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","content-security-policy":"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'","x-content-type-options":"nosniff"}});
  if(req.method==="GET"&&url.pathname.startsWith("/download/")){
    try{
      const user=owner(req),row=await getJob(env,user,url.pathname.slice(10));
      if(row.provider_status!=="completed") return json({error:"Video not completed."},409);
      if(row.archived&&env.BUCKET){
        const object=await env.BUCKET.get("videos/"+row.id+".mp4");
        if(object) return new Response(object.body,{headers:{"content-type":"video/mp4","content-disposition":'attachment; filename="jia-'+row.id+'.mp4"',"cache-control":"private, no-store","x-content-type-options":"nosniff"}});
      }
      const response=await provider(env,"/videos/"+encodeURIComponent(row.provider_id)+"/content");
      if(!response.ok||!response.body) return json({error:"Provider content unavailable."},502);
      return new Response(response.body,{headers:{"content-type":"video/mp4","content-disposition":'attachment; filename="jia-'+row.id+'.mp4"',"cache-control":"private, no-store","x-content-type-options":"nosniff"}});
    } catch {return json({error:"Download not authorized or unavailable."},404);}
  }
  if(url.pathname!=="/mcp") return json({error:"Not found."},404);
  if(req.method!=="POST") return new Response(null,{status:405,headers:{allow:"POST"}});
  let rpc;
  try { const body=await req.text(); if(body.length>100000) return json({error:"Request too large"},413); rpc=JSON.parse(body); }
  catch {return json({jsonrpc:"2.0",id:null,error:{code:-32700,message:"Parse error"}},400);}
  if(!rpc||rpc.jsonrpc!=="2.0"||typeof rpc.method!=="string") return json({jsonrpc:"2.0",id:null,error:{code:-32600,message:"Invalid Request"}},400);
  const id=rpc.id??null, respond=result=>json({jsonrpc:"2.0",id,result});
  if(rpc.method==="server/discover") return respond({supportedVersions:["2026-07-28"],capabilities:{tools:{}},serverInfo:{name:"jia-video-mcp",version:"1.0.0"}});
  if(rpc.method==="initialize") return respond({protocolVersion:"2025-03-26",capabilities:{tools:{}},serverInfo:{name:"jia-video-mcp",version:"1.0.0"}});
  if(rpc.method.startsWith("notifications/")&&rpc.id===undefined) return new Response(null,{status:202});
  if(rpc.method==="ping") return respond({});
  if(rpc.method==="tools/list") return respond({tools});
  if(rpc.method==="tools/call"){
    try {
      // Tool metadata is discoverable by the platform; every tool call requires a signed-in visitor.
      owner(req);
      const result=await execute(rpc.params?.name,rpc.params?.arguments??{},req,env);
      return respond({content:[{type:"text",text:JSON.stringify(result,null,2)}],structuredContent:result});
    } catch(error) {
      const message=error instanceof Error ? error.message : "Operation failed.";
      // Never return implementation or credential errors from D1/fetch.
      const safe=/^(D1_|SQLITE_|fetch failed|The operation was aborted|Network connection lost)/i.test(message)?"Backend unavailable. Please check configuration.":message.slice(0,300);
      return respond({isError:true,content:[{type:"text",text:safe}]});
    }
  }
  return json({jsonrpc:"2.0",id,error:{code:-32601,message:"Method not found"}});
}};
