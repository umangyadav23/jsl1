from pathlib import Path
import re,json,pdfplumber,base64,hashlib
d=Path('inputs')
h=(d/'JSL_Engineering_Pilot.html').read_text(encoding='utf-8')
g=json.JSONDecoder().raw_decode(h.split('const grades=',1)[1])[0]
pdfs=json.JSONDecoder().raw_decode(h.split('const pdfs=',1)[1])[0]
print(len(g),list(g[0]))
print(json.dumps(g[0],ensure_ascii=True)[:7000])
for f in sorted({r['source'] for r in g}):
 rows=[r for r in g if r['source']==f]
 with pdfplumber.open(d/f) as pdf:
  texts=[p.extract_text(layout=True) for p in pdf.pages]
 print(f,len(texts),len(rows),base64.b64decode(pdfs[rows[0]['series']])==(d/f).read_bytes(),[(r['name'],r['page'],r['end']) for r in rows])
 Path('work',f+'.txt').write_text('\n'.join(f'=== PAGE {n} ===\n{t}' for n,t in enumerate(texts,1)),encoding='utf-8')
Path('work/reference.json').write_text(json.dumps(g,ensure_ascii=False),encoding='utf-8')
