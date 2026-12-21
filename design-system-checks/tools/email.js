// Meet het e-mailadres in het contactblok van index.html: regels, woordbreuk, overflow, rijhoogtes.
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const out = process.argv[2];
  const b = await chromium.launch();
  const res = {};
  for (const w of [360, 390, 500, 768, 1440]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto('http://127.0.0.1:5598/index.html', { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(800);
    res[w] = await p.evaluate(() => {
      const v = document.querySelector('a[href^="mailto:"] .contact-value');
      v.scrollIntoView();
      const cs = getComputedStyle(v), r = v.getBoundingClientRect();
      const t = v.firstChild, range = document.createRange();
      range.selectNodeContents(t);
      const rects = [...range.getClientRects()];
      const lines = new Set(rects.map(x => Math.round(x.top))).size;
      // tekst per regel
      const txt = t.textContent, per = {};
      for (let i = 0; i < txt.length; i++) {
        range.setStart(t, i); range.setEnd(t, i + 1);
        const k = Math.round(range.getBoundingClientRect().top);
        per[k] = (per[k] || '') + txt[i];
      }
      const rows = [...document.querySelectorAll('.contact-row')].map(a => {
        const q = a.getBoundingClientRect(), pi = a.querySelector('.pijl').getBoundingClientRect();
        return { h: +q.height.toFixed(1), top: +(q.top + scrollY).toFixed(1), pijlX: +pi.left.toFixed(1), pijlY: +(pi.top + scrollY - (q.top + scrollY)).toFixed(1) };
      });
      return { fontSize: cs.fontSize, wordBreak: cs.wordBreak, overflowWrap: cs.overflowWrap, vakBreedte: +r.width.toFixed(1),
        lines, regels: Object.values(per), scrollWidth: document.documentElement.scrollWidth, innerWidth, rows };
    });
    await p.close();
  }
  await b.close();
  fs.writeFileSync(out, JSON.stringify(res, null, 1));
  for (const w in res) { const r = res[w]; console.log(w, r.fontSize, 'vak', r.vakBreedte, 'regels', r.lines, JSON.stringify(r.regels), 'sw', r.scrollWidth, '/', r.innerWidth, 'rijh', r.rows.map(x=>x.h).join(',')); }
})();
