// gebruik: node lines.js <uit.json>   regellengte (tekens per regel) van lopende tekst op 390, 768 en 1440 px
const { chromium } = require("playwright");
const fs = require("fs");
const { PAGES, openPage } = require("./common");
function meet() {
  const out = [];
  for (const el of document.body.querySelectorAll("p, li, dd, figcaption")) {
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (cs.display === "none" || cs.visibility === "hidden" || r.width === 0) continue;
    if (el.closest("#navbar,footer,.hero-raster,[aria-hidden='true']")) continue;
    const txt = el.textContent.replace(/\s+/g, " ").trim();
    if (txt.length < 60) continue;
    // tekens per regel via Range per teken; tekst per regel wordt genormaliseerd (spaties uit de HTML-opmaak tellen niet mee)
    const lines = []; let top = null, cur = "";
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let t;
    while ((t = walker.nextNode())) {
      for (let i = 0; i < t.length; i++) {
        const rg = document.createRange(); rg.setStart(t, i); rg.setEnd(t, i + 1);
        const rc = rg.getClientRects()[0]; if (!rc || rc.height === 0) continue;
        const y = Math.round(rc.top);
        if (top === null) top = y;
        if (Math.abs(y - top) > 5) { lines.push(cur.replace(/\s+/g, " ").trim().length); cur = ""; top = y; }
        cur += t.data[i];
      }
    }
    lines.push(cur.replace(/\s+/g, " ").trim().length);
    const key = el.tagName.toLowerCase() + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/)[0] : "") + (el.parentElement && el.parentElement.className && typeof el.parentElement.className === "string" ? " in ." + el.parentElement.className.trim().split(/\s+/)[0] : "");
    out.push({ key, chars: txt.length, lines, width: Math.round(r.width), font: cs.fontSize });
  }
  return out;
}
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const res = {};
  for (const w of [390, 768, 1440]) {
    res[w] = {};
    for (const p of PAGES) { const { ctx, page } = await openPage(browser, p, w); res[w][p] = await page.evaluate(meet); await ctx.close(); }
  }
  fs.writeFileSync(process.argv[2], JSON.stringify({ gemeten: new Date().toISOString(), res }, null, 1));
  await browser.close();
})();
