# Berjaya Sompo AI Coach demo: deploy to Netlify

Owner: Salma. Keep replies short and direct.

## Goal
Host `BerjayaSompo_AI_Coach.html` on a **new** Netlify site so it runs in Chrome with a live AI coach, voice and mic. It is a client demo, so reliability matters most.

## About the file
- One self-contained HTML page, already finished and tested with a stand-in AI.
- `askAI(prompt, opts)` is the only AI call. It must resolve to `{text}`. `askJSON` and Prompt Lab go through it.
- It currently calls `window.claude`, which will not exist on Netlify.
- Voice and mic fallbacks (`webTTS`, `webDict`) are already built in.
- The status badge is set from `status(!!AI)`.

## Tasks
1. Layout: `public/index.html` (copy of the HTML), `netlify/functions/chat.mjs`, `netlify.toml`. Publish only `public/`.
2. Function at `/api/chat`: POST `{prompt}`, returns `{text}`. Use Gemini with env vars `GEMINI_API_KEY` and `GEMINI_MODEL`. Check Google's current model list before choosing a default. Log the upstream status and error message on failure, never the key.
3. In the page: when `window.claude` is absent, `askAI` calls `/api/chat`, and the badge shows the coach as live. Map 429 to `{code:'rate_limited'}` and other failures to `{code:'unavailable_here'}`.
4. Protect `/api/chat` with env var `ACCESS_CODE` and a basic rate limit that still allows a fast live demo. Ask for the code once on a neutral screen.
5. Deploy, then test on the live URL: one real `/api/chat` call, one product drill, one customer role-play, one Prompt Lab run, and the Manager view. If anything fails, read the function logs and fix it.

## Rules
- Never put a key in the HTML, repo or chat. Salma adds env vars in Netlify herself; tell her when, then redeploy.
- No visible "Connect AI" banner or key prompt, and no mention of Claude anywhere on screen.
- Do not change the design, content or wording of the demo.
- Mic composer: `stopRec` awaits `DICT.stop()` plus 300ms, then sends; the `o.live` flag drops late finals; only `state==='idle'` counts as stopped.
- Do not touch the existing ZEGNA Netlify site (candid-bunny-762cb4). Its `/api/chat` returned 503, so do not reuse its function without testing.
- Ask before anything hard to undo.
