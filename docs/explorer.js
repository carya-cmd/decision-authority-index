'use strict';
const {ratings,editions} = window.INDEX_DATA;
const id = k=>document.getElementById(k);
const which=id('edition'), search=id('find'), filter=id('filter');
const fields = ['authority','reversibility','evidence','accountability'];
const pageSize=15;
let page=0;
const options=new URLSearchParams(location.search);
if(editions.some(r=>String(r.edition)===options.get('edition'))) which.value=options.get('edition');
const make=(type,text)=>{
  const n=document.createElement(type);
  if(text) n.textContent=text;
  return n;
};
function render(reset=true) {
  if(reset) page=0;
  const value=search.value.trim().toLocaleLowerCase();
  const matches=ratings.filter(r => (!which.value||r.edition===Number(which.value))
    &&(!filter.value||filter.value===r.reversibility)
    &&(r.provider+' '+r.topic).toLocaleLowerCase().includes(value))
    .sort((a,b)=>b.edition-a.edition||a.provider.localeCompare(b.provider,'en'));
  const pages=Math.ceil(matches.length/pageSize);
  page=Math.max(0,Math.min(page,pages-1));
  const start=page*pageSize;
  const shown=matches.slice(start,start+pageSize);
  id('results').replaceChildren(...shown.map(r=>{
    const tr=make('tr'), th=make('th',r.provider); th.scope='row';
    th.append(make('small',r.edition+' · '+r.topic));tr.append(th);
    for (const key of fields) {
      const cell=make('td',r[key]);
      cell.dataset.label={authority:'Decision authority',reversibility:'Reversibility',evidence:'Independent evidence',accountability:'Accountability'}[key];
      if(r[key]==='Documented')cell.className='full';
      tr.append(cell);
    }
    const points=make('td',r.score+'/8');points.dataset.label='Score';
    const links=make('td');links.dataset.label='Source';
    const pdf=make('a','PDF '+r.pdf_page+' ↗');pdf.href=r.source;
    pdf.setAttribute('aria-label',r.provider+' · Edition '+r.edition+' PDF page '+r.pdf_page);
    links.append(pdf);
    if(r.edition===9) {
      const link=make('a','Trace →');link.href='index.html?provider='+r.provider.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'#trace';
      links.append(link);
    }
    tr.append(points,links);return tr;
  }));
  id('status').textContent=matches.length ?
    'Showing '+(start+1)+'–'+(start+shown.length)+' of '+matches.length+' entries'+(which.value?' · '+editions[Number(which.value)-1].title:'') :
    'No entries match. Clear the search or change the filters.';
  id('prev').disabled=!page;id('next').disabled=page+1>=pages;
  id('num').textContent=pages?'Page '+(page+1)+' of '+pages:'No results';
}
function change(delta) {
  page+=delta;render(false);
  id('status').scrollIntoView({block:'start'});
  document.querySelector('.tablewrap').focus({preventScroll:true});
}
which.onchange=filter.onchange=search.oninput=()=>render();
id('prev').onclick=()=>change(-1);
id('next').onclick=()=>change(1);
id('reset').onclick=()=>{which.value=search.value=filter.value='';render();search.focus();};
window.addEventListener('pageshow',()=>render());
render();
