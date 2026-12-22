// gebruik: node shoot.js <uitmap>   (screenshots van alle pagina's op 1440/1280/768/390 px)
const { chromium } = require("playwright");
const fs = require("fs");
const { PAGES, WIDTHS, openPage } = require("./common");
(async () => {
  const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const ONLY = process.env.ONLY ? process.env.ONLY.split(",") : null; // bv. ONLY=project-next-1440,index-1280
  for (const w of WIDTHS) for (const p of PAGES) {
    if (ONLY && !ONLY.includes(`${p}-${w}`)) continue;
    const { ctx, page } = await openPage(browser, p, w);
    await page.screenshot({ path: `${out}/${p}-${w}.png`, fullPage: true });
    const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    console.log(p, w, o.sw > o.iw ? `OVERFLOW ${o.sw}>${o.iw}` : "ok");
    await ctx.close();
  }
  await browser.close();
})();
