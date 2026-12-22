// gebruik: node reduced.js <uit.json>  prefers-reduced-motion: lopende animaties/transities met en zonder reduce, plus statische CSS-controle
const { chromium } = require("playwright");
const fs = require("fs");
const { PAGES } = require("./common");
const { BASE } = require("./common");
function lopend() {
  return document.getAnimations().filter((a) => a.playState === "running").map((a) => {
    const e = a.effect, t = e && e.target, tm = e && e.getComputedTiming();
    return { type: a.constructor.name, naam: a.animationName || a.transitionProperty || "?", doel: t ? t.tagName.toLowerCase() + (typeof t.className === "string" && t.className.trim() ? "." + t.className.trim().split(/\s+/)[0] : "") : "?", duur: tm ? tm.duration : null, herhalingen: tm ? String(tm.iterations) : null };
  });
}
function statisch() {
  const reduceSels = new Set(), all = [];
  const walk = (list, inReduce) => {
    for (const r of list) {
      if (r.type === 1) {
        const st = r.style, anim = st.getPropertyValue("animation") || st.getPropertyValue("animation-name"), tr = st.getPropertyValue("transition") || st.getPropertyValue("transition-property");
        const sb = st.getPropertyValue("scroll-behavior");
        if (inReduce) { if (anim || tr || sb) reduceSels.add(r.selectorText + " {" + (anim ? "animation:" + anim : "") + (tr ? " transition:" + tr : "") + (sb ? " scroll-behavior:" + sb : "") + "}"); }
        else if ((anim && anim.trim() !== "none") || (tr && tr.trim() !== "none" && !/^all 0s/.test(tr.trim())) || (sb && sb !== "auto")) all.push({ sel: r.selectorText, anim: anim || "", tr: tr || "", sb });
      } else if (r.type === 4) walk(r.cssRules, /prefers-reduced-motion:\s*reduce/.test(r.conditionText || r.media.mediaText));
    }
  };
  for (const ss of document.styleSheets) { try { walk(ss.cssRules, false); } catch (e) {} }
  return { reduce: [...reduceSels], zonderReduce: all };
}
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const res = {};
  for (const reduced of [false, true]) {
    res[reduced ? "reduce" : "normaal"] = {};
    for (const w of [1440, 390]) for (const p of PAGES) {
      const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, locale: "nl-BE", reducedMotion: reduced ? "reduce" : "no-preference" });
      const page = await ctx.newPage();
      await page.route("**/*", (r) => (/googletagmanager|google-analytics|contentsquare|_vercel|clarity|doubleclick/i.test(r.request().url()) ? r.abort() : r.continue()));
      await page.goto(`${BASE}/${p}.html`, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForTimeout(6500);
      const l = await page.evaluate(lopend);
      // hover op knoppen/links: lopende transities direct na hover
      const hov = [];
      for (const s of [".knop", ".knop-rand", ".nav-links a", ".project-item", ".contact-row", ".logo", ".footer-nav a", ".nav-back"]) {
        const el = page.locator(s).first();
        if (await el.count() && (await el.isVisible())) { await el.scrollIntoViewIfNeeded(); await el.hover(); await page.waitForTimeout(60); hov.push({ sel: s, lopend: (await page.evaluate(lopend)).filter((a) => a.type === "CSSTransition").length }); await page.mouse.move(2, 2); await page.waitForTimeout(400); }
      }
      const sb = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
      res[reduced ? "reduce" : "normaal"][w + " " + p] = { lopend: l, hover: hov, scrollBehavior: sb };
      if (w === 1440 && p === "index") res[reduced ? "reduce" : "normaal"].statisch = await page.evaluate(statisch);
      await ctx.close();
    }
  }
  fs.writeFileSync(process.argv[2], JSON.stringify({ gemeten: new Date().toISOString(), res }, null, 1));
  await browser.close();
})();
