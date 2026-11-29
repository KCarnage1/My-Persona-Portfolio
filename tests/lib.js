const { chromium } = require("playwright");
const THEMES = ["p5", "p5r", "p3r"];
// the page tries a few things that legitimately fail offline or in a sandbox
const IGNORED = /tunnel|api\.github\.com|formsubmit|fonts\.(googleapis|gstatic)|status of (40[134]|403)|ERR_(PROXY|TUNNEL|NAME|INTERNET|CONNECTION)/i;

function collector(label, problems) {
  return page => {
    page.on("pageerror", e => problems.push(`${label} page error: ${e.message}`));
    page.on("console", m => { if (m.type() === "error" && !IGNORED.test(m.text()) && !/Failed to load resource: net::ERR_INTERNET_DISCONNECTED/.test(m.text())) problems.push(`${label} console: ${m.text().slice(0, 160)}`); });
    // the site must only talk to itself, plus the two things it does on purpose (the GitHub repo list and the contact relay)
    page.on("request", r => { const u = r.url(); if (!/^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(u) && !/^https:\/\/(api\.github\.com|formsubmit\.co)\//.test(u)) problems.push(`${label} outside request: ${u.slice(0, 100)}`); });
    page.on("response", r => { if (r.status() >= 400 && r.url().startsWith("http://127.0.0.1")) problems.push(`${label} HTTP ${r.status()} ${r.url()}`); });
  };
}
async function newPage(browser, { viewport, theme = "p5", gamut, music = false } = {}) {
  const ctx = await browser.newContext({ viewport: viewport || { width: 1360, height: 900 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(([t, m]) => { localStorage.setItem("pf:theme", JSON.stringify(t)); localStorage.setItem("pf:musicOn", JSON.stringify(m)); }, [theme, music]);
  const page = await ctx.newPage();
  if (gamut) { const c = await ctx.newCDPSession(page); await c.send("Emulation.setEmulatedMedia", { features: [{ name: "color-gamut", value: gamut }] }); }
  return page;
}
module.exports = { chromium, THEMES, collector, newPage };
