# PARITEIT.md: Figma-tekststijlen versus de code (ronde 2, fase 0)

Gemeten op commit b167424 met `tools/audit.js` (Playwright, Chromium headless, locale nl-BE, 1440 en 390 px, alle 7 pagina's). Per element zijn de *computed* waarden gemeten; het token komt uit de CSSOM (laatste actieve regel met `font-size` die het element raakt, media-voorwaarden meegewogen; bij gelijke specificiteit-problemen is dit een benadering). Regelhoogte is verhouding (px / font-size), letter-spacing is em (px / font-size). Familie is de eerste in de computed font-family; of die ook echt geladen is, staat apart in de lettertype-sectie.

Onder "verschil" staat alleen wat afwijkt van Figma (tolerantie: regelhoogte ±0,01; tracking ±0,0015em; grootte ±0,1px). Leeg = gelijk.

## Samenvatting

| Stijl | Gemeten combinaties (selector × waarden) | Daarvan met verschil |
|---|---|---|
| Display/2XL | 1 | 0 |
| Display/XL | 1 | 0 |
| Display/LG | 7 | 1 |
| Display/MD | 9 | 6 |
| Heading/H3 | 6 | 5 |
| Logo | 4 | 4 |
| Number | 3 | 3 |
| Body/LG | 3 | 3 |
| Body/MD | 1 | 1 |
| Body/SM | 2 | 2 |
| Nav link | 1 | 1 |
| Button | 2 | 2 |
| Label | 14 | 14 |

## Display/2XL

Figma: Space Grotesk 700, 176 px, regelhoogte 95%, tracking -3%, case normaal. Token: `--text-display-2xl`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| h1.case-title | 1440 | 5 | Space Grotesk | 700 | 176 | 0.95 | -0.030 | none |  |

## Display/XL

Figma: Space Grotesk 700, 104 px, regelhoogte 95%, tracking -3%, case normaal. Token: `--text-display-xl`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| span.coming-soon-name | 1440 | 1 | Space Grotesk | 700 | 104 | 0.95 | -0.030 | none |  |

## Display/LG

Figma: Space Grotesk 700, 72 px, regelhoogte 95%, tracking -3%, case normaal. Token: `--text-display-lg`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| h1 | 1440 | 1 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none |  |
| h1.case-title | 390 | 5 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none |  |
| h2 | 1440 | 1 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none |  |
| h2.project-titel | 1440 | 6 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none |  |
| h3.project-titel | 1440 | 1 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none |  |
| h3.skill-fase-woord | 1440 | 1 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none |  |
| p.life-statement | 1440 | 1 | Space Grotesk | 700 | 72 | 1.05 | -0.030 | none | regelhoogte 1.05≠0.95 |

## Display/MD

Figma: Space Grotesk 700, 40 px, regelhoogte 105%, tracking -3%, case normaal. Token: `--text-display-md`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| h1 | 390 | 1 | Space Grotesk | 700 | 40 | 0.95 | -0.030 | none | regelhoogte 0.95≠1.05 |
| h2 | 390 | 1 | Space Grotesk | 700 | 40 | 0.95 | -0.030 | none | regelhoogte 0.95≠1.05 |
| h2 | 1440 | 5 | Space Grotesk | 700 | 40 | 1.05 | -0.030 | none |  |
| h2.project-titel | 390 | 6 | Space Grotesk | 700 | 40 | 0.95 | -0.030 | none | regelhoogte 0.95≠1.05 |
| h2.project-titel | 1440 | 1 | Space Grotesk | 700 | 40 | 1.05 | -0.030 | none |  |
| h3.project-titel | 390 | 1 | Space Grotesk | 700 | 40 | 0.95 | -0.030 | none | regelhoogte 0.95≠1.05 |
| h3.skill-fase-woord | 390 | 1 | Space Grotesk | 700 | 40 | 0.95 | -0.030 | none | regelhoogte 0.95≠1.05 |
| span.coming-soon-name | 390/1440 | 2 | Space Grotesk | 700 | 40 | 0.95 | -0.030 | none | regelhoogte 0.95≠1.05 |
| span.contact-value | 1440 | 1 | Space Grotesk | 700 | 40 | 1.05 | -0.030 | none |  |

## Heading/H3

Figma: Space Grotesk 700, 20 px, regelhoogte 120%, tracking 0%, case normaal. Token: `--text-heading-h3`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| a.logo | 390 | 7 | Space Grotesk | 700 | 20 | 1.60 | -0.050 | none | regelhoogte 1.60≠1.2; tracking -0.050≠0 |
| h2.project-titel | 390 | 1 | Space Grotesk | 700 | 20 | 1.05 | -0.030 | none | regelhoogte 1.05≠1.2; tracking -0.030≠0 |
| h3 | 390/1440 | 1 | Space Grotesk | 700 | 20 | 1.20 | -0.020 | none | tracking -0.020≠0 |
| h3 | 390/1440 | 3 | Space Grotesk | 700 | 20 | 1.20 | 0.000 | none |  |
| span.contact-value | 390 | 1 | Space Grotesk | 700 | 20 | 1.05 | -0.030 | none | regelhoogte 1.05≠1.2; tracking -0.030≠0 |
| span.project-nummer | 390/1440 | 1 | Space Grotesk | 500 | 20 | 1.60 | 0.000 | none | gewicht 500≠700; regelhoogte 1.60≠1.2 |

## Logo

Figma: Space Grotesk 700, 28 px, regelhoogte 100%, tracking -3.5000000000000004%, case normaal. Token: `--text-logo`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| a.footer-logo | 390/1440 | 7 | Space Grotesk | 700 | 28 | 1.60 | -0.020 | none | regelhoogte 1.60≠1; tracking -0.020≠-0.035 |
| a.logo | 1440 | 7 | Space Grotesk | 700 | 28 | 1.60 | -0.036 | none | regelhoogte 1.60≠1 |
| h2 | 390 | 5 | Space Grotesk | 700 | 28 | 1.05 | -0.030 | none | regelhoogte 1.05≠1; tracking -0.030≠-0.035 |
| p.life-statement | 390 | 1 | Space Grotesk | 700 | 28 | 1.05 | -0.030 | none | regelhoogte 1.05≠1; tracking -0.030≠-0.035 |

## Number

Figma: Space Grotesk 500, 14 px, regelhoogte 100%, tracking 0%, case normaal. Token: `--text-number`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| span.case-chapter-num | 390/1440 | 5 | Space Grotesk | 500 | 14 | 1.60 | 0.000 | none | regelhoogte 1.60≠1 |
| span.life-nummer | 390/1440 | 1 | Space Grotesk | 500 | 14 | 1.60 | 0.000 | none | regelhoogte 1.60≠1 |
| span.project-nummer | 390/1440 | 2 | Space Grotesk | 500 | 14 | 1.60 | 0.000 | none | regelhoogte 1.60≠1 |

## Body/LG

Figma: Inter 400, 18 px, regelhoogte 160%, tracking 0%, case normaal. Token: `--text-body-lg`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| li | 390/1440 | 1 | -apple-system | 500 | 18 | 1.60 | 0.000 | none | familie -apple-system≠Inter; gewicht 500≠400 |
| p | 390/1440 | 6 | -apple-system | 400 | 18 | 1.60 | 0.000 | none | familie -apple-system≠Inter |
| p.hero-uitleg | 390/1440 | 1 | -apple-system | 400 | 18 | 1.60 | 0.000 | none | familie -apple-system≠Inter |

## Body/MD

Figma: Inter 400, 16 px, regelhoogte 160%, tracking 0%, case normaal. Token: `--text-body-md`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| p | 390/1440 | 6 | -apple-system | 400 | 16 | 1.60 | 0.000 | none | familie -apple-system≠Inter |

## Body/SM

Figma: Inter 400, 14 px, regelhoogte 150%, tracking 0%, case normaal. Token: `--text-body-sm`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| p | 390/1440 | 3 | -apple-system | 400 | 14 | 1.50 | 0.000 | none | familie -apple-system≠Inter |
| span | 390/1440 | 1 | -apple-system | 400 | 14 | 1.50 | 0.000 | none | familie -apple-system≠Inter |

## Nav link

Figma: Inter 500, 14 px, regelhoogte 100%, tracking 0%, case normaal. Token: `--text-nav`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| a | 1440 | 1 | -apple-system | 500 | 14 | 1.60 | 0.000 | none | familie -apple-system≠Inter; regelhoogte 1.60≠1 |

## Button

Figma: Inter 600, 14 px, regelhoogte 100%, tracking 0%, case normaal. Token: `--text-button`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| a.knop | 390/1440 | 5 | -apple-system | 600 | 14 | 1.60 | 0.000 | none | familie -apple-system≠Inter; regelhoogte 1.60≠1 |
| a.knop-rand | 390/1440 | 6 | -apple-system | 600 | 14 | 1.60 | 0.000 | none | familie -apple-system≠Inter; regelhoogte 1.60≠1 |

## Label

Figma: Inter 600, 12 px, regelhoogte 100%, tracking 12%, case HOOFDLETTERS. Token: `--text-label`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| a.knop | 390 | 1 | -apple-system | 600 | 12 | 1.60 | 0.000 | none | familie -apple-system≠Inter; regelhoogte 1.60≠1; tracking 0.000≠0.12; case none≠uppercase |
| a.nav-back | 390/1440 | 6 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | familie -apple-system≠Inter; regelhoogte 1.60≠1 |
| b | 390/1440 | 1 | -apple-system | 600 | 12 | 1.40 | 0.120 | none | familie -apple-system≠Inter; regelhoogte 1.40≠1; case none≠uppercase |
| button | 390/1440 | 7 | -apple-system | 600 | 12 | 1.60 | 0.120 | none | familie -apple-system≠Inter; regelhoogte 1.60≠1; case none≠uppercase |
| dt | 390/1440 | 5 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | familie -apple-system≠Inter; regelhoogte 1.60≠1 |
| figcaption | 390/1440 | 3 | -apple-system | 400 | 12 | 1.60 | 0.040 | none | familie -apple-system≠Inter; gewicht 400≠600; regelhoogte 1.60≠1; tracking 0.040≠0.12; case none≠uppercase |
| span | 1440 | 3 | -apple-system | 600 | 12 | 1.50 | 0.120 | uppercase | familie -apple-system≠Inter; regelhoogte 1.50≠1 |
| span.coming-soon-label | 390/1440 | 2 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | familie -apple-system≠Inter; regelhoogte 1.60≠1 |
| span.contact-label | 390/1440 | 1 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | familie -apple-system≠Inter; regelhoogte 1.60≠1 |
| span.project-nummer | 1440 | 5 | Space Grotesk | 500 | 12 | 1.60 | 0.120 | uppercase | familie Space Grotesk≠Inter; gewicht 500≠600; regelhoogte 1.60≠1 |
| span.skill-fase-label | 390/1440 | 1 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | familie -apple-system≠Inter; regelhoogte 1.60≠1 |
| span.status-label | 390/1440 | 3 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | familie -apple-system≠Inter; regelhoogte 1.60≠1 |
| span.status-label.is-live | 390/1440 | 5 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | familie -apple-system≠Inter; regelhoogte 1.60≠1 |
| span.tijdlijn-wanneer | 390/1440 | 1 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | familie -apple-system≠Inter; regelhoogte 1.60≠1 |

## Tekst zonder --text-* token (grootte door erfenis of vaste waarde)

| Selector | Breedte | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Opmerking |
|---|---|---|---|---|---|---|---|---|
| a | 390/1440 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | font-size: geerfd |
| a.footer-top | 390/1440 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | font-size: geerfd |
| dd | 390/1440 | -apple-system | 500 | 16 | 1.60 | 0.000 | none | font-size: geerfd |
| li | 390/1440 | -apple-system | 400 | 14 | 1.50 | 0.000 | none | font-size: geerfd |
| p | 390/1440 | -apple-system | 400 | 16 | 1.60 | 0.000 | none | font-size: geerfd |
| p.footer-copyright | 390/1440 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | font-size: geerfd |
| p.project-uitleg | 390/1440 | -apple-system | 400 | 16 | 1.60 | 0.000 | none | font-size: geerfd |
| p.skill-fase-uitleg | 390/1440 | -apple-system | 400 | 16 | 1.60 | 0.000 | none | font-size: geerfd |
| span | 390/1440 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | font-size: geerfd |
| span | 390 | Space Grotesk | 700 | 40 | 1.05 | -0.024 | none | font-size: geerfd |
| span | 390/1440 | -apple-system | 400 | 14 | 1.50 | 0.000 | none | font-size: geerfd |
| span | 390 | Space Grotesk | 700 | 28 | 0.95 | -0.030 | none | font-size: geerfd |
| span | 390 | Space Grotesk | 700 | 28 | 1.05 | -0.030 | none | font-size: geerfd |
| span | 390/1440 | -apple-system | 500 | 14 | 1.50 | 0.000 | none | font-size: geerfd |
| span | 390/1440 | -apple-system | 500 | 16 | 1.60 | 0.000 | none | font-size: geerfd |
| span | 1440 | Space Grotesk | 700 | 104 | 1.05 | -0.009 | none | font-size: geerfd |
| span | 1440 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none | font-size: geerfd |
| span | 1440 | Space Grotesk | 700 | 72 | 1.05 | -0.030 | none | font-size: geerfd |
| span.hero-rol-plus | 390/1440 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | font-size: geerfd |
| span.project-teller | 390/1440 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | font-size: geerfd |
| span.sectie-label | 390/1440 | -apple-system | 600 | 12 | 1.60 | 0.120 | uppercase | font-size: geerfd |
| span.woord | 390 | Space Grotesk | 700 | 28 | 0.95 | -0.030 | none | font-size: geerfd |
| span.woord | 1440 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none | font-size: geerfd |
| span.woord.is-active | 390 | Space Grotesk | 700 | 28 | 0.95 | -0.030 | none | font-size: geerfd |
| span.woord.is-active | 1440 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none | font-size: geerfd |
| strong | 390/1440 | -apple-system | 600 | 18 | 1.60 | 0.000 | none | font-size: geerfd |
| strong | 390/1440 | -apple-system | 600 | 16 | 1.60 | 0.000 | none | font-size: geerfd |

## Bijzonderheden uit de audit

Gemeten op dezelfde data (1440 en 390 px, alle 7 pagina's).

| Controle | Resultaat |
|---|---|
| Elementen met label-grootte (12 px) **zonder** uppercase | `button` (taalschakelaar NL/EN/FR, 7 pagina's), `a.knop` op 390 px (1 pagina), `figcaption` (3 pagina's, gewicht 400, tracking 0,04em), `b` (2 maten-labels "241 × 42" en "645 × 109" op index, gewicht 600, regelhoogte 1,4) |
| Uppercase-elementen die geen 12 px zijn | Geen gevonden |
| Nav, Button, Number, Logo, Label met regelhoogte anders dan 1 | Alle. Gemeten 1,60 (geërfd van `body`) bij `a` (nav), `a.knop`, `a.knop-rand`, `span.case-chapter-num`, `span.life-nummer`, `span.project-nummer`, `a.logo`, `a.footer-logo` en bijna alle labels. Uitzonderingen op Label: `span` 1,50 en `b` 1,40 |
| Logo letter-spacing | `a.logo` 1440 px: -0,036em (Figma -0,035em, binnen afrondingsfout). `a.footer-logo`: -0,020em (afwijkend). Op 390 px gebruikt `a.logo` de H3-grootte (20 px) met -0,050em en regelhoogte 1,60 |
| Gewichten die niet in Figma voorkomen | Geen Inter-tekst met gewicht 700 gevonden. Wel afwijkend: `li` Body/LG op 500 (Figma Body is 400), `figcaption` op 400 (Figma Label is 600), `span.project-nummer` 12 px op Space Grotesk 500 (Figma Label is Inter 600) en `span.project-nummer` 20 px op Space Grotesk 500 (Figma H3 is 700) |
| `<strong>` / `<b>` in lopende tekst | `<strong>` komt op 6 pagina's voor (18 of 16 px, gewicht 600, 11 unieke plaatsen); `<b>` 2 keer (de maten-labels). Gewicht 600 bestaat in Figma alleen voor Button en Label; Body kent geen vette variant. Lijst: `fase0/strong.json` |
| Regelhoogte bij Display/MD op 390 px | 0,95 in plaats van 1,05 (h1, h2, `h2.project-titel`, `h3.project-titel`, `h3.skill-fase-woord`, `span.coming-soon-name`) |
| Display/LG `p.life-statement` | regelhoogte 1,05 in plaats van 0,95 |
| Heading/H3 met tracking | `h3` (1 pagina) met -0,020em, `h2.project-titel` en `span.contact-value` op 390 px met -0,030em (zijn feitelijk Display/MD-elementen op H3-grootte) |
| Lettertype Body, Nav, Button, Label | Computed familie is overal `-apple-system` (systeemfont); Figma zegt Inter. Pas na fase 1 anders |

## Beperkingen van deze audit

- Het token komt uit de CSSOM-regel die het element raakt; bij meerdere regels met `font-size` kies ik de laatst gedeclareerde. Specificiteit is niet meegewogen. Een paar elementen in "Tekst zonder token" (grootte geërfd) erven in werkelijkheid een token van hun ouder; ze staan daarom apart.
- "Breedte" toont alleen de breedtes waarop die combinatie voorkomt (1440 en/of 390).
- Gemeten in Chromium headless. Safari, Firefox en echte toestellen: niet gemeten.

## Aanvulling (ronde 2): onverklaarde letter-spacing in "Tekst zonder token"

Twee rijen (index, `span`, "Denk het."): 104 px met `-0,009em` (1440 px) en 40 px met `-0,024em` (390 px). Beide zijn `-0,96 px`. Oorzaak: `.slogan` (de `<h1>`) stelde `letter-spacing: var(--tracking-display)` (`-0.03em`) in. Een `em`-waarde wordt op het element zelf omgerekend en daarna als vaste px geërfd door `.slogan-regel`; `-0,96 px` komt bij `-0,03em` overeen met een eigen `font-size` van 32 px van de h1 (die grootte heb ik niet apart gemeten). Selector en regel: `.slogan` in `style.css` (nu verwijderd); de tracking staat sinds `02ebaea` op `.slogan-regel`, waar ook `font-size` staat. Gemeten na de fix: `-0,030em` op 104, 72 en 40 px. Een derde element met onverklaarde tracking vond ik in de audit niet: de audit toont alleen deze twee waarden (1440 en 390 px).

## Stand na ronde 2

Zelfde audit opnieuw gedraaid op `f8b629a` (`na-r2-fase2/audit.json`; de fix `bab592f` voor `.project-beeld .coming-soon-name` kwam daarna); tabellen in `na-r2-fase2/PARITEIT-na.md`. Combinaties met verschil per stijl: Display/LG 1, Display/MD 1, H3 1, Logo 2, Body/LG 1, Label 4; alle andere stijlen 0. De rest staat in RAPPORT.md sectie 10.4 ("Beslissing nodig").
