/* Work App — archivio comune su Supabase.
   Modalità "web": app indipendente (login con email e password, chiamate dirette).
   Modalità "claude": app dentro Claude (passa dal connettore Supabase). */
(function(){
'use strict';
if(window.WKSYNC)return;
var SB='https://fpoyzadfiklmtimgqoyh.supabase.co',KEY='sb_publishable_XLKWqKIs-VKvZxmyrRI3ag_cJDicGLE',PID='fpoyzadfiklmtimgqoyh';
var MODE=window.WK_MODE||'web',PFX=window.WK_PREFIX||[];
var SKIP=/^(wk-sb-|wk-sync-)|-t$|^workapp-cal-vista$|^lz(Rate|Voice)$|^wk-tema$/;
var DEL='\u0000eliminato';
var LS;try{LS=window.localStorage;LS.getItem('x');}catch(e){return;}
var P=Storage.prototype,oSet=P.setItem,oRem=P.removeItem,oGet=P.getItem;
function rd(k,d){try{var v=JSON.parse(oGet.call(LS,k)||'null');return v==null?d:v;}catch(e){return d;}}
function wr(k,v){try{oSet.call(LS,k,JSON.stringify(v));}catch(e){}}
var meta=rd('wk-sync-meta',{}),dirty=rd('wk-sync-dirty',{}),since=rd('wk-sync-since','1970-01-01T00:00:00Z');
function save(){wr('wk-sync-meta',meta);wr('wk-sync-dirty',dirty);}
function mine(k){if(k==='wk-chiave')return true;if(!PFX.length)return true;for(var i=0;i<PFX.length;i++)if(k.indexOf(PFX[i])===0)return true;return false;}
function ok(k){return typeof k==='string'&&k!=='wk-chiave'&&!SKIP.test(k)&&(MODE==='web'||mine(k));}
var tm=null;function sched(){clearTimeout(tm);tm=setTimeout(push,1500);}
function mark(k,t){meta[k]=t;dirty[k]=t;save();sched();}
P.setItem=function(k,v){var me=this===LS,old=me?oGet.call(LS,k):null;oSet.call(this,k,v);if(me&&ok(k)&&old!==String(v))mark(k,Date.now());};
P.removeItem=function(k){var me=this===LS,had=me&&oGet.call(LS,k)!=null;oRem.call(this,k);if(me&&had&&ok(k))mark(k,Date.now());};

/* ---------- trasporto ---------- */
var sess=rd('wk-sb-session',null);
function setSess(s){sess=s;if(s)wr('wk-sb-session',s);else oRem.call(LS,'wk-sb-session');}
function auth(path,body){return fetch(SB+'/auth/v1/'+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw Object.assign(new Error(j.msg||j.error_description||j.message||('Errore '+r.status)),{status:r.status,code:j.error_code||j.code});return j;});});}
function keep(j){if(j&&j.access_token){setSess({at:j.access_token,rt:j.refresh_token,exp:j.expires_at||(Math.floor(Date.now()/1000)+(j.expires_in||3600)),email:(j.user&&j.user.email)||(sess&&sess.email)||''});return true;}return false;}
var refreshing=null;
function token(){if(!sess)return Promise.reject(new Error('login'));if(sess.exp*1000>Date.now()+60000)return Promise.resolve(sess.at);
if(!refreshing)refreshing=auth('token?grant_type=refresh_token',{refresh_token:sess.rt}).then(function(j){keep(j);refreshing=null;return sess.at;},function(e){refreshing=null;if(e.status===400||e.status===401){setSess(null);showLogin('La sessione è scaduta: entra di nuovo.');}throw e;});return refreshing;}
function rest(path,opt){return token().then(function(at){opt=opt||{};opt.headers=Object.assign({apikey:KEY,Authorization:'Bearer '+at,'Content-Type':'application/json'},opt.headers||{});return fetch(SB+'/rest/v1/'+path,opt);}).then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error(t||('Errore '+r.status));});return r.text().then(function(t){return t?JSON.parse(t):null;});});}
var mcp=null,mcpP=null;
function getMcp(){if(!mcpP)mcpP=(window.claude&&window.claude.use?window.claude.use('mcp'):Promise.resolve(null)).then(function(m){mcp=m;return m;},function(){return null;});return mcpP;}
function rows(payload){var s=payload;if(s&&typeof s==='object'&&!Array.isArray(s))s=s.result!=null?s.result:(s.text||JSON.stringify(s));if(Array.isArray(s))return s;s=String(s);
var m=/<untrusted-data-[^>]+>\s*([\s\S]*?)\s*<\/untrusted-data/.exec(s);var j=JSON.parse(m?m[1]:s);return Array.isArray(j)?j:[];}
function tag(s){var t;do{t='wk'+Math.random().toString(36).slice(2,8);}while(s.indexOf('$'+t+'$')>=0);return '$'+t+'$';}
function sql(q){return getMcp().then(function(m){if(!m)throw new Error('mcp');return m.callTool('Supabase','execute_sql',{project_id:PID,query:q},{cache:false});}).then(function(r){return rows(r&&r.payload!==undefined?r.payload:r);});}
function lit(s){var t=tag(s);return t+s+t;}

