
function mountChat(u){
  const root=document.getElementById('chat-root'); if(!root) return;
  const allowed = (u.role==='admin') ? db.users.filter(x=>x.role!=='admin') : db.users.filter(x=>x.role==='admin');
  root.innerHTML=`
    <div class="floating-chat">
      <div class="chat-window" id="chatWindow">
        <div class="chat-header">
          <select id="chatTarget" class="btn">${allowed.map(x=>`<option value="${x.email}">${x.name}</option>`).join('')}</select>
          <button class="btn" id="closeChat">—</button>
        </div>
        <div class="chat-body" id="chatBody"></div>
        <div class="chat-input">
          <input id="chatMsg" placeholder="Type a message..."/>
          <button class="btn primary" id="sendChat">Send</button>
        </div>
      </div>
      <button class="chat-button" id="openChat"><i class="fa-solid fa-message"></i></button>
    </div>`;
  const win=document.getElementById('chatWindow');
  const openBtn=document.getElementById('openChat');
  const closeBtn=document.getElementById('closeChat');
  const targetSel=document.getElementById('chatTarget');
  const body=document.getElementById('chatBody');
  const input=document.getElementById('chatMsg');
  const sendBtn=document.getElementById('sendChat');

  function render(){ const msgs=getMessages(u.email, targetSel.value); body.innerHTML=msgs.map(m=>`<div class="msg ${m.from===u.email?'self':''}">${m.message}<div class='notif-meta'>${new Date(m.ts).toLocaleTimeString()}</div></div>`).join(''); body.scrollTop=body.scrollHeight; }
  openBtn.onclick=()=>{ win.style.display='flex'; render(); }
  closeBtn.onclick=()=> win.style.display='none';
  targetSel.onchange=render;
  sendBtn.onclick=()=>{ const t=input.value.trim(); if(!t) return; sendMessage(u.email, targetSel.value, t); render(); input.value=''; };
}
