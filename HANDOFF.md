# Handoff: Berjaya Sompo AI Coach → local test → GitHub → Netlify

Read `CLAUDE.md` first (rules). This file says what is done and what is next.
Work with Salma one step at a time. Wait for her "done" before the next step.

## Done (8 Dec 2026)
- `public/index.html`: copy of `BerjayaSompo_AI_Coach.html` (original kept as backup, unchanged).
  Only additions, near `askAI`: `apiPost`, `askCode`, `remoteAI`, and in the init block
  `if(!C)AI=await remoteAI();` before `status(!!AI)`. No design or wording changes.
  - When `window.claude` is absent, `askAI` POSTs `{prompt, tier}` to `/api/chat` and the badge shows "Live AI coach".
  - 429 → `{code:'rate_limited'}`, anything else → `{code:'unavailable_here'}`. `onText` gets the final text once.
  - Access code is OPTIONAL (Salma's decision): with no `ACCESS_CODE` set there is no code screen.
    If set, a neutral "Enter access code" screen asks once (saved in localStorage `bs_access_v1`),
    or a link ending `#code=YOURCODE` fills it in automatically.
- `netlify/functions/chat.mjs`: `/api/chat`. POST `{prompt, tier}` → `{text}`; `{ping:true}` → `{ok:true}`.
  - Provider by env `AI_PROVIDER`: `anthropic` (Salma will use her Claude key) or `gemini` (default).
  - Anthropic: `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL` (default `claude-sonnet-5-5`), `ANTHROPIC_QUICK_MODEL` (default `claude-haiku-5-5`, used for `tier:'quick'`). Falls back to the other model on failure.
  - Gemini: `GEMINI_API_KEY`, `GEMINI_MODEL` (default `gemini-3.8-flash`), `GEMINI_QUICK_MODEL` (default `gemini-3.5-flash-lite`). Checked against Google's model list on 8 Dec 2026.
  - Returns plain text (ZEGNA's function forced JSON, which would break Prompt Lab).
  - Logs `fail <provider> <model> <status> <message>` on errors, never the key.
  - Netlify rate limit: 60 requests / 60 s per IP+domain.
- `netlify.toml`: publish `public/`, functions in `netlify/functions`, noindex, mic allowed.
- `dev-server.mjs`: local server, no install. Serves `public/` and runs the function at `/api/chat`.
  `MOCK=1` answers without calling any AI.
- `.gitignore` (excludes `.env`, `.netlify/`), `.env.example`, `README.md`.
- Tested with MOCK only: wrong/right code, no-code mode, badge, reload. NOT yet tested with a real AI key.

## Next steps
1. **Local test (Safari)**: Salma has created `.env` with `AI_PROVIDER=anthropic` and her
   `ANTHROPIC_API_KEY`. Do not read or print `.env`.
   - Run in VS Code terminal: `node --env-file=.env dev-server.mjs`
     Expect: `Open http://localhost:8888  (AI: anthropic)`.
   - In Safari open http://localhost:8888 and test: one product drill, one customer role-play
     (try the mic), one Prompt Lab run, the Manager view.
   - On failure, read the `fail ...` line in the terminal and fix.
2. **GitHub** (only after step 1 passes and Salma says go):
   `git init`, check `git status` shows no `.env`, commit, create a private repo with `gh repo create`, push.
3. **Netlify** (new site; never touch ZEGNA site candid-bunny-762cb4):
   - Easiest: app.netlify.com → Add new project → Import from GitHub → pick the repo.
     Build command empty, publish directory `public`.
   - Salma adds env vars herself in Project configuration → Environment variables
     (`AI_PROVIDER=anthropic`, `ANTHROPIC_API_KEY` marked secret, optional `ACCESS_CODE`), then redeploy.
4. **Live test** on the Netlify URL in Chrome: one `/api/chat` call, product drill, role-play,
   Prompt Lab, Manager view. If anything fails: Netlify → Logs → Functions → chat.

## Open decision
Without `ACCESS_CODE`, anyone with the live link can use the Claude key (rate limited).
Recommend setting it on Netlify and sharing the `#code=` link so no screen ever shows.
