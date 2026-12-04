from pathlib import Path
import json,re
from collections import Counter

grades=json.loads(Path('work/reference.json').read_text(encoding='utf-8'))
pages={}
for source in {g['source'] for g in grades}:
    raw=Path('work',source+'.txt').read_text(encoding='utf-8')
    pages[source]={int(n):t for n,t in re.findall(r'=== PAGE (\d+) ===\n(.*?)(?=^=== PAGE |\Z)',raw,re.S|re.M)}
fields=('id','name','series','family','source','page','end','chem','hardness','ldr','apps','description','product','corrosion','form','physical','shared','designations','mechanical_basis','physical_structured','pren_reported','thermal_evidence','fabrication_evidence','application_tags','environment_evidence','product_forms')
output=[]
for original in grades:
    g={k:original[k] for k in fields if k in original}
    block=[pages[g['source']][i] for i in range(g['page'],g['end']+1)]
    g['source_pages']=['\n'.join(s.rstrip() for s in t.splitlines()).strip() for t in block]
    g['notes']=original['audit']['flags'].copy()
    numbers={float(n) for n in re.findall(r'(?<![\w.])\d+(?:\.\d+)?', '\n'.join(block))}
    for key,label in [('ys','Yield strength'),('uts','Tensile strength'),('el','Elongation')]:
        value=original[key]
        if g['name']=='J309S' or (g['name']=='J316Ti' and key!='el') or value is not None and value not in numbers:
            g['notes'].append(f'{label} withheld from screening because the minimum could not be confirmed from the attached brochure.')
            value=None
        g[key]=value
    chem=g['chem']
    bounds={}
    for bound in ('min','max'):
        try:
            bounds[bound]=round(sum(float(chem[e][bound])*factor for e,factor in [('Cr',1),('Mo',3.3),('N',16)]),2)
        except (KeyError,ValueError,TypeError):
            pass
    g['pren']=bounds
    output.append(g)
print(Counter(g['series'] for g in output))
print([(g['name'],g['notes'][-1]) for g in output if g['notes'] and 'withheld' in g['notes'][-1]])
Path('outputs/grade-data.json').write_text(json.dumps(output,indent=2,ensure_ascii=False),encoding='utf-8')
