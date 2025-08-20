
function mountNotifications(u){
  const bell=document.getElementById('notifBell');
  const panel=document.getElementById('notifPanel');
  const dot=document.getElementById('notifDot');
  function render(){
    const list=getNotifs(u.email);
    dot.style.display=list.length?'block':'none';
    panel.innerHTML=list.map(n=>`<div class='notif-item'><div class='notif-title'>${n.title}</div><div class='notice'>${n.body}</div><div class='notif-meta'>${new Date(n.ts).toLocaleString()}</div></div>`).join('') || "<div class='notice' style='padding:12px'>No notifications</div>";
  }
  render();
  bell.addEventListener('click',()=>{ render(); panel.style.display = (panel.style.display==='block')?'none':'block'; });
  document.addEventListener('click',(e)=>{ if(!panel.contains(e.target) && !bell.contains(e.target)) panel.style.display='none'; });
}
