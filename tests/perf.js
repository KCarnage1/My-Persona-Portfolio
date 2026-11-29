/* Performance report: frame times and main-thread busy time per screen and look, with the CPU slowed 4x as a stand-in for a weaker
   machine. It reports numbers rather than failing on speed, because speed depends on the machine running it. */
const { chromium, THEMES, newPage } = require("./lib");
const { start } = require("./server");

start().then(async ({ server, url }) => {
  const b = await chromium.launch(), rows = [];
  for (const theme of THEMES) for (const screen of ["", "skills", "contact"]) {
    const p = await newPage(b, { viewport: { width: 1728, height: 1000 }, theme }), c = await p.context().newCDPSession(p);
    await c.send("Emulation.setCPUThrottlingRate", { rate: +process.env.CPU || 4 }); await c.send("Performance.enable");
    await p.goto(url + (screen ? "#" + screen : "")); await p.waitForTimeout(3500);
    const m = async () => Object.fromEntries((await c.send("Performance.getMetrics")).metrics.map(x => [x.name, x.value]));
    const a = await m();
    const fr = await p.evaluate(() => new Promise(res => { const d = []; let l = performance.now(), t0 = l; const f = t => { d.push(t - l); l = t; t - t0 < 2500 ? requestAnimationFrame(f) : res(d); }; requestAnimationFrame(f); }));
    const z = await m(); fr.sort((x, y) => x - y);
    rows.push(`${theme.padEnd(4)} ${(screen || "home").padEnd(8)} busy ${Math.round((z.TaskDuration - a.TaskDuration) / 2.5 * 100)}%  p50 ${fr[fr.length >> 1].toFixed(1)}ms  p99 ${fr[Math.floor(fr.length * .99)].toFixed(1)}ms  max ${fr[fr.length - 1].toFixed(1)}ms`);
    await p.context().close();
  }
  console.log(rows.join("\n")); await b.close(); server.close();
});
