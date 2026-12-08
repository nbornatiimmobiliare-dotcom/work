/* Work App — archivio comune su Supabase, cifrato.
   Modalità "web": app indipendente (accesso con email e password, chiamate dirette).
   Modalità "claude": app dentro Claude (passa dal connettore Supabase).
   I dati partono già cifrati con la tua chiave; la chiave è nell'archivio solo chiusa con la tua password. */
(function(){
'use strict';
if(window.WKSYNC){if(window.WKSYNC.rinfresca)window.WKSYNC.rinfresca();return;}
var SB='https://fpoyzadfiklmtimgqoyh.supabase.co',KEY='sb_publishable_XLKWqKIs-VKvZxmyrRI3ag_cJDicGLE',PID='fpoyzadfiklmtimgqoyh';
var MODE=window.WK_MODE||'web',PFX=window.WK_PREFIX||[];
var SKIP=/^(wk-sb-|wk-sync-)|-t$|^workapp-cal-vista$|^lz(Rate|Voice)$|^wk-tema$|^wk-cerca$/;
var PLAIN=/^(wk-push-|wk-chiave)/;   /* restano in chiaro: iscrizioni alle notifiche, agenda dei promemoria, chiave chiusa */
var ENC='enc1:',DEL='\u0000eliminato',KW='wk-chiave-w',KL='wk-chiave';
var LS;try{LS=window.localStorage;LS.getItem('x');}catch(e){return;}
var P=Storage.prototype,oSet=P.setItem,oRem=P.removeItem,oGet=P.getItem;
function rd(k,d){try{var v=JSON.parse(oGet.call(LS,k)||'null');return v==null?d:v;}catch(e){return d;}}
function wr(k,v){try{oSet.call(LS,k,JSON.stringify(v));}catch(e){}}
var meta=rd('wk-sync-meta',{}),dirty=rd('wk-sync-dirty',{}),since=rd('wk-sync-since','1970-01-01T00:00:00Z');
function save(){wr('wk-sync-meta',meta);wr('wk-sync-dirty',dirty);}
function mine(k){if(k===KL||k===KW)return true;if(!PFX.length)return true;for(var i=0;i<PFX.length;i++)if(k.indexOf(PFX[i])===0)return true;return false;}
function ok(k){return typeof k==='string'&&k!==KL&&k!==KW&&!SKIP.test(k)&&(MODE==='web'||mine(k));}
var tm=null;function sched(){clearTimeout(tm);tm=setTimeout(push,1500);}
function mark(k,t){meta[k]=t;dirty[k]=t;save();stato(st==='off'?'off':'wait');sched();}
/* cestino: quello che elimini resta 30 giorni (chiavi 'wk-cestino:<dati>') */
var CEST=/^(crm-immo-v1$|workapp-cal$|workapp-note$|radar-v2$|piva-|aziende-|valutazioni-|compila-incarico-v1$)/;
function cLab(o){if(!o||typeof o!=='object')return'Elemento';var v=o.v&&typeof o.v==='object'?o.v:{};var c=[[o.name,o.surname].filter(Boolean).join(' '),o.t,o.ind,o.desc,v.L_nome,o.titolo,o.title,o.nome,o.rs,o.ragione,o.addr];for(var i=0;i<c.length;i++)if(c[i]&&String(c[i]).trim())return String(c[i]).trim().slice(0,90);return'Elemento';}
function cIds(a){var m={};if(Array.isArray(a))a.forEach(function(x){if(x&&typeof x==='object'&&x.id!=null)m[String(x.id)]=x;});return m;}
function cMap(o){if(!o||typeof o!=='object'||Array.isArray(o))return null;var ks=Object.keys(o);if(!ks.length)return null;for(var i=0;i<ks.length;i++){var x=o[ks[i]];if(!x||typeof x!=='object'||Array.isArray(x)||x.id==null)return null;}return o;}
function cestino(k,ov,nv){if(!CEST.test(k)||!ov||!nv)return;var c0=ov.charAt(0);if(c0!=='['&&c0!=='{')return;var A,B;try{A=JSON.parse(ov);B=JSON.parse(nv);}catch(e){return;}
  var tolti=[];function diff(a,b,p){if(Array.isArray(a)){var ma=cIds(a),mb=cIds(b||[]);Object.keys(ma).forEach(function(id){if(!(id in mb))tolti.push({p:p,m:0,item:ma[id]});});return;}
    var x=cMap(a);if(x){var y=b&&typeof b==='object'?b:{};Object.keys(x).forEach(function(id){if(!(id in y))tolti.push({p:p,m:1,item:x[id]});});}}
  if(Array.isArray(A))diff(A,B,'');else if(A&&typeof A==='object'){Object.keys(A).forEach(function(q){if(B&&typeof B==='object'&&!Array.isArray(B))diff(A[q],B[q],q);});}
  if(!tolti.length||tolti.length>50)return;var ck='wk-cestino:'+k,L=rd(ck,[]),now=Date.now();if(!Array.isArray(L))L=[];
  tolti.forEach(function(r){var sz=0;try{sz=JSON.stringify(r.item).length;}catch(e){return;}if(sz>300000)return;L.unshift({id:now.toString(36)+Math.random().toString(36).slice(2,6),k:k,p:r.p,m:r.m,l:cLab(r.item),t:now,item:r.item});});
  L=L.filter(function(r){return now-r.t<30*864e5;}).slice(0,100);try{P.setItem.call(LS,ck,JSON.stringify(L));}catch(e){}}
P.setItem=function(k,v){var me=this===LS,old=me?oGet.call(LS,k):null;oSet.call(this,k,v);if(me&&ok(k)&&old!==String(v)){mark(k,Date.now());if(old&&typeof k==='string'&&k.indexOf('wk-')!==0){try{cestino(k,old,String(v));}catch(e){}}}};
P.removeItem=function(k){var me=this===LS,had=me&&oGet.call(LS,k)!=null;oRem.call(this,k);if(me&&had&&ok(k))mark(k,Date.now());};

/* ---------- cifratura ---------- */
var enc=new TextEncoder(),dec=new TextDecoder();
function u8b(s){var b=atob(s),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a;}
function b64(u){var s='';for(var i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s);}
var FK=null,FKraw=null;
function haKey(){return !!oGet.call(LS,KL);}
function chiave(){var k=oGet.call(LS,KL);if(!k)return Promise.reject(new Error('chiave'));if(!FK||FKraw!==k){FKraw=k;FK=crypto.subtle.importKey('raw',u8b(k),'AES-GCM',false,['encrypt','decrypt']);}return FK;}
function cifraTesto(t){return chiave().then(function(k){var iv=crypto.getRandomValues(new Uint8Array(12));return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,enc.encode(t)).then(function(c){var a=new Uint8Array(12+c.byteLength);a.set(iv);a.set(new Uint8Array(c),12);return ENC+b64(a);});});}
function apriTesto(v){return chiave().then(function(k){var d=u8b(v.slice(ENC.length));return crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},k,d.slice(12));}).then(function(b){return dec.decode(b);});}
function kek(pw,salt,n){return crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveKey']).then(function(b){return crypto.subtle.deriveKey({name:'PBKDF2',salt:salt,iterations:n,hash:'SHA-256'},b,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);});}
function chiudiChiave(pw){var raw=oGet.call(LS,KL),salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),n=310000;
  return kek(pw,salt,n).then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,enc.encode(raw));}).then(function(c){return JSON.stringify({s:b64(salt),i:b64(iv),c:b64(new Uint8Array(c)),n:n});});}
