/* CityFix — staff panel (operator). Served from /staff/ */
(function(){
'use strict';
const {t,tp,Attempts,mmss,esc,ic,I,CATP,CATDEPT,DEPTS,STC,ORDER,ORDER_ALL,fmt,sd,sla,catName,title,deptName,addr,chip,histText,legend,Store,hist,dupsOf,toast,LS}=CF;
const topEl=document.getElementById('top'),dashEl=document.getElementById('dash'),drEl=document.getElementById('drawer');
const D={email:'',tab:'all',cat:'',q:'',mode:LS.get('dmode','list'),open:null,act:null,assign:null,txt:'',seeding:null,sel:new Set(),bulk:null,after:null};
const fresh=new Set();

/* ---------- staff authentication (DEMO ONLY) ----------
   The real product signs staff in with Firebase Authentication (signInWithEmailAndPassword) and
   checks the staff role on the server (custom claims + Firestore rules). A password stored in front-end
   code is NOT secure: the accounts below only make the demo flow work without a backend.
   Edit this object to add or change demo accounts. */
const STAFF_ACCOUNTS={
 'operator@cityfix.kz':{pass:'CityFix2026!',name:'Operator'}
};
const STAFF_MAX=5,STAFF_LOCK=15*60*1000; // 5 wrong passwords -> locked for 15 minutes
const DEMO_EMAIL='operator@cityfix.kz';
const session=()=>{try{return JSON.parse(sessionStorage.getItem('cf_staff'))}catch(e){return null}};
const staffKey=email=>'staff:'+String(email||'').trim().toLowerCase();
const EYE='<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
const EYE_OFF='<path d="M3 3l18 18M10.6 5.2A9.6 9.6 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6A16.8 16.8 0 0 0 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.4-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>';

function loginHTML(){
 return `<div class="loginwrap"><div class="logincard">
  <div><h1 style="font-size:26px;font-weight:800">${esc(t('sLoginT'))}</h1><p class="muted sm" style="margin:6px 0 0">${esc(t('sLoginX'))}</p></div>
  <form id="lform" class="col" novalidate>
   <label for="lemail" class="sm" style="font-weight:600">${esc(t('emailL'))}</label>
   <input id="lemail" class="fld" type="email" inputmode="email" autocomplete="username" aria-required="true" aria-describedby="lerr" value="${esc(D.email)}">
   <label for="lpass" class="sm" style="font-weight:600">${esc(t('passL'))}</label>
   <div class="pwrap"><input id="lpass" class="fld" type="password" autocomplete="current-password" aria-required="true" aria-describedby="lerr">
    <button type="button" class="eye" data-a="showpass" aria-pressed="false" aria-label="${esc(t('showPass'))}" title="${esc(t('showPass'))}">${ic(EYE,20)}</button></div>
   <p class="errtx" id="lerr" role="alert" hidden></p>
   <div class="lockbox" id="llock" hidden></div>
   <button class="btn pri" id="lsubmit" type="submit">${esc(t('signIn'))}</button>
  </form>
  <div class="demohint">${ic(I.msg,16)}<span><b>${esc(t('demoAcc'))}</b>${esc(t('demoAccX',DEMO_EMAIL,STAFF_ACCOUNTS[DEMO_EMAIL].pass))}</span></div>
 </div></div>`}
function setLoginErr(msg){const el=document.getElementById('lerr');if(el){el.textContent=msg||'';el.hidden=!msg}}
/* Lock banner + disabled controls for the typed email; called on typing and every second. Returns true when locked. */
function loginSync(){
 const em=document.getElementById('lemail');if(!em)return false;
 const st=Attempts.status(staffKey(em.value),STAFF_MAX);
 const box=document.getElementById('llock');
 if(box){
  if(st.locked&&!box.dataset.on){box.dataset.on='1';box.hidden=false;box.innerHTML=`<div role="alert"><b>${esc(t('staffLockT'))}</b><br><span class="sm">${esc(t('staffLockX'))}</span></div><span class="cd" id="lcd"></span>`}
  if(!st.locked&&box.dataset.on){delete box.dataset.on;box.hidden=true;box.innerHTML=''}
  const cd=document.getElementById('lcd');if(cd)cd.textContent=t('lockLeft',mmss(st.until-Date.now()))}
 ['lsubmit','lpass'].forEach(id=>{const el=document.getElementById(id);if(el)el.disabled=st.locked});
 return st.locked}
function doLogin(){
 const email=document.getElementById('lemail').value.trim().toLowerCase(),pass=document.getElementById('lpass').value;
 D.email=document.getElementById('lemail').value.trim();
 if(loginSync())return;
 if(!email||!pass){setLoginErr(t('staffBad'));return} // empty fields are not counted as attempts
 const acc=Object.prototype.hasOwnProperty.call(STAFF_ACCOUNTS,email)?STAFF_ACCOUNTS[email]:null;
 if(acc&&acc.pass===pass){
  Attempts.reset(staffKey(email));
  sessionStorage.setItem('cf_staff',JSON.stringify({email,name:acc.name,at:Date.now()}));
  D.email='';startPanel();return}
 const st=Attempts.fail(staffKey(email),STAFF_MAX,STAFF_LOCK);
 if(st.locked){setLoginErr('');loginSync();return}
 setLoginErr(t('staffBad')+'. '+tp('attLeft',st.left));
 const p=document.getElementById('lpass');p.value='';p.focus()}
function logout(){
 sessionStorage.removeItem('cf_staff');
 Object.assign(D,{open:null,act:null,bulk:null,after:null,txt:''});D.sel.clear();
 render()}

function topHTML(){
 const brand=`<div class="brand"><svg width="28" height="36" viewBox="0 0 70 90" aria-hidden="true"><path d="M35 2C17 2 3 16 3 34c0 24 32 54 32 54s32-30 32-54C67 16 53 2 35 2z" fill="#D4450C"/><circle cx="35" cy="33" r="13" fill="#1D4ED8"/><path d="M29 33l4 4 8-9" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>City<i>Fix</i></b><small title="${esc(t('dashTag'))}">${esc(t('dashTag'))}</small></div></div>`;
 const ctrl=`<div class="seg" role="group" aria-label="${esc(t('lang'))}">${CF.langSeg()}</div>${CF.themeBtn()}`;
 const ses=session();
 if(!ses)return brand+ctrl;
 const on=Store.mode==='firebase'&&Store.online;
 const live=Store.mode==='local'||on?t('liveOn',Store.active().length):Store.loaded?t('liveLost'):t('connecting');
 return brand+`<div class="live ${on||Store.mode==='local'?'':'off'}" title="${esc(live)}"><i></i><span>${esc(live)}</span></div>`+ctrl+
  `<span class="who" title="${esc(ses.email)} · ${esc(t('roleOp'))}">${ic(I.user,16,'#fff')}<span>${esc(ses.email)}</span></span><button class="logout" data-a="logout" title="${esc(t('staffLogout'))}">${esc(t('staffLogout'))}</button>`}

const SORT=['reopened','received','assigned','progress','resolved'];
function rows(){const q=D.q.trim().toLowerCase();return Store.active().filter(r=>(D.tab==='all'||r.status===D.tab)&&(!D.cat||r.cat===D.cat)&&(!q||(r.id+' '+title(r)+' '+addr(r)).toLowerCase().includes(q)))/* reopened reports first, then the usual workflow order */
.sort((a,b)=>SORT.indexOf(a.status)-SORT.indexOf(b.status)||a.deadline-b.deadline)}
function dashHTML(){if(!Store.loaded)return `<div class="skel" style="height:40px;width:40%"></div><div class="skel" style="height:110px"></div><div class="skel" style="height:360px"></div>`;
 const A=Store.active();const cnt=s=>A.filter(r=>r.status===s).length;
 const over=A.filter(r=>r.status!=='resolved'&&r.deadline<Date.now()).length;
 const res=A.filter(r=>r.status==='resolved'&&r.resolvedAt);const avg=res.length?res.reduce((s,r)=>s+(r.resolvedAt-r.createdAt),0)/res.length/864e5:0;
 const kp=(l,v,sub,c)=>`<div class="kpi"><span class="muted sm" title="${esc(l)}">${esc(l)}</span><b style="${c?'color:'+c:''}">${esc(v)}</b><span class="muted xs" title="${esc(sub)}" style="${c?'color:'+c:''}">${esc(sub)}</span></div>`;
 const cc={};A.forEach(r=>cc[r.cat]=(cc[r.cat]||0)+1);const ct=Object.entries(cc).sort((a,b)=>b[1]-a[1]).slice(0,4);const mx=ct.length?ct[0][1]:1;
 const tabs=[['all',t('all'),A.length],...ORDER_ALL.map(s=>[s,t('st')[s],cnt(s)])];
 const emptyAll=!Store.list.length;
 return `<div><h1 style="font-size:30px;font-weight:800">${esc(t('reports'))}</h1><span class="muted ell">${esc(t('district'))} · ${esc(t('opPanel'))}</span></div>
 <div class="kpis">${kp(t('kNew'),cnt('received'),t('kNewS'))}${kp(t('kReopen'),cnt('reopened'),t('kReopenS'),cnt('reopened')?'var(--err)':'')}${kp(t('kWork'),cnt('assigned')+cnt('progress'),t('kWorkS'))}${kp(t('kOver'),over,over?t('kOverS'):t('kOverOk'),over?'var(--red)':'')}${kp(t('kAvg'),res.length?t('dShort',avg.toFixed(1).replace('.',CF.lang==='en'?'.':',')):'—',t('kAvgS',res.length))}</div>
 ${ct.length?`<div class="bars" aria-label="${esc(t('byCat'))}">${ct.map(([c,n])=>`<div class="bar"><span>${esc(catName(c))}</span><b>${n}</b><span class="tr"><i style="width:${Math.round(n/mx*100)}%"></i></span></div>`).join('')}</div>`:''}
 <div class="tools">${tabs.map(([k,l,n])=>`<button class="pill" data-a="dtab" data-t="${k}" aria-pressed="${D.tab===k}" title="${esc(l)}"><span class="pl">${esc(l)}</span><span class="pn">${n}</span></button>`).join('')}</div>
 <div class="tools"><label class="vh" for="dcat">${esc(t('cat'))}</label><select id="dcat"><option value="">${esc(t('allCat'))}</option>${Object.keys(CATP).map(k=>`<option value="${k}" ${D.cat===k?'selected':''}>${esc(catName(k))}</option>`).join('')}</select>
 <label class="vh" for="dq">${esc(t('search'))}</label><input id="dq" type="search" placeholder="${esc(t('search'))}" value="${esc(D.q)}">
 <div class="opts"><button data-a="mode" data-v="list" aria-pressed="${D.mode==='list'}">${esc(t('list'))}</button><button data-a="mode" data-v="map" aria-pressed="${D.mode==='map'}">${esc(t('tMap'))}</button></div></div>
 ${emptyAll?`<div class="card empty"><p>${esc(t('empty'))}</p><button class="btn pri sm" data-a="seed" ${D.seeding?'disabled':''}>${esc(D.seeding?t('seeding',D.seeding[0],D.seeding[1]):t('seed'))}</button></div>`:
 D.mode==='map'?`<div class="map dmap" id="m-dash"></div><div style="margin-top:10px">${legend()}</div>`:`<div id="bulk">${bulkHTML()}</div><div class="tbl" id="tbl">${tableHTML()}</div>`}`}
function bulkHTML(){const n=D.sel.size;if(!n)return '';return `<div class="bulkbar" role="region" aria-label="${esc(t('selected',n))}"><b>${esc(t('selected',n))}</b><span class="grow"></span><button class="btn sm" data-a="clearsel">${esc(t('clearSel'))}</button><button class="btn pri sm" data-a="bulk">${esc(t('bulkAssign'))}</button></div>`}
function refreshTable(){const tb=document.getElementById('tbl');if(tb)tb.innerHTML=tableHTML();const bb=document.getElementById('bulk');if(bb)bb.innerHTML=bulkHTML()}
function tableHTML(){
 const rs=rows();if(!rs.length)return `<div class="empty">${esc(t('noRows'))}</div>`;
 const selectable=rs.filter(r=>r.status!=='resolved');const allOn=selectable.length&&selectable.every(r=>D.sel.has(r.id));
 const th=k=>`<th title="${esc(t(k))}">${esc(t(k))}</th>`;
 // fixed column widths (table-layout:fixed) so the table looks the same in every language
 return `<table class="stack"><colgroup><col style="width:48px"><col style="width:150px"><col><col style="width:110px"><col style="width:110px"><col style="width:190px"><col style="width:184px"></colgroup>
 <thead><tr><th class="cbc"><input type="checkbox" class="cb" data-a="selall" aria-label="${esc(t('selAll'))}" ${allOn?'checked':''}></th>${th('cNo')}${th('cIssue')}${th('cPrio')}${th('cSup')}${th('cSla')}${th('cStatus')}</tr></thead><tbody>${rs.map(r=>{
  const s=sla(r),dn=dupsOf(r).length,ti=title(r),ad=addr(r),pr=t('pr')[r.prio];
  return `<tr data-a="open" data-id="${esc(r.id)}" class="${fresh.has(r.id)?'new':''}" tabindex="0">
  <td data-l="" class="cbc">${r.status!=='resolved'?`<input type="checkbox" class="cb" data-a="sel" data-id="${esc(r.id)}" aria-label="${esc(r.id)}" ${D.sel.has(r.id)?'checked':''}>`:''}</td>
  <td data-l="${esc(t('cNo'))}" class="nw" title="${esc(r.id)}">${esc(r.id)}</td>
  <td data-l="${esc(t('cIssue'))}" title="${esc(ti+' · '+ad)}"><span class="icell">${r.photo?`<img class="thumb" src="${r.photo}" alt="">`:`<span class="thumb">${ic(CATP[r.cat],20)}</span>`}<span><span class="trow"><b>${esc(ti)}</b>${dn?`<span class="dupb">${ic(I.copy,11,'#D4450C',2.6)}${esc(t('dup',dn))}</span>`:''}</span><span class="muted xs ell">${esc(ad)}</span></span></span></td>
  <td data-l="${esc(t('cPrio'))}" class="nw ${r.prio==='high'?'over':''}" title="${esc(pr)}">${esc(pr)}</td>
  <td data-l="${esc(t('cSup'))}" class="num">${r.supports}</td>
  <td data-l="${esc(t('cSla'))}" class="nw ${s.k==='over'?'over':s.k==='today'?'today':'muted'}" title="${esc(s.t)}">${esc(s.t)}</td>
  <td data-l="${esc(t('cStatus'))}" class="cw" title="${esc(t('st')[r.status])}">${chip(r.status)}</td></tr>`}).join('')}</tbody></table>`}
function bulkDrawerHTML(){const a=D.bulk;const n=D.sel.size;return `<div class="scrim" data-a="close"></div><aside class="drawer" aria-label="${esc(t('bulkAssign'))}"><div class="fhead"><h2 style="font-size:24px;font-weight:800">${esc(t('bulkAssign'))}</h2><button class="ibtn" data-a="close" aria-label="${esc(t('close'))}">${ic(I.close,20)}</button></div><span class="muted">${esc(t('selected',n))}: ${[...D.sel].map(esc).join(', ')}</span>
 <b>${esc(t('deptL'))}</b>${['auto',...DEPTS].map(dp=>`<button class="opt" data-a="bdept" data-v="${dp}" aria-pressed="${a.dept===dp}"><span class="radio"></span><span class="grow" title="${esc(dp==='auto'?t('deptAuto'):deptName(dp))}">${esc(dp==='auto'?t('deptAuto'):deptName(dp))}</span></button>`).join('')}
 <b>${esc(t('prio'))}</b><div class="opts">${['high','mid','low'].map(k=>`<button data-a="bprio" data-v="${k}" aria-pressed="${a.prio===k}">${esc(t('pr')[k])}</button>`).join('')}</div>
 <b>${esc(t('dueIn'))}</b><div class="opts">${[1,3,5,7].map(x=>`<button data-a="bdays" data-v="${x}" aria-pressed="${a.days===x}">${esc(t('days',x))}</button>`).join('')}</div>
 <div class="row"><button class="btn sm" data-a="close">${esc(t('cancel'))}</button><button class="btn pri sm grow" data-a="dobulk">${esc(t('assign'))} (${n})</button></div></aside>`}
function drawerHTML(r){if(!r)return '';const s=sla(r);const dups=dupsOf(r);let act='';
 if(D.act==='assign'){const a=D.assign;act=`<div class="col"><b>${esc(t('deptL'))}</b>${DEPTS.map(dp=>`<button class="opt" data-a="adept" data-v="${dp}" aria-pressed="${a.dept===dp}"><span class="radio"></span><span class="grow">${esc(deptName(dp))}</span>${dp===CATDEPT[r.cat]?`<span class="chip" style="background:var(--ok);color:var(--green)">${esc(t('byCatRec'))}</span>`:''}</button>`).join('')}
  <b>${esc(t('prio'))}</b><div class="opts">${['high','mid','low'].map(k=>`<button data-a="aprio" data-v="${k}" aria-pressed="${a.prio===k}">${esc(t('pr')[k])}</button>`).join('')}</div>
  <b>${esc(t('dueIn'))}</b><div class="opts">${[1,3,5,7].map(n=>`<button data-a="adays" data-v="${n}" aria-pressed="${a.days===n}">${esc(t('days',n))}</button>`).join('')}</div>
  <div class="row"><button class="btn sm" data-a="act" data-m="">${esc(t('cancel'))}</button><button class="btn pri sm grow" data-a="doassign" data-id="${esc(r.id)}">${esc(t('assign'))}</button></div></div>`}
 else if(D.act==='resolve'||D.act==='note'){act=`<div class="col">${D.act==='resolve'?`<b>${esc(t('afterL'))}</b><label class="afterbox" for="dafter">${D.after?`<img src="${D.after}" alt="${esc(t('after'))}">`:`<span>${ic(I.cam,28)}<br>${esc(t('afterAdd'))}</span>`}</label><input id="dafter" class="vh" type="file" accept="image/*" capture="environment">${D.after?'':`<span class="muted xs">${esc(t('afterReq'))}</span>`}`:`<b>${esc(t('tplL'))}</b><div class="row" style="flex-wrap:wrap;gap:8px">${['tpl1','tpl2','tpl3'].map(k=>`<button class="pill tpl" data-a="tpl" data-v="${k}" aria-pressed="${D.txt===t(k)}" title="${esc(t(k))}"><span class="pl">${esc(t(k))}</span></button>`).join('')}</div>`}<label for="dtxt"><b>${esc(D.act==='resolve'?t('whatDone'):t('msgRes'))}</b></label><textarea id="dtxt" placeholder="${esc(D.act==='resolve'?t('resPh'):t('notePh'))}">${esc(D.txt)}</textarea><div class="row"><button class="btn sm" data-a="act" data-m="">${esc(t('cancel'))}</button><button class="btn pri sm grow" data-a="${D.act==='resolve'?'doresolve':'donote'}" data-id="${esc(r.id)}" ${D.act==='resolve'&&!D.after?'disabled':''}>${esc(D.act==='resolve'?t('markRes'):t('sendMsg'))}</button></div></div>`}
 else{const main=r.status==='received'||r.status==='reopened'?['act','assign',t('assign')]:r.status==='assigned'?['start','',t('start')]:r.status==='progress'?['act','resolve',t('markRes')]:null;
  act=`<div class="col">${main?`<button class="btn pri" data-a="${main[0]}" data-m="${main[1]}" data-id="${esc(r.id)}">${esc(main[2])}</button>`:''}<button class="btn" data-a="act" data-m="note">${ic(I.msg,18)}${esc(t('writeRes'))}</button></div>`}
 return `<div class="scrim" data-a="close"></div><aside class="drawer" aria-label="${esc(t('cIssue'))}"><div class="fhead"><span class="row" style="gap:8px">${chip(r.status)}<span class="muted xs">${esc(t('cNo'))} ${esc(r.id)}</span></span><button class="ibtn" data-a="close" aria-label="${esc(t('close'))}">${ic(I.close,20)}</button></div>
 <h2 style="font-size:24px;font-weight:800">${esc(title(r))}</h2>
 ${r.photo?`<img class="photo" src="${r.photo}" alt="${esc(t('photoAlt'))}">`:''}
 ${r.desc?`<p style="margin:0">«${esc(r.desc)}»</p>`:''}
 <div class="info"><div><span class="muted">${esc(t('addr'))}</span><b>${esc(addr(r))}</b></div><div><span class="muted">${esc(t('cat'))}</span><b>${esc(catName(r.cat))}</b></div><div><span class="muted">${esc(t('resident'))}</span><b>${esc(r.authorName?r.authorName+(r.hide?' · '+t('hiddenShort'):''):r.hide?t('hidden'):t('registered'))}</b></div><div><span class="muted">${esc(t('dept'))}</span><b>${esc(deptName(r.dept)||'—')}</b></div><div><span class="muted">${esc(t('due'))}</span><b class="${s.k==='over'?'over':''}">${esc(s.t)}</b></div><div><span class="muted">${esc(t('cSup'))}</span><b>${r.supports}</b></div></div>
 ${act}
 <div class="map" style="height:220px" id="m-drawer"></div><a class="link" href="https://2gis.kz/almaty?m=${r.lng}%2C${r.lat}%2F18" target="_blank" rel="noopener">${ic(I.ext,16)}${esc(t('openMaps'))} (2GIS)</a>
 ${dups.length?`<b>${esc(t('dups',dups.length))}</b>${dups.map(({r:o,dd})=>`<div class="card row" style="background:var(--paper)"><span class="grow"><b class="sm">${esc(title(o))}</b><br><span class="muted xs">${esc(o.id)} · ${esc(t('m',Math.round(dd)))} · ${esc(tp('sup',o.supports))}</span></span><button class="btn sm" data-a="merge" data-id="${esc(o.id)}" data-into="${esc(r.id)}">${esc(t('merge'))}</button></div>`).join('')}`:''}
 <b>${esc(t('activity'))}</b><div class="col" style="gap:8px">${(()=>{const hs=r.history||[],lastRes=hs.map(x=>x.s).lastIndexOf('resolved');return hs.map((h,i)=>({h,i})).reverse().map(({h,i})=>{const ph=(h.p&&h.p.afterPhoto)||(i===lastRes?r.afterPhoto:''); // after photo: moved into history on reopen
 return `<div class="row" style="align-items:flex-start;gap:10px"><span style="width:10px;height:10px;border-radius:5px;margin-top:6px;flex:none;background:${h.s?STC[h.s]:'var(--accent)'}"></span><span class="sm">${esc(histText(h))}<br><span class="muted xs">${esc(fmt(h.t))}</span>${h.s==='resolved'&&ph?`<button type="button" class="hthumb" data-zoom><img src="${esc(ph)}" alt="${esc(t('after'))}"></button>`:''}</span></div>`}).join('')})()}</div></aside>`}

function mounts(){
 CF.mountMap('m-dash',(el,view)=>{const list=rows();const m=CF.makeMap(el,{center:view?view.c:undefined,zoom:view?view.z:undefined});if(!m)return null;CF.markers(m,list,{sel:D.open,onClick:id=>openR(id)});if(!view&&list.length){try{m.fitBounds(L.latLngBounds(list.map(r=>[r.lat,r.lng])).pad(.15),{maxZoom:16})}catch(e){}}return m});
 CF.mountMap('m-drawer',(el)=>{const r=Store.byId(D.open);if(!r)return null;const m=CF.makeMap(el,{center:[r.lat,r.lng],zoom:17,wheel:false});if(!m)return null;CF.markers(m,Store.active(),{sel:r.id,onClick:id=>openR(id)});return m});
 CF.unmountAll()}
function render(){document.title='CityFix · '+t('dashTag');topEl.innerHTML=topHTML();
 if(!session()){dashEl.innerHTML=loginHTML();drEl.innerHTML='';loginSync();return}
 const f=document.activeElement&&document.activeElement.id;const sel=f==='dq'?document.activeElement.selectionStart:null;
 dashEl.innerHTML=dashHTML();renderDrawer(false);
 if(f==='dq'){const q=document.getElementById('dq');if(q){q.focus();try{q.setSelectionRange(sel,sel)}catch(e){}}}mounts()}
function renderDrawer(mount=true){const dr=drEl.querySelector('.drawer');const st=dr?dr.scrollTop:0;drEl.innerHTML=D.bulk?bulkDrawerHTML():D.open?drawerHTML(Store.byId(D.open)):'';const nd=drEl.querySelector('.drawer');if(nd)nd.scrollTop=st;if(mount)mounts()}
function openR(id){D.open=id;D.act=null;D.txt='';D.after=null;fresh.delete(id);render();const c=drEl.querySelector('.drawer [data-a=close]');if(c)c.focus()}

/* ---------- үлгі деректер ---------- */
async function seed(){const C=CF.CFG.center||[43.2275,76.902],now=Date.now(),Dd=864e5,H=36e5;
 const S=[
  ['light',.0040,.0050,'progress','mid',now+4*H,now-3*Dd,8,'Аялдаманың жанындағы шам бір аптадан бері жанбайды, кешке өте қараңғы.'],
  ['green',-.0030,.0090,'assigned','high',now-Dd,now-6*Dd,14,'Үлкен терек жолға қарай қисайып тұр, балалар жанынан өтеді.'],
  ['water',-.0060,-.0010,'received','high',now-3*H,now-5*Dd-3*H,6,'Тротуарға су ағып, мұз қатып қалды.'],
  ['play',.0012,-.0062,'assigned','low',now+6*Dd,now-7*Dd,5,'Әткеншектің шынжыры үзілген.'],
  ['trash',.0022,.0031,'progress','mid',now+2*Dd,now-2*Dd,12,'Контейнерлер үш күннен бері шығарылмаған.'],
  ['snow',.0055,-.0035,'progress','high',now+5*H,now-Dd,9,'Мектеп жанындағы тротуар тайғақ, адамдар құлап жатыр.'],
  ['trash',-.0045,.0060,'resolved','low',now-2*Dd,now-6*Dd,4,'Аула ішіндегі контейнерлер толып кеткен.'],
  ['road',.0003,.0004,'received','mid',now+4*Dd,now-Dd,1,'Жаяу жүргінші өткелінің алдында терең шұңқыр.']];
 D.seeding=[0,S.length];render();
 for(let i=0;i<S.length;i++){const [cat,dl,dg,st,prio,deadline,created,sup,desc]=S[i];const lat=C[0]+dl,lng=C[1]+dg;const dept=st==='received'?'':CATDEPT[cat];
  const h=[{t:created,s:'received',k:'h_sent',p:{},by:'resident'}];if(st!=='received')h.push({t:created+0.4*Dd,s:'assigned',k:'h_assigned',p:{dept,due:deadline},by:'staff'});if(st==='progress'||st==='resolved')h.push({t:Math.min(now-2*H,created+Dd),s:'progress',k:'h_started',p:{},by:'staff'});
  const r={id:'CF-26-'+String(30000+i*137).padStart(5,'0')+i,cat,desc,lat,lng,addr:await CF.reverseGeocode(lat,lng),photo:null,status:st,prio,dept,deadline,createdAt:created,supports:sup,supporters:[],author:'seed',hide:false,history:h};
  if(st==='resolved'){r.resolvedAt=now-3*Dd;r.resolveNote='Қоқыс шығарылды, контейнерлер жаңасына ауыстырылды';r.rating=5;h.push({t:r.resolvedAt,s:'resolved',k:'h_resolved',p:{note:r.resolveNote},by:'staff'})}
  await Store.put(r);D.seeding=[i+1,S.length];render()}
 D.seeding=null;render()}

/* ---------- оқиғалар ---------- */
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;
 switch(a){
 case 'lang':CF.setLang(b.dataset.l);break;
 case 'logout':logout();return;
 case 'showpass':{const p=document.getElementById('lpass'),show=p.type==='password';p.type=show?'text':'password';const lab=t(show?'hidePass':'showPass');b.setAttribute('aria-pressed',String(show));b.setAttribute('aria-label',lab);b.title=lab;b.innerHTML=ic(show?EYE_OFF:EYE,20);return}
 case 'theme':CF.setTheme(CF.isDark()?'light':'dark');break;
 case 'dtab':D.tab=b.dataset.t;break;
 case 'mode':D.mode=b.dataset.v;LS.set('dmode',D.mode);break;
 case 'seed':seed();return;
 case 'open':openR(id);return;
 case 'sel':{e.stopPropagation();D.sel.has(id)?D.sel.delete(id):D.sel.add(id);refreshTable();return}
 case 'selall':{const sel=rows().filter(r=>r.status!=='resolved');const on=sel.every(r=>D.sel.has(r.id));sel.forEach(r=>on?D.sel.delete(r.id):D.sel.add(r.id));refreshTable();return}
 case 'clearsel':D.sel.clear();refreshTable();return;
 case 'bulk':D.bulk={dept:'auto',prio:'mid',days:3};renderDrawer();return;
 case 'bdept':D.bulk.dept=b.dataset.v;renderDrawer();return;
 case 'bprio':D.bulk.prio=b.dataset.v;renderDrawer();return;
 case 'bdays':D.bulk.days=+b.dataset.v;renderDrawer();return;
 case 'dobulk':{const x=D.bulk,ids=[...D.sel];D.bulk=null;for(const i of ids){await Store.change(i,c=>{const dp=x.dept==='auto'?CATDEPT[c.cat]:x.dept;c.status='assigned';c.dept=dp;c.prio=x.prio;c.deadline=Date.now()+x.days*864e5;hist(c,'assigned','h_assigned',{dept:dp,due:c.deadline},'staff')})}D.sel.clear();toast(t('bulkDone',ids.length));break}
 case 'tpl':D.txt=t(b.dataset.v);renderDrawer();return;
 case 'close':D.open=null;D.act=null;D.bulk=null;D.after=null;break;
 case 'act':{D.act=b.dataset.m||null;D.txt='';D.after=null;if(D.act==='assign'){const r=Store.byId(D.open);D.assign={dept:CATDEPT[r.cat],prio:r.prio||'mid',days:3}}renderDrawer();return}
 case 'adept':D.assign.dept=b.dataset.v;renderDrawer();return;
 case 'aprio':D.assign.prio=b.dataset.v;renderDrawer();return;
 case 'adays':D.assign.days=+b.dataset.v;renderDrawer();return;
 case 'doassign':{const x=D.assign;D.act=null;await Store.change(id,c=>{c.status='assigned';c.dept=x.dept;c.prio=x.prio;c.deadline=Date.now()+x.days*864e5;hist(c,'assigned','h_assigned',{dept:x.dept,due:c.deadline},'staff')});toast(t('tAssigned'));break}
 case 'start':await Store.change(id,c=>{c.status='progress';hist(c,'progress','h_started',{},'staff')});toast(t('tStarted'));break;
 case 'doresolve':{if(!D.after){toast(t('afterReq'));return}const x=D.txt.trim(),ph=D.after;D.act=null;D.after=null;await Store.change(id,c=>{c.status='resolved';c.resolvedAt=Date.now();c.resolveNote=x;c.afterPhoto=ph;hist(c,'resolved','h_resolved',{note:x},'staff')});toast(t('tResolved'));break}
 case 'donote':{const x=D.txt.trim();if(!x)return;D.act=null;await Store.change(id,c=>hist(c,null,'h_note',{text:x},'staff'));toast(t('tMsg'));break}
 case 'merge':{const from=Store.byId(id),into=b.dataset.into;if(!from)return;await Store.change(into,c=>{c.supporters=[...new Set([...(c.supporters||[]),...(from.supporters||[])])];c.supports=(c.supports||0)+(from.supports||1);hist(c,null,'h_mergedIn',{id:from.id},'staff')});await Store.change(id,c=>{c.mergedInto=into;hist(c,null,'h_mergedTo',{id:into},'staff')});toast(t('tMerged'));break}
 default:return}
 render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(D.open||D.bulk)){D.open=null;D.act=null;D.bulk=null;render();return}if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('tr[data-a]')){e.preventDefault();e.target.click()}});
