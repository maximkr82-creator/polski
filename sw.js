/* Весь учебник хранится на устройстве. Номер версии меняет build-app.js при каждой сборке с изменениями. */
const V="polski-31d86fcec1",FILES=["a1.js","a2.js","app.js","apple-touch-icon.png","b1.js","b2.js","c1.js","exam.js","exam2.js","exam3.js","fonts/golos-cyrillic.woff2","fonts/golos-latin-ext.woff2","fonts/golos-latin.woff2","fonts/rubik-cyrillic.woff2","fonts/rubik-latin-ext.woff2","fonts/rubik-latin.woff2","gram.js","icon-192.png","icon-512.png","index.html","manifest.webmanifest","pics.js","th1.js","th2.js","th3.js","th4.js","th5.js","th6.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("polski-")&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
e.respondWith(caches.open(V).then(async c=>await c.match(e.request.mode==="navigate"?"index.html":e.request,{ignoreSearch:true})||fetch(e.request)))});
