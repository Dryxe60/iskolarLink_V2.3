
function login(email, password){
  const u = getUser(email||'');
  if(!u || u.password!==password){
    throw new Error('Password or User incorrect please try again');
  }
  setSession(u.email);
  if(u.role==='admin') location.href='/admin/dashboard.html';
  else if(u.role==='scholar') location.href='/scholar/dashboard.html';
  else location.href='/alumni/dashboard.html';
}
function logout(){ clearSession(); location.href='/index.html'; }
function requireAuth(roles){
  const u=currentUser();
  if(!u){ location.href='/index.html'; return; }
  if(roles && roles.length && !roles.includes(u.role)){ alert('Unauthorized'); location.href='/index.html'; }
  mountTopBar(u);
}
