/* Smoke test: every screen in every look, every project and skill link, theme and song switching, the screenshot gallery,
   and that nothing logs an error or fails to load. Run with: npm test */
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

    for (let i = 0; i < n; i++) {   // every project opens with a screenshot and at least one link
      if (tag === "desktop") { await p.hover(`.pj-item[data-idx="${i}"]`); await p.waitForTimeout(350); }
      else { await p.click(`.pj-item[data-idx="${i}"]`); await p.waitForTimeout(450); }
      const r = await p.evaluate(t => {
        const root = t === "desktop" ? document.getElementById("pj-detail") : document.getElementById("modal-body");
        const imgs = [...root.querySelectorAll(".shot img")];
        return { imgOk: imgs.length > 0 && imgs.every(x => x.complete && x.naturalWidth > 0), links: root.querySelectorAll(".actions a").length };
      }, tag);
      if (!r.imgOk) bad(`${label}: screenshot did not load for project ${i + 1}`);
      if (!r.links) bad(`${label}: no links for project ${i + 1}`);
      if (tag === "mobile") { await p.keyboard.press("Escape"); await p.waitForTimeout(400); }
    }

    if (theme === "p5" || tag === "desktop") {   // gallery switching
      await p.goto(base + "#projects"); await p.waitForTimeout(2200);
      const thumbs = p.locator(".thumb-btn");
      if (tag === "desktop" && await thumbs.count() > 1) {
        const before = await p.evaluate(() => document.querySelector(".shot img").src);
        await thumbs.nth(1).click(); await p.waitForTimeout(800);
        if (before === await p.evaluate(() => document.querySelector(".shot img").src)) bad(`${label}: gallery did not switch`);
      }
    }

    await p.goto(base + "#skills"); await p.waitForTimeout(2400);   // every skill has linked projects or a note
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

    for (const s of ["about", "contact"]) {   // the other screens render
      await p.goto(base + "#" + s); await p.waitForTimeout(1800);
      if (await p.evaluate(() => document.body.dataset.screen) !== s) bad(`${label}: ${s} did not open`);
    }
    await p.context().close();
  }

  // look and song switching with T, in the worker path and in the main-thread fallback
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
