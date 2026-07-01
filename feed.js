// Feed page: stories, posts, like animation, infinite scroll simulation.
(function(){
  const me = PG.requireAuth(); if(!me) return;
  const stories = PG.get(PG.K.stories, []);
  const posts = PG.get(PG.K.posts, []);
  const likes = new Set(PG.get(PG.K.likes, []));
  const saved = new Set(PG.get(PG.K.saved, []));

  // Stories
  const $s = document.getElementById('stories');
  $s.innerHTML = `
    <div class="story" data-me="1">
      <div class="story-ring" style="background:linear-gradient(135deg,#e6e6e6,#bdbdbd)"><div style="background:${UI.avatarBg(me.name)}"></div></div>
      <span>قصتك</span>
    </div>
  ` + stories.map(s=>`
    <div class="story" data-id="${s.id}">
      <div class="story-ring"><div style="background:${UI.avatarBg(s.user)}"></div></div>
      <span>${s.user}</span>
    </div>
  `).join('');
  $s.addEventListener('click',e=>{
    const el=e.target.closest('.story'); if(!el) return;
    if(el.dataset.me){ UI.toast('ميزة إضافة القصة قريبًا'); return; }
    openStory(el.dataset.id);
  });

  function openStory(id){
    const s = stories.find(x=>x.id===id);
    const m = UI.modal(`
      <div style="width:280px;aspect-ratio:9/16;border-radius:16px;background:${UI.avatarBg(s.user)};position:relative;overflow:hidden">
        <div style="position:absolute;top:8px;left:8px;right:8px;height:3px;background:rgba(255,255,255,.4);border-radius:2px;overflow:hidden">
          <div id="pbar" style="height:100%;width:0;background:#fff;transition:width 4s linear"></div>
        </div>
        <div style="position:absolute;bottom:12px;right:12px;color:#fff;font-weight:700">@${s.user}</div>
      </div>`);
    requestAnimationFrame(()=>{document.getElementById('pbar').style.width='100%'});
    setTimeout(()=>m.remove(), 4200);
  }

  // Posts
  const $p = document.getElementById('posts');
  function postHTML(p, idx){
    const isLiked = likes.has(p.id);
    const isSaved = saved.has(p.id);
    const cap = p.caption.replace(/#(\S+)/g,'<span class="hash">#$1</span>');
    return `
    <article class="post glass" data-id="${p.id}">
      <header class="post-head">
        <div class="avatar" style="background:${UI.avatarBg(p.user)}"></div>
        <div class="u"><b>${p.user}</b><small>${timeAgo(p.time)}</small></div>
        <button class="btn-ghost" data-follow>متابعة</button>
      </header>
      <div class="post-media" style="background:${UI.gradientBg(idx+1)}" data-dbl></div>
      <div class="post-actions">
        <button data-like class="${isLiked?'liked':''}">${isLiked?'♥':'♡'}</button>
        <button data-cmt>💬</button>
        <button data-share>↗</button>
        <span class="spacer"></span>
        <button data-save>${isSaved?'★':'☆'}</button>
      </div>
      <div class="post-meta">
        <div class="likes"><span data-count>${p.likes+(isLiked?1:0)}</span> إعجاب</div>
        <div class="cap"><b>${p.user}</b> ${cap}</div>
        <div class="cmt-count">عرض ${p.comments.length} تعليقات</div>
      </div>
    </article>`;
  }
  function timeAgo(t){
    const s=(Date.now()-t)/1000;
    if(s<60) return 'الآن';
    if(s<3600) return Math.floor(s/60)+' د';
    if(s<86400) return Math.floor(s/3600)+' س';
    return Math.floor(s/86400)+' ي';
  }

  let rendered=0;
  function renderMore(){
    const slice = posts.slice(rendered, rendered+4);
    $p.insertAdjacentHTML('beforeend', slice.map((p,i)=>postHTML(p, rendered+i)).join(''));
    rendered += slice.length;
    if(rendered>=posts.length){
      // loop for infinite feel
      posts.push(...posts.slice(0,4).map(x=>({...x,id:PG.uid()})));
    }
  }
  renderMore(); renderMore();

  const io = new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting) renderMore(); });
  });
  io.observe(document.getElementById('sentinel'));

  // Delegate actions
  $p.addEventListener('click', e=>{
    const art = e.target.closest('.post'); if(!art) return;
    const id = art.dataset.id;
    if(e.target.matches('[data-like]')){ toggleLike(art,id); }
    else if(e.target.matches('[data-save]')){ toggleSave(art,id); }
    else if(e.target.matches('[data-share]')){ UI.toast('تم نسخ الرابط 🔗'); }
    else if(e.target.matches('[data-cmt]')){ openComments(id); }
    else if(e.target.matches('[data-follow]')){ e.target.textContent = e.target.textContent==='متابعة'?'يتابع':'متابعة'; }
  });
  $p.addEventListener('dblclick', e=>{
    const media = e.target.closest('[data-dbl]'); if(!media) return;
    const art = media.closest('.post');
    burst(media); if(!likes.has(art.dataset.id)) toggleLike(art, art.dataset.id, true);
  });

  function burst(media){
    const h = document.createElement('div'); h.className='heart-burst'; h.textContent='♥';
    media.appendChild(h); setTimeout(()=>h.remove(),700);
  }
  function toggleLike(art,id,force){
    const btn = art.querySelector('[data-like]'); const cnt = art.querySelector('[data-count]');
    let n = parseInt(cnt.textContent,10);
    if(likes.has(id) && !force){ likes.delete(id); btn.classList.remove('liked'); btn.textContent='♡'; n--; }
    else { likes.add(id); btn.classList.add('liked'); btn.textContent='♥'; n++; }
    cnt.textContent = n;
    PG.set(PG.K.likes, [...likes]);
  }
  function toggleSave(art,id){
    const btn = art.querySelector('[data-save]');
    if(saved.has(id)){ saved.delete(id); btn.textContent='☆'; UI.toast('أُزيل من المحفوظات'); }
    else { saved.add(id); btn.textContent='★'; UI.toast('حُفظ في محفوظاتك'); }
    PG.set(PG.K.saved, [...saved]);
  }
  function openComments(id){
    const p = posts.find(x=>x.id===id) || {comments:[]};
    const list = p.comments.map(c=>`<div style="text-align:right;padding:6px 0"><b>${c.user}</b> <span style="color:var(--ink-2)">${c.text}</span></div>`).join('') || '<p style="color:var(--muted)">لا توجد تعليقات</p>';
    const m = UI.modal(`
      <h3 style="margin-bottom:10px">التعليقات</h3>
      <div style="max-height:220px;overflow:auto;border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:8px 0;margin-bottom:10px">${list}</div>
      <form id="cf" style="display:flex;gap:8px">
        <input required placeholder="اكتب تعليقًا…" style="flex:1;padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:#fff;color:var(--ink)"/>
        <button class="btn-primary" type="submit">إرسال</button>
      </form>`);
    m.querySelector('#cf').addEventListener('submit',ev=>{
      ev.preventDefault(); const i=ev.target.querySelector('input');
      if(p.comments){ p.comments.push({user:me.username,text:i.value}); PG.set(PG.K.posts,posts); }
      UI.toast('تم إضافة تعليقك'); m.remove();
    });
  }

  // Top search — light navigation
  const s = document.getElementById('topSearch');
  s?.addEventListener('keydown',e=>{ if(e.key==='Enter'){ location.href='./explore.html'; }});
})();
