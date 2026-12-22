// Guarda o aplicativo no celular para abrir rápido; a tradução sempre usa a internet.
const CACHE = "tradutor-v1";
const ARQUIVOS = ["./", "index.html", "manifest.json", "icone-192.png", "icone-512.png", "icone-180.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((nomes) =>
    Promise.all(nomes.filter((n) => n !== CACHE).map((n) => caches.delete(n)))));
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (new URL(e.request.url).origin !== location.origin) return;
  // busca a versão nova primeiro; sem internet, usa a guardada
  e.respondWith(fetch(e.request).then((r) => {
    const copia = r.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copia));
    return r;
  }).catch(() => caches.match(e.request)));
});
