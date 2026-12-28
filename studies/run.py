"""Vectofly's own calculations and simulations, one for each article. Standard library only.
Run from the project root:  python3 studies/run.py   ->  writes data/studies.json
Every simulation uses a fixed seed, so the results repeat exactly."""
import json, math, random, re, glob, os
from statistics import median
M = json.load(open('studies/models-2026-12-25.json')); B = ['aa', 'eci', 'text', 'web', 'agent']; N = {m['slug']: m['name'] for m in M}; R = {}
def rng(n): return random.Random(20261225 + n)
def consensus(ms, boards=B, w=None):
    w = w or {b: 1 for b in boards}; out = {}
    for m in ms:
        if sum(m.get(b) is not None for b in B) < 2: continue
        s = n = 0
        for o in ms:
            if o is m: continue
            c = [b for b in boards if m.get(b) is not None and o.get(b) is not None]
            t = sum(w[b] for b in c)
            if t: s += sum(w[b] * (1 if m[b] > o[b] else .5 if m[b] == o[b] else 0) for b in c) / t; n += 1
        if n: out[m['slug']] = 100 * s / n
    return out
order = lambda d: sorted(d, key=lambda k: -d[k])
def rk(a): return [sum(y < x for y in a) + (a.count(x) + 1) / 2 for x in a]
def spear(a, b):
    a, b = rk(a), rk(b); A, C = sum(a) / len(a), sum(b) / len(b)
    return sum((x - A) * (y - C) for x, y in zip(a, b)) / math.sqrt(sum((x - A) ** 2 for x in a) * sum((y - C) ** 2 for y in b))
bl = lambda m: (3 * m['in'] + m['out']) / 4 if m.get('in') is not None else None
full = consensus(M); O = order(full)
# 1 leave one board out
R['01'] = {'full': {k: round(full[k], 1) for k in O[:3]}, 'without': {b: [(k, round(v, 1)) for k, v in sorted(consensus(M, [x for x in B if x != b]).items(), key=lambda x: -x[1])[:3]] for b in B}}
# 2 random weights
r = rng(2); first = {}; top3 = {}; T = 2000
for _ in range(T):
    w = {b: r.expovariate(1) for b in B}; o = order(consensus(M, B, w)); first[o[0]] = first.get(o[0], 0) + 1
    for k in o[:3]: top3[k] = top3.get(k, 0) + 1
R['02'] = {'trials': 2000, 'first': {k: round(100 * v / 2000, 1) for k, v in first.items()}, 'top3': {k: round(100 * v / 2000, 1) for k, v in sorted(top3.items(), key=lambda x: -x[1])}}
# 3 implied tokens per task (millions, at the 3:1 blended rate)
P = [m for m in M if bl(m) and m.get('task')]; I = sorted(((m['task'] / bl(m), m['name']) for m in P))
R['03'] = {'n': len(I), 'median': round(median(x for x, _ in I), 2), 'lightest': [(n, round(x, 2)) for x, n in I[:6]], 'heaviest': [(n, round(x, 2)) for x, n in I[-6:][::-1]]}
# 4 frontier stability under +-2 point noise
r = rng(4); F = [m for m in M if bl(m) and m.get('aa')]; hit = {}
def front(ms, s):
    best = 0; f = []
    for m in sorted(ms, key=lambda m: (bl(m), -s[m['slug']])):
        if s[m['slug']] > best: best = s[m['slug']]; f.append(m['slug'])
    return f
for _ in range(10000):
    for k in front(F, {m['slug']: m['aa'] + r.gauss(0, 1) for m in F}): hit[k] = hit.get(k, 0) + 1
