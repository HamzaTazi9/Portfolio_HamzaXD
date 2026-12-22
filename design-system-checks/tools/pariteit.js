// gebruik: node pariteit.js <audit.json> <uit.md>
const fs = require("fs");
const d = JSON.parse(fs.readFileSync(process.argv[2]));
const SG = "Space Grotesk", IN = "Inter";
// Figma-waarden: [stijlnaam, familie, gewicht, grootte, regelhoogte, letter-spacing(em), case]
const F = {
  "display-2xl": ["Display/2XL", SG, 700, 176, 0.95, -0.03, "none"],
  "display-xl": ["Display/XL", SG, 700, 104, 0.95, -0.03, "none"],
  "display-lg": ["Display/LG", SG, 700, 72, 0.95, -0.03, "none"],
  "display-md": ["Display/MD", SG, 700, 40, 1.05, -0.03, "none"],
  "heading-h3": ["Heading/H3", SG, 700, 20, 1.2, 0, "none"],
  logo: ["Logo", SG, 700, 28, 1, -0.035, "none"],
  number: ["Number", SG, 500, 14, 1, 0, "none"],
  "body-lg": ["Body/LG", IN, 400, 18, 1.6, 0, "none"],
  "body-md": ["Body/MD", IN, 400, 16, 1.6, 0, "none"],
  "body-sm": ["Body/SM", IN, 400, 14, 1.5, 0, "none"],
  nav: ["Nav link", IN, 500, 14, 1, 0, "none"],
  button: ["Button", IN, 600, 14, 1, 0, "none"],
  label: ["Label", IN, 600, 12, 1, 0.12, "uppercase"],
};
const order = Object.keys(F);
const by = {}; const loos = {};
const strong = [];
for (const w of Object.keys(d.res)) for (const p of Object.keys(d.res[w])) for (const o of d.res[w][p]) {
  if (o.strongInBody) strong.push({ bw: w, p, ...o });
  const m = /var\(--text-([a-z0-9-]+)\)/.exec(o.tok || "");
  const id = m && F[m[1]] ? m[1] : null;
  const row = { bw: w, p, ...o };
  if (id) (by[id] = by[id] || []).push(row); else (loos[o.key] = loos[o.key] || []).push(row);
}
const r = (x, n) => (x === null ? "normal" : (+x).toFixed(n));
const diffs = (id, o) => {
  const f = F[id], v = [];
  if (!o.fam.startsWith(f[1])) v.push(`familie ${o.fam}≠${f[1]}`);
  if (+o.w !== f[2]) v.push(`gewicht ${o.w}≠${f[2]}`);
  if (Math.abs(o.size - f[3]) > 0.1) v.push(`grootte ${o.size}≠${f[3]}`);
  if (o.lh === null || Math.abs(o.lh - f[4]) > 0.011) v.push(`regelhoogte ${r(o.lh, 2)}≠${f[4]}`);
  if (Math.abs(o.ls - f[5]) > 0.0015) v.push(`tracking ${r(o.ls, 3)}≠${f[5]}`);
  if ((o.tt === "uppercase") !== (f[6] === "uppercase")) v.push(`case ${o.tt}≠${f[6]}`);
  return v;
};
let md = `# PARITEIT.md: Figma-tekststijlen versus de code (ronde 2, fase 0)\n\nGemeten op commit b167424 met \`tools/audit.js\` (Playwright, Chromium headless, locale nl-BE, 1440 en 390 px, alle 7 pagina's). Per element zijn de *computed* waarden gemeten; het token komt uit de CSSOM (laatste actieve regel met \`font-size\` die het element raakt, media-voorwaarden meegewogen; bij gelijke specificiteit-problemen is dit een benadering). Regelhoogte is verhouding (px / font-size), letter-spacing is em (px / font-size). Familie is de eerste in de computed font-family; of die ook echt geladen is, staat apart in de lettertype-sectie.\n\nOnder "verschil" staat alleen wat afwijkt van Figma (tolerantie: regelhoogte ±0,01; tracking ±0,0015em; grootte ±0,1px). Leeg = gelijk.\n\n`;
const sumRows = [];
for (const id of order) {
  const rows = by[id] || []; const f = F[id];
  md += `## ${f[0]}\n\nFigma: ${f[1]} ${f[2]}, ${f[3]} px, regelhoogte ${f[4] * 100}%, tracking ${f[5] * 100}%, case ${f[6] === "uppercase" ? "HOOFDLETTERS" : "normaal"}. Token: \`--text-${id}\`.\n\n`;
  if (!rows.length) { md += `*Geen enkel element gebruikt dit token in de gemeten pagina's/breedtes.*\n\n`; sumRows.push([f[0], 0, 0, "-"]); continue; }
  md += `| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |\n|---|---|---|---|---|---|---|---|---|---|\n`;
  const g = {};
  for (const o of rows) { const k = [o.key, o.w, o.fam, o.size, o.lh, o.ls, o.tt, o.wgt].join("|"); const x = (g[k] = g[k] || { o, ws: new Set(), ps: new Set(), n: 0 }); x.ws.add(o.bw); x.ps.add(o.p.replace("project-", "")); x.n += o.n; }
  let nd = 0;
  for (const x of Object.values(g).sort((a, b) => a.o.key.localeCompare(b.o.key))) {
    const o = x.o; const v = diffs(id, o); if (v.length) nd++;
    md += `| ${o.key} | ${[...x.ws].join("/")} | ${x.ps.size} | ${o.fam} | ${o.w} | ${o.size} | ${r(o.lh, 2)} | ${r(o.ls, 3)} | ${o.tt} | ${v.join("; ")} |\n`;
  }
  md += `\n`;
  sumRows.push([f[0], Object.keys(g).length, nd]);
}
// samenvatting bovenaan
let s = `## Samenvatting\n\n| Stijl | Gemeten combinaties (selector × waarden) | Daarvan met verschil |\n|---|---|---|\n` + sumRows.map((x) => `| ${x[0]} | ${x[1]} | ${x[2]} |`).join("\n") + `\n\n`;
md = md.replace("## Display/2XL", s + "## Display/2XL");
// tekst zonder token
md += `## Tekst zonder --text-* token (grootte door erfenis of vaste waarde)\n\n| Selector | Breedte | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Opmerking |\n|---|---|---|---|---|---|---|---|---|\n`;
const gl = {};
for (const rows of Object.values(loos)) for (const o of rows) { const k = [o.key, o.fam, o.w, o.size, o.lh, o.ls, o.tt, o.tok].join("|"); const x = (gl[k] = gl[k] || { o, ws: new Set() }); x.ws.add(o.bw); }
for (const x of Object.values(gl).sort((a, b) => a.o.key.localeCompare(b.o.key))) { const o = x.o; md += `| ${o.key} | ${[...x.ws].join("/")} | ${o.fam} | ${o.w} | ${o.size} | ${r(o.lh, 2)} | ${r(o.ls, 3)} | ${o.tt} | font-size: ${o.tok || "geerfd"} |\n`; }
fs.writeFileSync(process.argv[3], md);
fs.writeFileSync(process.argv[3].replace(/\.md$/, ".strong.json"), JSON.stringify(strong, null, 1));
console.log(sumRows.map((x) => x.join(" ")).join("\n"));
