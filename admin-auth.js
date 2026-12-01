// Password recovery stays in this existing admin page. No privileged API key.
window.addEventListener('hashchange',()=>{
  const params=new URLSearchParams(location.hash.slice(1));
  if(params.get('type')==='recovery' || params.has('error')) location.reload();
});
(async function () {
  const hash=new URLSearchParams(location.hash.slice(1));
  const query=new URLSearchParams(location.search);
  const isRecovery=hash.get('type')==='recovery' || query.get('type')==='recovery';
  window.keepingRecoveryActive=isRecovery || hash.has('error');
  let recoveryToken='';
  const status=document.getElementById('reset-request-status');
  const form=document.getElementById('password-recovery-form');
  const resetButton=document.getElementById('request-password-reset');
  const email=document.getElementById('admin-email');
  const headers={apikey:SUPABASE_ANON_KEY,'Content-Type':'application/json'};
  const loginControls=[email,document.getElementById('admin-password'),document.querySelector('.btn-login'),resetButton];
  resetButton.onclick=async()=>{
    if(!email.value.trim() || !email.checkValidity()){status.textContent='Enter your store admin email first.';email.focus();return;}
    resetButton.disabled=true;
    try {
      const r=await fetch(SUPABASE_URL+'/auth/v1/recover?redirect_to='+encodeURIComponent(location.origin+'/admin.html'),{method:'POST',headers,body:JSON.stringify({email:email.value.trim()})});
      if(!r.ok)throw new Error('Unable to request a reset right now. Please wait before trying again.');
      status.textContent='If this email has a store account, a password-reset email is on its way. Open the newest link.';
    }catch(e){status.textContent=e instanceof TypeError?'Cannot reach the sign-in service. Check your connection.':e.message;}
    finally{resetButton.disabled=false;}
  };
  if(window.keepingRecoveryActive){
    // Remove bearer credentials from the address bar before other scripts run.
    history.replaceState(null,'',location.pathname);
    sessionStorage.removeItem('kkadmin-session');adminSession=null;
    document.getElementById('admin-screen').classList.remove('visible');
    document.getElementById('login-screen').style.display='flex';
    if(hash.has('error')){status.textContent='This reset link is invalid or expired. Request a fresh one.';return;}
    status.textContent='Checking your password-reset link…';
    loginControls.forEach(el=>el.disabled=true);
    try {
      if(hash.get('access_token'))recoveryToken=hash.get('access_token');
      else if(query.get('token_hash')) {
        const verify=await fetch(SUPABASE_URL+'/auth/v1/verify',{method:'POST',headers,body:JSON.stringify({type:'recovery',token_hash:query.get('token_hash')})});
        const session=await verify.json();if(!verify.ok)throw new Error();recoveryToken=session.access_token;
      }
      if(!recoveryToken)throw new Error();
      const r=await fetch(SUPABASE_URL+'/auth/v1/user',{headers:{...headers,Authorization:'Bearer '+recoveryToken}});
      const user=await r.json();
      if(!r.ok || user.app_metadata?.store_admin!==true)throw new Error();
      email.value=user.email || '';status.textContent='Reset link verified. Choose a new password below.';
      form.hidden=false;document.getElementById('recovery-password').focus();
    }catch{
      recoveryToken='';status.textContent='This reset link could not be verified for a store admin. Request a fresh link or contact your administrator.';
      loginControls.forEach(el=>el.disabled=false);
    }
  }
  form.onsubmit=async e=>{
    e.preventDefault();const message=document.getElementById('recovery-status');
    const password=document.getElementById('recovery-password'),confirmation=document.getElementById('recovery-confirm');
    if(password.value.length<12){message.textContent='Use at least 12 characters.';return;}
    if(password.value!==confirmation.value){message.textContent='The passwords do not match.';return;}
    if(!recoveryToken){message.textContent='Request a fresh password-reset link.';return;}
    const save=document.getElementById('save-recovery-password');save.disabled=true;
    try{
      const r=await fetch(SUPABASE_URL+'/auth/v1/user',{method:'PUT',headers:{...headers,Authorization:'Bearer '+recoveryToken},body:JSON.stringify({password:password.value})});
      if(!r.ok)throw new Error();
      await fetch(SUPABASE_URL+'/auth/v1/logout',{method:'POST',headers:{...headers,Authorization:'Bearer '+recoveryToken}}).catch(()=>{});
      recoveryToken='';password.value='';confirmation.value='';form.hidden=true;
      window.keepingRecoveryActive=false;loginControls.forEach(el=>el.disabled=false);
      status.textContent='Password updated. Sign in above with your new store password.';
      document.getElementById('admin-password').focus();
    }catch{message.textContent='Unable to update the password. The link may have expired; request a fresh link.';}
    finally{save.disabled=false;}
  };
})();
