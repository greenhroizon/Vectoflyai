import { esc, inline } from './md.mjs';
import fs from 'node:fs';
import { frontier } from './charts.mjs';
// Clickio's consent code, exactly as Clickio supplies it. The line before it records what Clickio reports, for static/site.js.
const CMP = `<script>document.documentElement.addEventListener('clickioConsentEvent',function(e){window.cmpState=e.detail.state})</script>\n` + fs.readFileSync('content/clickio-consent.html', 'utf8');
import { BOARDS } from './rank.mjs';
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const day = (s) => { const [y, m, d] = s.split('-'); return m ? `${d ? +d + ' ' : ''}${MON[m - 1]} ${y}` : y; };
const usd = (v) => v == null ? '–' : '$' + (v < 1 ? (+v.toFixed(3)).toString().replace(/^0\.(\d)$/, (_, d) => '0.' + d + '0') : (+v.toFixed(2)).toString().replace(/\.(\d)$/, '.$10'));
const kctx = (v) => v == null ? '–' : v >= 1e6 ? (Math.round(v / 1e5) / 10).toString().replace(/\.0$/, '') + 'M' : Math.round(v / 1000) + 'k';
const num = (v) => v == null ? '–' : v.toLocaleString('en-US');
const OPEN = { open: 'Open weights', closed: 'Closed', check: 'Check licence', promised: 'Weights promised' };
export const BN = { aa: ['Intelligence Index', 'Artificial Analysis'], eci: ['Capabilities Index', 'Epoch AI'], text: ['Arena Text', 'Arena'], web: ['Arena WebDev', 'Arena'], agent: ['Arena Agent', 'Arena'] };
const NAV = [['/leaderboard', 'Leaderboard'], ['/models', 'Models'], ['/compare', 'Compare'], ['/model-finder', 'Model finder'], ['/cost-calculator', 'Cost calculator'], ['/benchmarks', 'Benchmarks'], ['/research', 'Research']];
const UTIL = [['/about', 'About'], ['/team', 'Team'], ['/contact', 'Contact'], ['/privacy', 'Privacy policy'], ['/cookies', 'Cookie policy'], ['/terms', 'Terms of use'], ['/disclaimer', 'Disclaimer'], ['/editorial-policy', 'Editorial policy'], ['/copyright', 'Copyright']];
const mark = '<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 26L16 5l12 21z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path class="mk" d="M9.500 28L22 12.500m0 0l-6.500 1.700M22 12.500l-.6 6.600" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const addDays = (c, n) => new Date(Date.parse(c.cfg.dataDate) + n * 864e5).toISOString().slice(0, 10);
const nextDue = (c) => addDays(c, c.cfg.updateDays.max);
const ring = '<svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><path d="M34.800 6.150A26 26 0 0 1 55.800 42.600M51.700 48.700A26 26 0 0 1 12.300 48.700M8.200 42.600A26 26 0 0 1 29.200 6.150"/><path class="rt" d="M32 19L43 39H21Z"/></svg>';
// The expected date is checked in the browser, so the mark never claims an update that has not happened.
const stamp = (c) => `<p class="stamp" data-due="${nextDue(c)}">${ring}<span><b>Data updated <time datetime="${c.cfg.dataDate}">${day(c.cfg.dataDate)}</time></b><span>We can publish new data at any time. Each update needs ${c.cfg.updateDays.min} to ${c.cfg.updateDays.max} days at most to collect and analyse. <span class="next">Expect the next by <time datetime="${nextDue(c)}">${day(nextDue(c))}</time>.</span> <a href="/updates">See what changed</a></span></span></p>`;
const cycle = (c) => `<ol class="cycle">${c.extra.cycle.map((x) => `<li><h3>${esc(x.day)}</h3><p>${inline(x.text)}</p></li>`).join('')}</ol>`;
const thumb = (p, big, eager) => `<img src="/thumbs/${p.thumb}${big ? '' : '-640'}.webp"${big ? ` srcset="/thumbs/${p.thumb}-640.webp 640w, /thumbs/${p.thumb}.webp 1200w" sizes="(max-width: 900px) 95vw, 660px"` : ''} width="${big ? 1200 : 640}" height="${big ? 675 : 360}" alt="${esc(p.alt || p.title)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const link = (m) => m.page ? `<a href="/models/${m.slug}">${esc(m.name)}</a>` : esc(m.name);
const abs = (c, u) => c.cfg.url + u;
const crumbs = (c, list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(c, u) })) });
const faqLd = (f) => ({ '@type': 'FAQPage', mainEntity: f.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: inline(a) } })) });
const faqHtml = (f) => `<div class="faq">${f.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${inline(a)}</p></details>`).join('')}</div>`;
const ad = (c, slot) => { const a = c.cfg.adsense; return a.client && a.slots[slot] ? `<aside class="ad" aria-label="Advertisement"><span>Advertisement</span><ins class="adsbygoogle" style="display:block" data-ad-client="${a.client}" data-ad-slot="${a.slots[slot]}" data-ad-format="auto" data-full-width-responsive="true"></ins><script>(adsbygoogle=window.adsbygoogle||[]).push({})</script></aside>` : ''; };

// Small, non-blocking notice shown once per data update. It never covers the page.
const popup = (c, url) => ['/404', '/search', '/updates'].includes(url) ? '' : `<aside class="notice" id="notice" data-id="${c.cfg.dataDate}" aria-labelledby="nt" hidden><button type="button" class="nclose" aria-label="Close this notice">×</button><h2 id="nt">New data published</h2><p class="small">Readings updated ${day(c.cfg.dataDate)}</p><ul class="nh">${c.updates[0].highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul><h3>New reading</h3><ul>${c.posts.filter((p) => p.date === c.cfg.dataDate).slice(0, 3).map((p) => `<li><a href="/research/${p.slug}">${esc(p.title)}</a></li>`).join('')}</ul><p class="small">We can update data at any time. Each update needs ${c.cfg.updateDays.min} to ${c.cfg.updateDays.max} days at most to collect and analyse.</p><a class="btn" href="/updates">See what changed</a></aside>`;

// Consent bar. Scripts marked data-consent stay inert (type="text/plain") until site.js activates them after a yes. The Clickio page-speed tag (clickioTag in site.config.json) works the same way. This bar appears only where Clickio's own dialog does not apply.
const consent = (c) => { const g = c.cfg.googleAnalyticsId, v = c.cfg.clickioTag, n = c.cfg.clickioInsights; return `<section class="consent" id="consent" aria-labelledby="ch" tabindex="-1" hidden><div class="wrap"><div><h2 id="ch">Can we use advertising cookies${n ? ' and count visits' : v ? ' and measure page speed' : ''}?</h2><p>If you accept, Google and its partners will use cookies to choose, limit and measure ads on pages that carry them${n ? ', and Clickio will record which pages you read' + (v ? ' and how quickly they load' : '') : v ? ', and Clickio will record how quickly our pages load for you' : ''}${g ? ', and Google Analytics will count visits' : ''}. If you reject, none of that loads and everything on the site still works. You can change your mind at any time under Cookie settings at the bottom of each page. Read our <a href="/cookies">cookie policy</a> and <a href="/privacy">privacy policy</a>.</p></div><div class="cbtns"><button type="button" class="btn" data-choice="no">Reject</button><button type="button" class="btn" data-choice="yes">Accept</button></div></div></section>`; };

// Google does not allow ads on pages that exist for navigation, contact or policy, so the ad code is left off them.
const NO_ADS = ['/404', '/search', '/contact', '/site-map', '/models', '/research', '/updates', '/team', '/privacy', '/cookies', '/terms', '/disclaimer', '/copyright', '/accessibility'];
// They are also left off every page that nobody on the team has read and dated in data/reviews.json.
const adsAllowed = (url) => !NO_ADS.includes(url) && !url.startsWith('/research/topics/');
// A page shows the review tag only if data/reviews.json has a date for it that is not older than the page's last change.
const reviewed = (c, url, changed) => { const d = c.reviews[url]; return d && d >= (changed || c.cfg.dataDate) ? d : null; };
const badge = (c, d) => d ? `<span class="rv"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg><span>Reviewed by <a href="/team">${esc(c.cfg.author)}</a> for quality</span></span>` : '';
// "Published and read by" is a smaller claim than "Reviewed": someone on the team read the page. It does not turn ads on.
const readBy = (c, url, changed) => { const x = c.reads[url]; return x && !reviewed(c, url, changed) && x.date >= (changed || c.cfg.dataDate) ? x : null; };
const readBadge = (c, x) => x ? `<span class="rv"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg><span>Published and read by <a href="/team">${esc(c.cfg.author)}</a></span></span>` : '';
const record = (c, url, changed, facts) => { const d = reviewed(c, url, changed), x = readBy(c, url, changed); return `<section class="qc"><h2>About this page</h2><ul>${d ? `<li>Reviewed by the ${esc(c.cfg.author)} for quality on <time datetime="${d}">${day(d)}</time></li>` : ''}${x ? `<li>Published and read by the ${esc(c.cfg.author)} on <time datetime="${x.date}">${day(x.date)}</time>. <a href="/editorial-policy">What this means</a></li>` : ''}${facts.map((f) => `<li>${f}</li>`).join('')}<li><a href="mailto:${c.cfg.email}?subject=${encodeURIComponent('Correction: ' + url)}">Report a mistake</a> or read <a href="/editorial-policy">how we check our work</a></li></ul></section>`; };

function shell(c, { title, description, url, ld = [], body, og = '/og/default.png', type = 'website', robots = 'index,follow,max-image-preview:large', ads = true, trail, meta = '' }) {
  const { cfg } = c, full = title.includes('Vectofly') ? title : `${title} | Vectofly`, can = abs(c, url === '/' ? '/' : url);
  const org = { '@type': 'Organization', '@id': cfg.url + '/#org', name: 'Vectofly', url: cfg.url + '/', logo: { '@type': 'ImageObject', url: cfg.url + '/icon-512.png', width: 512, height: 512 }, email: cfg.email, contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: cfg.email } };
  const graph = { '@context': 'https://schema.org', '@graph': [org, { '@type': 'WebSite', '@id': cfg.url + '/#site', name: 'Vectofly', url: cfg.url + '/', inLanguage: 'en', publisher: { '@id': cfg.url + '/#org' }, potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: cfg.url + '/search?q={search_term_string}' }, 'query-input': 'required name=search_term_string' } }, ...(trail ? [crumbs(c, trail)] : []), ...ld] };
  const g = cfg.googleAnalyticsId;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${CMP}<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${can}">
