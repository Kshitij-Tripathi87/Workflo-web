import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { onRequest } from '../functions/api/waitlist.js';

const hostname = 'workflo-waitlist-stage.pages.dev';
const origin = 'https://' + hostname;
const noticeVersion = 'staging-v1';
const valid = { email: 'workflo-qa-local@example.test', token: 'test-token', noticeVersion, consent: true };
const url = origin + '/api/waitlist';
const jsonHeaders = { 'Content-Type': 'application/json', Origin: origin };

test('Pages waitlist request, validation and storage lifecycle', async t => {
  const sql = new DatabaseSync(':memory:');
  t.after(() => sql.close());
  sql.exec(readFileSync(new URL('../migrations/0001_waitlist.sql', import.meta.url), 'utf8'));
  sql.exec(readFileSync(new URL('../migrations/0002_waitlist_rate_limit.sql', import.meta.url), 'utf8'));
  let fetchResult = { success: true, hostname: 'example.com' };
  let verifyCalls = 0;
  t.mock.method(globalThis, 'fetch', async (target, init) => {
    assert.equal(target, 'https://challenges.cloudflare.com/turnstile/v0/siteverify');
    assert.deepEqual(Object.keys(JSON.parse(init.body)).sort(), ['response', 'secret']);
    verifyCalls++;
    return Response.json(fetchResult);
  });
  const env = {
    WAITLIST_MODE: 'staging', WAITLIST_HOSTNAME: hostname, WAITLIST_NOTICE_VERSION: noticeVersion,
    TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA',
    DB: { prepare: statement => ({ bind: (...args) => ({ run: async () => {
      sql.prepare(statement).run(...args);
      return { success: true };
    }, first: async () => sql.prepare(statement).get(...args) || null }) }) },
  };
  const send = (body, headers = jsonHeaders, settings = env, target = url) => onRequest({
    env: settings, request: new Request(target, {method:'POST', headers, body: JSON.stringify(body)}),
  });
  const get = (settings, target = url) => onRequest({env:settings,request:new Request(target)});
  const count = () => sql.prepare('SELECT count(*) AS total FROM waitlist').get().total;

  await t.test('closed by default and unavailable on a different hostname', async () => {
    assert.deepEqual(await (await get({})).json(), { status: 'closed' });
    assert.deepEqual(await (await get(env,'https://other.pages.dev/api/waitlist')).json(), { status: 'closed' });
    assert.equal((await send(valid,jsonHeaders,{})).status,503);
  });
  await t.test('returns staging configuration without exposing credentials', async () => {
    const res = await get(env);
    assert.equal(res.headers.get('Cache-Control'),'no-store');
    assert.deepEqual(await res.json(), { status:'staging', sitekey:'1x00000000000000000000AA',
      action:'workflo_waitlist', noticeVersion });
  });
  await t.test('rejects wrong origin, real email, stale notice, missing token, invalid JSON and oversized payload', async () => {
    assert.equal((await send(valid,{...jsonHeaders,Origin:'https://wrong.example'})).status,403);
    assert.equal((await send({...valid,email:'someone@example.com'})).status,400);
    assert.equal((await send({...valid,noticeVersion:'stale'})).status,409);
    assert.equal((await send({...valid,token:''})).status,400);
    assert.equal((await send(valid,{'Content-Type':'text/plain',Origin:origin})).status,415);
    const malformed = new Request(url,{method:'POST',headers:jsonHeaders,body:'{'});
    assert.equal((await onRequest({request:malformed,env})).status,400);
    assert.equal((await send({...valid,padding:'x'.repeat(5000)})).status,413);
    assert.equal(verifyCalls,0);
    assert.equal(count(),0);
  });
  await t.test('rejected and unavailable challenges create no rows', async () => {
    fetchResult = { success:false,'error-codes':['timeout-or-duplicate'] };
    assert.equal((await send(valid)).status,422);
    fetchResult = { success:false,'error-codes':['internal-error'] };
    assert.equal((await send(valid)).status,503);
    assert.equal(count(),0);
  });
  await t.test('normalizes and persists one row without revealing duplicates', async () => {
    fetchResult = { success:true,hostname:'example.com' };
    const first = await send({...valid,email:' WORKFLO-QA-LOCAL@EXAMPLE.TEST '});
    const again = await send(valid);
    assert.equal(first.status,200);
    assert.equal(again.status,200);
    assert.deepEqual(await first.json(),await again.json());
    assert.equal(count(),1);
    assert.deepEqual({...sql.prepare('SELECT email, notice_version FROM waitlist').get()},
      {email:valid.email,notice_version:noticeVersion});
  });
  await t.test('a D1 failure cannot report success', async () => {
    const broken = {...env,DB:{prepare:()=>{throw new Error('unavailable');}}};
    assert.equal((await send(valid,jsonHeaders,broken)).status,503);
    assert.equal(count(),1);
  });
  await t.test('live mode requires real keys and both matching hostname and action', async () => {
    const liveOrigin = 'https://workflolabs.pages.dev';
    const liveUrl = liveOrigin + '/api/waitlist';
    const liveHeaders = {...jsonHeaders,Origin:liveOrigin};
    const live = {...env,WAITLIST_MODE:'live',WAITLIST_HOSTNAME:'workflolabs.pages.dev',TURNSTILE_SITE_KEY:'configured'};
    assert.equal((await send(valid,liveHeaders,live,liveUrl)).status,503);
    live.TURNSTILE_SECRET_KEY = 'configured';
    assert.equal((await send(valid,liveHeaders,live,liveUrl)).status,503);
    live.WAITLIST_ENABLED = 'true';
    assert.equal((await send({...valid,consent:false},liveHeaders,live,liveUrl)).status,400);
    assert.equal((await send({...valid,consent:'true'},liveHeaders,live,liveUrl)).status,400);
    assert.equal(count(),1);
    const failingRateDb = {...live,DB:{prepare:()=>({bind:()=>({first:async()=>{throw Error('down')}})})}};
    assert.equal((await send(valid,liveHeaders,failingRateDb,liveUrl)).status,503);
    assert.equal((await send(valid,{...liveHeaders,Origin:'https://other.pages.dev'},{...live,WAITLIST_HOSTNAME:'other.pages.dev'},'https://other.pages.dev/api/waitlist')).status,503);
    fetchResult = {success:true,hostname:'workflolabs.pages.dev',action:'wrong'};
    assert.equal((await send(valid,liveHeaders,live,liveUrl)).status,422);
    fetchResult = {success:true,hostname:'wrong.example',action:'workflo_waitlist'};
    assert.equal((await send(valid,liveHeaders,live,liveUrl)).status,422);
    fetchResult = {success:true,hostname:'workflolabs.pages.dev',action:'workflo_waitlist'};
    assert.equal((await send({...valid,email:'different@example.test'},liveHeaders,live,liveUrl)).status,200);
    assert.equal(count(),2);
    for (let i=0;i<17;i++) assert.equal((await send(valid,liveHeaders,live,liveUrl)).status,200);
    assert.equal((await send(valid,liveHeaders,live,liveUrl)).status,429);
    sql.prepare('UPDATE waitlist_rate_limit SET minute = ?, attempts = 20 WHERE id = 1').run(Math.floor(Date.now()/60000)+1);
    assert.equal((await send(valid,liveHeaders,live,liveUrl)).status,429, 'clock skew must not reset an existing future window');
  });
});
