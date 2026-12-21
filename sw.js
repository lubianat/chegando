// Guarda a página no celular para abrir também sem internet.
const NOME='contracoes-16',ARQUIVOS=['./','index.html','qr.js','icon.svg','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NOME).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('contracoes-')&&n!==NOME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(NOME).then(async c=>{
    const salvo=await c.match(e.request,{ignoreSearch:true});
    const novo=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(salvo){e.waitUntil(novo.catch(()=>{}));return salvo}
    return novo;
  }));
});
