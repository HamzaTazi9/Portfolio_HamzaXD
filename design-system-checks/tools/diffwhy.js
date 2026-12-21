// gebruik: node diffwhy.js <mapA> <mapB>  — controleert of afwijkende pixels oranje-gerelateerd zijn (kleurverschil r-b > 60 in A of B)
const fs = require("fs"); const { PNG } = require("pngjs");
const [A, B] = process.argv.slice(2);
let tot = 0, other = 0;
for (const f of fs.readdirSync(A).filter((f) => f.endsWith(".png")).sort()) {
  const a = PNG.sync.read(fs.readFileSync(`${A}/${f}`)), b = PNG.sync.read(fs.readFileSync(`${B}/${f}`));
  if (a.width !== b.width || a.height !== b.height) { console.log(f, "andere afmeting"); continue; }
  let n = 0, o = 0, ys = [];
  for (let i = 0; i < a.data.length; i += 4) {
    const d = Math.abs(a.data[i]-b.data[i])+Math.abs(a.data[i+1]-b.data[i+1])+Math.abs(a.data[i+2]-b.data[i+2]);
    if (d > 24) { n++; const oa = a.data[i]-a.data[i+2] > 60, ob = b.data[i]-b.data[i+2] > 60; if (!oa && !ob) { o++; if (ys.length < 3) ys.push(Math.floor(i/4/a.width)); } }
  }
  tot += n; other += o;
  if (n) console.log(f.padEnd(36), "afwijkend:", n, "niet-oranje:", o, o ? "rij " + ys.join(",") : "");
}
console.log("totaal", tot, "niet-oranje", other);
