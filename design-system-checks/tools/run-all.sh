#!/bin/sh
# gebruik: run-all.sh <map-met-opnames> <poort>   (vanuit de projectmap, met NODE_PATH en CHROME gezet)
# Voorbeeld: BASE=http://localhost:5598 sh design-system-checks/tools/run-all.sh design-system-checks/nulmeting
OUT="$1"
node design-system-checks/tools/shoot.js "$OUT/screenshots"
node design-system-checks/tools/measure.js "$OUT/meting.json" 1440,1280,768,390