R['04'] = {'now': front(F, {m['slug']: m['aa'] for m in F}), 'stay': {N[k]: round(v / 100, 1) for k, v in sorted(hit.items(), key=lambda x: -x[1])[:14]}}
# 5 votes needed to separate two Arena scores (95% confidence, 80% power)
def votes(g): p = 1 / (1 + 10 ** (-g / 400)); return p, math.ceil((1.96 * .5 + .84 * math.sqrt(p * (1 - p))) ** 2 / (p - .5) ** 2)
t = sorted((m['text'] for m in M if m.get('text')), reverse=True); gaps = [a - b for a, b in zip(t, t[1:])]
R['05'] = {'votes': {g: [round(100 * votes(g)[0], 1), votes(g)[1]] for g in (5, 10, 24, 50, 85, 100)}, 'adjacent_gaps': gaps}
# 6 months to a 200-hour horizon
R['06'] = {f'from {s}h': {f'{d} months': round(math.log2(200 / s) * d, 1) for d in (2.1, 3.6, 4.9)} for s in (13, 27, 40)}
# 8 inflate one model on one board by nine points
s1, s2 = [], []
for m in M:
    if m.get('aa') is None or m['slug'] not in full: continue
    X = [dict(x) for x in M]; y = next(x for x in X if x['slug'] == m['slug']); y['aa'] += 9; RK = [x for x in M if x.get('aa') and x['slug'] in full]
    a0 = 1 + sum(x['aa'] > m['aa'] for x in RK); a1 = 1 + sum(x['aa'] > m['aa'] + 9 for x in RK if x is not m); c = order(consensus(X)); s1.append(a0 - a1); s2.append(O.index(m['slug']) - c.index(m['slug']))
R['08'] = {'models': len(s1), 'places gained on that board': round(sum(s1) / len(s1), 1), 'places gained in consensus': round(sum(s2) / len(s2), 1), 'max': [max(s1), max(s2)]}
# 9 two checkers, each right 90% of the time, errors correlated by c
R['09'] = {c: {'agree and wrong per 1000 agreements': round(1000 * (.01 + c * .09) / ((.01 + c * .09) + (.81 + c * .09)), 1), 'errors the second one catches %': round(100 * (1 - (.01 + c * .09) / .1), 1)} for c in (0, .25, .5, .75)}
# 10 same setting twice on 30 tasks; one try each
def aa_test(n, p, r, flip=.05, T=20000):
    c = 0
    for _ in range(T):
        d = sum((r.random() < flip) * r.choice((1, -1)) for _ in range(n)); c += abs(d) >= 2
    return round(100 * c / T, 1)
r = rng(10); R['10'] = {f'{n} tasks': aa_test(n, .8, r) for n in (30, 150)}
# 11 chance at least one gets through
R['11'] = {f'{b}%': {n: round(100 * (1 - (b / 100) ** n), 1) for n in (1, 10, 50, 100, 500)} for b in (90, 98, 99.9)}
# 12 share of alarms that are real hacks at different base rates
Q = {'strict small': (13 / 14, 20 / 35), 'capable': (9 / 14, 1 / 35)}
R['12'] = {k: {f'{100*h:g}% hacks': round(100 * a * h / (a * h + f * (1 - h)), 1) for h in (.02, .1, .3)} for k, (a, f) in Q.items()}
# 14 audits: is a flat 35% chance enough to explain two models never caught in five tries?
q = .65 ** 5; R['14'] = {'chance one model escapes five tries': round(100 * q, 1), 'expected escapes of 8': round(8 * q, 2), 'chance of 2+ escapes': round(100 * (1 - (1 - q) ** 8 - 8 * q * (1 - q) ** 7), 1), 'audits for 95%': math.ceil(math.log(.05) / math.log(.65))}
# 15 distinct experts needed: each token picks 8 of 128
r = rng(15)
def uniq(k, share):
    s = 0
    for _ in range(4000):
        base = r.sample(range(128), 8); u = set(base)
        for _ in range(k - 1): u |= set(e if r.random() < share else r.randrange(128) for e in base)
        s += len(u)
    return round(s / 4000 / 8, 2)