function apriChiave(pw){var w=JSON.parse(oGet.call(LS,KW));return kek(pw,u8b(w.s),w.n).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:u8b(w.i)},k,u8b(w.c));})
  .then(function(b){oSet.call(LS,KL,dec.decode(b));nuovaChiave();});}
var attesaChiave=[],rifai=false,occupato=false;
function nuovaChiave(){since='1970-01-01T00:00:00Z';wr('wk-sync-since',since);rifai=true;risolvi();setTimeout(tick,50);}
function risolvi(){if(occupato||!haKey())return;var a=attesaChiave;attesaChiave=[];a.forEach(function(f){f();});try{window.dispatchEvent(new Event('wk-chiave'));}catch(e){}}

/* ---------- trasporto ---------- */
var sess=rd('wk-sb-session',null);
function setSess(s){sess=s;if(s)wr('wk-sb-session',s);else oRem.call(LS,'wk-sb-session');}
function auth(path,body){return fetch(SB+'/auth/v1/'+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw Object.assign(new Error(j.msg||j.error_description||j.message||('Errore '+r.status)),{status:r.status,code:j.error_code||j.code});return j;});});}
function keep(j){if(j&&j.access_token){setSess({at:j.access_token,rt:j.refresh_token,exp:j.expires_at||(Math.floor(Date.now()/1000)+(j.expires_in||3600)),email:(j.user&&j.user.email)||(sess&&sess.email)||''});return true;}return false;}
var refreshing=null;
function token(){if(!sess)return Promise.reject(new Error('login'));if(sess.exp*1000>Date.now()+60000)return Promise.resolve(sess.at);
if(!refreshing)refreshing=auth('token?grant_type=refresh_token',{refresh_token:sess.rt}).then(function(j){keep(j);refreshing=null;return sess.at;},function(e){refreshing=null;if(e.status===400||e.status===401){setSess(null);showLogin('La sessione è scaduta: entra di nuovo.');}throw e;});return refreshing;}
function rest(path,opt){return token().then(function(at){opt=opt||{};opt.headers=Object.assign({apikey:KEY,Authorization:'Bearer '+at,'Content-Type':'application/json'},opt.headers||{});return fetch(SB+'/rest/v1/'+path,opt);}).then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error(t||('Errore '+r.status));});return r.text().then(function(t){return t?JSON.parse(t):null;});});}
var mcpP=null;
function getMcp(){if(!mcpP)mcpP=(window.claude&&window.claude.use?window.claude.use('mcp'):Promise.resolve(null)).then(function(m){return m;},function(){return null;});return mcpP;}
function rows(payload){var s=payload;if(s&&typeof s==='object'&&!Array.isArray(s))s=s.result!=null?s.result:(s.text||JSON.stringify(s));if(Array.isArray(s))return s;s=String(s);
var m=/<untrusted-data-[^>]+>\s*([\s\S]*?)\s*<\/untrusted-data/.exec(s);var j=JSON.parse(m?m[1]:s);return Array.isArray(j)?j:[];}
function tag(s){var t;do{t='wk'+Math.random().toString(36).slice(2,8);}while(s.indexOf('$'+t+'$')>=0);return '$'+t+'$';}
function sql(q){return getMcp().then(function(m){if(!m)throw new Error('mcp');return m.callTool('Supabase','execute_sql',{project_id:PID,query:q},{cache:false});}).then(function(r){return rows(r&&r.payload!==undefined?r.payload:r);});}
function lit(s){var t=tag(s);return t+s+t;}
function putMany(items){return MODE==='web'?rest('rpc/kv_put_many',{method:'POST',body:JSON.stringify({p:items})}):sql('select public.kv_put_many('+lit(JSON.stringify(items))+'::jsonb) as n');}