<meta property="og:site_name" content="Vectofly"><meta property="og:type" content="${type}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${can}"><meta property="og:image" content="${abs(c, og)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">${meta}
${cfg.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(cfg.googleSiteVerification)}">\n` : ''}${cfg.adsense.client ? `<meta name="google-adsense-account" content="${cfg.adsense.client}">\n${!ads || !adsAllowed(url) || !reviewed(c, url, c.changed[url]) ? '' : `<script type="text/plain" data-consent="ads" async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${cfg.adsense.client}" crossorigin="anonymous"></script>\n`}` : ''}${g ? `<script type="text/plain" data-consent="analytics" async src="https://www.googletagmanager.com/gtag/js?id=${g}"></script><script type="text/plain" data-consent="analytics">window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${g}')</script>\n` : ''}${cfg.clickioTag ? `<script type="text/plain" data-consent="measurement" defer data-cfasync="false" src="${cfg.clickioTag}"></script>\n` : ''}<script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="Vectofly Research" href="/feed.xml">
<meta name="theme-color" content="#dfeaf0" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0b1a27" media="(prefers-color-scheme: dark)">
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>
<script src="/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<nav class="util" aria-label="About and legal"><div class="wrap">${UTIL.map(([u, n]) => `<a href="${u}"${url === u ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</div></nav>
<header class="top"><div class="wrap">
<a class="brand" href="/">${mark}<span>Vectofly</span></a>
<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${NAV.map(([u, n]) => `<a href="${u}"${url === u || url.startsWith(u + '/') ? ' aria-current="page"' : ''}>${n}</a>`).join('')}<a class="find" href="/search"${url === '/search' ? ' aria-current="page"' : ''}>Search</a><div class="mlegal"><b>About and legal</b>${UTIL.map(([u, n]) => `<a href="${u}">${n}</a>`).join('')}</div><button class="theme" type="button">Switch theme</button></nav>
</div></header>
<main id="main">
${trail && trail.length > 1 ? `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${trail.map(([n, u], i) => i === trail.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${u}">${esc(n)}</a></li>`).join('')}</ol></nav>` : ''}
${body}
${['/', '/leaderboard', '/compare', '/cost-calculator', '/model-finder', '/faq'].includes(url) && reviewed(c, url) ? `<p class="wrap by rvend">${badge(c, reviewed(c, url))}<span>${day(reviewed(c, url))}</span></p>` : ''}
</main>
<footer class="foot"><div class="wrap">
<div class="fbrand"><a class="brand" href="/">${mark}<span>Vectofly</span></a><p>Independent rankings and plain-English research on AI models. Run by a small team.</p><p><a href="mailto:${cfg.email}">${cfg.email}</a></p></div>
<div><h2>Rankings</h2><ul><li><a href="/leaderboard">Leaderboard</a></li><li><a href="/models">All models</a></li><li><a href="/compare">Compare models</a></li><li><a href="/model-finder">Model finder</a></li><li><a href="/updates">Update log</a></li><li><a href="/cost-calculator">Cost calculator</a></li></ul></div>
<div><h2>Learn</h2><ul><li><a href="/research">Research</a></li><li><a href="/our-studies">Our own studies</a></li><li><a href="/benchmarks">Benchmarks explained</a></li><li><a href="/methodology">How we rank</a></li><li><a href="/glossary">Glossary</a></li><li><a href="/faq">FAQ</a></li></ul></div>
<div><h2>About</h2><ul><li><a href="/about">About us</a></li><li><a href="/team">Vectofly Team</a></li><li><a href="/contact">Contact</a></li><li><a href="/editorial-policy">Editorial policy</a></li><li><a href="/site-map">Site map</a></li><li><a href="/feed.xml">RSS feed</a></li></ul></div>
<div><h2>Legal</h2><ul><li><a href="/privacy">Privacy policy</a></li><li><a href="/cookies">Cookie policy</a></li><li><button type="button" class="linkbtn" id="cookie-settings">Cookie settings</button></li><li><a href="/terms">Terms of use</a></li><li><a href="/disclaimer">Disclaimer</a></li><li><a href="/copyright">Copyright and takedowns</a></li><li><a href="/accessibility">Accessibility</a></li></ul></div>
<p class="fine">© ${cfg.dataDate.slice(0, 4)} Vectofly. Scores belong to the organisations that measured them. Model and company names are trademarks of their owners, and Vectofly is not affiliated with any of them.</p>
</div></footer>
${consent(c)}
${popup(c, url)}
${cfg.clickioInsights ? `<script type="text/plain" data-consent="analytics" defer src="${cfg.clickioInsights}"></script>\n` : ''}</body>
</html>`;
}