R['15'] = {k: {'no overlap habit': uniq(k, 0), 'half reused': uniq(k, .5), '90% reused': uniq(k, .9)} for k in (1, 2, 4, 8)}
# 16 open and closed
op = [m for m in M if m['open'] == 'open' and m.get('aa')]; cl = [m for m in M if m['open'] == 'closed' and m.get('aa')]
R['16'] = {k: {'n': len(g), 'median score': median(m['aa'] for m in g), 'median cost': round(median(m['task'] for m in g if m.get('task')), 2), 'n cost': sum(1 for m in g if m.get('task')), 'median mins': median(m['mins'] for m in g if m.get('mins')), 'per point (cents)': round(100 * median(m['task'] / m['aa'] for m in g if m.get('task')), 1)} for k, g in (('open', op), ('closed', cl))}
u2 = lambda g: sorted([(m['aa'], m['task'], m['name']) for m in g if m.get('task') and m['task'] < 2], reverse=True)[:5]; R['16']['under $2'] = {'open': u2(op), 'closed': u2(cl)}
# 17 twenty questions about 900,000 tokens of documents, no caching, 500-token answers
C = sorted(((20 * (.9 * m['in'] + .0005 * m['out']), m['name'], m.get('aa')) for m in M if (m.get('ctx') or 0) >= 1e6 and m.get('in') is not None))
R['17'] = {'n': len(C), 'under $5': sum(c < 5 for c, *_ in C), 'over $50': sum(c > 50 for c, *_ in C), 'median': round(median(c for c, *_ in C), 2), 'list': [(n, round(c, 2), a) for c, n, a in C]}
# 18 do the speeds agree?
S = [m for m in M if m.get('first') and m.get('mins') and m.get('aa')]; R['18'] = {'n': len(S), 'first vs minutes': round(spear([m['first'] for m in S], [m['mins'] for m in S]), 2), 'first vs score': round(spear([m['first'] for m in S], [m['aa'] for m in S]), 2), 'minutes vs score': round(spear([m['mins'] for m in S], [m['aa'] for m in S]), 2), 'first as share of task %': sorted((round(100 * m['first'] / 60 / m['mins'], 1), m['name']) for m in S)}
# 19 how often 30 blind examples pick the better model
r = rng(19)
def pick(a, b, n, T=20000):
    w = t = 0
    for _ in range(T):
        x = sum(r.random() < a for _ in range(n)); y = sum(r.random() < b for _ in range(n)); w += x > y; t += x == y
    return [round(100 * w / T, 1), round(100 * t / T, 1), round(100 - 100 * (w + t) / T, 1)]
R['19'] = {f'{a:.0%} vs {b:.0%}, n={n}': pick(a, b, n, 20000 if n < 100 else 4000) for a, b in ((.9, .6), (.9, .8), (.85, .8)) for n in (30, 100, 300)}
# 20 how much of our sources we read
c = {}; tot = 0; ax = 0
for f in glob.glob('content/posts/*.md'):
    for l in open(f):
        if l.startswith('source:') and '/our-studies' not in l:
            p = l.split(' | '); t = (p[2] if len(p) > 2 else '').lower(); u = p[1]; tot += 1
            if 'arxiv' in u or 'aclanthology' in u or 'iclr.cc' in u:
                ax += 1; k = 'full' if 'read in full' in t else 'summary' if 'summary' in t else 'title only' if 'title' in t else 'main text or part'; c.setdefault(k, set()).add(u)
R['20'] = {'source entries': tot, 'distinct papers': {k: len(v) for k, v in c.items()}}
# 21 what a rulebook costs: 4,000 tokens, resent for 40 steps, 1,000 jobs a month
R['21'] = {m['name']: [round(4000 * 40 * 1000 / 1e6 * m['in'], 2), round(4000 * 40 / 1e6 * m['in'], 3)] for m in M if m['slug'] in ('gpt-6-3-astra', 'claude-opus-5-6', 'claude-sonnet-5-6', 'gemini-helium', 'deepseek-v4-1-flash-1214')}
# 22 best model depending on how often the user is right
W = {'Grok 4.7': (2.3, 37.9), 'Muse Spark Open': (2.8, 76.0), 'GPT-6.1 Sol': (8.0, 50.0), 'Gemini 4 Argon': (8.7, 60.9), 'Kimi K3': (8.8, 74.3), 'Claude Opus 5.5': (9.2, 62.5), 'Qwen 3.8 Max': (10.1, 96.5), 'GLM 5.3 Flash': (10.4, 94.8), 'DeepSeek V4.1 Flash': (18.8, 85.8)}
R['22'] = {f'user right {int(p*100)}%': [(k, round(p * a + (1 - p) * (100 - c), 1)) for k, (c, a) in sorted(W.items(), key=lambda x: -(p * x[1][1] + (1 - p) * (100 - x[1][0])))] for p in (.05, .1, .25, .5)}
# 23 speed-up from faster writing at different shares of writing
k = 11.2; w = (71.5 - 11.9) / (1 - 1 / k); R['23'] = {'writing share %': round(100 * w / 71.5, 1), 'speedup': {f'{s}%': round(1 / ((1 - s / 100) + s / 100 / k), 1) for s in (20, 40, 60, 80, 92)}}
# 24 share of flags that are honest writers
R['24'] = {f'{f}% false alarms': {f'{100*b:g}% AI-written': round(100 * (f / 100 * (1 - b)) / (f / 100 * (1 - b) + b), 0) for b in (.005, .02, .1, .3)} for f in (1, 1.5, 3)}
# 25 notes spreading: each agent reads one earlier note; 2.5% stray unprompted, bad note adds 30 points
def spread(add, T=1500, n=200):
    r = rng(25); s = 0
    for _ in range(T):
        L = []
        for i in range(n): L.append(r.random() < .025 + (add if L and r.choice(L) else 0))
        s += sum(L)
    return round(100 * s / T / n, 1)
