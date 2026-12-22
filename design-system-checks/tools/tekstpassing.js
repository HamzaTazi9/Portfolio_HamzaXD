// gebruik: ENGINE=... LANGQ=fr node tekstpassing.js <uit.json> [breedtes]
// 1) tekst breder dan het eigen vak (scrollWidth > clientWidth, niet-inline), 2) overlap tussen navbar-elementen,
// 3) afmetingen van knoppen, taalknoppen, nav-back en logo, 4) aantal tekstregels van knoppen (via Range).
const pw = require("playwright");
const fs = require("fs");
const { PAGES, openPage } = require("./common");
function meet() {
  const key = (el) => el.tagName.toLowerCase() + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/)[0] : "");
  const skip = (el) => el.closest(".hero-raster,.hero-tekenvlak,.ontwerp-kader,.logo-kader,.hero-licht,.woorden-wissel,.figma-kader");
  const breed = [];
  for (const el of document.body.querySelectorAll("*")) {
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (cs.display === "none" || cs.visibility === "hidden" || r.width === 0 || cs.display === "inline" || skip(el)) continue;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    if (el.scrollWidth > el.clientWidth + 1) breed.push(key(el) + ` "${el.textContent.trim().slice(0, 20)}" sw${el.scrollWidth}/cw${el.clientWidth}`);
  }
  const nav = [...document.querySelectorAll("#navbar .logo, #navbar .lang-switch button, #navbar .nav-actions .knop, #navbar .nav-back, #navbar .nav-links a")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && getComputedStyle(e).visibility !== "hidden"; });
  const navOverlap = [];
  for (let i = 0; i < nav.length; i++) for (let j = i + 1; j < nav.length; j++) {
    const a = nav[i].getBoundingClientRect(), b = nav[j].getBoundingClientRect();
    const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (ox > 1 && oy > 1) navOverlap.push(key(nav[i]) + " x " + key(nav[j]) + ` ${Math.round(ox)}x${Math.round(oy)}`);
  }
  const navRight = Math.max(...nav.map((e) => e.getBoundingClientRect().right), 0);
  const lijnen = (el) => { const rg = document.createRange(); rg.selectNodeContents(el); const t = new Set([...rg.getClientRects()].map((r) => Math.round(r.top / 4))); return t.size; };
  const maten = {};
  for (const s of ["#navbar", ".logo", ".lang-switch", ".nav-actions .knop", ".nav-back", ".knop", ".knop-rand", ".footer-logo"]) {
    maten[s] = [...document.querySelectorAll(s)].filter((e) => e.getBoundingClientRect().width > 0).slice(0, 4).map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10, s.includes("knop") || s.includes("back") ? lijnen(e) : 0].join("x"); });
  }
  const cta = document.querySelector("[data-i18n='nav.cta'], [data-i18n='hero.cta']");
  const geladen = { css: getComputedStyle(document.body).fontFamily.includes("Inter") && getComputedStyle(document.querySelector("#navbar")).position === "fixed", lang: document.documentElement.lang, cta: cta ? cta.textContent.trim() : null, inter: document.fonts.check("400 16px Inter") };
  return { geladen, breed: [...new Set(breed)].slice(0, 15), navOverlap, navRight: Math.round(navRight), iw: innerWidth, maten };
}
(async () => {
  const widths = (process.argv[3] || "360,390,768,1280,1440").split(",").map(Number);
  const engine = process.env.ENGINE || "chromium";
  const browser = await pw[engine].launch(engine === "chromium" ? { executablePath: process.env.CHROME || undefined } : {});
  const res = {};
  for (const w of widths) { res[w] = {}; for (const p of PAGES) { const { ctx, page } = await openPage(browser, p, w); let r = await page.evaluate(meet); for (let t = 0; t < 2 && !(r.geladen.css && r.geladen.inter && r.geladen.lang === (process.env.LANGQ || "nl")); t++) { await page.reload({ waitUntil: "domcontentloaded" }); await page.waitForTimeout(6000); r = await page.evaluate(meet); r.herlaad = (r.herlaad || 0) + 1; } res[w][p] = r; await ctx.close(); } }
  fs.writeFileSync(process.argv[2], JSON.stringify({ gemeten: new Date().toISOString(), engine, lang: process.env.LANGQ || "nl", res }, null, 1));
  await browser.close();
})();