document.addEventListener('submit',e=>{if(e.target.id==='lform'){e.preventDefault();doLogin()}});
document.addEventListener('input',e=>{const x=e.target;if(x.id==='lemail'){D.email=x.value;setLoginErr('');loginSync()}else if(x.id==='dtxt')D.txt=x.value;else if(x.id==='dq'){D.q=x.value;const tb=document.getElementById('tbl');if(tb)tb.innerHTML=tableHTML();else render()}});
document.addEventListener('change',e=>{if(e.target.id==='dcat'){D.cat=e.target.value;render()}else if(e.target.id==='dafter'&&e.target.files&&e.target.files[0]){CF.shrink(e.target.files[0]).then(u=>{D.after=u;renderDrawer()}).catch(()=>toast(t('tPhotoErr')))}});
window.addEventListener('cf-theme',render);

/* ---------- start ---------- */
let started=false;
function startPanel(){
 render();
 if(started)return;
 started=true;
 Store.init(({first,added,reopened})=>{
  if(!session())return;
  if(!first){
   added.forEach(r=>{fresh.add(r.id);if(r.author!=='seed')toast(t('tNew',title(r)+' · '+addr(r)))});
   (reopened||[]).forEach(r=>{fresh.add(r.id);toast(t('tReopenedNew',r.id+' · '+title(r)))})}
  if((D.act&&D.open)||D.bulk){topEl.innerHTML=topHTML();return}
  [...D.sel].forEach(i=>{const r=Store.byId(i);if(!r||r.status==='resolved')D.sel.delete(i)});render()})}
if(session())startPanel();else render();
setInterval(()=>{if(!session()){loginSync();return}if(!D.open&&D.mode==='list'){const tb=document.getElementById('tbl');if(tb)tb.innerHTML=tableHTML()}},60000);
})();
