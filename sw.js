/* Service worker: lets the site open offline and load fast on repeat visits.
   - The page and the files it names are saved on install.
   - Pages: network first (so a new release shows up), falling back to the saved copy when offline.
   - Everything else on this site: saved copy first, refreshed in the background.
   - The music files and anything requested with a Range header are never touched (audio seeking needs the network).
   The cache name comes from the ?v= tag this file is registered with, so each release gets a fresh cache and old ones are deleted. */
const VERSION = new URL(self.location).searchParams.get("v") || "dev";
const CACHE = "pf-" + VERSION;

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const html = await (await fetch("./", { cache: "reload" })).text();
    // files the page loads from script rather than from the HTML, so the HTML scan below can't see them
    const urls = new Set(["./", "manifest.webmanifest", "assets/icons/icon-192.png", "js/bgfx-worker.js?v=" + VERSION, "assets/sfx/select.mp3",
      "assets/fonts/anton-400.woff2", "assets/fonts/archivo-400.woff2", "assets/fonts/archivo-600.woff2", "assets/fonts/archivo-800.woff2",
      "assets/cursors/p5r-normal.png", "assets/cursors/p5r-link.png", "assets/cursors/p3r-normal.png", "assets/cursors/p3r-link.png",
      "js/vendor/gsap.min.js?v=3.12.5", "js/vendor/ScrollTrigger.min.js?v=3.12.5"]);
    for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
      const u = m[1];
      if (/^(https?:|data:|mailto:|\/\/)/.test(u) || /\/music\/|\.pdf(\?|$)/.test(u) || u.startsWith("#")) continue;
      urls.add(u);
    }
    await Promise.all([...urls].map(u => cache.add(new Request(u, { cache: "reload" })).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("pf-") && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.includes("/assets/music/")) return;
  if (req.headers.has("range")) {   // media elements ask for byte ranges; the short sound effect is answered from the saved copy
    if (url.pathname.includes("/assets/sfx/")) e.respondWith(ranged(req));
    return;
  }
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put("./", c)); return res; })
      .catch(() => caches.match("./").then(r => r || caches.match(req))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req);
    const net = fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});

// answers a Range request for a saved file with a proper 206 response (browsers require that for audio)
async function ranged(req) {
  const hit = await caches.match(req.url.split("#")[0], { ignoreVary: true });
  if (!hit) return fetch(req);
  const buf = await hit.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range")) || [];
  const a = +m[1] || 0, z = Math.min(m[2] ? +m[2] : buf.byteLength - 1, buf.byteLength - 1);
  return new Response(buf.slice(a, z + 1), { status: 206, headers: { "Content-Type": hit.headers.get("Content-Type") || "audio/mpeg", "Content-Range": `bytes ${a}-${z}/${buf.byteLength}`, "Content-Length": String(z - a + 1), "Accept-Ranges": "bytes" } });
}
