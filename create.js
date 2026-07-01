(function(){
  const me = PG.requireAuth();
  const drop = document.getElementById('drop');
  const file = document.getElementById('file');
  const inner = document.getElementById('dropInner');
  const caption = document.getElementById('caption');
  let dataUrl = null;

  drop.addEventListener('click',()=>file.click());
  drop.addEventListener('dragover',e=>{e.preventDefault();drop.style.borderColor='var(--pink-500)'});
  drop.addEventListener('dragleave',()=>drop.style.borderColor='');
  drop.addEventListener('drop',e=>{e.preventDefault();drop.style.borderColor='';if(e.dataTransfer.files[0])read(e.dataTransfer.files[0])});
  file.addEventListener('change',()=>{if(file.files[0])read(file.files[0])});
  function read(f){
    if(!f.type.startsWith('image/')){UI.toast('صورة فقط');return;}
    const r=new FileReader(); r.onload=()=>{dataUrl=r.result; inner.innerHTML=`<img src="${dataUrl}" alt=""/>`;}; r.readAsDataURL(f);
  }

  document.getElementById('draftBtn').addEventListener('click',()=>{
    const drafts = PG.get(PG.K.drafts,[]);
    drafts.push({id:PG.uid(), caption:caption.value, dataUrl, t:Date.now()});
    PG.set(PG.K.drafts, drafts); UI.toast('حُفظت كمسودة');
  });
  document.getElementById('publishBtn').addEventListener('click',()=>{
    if(!dataUrl && !caption.value.trim()){UI.toast('أضف صورة أو نصًا');return;}
    const posts = PG.get(PG.K.posts,[]);
    posts.unshift({
      id:PG.uid(), user:me.username, time:Date.now(),
      caption:caption.value||'منشور جديد', likes:0, comments:[], media:0, dataUrl
    });
    PG.set(PG.K.posts, posts);
    UI.toast('تم النشر ✨'); setTimeout(()=>location.href='./feed.html', 500);
  });
})();