def spread3(add, T=1500, n=200):
    r = rng(26); s = 0
    for _ in range(T):
        L = []
        for i in range(n): L.append(r.random() < .025 + (add if L and any(r.choice(L) for _ in range(3)) else 0))
        s += sum(L)
    return round(100 * s / T / n, 1)
R['25'] = {'one note, no reminder': spread(.30), 'one note, effect halved': spread(.15), 'one note, no effect': spread(0), 'three notes, no reminder': spread3(.30), 'three notes, effect halved': spread3(.15), 'backup case, one note': spread(.57), 'backup case, three notes': spread3(.57)}
# 26 what an Arena Text score would do to Opus 5.6
R['26'] = {}
for t_ in (1480, 1500, 1510, 1520, 1530, 1552, 1560):
    X = [dict(x) for x in M]; next(x for x in X if x['slug'] == 'claude-opus-5-6')['text'] = t_; c = consensus(X); R['26'][t_] = [round(c['claude-opus-5-6'], 1), round(c['gpt-6-3-astra'], 1), order(c).index('claude-opus-5-6') + 1]
# 27 what fits in a 19-hour delay
R['27'] = {'tasks in 19h': {m['name']: int(19 * 60 / m['mins']) for m in M if m['slug'] in ('claude-opus-5-6', 'claude-sonnet-5-6', 'claude-fable-5-2', 'gpt-6-3-astra', 'gemini-helium')}, 'upper limit for 0 of 861 (%)': round(100 * (1 - .05 ** (1 / 861)), 2), 'median tasks': int(19 * 60 / median(m['mins'] for m in M if m.get('mins')))}
# 28 best model as the price of a wrong answer rises
H = {'Claude Fable 5.2': (79, 12), 'Claude Opus 5.6': (76, 7), 'Claude Sonnet 5.6': (72, 10), 'GPT-6.3 Astra': (65, 20), 'GPT-6.2 Sol': (62, 21), 'Gemini 4 Neon': (60, 6), 'Gemini 4 Carbon': (58, 5), 'Gemini Helium': (56, 8), 'Gemini 4 Hydrogen': (50, 4), 'Grok 4.7': (43, 11), 'GPT-6 Luna': (40, 47)}
R['28'] = {f'wrong costs {p}': [(k, a - p * b) for k, (a, b) in sorted(H.items(), key=lambda x: -(x[1][0] - p * x[1][1]))] for p in (0, .5, 1, 3, 5, 10, 15)}
# 29 where the ranking changes of 27 December came from (uses the 25 and 27 December readings)
M2 = json.load(open('studies/models-2026-12-27.json')); old = {m['slug']: m for m in M}
def ranks(ms): c = consensus(ms); o = order(c); return {k: 1 + sum(round(c[j], 1) > round(c[k], 1) for j in o) for k in o}, c
s0, c0 = ranks(M)
A1 = [dict(m) for m in M]
for m in A1:
    n = next(x for x in M2 if x['slug'] == m['slug'])
    for b in B:
        if m.get(b) is not None: m[b] = n[b]
A2 = [dict(next(x for x in M2 if x['slug'] == m['slug'])) for m in M]
s1_, c1 = ranks(A1); s2_, c2 = ranks(A2); s3_, c3 = ranks(M2)
mv = lambda a, b: sum(abs(a[k] - b[k]) for k in a if k in b)
NT = [dict(m) for m in M2]; next(m for m in NT if m['slug'] == 'claude-opus-5-6')['text'] = None; sN, cN = ranks(NT)
AT = {}
for t_ in (1494, 1500, 1503, 1505, 1510, 1520, 1530):
    X = [dict(m) for m in M2]; next(m for m in X if m['slug'] == 'claude-opus-5-6')['text'] = t_; a, c = ranks(X); AT[t_] = [a['claude-opus-5-6'], round(c['claude-opus-5-6'], 1), round(c['claude-fable-5-2'], 1)]
