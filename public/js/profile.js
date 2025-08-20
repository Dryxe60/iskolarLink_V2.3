
function mountProfilePage(){
  requireAuth();
  const u=currentUser();
  const nameEl=document.getElementById('profName');
  const emailEl=document.getElementById('profEmail');
  const avatar=document.getElementById('profAvatar');
  const file=document.getElementById('profFile');
  nameEl.value=u.name||''; emailEl.value=u.email; avatar.src=u.avatar;
  file.addEventListener('change', (e)=>{
    const f=e.target.files[0]; if(!f) return;
    const reader=new FileReader();
    reader.onload=()=>{ u.avatar=reader.result; saveDB(); avatar.src=u.avatar; alert('Photo updated.'); };
    reader.readAsDataURL(f);
  });
  document.getElementById('saveProfile').addEventListener('click',()=>{ u.name=nameEl.value.trim()||u.email; saveDB(); alert('Profile saved.'); });
}
