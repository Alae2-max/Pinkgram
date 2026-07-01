(function(){
  PG.requireAuth();
  const NAMES=['sara','amine','lina','omar','nour','hiba','ilyas','maya'];
  const CAPS=['رقصة اليوم 💃','وصفة سريعة 🍓','لحظة هدوء','فكرة إبداعية','#reel #pink','جولة قصيرة'];
  const MUSIC=['♫ Pink Vibes — Aya','♫ Sunset — Karim','♫ Rose — Nadia','♫ Bloom — Sami'];
  const $r = document.getElementById('reels');
  const likes = new Set(PG.get(PG.K.likes,[]));

  const items = Array.from({length:8}).map((_,i)=>({
    id:PG.uid(), user:NAMES[i%NAMES.length], cap:CAPS[i%CAPS.length], music:MUSIC[i%MUSIC.length],
    likes:Math.floor(Math.random()*5000)+100
  }));

  $r.innerHTML = items.map(r=>`
    <section class="reel" data-id="${r.id}">
      <div class="info">
        <b>@${r.user}</b>
        <p>${r.cap}</p>
        <div class="music">${r.music}</div>
      </div>
      <div class="side">
        <div><button data-like class="${likes.has(r.id)?'liked':''}">${likes.has(r.id)?'♥':'♡'}</button><div data-count>${r.likes}</div></div>
        <div><button>💬</button><div>${Math.floor(Math.random()*90)}</div></div>
        <div><button data-share>↗</button><div>مشاركة</div></div>
        <div><button data-save>☆</button><div>حفظ</div></div>
      </div>
    </section>`).join('');

  $r.addEventListener('click',e=>{
    const sec = e.target.closest('.reel'); if(!sec) return;
    if(e.target.matches('[data-like]')){
      const id=sec.dataset.id; const cnt=sec.querySelector('[data-count]');
      let n=parseInt(cnt.textContent,10);
      if(likes.has(id)){likes.delete(id);e.target.textContent='♡';e.target.classList.remove('liked');n--;}
      else{likes.add(id);e.target.textContent='♥';e.target.classList.add('liked');n++;}
      cnt.textContent=n; PG.set(PG.K.likes,[...likes]);
    } else if(e.target.matches('[data-share]')){ UI.toast('تم نسخ الرابط 🔗'); }
    else if(e.target.matches('[data-save]')){ e.target.textContent = e.target.textContent==='☆'?'★':'☆'; UI.toast('تم التحديث'); }
  });
})();
