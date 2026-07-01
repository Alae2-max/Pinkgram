(function(){
  const me = PG.requireAuth();
  const chats = PG.get(PG.K.chats,[]);
  const $list = document.getElementById('chatList');
  const $head = document.getElementById('chatHead');
  const $body = document.getElementById('chatBody');
  const $form = document.getElementById('chatForm');
  const $text = document.getElementById('chatText');
  let active = chats[0]?.id;

  function renderList(){
    $list.innerHTML = chats.map(c=>{
      const last = c.messages[c.messages.length-1];
      return `<div class="row ${c.id===active?'active':''}" data-id="${c.id}">
        <div class="avatar" style="background:${UI.avatarBg(c.user)}"></div>
        <div style="flex:1;min-width:0"><b>${c.user}</b><small>${(last?.text||'').slice(0,32)}</small></div>
      </div>`;
    }).join('');
  }
  function renderChat(){
    const c = chats.find(x=>x.id===active); if(!c){$head.textContent='اختر محادثة';$body.innerHTML='';return;}
    $head.innerHTML = `<div style="display:flex;align-items:center;gap:10px"><div class="avatar" style="background:${UI.avatarBg(c.user)}"></div>@${c.user}</div>`;
    $body.innerHTML = c.messages.map(m=>`<div class="msg ${m.from==='me'?'me':'them'}">${escape(m.text)}</div>`).join('');
    $body.scrollTop = $body.scrollHeight;
  }
  function escape(s){return s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c])}

  $list.addEventListener('click',e=>{
    const r = e.target.closest('.row'); if(!r) return;
    active = r.dataset.id; renderList(); renderChat();
  });
  $form.addEventListener('submit',e=>{
    e.preventDefault();
    const t = $text.value.trim(); if(!t) return;
    const c = chats.find(x=>x.id===active); if(!c) return;
    c.messages.push({from:'me',text:t,t:Date.now()});
    $text.value=''; PG.set(PG.K.chats,chats); renderChat();

    // typing + auto reply
    const typ = document.createElement('div'); typ.className='typing'; typ.textContent=c.user+' يكتب…';
    $body.appendChild(typ); $body.scrollTop=$body.scrollHeight;
    setTimeout(()=>{
      typ.remove();
      const REP=['🌸','تمام!','حسنًا 👌','رائع','سأعود إليك قريبًا','😂'];
      c.messages.push({from:c.user,text:REP[Math.floor(Math.random()*REP.length)],t:Date.now()});
      PG.set(PG.K.chats,chats); renderChat();
    }, 900+Math.random()*900);
  });

  renderList(); renderChat();
})();
