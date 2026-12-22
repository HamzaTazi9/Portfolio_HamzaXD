# PARITEIT.md: Figma-tekststijlen versus de code (ronde 2, fase 0)

Gemeten op commit b167424 met `tools/audit.js` (Playwright, Chromium headless, locale nl-BE, 1440 en 390 px, alle 7 pagina's). Per element zijn de *computed* waarden gemeten; het token komt uit de CSSOM (laatste actieve regel met `font-size` die het element raakt, media-voorwaarden meegewogen; bij gelijke specificiteit-problemen is dit een benadering). Regelhoogte is verhouding (px / font-size), letter-spacing is em (px / font-size). Familie is de eerste in de computed font-family; of die ook echt geladen is, staat apart in de lettertype-sectie.

Onder "verschil" staat alleen wat afwijkt van Figma (tolerantie: regelhoogte ±0,01; tracking ±0,0015em; grootte ±0,1px). Leeg = gelijk.

## Samenvatting

| Stijl | Gemeten combinaties (selector × waarden) | Daarvan met verschil |
|---|---|---|
| Display/2XL | 1 | 0 |
| Display/XL | 1 | 0 |
| Display/LG | 7 | 1 |
| Display/MD | 8 | 1 |
| Heading/H3 | 4 | 1 |
| Logo | 4 | 2 |
| Number | 3 | 0 |
| Body/LG | 3 | 1 |
| Body/MD | 1 | 0 |
| Body/SM | 2 | 0 |
| Nav link | 1 | 0 |
| Button | 2 | 0 |
| Label | 14 | 4 |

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
| h1 | 390 | 1 | Space Grotesk | 700 | 40 | 1.05 | -0.030 | none |  |
| h2 | 390/1440 | 6 | Space Grotesk | 700 | 40 | 1.05 | -0.030 | none |  |
| h2.project-titel | 390/1440 | 6 | Space Grotesk | 700 | 40 | 1.05 | -0.030 | none |  |
| h3.project-titel | 390 | 1 | Space Grotesk | 700 | 40 | 1.05 | -0.030 | none |  |
| h3.skill-fase-woord | 390 | 1 | Space Grotesk | 700 | 40 | 1.05 | -0.030 | none |  |
| span.coming-soon-name | 390/1440 | 1 | Space Grotesk | 700 | 40 | 0.95 | -0.030 | none | regelhoogte 0.95≠1.05 |
| span.coming-soon-name | 390 | 1 | Space Grotesk | 700 | 40 | 1.05 | -0.030 | none |  |
| span.contact-value | 1440 | 1 | Space Grotesk | 700 | 40 | 1.05 | -0.030 | none |  |

## Heading/H3

Figma: Space Grotesk 700, 20 px, regelhoogte 120%, tracking 0%, case normaal. Token: `--text-heading-h3`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| h2.project-titel | 390 | 1 | Space Grotesk | 700 | 20 | 1.20 | 0.000 | none |  |
| h3 | 390/1440 | 4 | Space Grotesk | 700 | 20 | 1.20 | 0.000 | none |  |
| span.contact-value | 390 | 1 | Space Grotesk | 700 | 20 | 1.20 | 0.000 | none |  |
| span.project-nummer | 390/1440 | 1 | Space Grotesk | 500 | 20 | 1.00 | 0.000 | none | gewicht 500≠700; regelhoogte 1.00≠1.2 |

## Logo

Figma: Space Grotesk 700, 28 px, regelhoogte 100%, tracking -3.5000000000000004%, case normaal. Token: `--text-logo`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| a.footer-logo | 390/1440 | 7 | Space Grotesk | 700 | 28 | 1.00 | -0.035 | none |  |
| a.logo | 1440 | 7 | Space Grotesk | 700 | 28 | 1.00 | -0.035 | none |  |
| h2 | 390 | 5 | Space Grotesk | 700 | 28 | 1.05 | -0.030 | none | regelhoogte 1.05≠1; tracking -0.030≠-0.035 |
| p.life-statement | 390 | 1 | Space Grotesk | 700 | 28 | 1.05 | -0.030 | none | regelhoogte 1.05≠1; tracking -0.030≠-0.035 |

## Number

Figma: Space Grotesk 500, 14 px, regelhoogte 100%, tracking 0%, case normaal. Token: `--text-number`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| span.case-chapter-num | 390/1440 | 5 | Space Grotesk | 500 | 14 | 1.00 | 0.000 | none |  |
| span.life-nummer | 390/1440 | 1 | Space Grotesk | 500 | 14 | 1.00 | 0.000 | none |  |
| span.project-nummer | 390/1440 | 2 | Space Grotesk | 500 | 14 | 1.00 | 0.000 | none |  |

## Body/LG

Figma: Inter 400, 18 px, regelhoogte 160%, tracking 0%, case normaal. Token: `--text-body-lg`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| li | 390/1440 | 1 | Inter | 500 | 18 | 1.60 | 0.000 | none | gewicht 500≠400 |
| p | 390/1440 | 6 | Inter | 400 | 18 | 1.60 | 0.000 | none |  |
| p.hero-uitleg | 390/1440 | 1 | Inter | 400 | 18 | 1.60 | 0.000 | none |  |

## Body/MD

Figma: Inter 400, 16 px, regelhoogte 160%, tracking 0%, case normaal. Token: `--text-body-md`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| p | 390/1440 | 6 | Inter | 400 | 16 | 1.60 | 0.000 | none |  |

## Body/SM

Figma: Inter 400, 14 px, regelhoogte 150%, tracking 0%, case normaal. Token: `--text-body-sm`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| p | 390/1440 | 3 | Inter | 400 | 14 | 1.50 | 0.000 | none |  |
| span | 390/1440 | 1 | Inter | 400 | 14 | 1.50 | 0.000 | none |  |

## Nav link

Figma: Inter 500, 14 px, regelhoogte 100%, tracking 0%, case normaal. Token: `--text-nav`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| a | 1440 | 1 | Inter | 500 | 14 | 1.00 | 0.000 | none |  |

## Button

Figma: Inter 600, 14 px, regelhoogte 100%, tracking 0%, case normaal. Token: `--text-button`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| a.knop | 390/1440 | 5 | Inter | 600 | 14 | 1.00 | 0.000 | none |  |
| a.knop-rand | 390/1440 | 6 | Inter | 600 | 14 | 1.00 | 0.000 | none |  |

## Label

Figma: Inter 600, 12 px, regelhoogte 100%, tracking 12%, case HOOFDLETTERS. Token: `--text-label`.

| Selector (element.klasse) | Breedte | Pagina's | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Verschil |
|---|---|---|---|---|---|---|---|---|---|
| a.knop | 390 | 1 | Inter | 600 | 12 | 1.60 | 0.000 | none | regelhoogte 1.60≠1; tracking 0.000≠0.12; case none≠uppercase |
| a.nav-back | 390/1440 | 6 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase |  |
| b | 390 | 1 | Inter | 600 | 12 | 1.40 | 0.120 | none | regelhoogte 1.40≠1; case none≠uppercase |
| button | 390/1440 | 7 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase |  |
| dt | 390/1440 | 5 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase |  |
| figcaption | 390/1440 | 3 | Inter | 400 | 12 | 1.60 | 0.040 | none | gewicht 400≠600; regelhoogte 1.60≠1; tracking 0.040≠0.12; case none≠uppercase |
| span | 1440 | 3 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase |  |
| span.coming-soon-label | 390/1440 | 2 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase |  |
| span.contact-label | 390/1440 | 1 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase |  |
| span.project-nummer | 1440 | 5 | Space Grotesk | 500 | 12 | 1.00 | 0.120 | uppercase | familie Space Grotesk≠Inter; gewicht 500≠600 |
| span.skill-fase-label | 390/1440 | 1 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase |  |
| span.status-label | 390/1440 | 3 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase |  |
| span.status-label.is-live | 390/1440 | 5 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase |  |
| span.tijdlijn-wanneer | 390/1440 | 1 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase |  |

## Tekst zonder --text-* token (grootte door erfenis of vaste waarde)

| Selector | Breedte | Familie | Gewicht | Grootte | Regelhoogte | Tracking (em) | Case | Opmerking |
|---|---|---|---|---|---|---|---|---|
| a | 390/1440 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase | font-size: geerfd |
| a.footer-top | 390/1440 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase | font-size: geerfd |
| a.logo | 390 | Space Grotesk | 700 | 20 | 1.00 | -0.035 | none | font-size: var(--text-logo-compact) |
| dd | 390/1440 | Inter | 500 | 16 | 1.60 | 0.000 | none | font-size: geerfd |
| li | 390/1440 | Inter | 400 | 14 | 1.50 | 0.000 | none | font-size: geerfd |
| p | 390/1440 | Inter | 400 | 16 | 1.60 | 0.000 | none | font-size: geerfd |
| p.footer-copyright | 390/1440 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase | font-size: geerfd |
| p.project-uitleg | 390/1440 | Inter | 400 | 16 | 1.60 | 0.000 | none | font-size: geerfd |
| p.skill-fase-uitleg | 390/1440 | Inter | 400 | 16 | 1.60 | 0.000 | none | font-size: geerfd |
| span | 390/1440 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase | font-size: geerfd |
| span | 390 | Space Grotesk | 700 | 40 | 1.05 | -0.030 | none | font-size: geerfd |
| span | 390/1440 | Inter | 400 | 14 | 1.50 | 0.000 | none | font-size: geerfd |
| span | 390 | Space Grotesk | 700 | 28 | 1.05 | -0.030 | none | font-size: geerfd |
| span | 390/1440 | Inter | 500 | 14 | 1.50 | 0.000 | none | font-size: geerfd |
| span | 390/1440 | Inter | 500 | 16 | 1.60 | 0.000 | none | font-size: geerfd |
| span | 1440 | Space Grotesk | 700 | 104 | 1.05 | -0.030 | none | font-size: geerfd |
| span | 1440 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none | font-size: geerfd |
| span | 1440 | Space Grotesk | 700 | 72 | 1.05 | -0.030 | none | font-size: geerfd |
| span.hero-rol-plus | 390/1440 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase | font-size: geerfd |
| span.project-teller | 390/1440 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase | font-size: geerfd |
| span.sectie-label | 390/1440 | Inter | 600 | 12 | 1.00 | 0.120 | uppercase | font-size: geerfd |
| span.woord | 390 | Space Grotesk | 700 | 28 | 1.05 | -0.030 | none | font-size: geerfd |
| span.woord | 1440 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none | font-size: geerfd |
| span.woord.is-active | 390 | Space Grotesk | 700 | 28 | 1.05 | -0.030 | none | font-size: geerfd |
| span.woord.is-active | 1440 | Space Grotesk | 700 | 72 | 0.95 | -0.030 | none | font-size: geerfd |
| strong | 390/1440 | Inter | 600 | 18 | 1.60 | 0.000 | none | font-size: geerfd |
| strong | 390/1440 | Inter | 600 | 16 | 1.60 | 0.000 | none | font-size: geerfd |
