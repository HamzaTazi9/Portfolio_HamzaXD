#!/bin/sh
# gebruik: r2measure.sh <hash> <poort> <breedtes> [pagina's]  -> schrijft $OUT/<hash>.json
# Maakt een tijdelijke worktree buiten de repo, start een server en meet met elpos.js.
H=$1; PORT=$2; W=$3; P=$4
WT=$HOME/Downloads/portfolio-r2-meting/$H
[ -d "$WT" ] || git -C /Users/hamza/Downloads/Portfolio_HamzaXD-main worktree add --detach "$WT" "$H" >/dev/null 2>&1
(cd "$WT" && python3 -m http.server $PORT --bind 127.0.0.1 >/dev/null 2>&1 & echo $! > "$OUT/srv-$H.pid")
sleep 1
ONLYPAGES=$P BASE=http://localhost:$PORT node /Users/hamza/Downloads/Portfolio_HamzaXD-main/design-system-checks/tools/elpos.js "$OUT/$H.json" "$W" > "$OUT/$H.log" 2>&1
kill $(cat "$OUT/srv-$H.pid") 2>/dev/null
echo klaar >> "$OUT/$H.log"
