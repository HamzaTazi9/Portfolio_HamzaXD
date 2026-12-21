// gebruik: node measure.js <uit.json> [breedtes, komma-gescheiden]
// Verzamelt computed waarden van alle zichtbare elementen op alle 7 pagina's.
const { chromium } = require("playwright");
const fs = require("fs");
const { PAGES, openPage } = require("./common");

function collect() {
  const props = { fontSize: {}, lineHeight: {}, letterSpacing: {}, lineHeightRatio: {}, letterSpacingEm: {}, fontWeight: {}, fontFamily: {}, color: {}, backgroundColor: {}, borderColor: {}, borderRadius: {}, spacing: {} };
  const add = (p, v, el) => {
    const o = (props[p][v] = props[p][v] || { n: 0, ex: [] });
    o.n++;
    if (o.ex.length < 3) {
      const t = el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/)[0] : "");
      if (!o.ex.includes(t)) o.ex.push(t);
    }
  };
  const px = (s) => Math.round(parseFloat(s) * 10) / 10;
  for (const el of document.body.querySelectorAll("*")) {
    if (["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "PATH", "BR"].includes(el.tagName.toUpperCase())) continue;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || (r.width === 0 && r.height === 0)) continue;
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasText) {
      add("fontSize", px(cs.fontSize) + "px", el);
      add("lineHeight", cs.lineHeight === "normal" ? "normal" : px(cs.lineHeight) + "px", el);
      add("letterSpacing", cs.letterSpacing === "normal" ? "0" : px(cs.letterSpacing) + "px", el);
      // verhoudingen (ronde 2): regelhoogte / font-size (2 decimalen) en letter-spacing / font-size in em (3 decimalen)
      const fsz = parseFloat(cs.fontSize);
      add("lineHeightRatio", cs.lineHeight === "normal" ? "normal" : (parseFloat(cs.lineHeight) / fsz).toFixed(2), el);
      add("letterSpacingEm", cs.letterSpacing === "normal" ? "0.000" : (parseFloat(cs.letterSpacing) / fsz).toFixed(3), el);
      add("fontWeight", cs.fontWeight, el);
      add("fontFamily", cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), el);
      add("color", cs.color, el);
    }
    if (cs.backgroundColor !== "rgba(0, 0, 0, 0)") add("backgroundColor", cs.backgroundColor, el);
    for (const s of ["Top", "Right", "Bottom", "Left"]) {
      if (parseFloat(cs["border" + s + "Width"]) > 0 && cs["border" + s + "Style"] !== "none") { add("borderColor", cs["border" + s + "Color"], el); break; }
    }
    if (parseFloat(cs.borderTopLeftRadius) > 0 || cs.borderRadius !== "0px") add("borderRadius", cs.borderRadius, el);
    for (const k of ["marginTop", "marginRight", "marginBottom", "marginLeft", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "rowGap", "columnGap"]) {
      const v = cs[k];
      if (v && v !== "normal" && v !== "auto" && parseFloat(v) > 0) add("spacing", px(v) + "px", el);
    }
  }
  return props;
}

(async () => {
  const out = process.argv[2];
  const widths = (process.argv[3] || "1440,390").split(",").map(Number);
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const result = {};
  const overflow = {};
  for (const w of widths) {
    result[w] = {};
    overflow[w] = {};
    for (const p of PAGES) {
      const { ctx, page } = await openPage(browser, p, w);
      result[w][p] = await page.evaluate(collect);
      overflow[w][p] = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
      }));
      await ctx.close();
    }
  }
  // samenvatting: aantal verschillende waarden per eigenschap, over alle pagina's, plus overflow-check
  const summary = {};
  for (const w of widths) {
    summary[w] = {};
    for (const prop of Object.keys(result[w].index)) {
      const all = new Set();
      for (const p of PAGES) Object.keys(result[w][p][prop]).forEach((v) => all.add(v));
      summary[w][prop] = all.size;
    }
    summary[w].overflowPages = PAGES.filter((p) => overflow[w][p].hasOverflow);
  }
  fs.writeFileSync(out, JSON.stringify({ gemeten: new Date().toISOString(), summary, overflow, result }, null, 1));
  console.log(JSON.stringify(summary, null, 1));
  await browser.close();
})();
