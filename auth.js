// Auth (Google button is simulated — no backend/API).
(function(){
  const form = document.getElementById('localForm');
  const gbtn = document.getElementById('googleBtn');

  function signIn(user){
    PG.set(PG.K.user, user);
    UI.toast('مرحبًا '+user.username+' 👋');
    setTimeout(()=>location.href='./feed.html', 500);
  }

  gbtn.addEventListener('click', ()=>{
    // Simulated Google login (no external API)
    const modal = UI.modal(`
      <h3 style="margin-bottom:8px">اختيار حساب Google</h3>
      <p style="color:var(--muted);font-size:13px;margin-bottom:14px">محاكاة محلية — بدون اتصال حقيقي</p>
      <div style="display:grid;gap:8px;text-align:right">
        <button class="btn-ghost g-pick" data-n="Sara Bennani" data-e="sara.b@gmail.com">Sara Bennani — sara.b@gmail.com</button>
        <button class="btn-ghost g-pick" data-n="Amine Ait" data-e="amine.ait@gmail.com">Amine Ait — amine.ait@gmail.com</button>
        <button class="btn-ghost g-pick" data-n="Lina R." data-e="lina.r@gmail.com">Lina R. — lina.r@gmail.com</button>
      </div>
    `);
    modal.querySelectorAll('.g-pick').forEach(b=>{
      b.addEventListener('click',()=>{
        const name=b.dataset.n, email=b.dataset.e;
        signIn({username:name.split(' ')[0].toLowerCase(), name, email, bio:'مستخدم Pinkgram الجديد ✨', provider:'google'});
      });
    });
  });

  form.addEventListener('submit',e=>{
    e.preventDefault();
    const fd = new FormData(form);
    const username=(fd.get('username')||'').toString().trim();
    const email=(fd.get('email')||'').toString().trim();
    if(username.length<2 || !/^\S+@\S+\.\S+$/.test(email)){ UI.toast('تحقق من البيانات'); return; }
    signIn({username, name:username, email, bio:'مستخدم Pinkgram ✨', provider:'local'});
  });

  // If already logged in → feed
  if(PG.get(PG.K.user)) location.replace('./feed.html');
})();
