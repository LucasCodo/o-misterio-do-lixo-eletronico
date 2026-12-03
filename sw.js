const CACHE_NAME = "misterio-lixo-eletronico-v6";

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./js/data/dossie.js",
  "./js/state.js",
  "./js/accessibility.js",
  "./js/card-exporter.js",
  "./js/missions.js",
  "./js/app.js",
  "./assets/icons/icon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/images/hero-investigacao.jpg",
  "./assets/images/missao-1-descarte.jpg",
  "./assets/images/missao-2-desinformacao.jpg",
  "./assets/images/missao-3-decisao.jpg",
  "./assets/images/missao-4-futuro.jpg",
  "./assets/images/item-celular.jpg",
  "./assets/images/item-carregador.jpg",
  "./assets/images/item-notebook.jpg",
  "./assets/images/item-impressora.jpg",
  "./assets/images/item-teclado.svg",
  "./assets/images/item-fone.svg",
  "./assets/images/item-pilhas.svg",
  "./assets/images/item-lampada.svg",
  "./assets/images/item-caderno.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
