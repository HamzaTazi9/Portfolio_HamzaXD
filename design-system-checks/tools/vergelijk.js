// gebruik: node vergelijk.js <mapA> <mapB> <uitmap> [md-uit]
// (a) naast-elkaar-afbeelding A | B voor 390 en 1440, (b) pixelvergelijking van alleen de eerste 900 px (boven de vouw).
const fs = require("fs");
const { PNG } = require("pngjs");
const pixelmatch = require("pixelmatch").default || require("pixelmatch");
const [A, B, OUT, MD] = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
const PAGES = ["index", "projecten", "project-next", "project-habit-tracker", "project-s4y", "project-licht-en-liefde", "project-sitr"];
let md = "| Pagina | Breedte | Hoogte A → B | Boven de vouw (900 px): afwijkende pixels | % van 900 px |\n|---|---|---|---|---|\n";
for (const w of [390, 1440]) for (const p of PAGES) {
  const f = `${p}-${w}.png`;
  const a = PNG.sync.read(fs.readFileSync(`${A}/${f}`)), b = PNG.sync.read(fs.readFileSync(`${B}/${f}`));
  // (b) boven de vouw
  const h = 900, top = (img) => { const o = new PNG({ width: img.width, height: h }); PNG.bitblt(img, o, 0, 0, img.width, Math.min(h, img.height), 0, 0); return o; };
  const ta = top(a), tb = top(b), d = new PNG({ width: ta.width, height: h });
  const n = pixelmatch(ta.data, tb.data, d.data, ta.width, h, { threshold: 0.1 });
  md += `| ${p} | ${w} | ${a.height} → ${b.height} | ${n} | ${(100 * n / (ta.width * h)).toFixed(3)} |\n`;
  // (a) naast elkaar (met 20 px tussenruimte)
  const H = Math.max(a.height, b.height), gap = 20, o = new PNG({ width: a.width + gap + b.width, height: H });
  o.data.fill(200);
  PNG.bitblt(a, o, 0, 0, a.width, a.height, 0, 0);
  PNG.bitblt(b, o, 0, 0, b.width, b.height, a.width + gap, 0);
  fs.writeFileSync(`${OUT}/${p}-${w}-naast-elkaar.png`, PNG.sync.write(o));
}
if (MD) fs.writeFileSync(MD, md);
console.log(md);