/* ---------- invio (sempre cifrato, tranne le chiavi PLAIN) ---------- */
var pushing=false;
function push(){if(pushing){sched();return;}var ks=Object.keys(dirty);if(!ks.length){if(st==='wait')stato('ok');return;}if(MODE==='web'&&!sess)return;
pushing=true;
Promise.all(ks.map(function(k){var v=oGet.call(LS,k);v=v==null?DEL:v;var t=dirty[k];
  if(PLAIN.test(k))return {k:k,v:v,t:t};if(!haKey())return null;return cifraTesto(v).then(function(c){return {k:k,v:c,t:t};});}))
.then(function(items){items=items.filter(Boolean);if(!items.length)return [];return putMany(items).then(function(){return items;});})
.then(function(items){items.forEach(function(it){if(dirty[it.k]===it.t)delete dirty[it.k];});save();stato(Object.keys(dirty).length?'wait':'ok');},function(e){stato('off',e);})
.then(function(){pushing=false;});}

/* ---------- ricezione ---------- */
var pulling=false;
function apply(list){var ch=[],p=Promise.resolve(),daCifrare=[];
list.forEach(function(r){p=p.then(function(){var k=r.key,t=+r.t;if(!k||SKIP.test(k))return;
  if(r.u&&r.u>since)since=r.u;
  if(k===KL){if(!haKey()){oSet.call(LS,KL,r.v);nuovaChiave();}return;}
  if(k===KW){if(oGet.call(LS,KW)!==r.v)oSet.call(LS,KW,r.v);return;}
  if(dirty[k]&&dirty[k]>=t)return;if((meta[k]||0)>=t)return;
  var cifrato=typeof r.v==='string'&&r.v.indexOf(ENC)===0;
  if(cifrato&&!haKey())return;   /* si rilegge quando arriva la chiave */
  return (cifrato?apriTesto(r.v):Promise.resolve(r.v)).then(function(v){
    var cur=oGet.call(LS,k);if(v===DEL){if(cur!=null){oRem.call(LS,k);ch.push(k);}}else if(cur!==v){try{oSet.call(LS,k,v);if(oGet.call(LS,k+'-t')!=null)oSet.call(LS,k+'-t',String(t));ch.push(k);}catch(e){}}
    meta[k]=t;delete dirty[k];
    if(!cifrato&&!PLAIN.test(k)&&haKey()&&ok(k))daCifrare.push([k,t]);   /* dato vecchio in chiaro: lo rimando cifrato */
  },function(){});});});
return p.then(function(){daCifrare.forEach(function(x){var t=Math.max(x[1],meta[x[0]]||0)+1;meta[x[0]]=t;dirty[x[0]]=t;});save();wr('wk-sync-since',since);if(daCifrare.length)sched();return ch;});}
function back(s){var d=new Date(new Date(s).getTime()-10000);return isNaN(d)?'1970-01-01T00:00:00Z':d.toISOString();}
function pull(){if(pulling)return Promise.resolve([]);if(MODE==='web'&&!sess)return Promise.resolve([]);pulling=true;var s=back(since),p;
if(MODE==='web')p=rest('kv?select=key,v,t,u:updated_at&updated_at=gt.'+encodeURIComponent(s)+'&order=updated_at.asc&limit=2000');
else{var w=PFX.length?' and (key in ('+lit(KL)+','+lit(KW)+') or '+PFX.map(function(x){return 'key like '+lit(x.replace(/[%_\\]/g,'\\$&')+'%');}).join(' or ')+')':'';
p=sql("select key,v,t,to_char(updated_at at time zone 'utc','YYYY-MM-DD\"T\"HH24:MI:SS.US\"Z\"') as u from public.kv where updated_at > "+lit(s)+"::timestamptz"+w+" order by updated_at limit 2000");}
return p.then(function(list){return apply(list||[]);}).then(function(ch){pulling=false;stato(Object.keys(dirty).length?'wait':'ok');var mc=ch.filter(mine);if(mc.length)ricarica();controllaChiave();if(rifai){rifai=false;setTimeout(tick,100);}return ch;},function(e){pulling=false;stato('off',e);return [];});}
var reloadT=null,booted=false,t0=Date.now(),tocco=0,inAttesa=false;
['scroll','touchstart','touchmove','wheel','keydown','pointerdown'].forEach(function(ev){window.addEventListener(ev,function(){tocco=Date.now();},{passive:true,capture:true});});
function typing(){var a=document.activeElement;return a&&(/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||a.isContentEditable);}
function avviso(){if(!document.body)return;isola('Dati aggiornati',{tipo:'inf',sub:'Da un altro dispositivo · tocca per vederli',fisso:true,tocca:function(){inAttesa=false;vaiRicarica();}});return;if(document.getElementById('wk-new')||!document.body)return;css();var b=document.createElement('button');b.id='wk-new';b.type='button';b.textContent='Dati aggiornati da un altro dispositivo · Tocca per vederli';b.onclick=function(){b.remove();inAttesa=false;vaiRicarica();};document.body.appendChild(b);}
function vaiRicarica(){try{sessionStorage.setItem('wk-sync-reload',String(Date.now()));}catch(e){}location.reload();}
function ricarica(){clearTimeout(reloadT);if(occupato||document.getElementById('wkl')){reloadT=setTimeout(ricarica,4000);return;}
if(Date.now()-t0>6000&&!document.hidden){inAttesa=true;avviso();return;}   /* pagina già in uso: niente salti, solo l'avviso */
if(typing()){reloadT=setTimeout(ricarica,4000);return;}
try{var last=+sessionStorage.getItem('wk-sync-reload')||0;if(Date.now()-last<4000){reloadT=setTimeout(ricarica,4000);return;}sessionStorage.setItem('wk-sync-reload',String(Date.now()));}catch(e){}
location.reload();}

