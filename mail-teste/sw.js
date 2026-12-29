/* TLIN — service worker v3.1 (teste): offline, atualização com aviso na página.
   Tolerante a ícone ausente: cada arquivo entra no cache sozinho, com catch.
   A integração GitHub só publica texto, então os PNG podem retornar 404 no
   teste online — isso NUNCA pode derrubar a instalação do service worker
   (era o defeito do cache.addAll: um 404 rejeitava tudo). No pacote local,
   onde os PNG existem, eles são cacheados normalmente. */
const CACHE = "tlin-v3.1";
/* núcleo em texto (sempre publicado) + PNG opcionais (pacote local) */
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./logo.svg",
  "./icons/logo.svg", "./icons/icon-192.svg", "./icons/icon-512.svg",
  "./icons/maskable-512.svg",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png", "./icons/favicon-64.png"];
self.addEventListener("install", e => {
  /* sem skipWaiting: a nova versão espera e a página oferece "Atualizar agora".
     Cache individual com catch: arquivo ausente (404) é só pulado. */
  e.waitUntil(caches.open(CACHE).then(c =>
    Promise.allSettled(ASSETS.map(u => c.add(u).catch(() => null)))));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("message", e => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    /* página: rede primeiro (versão nova chega), cache se offline */
    e.respondWith(fetch(req).then(r => {
      if (r.ok) {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put("./index.html", copy));
      }
      return r;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  /* ícones/manifest: cache primeiro (rápido), rede atualiza em segundo plano.
     Ícone PNG ausente (404 no teste online) cai para o logo.svg em cache,
     em vez de devolver erro para a página/instalação. */
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => {
      if (r.ok) {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return r;
      }
      if (/\/icons\/[^/]+\.png$/.test(new URL(req.url).pathname))
        return caches.match("./logo.svg").then(svg => svg || r);
      return r;
    }).catch(() => hit || caches.match("./logo.svg"));
    return hit || net;
  }));
});
