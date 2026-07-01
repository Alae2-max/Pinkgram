// Shared UI helpers
window.UI = {
  toast(msg){
    const t = document.getElementById('toast'); if(!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(this._tt); this._tt=setTimeout(()=>t.classList.remove('show'),1800);
  },
  modal(html){
    const root = document.getElementById('modalRoot') || document.body;
    const back = document.createElement('div'); back.className='modal-back';
    back.innerHTML = `<div class="modal glass">${html}</div>`;
    back.addEventListener('click',e=>{ if(e.target===back) back.remove(); });
    root.appendChild(back); return back;
  },
  gradientBg(seed){
    // deterministic hue tweak for placeholder tiles
    const h = (seed*47)%360;
    return `linear-gradient(${(seed*57)%360}deg, hsl(${h} 90% 82%), hsl(${(h+40)%360} 85% 65%))`;
  },
  avatarBg(name){
    let s=0; for(const c of name) s=(s*31+c.charCodeAt(0))%360;
    return `linear-gradient(135deg, hsl(${s} 90% 85%), hsl(${(s+30)%360} 85% 65%))`;
  }
};
