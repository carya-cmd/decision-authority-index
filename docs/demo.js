'use strict';
(() => {
  const byId = id => document.getElementById(id);
  const scenario = scenarios[byId('scenario').dataset.edition];
  const groups = scenario.fields.map(([key]) => Array.from(document.getElementsByName(key)));
  const values = () => groups.map(options => options.findIndex(o => o.checked));
  const status = byId('copy-status');
  const copy = byId('copy');
  const link = byId('permalink');
  const path = document.querySelector('link[rel=canonical]').href;
  let alternative;
  function render() {
    const selected = values();
    const result = scenario.run(selected);
    byId('verdict').textContent = result.headline;
    byId('detail').textContent = result.detail;
    result.steps.forEach((row,i) => {
      const value = byId('result'+i);
      if (result.queue && i < 2) {
        const letters = i === 0 ? ['A','B','C','D','E'] : result.queue;
        value.replaceChildren(...letters.map(letter => {
          const piece = document.createElement(letter === 'B' ? 'strong' : 'span');
          piece.textContent = letter;
          return piece;
        }));
      } else value.textContent = row[1];
    });
    // Offer one consequential change where possible. Never change a second field.
    const choices = [];
    scenario.fields.forEach(([key,label,options],i) => {
      options.forEach((value,j) => {
        if (j === selected[i]) return;
        const state = selected.slice();
        state[i] = j;
        const alt = scenario.run(state);
        const rank = (alt.headline !== result.headline ? 4 : alt.detail !== result.detail ? 2 : 0)
          + (i === scenario.flip ? 1 : 0);
        choices.push({rank,state,label,value,alt});
      });
    });
    alternative = choices.sort((a,b)=>b.rank-a.rank)[0];
    byId('change').textContent = alternative.label;
    byId('option').textContent = alternative.value;
    byId('whatif').textContent = alternative.alt.headline;
    byId('compare-note').textContent = alternative.alt.headline === result.headline ?
      'The outcome holds with this one change.' : '';
    const params = new URLSearchParams();
    scenario.fields.forEach(([key],i) => params.set(key,selected[i]));
    link.value = path+'?'+params;
    link.hidden = true;
    status.textContent = '';
  }
  function apply(state) {
    groups.forEach((options,i) => { options[state[i]].checked = true; });
    render();
  }
  byId('scenario').addEventListener('change',render);
  byId('compare').onclick = () => apply(alternative.state);
  byId('reset').onclick = () => apply(scenario.initial);
  copy.onclick = async () => {
    const url = link.value;
    try {
      await navigator.clipboard.writeText(url);
      if (link.value === url) {
        link.hidden = false;
        status.textContent = 'Scenario link copied.';
      }
    } catch {
      if (link.value !== url) return;
      link.hidden = false;
      link.select();
      status.textContent = 'Copy the selected link to share your settings.';
    }
  };
  const params = new URLSearchParams(location.search);
  apply(scenario.fields.map(([key,,options],i)=>{
    const value = params.get(key);
    return options.findIndex((_,j) => String(j) === value) >= 0 ? Number(value) : scenario.initial[i];
  }));
  window.addEventListener('pageshow',render);
})();
