/* CityFix — тұрғынның мобильді қосымшасы */
(function(){
'use strict';
const {t,tp,pubName,nameOk,capName,Attempts,mmss,esc,ic,I,CATP,CATDEPT,STC,STP,ORDER,fmt,sd,catName,title,deptName,addr,chip,histText,legend,Store,hist,dupsOf,newId,LS,toast}=CF;
let me=CF.me; // the account id; after sign-in it is the same on every device for this phone number
const useUid=uid=>{if(uid&&uid!==me){me=uid;LS.set('me',uid)}};
const appEl=document.getElementById('app');
const A={tab:'map',screen:'home',draft:null,detail:null,justSent:null,justKind:'new',rate:0,keep:false,busy:false,myPos:null,ret4:false,sr:null,search:{home:{},pick:{}}};

const mine=()=>Store.active().filter(r=>r.author===me);
const alerts=()=>{const out=[];Store.list.filter(r=>r.author===me||(r.supporters||[]).includes(me)).forEach(r=>(r.history||[]).forEach(h=>{if(h.by==='staff')out.push({r,h})}));return out.sort((a,b)=>b.h.t-a.h.t)};
const unread=()=>{const seen=LS.get('seen',0);return alerts().filter(a=>a.h.t>seen).length};

/* ---------- кіру: splash, onboarding, телефон + SMS ---------- */
const AUTH=['splash','onb','login','code','name','pphone','pcode'];
const digits=s=>String(s||'').replace(/\D/g,'').slice(0,10);
const fmtPhone=d=>{d=digits(d);return [d.slice(0,3),d.slice(3,6),d.slice(6,8),d.slice(8,10)].filter(Boolean).join(' ')};
const maskPhone=d=>{d=digits(d);return d.length===10?`+7 ${d.slice(0,3)} *** ${d.slice(6,8)} ${d.slice(8)}`:'+7 '+fmtPhone(d)};
const LOGO='<svg width="76" height="96" viewBox="0 0 70 90" aria-hidden="true"><path d="M35 2C17 2 3 16 3 34c0 24 32 54 32 54s32-30 32-54C67 16 53 2 35 2z" fill="#D4450C"/><circle cx="35" cy="33" r="13" fill="#1D4ED8"/><path d="M29 33l4 4 8-9" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function authHTML(){const sc=A.screen;
 if(sc==='splash')return `<div class="splashtop">${LOGO}<div class="word">City<i>Fix</i></div><p>${esc(t('tag'))}</p></div>
  <div class="splashsheet col"><b class="sm muted">${esc(t('chooseLang'))}</b>${['kk','ru','en'].map(l=>`<button class="btn" data-a="lang" data-l="${l}" aria-pressed="${CF.lang===l}" style="justify-content:space-between${CF.lang===l?';border:2px solid var(--accent);background:var(--info)':''}">${{kk:'Қазақша',ru:'Русский',en:'English'}[l]}${CF.lang===l?ic(I.check,20):''}</button>`).join('')}
  <button class="btn pri" data-a="toOnb">${esc(t('cont'))}</button></div>`;
 if(sc==='onb'){const i=A.onb||0;const art=[[I.cam,'#D4450C'],[I.clock,'#F59E0B'],[I.people,'#15803D']][i];
  return `<div class="col" style="min-height:100%"><div class="row" style="justify-content:flex-end"><button class="link" data-a="toLogin">${esc(t('skip'))}</button></div>
  <div class="onbart"><span style="background:${art[1]}">${ic(art[0],64,'#fff',1.8)}</span></div>
  <h1 class="h1">${esc(t('onb'+(i+1)+'T'))}</h1><p class="muted" style="margin:0;font-size:17px">${esc(t('onb'+(i+1)+'X'))}</p><div class="grow"></div>
  <div class="row" style="justify-content:space-between"><div class="dots" aria-label="${i+1} / 3">${[0,1,2].map(k=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
  <button class="btn pri" style="width:auto;padding:0 26px" data-a="${i<2?'onbNext':'toLogin'}">${esc(i<2?t('next'):t('startBtn'))}${ic(I.chev,20,'#fff',2.4)}</button></div></div>`}
 if(sc==='login'||sc==='pphone')return phoneHTML(sc==='pphone');
 if(sc==='code'||sc==='pcode')return codeHTML();
 if(sc==='name')return nameHTML();
 return ''}


/* ---------- phone + SMS code (sign-in and phone change), name, lockout ---------- */
const SMS_MAX=5,SMS_LOCK=45*60*1000; // 5 wrong codes -> number blocked for 45 minutes
const AUTH_LOCK=['login','code','pphone','pcode'];
const profile=()=>LS.get('profile',null)||{};
// The profile is also kept per phone number, so signing in again on this device skips the name screen
function saveProfile(p){p={...p,uid:me};LS.set('profile',p);const all=LS.get('profiles',{})||{};all[p.phone]=p;LS.set('profiles',all);Store.putUser(CF.phoneKey(p.phone),p)}
const nameLockUntil=p=>p&&p.nameChangedAt?p.nameChangedAt+30*864e5:0;
const fullName=()=>[profile().firstName,profile().lastName].filter(Boolean).join(' ')||t('me');
function setErr(id,msg){const el=document.getElementById(id);if(!el)return;el.textContent=msg||'';el.hidden=!msg}

/* Phone screen. change=true when changing the number from the profile. */
function phoneHTML(change){
 const d=digits(A.phone);
 return `<div class="col" style="min-height:100%">
  ${change?`<div class="fhead"><button class="ibtn" data-a="toEdit" aria-label="${esc(t('back'))}">${ic(I.back,20)}</button></div>`:'<div style="height:8px"></div>'}
  <h1 class="h1">${esc(t(change?'newPhoneT':'phoneT'))}</h1><p class="muted" style="margin:0">${esc(t(change?'newPhoneX':'phoneX'))}</p>
  <label for="phone" class="sm" style="font-weight:600;margin-top:12px">${esc(t('phoneL'))}</label>
  <div class="phonefld"><span>+7</span><i></i><input id="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="701 234 45 67" value="${esc(fmtPhone(d))}" aria-describedby="phoneErr"></div>
  <p class="errtx" id="phoneErr" role="alert" ${A.err?'':'hidden'}>${esc(A.err||'')}</p>
  <div class="lockbox" id="lockBox" hidden></div>
  ${change?'':`<div class="banner" style="background:var(--info)">${ic(I.user,16)}<span>${esc(t('privacyNote'))}</span></div>`}
  <div class="grow"></div><button class="btn pri" id="getCodeBtn" data-a="getCode">${esc(t('getCode'))}</button></div>`}
function codeHTML(){
 const left=Math.max(0,60-Math.floor((Date.now()-A.codeAt)/1000));
 return `<div class="col" style="min-height:100%"><div class="fhead"><button class="ibtn" data-a="codeBack" aria-label="${esc(t('back'))}">${ic(I.back,20)}</button></div>
  <h1 class="h1">${esc(t('codeT'))}</h1><p class="muted" style="margin:0">${esc(t('codeX',maskPhone(A.phone)))}</p><button class="link" data-a="codeBack" style="align-self:flex-start">${esc(t('changeNum'))}</button>
  <label for="code" class="vh">${esc(t('codeT'))}</label><input id="code" class="codein" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="••••" value="${esc(A.codeIn||'')}" aria-describedby="codeErr">
  <p class="errtx" id="codeErr" role="alert" ${A.err?'':'hidden'}>${esc(A.err||'')}</p>
  <div class="lockbox" id="lockBox" hidden></div>
  <div class="banner">${ic(I.msg,16)}<span>${esc(t('demoCode',A.code))}</span></div>
  ${left?`<p class="muted sm" id="resend" style="margin:0">${esc(t('resendIn','0:'+String(left).padStart(2,'0')))}</p>`:`<button class="link" id="resendBtn" data-a="getCode" style="align-self:flex-start">${esc(t('resend'))}</button>`}
  <div class="grow"></div><button class="btn pri" id="verifyBtn" data-a="verify">${esc(t('confirm'))}</button></div>`}

/* Show or hide the lock banner for the current number and (dis)able the controls.
   Called after every render, on every keystroke in the phone field and once a second. Returns true when locked. */
function syncLock(){
 const d=digits(A.phone);
 const st=d.length===10?Attempts.status('sms:'+d,SMS_MAX):{locked:false};
 const box=document.getElementById('lockBox');
 if(box){
  if(st.locked&&!box.dataset.on){ // write the static text once so screen readers announce it once
   box.dataset.on='1';box.hidden=false;
   box.innerHTML=`<div role="alert"><b>${esc(t('lockT'))}</b><br><span class="sm">${esc(t('lockX'))}</span></div><span class="cd" id="lockCd"></span>`}
  if(!st.locked&&box.dataset.on){delete box.dataset.on;box.hidden=true;box.innerHTML=''}
  const cd=document.getElementById('lockCd');if(cd)cd.textContent=t('lockLeft',mmss(st.until-Date.now()))}
 ['getCodeBtn','resendBtn','code'].forEach(id=>{const el=document.getElementById(id);if(el)el.disabled=st.locked});
 // Confirm is enabled only for a full 4-digit code; the code is never checked automatically
 const vb=document.getElementById('verifyBtn');if(vb){const c=document.getElementById('code');vb.disabled=A.busy||st.locked||(c?c.value:(A.codeIn||'')).length<4}
 return st.locked}

function requestCode(){
 const d=digits(A.phone),change=A.screen==='pphone'||A.screen==='pcode';
 if(d.length!==10){A.err=t('badPhone');return}
 if(A.screen==='pphone'&&d===profile().phone){A.err=t('samePhone');return}
 if(Attempts.status('sms:'+d,SMS_MAX).locked)return; // blocked: the lock banner explains why
 A.err='';A.code=String(1000+Math.floor(Math.random()*9000));A.codeAt=Date.now();A.codeIn='';
 A.screen=change?'pcode':'code'}
function submitCode(){
 const d=digits(A.phone),key='sms:'+d;
 if(syncLock())return;
 if((A.codeIn||'').length<4){A.err=t('codeShort');setErr('codeErr',A.err);return}
 if(A.codeIn===A.code){
  Attempts.reset(key);A.err='';
  if(A.screen==='pcode'){finishPhoneChange();render()}else{A.busy=true;render();finishSignIn().then(()=>{A.busy=false;render()})}
  return}
 const st=Attempts.fail(key,SMS_MAX,SMS_LOCK);
 A.codeIn='';
 if(st.locked){A.err='';render();return} // 5th wrong code: render shows the lock
 A.err=tp('badCodeLeft',st.left);setErr('codeErr',A.err);
 const c=document.getElementById('code');if(c){c.value='';c.focus()}
 syncLock()}
// A known phone goes straight in; a new one is asked for a name
// The account is looked up in the database first, so the same number opens the same profile on any device
async function finishSignIn(){
 const ph=digits(A.phone),remote=await Store.getUser(CF.phoneKey(ph)),local=(LS.get('profiles',{})||{})[ph];
 const saved=remote||local;
 // old profiles made on this device before accounts existed keep this device's id, so their reports stay "mine"
 useUid(saved&&saved.uid?saved.uid:saved?me:'u-'+CF.phoneKey(ph).slice(1));
 if(saved&&saved.firstName){saveProfile({...saved,phone:ph});A.screen='home';A.tab='map';resumeDraft()}
 else A.screen='name'}
function finishPhoneChange(){
 const p=profile(),all=LS.get('profiles',{})||{};
 delete all[p.phone];LS.set('profiles',all);Store.delUser(CF.phoneKey(p.phone));
 saveProfile({...p,phone:digits(A.phone)});
 A.screen='edit';A.err='';toast(t('phoneSaved'))}

/* ---------- name: sign-up screen and profile editing ---------- */
function nameFields(fid,lid,first,last,locked){
 return `<label for="${fid}" class="sm" style="font-weight:600">${esc(t('firstNameL'))}</label>
  <input id="${fid}" class="fld" type="text" maxlength="30" autocomplete="given-name" aria-required="true" aria-invalid="false" aria-describedby="${fid}Err" value="${esc(first)}" ${locked?'disabled':''}>
  <p class="errtx" id="${fid}Err" role="alert" hidden></p>
  <label for="${lid}" class="sm" style="font-weight:600">${esc(t('lastNameL'))}</label>
  <input id="${lid}" class="fld" type="text" maxlength="30" autocomplete="family-name" aria-invalid="false" aria-describedby="${lid}Err" value="${esc(last)}" ${locked?'disabled':''}>
  <p class="errtx" id="${lid}Err" role="alert" hidden></p>`}
function nameHTML(){
 return `<div class="col" style="min-height:100%"><div style="height:8px"></div><h1 class="h1">${esc(t('nameT'))}</h1><p class="muted" style="margin:0">${esc(t('nameX'))}</p>
  ${nameFields('fn','ln','','',false)}
  <div class="banner" style="background:var(--info)">${ic(I.user,16)}<span>${esc(t('privacyNote'))}</span></div>
  <div class="grow"></div><button class="btn pri" data-a="saveName">${esc(t('cont'))}</button></div>`}
function validateName(first,last){
 const e={};
 if(!nameOk(first,2))e.first=t('nameErr');
 if(String(last).trim()&&!nameOk(last,1))e.last=t('lastErr');
 return e}
// Show field errors and focus the first bad field
function showNameErrors(fid,lid,e){
 [[fid,e.first],[lid,e.last]].forEach(([id,msg])=>{setErr(id+'Err',msg);const el=document.getElementById(id);if(el)el.setAttribute('aria-invalid',msg?'true':'false')});
 const bad=e.first?fid:e.last?lid:null;if(bad)document.getElementById(bad).focus()}
function saveName(){
 const first=document.getElementById('fn').value,last=document.getElementById('ln').value;
 const e=validateName(first,last);showNameErrors('fn','ln',e);
 if(e.first||e.last)return;
 // nameChangedAt stays null: the 30-day rule starts with the first edit, not with sign-up
 saveProfile({phone:digits(A.phone),firstName:capName(first),lastName:capName(last),nameChangedAt:null,at:Date.now()});
 A.screen='home';A.tab='map';resumeDraft();render()}
function editHTML(){
 const p=profile(),until=nameLockUntil(p),locked=until>Date.now();
 return `<div class="col"><div class="fhead"><button class="ibtn" data-a="toProfile" aria-label="${esc(t('back'))}">${ic(I.back,20)}</button><b>${esc(t('editProf'))}</b><span style="width:44px"></span></div>
  <h2 class="h2">${esc(t('nameSec'))}</h2>
  <div class="card col">${nameFields('efn','eln',p.firstName||'',p.lastName||'',locked)}
   ${locked?`<div class="lockbox"><b>${esc(t('nameLockedTx',CF.sd(until)))}</b></div>`:''}
   <p class="muted xs" style="margin:0">${esc(t('nameRule'))}</p>
   <button class="btn pri" data-a="saveEdit" ${locked?'disabled':''}>${esc(t('saveBtn'))}</button></div>
  <p class="muted xs" style="margin:0">${esc(t('publicAs',pubName(p)))}</p>
  <h2 class="h2">${esc(t('phoneSec'))}</h2>
  <div class="card col"><b>${esc(maskPhone(p.phone))}</b><button class="btn" data-a="chPhone">${esc(t('chPhone'))}</button></div></div>`}
function saveEdit(){
 const p=profile();
 if(nameLockUntil(p)>Date.now())return;
 const first=document.getElementById('efn').value,last=document.getElementById('eln').value;
 const e=validateName(first,last);showNameErrors('efn','eln',e);
 if(e.first||e.last)return;
 const nf=capName(first),nl=capName(last);
 if(nf===p.firstName&&nl===(p.lastName||'')){toast(t('nameSame'));return}
 // the rule is shown on the screen; ask for confirmation because the name is locked for 30 days afterwards
 CF.modal({title:t('nameConfirmT'),text:t('nameConfirmX',(nf+' '+nl).trim()),okLabel:t('yesChange'),onOk:()=>{
  saveProfile({...p,firstName:nf,lastName:nl,nameChangedAt:Date.now()});toast(t('nameSaved'));render()}})}

/* ---------- хабарламалар (Notification API) ---------- */
function notifyNew(){if(!LS.get('push',false)||!('Notification' in window)||Notification.permission!=='granted')return;const last=LS.get('notified',Date.now());const fresh=alerts().filter(a=>a.h.t>last);if(!fresh.length)return;LS.set('notified',Math.max(...fresh.map(a=>a.h.t)));
 fresh.slice(0,3).forEach(({r,h})=>{const o={body:histText(h),icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:r.id+'-'+h.t,data:{id:r.id}};const tt=title(r)+' · '+t('st')[r.status];
  if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.ready.then(reg=>reg.showNotification(tt,o)).catch(()=>{try{new Notification(tt,o)}catch(e){}});else{try{new Notification(tt,o)}catch(e){}}})}
async function togglePush(){if(LS.get('push',false)){LS.set('push',false);return}if(!('Notification' in window)){toast(t('pushNo'));return}let p=Notification.permission;if(p==='default')p=await Notification.requestPermission();if(p!=='granted'){toast(t('pushDenied'));return}LS.set('push',true);LS.set('notified',Date.now());toast(t('pushOn'))}

/* ---------- экрандар ---------- */
function html(){const sc=A.screen;
 if(AUTH.includes(sc))return `<div class="scr ${sc==='splash'?'splash':''}">${authHTML()}</div>`;
 if(!Store.loaded)return `<div class="scr"><div class="skel" style="height:300px"></div><div class="skel"></div><div class="skel"></div></div>`;
 if(sc==='edit')return `<div class="scr">${editHTML()}</div>`;
 if(sc.startsWith('rep')||sc==='dup'||sc==='sent'||sc==='supported')return `<div class="scr">${flowHTML()}</div>`;
 if(sc==='detail')return `<div class="scr">${detailHTML(Store.byId(A.detail))}</div>${tabbar()}`;
 return `<div class="scr">${({map:homeHTML,mine:mineHTML,alerts:alertsHTML,profile:profileHTML})[A.tab]()}</div>${tabbar()}`}
function tabbar(){const u=unread();const b=(k,l,p)=>`<button data-a="tab" data-t="${k}" ${A.tab===k&&A.screen!=='detail'?'aria-current="page"':''}>${ic(p,24)}${esc(l)}${k==='alerts'&&u?`<span class="badge">${u}</span>`:''}</button>`;
 return `<nav class="tabbar">${b('map',t('tMap'),I.map)}${b('mine',t('tMine'),I.list)}${b('alerts',t('tAlerts'),I.bell)}${b('profile',t('tProfile'),I.user)}</nav>`}
function banner(){return ''}
function homeHTML(){const list=Store.active().filter(r=>r.status!=='resolved').sort((a,b)=>b.createdAt-a.createdAt);
 return `<div style="position:relative"><div class="map homemap" id="m-home"></div>
  <div class="homehead"><div id="s-home" style="width:100%"></div></div>
  <button class="mapbtn" style="bottom:82px" data-a="locHome" aria-label="${esc(t('myLoc'))}" title="${esc(t('myLoc'))}">${ic(I.locate,24,'#fff',2.2)}</button>
  <button class="fab" data-a="new">${ic(I.plus,22,'#fff',2.4)}${esc(t('report'))}</button></div>
 <div class="col" style="margin-top:14px">${legend()}${banner()}
 ${A.sr&&A.sr.sel?nearHTML():`<div class="row" style="justify-content:space-between"><h2 class="h2">${esc(t('nearby'))}</h2><span class="muted sm">${esc(t('nActive',list.length))}</span></div>
 <div class="card" style="padding:0 14px">${list.slice(0,10).map(itemHTML).join('')||`<p class="empty">${esc(t('noActive'))}</p>`}</div>`}</div>`}
/* Reports around a searched place: inside its bounding box or within 500 m, nearest first */
function nearReports(s){
 const inBox=r=>!!s.bounds&&r.lat>=s.bounds[0][0]&&r.lat<=s.bounds[1][0]&&r.lng>=s.bounds[0][1]&&r.lng<=s.bounds[1][1];
 return Store.active().map(r=>({r,dd:CF.distM(s,r)})).filter(o=>o.dd<=500||inBox(o.r)).sort((a,b)=>a.dd-b.dd).slice(0,30)}
function nearRowHTML({r,dd}){
 const own=r.author===me,sup=(r.supporters||[]).includes(me);
 const side=r.status==='resolved'||own?'':sup?`<span class="muted xs" style="flex:none;max-width:35%;text-align:center">${esc(t('youSup'))}</span>`:`<button class="btn sm" data-a="supportNear" data-id="${esc(r.id)}">${esc(t('yesToo'))}</button>`;
 return `<div class="nearrow"><button class="item" data-a="open" data-id="${esc(r.id)}"><span class="ico">${ic(CATP[r.cat])}</span><span class="grow"><span class="title">${esc(title(r))}</span><br><span class="muted xs">${esc(addr(r))} · ${esc(t('m',Math.round(dd/10)*10))} · ${esc(tp('sup',r.supports))}</span><br>${chip(r.status)}</span></button>${side}</div>`}
function nearHTML(){
 const s=A.sr.sel,list=nearReports(s);
 return `<section class="nearsheet" aria-labelledby="nearT"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h2 class="h2" id="nearT">${esc(t('nearT'))}</h2><span class="muted xs">${esc(s.label)}${s.sub?', '+esc(s.sub):''}</span></div><button class="ibtn" data-a="srClose" aria-label="${esc(t('nearClose'))}">${ic(I.close,20)}</button></div>
  ${list.length?list.map(nearRowHTML).join(''):`<div class="empty" style="padding:22px 6px"><b style="color:var(--ink)">${esc(t('nearNone'))}</b><p style="margin:6px 0 0">${esc(t('nearNoneX'))}</p></div>`}
  <div style="padding:8px 0 12px"><button class="btn pri" data-a="reportHere">${ic(I.plus,20,'#fff',2.4)}${esc(t('reportHere'))}</button></div></section>`}
function itemHTML(r){const d=A.myPos?' · '+t('m',Math.round(CF.distM(A.myPos,r)/10)*10):'';return `<button class="item" data-a="open" data-id="${esc(r.id)}"><span class="ico">${ic(CATP[r.cat])}</span><span class="grow"><span class="title">${esc(title(r))}</span><br><span class="muted xs">${esc(addr(r))}${d} · ${esc(tp('sup',r.supports))}</span><br>${chip(r.status)}</span>${ic(I.chev,18)}</button>`}
function mineHTML(){const m=mine().sort((a,b)=>b.createdAt-a.createdAt);const sup=Store.active().filter(r=>r.author!==me&&(r.supporters||[]).includes(me));const n=s=>m.filter(r=>s?r.status===s:r.status!=='resolved').length;
 return `<div class="col"><h1 class="h1">${esc(t('myTitle'))}</h1>
 <div class="row" style="gap:8px">${[[t('all'),m.length],[t('activeL'),n()],[t('resolvedL'),n('resolved')]].map(([l,v])=>`<div class="card grow" style="padding:10px 12px"><b style="font-size:24px">${v}</b><div class="muted xs">${esc(l)}</div></div>`).join('')}</div>
 ${m.length?`<div class="card" style="padding:0 14px">${m.map(itemHTML).join('')}</div>`:`<div class="card empty">${ic(I.list,40)}<p><b style="color:var(--ink)">${esc(t('noMine'))}</b><br>${esc(t('noMineTx'))}</p><button class="btn pri" data-a="new">${esc(t('reportBtn'))}</button></div>`}
 ${sup.length?`<h2 class="h2">${esc(t('supported'))}</h2><div class="card" style="padding:0 14px">${sup.map(itemHTML).join('')}</div>`:''}</div>`}
function alertsHTML(){const a=alerts();const seen=LS.get('seen',0);setTimeout(()=>LS.set('seen',Date.now()),0);
 // the "Reopen" link goes under the newest "resolved" notification of each of my resolved reports
 const lastRes={};a.forEach(({r,h})=>{if(h.s==='resolved'&&(!lastRes[r.id]||h.t>lastRes[r.id]))lastRes[r.id]=h.t});
 const card=({r,h})=>`<div class="itemwrap"><button class="item" data-a="open" data-id="${esc(r.id)}"><span class="ico" style="background:${h.s?STC[h.s]:'#1D4ED8'};color:${h.s==='progress'?'#0F172A':'#fff'}">${ic(h.s?STP[h.s]:I.msg,20,'currentColor',2.4)}</span><span class="grow"><span class="title" style="${h.t>seen?'':'font-weight:500'}">${esc(histText(h))}</span><br><span class="muted xs">${esc(title(r))} · ${esc(fmt(h.t))}</span></span>${h.t>seen?`<span style="width:10px;height:10px;border-radius:5px;background:var(--red);flex:none" role="img" aria-label="${esc(t('newL'))}"></span>`:''}</button>
  ${h.s==='resolved'&&r.author===me&&r.status==='resolved'&&lastRes[r.id]===h.t?`<button class="link" style="color:var(--err);padding-left:56px" data-a="reopenAsk" data-id="${esc(r.id)}">${ic(I.reopen,16,'currentColor')}${esc(t('reopenQ'))}</button>`:''}</div>`;
 return `<div class="col"><h1 class="h1">${esc(t('alertsT'))}</h1>${a.length?`<div class="card" style="padding:0 14px">${a.map(card).join('')}</div>`:`<div class="card empty">${ic(I.bell,40)}<p>${esc(t('noAlerts'))}</p></div>`}</div>`}
function profileHTML(){const m=mine();const sp=Store.active().filter(r=>(r.supporters||[]).includes(me)).length;const th=LS.get('theme',null)||'sys';
 const inst=CF.isStandalone()?`<p class="muted sm" style="margin:0">${ic(I.check,16)} ${esc(t('installed'))}</p>`:CF.installEvt?`<button class="btn pri" data-a="install">${ic(I.download,20,'#fff')}${esc(t('install'))}</button>`:`<p class="muted sm" style="margin:0">${esc(t('iosInstall'))}</p>`;
 return `<div class="col"><h1 class="h1">${esc(t('profT'))}</h1>
 <div class="card col"><div class="row"><span class="ico" style="width:56px;height:56px;border-radius:28px;background:#1D4ED8;color:#fff">${ic(I.user,26)}</span><span><b style="font-size:18px">${esc(fullName())}</b><br><span class="muted xs">${esc(maskPhone((LS.get('profile',{})||{}).phone))} · ${esc(t('district'))}</span></span></div>${profile().firstName?`<div class="muted xs">${esc(t('publicAs',pubName(profile())))}</div>`:''}
 <div class="row" style="border-top:1px solid var(--line);padding-top:12px;text-align:center">${[[m.length,t('myStats')],[m.filter(r=>r.status==='resolved').length,t('myRes')],[sp,t('mySup')]].map(([v,l])=>`<span class="grow"><b style="font-size:22px">${v}</b><br><span class="muted xs">${esc(l)}</span></span>`).join('')}</div><button class="btn" data-a="toEdit">${esc(t('editProf'))}</button></div>
 <div class="card" style="padding:4px 14px"><div class="set"><b class="sm">${esc(t('lang'))}</b><div class="opts">${['kk','ru','en'].map(l=>`<button data-a="lang" data-l="${l}" aria-pressed="${CF.lang===l}">${{kk:'Қазақша',ru:'Русский',en:'English'}[l]}</button>`).join('')}</div></div>
 <div class="set"><b class="sm">${esc(t('theme'))}</b><div class="opts">${[['sys',t('thSys')],['light',t('thLight')],['dark',t('thDark')]].map(([k,l])=>`<button data-a="setTheme" data-v="${k}" aria-pressed="${th===k}">${esc(l)}</button>`).join('')}</div></div>
 <div class="set" style="flex-direction:row;align-items:center"><span class="grow"><b class="sm">${esc(t('pushL'))}</b><br><span class="muted xs">${esc(t('pushX'))}</span></span><button class="switch" role="switch" aria-checked="${LS.get('push',false)&&'Notification' in window&&Notification.permission==='granted'}" aria-label="${esc(t('pushL'))}" data-a="push"></button></div>
 <div class="set" style="flex-direction:row;align-items:center"><b class="sm grow">${esc(t('hideDef'))}</b><button class="switch" role="switch" aria-checked="${LS.get('hideDef',true)}" aria-label="${esc(t('hideDef'))}" data-a="hideDef"></button></div></div>
 ${inst}${banner()}
 <button class="btn" data-a="logout" style="color:var(--red)">${esc(t('logout'))}</button></div>`}
function flowHead(step){
 const d=A.draft,head=d&&d.reopenId?t('reopenHead',d.reopenId):t('newRep');
 return `<div class="fhead"><button class="ibtn" data-a="back" aria-label="${esc(t('back'))}">${ic(I.back,20)}</button><b>${esc(head)}</b><button class="ibtn" data-a="cancel" aria-label="${esc(t('close'))}">${ic(I.close,20)}</button></div>${step?`<p class="muted xs" style="margin:12px 0 0">${esc(t('stepOf',step,[t('sPhoto'),t('sPlace'),t('sType'),t('sDesc')][step-1]))}</p><div class="steps">${[1,2,3,4].map(i=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div>`:''}`}
function flowHTML(){const d=A.draft;
 if(A.screen==='rep1')return `<div class="col">${flowHead(1)}<h1 class="h1">${esc(t('photoT'))}</h1>
  <div class="drop">${d.photo?`<img src="${d.photo}" alt="${esc(t('photoAlt'))}">`:ic(I.cam,56)}</div>
  <div class="row"><label class="btn ${d.photo?'':'pri'}" for="cam" style="cursor:pointer">${ic(I.cam,20,d.photo?'currentColor':'#fff')}${esc(d.photo?t('changePhoto'):t('takePhoto'))}</label><label class="btn" for="gal" style="cursor:pointer;flex:none;width:auto" aria-label="${esc(t('fromGallery'))}" title="${esc(t('fromGallery'))}">${ic(I.img,20)}</label></div>
  <input id="cam" class="vh" type="file" accept="image/*" capture="environment"><input id="gal" class="vh" type="file" accept="image/*">
  ${d.photo?'':`<p class="muted sm" style="margin:0">${esc(t('photoHint'))}</p>`}
  <button class="btn ${d.photo?'pri':''}" data-a="go" data-s="${A.ret4?'rep4':'rep2'}">${esc(A.ret4?t('doneBtn'):t('next'))}</button></div>`;
 if(A.screen==='rep2')return `<div class="col">${flowHead(2)}<h1 class="h1">${esc(t('whereT'))}</h1>
  <div class="pickwrap"><label for="q-pick" class="row sm" style="font-weight:600;gap:8px;margin-bottom:6px">${ic(I.pin,18)}${esc(t('addrFieldL'))}</label><div id="s-pick"></div></div>
  <div class="map pickmap" style="position:relative"><div id="m-pick" style="position:absolute;inset:0"></div><div class="crossdot"></div><svg class="crosshair" width="40" height="52" viewBox="0 0 70 90" aria-hidden="true"><path d="M35 2C17 2 3 16 3 34c0 24 32 54 32 54s32-30 32-54C67 16 53 2 35 2z" fill="#D4450C" stroke="#fff" stroke-width="4"/><circle cx="35" cy="33" r="12" fill="#fff"/></svg>
  <div class="zoomstack"><button class="zbtn" data-a="zin" aria-label="${esc(t('zoomIn'))}" title="${esc(t('zoomIn'))}">${ic(I.plus,20,'currentColor',2.4)}</button><button class="zbtn" data-a="zout" aria-label="${esc(t('zoomOut'))}" title="${esc(t('zoomOut'))}">${ic('<path d="M5 12h14"/>',20,'currentColor',2.4)}</button></div>
  <button class="mapbtn" style="bottom:14px" data-a="locPick" aria-label="${esc(t('myLoc'))}" title="${esc(t('myLoc'))}">${ic(I.locate,24,'#fff',2.2)}</button></div>
  <p class="muted sm" style="margin:0" id="pickhint">${esc(t('moveMap'))}</p>
  <span class="muted xs" id="pickcoord">${d.lat!=null?d.lat.toFixed(5)+', '+d.lng.toFixed(5):''}</span>
  <button class="btn pri" data-a="loc">${esc(A.ret4?t('doneBtn'):t('confirmPlace'))}</button></div>`;
 if(A.screen==='dup'){const ds=dupsOf(d);return `<div class="col">${flowHead(0)}<span class="ico" style="background:var(--info);width:52px;height:52px;border-radius:26px">${ic(I.people,26)}</span><h2 class="h2" style="font-size:22px">${esc(t('dupT'))}</h2>
  <p class="muted sm" style="margin:0">${esc(t('dupTx'))}</p>
  ${ds.map(({r,dd})=>`<div class="card col" style="gap:8px"><div class="row">${r.photo?`<img src="${r.photo}" alt="" style="width:56px;height:56px;border-radius:12px;object-fit:cover">`:`<span class="ico">${ic(CATP[r.cat])}</span>`}<span class="grow"><b>${esc(title(r))}</b><br><span class="muted xs">${esc(addr(r))} · ${esc(t('m',Math.round(dd)))} · ${esc(tp('sup',r.supports))}</span></span></div>${chip(r.status)}<button class="btn pri" data-a="support" data-id="${esc(r.id)}">${esc(t('yesToo'))}</button></div>`).join('')}
  <button class="btn" data-a="go" data-s="${A.ret4?'rep4':'rep3'}">${esc(t('noOther'))}</button></div>`}
 if(A.screen==='rep3')return `<div class="col">${flowHead(3)}<h1 class="h1">${esc(t('typeT'))}</h1>
  <div class="cats">${Object.keys(CATP).map(k=>`<button class="cat" data-a="cat" data-k="${k}" aria-pressed="${d.cat===k}"><span class="ico">${ic(CATP[k],20)}</span>${esc(catName(k))}</button>`).join('')}</div>
  <button class="btn pri" data-a="go" data-s="rep4" ${d.cat?'':'disabled'}>${esc(A.ret4?t('doneBtn'):t('next'))}</button></div>`;
 if(A.screen==='rep4')return `<div class="col">${flowHead(4)}<h1 class="h1">${esc(t('checkT'))}</h1>
  ${d.reopenId?`<div class="banner" style="background:var(--info)">${ic(I.reopen,16)}<span>${esc(t('reopenInfo',d.reopenId))}</span></div>`:''}
  <div class="info">${[[t('sPhoto'),d.photo?t('onePhoto'):t('noPhoto'),'rep1'],[t('sType'),catName(d.cat),'rep3'],[t('sPlace'),d.addr||t('noAddr'),'rep2']].map(([k,v,s])=>`<div style="align-items:center"><span><span class="muted xs">${esc(k)}</span><br><b style="font-size:15px">${esc(v)}</b></span><button class="link" data-a="chg" data-s="${s}">${esc(t('change'))}</button></div>`).join('')}</div>
  <label for="desc" class="sm" style="font-weight:600">${esc(t('descL'))}</label><textarea id="desc" maxlength="500" placeholder="${esc(t('descPh'))}">${esc(d.desc)}</textarea>
  <div class="row"><span class="grow"><b>${esc(t('hideL'))}</b><br><span class="muted xs">${esc(t('hideTx'))}</span></span><button class="switch" role="switch" aria-checked="${d.hide}" aria-label="${esc(t('hideL'))}" data-a="hide"></button></div>
  <button class="btn pri" data-a="submit" ${A.busy?'disabled':''}>${esc(A.busy?t('sending'):t('send'))}</button></div>`;
 if(A.screen==='sent'){const r=Store.byId(A.justSent),re=A.justKind==='reopen';return `<div class="col" style="text-align:center;align-items:center;padding-top:30px"><span style="width:88px;height:88px;border-radius:44px;background:var(--ok);display:grid;place-items:center">${ic(I.check,44,'#15803D',3)}</span><h1 class="h1">${esc(re?t('reopenedT'):t('sentT'))}</h1><p class="muted" style="margin:0">${esc(re?t('reopenedTx',A.justSent):t('sentTx',r?deptName(CATDEPT[r.cat]):''))}</p><span class="chip" style="background:var(--card);color:var(--ink);font-size:14px">${esc(t('cNo'))} ${esc(A.justSent)}</span>
  <div class="card" style="width:100%;text-align:left">${r?tlHTML(r):''}</div><button class="btn pri" data-a="open" data-id="${esc(A.justSent)}">${esc(t('track'))}</button><button class="btn" data-a="home">${esc(t('home'))}</button></div>`}
 if(A.screen==='supported'){const r=Store.byId(A.justSent);return `<div class="col" style="text-align:center;align-items:center;padding-top:40px"><span style="width:88px;height:88px;border-radius:44px;background:var(--info);display:grid;place-items:center">${ic(I.people,44)}</span><h1 class="h1">${esc(t('supT'))}</h1><p class="muted" style="margin:0">${esc(t('supTx',r?title(r):'',r?r.supports:''))}</p><button class="btn pri" data-a="open" data-id="${esc(A.justSent)}">${esc(t('seeRep'))}</button><button class="btn" data-a="home">${esc(t('home'))}</button></div>`}
 return ''}
function tlHTML(r){
 // after a reopen the first step is "Reopened" instead of "Received"
 const re=r.status==='reopened'||(!!r.reopenedAt&&r.status!=='resolved');
 const steps=re?['reopened','assigned','progress','resolved']:ORDER;
 const idx=steps.indexOf(r.status);
 const when=s=>{const h=(r.history||[]).filter(x=>x.s===s).pop();return h?fmt(h.t):''};
 return `<div class="tl">${steps.map((s,i)=>{
  const done=i<idx||r.status==='resolved',cur=i===idx&&s!=='resolved',rop=cur&&s==='reopened';
  const sub=s==='assigned'&&r.dept&&i<=idx?deptName(r.dept)+' · '+when(s):i<=idx?when(s):s==='resolved'?t('photoWill'):'';
  const dot=done?ic(I.check,12,'#fff',3.4):rop?ic(I.reopen,12,'#fff',3):cur?ic(I.clock,12,'#0F172A',3):'';
  return `<div><div class="mk"><span class="dot ${done?'done':rop?'rop':cur?'cur':''}">${dot}</span>${i<3?'<span class="ln"></span>':''}</div><div class="tx"><b style="${i>idx?'color:var(--muted)':''}">${esc(t('st')[s])}</b>${sub?`<br><span class="muted xs">${esc(sub)}</span>`:''}</div></div>`}).join('')}</div>`}
/* Event list in resident wording, oldest first (top → bottom), as on Figma screen 32.
   Done steps are green, the latest step is blue (in progress now), a reopen is red with its reason. */
function histHTML(r){
 const hs=r.history||[],lastRes=hs.map(h=>h.s).lastIndexOf('resolved');
 const list=hs.map((h,i)=>({h,i})).filter(o=>['received','assigned','progress','resolved','reopened'].includes(o.h.s));
 if(!list.length)return '';
 const last=list.length-1;
 const rows=list.map(({h,i},n)=>{
  const p=h.p||{};let name,body='',extra='';
  if(h.s==='received')name=t('hv_received');
  else if(h.s==='assigned'){name=t('hv_assigned',deptName(p.dept)||t('tbd'));if(p.due)body=`<span class="muted xs">${esc(t('hv_due',sd(p.due)))}</span>`}
  else if(h.s==='progress')name=t('hv_progress');
  else if(h.s==='resolved'){
   name=t('hv_resolved');
   const note=p.note||(i===lastRes?r.resolveNote:''),photo=p.afterPhoto||(i===lastRes?r.afterPhoto:'');
   if(note)body+=`<span class="sm">${esc(note)}</span>`;
   if(photo)body+=`<button type="button" class="hthumb" data-zoom><img src="${esc(photo)}" alt="${esc(t('after'))}"><span class="hlabel">${esc(t('after'))}</span></button>`}
  else{name=t('hv_reopened');if(p.reason)body=`<p class="hq">${esc(t('hv_reason',p.reason))}</p>`}
  const red=h.s==='reopened',cur=n===last&&h.s!=='resolved'&&!red,state=red?'rop':cur?'cur':'done';
  if(cur)extra=' · '+t('hvNow');
  const dot=red?ic(I.reopen,13,'#fff',3):cur?ic(I.clock,13,'#fff',3):ic(I.check,13,'#fff',3.4);
  return `<li class="hst-${state}"${cur?' aria-current="step"':''}><div class="mk"><span class="dot ${state}">${dot}</span>${n<last?'<span class="ln"></span>':''}</div><div class="tx"><b>${esc(name)}</b><span class="muted xs when">${esc(fmt(h.t)+extra)}</span>${body}</div></li>`}).join('');
 return `<section class="card" aria-labelledby="histT"><h2 class="h2" id="histT" style="margin-bottom:12px">${esc(t('histT'))}</h2><ol class="tl htl">${rows}</ol></section>`}
function detailHTML(r){if(!r)return `<div class="empty">${esc(t('notFound'))}</div>`;const own=r.author===me,sup=(r.supporters||[]).includes(me);const notes=(r.history||[]).filter(h=>h.by==='staff'&&!h.s);
 return `<div class="hero">${r.photo?`<img src="${r.photo}" alt="${esc(t('photoAlt'))}">`:`<div style="height:100%;display:grid;place-items:center">${ic(CATP[r.cat],64,'#DCE3EA',1.5)}</div>`}<button class="ibtn" data-a="back" aria-label="${esc(t('back'))}">${ic(I.back,20)}</button></div>
 <div class="sheet col"><div class="row" style="gap:8px">${chip(r.status)}<span class="muted xs">${esc(t('cNo'))} ${esc(r.id)}</span></div><h1 class="h1" style="font-size:24px">${esc(title(r))}</h1>
 <div class="row muted sm" style="gap:6px">${ic(I.pin,16)}${esc(addr(r))}</div>${r.desc?`<p style="margin:0">«${esc(r.desc)}»</p>`:''}
 <div class="map minimap" id="m-detail"></div><a class="link" href="https://2gis.kz/almaty?m=${r.lng}%2C${r.lat}%2F18" target="_blank" rel="noopener">${ic(I.ext,16)}${esc(t('openMaps'))} (2GIS)</a>
 <div class="info"><div><span class="muted">${esc(t('dept'))}</span><b>${esc(deptName(r.dept)||t('tbd'))}</b></div><div><span class="muted">${esc(t('deadline'))}</span><b>${esc(sd(r.deadline))}</b></div><div><span class="muted">${esc(t('supporters'))}</span><b>${esc(tp('people',r.supports))}</b></div>${r.hide||r.authorName?`<div><span class="muted">${esc(t('reportedBy'))}</span><b>${esc(r.hide?t('anon'):r.authorName)}</b></div>`:''}</div>
 ${!own&&r.status!=='resolved'?`<button class="btn ${sup?'':'pri'}" data-a="support" data-id="${esc(r.id)}" ${sup?'disabled':''}>${esc(sup?t('youSup'):t('meToo'))}</button>`:''}
 ${notes.map(h=>`<div class="card row" style="align-items:flex-start;background:var(--paper)"><span class="ico" style="background:#1D4ED8;color:#fff;width:36px;height:36px">${ic(I.msg,18)}</span><span><span class="muted xs">${esc(t('city'))} · ${esc(fmt(h.t))}</span><br>${esc(histText(h))}</span></div>`).join('')}
 ${r.afterPhoto?`<div class="ba">${r.photo?`<figure><img src="${r.photo}" alt="${esc(t('before'))}"><figcaption>${esc(t('before'))}</figcaption></figure>`:''}<figure><img src="${r.afterPhoto}" alt="${esc(t('after'))}"><figcaption>${esc(t('after'))}</figcaption></figure></div>`:''}
 ${histHTML(r)||`<div class="card">${tlHTML(r)}</div>`}${r.status==='resolved'&&own?rateHTML(r):''}<div style="height:8px"></div></div>`}
function rateHTML(r){const v=r.rating||A.rate;return `<div class="ok col"><b>${esc(t('rateT'))}</b>${r.resolveNote?`<p class="sm" style="margin:0">${esc(t('svc'))}: «${esc(r.resolveNote)}»</p>`:''}
 <div class="stars">${[1,2,3,4,5].map(i=>`<button data-a="star" data-v="${i}" aria-label="${esc(t('star',i))}" ${r.rating?'disabled':''}><svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="${i<=v?'#F59E0B':'none'}" stroke="${i<=v?'#B26A00':'#9AA3AD'}" stroke-width="1.4" stroke-linejoin="round"/></svg></button>`).join('')}</div>
 ${r.rating?`<p class="sm" style="margin:0">${esc(t('thanks',r.rating))}</p>`:`<button class="btn pri" data-a="rate" data-id="${esc(r.id)}" ${v?'':'disabled'}>${esc(t('sendRate'))}</button>`}
 <button class="link" style="color:var(--err)" data-a="reopenAsk" data-id="${esc(r.id)}">${ic(I.reopen,16,'currentColor')}${esc(t('reopenQ'))}</button></div>`}

/* ---------- карталар ---------- */
let pickTimer=null,pickSkip=0; // pickSkip: until this time a map jump must not overwrite the address
const searchInst={};
// Mount the shared address-search combobox into #hostId; its text/results live in A.search[key]
function mountSearch(hostId,id,key,onSelect,onClear,extra){
 if(searchInst[key]){searchInst[key].destroy();searchInst[key]=null}
 const host=document.getElementById(hostId);if(!host)return;
 searchInst[key]=CF.addrSearch(host,Object.assign({id,state:A.search[key],onSelect,onClear},extra))}
// A place chosen in step 2: move the pin there and fill the address
function pickPlace(p){
 const d=A.draft;if(!d)return;
 d.lat=p.lat;d.lng=p.lng;d.addr=p.addr;pickSkip=Date.now()+1500; // the field already shows p.addr (fillText)
 const pc=document.getElementById('pickcoord');if(pc)pc.textContent=p.lat.toFixed(5)+', '+p.lng.toFixed(5);
 const m=CF.maps['m-pick'];if(m)m.setView([p.lat,p.lng],18,{animate:false});
 saveDraft()}
const placeIcon=()=>L.divIcon({className:'stpin',iconSize:[34,44],iconAnchor:[17,44],html:'<svg width="34" height="44" viewBox="0 0 70 90" aria-hidden="true"><path d="M35 2C17 2 3 16 3 34c0 24 32 54 32 54s32-30 32-54C67 16 53 2 35 2z" fill="#1D4ED8" stroke="#fff" stroke-width="4"/><circle cx="35" cy="33" r="12" fill="#fff"/></svg>'});
// Fly to a searched place: fit streets/districts, zoom to 17 for buildings
function flyToPlace(m,s){if(s.bounds)m.fitBounds(s.bounds,{maxZoom:17,padding:[30,30]});else m.setView([s.lat,s.lng],17)}
function mounts(){
 mountSearch('s-home','q-home','home',p=>{A.sr={sel:p,fly:true};render()},()=>{A.sr=null;A.keep=true;render();const q=document.getElementById('q-home');if(q)q.focus()});
 // Step 2: ONE field = current address. Typing searches; free text stays as the address; × clears it (pin stays)
 if(A.draft&&document.getElementById('s-pick'))A.search.pick.q=A.draft.addr||'';
 mountSearch('s-pick','q-pick','pick',pickPlace,()=>{if(A.draft){A.draft.addr=null;saveDraft()}},{noAriaLabel:true,placeholder:t('addrFieldPh'),fillText:p=>p.addr||p.label,onText:v=>{if(A.draft){A.draft.addr=v.trim()||null;saveDraft()}}});
 CF.mountMap('m-home',(el,view)=>{const m=CF.makeMap(el,{zoomControl:false,center:view?view.c:(A.myPos?[A.myPos.lat,A.myPos.lng]:undefined),zoom:view?view.z:undefined});if(!m)return null;CF.markers(m,Store.active(),{onClick:id=>go({screen:'detail',detail:id})});if(A.myPos)L.circleMarker([A.myPos.lat,A.myPos.lng],{radius:7,color:'#fff',weight:3,fillColor:'#1D4ED8',fillOpacity:1}).addTo(m);
  if(A.sr&&A.sr.sel){ // temporary marker for the searched place
   L.marker([A.sr.sel.lat,A.sr.sel.lng],{icon:placeIcon(),interactive:false,keyboard:false}).addTo(m);
   if(A.sr.fly){A.sr.fly=false;flyToPlace(m,A.sr.sel)}}
  return m});
 CF.mountMap('m-detail',(el)=>{const r=Store.byId(A.detail);if(!r)return null;const m=CF.makeMap(el,{center:[r.lat,r.lng],zoom:17,zoomControl:false,wheel:false});if(!m)return null;m.dragging.disable();CF.markers(m,[r],{sel:r.id});return m});
 CF.mountMap('m-pick',(el,view)=>{
  const d=A.draft;const m=CF.makeMap(el,{center:d.lat!=null?[d.lat,d.lng]:undefined,zoom:d.lat!=null?18:CF.CFG.zoom,zoomControl:false});if(!m)return null;
  CF.markers(m,Store.active().filter(r=>r.status!=='resolved'));
  const upd=()=>{
   const c=m.getCenter();d.lat=c.lat;d.lng=c.lng;
   const pc=document.getElementById('pickcoord');if(pc)pc.textContent=c.lat.toFixed(5)+', '+c.lng.toFixed(5);
   if(Date.now()<pickSkip)return; // the address came from a search result
   d.addr=null;
   if(searchInst.pick)searchInst.pick.setValue('',t('addrLoading'));
   clearTimeout(pickTimer);
   pickTimer=setTimeout(async()=>{ // dragging the pin still reverse-geocodes
    const s=await CF.reverseGeocode(c.lat,c.lng);
    if(d!==A.draft||d.lat!==c.lat)return;
    d.addr=s;if(searchInst.pick)searchInst.pick.setValue(s||'',t('addrFieldPh'))},700)};
  m.on('moveend',upd);if(d.lat==null){upd();locateTo(m)}else if(!d.addr)upd();return m});
 CF.unmountAll()}
async function locateTo(m){const hint=document.getElementById('pickhint');if(hint)hint.textContent=t('locating');try{const p=await CF.locate();A.myPos=p;if(m)m.setView([p.lat,p.lng],18);if(hint)hint.textContent=t('moveMap')}catch(e){if(hint)hint.textContent=e==='denied'?t('geoDenied'):t('geoErr')}}

/* ---------- рендер ---------- */
const DRAFT_SCREENS=['rep1','rep2','dup','rep3','rep4'];
function saveDraft(){try{LS.set('draft',A.draft&&!A.draft.reopenId&&DRAFT_SCREENS.includes(A.screen)?{d:A.draft,s:A.screen==='dup'?'rep2':A.screen}:null)}catch(e){}}
function render(){
 const sc=appEl.querySelector('.scr');const top=sc?sc.scrollTop:0;
 // keep focus (and caret) in the address search field across re-renders
 const ae=document.activeElement,fid=ae&&ae.id&&ae.id.startsWith('q-')?ae.id:null,caret=fid?[ae.selectionStart,ae.selectionEnd]:null;
 appEl.innerHTML=html();
 const ns=appEl.querySelector('.scr');if(ns&&A.keep)ns.scrollTop=top;A.keep=false;
 saveDraft();mounts();
 if(AUTH_LOCK.includes(A.screen))syncLock();
 if(fid){const el=document.getElementById(fid);if(el){el.focus();try{el.setSelectionRange(caret[0],caret[1])}catch(e){}}}}
function go(o){Object.assign(A,o);render()}
function newDraft(){A.draft={photo:null,lat:null,lng:null,addr:null,cat:'',desc:'',hide:LS.get('hideDef',true)};A.search.pick={};A.ret4=false;A.screen='rep1'}
const back={rep1:'home',rep2:'rep1',dup:'rep2',rep3:'rep2',rep4:'rep3'};

/* ----- reopen: confirm first, then open the flow at step 4 with everything prefilled ----- */
const REOPEN_DAYS=7;
const canReopen=r=>r.status==='resolved'&&Date.now()-(r.resolvedAt||r.updatedAt||0)<=REOPEN_DAYS*864e5;
function askReopen(id){
 const r=Store.byId(id);if(!r)return;
 if(!canReopen(r)){ // too late: offer a new report that reuses place, category and text
  CF.modal({title:t('reopenLateT'),text:t('reopenLateX'),okLabel:t('reopenNew'),onOk:()=>{
   newDraft();Object.assign(A.draft,{lat:r.lat,lng:r.lng,addr:r.addr,cat:r.cat,desc:r.desc||'',hide:!!r.hide});render()}});
  return}
 CF.modal({title:t('reopenModalT',r.id),text:t('reopenModalX'),okLabel:t('reopenYes'),
  field:{label:t('reopenWhyL'),placeholder:t('reopenWhyPh'),hint:t('reopenWhyHint'),min:5,max:300}, // required reason
  onOk:why=>{
  A.draft={photo:r.photo||null,lat:r.lat,lng:r.lng,addr:r.addr||null,cat:r.cat,desc:r.desc||'',hide:!!r.hide,reopenId:r.id,reopenReason:String(why||'').slice(0,300)};
  A.search.pick={};A.ret4=false;A.screen='rep4';render()}})}
// Update the SAME report: same id, supports kept, rating cleared, new 3-day deadline
async function submitReopen(d){
 const r=Store.byId(d.reopenId);
 if(!r||!canReopen(r)){toast(t('reopenLateT'));A.draft=null;A.screen='home';return}
 const now=Date.now();
 await Store.change(r.id,c=>{
  if(c.cat!==d.cat)c.dept='';
  Object.assign(c,{status:'reopened',photo:d.photo,lat:d.lat,lng:d.lng,addr:d.addr||null,cat:d.cat,desc:(d.desc||'').trim(),hide:d.hide,rating:null,deadline:now+3*864e5,reopenedAt:now,reopenCount:(c.reopenCount||0)+1});
  // Keep the earlier fix: move its note and "after" photo into the last "resolved" history entry
  const hs=c.history||[];
  for(let i=hs.length-1;i>=0;i--)if(hs[i].s==='resolved'){
   const p=Object.assign({},hs[i].p);
   if(!p.note&&c.resolveNote)p.note=c.resolveNote;
   if(c.afterPhoto)p.afterPhoto=c.afterPhoto;
   hs[i].p=p;break}
  delete c.resolvedAt;delete c.resolveNote;delete c.afterPhoto; // cleared for the new cycle
  hist(c,'reopened','h_reopened',{reason:d.reopenReason||''},'resident')});
 A.justSent=r.id;A.justKind='reopen';A.draft=null;A.screen='sent';toast(t('tReopened'))}
async function submitNew(d){
 const now=Date.now(),rid=newId();
 const r={id:rid,cat:d.cat,desc:(d.desc||'').trim(),lat:d.lat,lng:d.lng,addr:d.addr||null,photo:d.photo,status:'received',prio:'mid',dept:'',deadline:now+5*864e5,createdAt:now,supports:1,supporters:[me],author:me,authorName:pubName(profile()),hide:d.hide,history:[{t:now,s:'received',k:d.photo?'h_sentP':'h_sent',p:{},by:'resident'}]};
 A.justSent=rid;A.justKind='new';A.draft=null;A.screen='sent';
 await Store.put(r)}
async function supportRep(id){
 const r=Store.byId(id);if(!r||(r.supporters||[]).includes(me))return;
 await Store.change(id,c=>{c.supporters=(c.supporters||[]).concat([me]);c.supports=(c.supports||0)+1;hist(c,null,'h_support',{},'resident')})}

appEl.addEventListener('click',async e=>{
 const b=e.target.closest('[data-a]');if(!b)return;
 const a=b.dataset.a,id=b.dataset.id;
 switch(a){
 case 'toOnb':A.screen='onb';A.onb=0;break;
 case 'onbNext':A.onb=(A.onb||0)+1;break;
 case 'toLogin':LS.set('onb',true);A.screen='login';A.err='';break;
 case 'codeBack':A.screen=A.screen==='pcode'?'pphone':'login';A.err='';break;
 case 'getCode':requestCode();break;
 case 'verify':submitCode();return;
 case 'saveName':saveName();return;
 case 'logout':LS.set('profile',null);useUid('r-'+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4));A.screen='login';A.phone='';A.err='';break;
 case 'toEdit':A.screen='edit';A.err='';break;
 case 'toProfile':A.screen='home';A.tab='profile';break;
 case 'chPhone':A.screen='pphone';A.phone='';A.err='';break;
 case 'saveEdit':saveEdit();return;
 case 'push':await togglePush();A.keep=true;break;
 case 'tab':A.tab=b.dataset.t;A.screen='home';break;
 case 'new':newDraft();break;
 case 'home':A.screen='home';A.tab='map';break;
 case 'cancel':A.screen='home';A.draft=null;break;
 case 'back':A.screen=A.screen==='detail'?'home':A.ret4?'rep4':back[A.screen]||'home';break;
 case 'chg':A.ret4=true;A.screen=b.dataset.s;break; // "Change" on step 4: go there, come back to step 4
 case 'go':A.screen=b.dataset.s;break;
 case 'locHome':{b.classList.add('busy');b.setAttribute('aria-busy','true');try{const p=await CF.locate();A.myPos=p;A.keep=true;render();const nm=CF.maps['m-home'];if(nm)nm.setView([p.lat,p.lng],17)}catch(err){toast(err==='denied'?t('geoDenied'):t('geoErr'))}finally{b.classList.remove('busy');b.removeAttribute('aria-busy')}return}
 case 'locPick':b.classList.add('busy');locateTo(CF.maps['m-pick']).finally(()=>b.classList.remove('busy'));return;
 case 'zin':case 'zout':{const pm=CF.maps['m-pick'];if(pm){a==='zin'?pm.zoomIn():pm.zoomOut()}return}
 case 'loc':{const d=A.draft;if(d.lat==null)return;A.screen=!d.reopenId&&dupsOf(d).length?'dup':A.ret4?'rep4':'rep3';break}
 case 'cat':A.draft.cat=b.dataset.k;A.keep=true;break;
 case 'hide':A.draft.hide=!A.draft.hide;A.keep=true;break;
 case 'open':A.screen='detail';A.detail=id;A.rate=0;break;
 case 'star':A.rate=+b.dataset.v;A.keep=true;break;
 case 'lang':CF.setLang(b.dataset.l);break;
 case 'setTheme':CF.setTheme(b.dataset.v);break;
 case 'hideDef':LS.set('hideDef',!LS.get('hideDef',true));A.keep=true;break;
 case 'install':await CF.promptInstall();break;
 case 'submit':{if(A.busy)return;const d=A.draft;A.busy=true;render();if(d.reopenId)await submitReopen(d);else await submitNew(d);A.busy=false;break}
 case 'support':{await supportRep(id);A.justSent=id;if(A.screen==='detail')A.keep=true;else{A.screen='supported';A.draft=null}break}
 case 'supportNear':await supportRep(id);toast(t('supT'));A.keep=true;break;
 case 'rate':await Store.change(id,c=>{c.rating=A.rate;hist(c,null,'h_rated',{n:A.rate},'resident')});A.keep=true;break;
 case 'reopenAsk':askReopen(id);return;
 case 'srClose':A.sr=null;A.search.home={};A.keep=true;break;
 case 'reportHere':{const s=A.sr&&A.sr.sel;if(!s)return;newDraft();Object.assign(A.draft,{lat:s.lat,lng:s.lng,addr:s.addr});break}
 }
 if(A.screen==='rep4'||!DRAFT_SCREENS.includes(A.screen))A.ret4=false; // arrived at the review step: nothing to return to
 render()});
appEl.addEventListener('input',e=>{
 const x=e.target;
 if(x.id==='desc'&&A.draft){A.draft.desc=x.value;saveDraft()}
 else if(x.id==='phone'){
  A.phone=digits(x.value);const f=fmtPhone(A.phone);if(x.value!==f)x.value=f;
  A.err='';setErr('phoneErr','');syncLock()}
 else if(x.id==='code'){
  x.value=x.value.replace(/\D/g,'').slice(0,4);A.codeIn=x.value;A.err='';setErr('codeErr','');
  syncLock()} // only refreshes the Confirm button; the code is checked on button press
 else if(['fn','ln','efn','eln'].includes(x.id)){setErr(x.id+'Err','');x.setAttribute('aria-invalid','false')}});
appEl.addEventListener('keydown',e=>{
 if(e.key!=='Enter')return;
 const id=e.target.id,go=sel=>{e.preventDefault();appEl.querySelector(sel)?.click()};
 if(id==='phone')go('[data-a=getCode]');
 else if(id==='code')go('[data-a=verify]');
 else if(id==='fn'||id==='ln')go('[data-a=saveName]');
 else if(id==='efn'||id==='eln')go('[data-a=saveEdit]')});
/* Every second: keep the lock countdown live and switch "resend in 0:xx" to the resend link */
setInterval(()=>{
 if(AUTH_LOCK.includes(A.screen))syncLock();
 if(A.screen!=='code'&&A.screen!=='pcode')return;
 const el=document.getElementById('resend');
 const left=Math.max(0,60-Math.floor((Date.now()-A.codeAt)/1000));
 if(el&&left)el.textContent=t('resendIn','0:'+String(left).padStart(2,'0'));
 else if(el&&!left){const c=document.getElementById('code');const v=c?c.value:'';render();const nc=document.getElementById('code');if(nc)nc.value=v}},1000);
function resumeDraft(){const sv=LS.get('draft',null);if(sv&&sv.d){A.draft=sv.d;A.screen=sv.s||'rep1';setTimeout(()=>toast(t('draftBack')),300)}}
appEl.addEventListener('change',e=>{const x=e.target;if((x.id==='cam'||x.id==='gal')&&x.files&&x.files[0]){CF.shrink(x.files[0]).then(u=>{A.draft.photo=u;render()}).catch(()=>toast(t('tPhotoErr')))}});
window.addEventListener('cf-theme',()=>{});window.addEventListener('cf-install',()=>{if(A.tab==='profile')render()});

/* ---------- іске қосу ---------- */
if(!LS.get('onb',false))A.screen='splash';
else if(!LS.get('profile',null))A.screen='login';
else if(!profile().firstName){A.phone=profile().phone||'';A.screen='name'} // account made before 2.1: ask for the name once
else{resumeDraft();const m=location.hash.match(/^#r=([\w-]+)/);if(m){A.screen='detail';A.detail=m[1]}}
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.open){A.screen='detail';A.detail=e.data.open;render()}});
render();
/* Деректер өзгергенде экран жаңарады. Өтініш толтыру, кіру және профиль экрандарында енгізілген мәтін жоғалмас үшін жаңартпаймыз. */
Store.init(({first})=>{notifyNew();if(!first&&(DRAFT_SCREENS.includes(A.screen)||AUTH.includes(A.screen)||A.screen==='edit'))return;A.keep=true;render()});
{const pr=LS.get('profile',null);if(pr&&pr.phone&&pr.firstName&&!pr.uid)saveProfile(pr)}
})();
