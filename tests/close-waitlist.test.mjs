import { test } from 'node:test';
import assert from 'node:assert/strict';
import { closeWaitlist } from '../scripts/close-waitlist.mjs';
const accountId='a'.repeat(32), databaseId='11111111-1111-4111-8111-111111111111';
const args={accountId,databaseId,project:'workflolabs',token:'test',confirm:'DELETE-WAITLIST'};
const binding={DB:{id:databaseId}};
function fake({mode='closed',active='closed',bound=databaseId,querySuccess=true,remaining=0,changeAfter=false}={}) {
  let calls=[]; const state = x => ({WAITLIST_MODE:{value:x},WAITLIST_ENABLED:{value:x === 'closed' ? 'false' : 'true'}});
  const fn=async (url,opts) => { calls.push({url,opts}); let result;
    if(url.endsWith('/pages/projects/workflolabs')) result={canonical_deployment:{id:(changeAfter && calls.length>3) ? 'other' : 'current',latest_stage:{status:'success'}},deployment_configs:{production:{env_vars:state(mode),d1_databases:{DB:{id:bound}}}}};
    else if(url.endsWith('/deployments/current')) result={environment:'production',latest_stage:{status:'success'},env_vars:state(active),d1_databases:binding};
    else if(JSON.parse(opts.body).sql.startsWith('SELECT')) result=[{success:true,results:[{remaining}]}];
    else result=[{success:querySuccess,meta:{changes:2}}];
    return Response.json({success:true,result});
  }; return {fn,calls};
}
test('closed deployment deletes only the explicitly bound database',async()=>{let f=fake();assert.deepEqual(await closeWaitlist({...args,fetchImpl:f.fn}),{deleted:2,remaining:0});assert.equal(f.calls.length,5);assert.deepEqual(JSON.parse(f.calls[2].opts.body),{sql:'DELETE FROM waitlist'});});
test('never deletes if current config or active deployment is live, binding mismatches, or confirmation is absent',async()=>{for(const variation of [{mode:'live'},{active:'live'},{bound:'22222222-2222-4222-8222-222222222222'}]){const f=fake(variation);await assert.rejects(closeWaitlist({...args,fetchImpl:f.fn}));assert.ok(f.calls.length<3)}const f=fake();await assert.rejects(closeWaitlist({...args,confirm:'',fetchImpl:f.fn}));assert.equal(f.calls.length,0)});
test('reports uncertain deletion instead of claiming success',async()=>{let f=fake({querySuccess:false});await assert.rejects(closeWaitlist({...args,fetchImpl:f.fn}),/uncertain/)});
test('fails closed on missing explicit close flags and Cloudflare API failures',async()=>{
  let calls=[];
  const incomplete=async(url,opts)=>{calls.push({url,opts});return Response.json({success:true,result:{canonical_deployment:{id:'current',latest_stage:{status:'success'}},deployment_configs:{production:{env_vars:{},d1_databases:binding}}}})};
  await assert.rejects(closeWaitlist({...args,fetchImpl:incomplete}));assert.equal(calls.length,1);
  let n=0;const unavailable=async()=>{n++;return Response.json({success:false,errors:[{message:'failure'}]},{status:503})};
  await assert.rejects(closeWaitlist({...args,fetchImpl:unavailable}),/operation failed/);assert.equal(n,1);
});

test('does not confirm cleanup when rows remain or deployment changes',async()=>{for(const option of [{remaining:1},{changeAfter:true}]){const f=fake(option);await assert.rejects(closeWaitlist({...args,fetchImpl:f.fn}),/cannot be confirmed/)}});
