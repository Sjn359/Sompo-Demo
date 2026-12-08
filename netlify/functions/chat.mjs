// Berjaya Sompo AI Coach: server-side AI proxy at /api/chat.
// POST {prompt, tier?} with header x-access-code  ->  {text}
// POST {ping:true} only checks the access code.
// Keys live only in Netlify environment variables, never in the page or repo.
//
// Env vars
//   ACCESS_CODE          optional. If set, the page needs it once (or a #code= link).
//   AI_PROVIDER          optional. "gemini" (default) or "anthropic".
//   GEMINI_API_KEY       required for gemini.
//   GEMINI_MODEL         optional. Default gemini-3.8-flash.
//   GEMINI_QUICK_MODEL   optional. Used for fast replies. Default gemini-3.5-flash-lite.
//   ANTHROPIC_API_KEY    required for anthropic (later swap).
//   ANTHROPIC_MODEL      optional. Default claude-sonnet-5-5.
//   ANTHROPIC_QUICK_MODEL optional. Default claude-haiku-5-5.

const PER_TRY_MS = 25000, TOTAL_MS = 50000; // Netlify sync functions stop at 60s

const reply = (status, body) => new Response(JSON.stringify(body), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
});
const uniq = a => [...new Set(a.filter(Boolean))];

class Upstream extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

async function callGemini(model, prompt, key, ms, thinking) {
  const gen = { maxOutputTokens: 4096 };
  if (thinking) gen.thinkingConfig = { thinkingLevel: 'low' };
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', {
    method: 'POST',
    signal: AbortSignal.timeout(ms),
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: gen })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Upstream(r.status, j.error?.message || 'HTTP ' + r.status);
  const text = (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('').trim();
  if (!text) throw new Upstream(502, 'empty reply (finishReason ' + (j.candidates?.[0]?.finishReason || j.promptFeedback?.blockReason || 'unknown') + ')');
  return text;
}

async function callAnthropic(model, prompt, key, ms) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    signal: AbortSignal.timeout(ms),
    headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: 4096, messages: [{ role: 'user', content: prompt }] })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Upstream(r.status, j.error?.message || 'HTTP ' + r.status);
  const text = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
  if (!text) throw new Upstream(502, 'empty reply (stop_reason ' + (j.stop_reason || 'unknown') + ')');
  return text;
}

function setup(tier) {
  const env = process.env, quick = tier === 'quick';
  if ((env.AI_PROVIDER || 'gemini').toLowerCase() === 'anthropic') {
    const main = env.ANTHROPIC_MODEL || 'claude-sonnet-5-5', fast = env.ANTHROPIC_QUICK_MODEL || 'claude-haiku-5-5';
    return { name: 'anthropic', key: env.ANTHROPIC_API_KEY, models: uniq(quick ? [fast, main] : [main, fast]),
      call: (m, p, k, ms) => callAnthropic(m, p, k, ms) };
  }
  const main = env.GEMINI_MODEL || 'gemini-3.8-flash', fast = env.GEMINI_QUICK_MODEL || 'gemini-3.5-flash-lite';
  return { name: 'gemini', key: env.GEMINI_API_KEY, models: uniq(quick ? [fast, main] : [main, fast]),
    call: async (m, p, k, ms) => {
      try { return await callGemini(m, p, k, ms, true); }
      catch (e) { // some models reject thinkingConfig: retry once without it
        if (e.status === 400 && /think/i.test(e.message)) return callGemini(m, p, k, ms, false);
        throw e;
      }
    } };
}

export default async req => {
  if (req.method !== 'POST') return reply(405, { error: 'method_not_allowed' });
  // ACCESS_CODE is optional: unset means open (rate limit still applies).
  const code = process.env.ACCESS_CODE;
  if (code && req.headers.get('x-access-code') !== code) return reply(401, { error: 'bad_code' });

  let body; try { body = await req.json(); } catch { return reply(400, { error: 'bad_request' }); }
  if (body && body.ping) return reply(200, { ok: true });
  const prompt = body && body.prompt;
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 60000) return reply(400, { error: 'bad_request' });

  const p = setup(body.tier);
  if (!p.key) { console.error('config: API key for provider', p.name, 'is not set'); return reply(500, { error: 'not_configured' }); }

  const start = Date.now();
  let limited = false;
  for (const model of p.models) {
    const left = TOTAL_MS - (Date.now() - start);
    if (left < 4000) break;
    try {
      const text = await p.call(model, prompt, p.key, Math.min(PER_TRY_MS, left));
      console.log('ok', p.name, model, Date.now() - start + 'ms');
      return reply(200, { text });
    } catch (e) {
      console.warn('fail', p.name, model, e.status || e.name, e.message);
      if (e.status === 429) limited = true;
      if (e.status === 401 || e.status === 403) return reply(500, { error: 'key_rejected' });
    }
  }
  return limited ? reply(429, { error: 'rate_limited' }) : reply(503, { error: 'unavailable' });
};

// Generous: a meeting room shares one Wi-Fi IP, and a live demo can fire several calls a minute.
export const config = { path: '/api/chat', rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
