// Gedeelde instellingen voor de design-system-checks (Playwright, Chromium)
const ALL = ["index", "projecten", "project-next", "project-habit-tracker", "project-s4y", "project-licht-en-liefde", "project-sitr"];
const PAGES = process.env.ONLYPAGES ? process.env.ONLYPAGES.split(",") : ALL;
const WIDTHS = [1440, 1280, 768, 390];
const BASE = process.env.BASE || "http://localhost:5599";
const BLOCK = /googletagmanager|google-analytics|contentsquare|_vercel|clarity|doubleclick/i;

async function openPage(browser, name, width) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, locale: "nl-BE", timezoneId: "Europe/Brussels", reducedMotion: process.env.REDUCED ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  // Analytics blokkeren en het draaiende woord in "Over mij" stilzetten, zodat opnames herhaalbaar zijn.
  await page.route("**/*", (r) => (BLOCK.test(r.request().url()) ? r.abort() : r.continue()));
  await page.addInitScript(() => {
    const si = window.setInterval;
    window.setInterval = (fn, ms, ...a) => (ms === 2400 ? 0 : si(fn, ms, ...a));
  });
  await page.goto(`${BASE}/${name}.html${process.env.LANGQ ? "?lang=" + process.env.LANGQ : ""}`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(5000); // intro-animatie hero (+/- 3,7 s)
  // scroll door de pagina: .reveal en lazy images activeren
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 400) { await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y); await page.waitForTimeout(120); }
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await page.waitForTimeout(400);
  await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((res) => { i.onload = i.onerror = res; })))));
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(1500);
  return { ctx, page };
}
module.exports = { PAGES, WIDTHS, BASE, openPage };