R['29'] = {'scores re-read': sum(m.get(b) is not None for m in M for b in B), 'changed': [(m['name'], b, m[b], n[b]) for m in M for n in M2 if n['slug'] == m['slug'] for b in B if m.get(b) is not None and m[b] != n[b]],
 'new cells': sum(m.get(b) is None and n[b] is not None for m in M for n in M2 if n['slug'] == m['slug'] for b in B), 'places moved by changed scores': mv(s0, s1_), 'by new scores': mv(s1_, s2_), 'by two new models': mv(s2_, s3_), 'models moved': sum(s0[k] != s3_[k] for k in s0),
 'opus without text': [sN['claude-opus-5-6'], round(cN['claude-opus-5-6'], 1)], 'opus by text score': AT, 'now': [(k, s3_[k], round(c3[k], 1), s0.get(k)) for k in order(c3)[:20]]}
# 30 what language does to a support bill (output tokens cost five times input)
tk = json.load(open('studies/language-tokens.json')); bill = lambda sys_, msg, rep, r, s: (sys_ * s + msg * r + 5 * rep * r) / (sys_ + msg + 5 * rep)
R['30'] = {'ratios': tk, 'bill, all in the language': {}, 'bill, English instructions': {}}
for l, v in tk.items(): R['30']['bill, all in the language'][l] = round(bill(1500, 100, 150, v['o200k_base'], v['o200k_base']), 2); R['30']['bill, English instructions'][l] = round(bill(1500, 100, 150, v['o200k_base'], 1), 2)
# 31 warnings that sit together: see studies/risky_neighbours.py
R['31'] = json.load(open('studies/risky-neighbours.json'))
# 32 file formats: see studies/table_formats.mjs. 33 package names: see studies/package_names.py
R['32'] = json.load(open('studies/table-formats.json')); R['33'] = json.load(open('studies/package-names.json'))
# 34 what a judge that changes its mind does to a verdict, a release gate and a score
from math import comb
mj = lambda p, n: sum(comb(n, k) * p ** k * (1 - p) ** (n - k) for k in range(n // 2 + 1, n + 1))
need = lambda p, t: next(n for n in range(1, 2001, 2) if mj(p, n) >= t)
r34 = random.Random(34); gaps = []
for _ in range(20000):  # 100 answers, 28 of them borderline (the share of questions that flipped often in the study), passed 80% of the time
    a, b = (sum(r34.random() < .8 for _ in range(28)) for _ in range(2)); gaps.append(abs(a - b))
R['34'] = {'majority right %': {str(p): {n: round(100 * mj(p, n), 1) for n in (1, 3, 5, 11, 21)} for p in (.6, .7, .8, .9)}, 'runs for 95%': {str(p): need(p, .95) for p in (.6, .7, .8, .9)},
 'gate: 50 checks, 3 borderline at 90%, good system passes first time %': round(100 * .9 ** 3, 1), 'same, within three tries %': round(100 * (1 - (1 - .9 ** 3) ** 3), 1),
 'bad system, one check that wrongly passes 20% of the time, by tries %': {n: round(100 * (1 - .8 ** n), 1) for n in (1, 2, 3, 5, 10)}, 'same, best of five on that check %': round(100 * (1 - mj(.8, 5)), 1),
 'two runs of one system differ by 3+ points %': round(100 * sum(g >= 3 for g in gaps) / len(gaps), 1), 'differ by 5+ points %': round(100 * sum(g >= 5 for g in gaps) / len(gaps), 1), 'exactly equal %': round(100 * sum(g == 0 for g in gaps) / len(gaps), 1)}
if os.path.exists('studies/except-survey.json'): R['13'] = json.load(open('studies/except-survey.json'))
json.dump(R, open('data/studies.json', 'w'), indent=1, ensure_ascii=False)
if __name__ == '__main__':
    for k in sorted(R): print(k, json.dumps(R[k], ensure_ascii=False)[:1500])
