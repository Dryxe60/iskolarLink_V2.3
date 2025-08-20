
function mountReports(){
  requireAuth(['admin']); const u=currentUser(); mountTopBar(u); mountChat(u);
  const logs=db.statusLogs.slice().sort((a,b)=>b.ts-a.ts);
  const body=document.getElementById('reportBody');
  body.innerHTML=logs.map(l=>`<tr><td>${getUser(l.scholar)?.name||l.scholar}</td><td>${statusLabel(l.oldStatus)}</td><td>${statusLabel(l.newStatus)}</td><td>${l.reason||''}</td><td>${l.changedBy}</td><td>${new Date(l.ts).toLocaleString()}</td></tr>`).join('') || '<tr><td colspan=6 class=notice>No logs</td></tr>';
  document.getElementById('exportCSV').onclick=()=>{
    const rows=[['Scholar','Old','New','Reason','Changed By','When']].concat(logs.map(l=>[getUser(l.scholar)?.name||l.scholar,statusLabel(l.oldStatus),statusLabel(l.newStatus),l.reason||'',l.changedBy,new Date(l.ts).toISOString()]));
    const csv=rows.map(r=>r.map(x=>`"${(x??'').toString().replace('"','""')}"`).join(',')).join('\n');
    const blob=new Blob([csv],{type:'text/csv'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='status_logs.csv'; a.click();
  };
}