const bar = (v) => `<span class="score"><i style="width:${(v / 20).toFixed(2)}rem"></i><b>${v.toFixed(1)}</b></span>`;
function table(c, list, { full = false, id = 'board' } = {}) {
  const top = {}; for (const b of BOARDS) top[b] = Math.max(...c.models.map((m) => m[b] ?? 0));
  const cols = [['name', 'Model'], ['score', 'Consensus'], ...BOARDS.map((b) => [b, BN[b][0]]), ['in', 'Input'], ['out', 'Output'], ...(full ? [['task', 'Per task'], ['mins', 'Minutes'], ['ctx', 'Context']] : [])];
  return `<div class="scroll" tabindex="0" role="region" aria-label="AI model rankings table"><table class="board" id="${id}"><thead><tr><th scope="col" class="rk">Rank</th>${cols.map(([k, n]) => `<th scope="col" data-k="${k}"${k === 'name' ? '' : ' class="n"'}>${full ? `<button type="button">${n}</button>` : n}</th>`).join('')}</tr></thead><tbody>${list.map((m) => `<tr data-lab="${esc(m.lab)}" data-open="${m.open}" data-slug="${m.slug}" data-boards="${m.boards}"><td class="rk">${m.ranked ? m.rank : '<abbr title="Provisional: only one board has measured this model">P</abbr>'}</td><th scope="row">${link(m)}<small>${esc(m.lab)}</small></th><td class="n">${bar(m.score)}</td>${BOARDS.map((b) => `<td class="n${m[b] === top[b] ? ' best' : ''}">${num(m[b])}</td>`).join('')}<td class="n" data-p="in">${usd(m.in)}</td><td class="n" data-p="out">${usd(m.out)}</td>${full ? `<td class="n">${usd(m.task)}</td><td class="n">${m.mins ?? '–'}</td><td class="n">${kctx(m.ctx)}</td>` : ''}</tr>`).join('')}</tbody></table></div>`;
}
const card = (p, lead) => `<article class="post${lead ? ' lead' : ''}"><a class="th" href="/research/${p.slug}" tabindex="-1" aria-hidden="true">${thumb(p, lead)}</a><div><h3><a href="/research/${p.slug}">${esc(p.title)}</a></h3><p>${esc(p.description)}</p><p class="by"><a href="/research/topics/${p.topicInfo.slug}">${esc(p.topicInfo.name)}</a><span>${p.minutes} min read</span></p></div></article>`;
const itemList = (c, list, name) => ({ '@type': 'ItemList', name, numberOfItems: list.length, itemListElement: list.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.name, ...(m.page ? { url: abs(c, '/models/' + m.slug) } : {}) })) });
const by = (c, s) => c.models.find((m) => m.slug === s);
const leaders = (c, b) => c.models.filter((m) => m[b] != null).sort((x, y) => y[b] - x[b]);

