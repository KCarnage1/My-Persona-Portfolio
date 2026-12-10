importScripts("bgfx-core.js" + self.location.search);
let api = null;
const raf = self.requestAnimationFrame ? f => self.requestAnimationFrame(f) : null;
self.onmessage = e => {
  const d = e.data;
  if (d.type === "probe") {
    let ok = !!raf && typeof OffscreenCanvas !== "undefined";
    if (ok) { try { ok = !!new OffscreenCanvas(2, 2).getContext("2d"); } catch { ok = false; } }
    self.postMessage({ type: ok ? "ready" : "unsupported" });
  } else if (d.type === "init") {
    if (self.fonts && typeof FontFace !== "undefined" && d.fontUrl) new FontFace("Anton", `url(${d.fontUrl})`).load().then(ff => self.fonts.add(ff)).catch(() => {});
    api = createBgfx(d.canvas, { reduced: d.reduced, p3: d.p3, coarse: d.coarse, maxPx: 3.2e6, raf, makeLayer: (w, h) => new OffscreenCanvas(w, h) });
    api.resize(d.w, d.h, d.dpr); api.set(d.scene, d.theme); api.start();
  } else if (!api) return;
  else if (d.type === "resize") api.resize(d.w, d.h, d.dpr);
  else if (d.type === "mouse") api.mouse(d.x, d.y);
  else if (d.type === "set") api.set(d.scene, d.theme);
  else if (d.type === "paused") api.setPaused(d.on);
  else if (d.type === "hold") api.hold(d.on);
  else if (d.type === "stats") self.postMessage({ type: "stats", data: api.stats() });
};
