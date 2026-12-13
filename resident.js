/* CityFix — тұрғынның мобильді қосымшасы */
(function(){
'use strict';
const {t,esc,ic,I,CATP,CATDEPT,STC,STP,ORDER,fmt,sd,catName,title,deptName,addr,chip,histText,legend,Store,hist,dupsOf,newId,me,LS,toast}=CF;
const appEl=document.getElementById('app');
const A={tab:'map',screen:'home',draft:null,detail:null,justSent:null,rate:0,keep:false,busy:false,myPos:null};

const mine=()=>Store.active().filter(r=>r.author===me);
const alerts=()=>{const out=[];Store.list.filter(r=>r.author===me||(r.supporters||[]).includes(me)).forEach(r=>(r.history||[]).forEach(h=>{if(h.by==='staff')out.push({r,h})}));return out.sort((a,b)=>b.h.t-a.h.t)};
const unread=()=>{const seen=LS.get('seen',0);return alerts().filter(a=>a.h.t>seen).length};

/* ---------- кіру: splash, onboarding, телефон + SMS ---------- */
const AUTH=['splash','onb','login','code'];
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
 if(sc==='login'){const d=digits(A.phone);return `<div class="col" style="min-height:100%"><div style="height:8px"></div><h1 class="h1">${esc(t('phoneT'))}</h1><p class="muted" style="margin:0">${esc(t('phoneX'))}</p>
  <label for="phone" class="sm" style="font-weight:600;margin-top:12px">${esc(t('phoneL'))}</label>
  <div class="phonefld"><span>+7</span><i></i><input id="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="701 234 45 67" value="${esc(fmtPhone(d))}"></div>
  <p class="xs" id="phoneErr" style="margin:0;color:var(--red)" ${A.err?'':'hidden'}>${esc(A.err||'')}</p>
  <div class="banner" style="background:var(--info)">${ic(I.user,16)}<span>${esc(t('privacyNote'))}</span></div><div class="grow"></div>
  <button class="btn pri" data-a="getCode">${esc(t('getCode'))}</button></div>`}
 if(sc==='code'){const left=Math.max(0,60-Math.floor((Date.now()-A.codeAt)/1000));return `<div class="col" style="min-height:100%"><div class="fhead"><button class="ibtn" data-a="toLogin" aria-label="${esc(t('back'))}">${ic(I.back,20)}</button></div>
  <h1 class="h1">${esc(t('codeT'))}</h1><p class="muted" style="margin:0">${esc(t('codeX',maskPhone(A.phone)))}</p><button class="link" data-a="toLogin" style="align-self:flex-start">${esc(t('changeNum'))}</button>
  <label for="code" class="vh">${esc(t('codeT'))}</label><input id="code" class="codein" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="••••" value="${esc(A.codeIn||'')}">
  <p class="xs" id="codeErr" style="margin:0;color:var(--red)" ${A.err?'':'hidden'}>${esc(A.err||'')}</p>
  <div class="banner">${ic(I.msg,16)}<span>${esc(t('demoCode',A.code))}</span></div>
  ${left?`<p class="muted sm" id="resend" style="margin:0">${esc(t('resendIn','0:'+String(left).padStart(2,'0')))}</p>`:`<button class="link" data-a="getCode" style="align-self:flex-start">${esc(t('resend'))}</button>`}
  <div class="grow"></div><button class="btn pri" data-a="verify">${esc(t('confirm'))}</button></div>`}
 return ''}

/* ---------- хабарламалар (Notification API) ---------- */
function notifyNew(){if(!LS.get('push',false)||!('Notification' in window)||Notification.permission!=='granted')return;const last=LS.get('notified',Date.now());const fresh=alerts().filter(a=>a.h.t>last);if(!fresh.length)return;LS.set('notified',Math.max(...fresh.map(a=>a.h.t)));
 fresh.slice(0,3).forEach(({r,h})=>{const o={body:histText(h),icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:r.id+'-'+h.t,data:{id:r.id}};const tt=title(r)+' · '+t('st')[r.status];
  if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.ready.then(reg=>reg.showNotification(tt,o)).catch(()=>{try{new Notification(tt,o)}catch(e){}});else{try{new Notification(tt,o)}catch(e){}}})}
async function togglePush(){if(LS.get('push',false)){LS.set('push',false);return}if(!('Notification' in window)){toast(t('pushNo'));return}let p=Notification.permission;if(p==='default')p=await Notification.requestPermission();if(p!=='granted'){toast(t('pushDenied'));return}LS.set('push',true);LS.set('notified',Date.now());toast(t('pushOn'))}

/* ---------- экрандар ---------- */
function html(){const sc=A.screen;
 if(AUTH.includes(sc))return `<div class="scr ${sc==='splash'?'splash':''}">${authHTML()}</div>`;
 if(!Store.loaded)return `<div class="scr"><div class="skel" style="height:300px"></div><div class="skel"></div><div class="skel"></div></div>`;
 if(sc.startsWith('rep')||sc==='dup'||sc==='sent'||sc==='supported')return `<div class="scr">${flowHTML()}</div>`;
 if(sc==='detail')return `<div class="scr">${detailHTML(Store.byId(A.detail))}</div>${tabbar()}`;
 return `<div class="scr">${({map:homeHTML,mine:mineHTML,alerts:alertsHTML,profile:profileHTML})[A.tab]()}</div>${tabbar()}`}
function tabbar(){const u=unread();const b=(k,l,p)=>`<button data-a="tab" data-t="${k}" ${A.tab===k&&A.screen!=='detail'?'aria-current="page"':''}>${ic(p,24)}${esc(l)}${k==='alerts'&&u?`<span class="badge">${u}</span>`:''}</button>`;
 return `<nav class="tabbar">${b('map',t('tMap'),I.map)}${b('mine',t('tMine'),I.list)}${b('alerts',t('tAlerts'),I.bell)}${b('profile',t('tProfile'),I.user)}</nav>`}
function banner(){return Store.mode==='local'?`<div class="banner">${ic(I.clock,16)}<span>${esc(t('demoMode'))}</span></div>`:''}
function homeHTML(){const list=Store.active().filter(r=>r.status!=='resolved').sort((a,b)=>b.createdAt-a.createdAt);
 return `<div style="position:relative"><div class="map homemap" id="m-home"></div>
  <div class="homehead"><div class="pillcard"><div class="muted xs">${esc(t('hello'))}</div><b style="font-size:15px">${esc(t('district'))}</b></div></div>
  <button class="mapbtn" style="bottom:80px" data-a="locHome" aria-label="${esc(t('myLoc'))}">${ic(I.locate,22)}</button>
  <button class="fab" data-a="new">${ic(I.plus,22,'#fff',2.4)}${esc(t('report'))}</button></div>
 <div class="col" style="margin-top:14px">${legend()}${banner()}
 <div class="row" style="justify-content:space-between"><h2 class="h2">${esc(t('nearby'))}</h2><span class="muted sm">${esc(t('nActive',list.length))}</span></div>
 <div class="card" style="padding:0 14px">${list.slice(0,10).map(itemHTML).join('')||`<p class="empty">${esc(t('noActive'))}</p>`}</div></div>`}
function itemHTML(r){const d=A.myPos?' · '+t('m',Math.round(CF.distM(A.myPos,r)/10)*10):'';return `<button class="item" data-a="open" data-id="${esc(r.id)}"><span class="ico">${ic(CATP[r.cat])}</span><span class="grow"><span class="title">${esc(title(r))}</span><br><span class="muted xs">${esc(addr(r))}${d} · ${esc(t('sup',r.supports))}</span><br>${chip(r.status)}</span>${ic(I.chev,18)}</button>`}
function mineHTML(){const m=mine().sort((a,b)=>b.createdAt-a.createdAt);const sup=Store.active().filter(r=>r.author!==me&&(r.supporters||[]).includes(me));const n=s=>m.filter(r=>s?r.status===s:r.status!=='resolved').length;
 return `<div class="col"><h1 class="h1">${esc(t('myTitle'))}</h1>
 <div class="row" style="gap:8px">${[[t('all'),m.length],[t('activeL'),n()],[t('resolvedL'),n('resolved')]].map(([l,v])=>`<div class="card grow" style="padding:10px 12px"><b style="font-size:24px">${v}</b><div class="muted xs">${esc(l)}</div></div>`).join('')}</div>
 ${m.length?`<div class="card" style="padding:0 14px">${m.map(itemHTML).join('')}</div>`:`<div class="card empty">${ic(I.list,40)}<p><b style="color:var(--ink)">${esc(t('noMine'))}</b><br>${esc(t('noMineTx'))}</p><button class="btn pri" data-a="new">${esc(t('reportBtn'))}</button></div>`}
 ${sup.length?`<h2 class="h2">${esc(t('supported'))}</h2><div class="card" style="padding:0 14px">${sup.map(itemHTML).join('')}</div>`:''}</div>`}
function alertsHTML(){const a=alerts();const seen=LS.get('seen',0);setTimeout(()=>LS.set('seen',Date.now()),0);
 return `<div class="col"><h1 class="h1">${esc(t('alertsT'))}</h1>${a.length?`<div class="card" style="padding:0 14px">${a.map(({r,h})=>`<button class="item" data-a="open" data-id="${esc(r.id)}"><span class="ico" style="background:${h.s?STC[h.s]:'#1D4ED8'};color:${h.s==='progress'?'#0F172A':'#fff'}">${ic(h.s?STP[h.s]:I.msg,20,'currentColor',2.4)}</span><span class="grow"><span class="title" style="${h.t>seen?'':'font-weight:500'}">${esc(histText(h))}</span><br><span class="muted xs">${esc(title(r))} · ${esc(fmt(h.t))}</span></span>${h.t>seen?`<span style="width:10px;height:10px;border-radius:5px;background:var(--red);flex:none" role="img" aria-label="${esc(t('newL'))}"></span>`:''}</button>`).join('')}</div>`:`<div class="card empty">${ic(I.bell,40)}<p>${esc(t('noAlerts'))}</p></div>`}</div>`}
function profileHTML(){const m=mine();const sp=Store.active().filter(r=>(r.supporters||[]).includes(me)).length;const th=LS.get('theme',null)||'sys';
 const inst=CF.isStandalone()?`<p class="muted sm" style="margin:0">${ic(I.check,16)} ${esc(t('installed'))}</p>`:CF.installEvt?`<button class="btn pri" data-a="install">${ic(I.download,20,'#fff')}${esc(t('install'))}</button>`:`<p class="muted sm" style="margin:0">${esc(t('iosInstall'))}</p>`;
 return `<div class="col"><h1 class="h1">${esc(t('profT'))}</h1>
 <div class="card col"><div class="row"><span class="ico" style="width:56px;height:56px;border-radius:28px;background:#1D4ED8;color:#fff">${ic(I.user,26)}</span><span><b style="font-size:18px">${esc(t('me'))}</b><br><span class="muted xs">${esc(maskPhone((LS.get('profile',{})||{}).phone))} · ${esc(t('district'))}</span></span></div>
 <div class="row" style="border-top:1px solid var(--line);padding-top:12px;text-align:center">${[[m.length,t('myStats')],[m.filter(r=>r.status==='resolved').length,t('myRes')],[sp,t('mySup')]].map(([v,l])=>`<span class="grow"><b style="font-size:22px">${v}</b><br><span class="muted xs">${esc(l)}</span></span>`).join('')}</div></div>
 <div class="card" style="padding:4px 14px"><div class="set"><b class="sm">${esc(t('lang'))}</b><div class="opts">${['kk','ru','en'].map(l=>`<button data-a="lang" data-l="${l}" aria-pressed="${CF.lang===l}">${{kk:'Қазақша',ru:'Русский',en:'English'}[l]}</button>`).join('')}</div></div>
 <div class="set"><b class="sm">${esc(t('theme'))}</b><div class="opts">${[['sys',t('thSys')],['light',t('thLight')],['dark',t('thDark')]].map(([k,l])=>`<button data-a="setTheme" data-v="${k}" aria-pressed="${th===k}">${esc(l)}</button>`).join('')}</div></div>
 <div class="set" style="flex-direction:row;align-items:center"><span class="grow"><b class="sm">${esc(t('pushL'))}</b><br><span class="muted xs">${esc(t('pushX'))}</span></span><button class="switch" role="switch" aria-checked="${LS.get('push',false)&&'Notification' in window&&Notification.permission==='granted'}" aria-label="${esc(t('pushL'))}" data-a="push"></button></div>
 <div class="set" style="flex-direction:row;align-items:center"><b class="sm grow">${esc(t('hideDef'))}</b><button class="switch" role="switch" aria-checked="${LS.get('hideDef',true)}" aria-label="${esc(t('hideDef'))}" data-a="hideDef"></button></div></div>
 ${inst}${banner()}<a class="link" href="dashboard.html">${ic(I.ext,18)}${esc(t('openDash'))}</a>
 <button class="btn" data-a="logout" style="color:var(--red)">${esc(t('logout'))}</button></div>`}
function flowHead(step){return `<div class="fhead"><button class="ibtn" data-a="back" aria-label="${esc(t('back'))}">${ic(I.back,20)}</button><b>${esc(t('newRep'))}</b><button class="ibtn" data-a="cancel" aria-label="${esc(t('close'))}">${ic(I.close,20)}</button></div>${step?`<p class="muted xs" style="margin:12px 0 0">${esc(t('stepOf',step,[t('sPhoto'),t('sPlace'),t('sType'),t('sDesc')][step-1]))}</p><div class="steps">${[1,2,3,4].map(i=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div>`:''}`}
function flowHTML(){const d=A.draft;
 if(A.screen==='rep1')return `<div class="col">${flowHead(1)}<h1 class="h1">${esc(t('photoT'))}</h1>
  <div class="drop">${d.photo?`<img src="${d.photo}" alt="${esc(t('photoAlt'))}">`:ic(I.cam,56)}</div>
  <div class="row"><label class="btn ${d.photo?'':'pri'}" for="cam" style="cursor:pointer">${ic(I.cam,20,d.photo?'currentColor':'#fff')}${esc(d.photo?t('changePhoto'):t('takePhoto'))}</label><label class="btn" for="gal" style="cursor:pointer;flex:none;width:auto" aria-label="${esc(t('fromGallery'))}" title="${esc(t('fromGallery'))}">${ic(I.img,20)}</label></div>
  <input id="cam" class="vh" type="file" accept="image/*" capture="environment"><input id="gal" class="vh" type="file" accept="image/*">
  ${d.photo?'':`<p class="muted sm" style="margin:0">${esc(t('photoHint'))}</p>`}
  <button class="btn ${d.photo?'pri':''}" data-a="go" data-s="rep2">${esc(t('next'))}</button></div>`;
 if(A.screen==='rep2')return `<div class="col">${flowHead(2)}<h1 class="h1">${esc(t('whereT'))}</h1>
  <div class="map pickmap" style="position:relative"><div id="m-pick" style="position:absolute;inset:0"></div><div class="crossdot"></div><svg class="crosshair" width="40" height="52" viewBox="0 0 70 90" aria-hidden="true"><path d="M35 2C17 2 3 16 3 34c0 24 32 54 32 54s32-30 32-54C67 16 53 2 35 2z" fill="#D4450C" stroke="#fff" stroke-width="4"/><circle cx="35" cy="33" r="12" fill="#fff"/></svg>
  <button class="mapbtn" style="bottom:12px" data-a="locPick" aria-label="${esc(t('myLoc'))}">${ic(I.locate,22)}</button></div>
  <p class="muted sm" style="margin:0" id="pickhint">${esc(t('moveMap'))}</p>
  <div class="card row"><span class="ico" style="background:var(--info)">${ic(I.pin)}</span><span class="grow"><b id="pickaddr">${esc(d.addr||t('addrLoading'))}</b><br><span class="muted xs" id="pickcoord">${d.lat!=null?d.lat.toFixed(5)+', '+d.lng.toFixed(5):''}</span></span></div>
  <button class="btn pri" data-a="loc">${esc(t('confirmPlace'))}</button></div>`;
 if(A.screen==='dup'){const ds=dupsOf(d);return `<div class="col">${flowHead(0)}<span class="ico" style="background:var(--info);width:52px;height:52px;border-radius:26px">${ic(I.people,26)}</span><h2 class="h2" style="font-size:22px">${esc(t('dupT'))}</h2>
  <p class="muted sm" style="margin:0">${esc(t('dupTx'))}</p>
  ${ds.map(({r,dd})=>`<div class="card col" style="gap:8px"><div class="row">${r.photo?`<img src="${r.photo}" alt="" style="width:56px;height:56px;border-radius:12px;object-fit:cover">`:`<span class="ico">${ic(CATP[r.cat])}</span>`}<span class="grow"><b>${esc(title(r))}</b><br><span class="muted xs">${esc(addr(r))} · ${esc(t('m',Math.round(dd)))} · ${esc(t('sup',r.supports))}</span></span></div>${chip(r.status)}<button class="btn pri" data-a="support" data-id="${esc(r.id)}">${esc(t('yesToo'))}</button></div>`).join('')}
  <button class="btn" data-a="go" data-s="rep3">${esc(t('noOther'))}</button></div>`}
 if(A.screen==='rep3')return `<div class="col">${flowHead(3)}<h1 class="h1">${esc(t('typeT'))}</h1>
  <div class="cats">${Object.keys(CATP).map(k=>`<button class="cat" data-a="cat" data-k="${k}" aria-pressed="${d.cat===k}"><span class="ico">${ic(CATP[k],20)}</span>${esc(catName(k))}</button>`).join('')}</div>
  <button class="btn pri" data-a="go" data-s="rep4" ${d.cat?'':'disabled'}>${esc(t('next'))}</button></div>`;
 if(A.screen==='rep4')return `<div class="col">${flowHead(4)}<h1 class="h1">${esc(t('checkT'))}</h1>
  <div class="info">${[[t('sPhoto'),d.photo?t('onePhoto'):t('noPhoto'),'rep1'],[t('sType'),catName(d.cat),'rep3'],[t('sPlace'),d.addr||t('noAddr'),'rep2']].map(([k,v,s])=>`<div style="align-items:center"><span><span class="muted xs">${esc(k)}</span><br><b style="font-size:15px">${esc(v)}</b></span><button class="link" data-a="go" data-s="${s}">${esc(t('change'))}</button></div>`).join('')}</div>
  <label for="desc" class="sm" style="font-weight:600">${esc(t('descL'))}</label><textarea id="desc" maxlength="500" placeholder="${esc(t('descPh'))}">${esc(d.desc)}</textarea>
  <div class="row"><span class="grow"><b>${esc(t('hideL'))}</b><br><span class="muted xs">${esc(t('hideTx'))}</span></span><button class="switch" role="switch" aria-checked="${d.hide}" aria-label="${esc(t('hideL'))}" data-a="hide"></button></div>
  <button class="btn pri" data-a="submit" ${A.busy?'disabled':''}>${esc(A.busy?t('sending'):t('send'))}</button></div>`;
 if(A.screen==='sent'){const r=Store.byId(A.justSent);return `<div class="col" style="text-align:center;align-items:center;padding-top:30px"><span style="width:88px;height:88px;border-radius:44px;background:var(--ok);display:grid;place-items:center">${ic(I.check,44,'#15803D',3)}</span><h1 class="h1">${esc(t('sentT'))}</h1><p class="muted" style="margin:0">${esc(t('sentTx',r?deptName(CATDEPT[r.cat]):''))}</p><span class="chip" style="background:var(--card);color:var(--ink);font-size:14px">${esc(t('cNo'))} ${esc(A.justSent)}</span>
  <div class="card" style="width:100%;text-align:left">${r?tlHTML(r):''}</div><button class="btn pri" data-a="open" data-id="${esc(A.justSent)}">${esc(t('track'))}</button><button class="btn" data-a="home">${esc(t('home'))}</button></div>`}
 if(A.screen==='supported'){const r=Store.byId(A.justSent);return `<div class="col" style="text-align:center;align-items:center;padding-top:40px"><span style="width:88px;height:88px;border-radius:44px;background:var(--info);display:grid;place-items:center">${ic(I.people,44)}</span><h1 class="h1">${esc(t('supT'))}</h1><p class="muted" style="margin:0">${esc(t('supTx',r?title(r):'',r?r.supports:''))}</p><button class="btn pri" data-a="open" data-id="${esc(A.justSent)}">${esc(t('seeRep'))}</button><button class="btn" data-a="home">${esc(t('home'))}</button></div>`}
 return ''}
function tlHTML(r){const idx=ORDER.indexOf(r.status);const when=s=>{const h=(r.history||[]).filter(x=>x.s===s).pop();return h?fmt(h.t):''};
 return `<div class="tl">${ORDER.map((s,i)=>{const done=i<idx||r.status==='resolved',cur=i===idx&&s!=='resolved';const sub=s==='assigned'&&r.dept&&i<=idx?deptName(r.dept)+' · '+when(s):i<=idx?when(s):s==='resolved'?t('photoWill'):'';
 return `<div><div class="mk"><span class="dot ${done?'done':cur?'cur':''}">${done?ic(I.check,12,'#fff',3.4):cur?ic(I.clock,12,'#0F172A',3):''}</span>${i<3?'<span class="ln"></span>':''}</div><div class="tx"><b style="${i>idx?'color:var(--muted)':''}">${esc(t('st')[s])}</b>${sub?`<br><span class="muted xs">${esc(sub)}</span>`:''}</div></div>`}).join('')}</div>`}
function detailHTML(r){if(!r)return `<div class="empty">${esc(t('notFound'))}</div>`;const own=r.author===me,sup=(r.supporters||[]).includes(me);const notes=(r.history||[]).filter(h=>h.by==='staff'&&!h.s);
 return `<div class="hero">${r.photo?`<img src="${r.photo}" alt="${esc(t('photoAlt'))}">`:`<div style="height:100%;display:grid;place-items:center">${ic(CATP[r.cat],64,'#DCE3EA',1.5)}</div>`}<button class="ibtn" data-a="back" aria-label="${esc(t('back'))}">${ic(I.back,20)}</button></div>
 <div class="sheet col"><div class="row" style="gap:8px">${chip(r.status)}<span class="muted xs">${esc(t('cNo'))} ${esc(r.id)}</span></div><h1 class="h1" style="font-size:24px">${esc(title(r))}</h1>
 <div class="row muted sm" style="gap:6px">${ic(I.pin,16)}${esc(addr(r))}</div>${r.desc?`<p style="margin:0">«${esc(r.desc)}»</p>`:''}
 <div class="map minimap" id="m-detail"></div><a class="link" href="https://2gis.kz/almaty?m=${r.lng}%2C${r.lat}%2F18" target="_blank" rel="noopener">${ic(I.ext,16)}${esc(t('openMaps'))} (2GIS)</a>
 <div class="info"><div><span class="muted">${esc(t('dept'))}</span><b>${esc(deptName(r.dept)||t('tbd'))}</b></div><div><span class="muted">${esc(t('deadline'))}</span><b>${esc(sd(r.deadline))}</b></div><div><span class="muted">${esc(t('supporters'))}</span><b>${esc(t('people',r.supports))}</b></div></div>
 ${!own&&r.status!=='resolved'?`<button class="btn ${sup?'':'pri'}" data-a="support" data-id="${esc(r.id)}" ${sup?'disabled':''}>${esc(sup?t('youSup'):t('meToo'))}</button>`:''}
 ${notes.map(h=>`<div class="card row" style="align-items:flex-start;background:var(--paper)"><span class="ico" style="background:#1D4ED8;color:#fff;width:36px;height:36px">${ic(I.msg,18)}</span><span><span class="muted xs">${esc(t('city'))} · ${esc(fmt(h.t))}</span><br>${esc(histText(h))}</span></div>`).join('')}
 ${r.afterPhoto?`<div class="ba">${r.photo?`<figure><img src="${r.photo}" alt="${esc(t('before'))}"><figcaption>${esc(t('before'))}</figcaption></figure>`:''}<figure><img src="${r.afterPhoto}" alt="${esc(t('after'))}"><figcaption>${esc(t('after'))}</figcaption></figure></div>`:''}
 <div class="card">${tlHTML(r)}</div>${r.status==='resolved'&&own?rateHTML(r):''}<div style="height:8px"></div></div>`}
function rateHTML(r){const v=r.rating||A.rate;return `<div class="ok col"><b>${esc(t('rateT'))}</b>${r.resolveNote?`<p class="sm" style="margin:0">${esc(t('svc'))}: «${esc(r.resolveNote)}»</p>`:''}
 <div class="stars">${[1,2,3,4,5].map(i=>`<button data-a="star" data-v="${i}" aria-label="${esc(t('star',i))}" ${r.rating?'disabled':''}><svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="${i<=v?'#F59E0B':'none'}" stroke="${i<=v?'#B26A00':'#9AA3AD'}" stroke-width="1.4" stroke-linejoin="round"/></svg></button>`).join('')}</div>
 ${r.rating?`<p class="sm" style="margin:0">${esc(t('thanks',r.rating))}</p>`:`<button class="btn pri" data-a="rate" data-id="${esc(r.id)}" ${v?'':'disabled'}>${esc(t('sendRate'))}</button>`}
 <button class="link" style="color:var(--red)" data-a="reopen" data-id="${esc(r.id)}">${ic(I.reopen,16,'#D4450C')}${esc(t('reopenQ'))}</button></div>`}

/* ---------- карталар ---------- */
let pickTimer=null;
function mounts(){
 CF.mountMap('m-home',(el,view)=>{const m=CF.makeMap(el,{zoomControl:false,center:view?view.c:(A.myPos?[A.myPos.lat,A.myPos.lng]:undefined),zoom:view?view.z:undefined});if(!m)return null;CF.markers(m,Store.active(),{onClick:id=>go({screen:'detail',detail:id})});if(A.myPos)L.circleMarker([A.myPos.lat,A.myPos.lng],{radius:7,color:'#fff',weight:3,fillColor:'#1D4ED8',fillOpacity:1}).addTo(m);return m});
 CF.mountMap('m-detail',(el)=>{const r=Store.byId(A.detail);if(!r)return null;const m=CF.makeMap(el,{center:[r.lat,r.lng],zoom:17,zoomControl:false,wheel:false});if(!m)return null;m.dragging.disable();CF.markers(m,[r],{sel:r.id});return m});
 CF.mountMap('m-pick',(el,view)=>{const d=A.draft;const m=CF.makeMap(el,{center:d.lat!=null?[d.lat,d.lng]:undefined,zoom:d.lat!=null?18:CF.CFG.zoom});if(!m)return null;CF.markers(m,Store.active().filter(r=>r.status!=='resolved'));
  const upd=()=>{const c=m.getCenter();d.lat=c.lat;d.lng=c.lng;d.addr=null;const pa=document.getElementById('pickaddr'),pc=document.getElementById('pickcoord');if(pa)pa.textContent=t('addrLoading');if(pc)pc.textContent=c.lat.toFixed(5)+', '+c.lng.toFixed(5);clearTimeout(pickTimer);pickTimer=setTimeout(async()=>{const s=await CF.reverseGeocode(c.lat,c.lng);if(d!==A.draft||d.lat!==c.lat)return;d.addr=s;const p=document.getElementById('pickaddr');if(p)p.textContent=s||t('noAddr')},700)};
  m.on('moveend',upd);if(d.lat==null){upd();locateTo(m)}else if(!d.addr)upd();return m});
 CF.unmountAll();}
async function locateTo(m){const hint=document.getElementById('pickhint');if(hint)hint.textContent=t('locating');try{const p=await CF.locate();A.myPos=p;if(m)m.setView([p.lat,p.lng],18);if(hint)hint.textContent=t('moveMap')}catch(e){if(hint)hint.textContent=e==='denied'?t('geoDenied'):t('geoErr')}}

/* ---------- рендер ---------- */
const DRAFT_SCREENS=['rep1','rep2','dup','rep3','rep4'];
function saveDraft(){try{LS.set('draft',A.draft&&DRAFT_SCREENS.includes(A.screen)?{d:A.draft,s:A.screen==='dup'?'rep2':A.screen}:null)}catch(e){}}
function render(){const sc=appEl.querySelector('.scr');const top=sc?sc.scrollTop:0;appEl.innerHTML=html();const ns=appEl.querySelector('.scr');if(ns&&A.keep)ns.scrollTop=top;A.keep=false;saveDraft();mounts()}
function go(o){Object.assign(A,o);render()}
function newDraft(){A.draft={photo:null,lat:null,lng:null,addr:null,cat:'',desc:'',hide:LS.get('hideDef',true)};A.screen='rep1'}
const back={rep1:'home',rep2:'rep1',dup:'rep2',rep3:'rep2',rep4:'rep3'};

appEl.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;
 switch(a){
 case 'toOnb':A.screen='onb';A.onb=0;break;
 case 'onbNext':A.onb=(A.onb||0)+1;break;
 case 'toLogin':LS.set('onb',true);A.screen='login';A.err='';break;
 case 'getCode':{const d=digits(A.phone);if(d.length!==10){A.err=t('badPhone');break}A.err='';A.code=String(1000+Math.floor(Math.random()*9000));A.codeAt=Date.now();A.codeIn='';A.screen='code';break}
 case 'verify':{if((A.codeIn||'')!==A.code){A.err=t('badCode');break}A.err='';LS.set('profile',{phone:digits(A.phone),at:Date.now()});A.screen='home';A.tab='map';resumeDraft();break}
 case 'logout':LS.set('profile',null);A.screen='login';A.phone='';break;
 case 'push':await togglePush();A.keep=true;break;
 case 'tab':A.tab=b.dataset.t;A.screen='home';break;
 case 'new':newDraft();break;
 case 'home':A.screen='home';A.tab='map';break;
 case 'cancel':A.screen='home';A.draft=null;break;
 case 'back':A.screen=A.screen==='detail'?'home':back[A.screen]||'home';break;
 case 'go':A.screen=b.dataset.s;break;
 case 'locHome':{try{const p=await CF.locate();A.myPos=p;A.keep=true;render();const nm=CF.maps['m-home'];if(nm)nm.setView([p.lat,p.lng],17)}catch(err){toast(err==='denied'?t('geoDenied'):t('geoErr'))}return}
 case 'locPick':locateTo(CF.maps['m-pick']);return;
 case 'loc':{const d=A.draft;if(d.lat==null)return;A.screen=dupsOf(d).length?'dup':'rep3';break}
 case 'cat':A.draft.cat=b.dataset.k;A.keep=true;break;
 case 'hide':A.draft.hide=!A.draft.hide;A.keep=true;break;
 case 'open':A.screen='detail';A.detail=id;A.rate=0;break;
 case 'star':A.rate=+b.dataset.v;A.keep=true;break;
 case 'lang':CF.setLang(b.dataset.l);break;
 case 'setTheme':CF.setTheme(b.dataset.v);break;
 case 'hideDef':LS.set('hideDef',!LS.get('hideDef',true));A.keep=true;break;
 case 'install':await CF.promptInstall();break;
 case 'submit':{if(A.busy)return;const d=A.draft,now=Date.now(),rid=newId();A.busy=true;render();
   const r={id:rid,cat:d.cat,desc:(d.desc||'').trim(),lat:d.lat,lng:d.lng,addr:d.addr||null,photo:d.photo,status:'received',prio:'mid',dept:'',deadline:now+5*864e5,createdAt:now,supports:1,supporters:[me],author:me,hide:d.hide,history:[{t:now,s:'received',k:d.photo?'h_sentP':'h_sent',p:{},by:'resident'}]};
   A.justSent=rid;A.draft=null;A.screen='sent';await Store.put(r);A.busy=false;break}
 case 'support':{const r=Store.byId(id);if(!r)return;if(!(r.supporters||[]).includes(me))await Store.change(id,c=>{c.supporters=(c.supporters||[]).concat([me]);c.supports=(c.supports||0)+1;hist(c,null,'h_support',{},'resident')});A.justSent=id;if(A.screen==='detail')A.keep=true;else{A.screen='supported';A.draft=null}break}
 case 'rate':await Store.change(id,c=>{c.rating=A.rate;hist(c,null,'h_rated',{n:A.rate},'resident')});A.keep=true;break;
 case 'reopen':await Store.change(id,c=>{c.status='received';c.rating=null;c.deadline=Date.now()+3*864e5;hist(c,'received','h_reopened',{},'resident')});toast(t('tReopened'));break;
 }
 render()});
appEl.addEventListener('input',e=>{const x=e.target;if(x.id==='desc'&&A.draft){A.draft.desc=x.value;saveDraft()}
 else if(x.id==='phone'){A.phone=digits(x.value);const f=fmtPhone(A.phone);if(x.value!==f){x.value=f}const er=document.getElementById('phoneErr');if(er)er.hidden=true}
 else if(x.id==='code'){x.value=x.value.replace(/\D/g,'').slice(0,4);A.codeIn=x.value;const er=document.getElementById('codeErr');if(er)er.hidden=true;if(A.codeIn.length===4&&A.codeIn===A.code){LS.set('profile',{phone:digits(A.phone),at:Date.now()});A.screen='home';A.tab='map';resumeDraft();render()}}});
appEl.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='phone')appEl.querySelector('[data-a=getCode]')?.click();if(e.key==='Enter'&&e.target.id==='code')appEl.querySelector('[data-a=verify]')?.click()});
setInterval(()=>{if(A.screen!=='code')return;const el=document.getElementById('resend');const left=Math.max(0,60-Math.floor((Date.now()-A.codeAt)/1000));if(el&&left)el.textContent=t('resendIn','0:'+String(left).padStart(2,'0'));else if(el&&!left){const c=document.getElementById('code');const v=c?c.value:'';render();const nc=document.getElementById('code');if(nc){nc.value=v}}},1000);
function resumeDraft(){const sv=LS.get('draft',null);if(sv&&sv.d){A.draft=sv.d;A.screen=sv.s||'rep1';setTimeout(()=>toast(t('draftBack')),300)}}
appEl.addEventListener('change',e=>{const x=e.target;if((x.id==='cam'||x.id==='gal')&&x.files&&x.files[0]){CF.shrink(x.files[0]).then(u=>{A.draft.photo=u;render()}).catch(()=>toast(t('tPhotoErr')))}});
window.addEventListener('cf-theme',()=>{});window.addEventListener('cf-install',()=>{if(A.tab==='profile')render()});

/* ---------- іске қосу ---------- */
if(!LS.get('onb',false))A.screen='splash';
else if(!LS.get('profile',null))A.screen='login';
else{resumeDraft();const m=location.hash.match(/^#r=([\w-]+)/);if(m){A.screen='detail';A.detail=m[1]}}
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.open){A.screen='detail';A.detail=e.data.open;render()}});
render();
/* Деректер өзгергенде экран жаңарады. Өтініш толтыру мен кіру экрандарында енгізілген мәтін жоғалмас үшін жаңартпаймыз. */
Store.init(({first})=>{notifyNew();if(!first&&(DRAFT_SCREENS.includes(A.screen)||AUTH.includes(A.screen)))return;A.keep=true;render()});
})();
