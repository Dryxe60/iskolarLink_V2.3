
function mountTopBar(u){
  const tb=document.querySelector('.topbar'); if(!tb) return;
  tb.innerHTML=`
    <div class='left logo'>IskolarLink</div>
    <div class='right'>
      <div class='bell' id='notifBell' title='Notifications'>
        <i class="fa-regular fa-bell fa-lg"></i>
        <span class="dot" id="notifDot"></span>
      </div>
      <div class='profile' id='profileBtn'>
        <div class='avatar ${statusClass(u)}'><img src='${u.avatar}'/></div>
        <div>
          <div style="font-weight:600;font-size:14px">${u.name||u.email}</div>
          <div class="notice">${u.role}</div>
        </div>
      </div>
    </div>
    <div class="notif-panel" id="notifPanel"></div>
  `;
  document.getElementById('profileBtn').addEventListener('click',()=>location.href='/common/profile.html');
  mountNotifications(u);
}
function statusClass(u){ if(u.role!=='scholar') return ''; return u.status==='good'?'status-good':u.status==='warn'?'status-warn':u.status==='bad'?'status-bad':''; }
function setupSidebarToggles(){
  document.querySelectorAll('[data-toggle]').forEach(el=>{
    el.addEventListener('mouseenter', ()=>{
      const id=el.dataset.toggle; const t=document.getElementById(id);
      document.querySelectorAll('.submenu').forEach(s=>{ if(s!==t) s.classList.remove('open'); });
      t.classList.add('open');
    });
    el.addEventListener('mouseleave', ()=>{
      const id=el.dataset.toggle; const t=document.getElementById(id); setTimeout(()=>t.classList.remove('open'), 200);
    });
    const t=document.getElementById(el.dataset.toggle);
    t.addEventListener('mouseleave', ()=> t.classList.remove('open'));
  });
}
