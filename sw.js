const CACHE = 'fydito-static-v1';
const base = new URL(self.registration.scope);
const url = path => new URL(path, base).href;
const files = new Set(["fydito-hero.png", "fydito-ui.css", "fydito.png", "fydito-ui.js", "index.html", "juegos/index.html", "flow/index.html", "qr/index.html", "pdf/fydito.png", "pdf/index.html", "radios/vinilo10.gif", "radios/vinilo3.gif", "radios/vinilo2.gif", "radios/vinilo8.gif", "radios/vinilo1.gif", "radios/fydito.png", "radios/vinilo4.gif", "radios/vinilo5.gif", "radios/vinilo.gif", "radios/script.js", "radios/vinilo9.gif", "radios/index.html", "radios/vinilo6.gif", "radios/vinilo7.gif", "voicercreator/fydito.png", "voicercreator/index.html", "links/fydito.png", "links/index.html", "calendarios/index.html", "notas/fydito.png", "notas/index.html", "voicercreator/img/guia-captura.png", "voicercreator/img/casete.gif", "manifest.webmanifest", "pwa.js", "offline.html", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"]);
const core = ['index.html','offline.html','fydito.png','fydito-hero.png','pwa.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','fydito-ui.css','fydito-ui.js','calendarios/index.html','notas/index.html'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(core.map(url)))));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const req = event.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== base.origin || !u.pathname.startsWith(base.pathname) || req.headers.has('range')) return;
  let path = u.pathname.slice(base.pathname.length);
  if (!path || path.endsWith('/')) path += 'index.html';
  if (!files.has(path)) return;
  const key = url(path);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(req);
      if (response.ok && response.type === 'basic') { try { await cache.put(key, response.clone()); } catch (_) {} }
      return response;
    } catch (_) {
      return await cache.match(key) || (req.mode === 'navigate' ? await cache.match(url('offline.html')) : Response.error());
    }
  })());
});