/* ---------- invio ---------- */
var pushing=false;
function push(){if(pushing){sched();return;}var ks=Object.keys(dirty);if(!ks.length)return;if(MODE==='web'&&!sess)return;
var items=ks.map(function(k){var v=oGet.call(LS,k);return {k:k,v:v==null?DEL:v,t:dirty[k]};});pushing=true;
var p=MODE==='web'?rest('rpc/kv_put_many',{method:'POST',body:JSON.stringify({p:items})}):sql('select public.kv_put_many('+lit(JSON.stringify(items))+'::jsonb) as n');
p.then(function(){items.forEach(function(it){if(dirty[it.k]===it.t)delete dirty[it.k];});save();stato('ok');},function(e){stato('off',e);}).then(function(){pushing=false;});}

/* ---------- ricezione ---------- */
var changed=[],booted=false,pulling=false;
function apply(list){var ch=[];list.forEach(function(r){var k=r.key,t=+r.t;if(!k||SKIP.test(k))return;if(dirty[k]&&dirty[k]>=t)return;if((meta[k]||0)>=t)return;
var cur=oGet.call(LS,k);if(r.v===DEL){if(cur!=null){oRem.call(LS,k);ch.push(k);}}else if(cur!==r.v){try{oSet.call(LS,k,r.v);if(oGet.call(LS,k+'-t')!=null)oSet.call(LS,k+'-t',String(t));ch.push(k);}catch(e){}}
meta[k]=t;delete dirty[k];if(r.u&&r.u>since)since=r.u;});save();wr('wk-sync-since',since);return ch;}
function back(s){var d=new Date(new Date(s).getTime()-10000);return isNaN(d)?'1970-01-01T00:00:00Z':d.toISOString();}
function pull(){if(pulling)return Promise.resolve([]);if(MODE==='web'&&!sess)return Promise.resolve([]);pulling=true;var s=back(since),p;
if(MODE==='web')p=rest('kv?select=key,v,t,u:updated_at&updated_at=gt.'+encodeURIComponent(s)+'&order=updated_at.asc&limit=2000');
else{var w=PFX.length?' and (key = '+lit('wk-chiave')+' or '+PFX.map(function(x){return 'key like '+lit(x.replace(/[%_\\]/g,'\\$&')+'%');}).join(' or ')+')':'';
p=sql("select key,v,t,to_char(updated_at at time zone 'utc','YYYY-MM-DD\"T\"HH24:MI:SS.US\"Z\"') as u from public.kv where updated_at > "+lit(s)+"::timestamptz"+w+" order by updated_at limit 2000");}
return p.then(function(list){pulling=false;stato('ok');var ch=apply(list||[]);var mineCh=ch.filter(function(k){return k!=='wk-chiave'&&mine(k);});if(mineCh.length)ricarica();return ch;},function(e){pulling=false;stato('off',e);return [];});}
var reloadT=null;
function typing(){var a=document.activeElement;return a&&(/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||a.isContentEditable);}
function ricarica(){clearTimeout(reloadT);if(typing()||document.querySelector('[role=dialog]:not([hidden]) input:focus')){reloadT=setTimeout(ricarica,4000);return;}
try{var last=+sessionStorage.getItem('wk-sync-reload')||0;if(Date.now()-last<4000){reloadT=setTimeout(ricarica,4000);return;}sessionStorage.setItem('wk-sync-reload',String(Date.now()));}catch(e){}
location.reload();}