/* ---------- la chiave: aperta solo con la tua password ---------- */
var chiesta=false;
function controllaChiave(){
  if(!haKey()&&oGet.call(LS,KW)&&!chiesta){chiesta=true;if(MODE==='web')showLogin('I tuoi dati sono protetti: rientra con la password per aprirli su questo dispositivo.');else showPw();}
  else if(MODE==='web'&&sess&&haKey()&&!oGet.call(LS,KW)&&since!=='1970-01-01T00:00:00Z'&&!chiesta){chiesta=true;showLogin('Nuova protezione dei dati: rientra una volta con la password per attivarla.');}}
function dopoPassword(pw){
  if(oGet.call(LS,KW)&&!haKey())return apriChiave(pw);
  if(haKey()&&!oGet.call(LS,KW))return chiudiChiave(pw).then(function(w){oSet.call(LS,KW,w);return putMany([{k:KW,v:w,t:Date.now()}]);})
    .then(function(){return MODE==='web'?rest('kv?key=eq.'+KL,{method:'DELETE'}).catch(function(){}):null;});
  return Promise.resolve();}

/* ---------- prima volta nelle app su Claude: carica i dati che ci sono già ---------- */
function seed(){if(MODE!=='claude'||rd('wk-sync-seeded',false))return;for(var i=0;i<LS.length;i++){var k=LS.key(i);if(!ok(k)||meta[k])continue;var t=+oGet.call(LS,k+'-t')||1;meta[k]=t;dirty[k]=t;}save();wr('wk-sync-seeded',true);}

/* ---------- stato (pallino) e accesso ---------- */
var st='';

/* isola: pillola nera in alto in stile Dynamic Island */
var isT=null,isUlt=0;
function isola(txt,o){o=o||{};try{if(!document.body)return;var e=document.getElementById('wk-isola');
  if(!e){var c=document.createElement('style');c.textContent='#wk-isola{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 8px);z-index:2147483000;transform:translate(-50%,-12px) scale(.6);opacity:0;pointer-events:none;background:#000;color:#fff;border:0;border-radius:999px;min-height:36px;padding:0 16px 0 10px;display:flex;align-items:center;gap:9px;max-width:min(92vw,420px);font:600 14px/1.2 Figtree,system-ui,-apple-system,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.28);transition:transform .38s cubic-bezier(.2,1.4,.4,1),opacity .2s}'+
    '#wk-isola.on{transform:translate(-50%,0) scale(1);opacity:1;pointer-events:auto}#wk-isola.big{min-height:52px;padding:0 18px 0 12px;border-radius:26px}'+
    '#wk-isola i{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;flex:none;font-style:normal;font-size:13px;font-weight:800}'+
    '#wk-isola i.ok{background:#2fbf71;color:#04210f}#wk-isola i.inf{background:#e9a15b;color:#2b1a08}#wk-isola i.off{background:#5c6a64;color:#fff}'+
    '#wk-isola span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#wk-isola small{display:block;font-weight:500;font-size:12.5px;color:#b9c4bf}'+
    '@media(prefers-reduced-motion:reduce){#wk-isola{transition:opacity .2s}}';document.head.appendChild(c);
    e=document.createElement('button');e.type='button';e.id='wk-isola';e.setAttribute('aria-live','polite');document.body.appendChild(e);}
  var ic=o.tipo==='off'?'!':o.tipo==='inf'?'i':'✓';e.textContent='';var i=document.createElement('i');i.className=o.tipo||'ok';i.textContent=ic;i.setAttribute('aria-hidden','true');
  var sp=document.createElement('span');sp.textContent=txt;if(o.sub){var sm=document.createElement('small');sm.textContent=o.sub;sp.appendChild(sm);}e.append(i,sp);
  e.classList.toggle('big',!!o.sub);e.onclick=function(){e.classList.remove('on');if(o.tocca)o.tocca();};
  e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(isT);if(!o.fisso)isT=setTimeout(function(){e.classList.remove('on');},o.ms||2200);}catch(x){}}