function movers(c) {
  const rows = [];
  for (const m of c.models) {
    const o = c.before[m.slug]; if (!m.ranked) continue;
    if (!o) { rows.push([m, 'New', 99]); continue; }
    if (!o.ranked) rows.push([m, 'Provisional', 90 - m.rank]); else if (o.rank !== m.rank) rows.push([m, o.rank, Math.abs(o.rank - m.rank)]);
  }
  const top = rows.filter(([m]) => m.rank <= 21).sort((a, b) => a[0].rank - b[0].rank);
  const why = c.extra.movers;
  return `<div class="scroll" tabindex="0" role="region" aria-label="Rank changes"><table class="data moves"><thead><tr><th scope="col">Model</th><th scope="col" class="n">Before</th><th scope="col" class="n">Now</th><th scope="col">What happened</th></tr></thead><tbody>${top.filter(([m]) => why[m.slug]).map(([m, o]) => `<tr><th scope="row">${link(m)}</th><td class="n">${o}</td><td class="n"><b>${m.rank}</b></td><td>${inline(why[m.slug])}</td></tr>`).join('')}</tbody></table></div>`;
}
function budget(c) {
  const T = [['Under 25 cents', 0, 0.25], ['25 cents to $1', 0.25, 1], ['$1 to $2', 1, 2], ['$2 to $5', 2, 5], ['$5 to $10', 5, 10], ['Over $10', 10, 1e9]];
  return `<div class="scroll" tabindex="0" role="region" aria-label="Best model by budget"><table class="data"><thead><tr><th scope="col">Cost per task</th><th scope="col">Best score</th><th scope="col" class="n">Index</th><th scope="col" class="n">Cost</th><th scope="col">Runner-up</th></tr></thead><tbody>${T.map(([n, a, b]) => { const l = c.models.filter((m) => m.task && m.aa && m.task >= a && m.task < b).sort((x, y) => y.aa - x.aa || x.task - y.task); return l.length ? `<tr><th scope="row">${n}</th><td>${link(l[0])}</td><td class="n">${l[0].aa}</td><td class="n">${usd(l[0].task)}</td><td>${l[1] ? `${link(l[1])} <span class="num">${l[1].aa} for ${usd(l[1].task)}</span>` : 'No other model in this range'}</td></tr>` : ''; }).join('')}</tbody></table></div>`;
}
function mini(c, name, key, dir, f) {
  const g = typeof key === 'function' ? key : (m) => m[key];
  const l = c.models.filter((m) => m.aa >= 40 && g(m) != null).sort((a, b) => (g(a) - g(b)) * dir).slice(0, 6);
  return `<div><h3>${name}</h3><ol>${l.map((m) => `<li><span>${link(m)}</span><b>${f(g(m))}</b></li>`).join('')}</ol></div>`;
}
function labs(c) {
  return `<div class="labrows">${c.extra.labs.map((x) => { const l = c.models.filter((m) => m.lab === x.lab), t = l.filter((m) => m.ranked)[0] || l[0]; return `<div><h3>${esc(x.lab)}</h3><p class="lt">${link(t)}<span>${t.ranked ? `Rank ${t.rank}` : 'Provisional'}${t.aa ? `, index ${t.aa}` : ''}</span></p><p>${inline(x.text)}</p></div>`; }).join('')}</div>`;
}
export function home(c) {
  const { models, posts, extra, cfg } = c, D = day(cfg.dataDate), ranked = models.filter((m) => m.ranked);
  const L = Object.fromEntries(BOARDS.map((b) => [b, leaders(c, b)]));
  const body = `
<section class="hero"><div class="wrap">
<h1>Which AI model is best right now?</h1>
<p class="answer">${inline(extra.heroAnswer)}</p>
<div class="acts"><a class="btn" href="/leaderboard">See the full leaderboard</a><a class="btn alt" href="/model-finder">Find a model for your job</a></div>
${stamp(c)}
</div>
<figure class="wrap chartbox"><div class="wideonly">${frontier(models, { id: 'hw' })}</div><div class="narrowonly">${frontier(models, { w: 390, h: 430, fs: 12.5, mobile: true, id: 'hm' })}</div>
<figcaption><span><svg viewBox="0 0 20 16"><path class="wp on" d="M10 1L18 15H2Z"/></svg>Best score at its price</span><span><svg viewBox="0 0 20 16"><path class="wp" d="M10 1L18 15H2Z"/></svg>Beaten by something cheaper</span><span><svg viewBox="0 0 34 16"><path class="vec" d="M1 8H24"/><path class="vh" d="M23 3L33 8L23 13z"/></svg>Move from one release to the next</span><span class="src">Height is the Artificial Analysis Intelligence Index. Scores were last read on ${day(c.cfg.dataDate)}, except for older models that the source no longer lists. Prices were last read on ${day(c.cfg.priceDate)}. Models without a public price are not shown.</span></figcaption></figure>
</section>
<section class="wrap sec"><h2>Who leads each board</h2><p class="intro">No single test settles the question. These are the independent boards we follow, and the current top three on each.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Leaders by board"><table class="data leaders"><thead><tr><th scope="col">Board</th><th scope="col">What it measures</th><th scope="col">First</th><th scope="col">Second</th><th scope="col">Third</th></tr></thead><tbody>${BOARDS.map((b) => `<tr><th scope="row"><a href="/benchmarks#${extra.boards[b].anchor}">${BN[b][0]}</a><small>${BN[b][1]}</small></th><td>${esc(extra.boards[b].what)}</td>${L[b].slice(0, 3).map((m) => `<td>${link(m)} <span class="num">${num(m[b])}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div></section>
<section class="wrap sec"><h2>AI model leaderboard, top 15</h2><p class="intro">The consensus score is the share of head-to-head matchups a model wins across the boards it shares with each rival. It avoids mixing scales that were never meant to be added together. <a href="/methodology">How the score works</a>.</p>
${table(c, ranked.slice(0, 15))}
<p class="after">Prices are US dollars per million tokens. Models measured by a single board, such as ${models.filter((m) => !m.ranked).slice(0, 2).map(link).join(' and ')}, are marked provisional and appear in the <a href="/leaderboard">full leaderboard</a>.</p></section>
<section class="band"><div class="wrap sec"><h2>What moved recently</h2><p class="intro">${inline(extra.moversIntro)}</p>${movers(c)}<p class="after"><a href="/updates">Read the full update log</a></p></div></section>
<section class="wrap sec prose2">${extra.state.map((x) => `<div><h2>${esc(x.h)}</h2>${x.p.map((t) => `<p>${inline(t)}</p>`).join('')}</div>`).join('')}</section>
<section class="wrap sec"><h2>Best model for each budget</h2><p class="intro">The highest Intelligence Index score you can get at each cost per finished task. These are average costs from the Artificial Analysis test set, so use them to compare models, not to predict your bill.</p>${budget(c)}</section>
<section class="band"><div class="wrap sec"><h2>Three quick rankings</h2><p class="intro">For when one number matters more than the rest. Each list includes only models scoring 40 or more on the Intelligence Index.</p><div class="mini">${mini(c, 'Cheapest per task', 'task', 1, usd)}${mini(c, 'Quickest to finish a task', 'mins', 1, (v) => v + ' min')}${mini(c, 'Most points per dollar', (m) => m.task && m.aa ? m.aa / m.task : null, -1, (v) => v.toFixed(1))}</div></div></section>
<section class="wrap sec"><h2>How the main developers compare</h2><p class="intro">The strongest model from each company we track, by consensus score, and what we make of its range.</p>${labs(c)}</section>
<section class="wrap sec topless"><h2>How each data update is made</h2><p class="intro">${esc(extra.cycleIntro)}</p>${cycle(c)}<p class="after"><a href="/updates">Read the update log</a></p></section>
${ad(c, 'leaderboard')}
<section class="band"><div class="wrap sec"><h2>Pick a model for the job</h2><p class="intro">Our reading of the numbers for six common needs. Each pick comes from the data on this page, and you should still test it on your own work.</p>
<div class="picks">${extra.picks.map((p) => `<div><h3>${esc(p.need)}</h3><p class="pick">${link(by(c, p.slug))}</p><p>${inline(p.why)}</p></div>`).join('')}</div></div></section>
<section class="wrap sec split"><div><h2>Newly released models</h2><p class="intro" id="newnote">The latest arrivals in our data as of ${D}. This list refreshes from OpenRouter's public catalogue when live data is available.</p></div>
<div class="scroll" tabindex="0" role="region" aria-label="Newly released models"><table class="data" id="newest"><thead><tr><th scope="col">Model</th><th scope="col">Listed</th><th scope="col" class="n">Input</th><th scope="col" class="n">Output</th><th scope="col" class="n">Context</th></tr></thead><tbody>${extra.newest.map((m) => `<tr><th scope="row">${esc(m.name)}</th><td>${day(m.date)}</td><td class="n">${usd(m.in)}</td><td class="n">${usd(m.out)}</td><td class="n">${kctx(m.ctx)}</td></tr>`).join('')}</tbody></table></div></section>
<section class="wrap sec"><h2>Things we worked out ourselves</h2><p class="intro">Every article here includes an original calculation, simulation or survey. These are four of them. <a href="/our-studies">See all ${c.studies.length}, with the methods and code</a>.</p><div class="studies">${c.studies.slice(0, 4).map((s) => `<section><h3>${esc(s.q)}</h3><p>${esc(s.result)}</p><p><a href="/our-studies#${s.slug}">How we did it</a></p></section>`).join('')}</div></section>
<section class="wrap sec"><h2>Latest research</h2><p class="intro">Benchmark analysis and paper write-ups, with sources you can check. <a href="/research">See all ${posts.length} articles</a>.</p><div class="posts">${posts.slice(0, 10).map((p, i) => card(p, i === 0)).join('')}</div></section>
<section class="wrap sec prose2">${extra.homeProse.map((s) => `<div><h2>${esc(s.h)}</h2>${s.p.map((x) => `<p>${inline(x)}</p>`).join('')}</div>`).join('')}</section>
<section class="band"><div class="wrap sec"><h2>Popular comparisons</h2><p class="intro">Open any pair to see scores, prices and speed side by side.</p><ul class="pairs">${extra.pairs.map(([a, b]) => `<li><a href="/compare?a=${a}&amp;b=${b}">${esc(by(c, a).name)} vs ${esc(by(c, b).name)}</a></li>`).join('')}</ul></div></section>
<section class="wrap sec narrow"><h2>Common questions</h2>${faqHtml(extra.homeFaq)}<p class="after"><a href="/faq">Read the full FAQ</a></p></section>`;
  return shell(c, { title: 'AI Model Leaderboard: Best LLMs Ranked, December 2026 | Vectofly', description: extra.siteDescription, url: '/', body, ld: [faqLd(extra.homeFaq), itemList(c, ranked.slice(0, 15), 'Top AI models by consensus score')] });
}

export function leaderboard(c) {
  const { models, cfg } = c, labs = [...new Set(models.map((m) => m.lab))].sort();
  const body = `<section class="wrap page"><h1>AI model leaderboard</h1><p class="intro">${models.length} models, five independent boards, one consensus score. Scores were last updated on ${day(cfg.dataDate)}. Select a column heading to sort.</p>
${stamp(c)}
<form class="filters" onsubmit="return false"><label>Find a model<input type="search" id="q" placeholder="Try Gemini or Mistral" autocomplete="off"></label><label>Developer<select id="lab"><option value="">All developers</option>${labs.map((l) => `<option>${esc(l)}</option>`).join('')}</select></label><label>Licence<select id="open"><option value="">Any licence</option><option value="open">Open weights</option><option value="closed">Closed</option></select></label><label>Evidence<select id="ev"><option value="1">Any number of boards</option><option value="2">At least 2 boards</option><option value="4">At least 4 boards</option></select></label></form>
<p class="count" id="count" role="status">Showing ${models.length} models</p>
${table(c, models, { full: true, id: 'full' })}
<p class="empty" id="empty" hidden>No models match these filters. Clear the search box or choose “All developers”.</p>
<p class="after" id="livenote">Prices are US dollars per million tokens, at the maker’s own rate where we have it, from the snapshot of ${day(cfg.priceDate)}.</p>
${ad(c, 'leaderboard')}
<div class="prose"><h2>How to read this table</h2><p><strong>Consensus</strong> is the share of head-to-head comparisons a model wins against every other model it shares a board with. A score of 80 means it came out ahead in about four matchups out of five.</p><p><strong>P means provisional.</strong> The model has been measured by only one of our five boards, so its score can move a lot when more results arrive. Provisional models are listed after the ranked ones and get no rank number.</p><p><strong>Per task and minutes</strong> come from Artificial Analysis and describe its own task set, at the reasoning setting it tested. Your tasks will cost a different amount, but the gaps between models are informative.</p><p><strong>A dash means nobody we follow has published that number</strong>, not that the model did badly.</p><p>We explain each source in <a href="/benchmarks">Benchmarks explained</a> and the arithmetic in <a href="/methodology">How we rank</a>.</p></div></section>`;
  return shell(c, { title: `AI Model Leaderboard: ${models.length} LLMs Compared by Score and Price`, description: `Sortable leaderboard of ${models.length} AI models with Artificial Analysis, Epoch AI and Arena scores, API prices, cost per task and context size.`, url: '/leaderboard', trail: [['Home', '/'], ['Leaderboard', '/leaderboard']], body, ld: [itemList(c, models, 'AI model leaderboard')] });
}

export function modelsIndex(c) {
  const labs = {}; for (const m of c.models) (labs[m.lab] ||= []).push(m);
  const body = `<section class="wrap page"><h1>AI models by developer</h1><p class="intro">Every model we track, grouped by the company that built it. Open a profile for scores, prices, close rivals and our reading of where it fits.</p><div class="labs">${Object.entries(labs).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])).map(([l, ms]) => `<section><h2>${esc(l)}</h2><ul>${ms.sort((a, b) => b.released.localeCompare(a.released)).map((m) => `<li>${link(m)}<span>${m.aa ? `Index ${m.aa}` : m.eci ? `Epoch ${m.eci}` : ''}</span></li>`).join('')}</ul></section>`).join('')}</div></section>`;
  return shell(c, { title: 'AI Models by Developer: Profiles, Scores and Prices', description: 'Browse AI models from OpenAI, Anthropic, Google, Meta, DeepSeek, Mistral and more, with independent scores and prices for each.', url: '/models', trail: [['Home', '/'], ['Models', '/models']], body });
}

export function modelPage(c, m) {
  const { models, posts, cfg } = c, B = BOARDS.filter((b) => m[b] != null);
  const place = (b) => { const l = leaders(c, b); return [l.filter((x) => x[b] > m[b]).length + 1, l.length, l[0]]; };
  const near = models.filter((o) => o !== m && o.page && o.boards).map((o) => { let d = 0, n = 0; if (m.aa && o.aa) { d += Math.abs(m.aa - o.aa) / 4; n++; } if (m.eci && o.eci) { d += Math.abs(m.eci - o.eci) / 1.5; n++; } return [n ? d / n + (m.lab === o.lab ? 0.5 : 0) : 99, o]; }).sort((a, b) => a[0] - b[0]).slice(0, 4).map((x) => x[1]);
  const prev = models.find((x) => x.slug === m.prev), next = models.find((x) => x.prev === m.slug);
  const cheaper = m.aa && m.blended ? models.filter((o) => o.aa >= m.aa && o.blended && o.blended < m.blended).sort((a, b) => a.blended - b.blended) : [];
  const ord = (n) => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const P = [];
  P.push(m.ranked ? `${m.name} ranks ${ord(m.rank)} of ${models.filter((x) => x.ranked).length} ranked models on Vectofly, with a consensus score of ${m.score.toFixed(1)}. That score draws on ${m.boards} of our five boards.` : `${m.name} is provisional on Vectofly. Only one of our five boards has measured it, so we show its result but do not give it a rank yet.`);
  const cost = [];
  if (m.blended) cost.push(`It costs ${usd(m.in)} per million input tokens and ${usd(m.out)} per million output tokens. At a typical mix of three input tokens to one output token, that is ${usd(m.blended)} per million.`);
  else cost.push('We have not found a confirmed public token price for this model, so check with the developer before you budget for it.');
  if (cheaper.length) cost.push(`${cheaper.length === 1 ? 'One tracked model matches' : cheaper.length + ' tracked models match'} or beat its Intelligence Index score for a lower token price. The cheapest is ${link(cheaper[0])} at ${usd(cheaper[0].blended)} blended.`.replace('matches or beat', 'matches or beats'));
  else if (m.aa && m.blended) cost.push('No tracked model scores as high on the Intelligence Index for a lower token price, which puts it on the value frontier.');
  if (m.task) { const T = models.filter((x) => x.task).sort((a, b) => a.task - b.task); cost.push(`In the Artificial Analysis run it cost ${usd(m.task)} per task${m.mins ? ` and took about ${Math.round(m.mins)} minutes, with the first answer arriving after ${Math.round(m.first)} seconds` : ''}. That makes it the ${ord(T.indexOf(m) + 1)} cheapest per task of ${T.length} models with this measurement.`); }
  const F = [[`Is ${m.name} open source?`, m.open === 'open' ? `${m.name} is listed as having downloadable weights. Read the licence before commercial use, because open weights and open source are not the same thing.` : m.open === 'promised' ? `Not yet. The developer has promised to release the weights for ${m.name}, but we found no sign that they were available when we last checked.` : m.open === 'closed' ? `No. ${m.name} is a closed model that you reach through an app or an API.` : `We have not confirmed the licence for ${m.name}, so check the developer's release page before you rely on it.`],
    ...(m.blended ? [[`How much does ${m.name} cost?`, `${usd(m.in)} per million input tokens and ${usd(m.out)} per million output tokens, as listed when we checked on ${day(cfg.priceDate)}. Prices can vary by provider.`]] : []),
    ...(near[0] ? [[`What is the closest alternative to ${m.name}?`, `On the boards they share, ${near[0].name} is the nearest match. You can put them side by side on our [compare page](/compare?a=${m.slug}&b=${near[0].slug}).`]] : [])];
  const pr = m.profile, Q = pr ? pr.faq : F;
  const rel = posts.filter((p) => p.body.includes('/models/' + m.slug + ')')).slice(0, 4), title = `${m.name}: Benchmarks, Price and Rank`;
  const body = `<article class="wrap page model"><header><h1>${esc(m.name)}</h1><p class="intro">${inline(m.note)}</p>${pr ? `<p class="by">${badge(c, reviewed(c, '/models/' + m.slug, pr.updated))}</p>` : ''}</header>
<div class="mgrid"><div class="prose">${pr ? pr.html : ''}${pr ? '<h2>The scores behind this profile</h2>' : ''}<p>${P.join(' ')}</p>
${pr ? '' : '<h2>Benchmark results</h2>'}<div class="scroll" tabindex="0" role="region" aria-label="Benchmark results"><table class="data"><thead><tr><th scope="col">Board</th><th scope="col" class="n">Score</th><th scope="col" class="n">Place</th><th scope="col">Board leader</th></tr></thead><tbody>${B.map((b) => { const [p, n, l] = place(b); return `<tr><th scope="row">${BN[b][0]}<small>${BN[b][1]}</small></th><td class="n">${num(m[b])}</td><td class="n">${p} of ${n}</td><td>${l === m ? 'This model' : link(l) + ' <span class="num">' + num(l[b]) + '</span>'}</td></tr>`; }).join('')}</tbody></table></div><p class="small">Places count only the models Vectofly tracks. Scores were last updated on ${day(cfg.dataDate)}.</p>
${pr ? '' : `<h2>What it costs</h2><p>${cost.join(' ')}</p>`}
${prev || next ? `<h2>Generations</h2>${prev ? `<p>${esc(m.name)} follows ${link(prev)}. ${gen(prev, m)}</p>` : ''}${next ? `<p>It has since been followed by ${link(next)}. ${gen(m, next)}</p>` : ''}` : ''}
<h2>Closest rivals</h2><div class="scroll" tabindex="0" role="region" aria-label="Closest rivals"><table class="data"><thead><tr><th scope="col">Model</th><th scope="col" class="n">Intelligence Index</th><th scope="col" class="n">Capabilities Index</th><th scope="col" class="n">Blended price</th><th scope="col"><span class="vh-only">Compare</span></th></tr></thead><tbody>${[m, ...near].map((o) => `<tr${o === m ? ' class="self"' : ''}><th scope="row">${o === m ? esc(o.name) : link(o)}</th><td class="n">${num(o.aa)}</td><td class="n">${num(o.eci)}</td><td class="n">${usd(o.blended)}</td><td>${o === m ? '' : `<a href="/compare?a=${m.slug}&amp;b=${o.slug}">Compare</a>`}</td></tr>`).join('')}</tbody></table></div>
<h2>Questions about ${esc(m.name)}</h2>${faqHtml(Q)}${pr ? record(c, '/models/' + m.slug, pr.updated, [`Scores last updated ${day(cfg.dataDate)}, prices read ${day(cfg.priceDate)}`, 'Our view is a reading of published results, not our own tests']) : ''}</div>
<aside class="facts" aria-label="Key facts"><dl><div><dt>Developer</dt><dd>${esc(m.lab)}</dd></div><div><dt>Released</dt><dd>${day(m.released)}</dd></div><div><dt>Consensus</dt><dd>${m.score.toFixed(1)}${m.ranked ? '' : ' (provisional)'}</dd></div><div><dt>Input price</dt><dd${m.open === 'closed' ? ` data-live="in" data-key="${m.name.toLowerCase().replace(/[^a-z0-9]/g, '')}"` : ''}>${usd(m.in)}</dd></div><div><dt>Output price</dt><dd${m.open === 'closed' ? ` data-live="out" data-key="${m.name.toLowerCase().replace(/[^a-z0-9]/g, '')}"` : ''}>${usd(m.out)}</dd></div><div><dt>Context window</dt><dd>${kctx(m.ctx)}${m.ctx ? ' tokens' : ''}</dd></div><div><dt>Licence</dt><dd>${OPEN[m.open]}</dd></div></dl><p class="small">Scores updated ${day(cfg.dataDate)}. <a href="/updates">See what changed</a>.</p>${rel.length ? `<h2>Mentioned in</h2><ul>${rel.map((p) => `<li><a href="/research/${p.slug}">${esc(p.title)}</a></li>`).join('')}</ul>` : ''}</aside></div>${pr ? ad(c, 'article') : ''}</article>`;
  return shell(c, { title, ads: !!pr, robots: pr ? undefined : 'noindex,follow', description: `${m.name} by ${m.lab}: ${m.aa ? `Intelligence Index ${m.aa}, ` : m.eci ? `Epoch index ${m.eci}, ` : ''}${m.blended ? `${usd(m.in)} in and ${usd(m.out)} out per million tokens, ` : ''}plus closest rivals and what the independent boards say.`, url: '/models/' + m.slug, trail: [['Home', '/'], ['Models', '/models'], [m.name, '/models/' + m.slug]], body, ld: [faqLd(Q)] });
}
function gen(a, b) {
  const s = []; for (const k of BOARDS) if (a[k] != null && b[k] != null && a[k] !== b[k]) s.push(`${BN[k][0]} went from ${num(a[k])} to ${num(b[k])}`);
  let t = s.length ? `Between the two, ${s.length > 1 ? s.slice(0, -1).join(', ') + ' and ' + s.at(-1) : s[0]}.` : 'No board we follow has measured both, so the size of the step is not yet clear.';
  if (a.blended && b.blended) t += a.blended === b.blended ? ' The token price stayed the same.' : ` The blended token price ${b.blended < a.blended ? 'fell' : 'rose'} from ${usd(a.blended)} to ${usd(b.blended)}.`;
  return t;
}

export function compare(c) {
  const opts = (s) => [...c.models].sort((a, b) => a.name.localeCompare(b.name)).map((m) => `<option value="${m.slug}"${m.slug === s ? ' selected' : ''}>${esc(m.name)}</option>`).join('');
  const pairs = c.extra.pairs.slice(0, 8);
  const body = `<section class="wrap page"><h1>Compare AI models</h1><p class="intro">Choose up to three models to see scores, prices and speed side by side. The page address updates as you choose, so you can share the comparison.</p>
<form class="filters" onsubmit="return false" id="cmpf"><label>First model<select name="a">${opts('claude-opus-5-6')}</select></label><label>Second model<select name="b">${opts('gpt-6-3-astra')}</select></label><label>Third model<select name="c"><option value="">None</option>${opts('')}</select></label></form>
<div id="cmp" aria-live="polite"><noscript><p>Turn on JavaScript to compare models here, or use the <a href="/leaderboard">full leaderboard</a>.</p></noscript></div>
<div class="prose"><h2>Popular comparisons</h2><ul>${pairs.map(([a, b]) => `<li><a href="/compare?a=${a}&amp;b=${b}">${esc(by(c, a).name)} vs ${esc(by(c, b).name)}</a></li>`).join('')}</ul><h2>What to look for</h2><p>Start with the board closest to your work. If you build websites, Arena WebDev says more than a general index. If you run agents for hours, the cost per task and the minutes per task matter more than the price per token.</p><p>Treat small gaps as ties. Two or three points on the Intelligence Index, or ten to fifteen on an Arena board, are often within the noise. When two models are that close, pick on price, speed or licence. Our guide to <a href="/research/how-to-choose-an-ai-model">choosing an AI model</a> walks through a short test you can run yourself.</p></div></section>`;
  return shell(c, { title: 'Compare AI Models Side by Side', description: 'Compare two or three AI models on independent benchmark scores, API price, cost per task, speed and context window.', url: '/compare', trail: [['Home', '/'], ['Compare', '/compare']], body, ld: [{ '@type': 'WebApplication', name: 'Vectofly model comparison', url: abs(c, '/compare'), applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }] });
}
export function calculator(c) {
  const F = c.extra.calcFaq;
  const body = `<section class="wrap page"><h1>AI API cost calculator</h1><p class="intro">Enter your monthly usage to see what each model would cost, cheapest first. A token is roughly four characters of English text.</p>
<form class="filters" onsubmit="return false" id="calcf"><label>Requests per month<input type="number" name="r" value="10000" min="0" inputmode="numeric"></label><label>Input tokens per request<input type="number" name="i" value="1500" min="0" inputmode="numeric"></label><label>Output tokens per request<input type="number" name="o" value="500" min="0" inputmode="numeric"></label><label>Lowest acceptable Intelligence Index<select name="m"><option value="0">Any score</option><option value="35">35 or higher</option><option value="45">45 or higher</option><option value="55">55 or higher</option></select></label></form>
<div id="calc" aria-live="polite"><noscript><p>Turn on JavaScript to use the calculator. Prices are also listed on the <a href="/leaderboard">leaderboard</a>.</p></noscript></div><p class="after" id="livenote">Prices are from the snapshot of ${day(c.cfg.priceDate)}.</p>
<div class="prose"><h2>How the estimate works</h2><p>The monthly cost is your requests multiplied by input tokens at the input price, plus your requests multiplied by output tokens at the output price. It leaves out caching discounts, batch discounts, tool charges and tax.</p><p>The biggest trap is hidden output. Reasoning models think before they answer, and those thinking tokens are usually billed as output. If you expect a model to reason, raise the output figure to match what your logs show. Our article on <a href="/research/token-price-is-not-task-cost">why token price is not task cost</a> shows how far apart the two can be.</p><h2>Questions about AI API costs</h2>${faqHtml(F)}</div></section>`;
  return shell(c, { title: 'AI API Cost Calculator: Compare LLM Prices', description: 'Estimate your monthly AI API bill for more than 25 models from your request volume and token counts, with a minimum quality filter.', url: '/cost-calculator', trail: [['Home', '/'], ['Cost calculator', '/cost-calculator']], body, ld: [faqLd(F), { '@type': 'WebApplication', name: 'AI API cost calculator', url: abs(c, '/cost-calculator'), applicationCategory: 'BusinessApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }] });
}

export function finder(c) {
  const F = c.extra.finderFaq, sel = (n, l, o) => `<label>${l}<select name="${n}">${o.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`;
  const body = `<section class="wrap page"><h1>AI model finder</h1><p class="intro">Tell us about the job and your limits. We rule out what doesn't fit, then order the rest by the one test closest to your work.</p>
<form class="filters" onsubmit="return false" id="findf">${sel('job', 'What is the main job?', [['aa', 'Analysis and hard questions'], ['web', 'Building web pages and apps'], ['agent', 'Long jobs with tools'], ['text', 'Writing and conversation'], ['score', 'A bit of everything']])}${sel('cost', 'Most you would pay per task', [['', 'No limit'], ['10', '$10'], ['5', '$5'], ['2', '$2'], ['1.2', '$1.20'], ['0.6', '60 cents']])}${sel('wait', 'Longest wait for a first answer', [['', 'Any wait is fine'], ['120', '2 minutes'], ['60', '1 minute'], ['30', '30 seconds'], ['20', '20 seconds']])}${sel('own', 'Do you need to run it yourself?', [['', 'No'], ['1', 'Yes, I need the files']])}</form>
<div id="find" aria-live="polite"><noscript><p>Turn on JavaScript to use the finder, or start with the <a href="/leaderboard">leaderboard</a>.</p></noscript></div>
<div class="prose">${c.extra.finderProse.map((x) => `<h2>${esc(x.h)}</h2>${x.p.map((t) => `<p>${inline(t)}</p>`).join('')}`).join('')}<h2>Questions about the finder</h2>${faqHtml(F)}</div></section>`;
  return shell(c, { title: 'AI Model Finder: Which Model Fits Your Job?', description: 'Answer four questions about your job, budget, speed and licence needs, and get a ranked shortlist of AI models with the reasons shown.', url: '/model-finder', trail: [['Home', '/'], ['Model finder', '/model-finder']], body, ld: [faqLd(F), { '@type': 'WebApplication', name: 'Vectofly AI model finder', url: abs(c, '/model-finder'), applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }] });
}

export function studiesPage(c) {
  const T = Object.fromEntries(c.posts.map((p) => [p.slug, p.title])), n = (k) => c.studies.filter((s) => s.kind === k).length;
  return shell(c, { title: 'Our Own Studies: AI Model Calculations and Simulations', description: `The ${c.studies.length} original calculations, simulations and surveys behind our articles, with the method, the result and the code for each.`, url: '/our-studies', trail: [['Home', '/'], ['Our studies', '/our-studies']], ld: [{ '@type': 'Dataset', name: 'Vectofly studies, December 2026', description: 'Results of original calculations, simulations and surveys about AI models, worked out from published figures.', url: abs(c, '/our-studies'), dateModified: c.cfg.dataDate, creator: { '@id': c.cfg.url + '/#org' }, isAccessibleForFree: true, distribution: [{ '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: abs(c, '/data/studies.json') }] }],
    body: `<article class="wrap page"><h1>Our own studies</h1><p class="intro">Every article on this site includes something we worked out ourselves. This page lists all ${c.studies.length}, with how each was done and what it found.</p><div class="prose"><h2>What these are, and what they aren't</h2><p>We don't run AI models through benchmarks. The scores and prices we start from belong to the organisations that published them. What's ours is the next step: ${n('Calculation')} calculations, ${n('Simulation')} simulations, ${n('Audit')} audits of our own site ${n('Code survey')} surveys of public code and ${n('Measurement')} measurements of token counts.</p><p>A simulation shows what follows from its assumptions, and the assumptions are ours. We say what they are so you can disagree with them. None of this has been peer reviewed.</p><p>You can check the work. Download the <a href="/data/studies.json">full results</a>, the <a href="/data/studies-code.txt">code for the calculations</a>, the <a href="/data/code-survey.json">data</a> and <a href="/data/code-survey.txt">code</a> for the error handler survey, the <a href="/data/risky-neighbours.json">data</a> and <a href="/data/risky-neighbours.txt">code</a> for the security warning survey, and the <a href="/data/language-tokens.json">data</a> and <a href="/data/language-tokens.txt">code</a> for the language measurement. The same goes for <a href="/data/table-formats.txt">file formats</a> (<a href="/data/table-formats.json">data</a>) and <a href="/data/package-names.txt">package names</a> (<a href="/data/package-names.json">data</a>). The random numbers use a fixed seed, so running it again with the same readings gives the same answers.</p></div><div class="studies">${c.studies.map((s) => `<section id="${s.slug}"><h2>${esc(s.q)}</h2><p class="small">${esc(s.kind)}</p><p><b>${esc(s.result)}</b></p><p>${esc(s.how)}</p><p>In <a href="/research/${s.slug}">${esc(T[s.slug])}</a></p></section>`).join('')}</div></article>` });
}

const topicNav = (c, cur) => `<nav class="topics" aria-label="Topics"><a href="/research"${cur ? '' : ' aria-current="page"'}>All</a>${c.topics.map((t) => `<a href="/research/topics/${t.slug}"${t.slug === cur ? ' aria-current="page"' : ''}>${esc(t.name)}</a>`).join('')}</nav>`;
export function researchIndex(c) {
  const body = `<section class="wrap page"><h1>AI model research</h1><p class="intro">${esc(c.extra.researchDescription)}</p>${topicNav(c)}<div class="posts">${c.posts.map((p, i) => card(p, i === 0)).join('')}</div></section>`;
  return shell(c, { title: 'AI Model Research and Benchmark Analysis', description: c.extra.researchDescription, url: '/research', trail: [['Home', '/'], ['Research', '/research']], body, ld: [{ '@type': 'Blog', name: 'Vectofly Research', url: abs(c, '/research'), blogPost: c.posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: abs(c, '/research/' + p.slug), datePublished: p.date })) }] });
}
export function topicPage(c, t) {
  const ps = c.posts.filter((p) => p.topic === t.slug);
  return shell(c, { title: `${t.name}: AI Research Articles`, description: t.description, url: '/research/topics/' + t.slug, trail: [['Home', '/'], ['Research', '/research'], [t.name, '/research/topics/' + t.slug]], body: `<section class="wrap page"><h1>${esc(t.name)}</h1><p class="intro">${esc(t.description)}</p>${topicNav(c, t.slug)}<div class="posts">${ps.map((p) => card(p)).join('')}</div><div class="prose topicnote">${(t.guide || []).map((x) => `<h2>${esc(x.h)}</h2>${x.p.map((y) => `<p>${inline(y)}</p>`).join('')}`).join('')}</div></section>` });
}
export function article(c, p) {
  const { posts } = c, same = posts.filter((x) => x !== p && x.topic === p.topic), rel = [...same, ...posts.filter((x) => x !== p && x.topic !== p.topic)].slice(0, 3), url = '/research/' + p.slug;
  const F = p.faq || [], S = p.source || [];
  // Place the ad after the second section, never above the opening text.
  const parts = p.html.split(/(?=<h2 )/), slot = ad(c, 'article'); if (slot && parts.length > 3) parts.splice(3, 0, slot);
  const body = `<article class="wrap page art"><header><div><h1>${esc(p.title)}</h1><p class="intro">${esc(p.description)}</p><p class="by"><span>By <a href="/team" rel="author">${esc(c.cfg.author)}</a></span><time datetime="${p.date}">${day(p.date)}</time>${p.updated ? `<span>Updated <time datetime="${p.updated}">${day(p.updated)}</time></span>` : ''}<span>${p.minutes} min read</span><a href="/research/topics/${p.topic}">${esc(p.topicInfo.name)}</a>${badge(c, reviewed(c, url, p.updated || p.date))}${readBadge(c, readBy(c, url, p.updated || p.date))}</p></div><figure class="cover">${thumb(p, true, true)}</figure></header>
${p.note ? `<p class="upnote"><b>Update.</b> ${inline(p.note)}</p>` : ''}<div class="agrid${p.toc.length < 3 ? ' solo' : ''}">${p.toc.length < 3 ? '' : `<nav class="toc" aria-label="On this page"><h2>On this page</h2><ul>${p.toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}${F.length ? '<li><a href="#questions">Questions</a></li>' : ''}<li><a href="#sources">Sources</a></li></ul></nav>`}
<div class="prose">${parts.join('')}
${F.length ? `<h2 id="questions">Questions</h2>${faqHtml(F)}` : ''}
<h2 id="sources">Sources</h2><ul class="sources">${S.map(([t, u, n]) => `<li><a href="${esc(u)}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(t)}</a>${n ? `<span>${esc(n)}</span>` : ''}</li>`).join('')}</ul>
${record(c, url, p.updated || p.date, [`${S.length} ${S.length === 1 ? 'source' : 'sources'} listed above`, p.updated ? `Published ${day(p.date)}, updated ${day(p.updated)}` : `Published ${day(p.date)}`])}</div></div>
<section class="more"><h2>Keep reading</h2><div class="posts">${rel.map((x) => card(x)).join('')}</div></section></article>`;
  return shell(c, { title: p.seo || p.title, description: p.description, url, type: 'article', og: p.og, trail: [['Home', '/'], ['Research', '/research'], [p.title, url]], meta: `<meta name="author" content="${esc(c.cfg.author)}"><meta property="article:published_time" content="${p.date}"><meta property="article:modified_time" content="${p.updated || p.date}">`, body,
    ld: [{ '@type': 'BlogPosting', headline: p.title, description: p.description, image: [abs(c, `/thumbs/${p.thumb}.webp`), abs(c, p.og)], datePublished: p.date, dateModified: p.updated || p.date, author: { '@type': 'Organization', name: c.cfg.author, url: abs(c, '/team') }, publisher: { '@id': c.cfg.url + '/#org' }, mainEntityOfPage: abs(c, url), articleSection: p.topicInfo.name, wordCount: p.words, inLanguage: 'en', citation: S.filter((s) => s[1].startsWith('http')).map((s) => s[1]) }, ...(F.length ? [faqLd(F)] : [])] });
}
export function plain(c, p) {
  const ld = p.faq ? [faqLd(p.faq)] : [];
  return shell(c, { title: p.seo || p.title, description: p.description, url: '/' + p.slug, trail: [['Home', '/'], [p.title, '/' + p.slug]], ld, body: `<article class="wrap page"><h1>${esc(p.title)}</h1><p class="intro">${esc(p.description)}</p>${p.legal ? `<p class="small">Last updated ${day(p.updated)}</p>` : ''}<div class="prose">${p.html}${p.legal ? '' : record(c, '/' + p.slug, p.updated, [`Last updated ${day(p.updated || c.cfg.dataDate)}`])}</div></article>` });
}
export function faqPage(c) {
  const g = c.extra.faq, all = g.flatMap((x) => x.items);
  return shell(c, { title: 'AI Model Ranking FAQ', description: 'Answers about AI leaderboards, benchmark scores, token prices, open-weight models and how Vectofly ranks AI models.', url: '/faq', trail: [['Home', '/'], ['FAQ', '/faq']], ld: [faqLd(all)], body: `<section class="wrap page"><h1>Frequently asked questions</h1><p class="intro">Short answers about AI rankings, scores, prices and this site.</p><div class="prose">${g.map((x) => `<h2>${esc(x.h)}</h2>${faqHtml(x.items)}`).join('')}<p>Still stuck? <a href="/contact">Contact us</a>.</p></div></section>` });
}
export function contact(c) {
  const e = c.cfg.email, T = [['Report an error', 'Tell us the page, the number you think is wrong and, if you can, a link to the correct source.', 'Correction'], ['Suggest a model or board', 'Send the model name and where its independent results are published.', 'Suggestion'], ['Copyright or legal request', 'See our copyright page for what to include so we can act quickly.', 'Legal request'], ['Privacy request', 'Ask what we hold about you, or ask us to delete it.', 'Privacy request'], ['Advertising and press', 'Tell us who you are and what you have in mind. Advertisers cannot buy a ranking.', 'Business enquiry']];
  return shell(c, { title: 'Contact Vectofly', description: 'Email Vectofly to report an error, suggest a model, make a privacy or copyright request, or ask about advertising.', url: '/contact', trail: [['Home', '/'], ['Contact', '/contact']], ld: [{ '@type': 'ContactPage', name: 'Contact Vectofly', url: abs(c, '/contact') }], body: `<section class="wrap page"><h1>Contact us</h1><p class="intro">Email is the best way to reach the team.</p><p class="bigmail"><a href="mailto:${e}">${e}</a></p><div class="picks">${T.map(([h, t, s]) => `<div><h2>${h}</h2><p>${t}</p><p><a href="mailto:${e}?subject=${encodeURIComponent(s)}">Email about this</a></p></div>`).join('')}</div></section>` });
}
export function sitemapPage(c) {
  const li = (a) => `<ul>${a.map(([u, n]) => `<li><a href="${u}">${esc(n)}</a></li>`).join('')}</ul>`;
  return shell(c, { title: 'Site Map', description: 'Every page on Vectofly: rankings, model profiles, research articles, tools and policies.', url: '/site-map', trail: [['Home', '/'], ['Site map', '/site-map']], body: `<section class="wrap page"><h1>Site map</h1><div class="labs"><section><h2>Rankings and tools</h2>${li([['/', 'Home'], ...NAV, ['/our-studies', 'Our own studies'], ['/updates', 'Update log'], ['/team', 'Vectofly Team'], ['/search', 'Search'], ['/faq', 'FAQ'], ['/contact', 'Contact']])}</section><section><h2>Guides and policies</h2>${li(c.pages.map((p) => ['/' + p.slug, p.title]))}</section><section><h2>Research topics</h2>${li(c.topics.map((t) => ['/research/topics/' + t.slug, t.name]))}</section><section><h2>Research</h2>${li(c.posts.map((p) => ['/research/' + p.slug, p.title]))}</section><section><h2>Models</h2>${li(c.models.filter((m) => m.page).map((m) => ['/models/' + m.slug, m.name]))}</section></div></section>` });
}
export function notFound(c) {
  return shell(c, { title: 'Page not found', description: 'This page does not exist.', url: '/404', robots: 'noindex', body: `<section class="wrap page"><h1>This page is off the map</h1><p class="intro">The address may be mistyped, or the page may have moved.</p><div class="acts"><a class="btn" href="/leaderboard">Go to the leaderboard</a><a class="btn alt" href="/research">Browse research</a></div></section>` });
}

export function updatesPage(c) {
  const { min, max } = c.cfg.updateDays;
  return shell(c, { title: 'Ranking Update Log', description: `See when Vectofly last updated its AI model rankings, what changed and how each update is collected and checked.`, url: '/updates', trail: [['Home', '/'], ['Update log', '/updates']], body: `<section class="wrap page"><h1>Ranking update log</h1><p class="intro">New data can go live at any time. This page records each update, including any where nothing moved.</p>${stamp(c)}<h2 class="gap">How each update is made</h2>${cycle(c)}<div class="prose"><h2>Past updates</h2>${c.updates.map((u) => `<section class="log"><h3>${esc(u.title)}</h3><p class="small"><time datetime="${u.date}">${day(u.date)}</time></p><ul>${u.items.map((i) => `<li>${inline(i)}</li>`).join('')}</ul></section>`).join('')}<h2>How long an update takes</h2><p>We need ${min} to ${max} days at most. That covers collecting new results, checking them against their sources and comparing the models. When the results are clear and easy to confirm, an update can go out sooner.</p><h2>What updates more often</h2><p>Token prices and the list of new releases refresh from OpenRouter's public catalogue several times a day when live data is available. They never affect the ranks.</p><h2>If an update is late</h2><p>The mark at the top of this page checks the date in your browser. If an update is overdue, it says so instead of showing a date that has passed.</p></div></section>` });
}
export function teamPage(c) {
  const a = c.cfg.author;
  return shell(c, { title: `${a}: Who Writes and Checks Our Rankings`, description: `The ${a} maintains the AI model rankings and writes the research articles on this site.`, url: '/team', trail: [['Home', '/'], ['About', '/about'], [a, '/team']], ld: [{ '@type': 'ProfilePage', url: abs(c, '/team'), mainEntity: { '@type': 'Organization', name: a, url: abs(c, '/team'), parentOrganization: { '@id': c.cfg.url + '/#org' }, ...(c.people.length ? { member: c.people.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.role, ...(p.bio ? { description: p.bio } : {}), ...(p.link ? { sameAs: [p.link] } : {}) })) } : {}) } }], body: `<section class="wrap page"><h1>${esc(a)}</h1><p class="intro">We are the small team behind Vectofly. We collect published AI test results, check them against their sources and explain what they mean.</p>${c.people.length ? `<div class="people">${c.people.map((p) => `<section>${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" width="160" height="160">` : ''}<div><h2>${esc(p.name)}</h2><p class="small">${esc(p.role)}</p>${p.bio ? `<p>${esc(p.bio)}</p>` : ''}${p.link ? `<p><a href="${esc(p.link)}" rel="me">${esc(p.linkText || p.link)}</a></p>` : ''}</div></section>`).join('')}</div>` : ''}<div class="prose"><h2>What we are responsible for</h2><ul><li>Reviewing the <a href="/leaderboard">rankings</a> and recording changes in the <a href="/updates">update log</a></li><li>Writing and correcting every article on this site</li><li>Answering questions and corrections sent to <a href="mailto:${c.cfg.email}">${c.cfg.email}</a></li></ul><h2>How we write</h2><p>We use AI tools to help with research and drafting. Each article lists its sources and says how much of each one we read. Our <a href="/editorial-policy">editorial policy</a> has the details.</p></div><h2 class="gap">Articles by ${esc(a)}</h2><div class="posts">${c.posts.map((p) => card(p)).join('')}</div></section>` });
}

export function searchPage(c) {
  return shell(c, { title: 'Search Vectofly', description: 'Search AI model profiles, research articles, guides and tools on Vectofly.', url: '/search', robots: 'noindex,follow', trail: [['Home', '/'], ['Search', '/search']], body: `<section class="wrap page"><h1>Search</h1><form class="searchf" role="search" action="/search"><label for="sq">Find a model, article or guide</label><input id="sq" name="q" type="search" autocomplete="off" placeholder="Try token cost or Gemini"></form><p class="count" id="sc" role="status"></p><div id="sr"><noscript><p>Turn on JavaScript to search, or browse the <a href="/site-map">site map</a>.</p></noscript></div></section>` });
}
