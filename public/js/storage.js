
const DB_KEY='iskolar_app_v23';
const db = JSON.parse(localStorage.getItem(DB_KEY)||'{}');

function saveDB(){ localStorage.setItem(DB_KEY, JSON.stringify(db)); }
if(!db.users){
  db.users = [
    { email:'Admin@iskolarlink.edu.ph', password:'Admin123', role:'admin', name:'Admin User', avatar:'/assets/admin.png' },
    { email:'AlumniG@iskolarlink.edu.ph', password:'AlumniG123', role:'scholar', name:'Scholar Good', avatar:'/assets/sg.png', status:'good', renewal:72 },
    { email:'AlumniW@iskolarlink.edu.ph', password:'AlumniW123', role:'scholar', name:'Scholar Warning', avatar:'/assets/sw.png', status:'warn', renewal:54 },
    { email:'AlumniF@iskolarlink.edu.ph', password:'AlumniF123', role:'scholar', name:'Scholar Failing', avatar:'/assets/sf.png', status:'bad',  renewal:21 },
    { email:'Alumni@iskolarlink.edu.ph',  password:'Alumni123',  role:'alumni', name:'Alumni User', avatar:'/assets/al.png' }
  ];
  db.notifications = [];
  db.chats = {};
  db.documents = {};
  db.expenses = {};
  db.grades = {};
  db.statusLogs = [];
  saveDB();
}

function getUser(email){ return db.users.find(u=>u.email.toLowerCase()===email.toLowerCase()); }
function currentUser(){ const e=localStorage.getItem('session_email'); return e?getUser(e):null; }
function setSession(email){ localStorage.setItem('session_email', email); }
function clearSession(){ localStorage.removeItem('session_email'); }

function pushNotif(to,title,body){ db.notifications.push({to,title,body,ts:Date.now()}); saveDB(); }
function getNotifs(email){ return (db.notifications||[]).filter(n=>n.to.toLowerCase()===email.toLowerCase()).sort((a,b)=>b.ts-a.ts); }

function threadKey(a,b){ return [a.toLowerCase(), b.toLowerCase()].sort().join('|'); }
function sendMessage(from,to,message){ const k=threadKey(from,to); if(!db.chats[k]) db.chats[k]=[]; db.chats[k].push({from,to,message,ts:Date.now()}); saveDB(); }
function getMessages(a,b){ const k=threadKey(a,b); return (db.chats[k]||[]).sort((x,y)=>x.ts-y.ts); }

function setStatus(email, status, adminEmail, reason){
  const u=getUser(email); if(!u) return;
  const old=u.status||null; u.status=status; saveDB();
  db.statusLogs.push({scholar:email, oldStatus:old, newStatus:status, reason:reason||'', changedBy:adminEmail, ts:Date.now()});
  saveDB();
  pushNotif(email,'Status Updated',`Your status has been updated to ${statusLabel(status)}.`);
}
function statusLabel(s){ return s==='good'?'Good':s==='warn'?'Warning':s==='bad'?'Failing':'Unknown'; }
