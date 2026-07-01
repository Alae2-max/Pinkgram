// Local "data layer" — everything in LocalStorage. No backend, no AI.
(function(){
  const K = {
    user:'pg_user', posts:'pg_posts', stories:'pg_stories',
    chats:'pg_chats', notifs:'pg_notifs', settings:'pg_settings',
    saved:'pg_saved', likes:'pg_likes', drafts:'pg_drafts'
  };
  const rand = (a)=>a[Math.floor(Math.random()*a.length)];
  const uid = ()=>Math.random().toString(36).slice(2,10);

  const NAMES=['sara','yasmine','amine','lina','omar','nour','hiba','ilyas','maya','zayd','rania','adam'];
  const CAPS=[
    'يوم جميل ✨','قهوة الصباح ☕','لحظات لا تُنسى','#وردي #جمال','رحلة قصيرة','ابتسم للحياة',
    'أجواء اليوم 🌸','حب من أول نظرة','#pinkgram','منشور جديد للمتابعين'
  ];
  const HASHTAGS=['#pink','#style','#travel','#food','#music','#art','#nature','#photo'];

  function seed(){
    if(!localStorage.getItem(K.posts)){
      const posts = Array.from({length:12}).map((_,i)=>({
        id:uid(),
        user:rand(NAMES),
        time:Date.now()-i*3600e3*3,
        caption:rand(CAPS)+' '+rand(HASHTAGS),
        likes:Math.floor(Math.random()*900)+10,
        comments:[
          {user:rand(NAMES),text:'رائع 😍'},
          {user:rand(NAMES),text:'أحببته!'},
        ],
        media:i%4 // 0..3 aspect variants for placeholder
      }));
      localStorage.setItem(K.posts, JSON.stringify(posts));
    }
    if(!localStorage.getItem(K.stories)){
      const stories = NAMES.slice(0,8).map(n=>({id:uid(),user:n,seen:false}));
      localStorage.setItem(K.stories, JSON.stringify(stories));
    }
    if(!localStorage.getItem(K.chats)){
      const chats = NAMES.slice(0,6).map(n=>({
        id:uid(), user:n,
        messages:[
          {from:n,text:'أهلاً 👋',t:Date.now()-3600e3},
          {from:'me',text:'أهلاً بك!',t:Date.now()-3500e3},
        ]
      }));
      localStorage.setItem(K.chats, JSON.stringify(chats));
    }
    if(!localStorage.getItem(K.notifs)){
      const kinds=['like','comment','follow','mention'];
      const notifs=Array.from({length:14}).map((_,i)=>({
        id:uid(), user:rand(NAMES), kind:rand(kinds),
        t:Date.now()-i*3600e3*5
      }));
      localStorage.setItem(K.notifs, JSON.stringify(notifs));
    }
    if(!localStorage.getItem(K.settings)){
      localStorage.setItem(K.settings, JSON.stringify({dark:false,reduce:false,priv:false,status:true}));
    }
  }

  window.PG = {
    K, seed, uid,
    get(k, def){ try{return JSON.parse(localStorage.getItem(k))??def}catch{return def} },
    set(k,v){ localStorage.setItem(k, JSON.stringify(v)) },
    requireAuth(){
      const u = this.get(K.user);
      if(!u){ location.replace('./index.html'); }
      return u;
    },
    logout(){ localStorage.removeItem(K.user); location.replace('./index.html'); }
  };

  // Apply theme early
  const s = window.PG.get(K.settings, {});
  if(s && s.dark){ document.documentElement.setAttribute('data-theme','dark'); }
  seed();
})();
