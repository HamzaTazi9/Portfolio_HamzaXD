// gebruik: node interactie.js <uit.json>   (Chromium; hover op 1440 px, focus-visible via Tab op 1440 en 390 px)
// Per interactief element: computed stijl in rust, bij hover en bij focus-visible, layoutverschuiving bij hover, contrast van de focusring.
const { chromium } = require("playwright");
const fs = require("fs");
const { PAGES, openPage } = require("./common");
const HELPER = `
window.__h = {
  CAND: 'a[href], button, [tabindex]:not([tabindex="-1"]), input, select, textarea, summary',
  list() {
    return [...document.querySelectorAll(this.CAND)].map((el, i) => { el.dataset.ix = i; return el; }).filter((el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; }).map((el) => Number(el.dataset.ix));
  },
  snap(el) {
    const cs = getComputedStyle(el), r = el.getBoundingClientRect(), o = {};
    for (const p of ["color", "backgroundColor", "borderTopColor", "borderTopWidth", "outlineStyle", "outlineWidth", "outlineColor", "outlineOffset", "boxShadow", "textDecorationLine", "transform", "opacity"]) o[p] = cs[p];
    o.rect = [r.left, r.top, r.width, r.height].map((v) => +v.toFixed(1));
    const sib = el.nextElementSibling, par = el.parentElement;
    o.layout = [el, par, sib].map((e) => (e ? [e.offsetLeft, e.offsetTop, e.offsetWidth, e.offsetHeight] : null));
    o.doc = document.documentElement.scrollHeight;
    let bg = "rgb(255, 255, 255)", n = el.parentElement;
    while (n) { const b = getComputedStyle(n).backgroundColor; const m = b.match(/[\\d.]+/g); if (m && (m.length === 3 || +m[3] > 0.5)) { bg = b; break; } n = n.parentElement; }
    o.parentBg = bg;
    o.name = el.tagName.toLowerCase() + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\\s+/)[0] : "") + ' "' + (el.textContent || el.getAttribute("aria-label") || "").trim().replace(/\\s+/g, " ").slice(0, 24) + '"';
    return o;
  },
};`;
function lum(c) { const m = c.match(/[\d.]+/g).map(Number); const [r, g, b] = m.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
const ratio = (a, b) => { const x = lum(a), y = lum(b); return +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2); };
const shift = (a, b) => JSON.stringify(a.layout) !== JSON.stringify(b.layout) || a.doc !== b.doc;
(async () => {
  const out = process.argv[2];
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const res = {};
  for (const w of [1440, 390]) {
    res[w] = {};
    for (const p of PAGES) {
      const { ctx, page } = await openPage(browser, p, w);
      await page.evaluate(HELPER);
      const ixs = await page.evaluate(() => window.__h.list());
      const rows = [];
      // rust + hover (alleen 1440)
      for (const ix of ixs) {
        const sel = `[data-ix="${ix}"]`;
        await page.mouse.move(2, 2);
        await page.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center", behavior: "instant" }), sel);
        await page.waitForTimeout(250);
        const rust = await page.evaluate((s) => window.__h.snap(document.querySelector(s)), sel);
        let hover = null, hoverShift = null;
        if (w === 1440) {
          const box = await page.locator(sel).boundingBox();
          await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
          await page.waitForTimeout(500);
          hover = await page.evaluate((s) => window.__h.snap(document.querySelector(s)), sel);
          hoverShift = shift(rust, hover);
          await page.mouse.move(2, 2);
        }
        rows.push({ ix, name: rust.name, rust, hover, hoverShift });
      }
      // focus-visible via Tab
      await page.mouse.move(2, 2);
      await page.evaluate(() => { window.scrollTo({ top: 0, behavior: "instant" }); document.activeElement && document.activeElement.blur(); });
      const byIx = Object.fromEntries(rows.map((r) => [r.ix, r]));
      const seen = new Set();
      for (let i = 0; i < ixs.length + 15; i++) {
        await page.keyboard.press("Tab");
        await page.waitForTimeout(120);
        const f = await page.evaluate(() => { const el = document.activeElement; if (!el || !el.dataset || el.dataset.ix === undefined) return null; return { ix: Number(el.dataset.ix), fv: el.matches(":focus-visible"), snap: window.__h.snap(el) }; });
        if (f && byIx[f.ix] && !seen.has(f.ix)) { seen.add(f.ix); byIx[f.ix].focus = f.snap; byIx[f.ix].fv = f.fv; }
      }
      for (const r of rows) {
        if (r.focus) {
          const f = r.focus, ru = r.rust;
          r.ringContrast = f.outlineStyle !== "none" && parseFloat(f.outlineWidth) > 0 ? ratio(f.outlineColor, f.parentBg) : null;
          r.otherChange = ["color", "backgroundColor", "borderTopColor", "boxShadow", "textDecorationLine"].filter((k) => f[k] !== ru[k]);
        }
      }
      res[w][p] = rows;
      await ctx.close();
    }
  }
  fs.writeFileSync(out, JSON.stringify({ gemeten: new Date().toISOString(), res }, null, 1));
  await browser.close();
})();
