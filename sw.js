// Garde le jeu sur la tablette pour qu'il s'ouvre sans connexion.
// Les fichiers sont servis depuis la copie locale, puis rafraîchis en arrière-plan.
const PREFIXE="ecole-echecs-",CACHE=PREFIXE+"2";
const FICHIERS=["./", "index.html", "manifest.webmanifest", "icone-192.png", "icone-512.png", "icone-masque-512.png", "alegreya-latin-700-normal.woff2", "alegreya-sans-latin-400-normal.woff2", "alegreya-sans-latin-500-normal.woff2", "alegreya-sans-latin-700-normal.woff2"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PREFIXE)&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const copie=await c.match(e.request,{ignoreSearch:true});
    const reseau=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(copie){e.waitUntil(reseau.catch(()=>{}));return copie}
    return reseau;
  }));
});
