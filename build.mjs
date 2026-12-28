import fs from 'node:fs'; import path from 'node:path';
import { rank, BOARDS } from './lib/rank.mjs';
import { md, front, esc, inline } from './lib/md.mjs';
import { frontier, bars } from './lib/charts.mjs';
import { home, leaderboard, modelsIndex, modelPage, compare, calculator, researchIndex, topicPage, article, plain, faqPage, contact, sitemapPage, finder, studiesPage, notFound, updatesPage, teamPage, searchPage } from './lib/pages.mjs';

const cfg = JSON.parse(fs.readFileSync('site.config.json', 'utf8'));
const raw = JSON.parse(fs.readFileSync('data/models.json', 'utf8'));
const extra = JSON.parse(fs.readFileSync('data/site.json', 'utf8'));
const models = rank(raw);
const before = Object.fromEntries(rank(JSON.parse(fs.readFileSync('data/previous.json', 'utf8'))).map((m) => [m.slug, m]));
const codes = {
  bars,
  frontier: () => `<figure class="wide">${frontier(models, { id: 'ar' })}<figcaption>Each triangle is a model. The shaded coast is the best score available at each price.</figcaption></figure>`,
};
const topics = extra.topics;
const read = (d) => fs.readdirSync(d).filter((f) => f.endsWith('.md')).map((f) => {
  const { meta, body } = front(fs.readFileSync(path.join(d, f), 'utf8')); const { html, toc } = md(body, codes);
  return { slug: f.replace(/^\d+-/, '').replace(/\.md$/, ''), ...meta, body, html, toc, words: body.replace(/\{\{.*?\}\}/g, '').split(/\s+/).length };
});
// Only a model with a written profile gets a page. The rest are covered by their row on /leaderboard and note on /models.
const profiles = Object.fromEntries(read('content/models').map((p) => [p.slug, p]));
for (const m of models) { m.profile = profiles[m.slug]; m.page = !!m.profile; }
for (const s of Object.keys(profiles)) if (!models.some((m) => m.slug === s)) throw new Error('profile without a model: ' + s);
const posts = read('content/posts').sort((a, b) => b.date.localeCompare(a.date) || (+a.order || 0) - (+b.order || 0));
for (const p of posts) { p.minutes = Math.max(2, Math.round(p.words / 220)); p.topicInfo = topics.find((t) => t.slug === p.topic); if (!p.topicInfo) throw new Error(p.slug + ': unknown topic ' + p.topic); p.thumb = fs.existsSync(`static/thumbs/${p.slug}.webp`) ? p.slug : 'default'; p.og = fs.existsSync(`static/og/${p.slug}.png`) ? `/og/${p.slug}.png` : '/og/default.png'; }
const pages = read('content/pages');
const updates = JSON.parse(fs.readFileSync('data/updates.json', 'utf8'));
if (updates[0].date !== cfg.dataDate) console.warn(`Note: dataDate is ${cfg.dataDate} but the newest entry in data/updates.json is ${updates[0].date}.`);
const reviews = JSON.parse(fs.readFileSync('data/reviews.json', 'utf8'));
for (const [u, d] of Object.entries(reviews)) if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) throw new Error(`data/reviews.json: ${u} needs a date like 2026-12-26`);
const studies = JSON.parse(fs.readFileSync('studies/about.json', 'utf8'));
const reads = JSON.parse(fs.readFileSync('data/reads.json', 'utf8'));
const people = JSON.parse(fs.readFileSync('data/people.json', 'utf8'));
// When each page last changed. A review older than this no longer counts.
const changed = { ...Object.fromEntries(posts.map((p) => ['/research/' + p.slug, p.updated || p.date])), ...Object.fromEntries(models.filter((m) => m.profile).map((m) => ['/models/' + m.slug, m.profile.updated || cfg.dataDate])) };
const ctx = { reads, studies, people, changed, reviews, before, updates, cfg, models, posts, pages, topics, extra, BOARDS, fmt: { esc, inline } };

fs.rmSync('dist', { recursive: true, force: true }); fs.cpSync('static', 'dist', { recursive: true });
const urls = [];
const put = (url, html, { index = true, lastmod = cfg.dataDate, priority = '0.6', image } = {}) => {
  const f = path.join('dist', url === '/' ? 'index.html' : url + '.html'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html);
  if (index) urls.push({ url, lastmod, priority, image });
};
put('/', home(ctx), { priority: '1.0' });
put('/leaderboard', leaderboard(ctx), { priority: '0.9' });
put('/models', modelsIndex(ctx), { priority: '0.8' });
for (const m of models) if (m.page) put('/models/' + m.slug, modelPage(ctx, m), { index: !!m.profile });
put('/compare', compare(ctx), { priority: '0.7' });
put('/cost-calculator', calculator(ctx), { priority: '0.7' });
put('/model-finder', finder(ctx), { priority: '0.8' });
put('/our-studies', studiesPage(ctx), { priority: '0.8' });
put('/research', researchIndex(ctx), { priority: '0.8' });
for (const t of topics) put('/research/topics/' + t.slug, topicPage(ctx, t), { priority: '0.5' });
for (const p of posts) put('/research/' + p.slug, article(ctx, p), { lastmod: p.updated || p.date, priority: '0.7', image: `/thumbs/${p.thumb}.webp` });
for (const p of pages) put('/' + p.slug, plain(ctx, p), { lastmod: p.updated || cfg.dataDate, priority: p.legal ? '0.3' : '0.6' });
put('/faq', faqPage(ctx)); put('/contact', contact(ctx), { priority: '0.4' });
put('/updates', updatesPage(ctx), { priority: '0.6' }); put('/team', teamPage(ctx), { priority: '0.4' });
put('/site-map', sitemapPage(ctx), { priority: '0.3' });
put('/search', searchPage(ctx), { index: false });
put('/404', notFound(ctx), { index: false });

