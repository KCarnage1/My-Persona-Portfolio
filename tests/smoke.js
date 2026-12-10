const { chromium, THEMES, collector, newPage } = require("./lib");
const { start } = require("./server");

async function run(base) {
  const problems = [], log = [];
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const bad = m => problems.push(m);

  for (const theme of THEMES) for (const [viewport, tag] of [[{ width: 1360, height: 900 }, "desktop"], [{ width: 390, height: 844 }, "mobile"]]) {
    const label = `${theme} ${tag}`, p = await newPage(b, { viewport, theme });
    collector(label, problems)(p);
    await p.goto(base + "#projects"); await p.waitForTimeout(2600);
    const fonts = await p.evaluate(() => document.fonts.ready.then(() => [...document.fonts].filter(f => f.status === "loaded").map(f => f.family.replace(/"/g, "") + " " + f.weight)));
    if (!fonts.some(f => f.startsWith("Anton")) || !fonts.some(f => f.startsWith("Archivo"))) bad(`${label}: local fonts did not load (${fonts.join(", ")})`);
    const n = await p.$$eval(".pj-item", e => e.length);
    if (n < 8) bad(`${label}: only ${n} projects listed`);

    for (let i = 0; i < n; i++) {
      if (tag === "desktop") { await p.hover(`.pj-item[data-idx="${i}"]`); await p.waitForTimeout(350); }
      else { await p.click(`.pj-item[data-idx="${i}"]`); await p.waitForTimeout(450); }
      const r = await p.evaluate(t => {
        const root = t === "desktop" ? document.getElementById("pj-detail") : document.getElementById("modal-body");
        const imgs = [...root.querySelectorAll(".shot img")];
        return { imgOk: imgs.length > 0 && imgs.every(x => x.complete && x.naturalWidth > 0), links: root.querySelectorAll(".actions a").length, study: root.querySelectorAll(".study dd").length === 4 };
      }, tag);
      if (!r.imgOk) bad(`${label}: screenshot did not load for project ${i + 1}`);
      if (!r.links) bad(`${label}: no links for project ${i + 1}`);
      if (!r.study) bad(`${label}: project ${i + 1} has no case study`);
      if (tag === "mobile") { await p.keyboard.press("Escape"); await p.waitForTimeout(400); }
    }

    if (theme === "p5" || tag === "desktop") {
      await p.goto(base + "#projects"); await p.waitForTimeout(2200);
      const thumbs = p.locator(".thumb-btn");
      if (tag === "desktop" && await thumbs.count() > 1) {
        const before = await p.evaluate(() => document.querySelector(".shot img").src);
        await thumbs.nth(1).click(); await p.waitForTimeout(800);
        if (before === await p.evaluate(() => document.querySelector(".shot img").src)) bad(`${label}: gallery did not switch`);
      }
    }

    await p.goto(base + "#skills"); await p.waitForTimeout(2400);
    let links = 0;
    for (let g = 0; g < 3; g++) {
      await p.click("#sk-tab-" + g); await p.waitForTimeout(350);
      const count = await p.$$eval(".sk-item", e => e.length);
      for (let s = 0; s < count; s++) {
        await p.click(`.sk-item[data-si="${s}"]`); await p.waitForTimeout(100);
        const used = await p.$$eval(".sk-used button", x => x.length), none = (await p.$$(".sk-none")).length;
        if (!used && !none) bad(`${label}: a skill has neither projects nor a note`);
        links += used;
      }
    }
    log.push(`${label}: ${n} projects, ${links} skill links`);

    for (const s of ["about", "contact"]) {
      await p.goto(base + "#" + s); await p.waitForTimeout(1800);
      if (await p.evaluate(() => document.body.dataset.screen) !== s) bad(`${label}: ${s} did not open`);
    }
    await p.context().close();
  }

  for (const [name, init] of [["worker", () => {}], ["no-offscreen", () => { delete window.OffscreenCanvas; }]]) {
    const p = await newPage(b, { theme: "p5", music: true }); collector("switch " + name, problems)(p);
    await p.context().addInitScript(init);
    await p.goto(base); await p.waitForTimeout(2500);
    const mode = await p.evaluate(() => BGFX.mode);
    if (mode !== (name === "worker" ? "worker" : "main")) bad(`wallpaper mode was ${mode} in the ${name} case`);
    const want = [["p5r", "Last Surprise"], ["p3r", "Color Your Night"], ["p5", "Beneath the Mask"]];
    for (const [theme, song] of want) {
      await p.keyboard.press("t"); await p.waitForTimeout(2300);
      const s = await p.evaluate(() => ({ theme: document.documentElement.dataset.theme || "p5", title: document.getElementById("mp-title").textContent }));
      if (s.theme !== theme || s.title !== song) bad(`${name}: expected ${theme} / ${song}, got ${s.theme} / ${s.title}`);
    }
    await p.context().close();
  }

  for (const [viewport, tag] of [[{ width: 1360, height: 900 }, "desktop"], [{ width: 390, height: 844 }, "mobile"]]) {
    const p = await newPage(b, { viewport, theme: "p3r" }); collector("deep link " + tag, problems)(p);
    await p.goto(base + "#projects/nebula"); await p.waitForTimeout(3000);
    const title = await p.evaluate(t => (t === "desktop" ? document.querySelector("#pj-detail .pj-h") : document.getElementById("m-title"))?.textContent.trim(), tag);
    if (!/nebula/i.test(title || "")) bad(`${tag}: #projects/nebula opened "${title}"`);
    if (tag === "desktop") {
      await p.hover('.pj-item[data-idx="0"]'); await p.waitForTimeout(500);
      const h = await p.evaluate(() => location.hash);
      if (!/^#projects\/jiran/.test(h)) bad(`desktop: address did not follow the selected project (${h})`);
      await p.context().grantPermissions(["clipboard-read", "clipboard-write"]);
      await p.click("#pj-detail .copy-link"); await p.waitForTimeout(300);
      const clip = await p.evaluate(() => navigator.clipboard.readText());
      if (!/#projects\/jiran-connect$/.test(clip)) bad(`copy link gave "${clip}"`);
    }
    await p.context().close();
  }
  for (const f of ["manifest.webmanifest", "robots.txt", "sitemap.xml", "assets/icons/icon-192.png", "assets/icons/icon-512.png", "assets/icons/maskable-512.png", "assets/icons/apple-touch-icon.png", "sw.js", "cv.html", "404.html"]) {
    const r = await fetch(base + f); if (!r.ok) bad(`${f} returned ${r.status}`);
  }
  { const m = await (await fetch(base + "manifest.webmanifest")).json();
    if (!m.name || !m.icons.some(i => i.purpose === "maskable") || m.display !== "standalone") bad("manifest is missing name, maskable icon or standalone display"); }
  {
    const ctx = await b.newContext({ viewport: { width: 1360, height: 900 } }); await ctx.addInitScript(() => localStorage.setItem("pf:musicOn", "false"));
    const p = await ctx.newPage(); p.on("pageerror", e => bad("offline page error: " + e.message));
    const failed = []; p.on("requestfailed", r => { const u = r.url(); if (!/\/assets\/music\/|api\.github\.com/.test(u)) failed.push(u.replace(base, "/")); });
    await p.goto(base); await p.waitForTimeout(2500);
    await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(1500);
    await ctx.setOffline(true); await p.reload(); await p.waitForTimeout(2800);
    const ok = await p.evaluate(() => !!document.querySelector(".menu-item") && document.fonts.size > 0);
    if (!ok) bad("the site did not open offline");
    if (failed.length) bad("offline, these files were not available: " + failed.join(", "));
    await p.goto(base + "#about"); await p.waitForTimeout(1500);
    await ctx.close();
  }

  { const p = await newPage(b, { theme: "p3r" }); collector("gamepad", problems)(p);
    await p.addInitScript(() => { window.__pad = { buttons: Array.from({ length: 16 }, () => ({ pressed: false })), axes: [0, 0] }; navigator.getGamepads = () => [window.__pad]; });
    await p.goto(base); await p.waitForTimeout(3200);
    await p.evaluate(() => dispatchEvent(new Event("gamepadconnected")));
    const tap = async i => { await p.evaluate(i => { __pad.buttons[i].pressed = true; }, i); await p.waitForTimeout(120); await p.evaluate(i => { __pad.buttons[i].pressed = false; }, i); await p.waitForTimeout(160); };
    await tap(13); await tap(13);
    const sel = await p.evaluate(() => Model.state.menuIndex);
    if (sel !== 2) bad(`gamepad: d-pad down twice should select item 3, got ${sel}`);
    await tap(0); await p.waitForTimeout(2200);
    const scr = await p.evaluate(() => document.body.dataset.screen);
    if (scr !== "about") bad(`gamepad: A should open the selected section (About), got ${scr}`);
    await tap(5); await p.waitForTimeout(2200);
    if (await p.evaluate(() => document.body.dataset.screen) !== "contact") bad("gamepad: RB did not go to the next section");
    await tap(1); await p.waitForTimeout(2200);
    await p.context().close(); }
  for (const [theme, word] of [["p5", "TAKE YOUR TIME"], ["p5r", "CURTAIN UP"], ["p3r", "DARK HOUR"]]) {
    const p = await newPage(b, { theme }); await p.goto(base);
    await p.waitForTimeout(150);
    const txt = await p.evaluate(() => document.querySelector("#wipe-text .sr-only").textContent.trim());
    if (txt !== word) bad(`boot card for ${theme} said "${txt}", expected "${word}"`);
    await p.context().close();
  }

  { const { devices } = require("playwright");
    const ctx = await b.newContext({ ...devices["Pixel 5"] }); const p = await ctx.newPage(); collector("phone", problems)(p);
    const music = []; p.on("request", r => { if (r.url().includes("/assets/music/")) music.push(r.url()); });
    await p.goto(base); await p.waitForTimeout(3500);
    if (music.length) bad("phone: the song was requested before any tap (" + music.length + " requests)");
    await p.tap("#stage"); await p.waitForTimeout(3000);
    if (!music.length) bad("phone: the first tap did not start the music");
    const small = await p.evaluate(() => [...document.querySelectorAll("button,a,.menu-item,.tab,.pj-item,.sk-item,.chip,summary")].filter(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width && r.height && c.visibility !== "hidden" && (r.width < 40 || r.height < 40) && !e.classList.contains("skip-link") && !e.closest("[hidden]"); }).map(e => (e.id || e.className || e.tagName) + " " + Math.round(e.getBoundingClientRect().width) + "x" + Math.round(e.getBoundingClientRect().height)));
    if (small.length) bad("phone: tap targets under 40 px: " + small.slice(0, 5).join(", "));
    await ctx.close(); }

  await b.close();
  console.log(log.join("\n"));
  return problems;
}

module.exports = { run };
if (require.main === module) start().then(async ({ server, url }) => {
  const problems = await run(url); server.close();
  console.log(problems.length ? "\nSMOKE FAILED\n- " + problems.join("\n- ") : "\nSmoke test passed.");
  process.exit(problems.length ? 1 : 0);
});