window.WKISOLA=isola;
function stato(s){if(s===st&&s!=='')return;var prima=st;st=s;try{if(s==='ok'&&prima==='wait'&&Date.now()-isUlt>20000&&Date.now()-t0>4000){isUlt=Date.now();isola('Salvato');}else if(s==='off'&&prima&&prima!=='off'&&prima!==''){isola('Offline',{tipo:'off',sub:'Salvo sul telefono, invio appena torna la rete',ms:3500});}else if(s==='ok'&&prima==='off'){isola('Di nuovo online',{ms:1800});}}catch(x){}try{var b=document.getElementById('wkb');if(b)b.setAttribute('data-s',s);var d=document.getElementById('wk-dot');if(d)d.setAttribute('data-s',s);if(d)d.title=d.ariaLabel=s==='ok'?'Dati salvati nell’archivio':s==='wait'?'Salvataggio in corso…':'Non collegato: i dati restano qui e partono appena torni online';}catch(e){}}
function css(){if(document.getElementById('wkl-css'))return;var c=document.createElement('style');c.id='wkl-css';c.textContent=
'#wkl{position:fixed;inset:0;z-index:2147483646;background:#f3f4f1;display:flex;align-items:center;justify-content:center;padding:24px;font:16px/1.45 Figtree,system-ui,-apple-system,sans-serif;color:#18201d}'+
'#wkl form{width:100%;max-width:380px;background:#fff;border-radius:22px;padding:26px 22px;box-shadow:0 10px 40px rgba(14,38,33,.15);display:grid;gap:14px}'+
'#wkl h1{margin:0;font-size:26px;font-weight:800;color:#16423a}#wkl p{margin:0;color:#5c6a64;font-size:14.5px}'+
'#wkl label{display:grid;gap:5px;font-size:13px;font-weight:700;color:#41506a}'+
'#wkl input{font:16px Figtree,system-ui,sans-serif;border:1.5px solid #e2e6df;border-radius:12px;min-height:48px;padding:0 14px;color:#18201d;background:#fff}'+
'#wkl input:focus{outline:0;border-color:#16423a;box-shadow:0 0 0 3px rgba(22,66,58,.15)}'+
'#wkl button{border:0;border-radius:12px;min-height:50px;font:800 15px Figtree,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.03em;cursor:pointer;background:#16423a;color:#fff}'+
'#wkl button.g{background:#dcebe5;color:#16423a}#wkl .msg{font-size:14px;font-weight:600;color:#c5221f;min-height:1em}#wkl .msg.ok{color:#0b8043}'+
'#wkb::after,#wk-dot{content:"";position:absolute;top:-3px;right:-3px;width:12px;height:12px;border-radius:50%;background:#34c759;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.35);pointer-events:none}'+
'#wk-dot{position:relative;display:inline-block;top:0;right:0;vertical-align:middle;margin-left:8px;width:10px;height:10px;pointer-events:auto}'+
'#wkb[data-s=wait]::after,#wk-dot[data-s=wait]{background:#ff9f0a}#wkb[data-s=off]::after,#wk-dot[data-s=off]{background:#ff453a}'+
'#wkb:not([data-s])::after{display:none}'+
'#wk-new{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:2147483000;border:0;border-radius:999px;background:#18201d;color:#fff;font:700 14px Figtree,system-ui,sans-serif;padding:10px 16px;box-shadow:0 6px 20px rgba(0,0,0,.3);cursor:pointer}';
(document.head||document.documentElement).appendChild(c);}
function pallino(){css();var ps=st;st='';if(!document.getElementById('wkb')){var s=document.querySelector('.status');if(s&&!document.getElementById('wk-dot')){var d=document.createElement('span');d.id='wk-dot';d.setAttribute('role','img');s.insertBefore(d,s.firstChild.nextSibling);}}stato(ps||'');}
function showLogin(msg){if(MODE!=='web')return;var go=function(){if(document.getElementById('wkl'))return;css();var d=document.createElement('div');d.id='wkl';
d.innerHTML='<form novalidate><h1>Work</h1><p>Accesso riservato.</p>'+
'<label>Email<input type="email" name="e" autocomplete="username" inputmode="email" required></label>'+
'<label>Password<input type="password" name="p" autocomplete="current-password" minlength="6" required></label>'+
'<div class="msg" role="status"></div><button type="submit">Entra</button></form>';
document.body.appendChild(d);var f=d.querySelector('form'),m=d.querySelector('.msg');if(msg){m.className='msg ok';m.textContent=msg;}
if(sess&&sess.email)f.e.value=sess.email;
function val(){var e=f.e.value.trim(),p=f.p.value;if(!/^\S+@\S+\.\S+$/.test(e)){m.className='msg';m.textContent='Scrivi la tua email.';return null;}if(p.length<6){m.className='msg';m.textContent='La password deve avere almeno 6 caratteri.';return null;}return {email:e,password:p};}
f.addEventListener('submit',function(ev){ev.preventDefault();var v=val();if(!v)return;m.className='msg';m.textContent='Accesso…';occupato=true;
auth('token?grant_type=password',v).then(function(j){keep(j);return pull();}).then(function(){return dopoPassword(v.password);})
.then(function(){occupato=false;d.remove();chiesta=false;booted=true;nuovaChiave();setTimeout(vaiRicarica,1200);},
function(e){occupato=false;risolvi();m.className='msg';m.textContent=e&&e.name==='OperationError'?'Password non valida per aprire i dati (l’hai cambiata?).':/confirm/i.test(e.message)?'Prima conferma l’email: apri il messaggio che ti ho mandato e tocca il link.':/Invalid login/i.test(e.message)?'Email o password sbagliate.':(navigator.onLine?e.message:'Sei offline: collegati a internet per entrare.');});});
setTimeout(function(){(f.e.value?f.p:f.e).focus();},50);};
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);}
function showPw(){var go=function(){if(document.getElementById('wkl'))return;css();var d=document.createElement('div');d.id='wkl';
d.innerHTML='<form novalidate><h1>Work</h1><p>I tuoi dati sono cifrati. Scrivi la password di Work (la stessa dell’app su telefono e computer) per aprirli qui. Te la chiedo una volta sola.</p>'+
'<label>Password<input type="password" name="p" autocomplete="current-password" required></label><div class="msg" role="status"></div><button type="submit">Apri i dati</button><button type="button" class="g" data-no>Più tardi</button></form>';
document.body.appendChild(d);var f=d.querySelector('form'),m=d.querySelector('.msg');
d.querySelector('[data-no]').onclick=function(){d.remove();};
f.addEventListener('submit',function(ev){ev.preventDefault();m.textContent='Apro…';apriChiave(f.p.value).then(function(){d.remove();booted=true;setTimeout(vaiRicarica,1500);},function(){m.textContent='Password sbagliata.';});});
setTimeout(function(){f.p.focus();},50);};
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);}