for (const u of Object.keys(reviews)) if (!urls.some((x) => x.url === u)) throw new Error('data/reviews.json: no such page ' + u);

const U = (u) => cfg.url + (u === '/' ? '/' : u), w = (f, s) => fs.writeFileSync('dist/' + f, s);
w('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.map((u) => `<url><loc>${U(u.url)}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority>${u.image ? `<image:image><image:loc>${cfg.url + u.image}</image:loc></image:image>` : ''}</url>`).join('\n')}\n</urlset>\n`);
w('robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n\nUser-agent: Mediapartners-Google\nAllow: /\n\nSitemap: ${cfg.url}/sitemap.xml\n`);
w('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Vectofly Research</title><link>${cfg.url}/research</link><description>${esc(extra.researchDescription)}</description><language>en</language><atom:link href="${cfg.url}/feed.xml" rel="self" type="application/rss+xml"/>${posts.map((p) => `<item><title>${esc(p.title)}</title><link>${U('/research/' + p.slug)}</link><guid>${U('/research/' + p.slug)}</guid><pubDate>${new Date(p.date + 'T06:00:00Z').toUTCString()}</pubDate><description>${esc(p.description)}</description><enclosure url="${cfg.url}/thumbs/${p.thumb}.webp" type="image/webp" length="${fs.statSync(`static/thumbs/${p.thumb}.webp`).size}"/></item>`).join('')}</channel></rss>\n`);
w('llms.txt', `# Vectofly\n\n> ${extra.siteDescription}\n\n## Main pages\n- [Leaderboard](${U('/leaderboard')})\n- [How we rank](${U('/methodology')})\n- [Benchmarks explained](${U('/benchmarks')})\n\n## Research\n${posts.map((p) => `- [${p.title}](${U('/research/' + p.slug)}): ${p.description}`).join('\n')}\n`);
fs.mkdirSync('dist/data', { recursive: true });
w('data/models.json', JSON.stringify({ updated: cfg.dataDate, models: models.map(({ note, met, prev, profile, ...m }) => m) }));
fs.copyFileSync('data/studies.json', 'dist/data/studies.json'); fs.copyFileSync('studies/run.py', 'dist/data/studies-code.txt'); fs.copyFileSync('studies/except_survey.py', 'dist/data/code-survey.txt'); fs.copyFileSync('studies/except-survey.json', 'dist/data/code-survey.json'); for (const [a, b] of [['risky-neighbours.json', 'risky-neighbours.json'], ['risky_neighbours.py', 'risky-neighbours.txt'], ['table-formats.json', 'table-formats.json'], ['table_formats.mjs', 'table-formats.txt'], ['package-names.json', 'package-names.json'], ['package_names.py', 'package-names.txt'], ['language-tokens.json', 'language-tokens.json'], ['language_tokens.mjs', 'language-tokens.txt']]) fs.copyFileSync('studies/' + a, 'dist/data/' + b);
const plainText = (s) => s.replace(/\{\{.*?\}\}/g, ' ').replace(/\]\([^)]*\)/g, '').replace(/[#*|`>\[\]-]+/g, ' ').replace(/\s+/g, ' ').trim();
w('data/search.json', JSON.stringify([
  ...models.filter((m) => m.page).map((m) => ({ u: '/models/' + m.slug, t: m.name, k: 'Model', d: m.note, b: m.lab + ' ' + (m.profile ? plainText(m.profile.body) : '') })),
  ...posts.map((p) => ({ u: '/research/' + p.slug, t: p.title, k: 'Article', d: p.description, b: (p.seo || '') + ' ' + (p.faq || []).flat().join(' ') + ' ' + plainText(p.body) })),
  ...pages.map((p) => ({ u: '/' + p.slug, t: p.title, k: p.legal ? 'Policy' : 'Guide', d: p.description, b: plainText(p.body) })),
  { u: '/leaderboard', t: 'AI model leaderboard', k: 'Tool', d: 'Sort and filter every model we track.', b: 'ranking best top scores' }, { u: '/our-studies', t: 'Our own studies', k: 'Guide', d: 'The calculations, simulations and surveys behind our articles.', b: studies.map((s) => s.q + ' ' + s.result).join(' ') }, { u: '/compare', t: 'Compare AI models', k: 'Tool', d: 'See two or three models side by side.', b: 'versus vs' }, { u: '/cost-calculator', t: 'AI API cost calculator', k: 'Tool', d: 'Estimate a monthly bill from your usage.', b: 'price tokens cost' }, { u: '/model-finder', t: 'AI model finder', k: 'Tool', d: 'Answer four questions and get a shortlist.', b: 'choose pick recommend which best' },
]));
if (cfg.adsense.client) w('ads.txt', `google.com, ${cfg.adsense.client.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
console.log(`Built ${urls.length + 1} pages: ${posts.length} articles, ${models.filter((m) => m.page).length} model pages`);
