"""Resolve every cue word a story uses against its recorded voice, the way useCue does (prefix match on normalised
words, nth 1-based), and print where each lands. Catches cues that hit the emotion tag ("[intrigued]" for "in") or an
earlier short word ("it", "a"). Run it after every voice take, before the stills:

    python3 scripts/cuecheck.py <story>
"""
import json,re,sys,math
sid=sys.argv[1]
man=json.load(open(f'public/vo/{sid}/manifest.json'))
import os
path=f'src/stories/{sid}/index.tsx';pref=''
mv=re.match(r'(.+)-hook-([a-z])$',sid)
if mv and not os.path.exists(path):  # a trial-reel variant: its intro config sits in <p>-hooks/index.tsx under "// beat: <k>.<beat>"
  path=f'src/stories/{mv.group(1)}-hooks/index.tsx';pref=mv.group(2)+'.'
src=open(path).read()
norm=lambda s: re.sub(r'[^a-z0-9]','',s.lower())
# component -> beat id
beats=re.findall(r"\{ id: '([\w-]+)', dur: (\d+), Comp: (\w+)(?:, enter: '(\w+)')?(?:, enterDur: (\d+))?",src)
comp2id={c:i for i,d,c,e,ed in beats}
# split source per function, or per "// beat: <id>" marker (config-driven stories, e.g. the twins template)
if '// beat:' in src:
  parts=re.split(r'// beat: ([\w.-]+)',src)
  funcs=[parts[0]]
  for k in range(1,len(parts),2): funcs+=['__'+parts[k],parts[k+1]]
  comp2id={'__'+pref+b:b for b in man} if pref else {'__'+b:b for b in man}
else:
  funcs=re.split(r'\nfunction (\w+)',src)
for k in range(1,len(funcs),2):
  name,body=funcs[k],funcs[k+1]
  bid=comp2id.get(name)
  if not bid or bid not in man: continue
  words=man[bid]['words']
  out=[]
  for m in re.finditer(r"(?:useCue\('([^']+)',\s*\d+(?:,\s*\{\s*nth:\s*(\d+)\s*\})?\)|cue: '([^']+)'(?:,\s*nth:\s*(\d+))?)",body):
    w=m.group(1) or m.group(3); nth=int(m.group(2) or m.group(4) or 1)
    t=norm(w);seen=0;hit=None
    for x in words:
      if norm(x['w']).startswith(t):
        seen+=1
        if seen==nth: hit=x;break
    out.append(f"{w}#{nth}->{(hit['w']+'@'+str(4+round(hit['start']*30))) if hit else 'FALLBACK'}")
  print(bid,'|',' '.join(x['w'] for x in words))
  print('   ',', '.join(out))