/* ---------- file privati (mappe, documenti): cifrati con la tua chiave, a pezzi nell'archivio ---------- */
var PARTE=600000,fcache={},fload={};
function attesa(ms){return new Promise(function(r){setTimeout(r,ms);});}
function pronto(){var n=0;return (MODE==='claude'?getMcp():Promise.resolve(true)).then(function(m){if(!m)return false;
  return (function giro(){if(haKey()&&(MODE==='claude'||sess))return true;if(n++>40)return false;return attesa(500).then(giro);})();});}
function fInsert(tab,row){if(MODE==='web')return rest(tab,{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(row)});
  var ks=Object.keys(row);return sql('insert into public.'+tab+'('+ks.join(',')+') values ('+ks.map(function(k){var v=row[k];return typeof v==='number'?String(v):v==null?'null':lit(String(v));}).join(',')+')');}
function fSelect(sqlTxt,restPath){return MODE==='web'?rest(restPath):sql(sqlTxt);}
function upload(f,opt){opt=opt||{};var id='wkf_'+Date.now().toString(36)+Math.random().toString(36).slice(2,8),tipo=opt.type||f.type||'application/octet-stream',nome=opt.name||f.name||'file';
  return Promise.all([chiave(),f.arrayBuffer()]).then(function(r){var iv=crypto.getRandomValues(new Uint8Array(12));
    return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},r[0],r[1]).then(function(ct){var all=new Uint8Array(12+ct.byteLength);all.set(iv);all.set(new Uint8Array(ct),12);
      var t=b64(all),parti=[];for(var i=0;i<t.length;i+=PARTE)parti.push(t.slice(i,i+PARTE));
      return cifraTesto(nome).then(function(nc){return fInsert('file_info',{id:id,nome:nc,tipo:tipo,dim:f.size||0,parti:parti.length});}).then(function(){
        var p=Promise.resolve();parti.forEach(function(x,i){p=p.then(function(){return fInsert('file_parti',{id:id,n:i,dati:x});});});return p;})
      .then(function(){fcache[id]=new Blob([r[1]],{type:tipo});return {id:id};},function(e){remove(id);throw e;});});});}
function blob(id){if(fcache[id])return Promise.resolve(fcache[id]);if(fload[id])return fload[id];
  fload[id]=fSelect('select parti, tipo from public.file_info where id = '+lit(id),'file_info?select=parti,tipo&id=eq.'+encodeURIComponent(id)).then(function(r){
    if(!r||!r[0])throw new Error('file mancante');var info=r[0],out=[],p=Promise.resolve();
    for(var i=0;i<info.parti;i++)(function(i){p=p.then(function(){return fSelect('select dati from public.file_parti where id = '+lit(id)+' and n = '+i,'file_parti?select=dati&id=eq.'+encodeURIComponent(id)+'&n=eq.'+i).then(function(x){out[i]=x[0].dati;});});})(i);
    return p.then(function(){return chiave();}).then(function(k){var d=u8b(out.join(''));return crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},k,d.slice(12));})
      .then(function(buf){var b=new Blob([buf],{type:info.tipo||'application/octet-stream'});fcache[id]=b;return b;});})
  .catch(function(e){delete fload[id];throw e;});return fload[id];}
