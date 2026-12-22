/* Work: funziona anche offline e si apre veloce.
   - le pagine cifrate (page.enc?v=…) restano in memoria: si riscaricano solo quando cambiano
   - il resto si prende prima dalla rete, e dalla memoria se sei offline */
const C='work-v2';/* r32 */
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','sync.js','manifest.webmanifest','icon-192.png','apple-touch-icon.png']).catch(()=>{})));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
if(/\/page\.enc$/.test(u.pathname)&&u.searchParams.get('v')){
  e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){c.put(r,res.clone());
    c.keys().then(ks=>ks.forEach(k=>{const ku=new URL(k.url);if(ku.pathname===u.pathname&&ku.search!==u.search)c.delete(k);}));}return res;}))));return;}
e.respondWith((r.mode==='navigate'?fetch(r.url,{cache:'no-store',credentials:'same-origin'}):fetch(r,{cache:'no-store'})).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('./'):undefined))));});
self.addEventListener('push',e=>{let d={};try{d=e.data.json();}catch(x){d={title:'Work',body:e.data?e.data.text():''};}
e.waitUntil(self.registration.showNotification(d.title||'Work',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||undefined,data:{url:d.url||'./'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.navigate(url).catch(()=>{});return c.focus();}}return self.clients.openWindow(url);}));});
