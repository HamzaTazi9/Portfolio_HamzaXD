#!/bin/sh
# gebruik: elshow.sh voor.json na.json  -> alleen rijen met verschil
node "$(dirname "$0")/elcmp.js" "$1" "$2" | awk -F'|' 'NR>2 { gsub(/ /,"",$5); gsub(/ /,"",$6); gsub(/ /,"",$7); gsub(/ /,"",$8); if ($5!="0" || $6!="nee" || $7!="0" || $8!="0.0") print $2"|"$3"|"$4"|Δ"$5"|ovf:"$6"|n>2px:"$7"|maxΔy:"$8"|"$9; n++ } END{print n" rijen totaal"}'
