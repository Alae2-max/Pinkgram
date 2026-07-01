(function(){
  PG.requireAuth();
  const s = PG.get(PG.K.settings, {dark:false,reduce:false,priv:false,status:true});
  const d = document.getElementById('darkToggle'); d.checked = !!s.dark;
  const r = document.getElementById('reduceMotion'); r.checked = !!s.reduce;
  const p = document.getElementById('privateAcc'); p.checked = !!s.priv;
  const st = document.getElementById('showStatus'); st.checked = !!s.status;

  function save(){
    const v={dark:d.checked,reduce:r.checked,priv:p.checked,status:st.checked};
    PG.set(PG.K.settings, v);
    document.documentElement.setAttribute('data-theme', v.dark?'dark':'');
    UI.toast('تم الحفظ');
  }
  [d,r,p,st].forEach(el=>el.addEventListener('change',save));

  document.getElementById('clearBtn').addEventListener('click',()=>{
    if(confirm('سيتم مسح كل بيانات المتصفح لهذا الموقع.')){
      Object.values(PG.K).forEach(k=>localStorage.removeItem(k));
      location.replace('./index.html');
    }
  });
  document.getElementById('logoutBtn').addEventListener('click',()=>PG.logout());
})();
