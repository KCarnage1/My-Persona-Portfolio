/* npm test: smoke test, then the accessibility scan. Exits non-zero on any problem. */
const { start } = require("./server");
const smoke = require("./smoke"), axe = require("./axe");
(async () => {
  const { server, url } = await start();
  const a = await smoke.run(url), b = await axe.run(url);
  server.close();
  const all = [...a.map(x => "smoke: " + x), ...b.map(x => "axe: " + x)];
  console.log(all.length ? "\nFAILED\n- " + all.join("\n- ") : "\nAll checks passed.");
  process.exit(all.length ? 1 : 0);
})();
