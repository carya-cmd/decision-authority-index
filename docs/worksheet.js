'use strict';
const total=document.getElementById('total');
const explanation=document.getElementById('explanation');
function update() {
  const choices=Array.from(document.querySelectorAll('.rating')).filter(s=>s.value!=='');
  if(choices.length===4) {
    total.textContent=choices.reduce((n,s)=>n+Number(s.value),0)+' / 8';
    explanation.textContent='Practice disclosure score. Verify every rating against its source before relying on it.';
  } else {
    total.textContent=choices.length+' of 4 rated';
    explanation.textContent='Complete all four ratings for a total. A blank carries no score.';
  }
}
function copyForPrint() {
  const paper = document.getElementById('paper');
  paper.replaceChildren();
  const line=(tag,txt)=>{
    const n=document.createElement(tag);n.textContent=txt;paper.append(n);
  };
  line('h2','Practice worksheet · '+total.textContent);
  line('p','Independent assessment. The published Index does not include this calculation.');
  document.querySelectorAll('.form legend,.form input,.form textarea,.form select').forEach(n=>{
    if(n.tagName==='LEGEND') line('h3',n.textContent);
    else if(n.tagName==='SELECT') line('p',n.value===''?'Unrated':n.selectedOptions[0].textContent);
    else {line('strong',n.parentElement.firstChild.textContent);line('p',n.value||'—');}
  });
}
document.querySelectorAll('.rating').forEach(n=>n.addEventListener('change',update));
window.addEventListener('pageshow',update);
window.addEventListener('beforeprint',copyForPrint);
document.getElementById('print').onclick=()=>{copyForPrint();window.print();};
update();
