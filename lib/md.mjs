// Small Markdown renderer: headings, lists, tables, quotes, links, bold, italic, code, {{shortcodes}}.
export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${/^https?:/.test(u) ? ' rel="noopener" target="_blank"' : ''}>${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
}
export function front(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error('missing front matter');
  const meta = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':'); if (i < 0) continue;
    const k = line.slice(0, i).trim(), v = line.slice(i + 1).trim();
    if (k === 'source' || k === 'faq') (meta[k] ||= []).push(v.split(' | '));
    else meta[k] = v;
  }
  return { meta, body: m[2] };
}
export function md(src, codes = {}) {
  const lines = src.replace(/\r/g, '').split('\n'), out = [], toc = [];
  let i = 0;
  const cells = (l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^\{\{(\w+)\s*([\s\S]*?)\}\}$/))) {
      if (!codes[m[1]]) throw new Error('unknown shortcode ' + m[1]);
      out.push(codes[m[1]](m[2])); i++; continue;
    }
    if ((m = l.match(/^(#{2,4}) (.+)/))) {
      const n = m[1].length, id = slugify(m[2]);
      if (n === 2) toc.push([id, m[2]]);
      out.push(`<h${n} id="${id}">${inline(m[2])}</h${n}>`); i++; continue;
    }
    if (l.startsWith('|') && /^\|[\s:|-]+\|$/.test(lines[i + 1] || '')) {
      const head = cells(l), al = cells(lines[i + 1]).map((c) => c.endsWith(':')); i += 2;
      let b = '';
      while (i < lines.length && lines[i].startsWith('|')) { b += '<tr>' + cells(lines[i]).map((c, j) => j ? `<td${al[j] ? ' class="n"' : ''}>${inline(c)}</td>` : `<th scope="row">${inline(c)}</th>`).join('') + '</tr>'; i++; }
      out.push(`<div class="scroll" tabindex="0" role="region" aria-label="Table: ${esc(head.join(', '))}"><table class="data"><thead><tr>${head.map((h, j) => `<th scope="col"${al[j] ? ' class="n"' : ''}>${inline(h)}</th>`).join('')}</tr></thead><tbody>${b}</tbody></table></div>`); continue;
    }
    if (/^(- |\d+\. )/.test(l)) {
      const ol = /^\d/.test(l); let b = '';
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i])) { b += `<li>${inline(lines[i].replace(/^(- |\d+\. )/, ''))}</li>`; i++; }
      out.push(ol ? `<ol>${b}</ol>` : `<ul>${b}</ul>`); continue;
    }
    if (/^>( |$)/.test(l)) { const b = [[]]; while (i < lines.length && /^>( |$)/.test(lines[i])) { const t = lines[i++].slice(2); if (t.trim()) b.at(-1).push(t); else b.push([]); } out.push(`<blockquote class="said">${b.filter((x) => x.length).map((x) => `<p>${inline(x.join(' '))}</p>`).join('')}</blockquote>`); continue; }
    if (/^---+$/.test(l)) { out.push('<hr>'); i++; continue; }
    const p = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,4} |\||- |\d+\. |>( |$)|---+$|\{\{)/.test(lines[i])) p.push(lines[i++]);
    if (!p.length) throw new Error('stuck: ' + l);
    out.push(`<p>${inline(p.join(' '))}</p>`);
  }
  return { html: out.join('\n'), toc };
}
