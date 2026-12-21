// gebruik: node elcmp.js <voor.json> <na.json> [uit.md]
// Vergelijkt per element (DOM-volgorde): grootte-verschil (oorzaak) en verschuiving in y. Overflow-check erbij.
const fs = require("fs");
const A = JSON.parse(fs.readFileSync(process.argv[2])).res, B = JSON.parse(fs.readFileSync(process.argv[3])).res;
let md = "| Breedte | Pagina | Hoogte voor → na | Δ | Overflow na | Elementen met |Δhoogte|>2 px (aantal) | Max |Δy| | Grootste oorzaken (selector: Δh) |\n|---|---|---|---|---|---|---|---|\n";
for (const w of Object.keys(A)) for (const p of Object.keys(A[w])) {
  const a = A[w][p], b = B[w][p];
  if (a.els.length !== b.els.length) { md += `| ${w} | ${p} | ${a.sh} → ${b.sh} | ${b.sh - a.sh} | ${b.sw > +w ? "JA" : "nee"} | DOM-aantal verschilt (${a.els.length} vs ${b.els.length}) | | |\n`; continue; }
  let my = 0; const dh = [];
  a.els.forEach((x, i) => { const y = b.els[i]; my = Math.max(my, Math.abs(y[2] - x[2])); const d = y[4] - x[4]; if (Math.abs(d) > 2) dh.push([x[0], +d.toFixed(1), x[5]]); });
  const top = dh.filter((d) => d[2]).sort((m, n) => Math.abs(n[1]) - Math.abs(m[1])).slice(0, 4).map((d) => `${d[0]}: ${d[1]}`).join("; ");
  md += `| ${w} | ${p} | ${a.sh} → ${b.sh} | ${b.sh - a.sh} | ${b.sw > +w ? "JA" : "nee"} | ${dh.length} | ${my.toFixed(1)} | ${top} |\n`;
}
if (process.argv[4]) fs.writeFileSync(process.argv[4], md);
console.log(md);
