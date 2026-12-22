# design-system-checks

Metingen en screenshots om te laten zien dat het design system in de code het uiterlijk van de site niet verandert (behalve waar een beslissing dat bedoelt).

## Meetpunten

| Map | Commit | Wat |
|---|---|---|
| `nulmeting/` | `8c5494f` | Site vóór de tokenlaag. Gemeten in een aparte worktree (`../portfolio-nulmeting`, poort 5598). |
| `tussenstand/` | `9de26f4` | Na tokenlaag (`683b474`) en kleine oranje tekst #B84900 (`9de26f4`), vóór D10 tot D20. Gemeten in de projectmap (poort 5599). |
| `na/` | `b6a3d3f` | Eindstand na D10 t/m D20 (zie `RAPPORT.md`). |

Gemeten op: 2026-12-21 (nulmeting en tussenstand met dezelfde scripts, in dezelfde sessie)

Elke map heeft `meting.json` (computed waarden per pagina en breedte, plus samenvatting) en `screenshots/` (staat in .gitignore, te groot voor de repo).

## Scripts draaien (map `tools/`)

Playwright staat niet in het project. Installeer het buiten de repo en wijs ernaar met `NODE_PATH`:

```sh
npm i playwright pixelmatch pngjs        # in een map buiten het project
export NODE_PATH=<pad naar die node_modules>
export CHROME=<pad naar chrome-headless-shell>   # alleen nodig als de Playwright-browser een andere versie heeft
python3 -m http.server 5599 --bind 127.0.0.1     # in de projectmap (of 5598 in de worktree)

BASE=http://localhost:5599 sh design-system-checks/tools/run-all.sh design-system-checks/tussenstand
node design-system-checks/tools/diff.js <mapA/screenshots> <mapB/screenshots> [diff-uitmap]
```

- `shoot.js`: screenshots (volledige pagina) van 7 pagina's op 1440, 1280, 768 en 390 px.
- `measure.js`: computed waarden (lettergrootte, regelhoogte, kleur, marge, padding, ...) op 1440, 768 en 390 px.
- `diff.js`: pixelvergelijking tussen twee mappen met screenshots.
- Herhaalbaarheid: analytics wordt geblokkeerd, de woordenwisselaar in "Over mij" staat stil, er wordt 5 s gewacht op de intro van de hero en de pagina wordt doorgescrolld voor `.reveal` en lazy images.

## Wat de nulmeting en de tussenstand verschillen

De enige bedoelde verschillen zijn de tokenlaag (geen uiterlijke wijziging) en de kleine oranje tekst (#FF6B00 naar #B84900, D15). Er is geen verschil in hoogte of positie.
Locale staat op `nl-BE`, anders toont de site (via i18n.js) de Engelse tekst. Twee opnames van dezelfde commit zijn identiek (gecontroleerd op 4 pagina/breedte-combinaties).

## Ronde 2 (code gelijktrekken met Figma)

| Map / bestand | Commit | Inhoud |
|---|---|---|
| `fase0/audit.json`, `../PARITEIT.md` | `b167424` (CSS) | Paritietsaudit: computed typografie per element + gebruikt `--text-*` token |
| `na-r2-voor-inter/` | `b167424` | Hoogtes, overflow (360/390/768/1280/1440) en Lighthouse vóór Inter |
| `na-r2-inter/` | `da3d825` | Zelfde meting na Inter 400/500/600 |
| `na-r2-fase2/` | `f8b629a` (audit, check, Lighthouse, `meting.json`, `PARITEIT-na.md`); screenshots op `bab592f` | Eindmeting fase 2 |
| `na-r2-stappen/` | per commit | Per stap: voor/na-vergelijking van alle elementen (hoogte, verschuiving) |
| `nulmeting/meting-r2.json`, `tussenstand/meting-r2.json` | `8c5494f`, `9de26f4` | Opnieuw gemeten met verhoudingen (regelhoogte en tracking) |
| `vergelijking/` (niet in git), `vergelijking-*.md` | `9de26f4` of `b6a3d3f` → `bab592f` | Naast-elkaar-afbeeldingen en pixelvergelijking boven de vouw (900 px) |

Extra scripts: `audit.js` + `pariteit.js` (audit en tabellen), `check.js` (hoogtes, overflow, sleutelelementen), `elpos.js` + `elcmp.js` + `elshow.sh` (alle elementen voor/na), `r2measure.sh` (tijdelijke worktree + server + `elpos`), `lh.sh` + `lhsum.js` (Lighthouse), `vergelijk.js` (naast-elkaar en boven de vouw). `ONLYPAGES=index,projecten` beperkt de pagina's. Lighthouse is geïnstalleerd buiten het project (`lighthouse@12`, pad in `lh.sh`).

De ruwe `elpos`-bestanden (groot) staan alleen in de scratchpad van de sessie en zijn niet bewaard; de tabellen uit `elcmp.js` staan in `na-r2-stappen/`.
