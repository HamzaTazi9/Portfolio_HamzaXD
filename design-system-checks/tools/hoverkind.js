// gebruik: node hoverkind.js <uit.json>   hover op kaarten/rijen: wat verandert er in de kindelementen en verschuift er iets in de lay-out?
const { chromium } = require("playwright");
const fs = require("fs");
const { PAGES, openPage } = require("./common");
const SEL = [".project-item", ".contact-row", ".skill-fase", ".life-item", ".meer-projecten", ".case-next", ".footer-top", ".nav-links a"];
function snap([rootSel, idx]) {
  const root = document.querySelectorAll(rootSel)[idx];
  const o = { doc: document.documentElement.scrollHeight, els: [] };
  for (const el of [root, ...root.querySelectorAll("*")]) {
    const cs = getComputedStyle(el);
    o.els.push({ k: el.tagName.toLowerCase() + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/)[0] : ""), off: [el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight], st: [cs.color, cs.backgroundColor, cs.borderTopColor, cs.transform, cs.opacity, cs.boxShadow].join("|") });
  }
  // lay-out van de omgeving: volgende en vorige sibling van de wortel
  const sib = [root.previousElementSibling, root.nextElementSibling].map((e) => (e ? [e.offsetTop, e.offsetHeight] : null));
  o.sib = sib; return o;
}
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const res = [];
  for (const p of PAGES) {
    const { ctx, page } = await openPage(browser, p, 1440);
    for (const s of SEL) {
      const n = await page.locator(s).count();
      for (let i = 0; i < Math.min(n, 3); i++) {
        const el = page.locator(s).nth(i);
        if (!(await el.isVisible())) continue;
        await el.scrollIntoViewIfNeeded(); await page.mouse.move(2, 2); await page.waitForTimeout(500);
        const a = await page.evaluate(snap, [s, i]);
                await el.hover(); await page.waitForTimeout(600);
        const b = await page.evaluate(snap, [s, i]);
        const layout = [], visueel = [];
        a.els.forEach((x, j) => { const y = b.els[j]; if (!y) return; if (JSON.stringify(x.off) !== JSON.stringify(y.off)) layout.push(x.k + " " + x.off + " -> " + y.off); if (x.st !== y.st) visueel.push(x.k); });
        res.push({ p, s, i, doc: [a.doc, b.doc], sib: JSON.stringify(a.sib) === JSON.stringify(b.sib) ? "gelijk" : a.sib + " -> " + b.sib, layout: layout.slice(0, 4), aantalVisueel: visueel.length, visueel: [...new Set(visueel)].slice(0, 6) });
        await page.mouse.move(2, 2); await page.waitForTimeout(300);
      }
    }
    await ctx.close();
  }
  fs.writeFileSync(process.argv[2], JSON.stringify({ gemeten: new Date().toISOString(), res }, null, 1));
  await browser.close();
})();
