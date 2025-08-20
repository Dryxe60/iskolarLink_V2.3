
function mountAdminDashboard(){
  requireAuth(['admin']); setupSidebarToggles(); const u=currentUser(); mountTopBar(u); mountChat(u);
  const scholars=db.users.filter(x=>x.role==='scholar');
  document.getElementById('totalSch').textContent=scholars.length;
  document.getElementById('countGood').textContent=scholars.filter(x=>x.status==='good').length;
  document.getElementById('countWarn').textContent=scholars.filter(x=>x.status==='warn').length;
  document.getElementById('countBad').textContent=scholars.filter(x=>x.status==='bad').length;
  document.getElementById('recentLogs').textContent=(db.statusLogs.slice(-5).reverse().map(l=>(getUser(l.scholar)?.name||l.scholar)+' → '+statusLabel(l.newStatus)+' @ '+new Date(l.ts).toLocaleString()).join(' | ')) || 'No changes yet.';
}

function mountScholarManagement(){
  requireAuth(['admin']); const u=currentUser(); mountTopBar(u); mountChat(u);
  const list=document.getElementById('scholarList'); const scholars=db.users.filter(x=>x.role==='scholar');
  list.innerHTML=scholars.map(s=>`
    <div class='card' style='display:flex;align-items:center;justify-content:space-between;gap:12px'>
      <div style='display:flex;gap:12px;align-items:center'>
        <div class='avatar ${s.status?('status-'+s.status):''}' style='width:54px;height:54px'><img src='${s.avatar}'/></div>
        <div><div style='font-weight:600'>${s.name}</div><div class='notice'>${s.email}</div></div>
      </div>
      <div style='display:flex;gap:8px'>
        <button class='btn good' onclick="adminSetStatus('${s.email}','good')">Good</button>
        <button class='btn warn' onclick="adminSetStatus('${s.email}','warn')">Warning</button>
        <button class='btn bad'  onclick="adminSetStatus('${s.email}','bad')">Failing</button>
        <a class='btn' href='/admin/scholar_portfolio.html?email=${encodeURIComponent(s.email)}'>Open Portfolio</a>
      </div>
    </div>`).join('');
}
function adminSetStatus(email,status){ const reason=prompt('Reason (optional):')||''; setStatus(email,status,currentUser().email,reason); mountScholarManagement(); }
