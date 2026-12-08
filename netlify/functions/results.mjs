// Berjaya Sompo AI Coach: saves one finished result to Google Sheets at /api/results.
// POST {learner:{id,name,team}, attempt:{item_id,score,passed,missed}, responses:[...]} with header x-access-code -> {ok}
// The Sheets web app URL and secret live only in environment variables, never in the page or repo.
//
// Env vars
//   ACCESS_CODE    optional. Same code as /api/chat.
//   SHEETS_URL     required. The Apps Script web app URL ending in /exec.
//   SHEETS_SECRET  required. Must match the SECRET script property in Apps Script.

const reply = (status, body) => new Response(JSON.stringify(body), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
});
const str = (v, n) => (v == null ? '' : String(v)).slice(0, n);
const ID = /^[a-z]:[a-z0-9_-]{1,40}$/;

export default async req => {
  if (req.method !== 'POST') return reply(405, { error: 'method_not_allowed' });
  const code = process.env.ACCESS_CODE;
  if (code && req.headers.get('x-access-code') !== code) return reply(401, { error: 'bad_code' });

  const { SHEETS_URL: url, SHEETS_SECRET: secret } = process.env;
  if (!url || !secret) { console.error('config: SHEETS_URL or SHEETS_SECRET is not set'); return reply(500, { error: 'not_configured' }); }

  let raw; try { raw = await req.text(); } catch { return reply(400, { error: 'bad_request' }); }
  if (raw.length > 300000) return reply(413, { error: 'too_large' });
  let b; try { b = JSON.parse(raw); } catch { return reply(400, { error: 'bad_request' }); }

  const L = b && b.learner, A = b && b.attempt;
  if (!L || !A || !str(L.id, 80).trim() || !str(L.name, 120).trim() || !ID.test(str(A.item_id, 50))) return reply(400, { error: 'bad_request' });

  const payload = {
    secret, action: 'save',
    learner: { id: str(L.id, 80), name: str(L.name, 120).trim(), team: str(L.team, 120).trim() },
    attempt: { item_id: A.item_id, score: A.score, passed: !!A.passed, missed: Array.isArray(A.missed) ? A.missed.slice(0, 20).map(x => str(x, 300)) : [] },
    responses: (Array.isArray(b.responses) ? b.responses : []).slice(0, 200).map(x => ({
      speaker: ['learner', 'coach', 'customer'].includes(x && x.speaker) ? x.speaker : 'learner',
      question: str(x && x.question, 3000), answer: str(x && x.answer, 5000),
      score: x && x.score, feedback: str(x && x.feedback, 3000), is_followup: !!(x && x.is_followup)
    }))
  };

  const start = Date.now();
  try {
    const r = await fetch(url, { method: 'POST', redirect: 'follow', signal: AbortSignal.timeout(25000),
      headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload) });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j || !j.ok) { console.warn('sheets fail', r.status, (j && j.error) || 'non-JSON reply'); return reply(502, { error: 'save_failed' }); }
    console.log('saved', A.item_id, 'attempt', j.attempt_id, Date.now() - start + 'ms');
    return reply(200, { ok: true });
  } catch (e) {
    console.warn('sheets fail', e.name, e.message);
    return reply(502, { error: 'save_failed' });
  }
};

export const config = { path: '/api/results', rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
