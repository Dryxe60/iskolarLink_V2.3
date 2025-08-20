
function qs(name){ return new URLSearchParams(location.search).get(name); }
function mountScholarPortfolio(){
  requireAuth(['admin']); const me=currentUser(); mountTopBar(me); mountChat(me);
  const email=qs('email'); const s=getUser(email); if(!s || s.role!=='scholar'){ document.querySelector('.container').innerHTML='<div class=card>Scholar not found.</div>'; return; }
  document.getElementById('pfp').src=s.avatar; const wrap=document.getElementById('pfpWrap'); wrap.classList.remove('status-good','status-warn','status-bad'); if(s.status) wrap.classList.add('status-'+s.status);
  document.getElementById('schName').textContent=s.name; document.getElementById('schEmail').textContent=s.email; document.getElementById('statusText').textContent=statusLabel(s.status);

  document.getElementById('btnGood').onclick=()=>chg('good');
  document.getElementById('btnWarn').onclick=()=>chg('warn');
  document.getElementById('btnBad').onclick =()=>chg('bad');
  function chg(v){ const reason=prompt('Reason (optional):')||''; setStatus(s.email,v,me.email,reason); mountScholarPortfolio(); }

  const g=db.grades[email]||{encoded:[],uploaded:[]}; const tbody=document.getElementById('gradeBody');
  tbody.innerHTML=g.encoded.map(r=>`<tr><td>${r.subject}</td><td>${r.units}</td><td>${r.grade}</td></tr>`).join('') || '<tr><td colspan=3 class=notice>No grades yet</td></tr>';
  document.getElementById('addRow').onclick=()=>{ const subject=prompt('Subject'); if(!subject) return; const units=prompt('Units'); const grade=prompt('Grade'); if(!db.grades[email]) db.grades[email]={encoded:[],uploaded:[]}; db.grades[email].encoded.push({subject,units,grade}); saveDB(); mountScholarPortfolio(); };

  const list=document.getElementById('docList'); list.innerHTML=(db.documents[email]||[]).map(d=>`<li><a download='${d.name}' href='${d.dataUrl}'>${d.name}</a> <span class='notif-meta'>${new Date(d.ts).toLocaleString()}</span></li>`).join('') || '<li class=notice>No documents</li>';
  const file=document.getElementById('docFile'); file.onchange=(e)=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>{ if(!db.documents[email]) db.documents[email]=[]; db.documents[email].push({name:f.name,type:f.type,dataUrl:r.result,ts:Date.now()}); saveDB(); mountScholarPortfolio(); }; r.readAsDataURL(f); };

  const exbody=document.getElementById('expenseBody'); exbody.innerHTML=(db.expenses[email]||[]).map(x=>`<tr><td>${x.label}</td><td>${Number(x.amount).toFixed(2)}</td><td>${new Date(x.ts).toLocaleDateString()}</td></tr>`).join('') || '<tr><td colspan=3 class=notice>No expenses</td></tr>';
  document.getElementById('addExpense').onclick=()=>{ const label=prompt('Label'); const amount=prompt('Amount'); if(!db.expenses[email]) db.expenses[email]=[]; db.expenses[email].push({label,amount:parseFloat(amount||0),ts:Date.now()}); saveDB(); mountScholarPortfolio(); };
}
