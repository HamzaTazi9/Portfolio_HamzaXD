// gebruik: node check.js <uit.json> [breedtes]   (standaard 390,768,1280,1440; 360 voor navbar-check apart)
// Paginahoogtes, overflow en hoogtes/posities van sleutelelementen.
const { chromium } = require("playwright");
const fs = require("fs");
const { PAGES, openPage } = require("./common");
const SEL = ["#navbar", ".nav-container", ".logo", ".hero", ".projects-page", ".case-hero", ".knop", ".knop-rand", ".taal-knop", "footer"];
function grab(sels) {
  const o = {};
  for (const s of sels) {
    const els = [...document.querySelectorAll(s)].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height; });
    o[s] = els.slice(0, 6).map((e) => { const r = e.getBoundingClientRect(); return { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10, y: Math.round((r.top + scrollY) * 10) / 10 }; });
  }
  return o;
}
(async () => {
  const out = process.argv[2];
  const widths = (process.argv[3] || "390,768,1280,1440").split(",").map(Number);
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const res = {};
  for (const w of widths) {
    res[w] = {};
    for (const p of PAGES) {
      const { ctx, page } = await openPage(browser, p, w);
      const r = await page.evaluate(() => ({ sh: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, iw: innerWidth }));
      r.overflow = r.sw > r.iw;
      r.el = await page.evaluate(grab, SEL);
      // elementen die rechts buiten beeld vallen
      r.buiten = await page.evaluate(() => [...document.body.querySelectorAll("*")].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.right > innerWidth + 1 && getComputedStyle(e).position !== "fixed" && !e.closest(".marquee,[class*=marquee],[class*=slider]"); }).slice(0, 5).map((e) => e.tagName.toLowerCase() + "." + (e.className || "")));
      res[w][p] = r;
      await ctx.close();
    }
  }
  const samen = {};
  for (const w of widths) samen[w] = { overflow: PAGES.filter((p) => res[w][p].overflow), hoogte: Object.fromEntries(PAGES.map((p) => [p, res[w][p].sh])) };
  fs.writeFileSync(out, JSON.stringify({ gemeten: new Date().toISOString(), samen, res }, null, 1));
  console.log(JSON.stringify(samen));
  await browser.close();
})();
