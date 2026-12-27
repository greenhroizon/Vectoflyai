"""Study 31: do security warnings in Python code sit close together?
Unpacks wheels (never runs them) and scans with Bandit. Usage: python3 -I studies/risky_neighbours.py <folder of wheels> <work folder> [packages to leave out]"""
import sys, os, glob, zipfile, json, subprocess, collections, random
W, D = sys.argv[1:3]; per = {}
skip = lambda l: any(x in l for x in ('/test', '/_vendor/', '/vendor', '/conftest.py', '/testing/', '/examples/', '/benchmarks/'))
for w in sorted(glob.glob(W + '/*.whl')):
    p = os.path.basename(w).split('-')[0]; o = os.path.join(D, p); z = zipfile.ZipFile(w)
    for n in z.namelist():
        if n.endswith('.py') and '..' not in n and not n.startswith('/') and not skip('/' + n.lower()): z.extract(n, o)
j = os.path.join(D, 'bandit.json')
# medium and high severity, medium and high confidence only
if not os.path.exists(j): subprocess.run(['bandit', '-r', D, '-f', 'json', '-o', j, '-q', '-ll', '-ii', '-x', ''], stderr=subprocess.DEVNULL)
b = json.load(open(j)); hits = collections.defaultdict(list)
seen = set()
for x in b['results']:  # several rules can flag one line, so count each line once
    k = (x['filename'], x['line_number'])
    if k not in seen: seen.add(k); hits[os.path.relpath(x['filename'], D)].append(x['test_id'] + ' ' + x['test_name'])
if len(sys.argv) > 3: hits = collections.defaultdict(list, {k: v for k, v in hits.items() if k.split(os.sep)[0] not in sys.argv[3].split(',')})
files = [f for f in (os.path.relpath(k, D) for k in b['metrics'] if k != '_totals') if f.endswith('.py')]
loc = {os.path.relpath(k, D): v['loc'] for k, v in b['metrics'].items() if k != '_totals'}
files = [f for f in files if loc[f] > 0]; F = len(files); A = sum(map(len, hits.values()))
flag = [f for f in files if hits.get(f)]; multi = [f for f in flag if len(hits[f]) > 1]
shared = sum(len(v) for v in hits.values() if len(v) > 1); same = sum(1 for v in hits.values() for i, x in enumerate(v) if x in v[:i] + v[i + 1:])
# what chance alone would give: throw the same number of warnings at files in the same package in proportion to their length
r = random.Random(31); bypk = collections.defaultdict(list); n = collections.Counter()
for f in files: bypk[f.split(os.sep)[0]].append(f)
for f, v in hits.items(): n[f.split(os.sep)[0]] += len(v)
S = []
for _ in range(1000):
    c = collections.Counter()
    for p, k in n.items(): c.update(r.choices(bypk[p], [loc[f] for f in bypk[p]], k=k))
    S.append(100 * sum(v for v in c.values() if v > 1) / A)
S.sort()
dirs = collections.defaultdict(list)
for f in files: dirs[os.path.dirname(f)].append(f)
nb = [f for f in flag if any(g != f and hits.get(g) for g in dirs[os.path.dirname(f)])]
top = collections.Counter(x for v in hits.values() for x in v).most_common(8)
R = {'packages': len(bypk), 'files': F, 'lines': sum(loc.values()), 'warnings': A, 'packages with a warning': len(n), 'files with a warning': len(flag), 'files with a warning %': round(100 * len(flag) / F, 1),
 'files with two or more': len(multi), 'warnings sharing a file %': round(100 * shared / A, 1), 'warnings with the same kind in the same file %': round(100 * same / A, 1),
 'expected by chance %': round(sum(S) / 1000, 1), 'chance 95% range': [round(S[25], 1), round(S[974], 1)], 'flagged files with a flagged file beside them %': round(100 * len(nb) / len(flag), 1), 'top kinds': top, 'most': sorted(((v, k) for k, v in n.items()), reverse=True)[:8]}
if len(sys.argv) < 4: json.dump(R, open('studies/risky-neighbours.json', 'w'), indent=1)
print(json.dumps(R))