/* ---------- prima volta nelle app su Claude: carica i dati che ci sono già ---------- */
function seed(){if(MODE!=='claude'||rd('wk-sync-seeded',false))return;for(var i=0;i<LS.length;i++){var k=LS.key(i);if(!ok(k)||meta[k])continue;var t=+oGet.call(LS,k+'-t')||1;meta[k]=t;dirty[k]=t;}save();wr('wk-sync-seeded',true);}

/* ---------- stato e accesso ---------- */
var st='';function stato(s){st=s;try{document.documentElement.setAttribute('data-wk-sync',s);}catch(e){}}
function css(){if(document.getElementById('wkl-css'))return;var c=document.createElement('style');c.id='wkl-css';c.textContent=
'#wkl{position:fixed;inset:0;z-index:2147483646;background:#eef2f8;display:flex;align-items:center;justify-content:center;padding:24px;font:16px/1.45 Figtree,system-ui,-apple-system,sans-serif;color:#152033}'+
'#wkl form{width:100%;max-width:380px;background:#fff;border-radius:22px;padding:26px 22px;box-shadow:0 10px 40px rgba(15,40,90,.15);display:grid;gap:14px}'+
'#wkl h1{margin:0;font-size:26px;font-weight:800;color:#1e63d6}#wkl p{margin:0;color:#61708a;font-size:14.5px}'+
'#wkl label{display:grid;gap:5px;font-size:13px;font-weight:700;color:#41506a}'+
'#wkl input{font:16px Figtree,system-ui,sans-serif;border:1.5px solid #dde4ef;border-radius:12px;min-height:48px;padding:0 14px;color:#152033;background:#fff}'+
'#wkl input:focus{outline:0;border-color:#1e63d6;box-shadow:0 0 0 3px rgba(30,99,214,.15)}'+
'#wkl button{border:0;border-radius:12px;min-height:50px;font:800 15px Figtree,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.03em;cursor:pointer;background:#1e63d6;color:#fff}'+
'#wkl button.g{background:#e6efff;color:#1e63d6}#wkl .msg{font-size:14px;font-weight:600;color:#c5221f;min-height:1em}#wkl .msg.ok{color:#0b8043}';
(document.head||document.documentElement).appendChild(c);}
function showLogin(msg){if(MODE!=='web')return;var go=function(){if(document.getElementById('wkl'))return;css();var d=document.createElement('div');d.id='wkl';
d.innerHTML='<form novalidate><h1>Work</h1><p>Accesso riservato.</p>'+
'<label>Email<input type="email" name="e" autocomplete="username" inputmode="email" required></label>'+
'<label>Password<input type="password" name="p" autocomplete="current-password" minlength="6" required></label>'+
'<div class="msg" role="status"></div><button type="submit">Entra</button></form>';
document.body.appendChild(d);var f=d.querySelector('form'),m=d.querySelector('.msg');if(msg)m.textContent=msg;
if(sess&&sess.email)f.e.value=sess.email;
function val(){var e=f.e.value.trim(),p=f.p.value;if(!/^\S+@\S+\.\S+$/.test(e)){m.className='msg';m.textContent='Scrivi la tua email.';return null;}if(p.length<6){m.className='msg';m.textContent='La password deve avere almeno 6 caratteri.';return null;}return {email:e,password:p};}
function done(){d.remove();pull().then(function(ch){if(ch.length)ricarica();});}
f.addEventListener('submit',function(ev){ev.preventDefault();var v=val();if(!v)return;m.className='msg';m.textContent='Accesso…';
auth('token?grant_type=password',v).then(function(j){keep(j);done();},function(e){m.className='msg';m.textContent=/confirm/i.test(e.message)?'Prima conferma l’email: apri il messaggio che ti ho mandato e tocca il link.':/Invalid login/i.test(e.message)?'Email o password sbagliate.':(navigator.onLine?e.message:'Sei offline: collegati a internet per il primo accesso.');});});
var nb=d.querySelector('[data-new]');if(nb)nb.addEventListener('click',function(){var v=val();if(!v)return;m.className='msg';m.textContent='Creo l’accesso…';
auth('signup?redirect_to='+encodeURIComponent(location.origin+location.pathname),v).then(function(j){if(keep(j))done();else{m.className='msg ok';m.textContent='Fatto! Ti ho mandato un’email: tocca il link per confermare, poi torna qui e premi Entra.';}},function(e){m.className='msg';m.textContent=/already/i.test(e.message)?'Questa email ha già un accesso: premi Entra.':e.message;});});
setTimeout(function(){f.e.focus();},50);};
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);}


