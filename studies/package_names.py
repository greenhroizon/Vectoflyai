"""Study 33: how often is the name you import different from the name you install, and what happens if you install the import name?
Reads only file lists from public wheels on PyPI (nothing is installed or run). Usage: python3 studies/package_names.py <top-packages json> <how many> <cache folder>"""
import sys, json, io, os, re, zipfile, urllib.request, urllib.error, concurrent.futures as cf
SRC, N, C = sys.argv[1], int(sys.argv[2]), sys.argv[3]; os.makedirs(C, exist_ok=True)
norm = lambda s: re.sub(r'[-_.]+', '-', s).lower()
def get(u, h={}):
    for i in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=h), timeout=30).read()
        except urllib.error.HTTPError as e:
            if e.code == 404: return None
        except Exception: pass
    raise RuntimeError(u)
def info(p):
    f = os.path.join(C, norm(p) + '.json')
    if not os.path.exists(f):
        b = get(f'https://pypi.org/pypi/{p}/json'); d = json.loads(b) if b else None
        d = d and {'summary': d['info']['summary'], 'home': d['info']['home_page'], 'urls': d['info']['project_urls'], 'files': [(x['url'], x['size']) for x in d['urls'] if x['packagetype'] == 'bdist_wheel']}
        json.dump(d, open(f, 'w'))
    return json.load(open(f))
class Far(io.RawIOBase):  # reads a remote wheel in pieces, so that only its file list is downloaded
    def __init__(s, u, n): s.u, s.n, s.p = u, n, 0
    def seekable(s): return True
    def readable(s): return True
    def tell(s): return s.p
    def seek(s, o, w=0): s.p = o if w == 0 else s.p + o if w == 1 else s.n + o; return s.p
    def readinto(s, b):
        if s.p >= s.n: return 0
        d = get(s.u, {'Range': f'bytes={s.p}-{min(s.n, s.p + len(b)) - 1}'})[:len(b)]; b[:len(d)] = d; s.p += len(d); return len(d)
SKIP = {'tests', 'test', 'docs', 'examples', 'example', 'benchmarks', 'scripts', 'tools', 'src', 'build', 'dist', 'licenses', 'license'}
def modules(p):
    f = os.path.join(C, norm(p) + '.mods')
    if not os.path.exists(f):
        d = info(p); out = None
        if d and d['files']:
            u, n = min(d['files'], key=lambda x: x[1]); z = zipfile.ZipFile(io.BufferedReader(Far(u, n), 65536)); out = set()
            for x in z.namelist():
                a = x.split('/')
                if a[0].endswith(('.dist-info', '.data')): continue
                if len(a) == 1:
                    m = re.match(r'(\w+)(\.py|\..*so|\.so|\.pyd)$', x)
                    if m: out.add(m[1])
                elif x.endswith(('.py', '.so', '.pyi')): out.add(a[0])
            out = sorted(m for m in out if not m.startswith('_') and m.lower() not in SKIP and 'mypyc' not in m)
        json.dump(out, open(f, 'w'))
    return json.load(open(f))
def one(p):
    try: return p, modules(p)
    except Exception: return p, 'error'
if __name__ == '__main__':
    top = [r['project'] for r in json.load(open(SRC))['rows'][:N]]
    with cf.ThreadPoolExecutor(16) as ex: R = dict(ex.map(one, top))
    ok = {p: m for p, m in R.items() if m and m != 'error'}
    diff = {p: m for p, m in ok.items() if p not in ('ansible-core', 'pywin32') and norm(p) not in {norm(x) for x in m}}
    # packages that share a namespace such as google or azure are counted apart: there is no single import name to guess
    NS = {'google', 'azure', 'opentelemetry', 'zope', 'backports', 'jaraco', 'sphinxcontrib', 'ruamel', 'mpl_toolkits', 'airflow', 'databricks', 'snowflake', 'langgraph', 'nvidia', 'dbt', 'dbtlabs', 'mlflow', 'cuda', 'amazon'}
    shared = {p: m for p, m in diff.items() if set(m) & NS or all(x.endswith('-stubs') for x in m)}; plain = {p: m for p, m in diff.items() if p not in shared}
    guess = {p: sorted(m, key=lambda x: (-len(os.path.commonprefix([norm(x), norm(p)])), len(x)))[0] for p, m in plain.items()}
    def look(g):
        try: return info(g)
        except Exception: return 'error'
    with cf.ThreadPoolExecutor(16) as ex: I = dict(zip(guess, ex.map(look, guess.values())))
    json.dump({'guess': guess, 'found': {p: (I[p] if I[p] in (None, 'error') else [I[p]['summary'], I[p]['home'], I[p]['urls'], len(I[p]['files'])]) for p in guess}, 'nowheel': [p for p, m in R.items() if not m], 'err': [p for p, m in R.items() if m == 'error'], 'shared': shared, 'ok': len(ok)}, open(os.path.join(C, 'detail.json'), 'w'), indent=1)
    # sorted by hand on 28 December 2026 from each project's own one-line description and links
    SAME = 'grpcio grpcio-status grpcio-tools beautifulsoup4 psycopg2-binary scikit-learn griffelib pyzmq fastmcp-slim pydantic-ai-slim scikit-image kafka-python nodejs-wheel-binaries poetry-core'.split()
    OTHER_JOB = 'pytest-xdist pycryptodome boolean-py strands-agents agent-client-protocol delta-spark factory-boy universal-pathlib openai-agents google-pasta hydra-core pyserial mkdocs-material-extensions'.split()
    BLANK = 'dnspython pynacl absl-py py-key-value-aio mkdocs-material pysocks pytest-json-ctrf python-socketio'.split()
    kind = lambda p: 'nothing there' if not I[p] else 'same project or a signpost' if p in SAME else 'a project for a different job' if p in OTHER_JOB else 'no usable description' if p in BLANK else 'another project for a similar job'
    K = {}
    for p in guess: K[kind(p)] = K.get(kind(p), 0) + 1
    json.dump({'packages looked at': len(top), 'with a readable wheel': len(ok), 'share a namespace, left out': len(shared), 'import name differs': len(plain), 'installing the import name gives': K, 'examples': {p: [guess[p], I[p]['summary']] for p in OTHER_JOB + SAME if p in guess and I[p]}}, open('studies/package-names.json', 'w'), indent=1)
    print(K); print(len(top), 'with modules', len(ok), 'different', len(diff), 'shared', len(shared), 'plain', len(plain), 'exists', sum(1 for p in guess if I[p]), 'missing', sum(1 for p in guess if not I[p]))
