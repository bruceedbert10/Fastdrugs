/* Naikkan nomor versi setiap kali index.html diperbarui */
const CACHE='resep-cepat-v4',PREFIX='resep-cepat-';
const CORE=['./','index.html','manifest.webmanifest'],ICONS=['icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','pdf.min.js','pdf.worker.min.js'];
/* Salinan halaman di IndexedDB: tetap ada walau aplikasi lain di alamat yang sama menghapus semua cache */
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('resep-cepat',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(m,f)=>{const d=await idb();try{return await new Promise((ok,no)=>{const q=f(d.transaction('f',m).objectStore('f'));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})}finally{d.close()}};
const keep=async r=>{try{const t=await r.text();if(t.includes('Resep Cepat'))await tx('readwrite',s=>s.put(t,'index'))}catch(e){}};
const spare=async()=>{try{const t=await tx('readonly',s=>s.get('index'));if(t)return new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}})}catch(e){}};
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);
  await c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})));await Promise.all(ICONS.map(u=>c.add(u).catch(()=>{})));
  const r=await c.match('index.html');if(r)await keep(r);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PREFIX)&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  const page=q.mode==='navigate',key=page?'index.html':q;
  const net=fetch(page?new Request('index.html',{cache:'no-cache'}):q).then(async r=>{if(r.ok&&!r.redirected){const c=await caches.open(CACHE);await c.put(key,r.clone());if(page)await keep(r.clone())}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(key);if(hit)return hit;
    try{return await net}catch(x){return page?(await spare())||Response.error():Response.error()}})())});
