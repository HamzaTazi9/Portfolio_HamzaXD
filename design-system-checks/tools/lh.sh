#!/bin/sh
# gebruik: BASE=http://localhost:5599 CHROME_PATH=... sh lh.sh <uitmap>
# Lighthouse mobiel (standaard preset, gesimuleerde throttling), 3 runs per pagina; slaat JSON-samenvatting op.
LH=/private/tmp/claude-501/s/406419614846/scratchpad/lh/node_modules/.bin/lighthouse
OUT=$1; mkdir -p "$OUT/lh"
for p in index project-next; do for i in 1 2 3; do
  $LH "${BASE:-http://localhost:5599}/$p.html" --quiet --output=json --output-path="$OUT/lh/$p-$i.json" --only-categories=performance --chrome-flags="--headless --no-sandbox" 2>&1 | tail -2
done; done
