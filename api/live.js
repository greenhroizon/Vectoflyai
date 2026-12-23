// Returns current API prices and the newest model releases from OpenRouter's public catalogue.
// Cached at Vercel's edge for six hours, so visitors never hit the source directly.
const SOURCE = 'https://openrouter.ai/api/v1/models';
const LABS = ['openai', 'anthropic', 'google', 'meta', 'x-ai', 'deepseek', 'qwen', 'moonshotai', 'minimax', 'z-ai', 'mistralai', 'amazon', 'tencent', 'baidu', 'stepfun', 'nvidia', 'cohere', 'xiaomi'];
export const key = (s) => String(s).replace(/^[^:]+:\s*/, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const perMillion = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? Math.round(n * 1e9) / 1e3 : null; };

export function shape(json) {
  const list = (json.data || []).filter((m) => m && m.id && !m.id.startsWith('~') && !m.id.includes(':'));
  const prices = {};
  for (const m of list) {
    const p = { in: perMillion(m.pricing?.prompt), out: perMillion(m.pricing?.completion), ctx: m.context_length || null };
    if (p.in && p.out) prices[key(m.name || m.id)] = p;
  }
  const newest = list
    .filter((m) => LABS.includes(m.id.split('/')[0]) && m.created)
    .sort((a, b) => b.created - a.created)
    .slice(0, 12)
    .map((m) => ({
      name: String(m.name || m.id),
      date: new Date(m.created * 1000).toISOString().slice(0, 10),
      in: perMillion(m.pricing?.prompt), out: perMillion(m.pricing?.completion), ctx: m.context_length || null,
    }));
  return { updated: new Date().toISOString(), prices, newest };
}

export default async function handler(req, res) {
  try {
    const r = await fetch(SOURCE, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(9000) });
    if (!r.ok) throw new Error('status ' + r.status);
    const data = shape(await r.json());
    res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=86400');
    res.status(200).json(data);
  } catch (e) {
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    res.status(502).json({ error: 'Live prices are unavailable right now.' });
  }
}
