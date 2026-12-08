# Berjaya Sompo AI Coach demo

- `public/index.html` – the demo page (only this folder is published)
- `netlify/functions/chat.mjs` – AI proxy at `/api/chat` (Gemini now, Claude later via `AI_PROVIDER=anthropic`)
- `dev-server.mjs` – local test server, no install needed

## Test locally
1. `cp .env.example .env`, then open `.env` and fill in `ACCESS_CODE` and `GEMINI_API_KEY` (never commit `.env`).
2. `node --env-file=.env dev-server.mjs`
3. Open http://localhost:8888, enter your access code.

## Netlify env vars
ACCESS_CODE, GEMINI_API_KEY, GEMINI_MODEL (default gemini-3.8-flash), optional GEMINI_QUICK_MODEL (default gemini-3.5-flash-lite).
To switch to Claude later: AI_PROVIDER=anthropic, ANTHROPIC_API_KEY, optional ANTHROPIC_MODEL.

Demo link with code built in: `https://YOUR-SITE.netlify.app/#code=YOURCODE`
