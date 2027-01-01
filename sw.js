const C='helping-v3',F=['./','index.html','style.css','app.js','nutri.js','foods.json','manifest.json','icon-180.png','icon-512.png','fonts/gabarito-latin-wght-normal.woff2','fonts/gabarito-latin-ext-wght-normal.woff2','fonts/hanken-grotesk-latin-wght-normal.woff2','fonts/hanken-grotesk-latin-ext-wght-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('helping-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=(q,n)=>{if(n.ok){const k=n.clone();return caches.open(C).then(c=>c.put(q,k)).catch(()=>{})}};
// The app's own pages and code: newest first when online (3 second limit), saved copy otherwise. Fonts and food data: saved copy first.
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;const saved=()=>caches.open(C).then(c=>c.match(q,{ignoreSearch:true}));
 if(q.mode==='navigate'||/\.(js|css|html)$/.test(u.pathname)){e.respondWith((async()=>{const old=await saved();const net=fetch(q,{cache:'no-cache'}).then(n=>{e.waitUntil(Promise.resolve(keep(q,n)));return n.ok?n:old||n});if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))])})())}
 else e.respondWith(saved().then(r=>r||fetch(q).then(n=>{e.waitUntil(Promise.resolve(keep(q,n)));return n})))});
