const V='dhikra-20c497b55e',F=['./','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dhikra-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// d'abord ce qui est gardé : l'appli s'ouvre sans réseau ; une nouvelle version arrive à l'ouverture suivante
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));});
