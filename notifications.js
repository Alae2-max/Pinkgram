(function(){
  PG.requireAuth();
  const notifs = PG.get(PG.K.notifs, []);
  const today = notifs.filter(n=>Date.now()-n.t < 86400e3);
  const week = notifs.filter(n=>Date.now()-n.t >= 86400e3);
  const ICON = {like:'♥ أعجب بمنشورك',comment:'💬 علّق على منشورك',follow:'＋ بدأ بمتابعتك',mention:'@ أشار إليك'};
  const render=(arr)=>arr.map(n=>`
    <li>
      <div class="avatar" style="background:${UI.avatarBg(n.user)}"></div>
      <p><b>${n.user}</b> ${ICON[n.kind]||''}</p>
      <small>${new Date(n.t).toLocaleDateString('ar')}</small>
      <div class="thumb"></div>
    </li>`).join('');
  document.getElementById('notifToday').innerHTML = render(today) || '<li><p style="color:var(--muted)">لا شيء اليوم</p></li>';
  document.getElementById('notifWeek').innerHTML  = render(week)  || '<li><p style="color:var(--muted)">لا شيء هذا الأسبوع</p></li>';
})();
