// Study 30: how many tokens the same sentence needs in different languages.
// Text: Django's own interface messages, translated by volunteers. Usage: node studies/language_tokens.mjs <django wheel unpacked> <gpt-tokenizer dir>
import fs from 'node:fs'; import path from 'node:path';
const [,, root, tk] = process.argv;
const enc = {}; for (const e of ['cl100k_base', 'o200k_base']) enc[e] = (await import(path.resolve(tk, 'esm/encoding', e + '.js')));
const L = { hi:'Hindi', bn:'Bengali', ta:'Tamil', te:'Telugu', mr:'Marathi', ml:'Malayalam', kn:'Kannada', pa:'Punjabi', ur:'Urdu', ne:'Nepali', es:'Spanish', fr:'French', de:'German', pt_BR:'Portuguese (Brazil)', id:'Indonesian', ru:'Russian', ar:'Arabic', zh_Hans:'Chinese (Simplified)', ja:'Japanese' };
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => f.isDirectory() ? walk(path.join(d, f.name)) : f.name.endsWith('.po') ? [path.join(d, f.name)] : []);
const unq = (s) => (s.match(/"((?:[^"\\]|\\.)*)"/g) || []).map((x) => JSON.parse(x)).join('');
function po(f) { const out = [];
  for (const b of fs.readFileSync(f, 'utf8').split(/\n\s*\n/)) {
    if (/^#,.*fuzzy/m.test(b) || /^#~/m.test(b) || /^msgid_plural/m.test(b)) continue;
    const m = b.match(/^msgid ((?:"[^\n]*"\n?)+)\s*msgstr ((?:"[^\n]*"\n?)+)/m); if (!m) continue;
    const a = unq(m[1]), t = unq(m[2]);
    // full messages only: five or more English words, translated, no code placeholders or markup
    if (a.trim().split(/\s+/).length >= 5 && t.trim() && t !== a && !/[%{<]/.test(a)) out.push([a, t]); }
  return out; }
const files = walk(path.join(root, 'django')); const res = {};
for (const [k, name] of Object.entries(L)) {
  const p = files.filter((f) => f.includes(`/locale/${k}/`)).flatMap(po); const seen = new Map(p.map((x) => [x[0], x[1]])); const P = [...seen];
  const r = { pairs: P.length }; for (const e in enc) { const n = (s) => enc[e].encode(s).length; const en = P.reduce((s, x) => s + n(x[0]), 0), tr = P.reduce((s, x) => s + n(x[1]), 0); r[e] = +(tr / en).toFixed(2); r[e + '_n'] = [en, tr]; }
  res[name] = r; }
fs.writeFileSync('studies/language-tokens.json', JSON.stringify(res, null, 1)); console.table(Object.fromEntries(Object.entries(res).map(([k, v]) => [k, { pairs: v.pairs, gpt4: v.cl100k_base, gpt4o: v.o200k_base }])));
