import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import {readFileSync} from "node:fs";
import worker,{makeRequest,tools} from "../worker/index.js";

function setup(){
  const sqlite=new DatabaseSync(":memory:");
  sqlite.exec(readFileSync(new URL("../drizzle/0000_video_jobs.sql",import.meta.url),"utf8"));
  const db={prepare(sql){
    const st=sqlite.prepare(sql);
    return {bind(...values){return {first:async()=>st.get(...values),all:async()=>({results:st.all(...values)}),run:async()=>({meta:{changes:Number(st.run(...values).changes)}})} }};
  }};
  return {DB:db,META_MODEL_API_KEY:"mock-key-not-real",VIDEO_GENERATION_ENABLED:"true",VIDEO_MONTHLY_BUDGET_USD:"1"};
}
async function rpc(env,method,params={},user="owner1"){
  const req=new Request("https://example.test/mcp",{method:"POST",headers:{...(user?{"oai-authenticated-user-id":user}:{}),"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method,params})});
  return (await (await worker.fetch(req,env)).json()).result;
}
const call=(env,name,args={},user)=>rpc(env,"tools/call",{name,arguments:args},user);
const quote=(env,duration=10,user)=>call(env,"estimate_video",{prompt:"A red AED on a shelf",duration},user);
const approve=(env,id,user)=>call(env,"generate_video",{quote_id:id,approved_max_usd:4.8,confirm_paid_generation:true},user);

test("pricing and validation",()=>{
  assert.equal(makeRequest({prompt:"A scene",duration:30}).cost_cents,240);
  assert.throws(()=>makeRequest({prompt:"A scene",duration:31}));
  assert.throws(()=>makeRequest({prompt:"A scene",duration:10,image_urls:["http://localhost/x"]}));
  assert.throws(()=>makeRequest({prompt:"A scene",duration:10,mode:"continue"}));
  const prev={provider_status:"completed",provider_id:"video_abc",duration:10,request_json:'{"ratio":"16:9"}'};
  const next=makeRequest({prompt:"Continue",duration:5,mode:"continue"},prev);
  assert.equal(next.cost_cents,120); assert.equal(next.body.previous_video.video_id,"video_abc");
});
test("discovery, tool metadata and authentication",async()=>{
  const env=setup();
  assert.deepEqual((await rpc(env,"server/discover",{},"")).supportedVersions,["2026-07-28"]);
  assert.equal((await rpc(env,"tools/list",{},"")).tools.length,tools.length);
  assert.equal((await call(env,"video_connection_status",{},"")).isError,true);
  assert.equal((await call(env,"video_connection_status")).structuredContent.paid_enabled,true);
});
test("disabled generation, exact estimate and cross-user protection",async()=>{
  const env=setup(); env.VIDEO_GENERATION_ENABLED="false";
  const q=(await quote(env)).structuredContent; assert.equal(q.estimated_cost_usd,0.8);
  assert.equal((await approve(env,q.quote_id)).isError,true);
  assert.equal((await call(env,"video_status",{job_id:q.quote_id},"other")).isError,true);
  assert.equal((await call(env,"get_video_budget")).structuredContent.reserved_usd,0);
});
test("paid approval, monthly guard, single submission and status, all provider calls mocked",async()=>{
  const env=setup();
  const original=globalThis.fetch;let postCount=0;
  globalThis.fetch=async (url,{method,body})=>{
    if(method==="POST"){
      postCount++;const req=JSON.parse(body);assert.equal(req.model,"muse-video-2.0");
      return Response.json({id:"video_test",status:"queued"});
    }
    return Response.json({id:"video_test",status:"completed"});
  };
  try{
    const q1=(await quote(env)).structuredContent,q2=(await quote(env)).structuredContent;
    const denied=await call(env,"generate_video",{quote_id:q1.quote_id,approved_max_usd:0.5,confirm_paid_generation:true});
    assert.equal(denied.isError,true);
    const results=await Promise.all([approve(env,q1.quote_id),approve(env,q1.quote_id),approve(env,q2.quote_id)]);
    assert.equal(postCount,1);
    assert.ok(results.some(r=>r.isError));
    assert.equal((await call(env,"get_video_budget")).structuredContent.reserved_usd,0.8);
    const done=await call(env,"video_status",{job_id:q1.quote_id});
    assert.equal(done.structuredContent.provider_status,"completed");
    assert.match(done.structuredContent.download_url,/\/download\//);
    assert.equal((await approve(env,q1.quote_id)).structuredContent.state,"completed");
    assert.equal(postCount,1);
  }finally{globalThis.fetch=original;}
});
test("ambiguous submit retains reservation and never retries quote",async()=>{
  const env=setup();const original=globalThis.fetch;let posts=0;
  globalThis.fetch=async()=>{posts++;throw Error("timeout");};
  try{
    const q=(await quote(env)).structuredContent;
    assert.equal((await approve(env,q.quote_id)).structuredContent.state,"submission_unknown");
    await approve(env,q.quote_id);
    assert.equal(posts,1);
    assert.equal((await call(env,"get_video_budget")).structuredContent.reserved_usd,0.8);
  }finally{globalThis.fetch=original;}
});