/* ---------- file privati (mappe, documenti): cifrati con la tua chiave, a pezzi nell'archivio ---------- */
var FK=null,PARTE=600000,fcache={},fload={};
function u8b(s){var b=atob(s),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a;}
function b64(u){var s='';for(var i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s);}
function chiave(){var k=oGet.call(LS,'wk-chiave');if(!k)return Promise.reject(new Error('chiave'));if(!FK)FK=crypto.subtle.importKey('raw',u8b(k),'AES-GCM',false,['encrypt','decrypt']);return FK;}
function attesa(ms){return new Promise(function(r){setTimeout(r,ms);});}
function pronto(){var n=0;return (MODE==='claude'?getMcp():Promise.resolve(true)).then(function(m){if(!m)return false;
  return (function giro(){if(oGet.call(LS,'wk-chiave')&&(MODE==='claude'||sess))return true;if(n++>40)return false;return attesa(500).then(giro);})();});}
function q(s){return MODE==='web'?s:lit(s);}
function fInsert(tab,row){if(MODE==='web')return rest(tab,{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(row)});
  var ks=Object.keys(row);return sql('insert into public.'+tab+'('+ks.join(',')+') values ('+ks.map(function(k){var v=row[k];return typeof v==='number'?String(v):v==null?'null':lit(String(v));}).join(',')+')');}
function fSelect(sqlTxt,restPath){return MODE==='web'?rest(restPath):sql(sqlTxt);}
function upload(f,opt){opt=opt||{};var id='wkf_'+Date.now().toString(36)+Math.random().toString(36).slice(2,8),tipo=opt.type||f.type||'application/octet-stream',nome=opt.name||f.name||'file';
  return Promise.all([chiave(),f.arrayBuffer()]).then(function(r){var iv=crypto.getRandomValues(new Uint8Array(12));
    return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},r[0],r[1]).then(function(ct){var all=new Uint8Array(12+ct.byteLength);all.set(iv);all.set(new Uint8Array(ct),12);
      var t=b64(all),parti=[];for(var i=0;i<t.length;i+=PARTE)parti.push(t.slice(i,i+PARTE));
      return fInsert('file_info',{id:id,nome:nome,tipo:tipo,dim:f.size||0,parti:parti.length}).then(function(){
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
/* ---------- avvio ---------- */
function tick(){pull().then(push);}
function start(){
if(MODE==='claude'){getMcp().then(function(m){if(!m)return;seed();tick();setInterval(function(){if(!document.hidden)tick();},60000);});}
else{if(!sess){showLogin();return;}tick();setInterval(function(){if(!document.hidden)tick();},60000);}
document.addEventListener('visibilitychange',function(){if(!document.hidden)tick();else push();});
window.addEventListener('online',tick);window.addEventListener('pagehide',push);}
window.WKSYNC={pull:pull,push:push,stato:function(){return st;},email:function(){return sess&&sess.email;},
esci:function(){setSess(null);oRem.call(LS,'wk-sync-since');showLogin();},mode:MODE};
start();
})();
