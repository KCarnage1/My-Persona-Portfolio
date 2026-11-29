/* Accessibility scan with axe-core: every screen and dialog, in every look, on desktop and mobile, in sRGB and Display P3.
   Fails on any violation. Set AXE_SRC to point at axe.min.js if axe-core is installed somewhere unusual. */
const fs = require("fs");
const { chromium, THEMES, newPage } = require("./lib");
const { start } = require("./server");
const axeSrc = fs.readFileSync(process.env.AXE_SRC || require.resolve("axe-core/axe.min.js"), "utf8");

async function run(base, { themes = THEMES, gamuts = ["srgb", "p3"] } = {}) {
  const found = [], b = await chromium.launch();
  const scan = async (p, label) => {
    await p.evaluate(axeSrc);
    const r = await p.evaluate(() => axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] } }));
    for (const v of r.violations) found.push(`${label}: [${v.impact}] ${v.id} (${v.help}) e.g. ${v.nodes[0].target.join(" ")}`);
    return r.violations.length;
  };
  for (const theme of themes) for (const gamut of gamuts) for (const [viewport, tag] of [[{ width: 1360, height: 900 }, "desktop"], [{ width: 390, height: 844 }, "mobile"]]) {
    const L = `${theme}/${gamut}/${tag}`, p = await newPage(b, { viewport, theme, gamut });
    await p.goto(base); await p.waitForTimeout(2400); await scan(p, L + " home");
    for (const [key, name] of [["1", "projects"], ["e", "skills"], ["e", "about"], ["e", "contact"]]) { await p.keyboard.press(key); await p.waitForTimeout(2400); await scan(p, `${L} ${name}`); }
    await p.keyboard.press("?"); await p.waitForTimeout(600); await scan(p, L + " help"); await p.keyboard.press("Escape"); await p.waitForTimeout(500);
    await p.keyboard.press("/"); await p.waitForTimeout(600); await scan(p, L + " quick jump"); await p.keyboard.press("Escape"); await p.waitForTimeout(500);
    await p.click("#music-btn"); await p.waitForTimeout(500); await scan(p, L + " music player"); await p.keyboard.press("Escape"); await p.waitForTimeout(400);
    await p.goto(base + "cv.html"); await p.waitForTimeout(500); await scan(p, L + " cv page");
    await p.goto(base + "404.html"); await p.waitForTimeout(500); await scan(p, L + " 404 page");
    await p.goto(base + "#projects"); await p.waitForTimeout(2400);
    if (tag === "mobile") { await p.click('.pj-item[data-idx="4"]'); await p.waitForTimeout(800); await scan(p, L + " project details"); }
    await p.context().close();
  }
  await b.close();
  return found;
}
module.exports = { run };
if (require.main === module) start().then(async ({ server, url }) => {
  const themes = process.env.TH ? process.env.TH.split(",") : THEMES, gamuts = process.env.GAMUT ? process.env.GAMUT.split(",") : ["srgb", "p3"];
  const found = await run(url, { themes, gamuts }); server.close();
  console.log(found.length ? "\nAXE FAILED\n- " + found.join("\n- ") : "\naxe: no violations.");
  process.exit(found.length ? 1 : 0);
});
