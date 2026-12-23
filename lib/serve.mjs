// Local preview: http://localhost:3000
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import live from '../api/live.js';
const T = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', xml: 'application/xml', txt: 'text/plain; charset=utf-8', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };
const root = path.resolve('dist');
http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (u === '/api/live') { r.status = (c) => { r.statusCode = c; return r; }; r.json = (o) => r.end(JSON.stringify(o)); return live(q, r); }
  const f = [u, u + '.html', path.join(u, 'index.html')].map((p) => path.join(root, p)).find((p) => p.startsWith(root) && fs.existsSync(p) && fs.statSync(p).isFile());
  const g = f || path.join(root, '404.html');
  r.writeHead(f ? 200 : 404, { 'content-type': T[path.extname(g).slice(1)] || 'application/octet-stream' }); fs.createReadStream(g).pipe(r);
}).listen(process.env.PORT || 3000, () => console.log('http://localhost:' + (process.env.PORT || 3000)));
