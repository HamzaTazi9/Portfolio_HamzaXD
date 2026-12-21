// gebruik: node elpos.js <uit.json> [breedtes]
// Positie en grootte van ALLE zichtbare elementen (in DOM-volgorde) per pagina en breedte, voor voor/na-vergelijking.
const { chromium } = require("playwright");
const fs = require("fs");
const { PAGES, openPage } = require("./common");
function grab() {
  const out = [];
  for (const el of document.body.querySelectorAll("*")) {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (cs.display === "none" || (r.width === 0 && r.height === 0)) continue;
    const fixed = el.closest("#navbar,.progress-bar");
    out.push([el.tagName.toLowerCase() + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : ""), +r.left.toFixed(1), +(r.top + (fixed ? 0 : scrollY)).toFixed(1), +r.width.toFixed(1), +r.height.toFixed(1), (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) ? 1 : 0]);
  }
  return out;
}
(async () => {
  const widths = (process.argv[3] || "390,768,1280,1440").split(",").map(Number);
  const browser = await (require("playwright")[process.env.ENGINE || "chromium"]).launch(process.env.ENGINE && process.env.ENGINE !== "chromium" ? {} : { executablePath: process.env.CHROME || undefined });
  const res = {};
  for (const w of widths) {
    res[w] = {};
    for (const p of PAGES) {
      const { ctx, page } = await openPage(browser, p, w);
      res[w][p] = { sh: await page.evaluate(() => document.documentElement.scrollHeight), sw: await page.evaluate(() => document.documentElement.scrollWidth), els: await page.evaluate(grab) };
      await ctx.close();
    }
  }
  fs.writeFileSync(process.argv[2], JSON.stringify({ gemeten: new Date().toISOString(), res }));
  await browser.close();
})();
