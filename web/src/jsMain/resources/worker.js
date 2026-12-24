// Keeps the whole game on the machine, so a booth can lose its network and carry on.
const CACHE = "nine";
const FILES = ["./", "index.html", "style.css", "nine-seconds-web.mjs", "icon.svg", "manifest.webmanifest", "fonts/lilita-one.woff2", "fonts/figtree.woff2"];

self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

// The network first, so a new version shows at once. The kept copy when there is none.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.ok) {
          const copy = r.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
