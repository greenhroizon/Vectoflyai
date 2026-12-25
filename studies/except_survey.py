# Counts broad and silent exception handlers in wheels saved to ./wheels (pip download --no-deps --only-binary :all: -d wheels <package>). Files are parsed, never run.
import zipfile,glob,ast,collections,json,os,warnings
warnings.filterwarnings('ignore')
T=collections.Counter();per={}
def broad(h):
    t=h.type
    if t is None:return True
    n=[getattr(x,'id',getattr(x,'attr','')) for x in (t.elts if isinstance(t,ast.Tuple) else [t])]
    return any(x in('Exception','BaseException') for x in n)
def silent(h):
    b=[x for x in h.body if not(isinstance(x,ast.Expr) and isinstance(x.value,ast.Constant))]
    return all(isinstance(x,(ast.Pass,ast.Continue,ast.Break)) or (isinstance(x,ast.Return) and (x.value is None or isinstance(x.value,ast.Constant))) for x in b)
for w in sorted(glob.glob('wheels/*.whl')):
    c=collections.Counter()
    try:z=zipfile.ZipFile(w)
    except Exception as e:print('bad',w);continue
    for n in z.namelist():
        l='/'+n.lower()
        if not n.endswith('.py') or '/test' in l or '/_vendor/' in l or '/vendor' in l or l.split('/')[-1].startswith('test_') or l.endswith('conftest.py'):continue
        try:t=ast.parse(z.read(n))
        except Exception:c['unparsed']+=1;continue
        c['files']+=1
        for h in ast.walk(t):
            if isinstance(h,ast.ExceptHandler):
                b,s=broad(h),silent(h);c['handlers']+=1;c['broad']+=b;c['silent']+=s;c['both']+=b and s
                c['barepass']+= b and all(isinstance(x,ast.Pass) for x in h.body)
    per[os.path.basename(w).split('-')[0]]=dict(c);T+=c
r=dict(packages=len(per),**T,with_both=sum(1 for v in per.values() if v.get('both')),none=[k for k,v in per.items() if v.get('handlers',0)>=10 and not v.get('both')])
print(r);print(sorted(((v['both'],k) for k,v in per.items() if v.get('both')),reverse=True)[:12])
json.dump(dict(total=r,per=per),open('except-survey-raw.json','w'))
