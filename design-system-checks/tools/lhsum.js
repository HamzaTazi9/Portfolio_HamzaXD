// gebruik: node lhsum.js <map met lh/> -> mediaan per pagina
const fs = require("fs"), path = require("path");
const dir = path.join(process.argv[2], "lh");
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const out = {};
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
  const p = f.replace(/-\d+\.json$/, ""); const j = JSON.parse(fs.readFileSync(path.join(dir, f)));
  const a = j.audits; const fonts = (a["network-requests"].details.items || []).filter((i) => /font/i.test(i.resourceType || "") || /fonts\.g(static|oogleapis)/.test(i.url));
  (out[p] = out[p] || []).push({ perf: Math.round(j.categories.performance.score * 100), lcp: a["largest-contentful-paint"].numericValue, fcp: a["first-contentful-paint"].numericValue, tbt: a["total-blocking-time"].numericValue, cls: a["cumulative-layout-shift"].numericValue, fontReq: fonts.length, fontBytes: fonts.reduce((s, i) => s + (i.transferSize || 0), 0) });
}
const res = {};
for (const p in out) { const r = out[p]; res[p] = { runs: r.length, perfRuns: r.map((x) => x.perf), perf: med(r.map((x) => x.perf)), lcp_s: +(med(r.map((x) => x.lcp)) / 1000).toFixed(2), fcp_s: +(med(r.map((x) => x.fcp)) / 1000).toFixed(2), tbt_ms: Math.round(med(r.map((x) => x.tbt))), cls: +med(r.map((x) => x.cls)).toFixed(4), fontReq: r[0].fontReq, fontKB: +(r[0].fontBytes / 1024).toFixed(1) }; }
fs.writeFileSync(path.join(process.argv[2], "lh-samenvatting.json"), JSON.stringify(res, null, 1));
console.log(JSON.stringify(res, null, 1));