var furl={};
function subito(id,cb){if(furl[id])return furl[id];blob(id).then(function(b){furl[id]=URL.createObjectURL(b);if(cb)cb();}).catch(function(){});return null;}
function remove(id){return (MODE==='web'?rest('file_info?id=eq.'+encodeURIComponent(id),{method:'DELETE'}):sql('delete from public.file_info where id = '+lit(id)+' returning id')).catch(function(){});}
window.WKFILE={upload:upload,blob:blob,subito:subito,delete:remove,pronto:pronto};

/* ---------- dispositivi connessi all'account ---------- */
var QDEV="select s.id, s.user_agent as ua, s.created_at as creato, greatest(s.created_at, s.updated_at, s.refreshed_at at time zone 'utc') as ultimo, false as attuale from auth.sessions s join auth.users u on u.id = s.user_id where lower(u.email) in (select lower(email) from public.ammessi) order by 4 desc";
function dispositivi(){return MODE==='web'?rest('rpc/wk_dispositivi',{method:'POST',body:'{}'}):sql(QDEV);}
function disconnetti(sid,altri){if(MODE==='web')return rest('rpc/wk_disconnetti',{method:'POST',body:JSON.stringify({sid:sid||null,altri:!!altri})});
  return sql('delete from auth.sessions s using auth.users u where u.id = s.user_id and lower(u.email) in (select lower(email) from public.ammessi)'+(altri?'':' and s.id = '+lit(String(sid))+'::uuid')+' returning s.id');}
