(function(){
'use strict';
// Local device profiles. This is not server-side authentication or a paywall.
const KEY='cgl-arena-users-v1',SESSION='cgl-arena-session';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}};
let users=read(),name=sessionStorage.getItem(SESSION);
const guestKey='rrb-demo-tab';
if(!name&&sessionStorage.getItem(guestKey)==='on'&&['#/ntpc','#/test/rrb-1-','#/exam/rrb-1-','#/result/rrb-1-'].some(x=>location.hash.startsWith(x)))name='Guest';
if(name!=='Guest'&&(!name||!Object.hasOwn(users,name))){name=null;sessionStorage.removeItem(SESSION)}
window.CGL_AUTH={isLoggedIn:()=>!!name,isGuest:()=>name==="Guest",getUsername:()=>name,logout:()=>{sessionStorage.removeItem(SESSION);sessionStorage.removeItem(guestKey);if(name==='Guest'){sessionStorage.removeItem('cgl-arena-v2:Guest');sessionStorage.removeItem('cgl-arena-v2:Guest:completed-backup');history.replaceState(null,'','#/ntpc')}location.reload()}};
if(name){document.body.classList.add('cgl-signed-in');return;}
const el=document.createElement('section');el.id='auth-gate';el.setAttribute('aria-label','Sign in to CGL Arena');
el.innerHTML=`<div class="rr-gate"><div class="rr-welcome"><div class="rr-brand"><span>✦</span> CGL ARENA</div><div class="rr-over">NEW &nbsp; / &nbsp; RRB NTPC GRADUATE</div><h2>Pick a topic.<br>Beat the clock.</h2><p>Maths, Reasoning and General Awareness.<br>Timed drills and 71 past papers.</p><button id="rr-demo" class="rr-btn light" type="button">Try NTPC as a guest →</button><small>Guest attempts stay in this tab until you exit.</small></div><div class="auth-card"><div class="auth-kicker">YOUR PROFILE</div><h1>Welcome to the arena</h1><p class="auth-intro">Save your NTPC and SSC practice history in this browser.</p><div class="auth-tabs"><button id="auth-login" class="selected" type="button">Sign in</button><button id="auth-create" type="button">Create profile</button></div><form id="auth-form"><label for="auth-user">Username</label><input id="auth-user" required minlength="3" maxlength="24" autocomplete="username" placeholder="e.g. aspirant2026"><label for="auth-pass">Password (7+ letters or numbers)</label><div class="auth-pass-row"><input id="auth-pass" required minlength="7" type="password" autocomplete="current-password" placeholder="Enter password"><button id="auth-show" type="button">Show</button></div><p id="auth-error" role="alert"></p><button id="auth-submit" class="auth-primary" type="submit">Sign in →</button></form><p class="auth-privacy">Profiles and progress stay on this device. Clearing browser data removes them. Use a unique password, as there’s no recovery option.</p></div></div>`;
document.body.appendChild(el);
const $=id=>document.getElementById(id);let mode=Object.keys(users).length?'login':'create';
$('rr-demo').onclick=()=>{
 name='Guest';sessionStorage.setItem(guestKey,'on');
 if(!location.hash.startsWith('#/ntpc')&&!location.hash.startsWith('#/test/rrb-1-'))history.replaceState(null,'','#/ntpc');
 document.body.classList.add('cgl-signed-in');el.remove();window.dispatchEvent(new Event('cgl:login'));
};
function switchMode(m){mode=m;$('auth-login').classList.toggle('selected',m==='login');$('auth-create').classList.toggle('selected',m==='create');$('auth-submit').textContent=m==='login'?'Sign in →':'Create profile →';$('auth-pass').autocomplete=m==='login'?'current-password':'new-password';$('auth-error').textContent=''}
$('auth-login').onclick=()=>switchMode('login');$('auth-create').onclick=()=>switchMode('create');$('auth-show').onclick=()=>{const e=$('auth-pass');e.type=e.type==='password'?'text':'password';$('auth-show').textContent=e.type==='password'?'Show':'Hide'};
const hex=buffer=>Array.from(new Uint8Array(buffer),b=>b.toString(16).padStart(2,'0')).join('');
const fromHex=s=>new Uint8Array(s.match(/.{2}/g).map(x=>parseInt(x,16)));
async function digest(password,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:fromHex(salt),iterations:180000,hash:'SHA-256'},key,256))}
$('auth-form').onsubmit=async ev=>{ev.preventDefault();const button=$('auth-submit');button.disabled=true;$('auth-error').textContent='';try{
 if(!crypto?.subtle)throw Error('Please open this site over HTTPS to create a profile.');
 const user=$('auth-user').value.trim().toLowerCase().replace(/\s+/g,'_'),password=$('auth-pass').value;
 if(!/^[a-z0-9 _-]{3,40}$/.test(user))throw Error('Username: use letters, numbers, spaces, underscores or hyphens.');
 if(mode==='create'&&!/^[a-zA-Z0-9]{7,}$/.test(password))throw Error('Password must contain at least 7 characters using only letters and numbers.');users=read();
 if(mode==='create'){
  if(Object.hasOwn(users,user))throw Error('Username exists on this device. Sign in instead.');
  const salt=hex(crypto.getRandomValues(new Uint8Array(16))),hash=await digest(password,salt);
  users[user]={salt,hash};localStorage.setItem(KEY,JSON.stringify(users));
 }else{const record=Object.hasOwn(users,user)?users[user]:null;if(!record)throw Error('No profile found for this username on this device. Select Create profile first.');if(await digest(password,record.salt)!==record.hash)throw Error('Incorrect password for this profile.');}
 name=user;sessionStorage.removeItem(guestKey);sessionStorage.setItem(SESSION,user);document.body.classList.add('cgl-signed-in');el.remove();window.dispatchEvent(new Event('cgl:login'));
 }catch(e){$('auth-error').textContent=e.message||'Unable to sign in';}finally{button.disabled=false;}
};
if(mode==='create')switchMode('create');
})();