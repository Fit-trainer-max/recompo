// Recompo: funciona sin conexión. Cada versión nueva de la app cambia VERSION y el móvil la descarga sola.
const VERSION='20261222152600';
const CORE='recompo-'+VERSION, LIBS='recompo-libs', FONTS='recompo-fonts';
const PRECACHE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','vendor/zxing.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CORE).then(c=>c.addAll(PRECACHE)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('recompo-')&&k!==CORE&&k!==LIBS&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  // tipografía: la guarda la primera vez
  if(u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com'){e.respondWith(caches.open(FONTS).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))));return}
  if(u.origin!==location.origin)return;// base de productos y demás: siempre por internet
  // lector de etiquetas: se descarga la primera vez que se usa y se queda guardado
  if(u.pathname.includes('/vendor/tesseract/')){e.respondWith(caches.open(LIBS).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
  if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(m=>m||fetch(r)));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)))});
