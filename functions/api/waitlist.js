const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const ACTION = 'workflo_waitlist';
const MAX_BODY = 4096;
const TEST_SITEKEY = '1x00000000000000000000AA';
const TEST_SECRET = '1x0000000000000000000000000000000AA';
const EMAIL = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
const SYNTHETIC = /^workflo-qa-[a-z0-9-]{1,64}@example\.test$/;
const SIGNED_UP = { message: 'Your waitlist request has been received.' };

function json(status, body, headers = {}) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
  });
}

function config(request, env) {
  const mode = env.WAITLIST_MODE;
  const hostname = new URL(request.url).hostname;
  if (!env.DB || !env.WAITLIST_NOTICE_VERSION || hostname !== env.WAITLIST_HOSTNAME) return null;
  if (mode === 'staging' && env.TURNSTILE_SECRET_KEY === TEST_SECRET &&
      hostname.endsWith('.pages.dev') && hostname.includes('workflo-waitlist-stage')) {
    return { mode, hostname, sitekey: TEST_SITEKEY, noticeVersion: env.WAITLIST_NOTICE_VERSION };
  }
  if (mode === 'live' && env.WAITLIST_ENABLED === 'true' && hostname === 'workflolabs.pages.dev' &&
      env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY &&
      !/^\dx0{10}/.test(env.TURNSTILE_SITE_KEY) && !/^\dx0{10}/.test(env.TURNSTILE_SECRET_KEY) &&
      hostname === 'workflolabs.pages.dev') {
    return { mode, hostname, sitekey: env.TURNSTILE_SITE_KEY, noticeVersion: env.WAITLIST_NOTICE_VERSION };
  }
  return null;
}

async function boundedJSON(request) {
  if (Number(request.headers.get('Content-Length')) > MAX_BODY) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  const bytes = new Uint8Array(MAX_BODY);
  let used = 0;
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      if (used + value.byteLength > MAX_BODY) {
        await reader.cancel().catch(() => {});
        throw new RangeError();
      }
      bytes.set(value, used);
      used += value.byteLength;
    }
    return JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(bytes.subarray(0, used)));
  } finally {
    reader.releaseLock();
  }
}

async function verify(token, secret, settings) {
  const response = await fetch(VERIFY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, response: token }),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error('siteverify_unavailable');
  const result = await response.json();
  if (!result.success) {
    if (result['error-codes']?.some(code => ['internal-error','invalid-input-secret','missing-input-secret'].includes(code))) {
      throw new Error('siteverify_unavailable');
    }
    return false;
  }
  // Cloudflare's published test key returns example.com and omits the action.
  return settings.mode === 'staging'
    ? result.hostname === 'example.com'
    : result.hostname === settings.hostname && result.action === ACTION;
}

export async function onRequest({request, env}) {
  if (request.method !== 'GET' && request.method !== 'POST') {
    return json(405, { error: 'Method not allowed.' }, { Allow: 'GET, POST' });
  }
  const settings = config(request, env);
  if (request.method === 'GET') {
    return settings
      ? json(200, { status: settings.mode, sitekey: settings.sitekey, action: ACTION, noticeVersion: settings.noticeVersion })
      : json(200, { status: 'closed' });
  }
  if (!settings) return json(503, { error: 'Waitlist sign-ups are closed.' });
  if (request.headers.get('Origin') !== new URL(request.url).origin) {
    return json(403, { error: 'Submit from the Workflo website.' });
  }
  if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return json(415, { error: 'Expected JSON.' });
  }
  let body;
  try {
    body = await boundedJSON(request);
  } catch (error) {
    return error instanceof RangeError
      ? json(413, { error: 'Request is too large.' })
      : json(400, { error: 'Invalid request.' });
  }
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const token = body?.token;
  if (email.length > 254 || !EMAIL.test(email) || typeof token !== 'string' || !token.trim() || token.length > 2048) {
    return json(400, { error: 'Enter a valid email and complete verification.' });
  }
  if (settings.mode === 'staging' && !SYNTHETIC.test(email)) {
    return json(400, { error: 'Staging accepts only workflo-qa-…@example.test addresses.' });
  }
  if (settings.mode === 'live' && body.consent !== true) {
    return json(400, { error: 'Please agree to receive early-access updates.' });
  }
  if (body.noticeVersion !== settings.noticeVersion) {
    return json(409, { error: 'The waitlist notice changed. Reload this page and try again.' });
  }
  // One D1 row shared by the deployment: a fixed-window capacity brake, not
  // per-user fairness. D1 serializes this atomic update; it stores no identity.
  if (settings.mode === 'live') {
    try {
      const minute = Math.floor(Date.now() / 60000);
      const row = await env.DB.prepare(
        'INSERT INTO waitlist_rate_limit (id, minute, attempts) VALUES (1, ?, 1) ' +
        'ON CONFLICT(id) DO UPDATE SET attempts = CASE WHEN excluded.minute <= minute THEN attempts + 1 ELSE 1 END, minute = MAX(minute, excluded.minute) RETURNING attempts'
      ).bind(minute).first();
      if (!row || !Number.isInteger(row.attempts)) throw new Error('rate_limit_invalid');
      if (row.attempts > 20) return json(429, { error: 'Too many requests. Try again later.' }, { 'Retry-After': '60' });
    } catch {
      console.warn('waitlist_rate_limit_unavailable');
      return json(503, { error: 'Sign-ups are temporarily unavailable. Try again later.' });
    }
  }
  try {
    if (!await verify(token, env.TURNSTILE_SECRET_KEY, settings)) {
      return json(422, { error: 'Verification expired or failed. Please try again.' });
    }
  } catch {
    console.warn('waitlist_siteverify_unavailable');
    return json(503, { error: 'Verification is temporarily unavailable. Try again shortly.' });
  }
  try {
    const result = await env.DB.prepare(
      'INSERT INTO waitlist (email, notice_version) VALUES (?, ?) ON CONFLICT(email) DO NOTHING',
    ).bind(email, settings.noticeVersion).run();
    if (!result.success) throw new Error('d1_write_failed');
    return json(200, SIGNED_UP);
  } catch {
    console.warn('waitlist_write_failed');
    return json(503, { error: 'We could not save your request. Try again shortly.' });
  }
}
