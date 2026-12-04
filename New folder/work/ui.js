const $ = id => document.getElementById(id);
const grades = JSON.parse($('grade-data').textContent);
const escape = value => String(value ?? '—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e = escape;
const form = $('requirements');
const nameMap = new Map(grades.map(g=>[gradeKey(g.name),g.name]));
const fmt = (n,unit='') => has(n) ? e(n) + (unit ? ' ' + unit : '') : '—';
function input() {
  const fd = new FormData(form);
  const c = Object.fromEntries(fd);
  for (const key of ['ys','uts','el','pren','budget']) c[key] = c[key] === '' ? null : Number(c[key]);
  const quotes = new Map();
  for (const line of c.quotes.split('\n').map(x=>x.trim()).filter(Boolean)) {
    const parts = line.split('=');
    const key = gradeKey(parts[0]);
    if (parts.length!==2 || !nameMap.has(key) || !/^\d+(?:\.\d+)?$/.test(parts[1].trim()) || !has(Number(parts[1])) || Number(parts[1])<=0) {
      throw new Error('Check quote "' + line + '". Enter a grade from the library and a positive price per kg.');
    }
    if (quotes.has(key)) throw new Error('Enter one quote for ' + nameMap.get(key) + '.');
    quotes.set(key,Number(parts[1]));
  }
  return {...c,quotes};
}
const source = g => e(g.source) + ' · ' + (g.page===g.end ? 'p. '+g.page : 'pp. '+g.page+'–'+g.end);
function metrics(g) {
  return '<div class="metrics">' + [[fmt(g.ys),'Yield min. (MPa)'],[fmt(g.uts),'Tensile min. (MPa)'],[fmt(g.el),'Elong. min. (%)'],[fmt(pren(g)),'PREN min.']].map(([v,k])=>'<div class="metric"><b>'+v+'</b><span>'+k+'</span></div>').join('')+'</div>';
}
function gradeDetails(g) {
  const chemical = Object.entries(g.chem).map(([name,x])=>'<tr><td>'+e(name)+'</td><td>'+e(x.min)+'</td><td>'+e(x.max)+'</td></tr>').join('');
  const designation = Object.values(g.designations).filter(x=>x && !String(x).startsWith('http')).map(e).join(' · ');
  const physical = Object.entries(g.physical_structured).filter(([,v])=>v!=null).map(([k,v])=>e(k.replaceAll('_',' '))+': '+e(v)).join(' · ');
  return '<details><summary>Grade data and source</summary><p class="reason">'+e(g.description || 'See the brochure extract.')+'</p>'+
    (designation ? '<p class="muted">'+designation+'</p>' : '')+
    '<p class="reason"><strong>Applications.</strong> '+e(g.apps || 'See brochure.')+'</p>'+
    '<p class="reason"><strong>Product forms.</strong> '+e(g.product || 'See brochure.')+'</p>'+
    '<p class="reason"><strong>Hardness.</strong> '+e(g.hardness || '—')+' · <strong>LDR.</strong> '+fmt(g.ldr)+'</p>'+
    (g.pren_reported ? '<p class="reason"><strong>Reported PREN.</strong> '+fmt(g.pren_reported.value)+' ('+e(g.pren_reported.type)+', p. '+e(g.pren_reported.page)+').</p>' : '')+
    (physical ? '<p class="reason"><strong>Typical physical properties.</strong> '+physical+'</p>' : '')+
    (g.thermal_evidence ? '<p class="reason"><strong>Thermal evidence.</strong> '+fmt(g.thermal_evidence.upper_C,'°C')+' · '+e(g.thermal_evidence.conditions)+'. See brochure conditions.</p>' : '')+
    (g.notes.length ? '<div class="warning">'+g.notes.map(e).join('<br>')+'</div>' : '')+
    '<div class="table-wrap"><table><thead><tr><th>Composition (wt. %)</th><th>Min.</th><th>Max.</th></tr></thead><tbody>'+chemical+'</tbody></table></div>'+
    g.source_pages.map((p,i)=>'<details><summary>Read extracted PDF page '+(g.page+i)+'</summary><pre class="source">'+e(p)+'</pre></details>').join('')+'</details>';
}
function card(g,row,c) {
  const badge = row ? '<span class="badge '+(row.state==='Review required'?'review':'')+'">'+e(row.state)+'</span>' : '';
  const checks = row?.checks.length ? '<details><summary>Requirement checks</summary><div class="table-wrap"><table><thead><tr><th>Requirement</th><th>Status</th><th>Evidence</th></tr></thead><tbody>'+row.checks.map(x=>'<tr><td>'+e(x.label)+'</td><td>'+e(x.state)+'</td><td>'+e(x.reason)+'</td></tr>').join('')+'</tbody></table></div></details>' : '';
  const reviews = row?.checks.filter(x=>x.state==='Review').map(x=>x.label).join(', ');
  return '<article class="card"><div class="card-top"><div><h3>'+e(g.name)+'</h3><p class="muted">'+e(g.family)+' · '+source(g)+'</p></div>'+badge+'</div>'+metrics(g)+
    (row ? '<p class="reason">'+e(row.signals.join(' ') || 'Review the brochure properties against the application.')+'</p><p class="muted reason">'+(has(row.price)?fmt(row.price,c.currency+'/kg'):'Supplier price unavailable')+'</p>' : '')+
    (reviews ? '<p class="warning"><strong>Confirm:</strong> '+e(reviews)+'.</p>' : '')+checks+gradeDetails(g)+'</article>';
}
function tradeoff(rows,c) {
  if (rows.length<2) return '';
  const [a,b] = rows;
  const compare = (left,right,label,unit) => has(left)&&has(right)&&left!==right
    ? label+' is '+fmt(left,unit)+' vs '+fmt(right,unit)+'. ' : '';
  const differences = compare(pren(a.g),pren(b.g),'Minimum PREN','') +
    compare(a.g.ys,b.g.ys,'Minimum yield','MPa')+compare(a.g.el,b.g.el,'Minimum elongation','%')+
    compare(a.price,b.price,'Quoted price',c.currency+'/kg');
  return '<div class="callout"><strong>'+e(a.g.name)+' vs '+e(b.g.name)+'</strong><p class="muted">'+
    (differences || 'Available comparison values are tied or missing. Compare application evidence and brochure details.')+
    (has(a.price)&&has(b.price) ? '' : ' Enter comparable supplier quotes to compare cost.')+'</p></div>';
}
function group(title,rows,c) {
  if (!rows.length) return '';
  return '<details><summary>'+e(title)+' ('+rows.length+')</summary><div class="results">'+rows.map(x=>card(x.g,x,c)).join('')+'</div></details>';
}
function show() {
  let c;
  try {c=input();} catch(err) {$('form-error').textContent=err.message;return;}
  $('form-error').textContent='';
  const ranked=rank(grades,c);
  const ready=ranked.filter(x=>x.state==='Screened candidate');
  const review=ranked.filter(x=>x.state==='Review required');
  const excluded=ranked.filter(x=>x.state==='Excluded');
  const best=ready.length ? ready : review;
  const displayed=best.slice(0,3);
  const quoted=best.filter(x=>has(x.price));
  const comparison=c.priority==='cost' && quoted.length>=2 ? quoted : displayed;
  $('result-count').textContent=ready.length+' screened · '+review.length+' for review · '+excluded.length+' excluded';
  $('guide').innerHTML=(!ready.length?'<p class="warning">No grades clear every requested check. Review the evidence gaps or revise the limits.</p>':'')+
    (c.priority==='cost' && !c.quotes.size?'<p class="warning">Enter supplier quotes to activate cost ranking.</p>':'')+tradeoff(comparison,c);
  $('results').innerHTML=displayed.map(x=>card(x.g,x,c)).join('')+
    group('More screened candidates',ready.slice(3),c)+group('Conditional candidates',review.slice(ready.length?0:3),c)+group('Excluded by a limit',excluded,c);
}
function library() {
  const term=$('search').value.trim().toLowerCase(), series=$('series').value;
  const matches=grades.filter(g=>(!series||g.series===series)&&[g.name,g.family,g.apps,...Object.values(g.designations)].join(' ').toLowerCase().includes(term));
  $('library-count').textContent=matches.length+' grade records';
  $('catalog').innerHTML=matches.map(g=>card(g)).join('');
}
document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-view]').forEach(b=>{
    const current=b===button;
    b.setAttribute('aria-pressed',String(current));
    $(b.dataset.view).hidden=!current;
  });
  if (button.dataset.view==='library') library();
}));
form.addEventListener('submit',event=>{event.preventDefault();show();});
form.addEventListener('reset',()=>setTimeout(show,0));
$('search').addEventListener('input',library);
$('series').addEventListener('change',library);
$('download').addEventListener('click',()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(grades,null,2)],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;link.download='grade-data.json';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
});
show();

