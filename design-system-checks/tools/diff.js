// gebruik: node diff.js <mapA> <mapB> [diff-uitmap]
// Vergelijkt alle PNG's met dezelfde naam (pixelmatch). Verschil in hoogte telt als verspringing.
const fs = require("fs");
const { PNG } = require("pngjs");
const pixelmatch = require("pixelmatch").default || require("pixelmatch");
const [A, B, D] = process.argv.slice(2);
if (D) fs.mkdirSync(D, { recursive: true });
let bad = 0;
for (const f of fs.readdirSync(A).filter((f) => f.endsWith(".png")).sort()) {
  if (!fs.existsSync(`${B}/${f}`)) { console.log(f, "ONTBREEKT in", B); bad++; continue; }
  const a = PNG.sync.read(fs.readFileSync(`${A}/${f}`)), b = PNG.sync.read(fs.readFileSync(`${B}/${f}`));
  if (a.width !== b.width || a.height !== b.height) { console.log(f, `HOOGTE ${a.height} -> ${b.height}`); bad++; continue; }
  const d = new PNG({ width: a.width, height: a.height });
  const n = pixelmatch(a.data, b.data, d.data, a.width, a.height, { threshold: 0.1 });
  if (n) { bad++; if (D) fs.writeFileSync(`${D}/${f}`, PNG.sync.write(d)); }
  console.log(f.padEnd(40), n ? `${n} px verschillen (${(100 * n / (a.width * a.height)).toFixed(3)} %)` : "identiek");
}
console.log(bad ? `\n${bad} bestand(en) afwijkend` : "\nalles identiek");
