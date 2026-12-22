// gebruik: ENGINE=chromium|webkit|firefox LANGQ=en BASE=... node r3.js <uit.json> [breedtes]
// Overflow, paginahoogte, afgekapte tekst en overlappende tekst, per browser en taal.
const pw = require("playwright");
const fs = require("fs");
const { PAGES, openPage } = require("./common");
function analyse() {
  const iw = innerWidth;
  const skip = (el) => el.closest(".hero-raster,.hero-tekenvlak,.ontwerp-kader,.logo-kader,.hero-licht,[aria-hidden='true'],.reveal:not(.active)") ;
  const leaf = [];
  const clip = [], buiten = [];
  for (const el of document.body.querySelectorAll("*")) {
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (cs.display === "none" || cs.visibility === "hidden" || (r.width === 0 && r.height === 0)) continue;
    const key = el.tagName.toLowerCase() + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/)[0] : "");
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (cs.position !== "fixed" && r.right > iw + 1 && !el.closest("#navbar,.hero,.coming-soon-visual,.hulplijn")) buiten.push(key + " right=" + Math.round(r.right));
    // afgekapt: overflow verborgen en inhoud groter dan het vak
    if ((cs.overflowX !== "visible" || cs.overflowY !== "visible") && !skip(el) && el.id !== "navbar" && !["HTML", "BODY"].includes(el.tagName)) {
      if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) clip.push(key + ` sw${el.scrollWidth}/cw${el.clientWidth} sh${el.scrollHeight}/ch${el.clientHeight}`);
    }
    if (hasText && !skip(el)) leaf.push({ key, r, el, txt: el.textContent.trim().slice(0, 24) });
  }
  // overlap tussen tekstelementen (niet in elkaar genest), > 4 px2
  const overlap = [];
  for (let i = 0; i < leaf.length; i++) for (let j = i + 1; j < leaf.length; j++) {
    const a = leaf[i], b = leaf[j];
    if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
    const ox = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), oy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (ox > 2 && oy > 2 && ox * oy > 4) overlap.push(`${a.key}("${a.txt}") x ${b.key}("${b.txt}") ${Math.round(ox)}x${Math.round(oy)}`);
  }
  // tekst die uit het eigen vak steekt: element met nowrap/knop waarvan tekst breder dan de padding-box
  const uitvak = [];
  for (const o of leaf) {
    const cs = getComputedStyle(o.el);
    if (["A", "BUTTON", "SPAN", "B"].includes(o.el.tagName) && o.el.scrollWidth > o.el.clientWidth + 1 && cs.display !== "inline") uitvak.push(o.key + ` sw${o.el.scrollWidth}/cw${o.el.clientWidth}`);
  }
  // knoppen/labels die over meer regels breken dan 1 (ter info)
  const wrap = [];
  for (const o of leaf) if (/^(A|BUTTON)$/.test(o.el.tagName) && /knop|nav-back|lang|footer-top/.test(o.el.className + o.key) && o.r.height > parseFloat(getComputedStyle(o.el).fontSize) * 3.2) wrap.push(o.key + " h=" + Math.round(o.r.height));
  const uniq = (a) => [...new Set(a)].slice(0, 12);
  return { sh: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, iw, overflow: document.documentElement.scrollWidth > iw, buiten: uniq(buiten), clip: uniq(clip), overlap: uniq(overlap), uitvak: uniq(uitvak), wrap: uniq(wrap), lang: document.documentElement.lang };
}
(async () => {
  const out = process.argv[2];
  const widths = (process.argv[3] || "360,390,768,1280,1440").split(",").map(Number);
  const engine = process.env.ENGINE || "chromium";
  const opts = engine === "chromium" ? { executablePath: process.env.CHROME || undefined } : {};
  const browser = await pw[engine].launch(opts);
  const res = {};
  for (const w of widths) {
    res[w] = {};
    for (const p of PAGES) {
      const { ctx, page } = await openPage(browser, p, w);
      res[w][p] = await page.evaluate(analyse);
      await ctx.close();
    }
  }
  fs.writeFileSync(out, JSON.stringify({ gemeten: new Date().toISOString(), engine, lang: process.env.LANGQ || "nl", version: browser.version(), res }, null, 1));
  await browser.close();
})();
