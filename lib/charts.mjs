import { esc } from './md.mjs';
const lg = Math.log10;
// The frontier chart: each model is a waypoint; the coastline is the best score you can buy at each price.
const LABEL = { 'claude-opus-5-6': [0, -15, 'm'], 'gpt-6-3-astra': [12, 15, 's'], 'claude-fable-5-2': [12, -3, 's'], 'claude-sonnet-5-6': [-12, -7, 'e'], 'gemini-4-neon': [-4, 24, 'm'], 'gemini-helium': [-12, -5, 'e'], 'gpt-6-1-terra': [-12, -5, 'e'], 'minimax-m4': [-12, -6, 'e'], 'deepseek-v4-1-flash-1214': [12, -8, 's'], 'claude-haiku-5-5': [12, 14, 's'], 'muse-wonder': [12, 5, 's'], 'gpt-6-2-sol': [12, 14, 's'], 'claude-opus-5-5': [12, 14, 's'] };
export function frontier(models, { w = 1120, h = 540, fs = 14, mobile = false, id = 'fc' } = {}) {
  const pts = models.filter((m) => m.aa && m.blended), L = mobile ? 34 : 54, R = mobile ? 12 : 30, T = 22, B = 52;
  const x0 = lg(0.09), x1 = lg(mobile ? 34 : 30), y0 = 22, y1 = 69;
  const X = (v) => L + ((lg(v) - x0) / (x1 - x0)) * (w - L - R), Y = (v) => T + ((y1 - v) / (y1 - y0)) * (h - T - B);
  let best = 0; const f = [...pts].sort((a, b) => a.blended - b.blended || b.aa - a.aa).filter((m) => m.aa > best && (best = m.aa));
  let d = `M${X(f[0].blended).toFixed(1)} ${Y(f[0].aa).toFixed(1)}`;
  for (let i = 1; i < f.length; i++) d += `H${X(f[i].blended).toFixed(1)}V${Y(f[i].aa).toFixed(1)}`;
  d += `H${w - R}`;
  let g = '';
  for (const v of [30, 40, 50, 60]) { g += `<line class="grat" x1="${L}" x2="${w - R}" y1="${Y(v)}" y2="${Y(v)}"/><text class="ax" x="${L - 8}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`; for (let x = L; x < w - R; x += 20) g += `<line class="grat" x1="${x}" x2="${x}" y1="${Y(v) - 3}" y2="${Y(v)}"/>`; }
  for (const v of [0.2, 1, 5, 20]) g += `<line class="grat" x1="${X(v)}" x2="${X(v)}" y1="${T}" y2="${h - B}"/><text class="ax" x="${X(v)}" y="${h - B + 22}" text-anchor="middle">$${v}</text>`;
  const by = Object.fromEntries(pts.map((m) => [m.slug, m])); let vec = '', wp = '', lab = '';
  for (const m of pts) {
    const p = by[m.prev]; if (!p) continue;
    const ax = X(p.blended), ay = Y(p.aa), bx = X(m.blended), by2 = Y(m.aa), len = Math.hypot(bx - ax, by2 - ay), ux = (bx - ax) / len, uy = (by2 - ay) / len;
    vec += `<line class="vec" marker-end="url(#${id}a)" x1="${ax + ux * 9}" y1="${ay + uy * 9}" x2="${bx - ux * 13}" y2="${by2 - uy * 13}"/>`;
  }
  const s = mobile ? 7 : 8;
  for (const m of pts) {
    const x = X(m.blended), y = Y(m.aa), on = f.includes(m), t = `${m.name}: Intelligence Index ${m.aa}, blended price $${+m.blended.toFixed(3)} per million tokens`;
    const tri = `<path class="wp${on ? ' on' : ''}" d="M${x} ${y - s}L${x + s} ${y + s * 0.75}H${x - s}Z"/>`;
    wp += m.page ? `<a href="/models/${m.slug}" aria-label="${esc(t)}"><title>${esc(t)}</title><circle class="hit" cx="${x}" cy="${y}" r="13"/>${tri}</a>` : `<g><title>${esc(t)}</title>${tri}</g>`;
    const o = LABEL[m.slug];
    if (o && (!mobile || ['claude-opus-5-6', 'gpt-6-3-astra', 'gemini-helium', 'gpt-6-1-terra', 'minimax-m4', 'deepseek-v4-1-flash-1214', 'claude-sonnet-5-6'].includes(m.slug))) {
      const mo = mobile && m.slug === 'gpt-6-3-astra' ? [4, 24, 'm'] : mobile && m.slug === 'claude-opus-5-6' ? [0, -14, 'm'] : mobile && m.slug === 'deepseek-v4-1-flash-1214' ? [-8, -11, 's'] : o;
      lab += `<text class="lb${on ? ' on' : ''}" x="${x + mo[0]}" y="${y + mo[1]}" text-anchor="${{ s: 'start', e: 'end', m: 'middle' }[mo[2]]}">${esc(mobile ? m.name.replace(' V4.1 Flash', '') : m.name)}</text>`;
    }
  }
  return `<svg class="chart" style="--fs:${fs}px" viewBox="0 0 ${w} ${h}" role="group" aria-label="Chart of AI models by Intelligence Index score and blended API price. ${esc(f.map((m) => `${m.name} scores ${m.aa}`).join(', '))} form the best-value frontier."><defs><marker id="${id}a" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="vh" d="M0 0L10 5L0 10z"/></marker></defs><path class="land" d="${d}V${h - B}H${X(f[0].blended)}Z"/>${g}<path class="coast" d="${d}"/>${vec}${wp}${lab}<text class="ax" x="${(w + L) / 2}" y="${h - 8}" text-anchor="middle">Blended price per million tokens${mobile ? '' : ', log scale'}</text></svg>`;
}
// {{bars Title | unit prefix | Label=12, Label=9}}
export function bars(arg) {
  const [title, unit, rows] = arg.split(' | '), pre = unit.trim() === '$' ? '$' : '', suf = pre || unit.trim() === '-' ? '' : (unit.trim() === '%' ? '%' : ' ' + unit.trim());
  const d = rows.split(',').map((r) => { const i = r.lastIndexOf('='); return [r.slice(0, i).trim(), +r.slice(i + 1)]; }), mx = Math.max(...d.map((x) => x[1]));
  if (d.some((x) => !Number.isFinite(x[1]))) throw new Error('bad bars ' + arg);
  return `<figure class="bars"><figcaption>${esc(title)}</figcaption><dl>${d.map(([a, v]) => `<div><dt>${esc(a)}</dt><dd><i style="width:${Math.max(0.6, (v / mx) * 100).toFixed(1)}%"></i><span>${pre ? "$" + v.toFixed(2) : v.toLocaleString("en-US") + suf}</span></dd></div>`).join('')}</dl></figure>`;
}
