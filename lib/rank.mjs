// Consensus score: how often a model beats the others when both sit on the same board.
export const BOARDS = ['aa', 'eci', 'text', 'web', 'agent'];
export function rank(models) {
  const out = models.map((m) => {
    let sum = 0, n = 0;
    for (const o of models) {
      if (o === m) continue;
      let w = 0, c = 0;
      for (const b of BOARDS) {
        if (m[b] == null || o[b] == null) continue;
        c++; w += m[b] > o[b] ? 1 : m[b] === o[b] ? 0.5 : 0;
      }
      if (c) { sum += w / c; n++; }
    }
    const boards = BOARDS.filter((b) => m[b] != null).length;
    return { ...m, boards, met: n, score: n ? Math.round((sum / n) * 1000) / 10 : null, ranked: boards >= 2,
      blended: m.in == null ? null : (3 * m.in + m.out) / 4 };
  }).sort((a, b) => b.ranked - a.ranked || b.score - a.score || (b.aa ?? 0) - (a.aa ?? 0));
  let r = 0, prev = null, seen = 0;
  for (const m of out) if (m.ranked) { seen++; if (m.score !== prev) r = seen; prev = m.score; m.rank = r; }
  return out;
}
