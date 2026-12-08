// Local test server: serves public/, runs netlify/functions/chat.mjs at /api/chat and results.mjs at /api/results.
// Run:  node --env-file=.env dev-server.mjs   then open http://localhost:8888
// MOCK=1 answers without calling any AI (checks wiring only).
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import chat from './netlify/functions/chat.mjs';
import results from './netlify/functions/results.mjs';

const PORT = Number(process.env.PORT) || 8888;
const ROOT = join(import.meta.dirname, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json' };

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/api/results') {
      const chunks = []; for await (const c of req) chunks.push(c);
      const out = await results(new Request('http://localhost' + req.url, { method: req.method, headers: req.headers, body: req.method === 'POST' ? Buffer.concat(chunks) : undefined }));
      res.writeHead(out.status, Object.fromEntries(out.headers));
      return res.end(Buffer.from(await out.arrayBuffer()));
    }
    if (url.pathname === '/api/chat') {
      const chunks = []; for await (const c of req) chunks.push(c);
      const body = Buffer.concat(chunks);
      let out;
      if (process.env.MOCK === '1' && (!process.env.ACCESS_CODE || req.headers['x-access-code'] === process.env.ACCESS_CODE) && !body.toString().includes('"ping"')) {
        out = new Response(JSON.stringify({ text: '{"score":72,"feedback":"Mock reply: wiring works."}' }), { headers: { 'Content-Type': 'application/json' } });
      } else {
        out = await chat(new Request('http://localhost' + req.url, { method: req.method, headers: req.headers, body: req.method === 'POST' ? body : undefined }));
      }
      res.writeHead(out.status, Object.fromEntries(out.headers));
      return res.end(Buffer.from(await out.arrayBuffer()));
    }
    const file = normalize(join(ROOT, url.pathname === '/' ? 'index.html' : url.pathname));
    if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  } catch (e) {
    res.writeHead(e.code === 'ENOENT' ? 404 : 500); res.end(e.code === 'ENOENT' ? 'Not found' : 'Server error');
  }
}).listen(PORT, () => console.log(`Open http://localhost:${PORT}  (AI: ${process.env.MOCK === '1' ? 'MOCK' : (process.env.AI_PROVIDER || 'gemini')})`));
