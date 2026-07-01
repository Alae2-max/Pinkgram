(function(){
  PG.requireAuth();
  const chips = ['الكل','#pink','#style','#travel','#food','#music','#art','#nature','#photo'];
  const $c = document.getElementById('chips');
  const $g = document.getElementById('grid');
  let active='الكل';

  $c.innerHTML = chips.map(c=>`<button class="chip ${c===active?'active':''}" data-c="${c}">${c}</button>`).join('');
  $c.addEventListener('click',e=>{
    const b=e.target.closest('.chip'); if(!b) return;
    active=b.dataset.c;
    [...$c.children].forEach(x=>x.classList.toggle('active', x.dataset.c===active));
    render();
  });

  function render(){
    const variants=['a','b','c','d'];
    $g.innerHTML = Array.from({length:36}).map((_,i)=>`
      <div class="cell">
        <div class="m ${variants[i%4]}" style="background:${UI.gradientBg(i+ (active.length))}"></div>
        <div class="over"><span>${active==='الكل'?'#trending':active} · ${Math.floor(Math.random()*900)+10}♥</span></div>
      </div>`).join('');
  }
  render();

  const s = document.getElementById('topSearch');
  s?.addEventListener('input',()=>{
    const q = s.value.trim();
    [...$g.children].forEach((el,i)=>{ el.style.display = (!q || i%3===0) ? '' : 'none'; });
  });
})();