/* riquadro "Dispositivi connessi" nelle Impostazioni (lo aggiunge se la pagina non ce l'ha già) */
function dvD(s){return new Date(String(s).replace(' ','T').replace(/(\.\d{3})\d+/,'$1').replace(/\+00$/,'Z'));}
function dvUa(u){u=String(u||'');var tel=/iPhone|Android.*Mobile/.test(u);var d=/iPhone/.test(u)?'iPhone':/iPad/.test(u)?'iPad':/Android/.test(u)?(tel?'Telefono Android':'Tablet Android'):/Macintosh|Mac OS X/.test(u)?'Mac':/Windows/.test(u)?'PC Windows':/Linux|CrOS/.test(u)?'Computer':'Dispositivo';
  var b=/Claude\//.test(u)?'app Work sul computer':/EdgA?\//.test(u)?'Edge':/CriOS|Chrome\//.test(u)?'Chrome':/FxiOS|Firefox\//.test(u)?'Firefox':/Safari\//.test(u)?'Safari':/Mobile\//.test(u)?'app Work sulla Home':'';return {d:d,b:b,tel:tel||/iPad|Android/.test(u)};}
function dvQuando(s){var t=dvD(s),m=(Date.now()-t)/6e4;if(isNaN(t))return'';if(m<60)return 'attivo nell’ultima ora';var o=t.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'}),g=new Date(),ieri=new Date(g.getFullYear(),g.getMonth(),g.getDate()-1);
  if(t.toDateString()===g.toDateString())return 'ultimo uso oggi alle '+o;if(t.toDateString()===ieri.toDateString())return 'ultimo uso ieri alle '+o;return 'ultimo uso il '+t.toLocaleDateString('it-IT',{day:'numeric',month:'short'})+' alle '+o;}
function dvIco(tel){return tel?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18h2"/></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';}
function dvConf(b,txt,go){if(b.dataset.ok!=='1'){var t0=b.textContent;b.dataset.ok='1';b.textContent=txt;setTimeout(function(){if(b.isConnected){b.dataset.ok='';b.textContent=t0;}},4000);return;}b.disabled=true;go();}
function dvMsg(t){if(window.WKISOLA)window.WKISOLA(t);}
var dvBusy=false;
function drawDev(){var box=document.getElementById('p-dev'),bb=document.getElementById('p-devb');if(!box||dvBusy)return;dvBusy=true;box.innerHTML='<p class="hint">Controllo i dispositivi…</p>';bb.textContent='';
  dispositivi().then(function(L){dvBusy=false;L=L||[];box.textContent='';var web=MODE==='web';
    if(!web){var p0=document.createElement('p');p0.className='hint';p0.textContent='Qui sei dentro Claude: questa app è collegata con il tuo account Claude e non compare nell’elenco. Sotto vedi l’app Work su telefono e computer.';box.appendChild(p0);}
    if(!L.length){var p1=document.createElement('p');p1.className='hint';p1.textContent='Nessun dispositivo connesso all’app Work.';box.appendChild(p1);}
    L.forEach(function(x){var u=dvUa(x.ua),row=document.createElement('div');row.className='crow';var ic=document.createElement('span');ic.className='dvic';ic.innerHTML=dvIco(u.tel);
      var tx=document.createElement('div');tx.className='ctx';var b=document.createElement('b');b.textContent=u.d+(u.b?' · '+u.b:'');if(x.attuale){var q=document.createElement('span');q.className='dvq';q.textContent='Questo';b.appendChild(q);}
      var old=(Date.now()-dvD(x.ultimo))/864e5,sm=document.createElement('small');sm.textContent=dvQuando(x.ultimo)+(old>7?' · inattivo':'')+' · collegato dal '+dvD(x.creato).toLocaleDateString('it-IT',{day:'numeric',month:'short'});if(old>7)sm.className='dvold';tx.appendChild(b);tx.appendChild(sm);row.appendChild(ic);row.appendChild(tx);
      if(!x.attuale){var d=document.createElement('button');d.type='button';d.className='sbtn crip';d.textContent='Disconnetti';d.setAttribute('aria-label','Disconnetti '+u.d);
        d.onclick=function(){dvConf(d,'Tocca per confermare',function(){disconnetti(x.id).then(function(){dvMsg(u.d+' disconnesso');drawDev();},function(){dvMsg('Disconnessione non riuscita');drawDev();});});};row.appendChild(d);}
      box.appendChild(row);});
    var altri=L.filter(function(x){return !x.attuale;}).length;
    if(altri>1||(!web&&altri)){var a=document.createElement('button');a.type='button';a.className='sbtn';a.textContent=web?'Disconnetti tutti gli altri':'Disconnetti tutti';
      a.onclick=function(){dvConf(a,'Tocca di nuovo per confermare',function(){disconnetti(null,true).then(function(n){dvMsg((+n||0)+(+n===1?' dispositivo disconnesso':' dispositivi disconnessi'));drawDev();},function(){dvMsg('Disconnessione non riuscita');drawDev();});});};bb.appendChild(a);}
    var r=document.createElement('button');r.type='button';r.className='sbtn';r.textContent='Aggiorna';r.onclick=drawDev;bb.appendChild(r);
  },function(){dvBusy=false;box.innerHTML='<p class="hint">Non riesco a leggere i dispositivi adesso'+(navigator.onLine?'':': sei offline')+'.</p>';var r=document.createElement('button');r.type='button';r.className='sbtn';r.textContent='Riprova';r.onclick=drawDev;bb.appendChild(r);});}
function devUI(){var set=document.getElementById('set');if(!set||set.dataset.wkdev)return;set.dataset.wkdev='1';
  if(document.getElementById('p-dev-c'))return;   /* la pagina ha già il suo riquadro */
  var st=document.createElement('style');st.textContent='.dvq{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;background:#dcebe5;color:#16423a;font-size:12px;font-weight:800;vertical-align:middle}.dvic{flex:none;width:40px;height:40px;border-radius:12px;background:#eef2ef;color:#16423a;display:grid;place-items:center}.crow .ctx small.dvold{color:#a33a12}'
    +'.crow{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #e2e6df}.crow .ctx{flex:1;min-width:0;display:flex;flex-direction:column}.crow .ctx b{font-weight:700}.crow .ctx small{color:#5c6a64;font-size:12.5px;line-height:1.3}.crow .crip{flex:none;min-height:40px}';document.head.appendChild(st);
  var c=document.createElement('div');c.className='card';c.id='p-dev-c';c.innerHTML='<h3>Dispositivi connessi</h3><p class="hint">Dove è aperto il tuo account Work. Se ne vedi uno che non riconosci, disconnettilo: dovrà rientrare con email e password (esce entro un’ora al massimo).</p><div id="p-dev"></div><div class="srow" id="p-devb"></div>';
  var pb=set.querySelector('.pb'),cards=pb?pb.querySelectorAll('.card'):[],last=cards.length?cards[cards.length-1]:null;if(!pb)return;if(last)pb.insertBefore(c,last);else pb.appendChild(c);
  document.querySelectorAll('[data-open="set"]').forEach(function(b){b.addEventListener('click',function(){setTimeout(drawDev,30);});});
  if(set.classList.contains('on'))drawDev();}
setInterval(devUI,1000);

/* ---------- avvio ---------- */
function tick(){return pull().then(push);}
function start(){
if(document.body)pallino();else document.addEventListener('DOMContentLoaded',pallino);
if(MODE==='claude'){getMcp().then(function(m){if(!m)return;seed();tick().then(function(){booted=true;});setInterval(function(){if(!document.hidden)tick();},60000);});}
else{if(!sess){showLogin();return;}tick().then(function(){booted=true;});setInterval(function(){if(!document.hidden)tick();},60000);}
document.addEventListener('visibilitychange',function(){if(!document.hidden){if(inAttesa&&!typing()){vaiRicarica();return;}tick();}else push();});
window.addEventListener('online',tick);window.addEventListener('pagehide',push);}
window.WKSYNC={pull:pull,push:push,stato:function(){return st;},email:function(){return sess&&sess.email;},
chiave:function(){if(haKey())return Promise.resolve();return new Promise(function(r){attesaChiave.push(r);if(MODE==='web'&&!sess)return;tick();});},
rinfresca:function(){if(document.body)pallino();else document.addEventListener('DOMContentLoaded',pallino);},
esci:function(){setSess(null);oRem.call(LS,'wk-sync-since');oRem.call(LS,KL);showLogin();},mode:MODE,dispositivi:dispositivi,disconnetti:disconnetti,devUI:drawDev};
start();
})();
