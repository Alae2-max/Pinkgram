(function(){
  const me = PG.requireAuth();
  const posts = PG.get(PG.K.posts,[]);
  const saved = new Set(PG.get(PG.K.saved,[]));
  document.getElementById('pAvatar').style.background = UI.avatarBg(me.name);
  document.getElementById('pName').textContent = '@'+me.username;
  document.getElementById('pBio').textContent = me.bio || '';
  document.getElementById('sPosts').textContent = posts.filter(p=>p.user===me.username).length + Math.floor(Math.random()*12);
  document.getElementById('sFollowers').textContent = (Math.floor(Math.random()*900)+120);
  document.getElementById('sFollowing').textContent = (Math.floor(Math.random()*300)+40);

  const $hl = document.getElementById('highlights');
  $hl.innerHTML = ['السفر','الطعام','ذكريات','الأصدقاء','الأعمال'].map((h,i)=>`
    <div class="h"><div class="ring" style="background:${UI.gradientBg(i+2)}"></div><span>${h}</span></div>`).join('');

  const grid = document.getElementById('pGrid');
  function paint(kind){
    let items = [];
    if(kind==='saved') items = [...saved].map((_,i)=>i);
    else items = Array.from({length:12}).map((_,i)=>i);
    grid.innerHTML = items.map(i=>`<div class="c" style="background:${UI.gradientBg(i+3)}"></div>`).join('') || '<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:30px">لا شيء هنا بعد</p>';
  }
  paint('posts');
  document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
    document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
    t.classList.add('active'); paint(t.dataset.tab);
  }));

  document.getElementById('editBtn').addEventListener('click',()=>{
    const m = UI.modal(`
      <h3 style="margin-bottom:12px">تعديل الملف</h3>
      <form id="ef" style="display:grid;gap:10px;text-align:right">
        <label>الاسم<input name="name" value="${me.name||''}" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--border);background:#fff;color:var(--ink)"/></label>
        <label>النبذة<textarea name="bio" rows="3" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--border);background:#fff;color:var(--ink)">${me.bio||''}</textarea></label>
        <button class="btn-primary" type="submit">حفظ</button>
      </form>`);
    m.querySelector('#ef').addEventListener('submit',e=>{
      e.preventDefault(); const fd=new FormData(e.target);
      me.name=fd.get('name'); me.bio=fd.get('bio');
      PG.set(PG.K.user, me); UI.toast('تم الحفظ'); m.remove();
      document.getElementById('pBio').textContent = me.bio;
    });
  });
})();
