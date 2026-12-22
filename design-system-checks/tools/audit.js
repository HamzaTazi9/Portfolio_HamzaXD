// gebruik: node audit.js <uit.json> [breedtes]
// Paritietsaudit: per element computed typografie + welk --text-* token de CSS-regel gebruikt (via CSSOM).
const { chromium } = require("playwright");
const fs = require("fs");
const { PAGES, openPage } = require("./common");

function collect() {
  // actieve regels (media-voorwaarden die nu gelden), in volgorde
  const rules = [];
  const walk = (list) => {
    for (const r of list) {
      if (r.type === 1) rules.push(r);
      else if (r.type === 4) { if (matchMedia(r.conditionText || r.media.mediaText).matches) walk(r.cssRules); }
    }
  };
  for (const ss of document.styleSheets) { try { walk(ss.cssRules); } catch (e) {} }
  const tokenOf = (el) => {
    let tok = null, sel = null;
    for (const r of rules) {
      const v = r.style.getPropertyValue("font-size");
      if (!v) continue;
      let ok = false; try { ok = el.matches(r.selectorText); } catch (e) {}
      if (ok) { tok = v.trim(); sel = r.selectorText; }
    }
    return { tok, sel };
  };
  const out = [];
  for (const el of document.body.querySelectorAll("*")) {
    if (["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "PATH", "BR"].includes(el.tagName.toUpperCase())) continue;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (cs.display === "none" || cs.visibility === "hidden" || (r.width === 0 && r.height === 0)) continue;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const fs_ = parseFloat(cs.fontSize);
    const lh = cs.lineHeight === "normal" ? null : parseFloat(cs.lineHeight) / fs_;
    const ls = cs.letterSpacing === "normal" ? 0 : parseFloat(cs.letterSpacing) / fs_;
    const { tok, sel } = tokenOf(el);
    const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 2).join(".") : "";
    out.push({
      key: el.tagName.toLowerCase() + (cls ? "." + cls : ""),
      sel, tok,
      fam: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(),
      w: cs.fontWeight, size: +fs_.toFixed(2), lh: lh === null ? null : +lh.toFixed(3), ls: +ls.toFixed(4),
      tt: cs.textTransform, h: Math.round(r.height * 10) / 10,
      strongInBody: ["STRONG", "B"].includes(el.tagName),
      text: el.textContent.trim().slice(0, 30),
    });
  }
  // groeperen per key+sel+waarden
  const g = {};
  for (const o of out) {
    const k = [o.key, o.tok, o.fam, o.w, o.size, o.lh, o.ls, o.tt].join("|");
    (g[k] = g[k] || { ...o, n: 0 }).n++;
  }
  return Object.values(g);
}

(async () => {
  const out = process.argv[2];
  const widths = (process.argv[3] || "1440,390").split(",").map(Number);
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const res = {};
  for (const w of widths) {
    res[w] = {};
    for (const p of PAGES) {
      const { ctx, page } = await openPage(browser, p, w);
      res[w][p] = await page.evaluate(collect);
      await ctx.close();
    }
  }
  fs.writeFileSync(out, JSON.stringify({ gemeten: new Date().toISOString(), res }, null, 1));
  await browser.close();
})();
