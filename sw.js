/* Service worker: permite usar la app sin conexión.
   Al cambiar archivos, sube VERSION (y el ?v= de index.html). */
const VERSION = "v11";
const CACHE = "estudio-master-" + VERSION;
const ARCHIVOS = [
  "./",
  "index.html",
  "css/estilos.css?v=11",
  "js/app.js?v=11",
  "data/flamenco.js?v=11",
  "data/tradicion-oral.js?v=11",
  "manifest.webmanifest",
  "img/icono.svg",
  "img/icono-180.png",
  "img/icono-192.png",
  "img/icono-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("estudio-master-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const propio = url.origin === location.origin;
  const fuentes = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!propio && !fuentes) return; // YouTube y enlaces externos: siempre a la red

  // Página: primero la red (para ver la última versión), si no hay conexión, la guardada.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put("./", c)); return r; })
        .catch(() => caches.match("./").then(r => r || caches.match("index.html")))
    );
    return;
  }

  // Resto (css, js, datos, iconos, tipografías): lo guardado al instante y se actualiza por detrás.
  e.respondWith(
    caches.match(req).then(guardado => {
      const red = fetch(req).then(r => {
        if (r && (r.ok || r.type === "opaque")) { const c = r.clone(); caches.open(CACHE).then(k => k.put(req, c)); }
        return r;
      }).catch(() => guardado);
      return guardado || red;
    })
  );
});
