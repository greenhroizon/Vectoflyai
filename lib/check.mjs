// Checks every built page: links, anchors, structured data, titles, descriptions, headings.
import fs from 'node:fs'; import path from 'node:path';
const all = []; (function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : all.push(p); } })('dist');
const redirects = new Set(JSON.parse(fs.readFileSync('vercel.json')).redirects.map((r) => r.source));
const pages = all.filter((f) => f.endsWith('.html')), ids = {}, err = [], seen = { t: {}, d: {} };
const file = (u) => u === '/' ? 'dist/index.html' : [`dist${u}`, `dist${u}.html`].find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
for (const p of pages) { const h = fs.readFileSync(p, 'utf8'); ids[p] = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])); }
for (const p of pages) {
  const h = fs.readFileSync(p, 'utf8'), bad = (m) => err.push(p.slice(5) + ': ' + m);
  for (const [, u] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|\/\/)/.test(u)) continue;
    const [full, hash] = u.replace(/&amp;/g, '&').split('#'), url = full.split('?')[0], f = url ? file(url) : p;
    if (!f && !redirects.has(url)) bad('broken link ' + u); else if (hash && !ids[f].has(hash)) bad('missing anchor ' + u);
  }
  for (const [, j] of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) try { JSON.parse(j); } catch { bad('invalid JSON-LD'); }
  if ((h.match(/<h1/g) || []).length !== 1) bad('needs exactly one h1');
  const t = h.match(/<title>(.*?)<\/title>/)[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"'), d = h.match(/name="description" content="(.*?)"/)[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  if (t.length > 72) bad(`title ${t.length} chars: ${t}`); if (d.length > 165) bad(`description ${d.length} chars`);
  if (seen.t[t]) bad('duplicate title'); if (seen.d[d]) bad('duplicate description'); seen.t[t] = seen.d[d] = 1;
  if (/undefined|NaN|\[object/.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))) bad('stray undefined/NaN');
}
const sm = (fs.readFileSync('dist/sitemap.xml', 'utf8').match(/<loc>/g) || []).length;
console.log(`${pages.length} pages, ${sm} in sitemap, ${err.length} problems`); if (err.length) { console.log(err.join('\n')); process.exit(1); }
