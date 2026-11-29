/* Cross-browser check: the same short journey in Firefox and WebKit (Safari's engine), if Playwright has them installed:
   open the site, visit every screen, switch looks, and make sure nothing logs an error. Reports which wallpaper backend each used.
   Install them with: npx playwright install firefox webkit */
const pw = require("playwright");
const { start } = require("./server");

start().then(async ({ server, url }) => {
  let failed = 0;
  for (const name of ["firefox", "webkit"]) {
    let b; try { b = await pw[name].launch(); } catch { console.log(`${name}: not installed, skipped`); continue; }
    const p = await (await b.newContext({ viewport: { width: 1360, height: 900 } })).newPage(), errs = [];
    await p.addInitScript(() => localStorage.setItem("pf:musicOn", "false"));
    p.on("pageerror", e => errs.push(e.message)); p.on("console", m => { if (m.type() === "error" && !/api\.github|formsubmit|ERR_|status of/.test(m.text())) errs.push(m.text().slice(0, 140)); });
    await p.goto(url); await p.waitForTimeout(3000);
    const seen = [];
    for (const key of ["1", "e", "e", "e", "Escape"]) { await p.keyboard.press(key); await p.waitForTimeout(1800); seen.push(await p.evaluate(() => document.body.dataset.screen)); }
    for (let i = 0; i < 3; i++) { await p.keyboard.press("t"); await p.waitForTimeout(1800); }
    const mode = await p.evaluate(() => BGFX.mode), fonts = await p.evaluate(() => [...document.fonts].filter(f => f.status === "loaded").length);
    const ok = seen.join() === "projects,skills,about,contact,home" && !errs.length && fonts >= 2;
    console.log(`${name}: ${ok ? "ok" : "PROBLEM"}  screens ${seen.join(">")}  wallpaper ${mode}  fonts loaded ${fonts}${errs.length ? "  errors: " + errs.join(" | ") : ""}`);
    if (!ok) failed++;
    await b.close();
  }
  server.close(); process.exit(failed ? 1 : 0);
});
