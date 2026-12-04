from base64 import b64encode
from pathlib import Path
root=Path('work')
data=Path('outputs/grade-data.json').read_text(encoding='utf-8').replace('<',chr(92)+'u003c')
html=(root/'app.html').read_text(encoding='utf-8-sig').replace('__DATA__',data).replace('__MODEL__',(root/'model.js').read_text(encoding='utf-8-sig')).replace('__UI__',(root/'ui.js').read_text(encoding='utf-8-sig'))
Path('outputs/JSL_Grade_Finder.html').write_text(html,encoding='utf-8')

advisor = (root / 'advisor.html').read_text(encoding='utf-8').replace('__BROCHURES__', data)
advisor = advisor.replace('__LOGO__', b64encode((root / 'jsl-logo.png').read_bytes()).decode('ascii'))
for placeholder, filename in (
    ('__UI__', 'advisor-ui.js'),
    ('__MODEL__', 'model.js'),
    ('__CHAT__', 'advisor-chat.js'),
):
    advisor = advisor.replace(placeholder, (root / filename).read_text(encoding='utf-8').rstrip())
Path('outputs/JSL_Technical_Advisor.html').write_text(advisor, encoding='utf-8')
