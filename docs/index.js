'use strict';
const rows = window.INDEX_DATA.corrections;
const byId = id => document.getElementById(id);
const sector = byId('sector');
const provider = byId('provider');
const slug = row => row.provider.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const el = (type, text, css) => {
  const node = document.createElement(type);
  if (css) node.className = css;
  if (text) node.textContent = text;
  return node;
};
const keys = ['correction_indicated','earlier_recipients','verification_named'];
const initial = rows.find(r => slug(r) === new URLSearchParams(location.search).get('provider'));
function selectSector(selected) {
  const subset = rows.filter(r => !sector.value || sector.value === r.sector);
  const size = subset.length;
  document.querySelectorAll('.stat').forEach((row, i) => {
    const count = subset.filter(r => r[keys[i]] === 'Yes').length;
    row.querySelector('.count').replaceChildren(String(count),el('small',' / '+size));
    row.querySelector('.marks').replaceChildren(...subset.map((r,j) => el('i','',j<count?'yes':'')));
  });
  provider.replaceChildren(...subset.map(r => new Option(r.provider,slug(r))));
  if (subset.some(r => slug(r) === selected)) provider.value = selected;
  byId('pool').textContent = ' · '+size+' in selection';
  trace();
}
function trace() {
  const row = rows.find(r=>slug(r)===provider.value);
  const block=byId('entry');
  const score=el('p',String(row.score),'score');
  score.append(el('small',' / 8'),el('span','Disclosure score'));
  block.replaceChildren(el('p',row.sector+'   /   November 2026','eyebrow'), score,
    el('p',row.qualification));
  const first = row.correction_indicated === 'Yes';
  const reaches = row.earlier_recipients === 'Yes';
  const verifier = row.verification_named === 'Yes';
  const steps = [
    ['A correction to the record',first,first ? (row.reversibility==='Documented' ?
      'The review identified a correction process.' : 'The review found a partial indication of redress. Read the limits in the entry.') :
      'The review found no qualifying route to correct an individual record.'],
    ['Notice to earlier recipients',reaches,reaches ?
      'A route back to at least some earlier recipients was described. Conditions apply.' :
      'The review found no stated route back to people who had already received the judgment.'],
    ['Confirmation of receipt',false,'The review found nobody named to confirm that an earlier recipient received the correction.'],
    ['Verification of reconsideration',verifier,'The review found nobody named to check whether the recipient reconsidered the earlier decision.']
  ];
  byId('route').replaceChildren(...steps.map(([title,yes,detail],i)=>{
    const li = el('li','',yes?'found':'');
    const line=el('div','', 'step');
    line.append(el('h3',title), el('span',yes?(i===0&&row.reversibility==='Partial'?'Partial':'Described'):'Not documented'));
    li.append(line,el('p',detail));
    return li;
  }));
  byId('components').replaceChildren(...[
    ['Decision authority', row.authority], ['Reversibility', row.reversibility],
    ['Independent evidence',row.evidence],['Accountability',row.accountability],
    ['Personal route · unscored', row.route]
  ].map(([name,mark])=>{
    const line=el('div','','item');
    line.append(el('span',name),el('strong',mark));return line;
  }));
  const cite=byId('report');
  cite.href=row.source;
  cite.textContent='Report · p. '+row.printed_page+' ↗';
  byId('link').href='?provider='+slug(row)+'#trace';
}
sector.addEventListener('change',()=>selectSector(provider.value));
provider.addEventListener('change',trace);
selectSector(initial ? slug(initial) : '');
const facts=[
  ['Sent','The dispatch log shows that the bureau sent the correction. It leaves delivery and reconsideration open.'],
  ['Received','The receipt establishes delivery. You still need evidence that someone reviewed the earlier refusal.'],
  ['Reconsidered and upheld','The lender looked again and reached the same decision. A second review can leave the outcome unchanged.'],
  ['Reconsidered and reversed','The new decision overturns the refusal. The review and the change in outcome are separately documented.']
];
function illustrate() {
  const pair=facts[document.querySelector('input[name=fact]:checked').value];
  byId('conclusion').textContent=pair[0];
  byId('detail').textContent=pair[1];
}
document.querySelectorAll('input[name=fact]').forEach(r=>r.addEventListener('change', illustrate));
illustrate();
window.addEventListener('pageshow', e=>{ if(e.persisted){ selectSector(provider.value);illustrate(); }});
