# Rapport: Design System in Portfolio-code (D10 t/m D20)

**Project:** Portfolio Hamza Tazi (`https://portfolio-hamza-xd.vercel.app/`)  
**Opleiding / Vak:** Digital Experience Design (Thomas More) — Eindopdracht *Data-driven Design*  
**Datum metingen:** 2026-12-21  
**Reikwijdte:** Toepassing van het Figma design system (*Reverse engineer portfolio — Atomic Design (iteratie 1)*, beslissingen D10 t/m D20) in de live statische CSS-code (`style.css`), zonder wijziging van inhoud of HTML-structuur en zonder JS-wijzigingen.

---

## 1. Overzicht van meetpunten

| Meetpunt | Map | Commit | Datum | Doel |
|---|---|---|---|---|
| *(Context)* Start | — | `b3d88b0` | 2026-09-24 | Eerste commit van de repo; uitsluitend context, niet in de voor/na-tabel. |
| **Nulmeting** | `nulmeting/` | `8c5494f` | 2026-12-02 | Referentie **vóór** het design system (vóór tokenlaag en D15). Gemeten via aparte worktree (`~/Downloads/portfolio-nulmeting`). |
| **Tussenstand** | `tussenstand/` | `9de26f4` | 2026-12-21 | Na tokenlaag (`683b474`) en D15 kleine oranje tekst `#B84900` (`9de26f4`). Controlepunt tegen onbedoelde verschuivingen. |
| Tussenstap D10+D11 | `na-d10-d11/` | `f7740f2` | 2026-12-21 | Na Heading H3 (D10) en display-regelhoogte (D11 incl. bijstelling `.slogan`/`.life-statement`). |
| Tussenstap D12 | `na-d12/` | `c41c9d0` | 2026-12-21 | Na volledige typeschaal D12 (4 deelcommits), vóór D13. |
| Tussenstap D13 | `na-d13/` | `3eeb579` | 2026-12-21 | Na spacingschaal 4–96 px en layout-tokens (D13). |
| Tussenstap D17 | `na-d17/` | `d382f63` | 2026-12-21 | Na tussenstap `.case-title` (`6fd6d5d`) en kleuropschoning/tokenmigratie (D17). |
| **Eindresultaat ronde 1** | `na/` | `b6a3d3f` | 2026-12-21 | Eindstand van de CSS na D10, D11, D12, D13, D17, D19 en D20. |
| Ronde 2: vóór Inter | `na-r2-voor-inter/` | `b167424` (gemeten op `370aba3`, CSS identiek) | 2026-12-21 | Hoogtes, overflow en Lighthouse vóór het laden van Inter. |
| Ronde 2: na Inter | `na-r2-inter/` | `da3d825` (gemeten in `ea19897`) | 2026-12-21 | Zelfde meting na Inter 400/500/600. |
| Ronde 2: eind | `na-r2-fase2/`, `na-r2-stappen/` | `bab592f` | 2026-12-21 | Eindstand na fase 2; per-stap-vergelijkingen in `na-r2-stappen/`. |

---

## 2. Voor/na-tabel (gemeten)

### Meetmethode
- **Runtime-metingen (`meting.json`):** Playwright (Chromium Headless Shell, `locale: nl-BE`, `timezone: Europe/Brussels`), op alle 7 HTML-pagina's (`index`, `projecten`, `project-next`, `project-habit-tracker`, `project-s4y`, `project-licht-en-liefde`, `project-sitr`). Analytics wordt geblokkeerd, de woordenwisselaar (`2400 ms`) staat stil, na 5 s wachten op de hero-intro wordt de hele pagina doorgescrolld voor `.reveal` en lazy images. Per zichtbaar element met tekst of zichtbare opmaak verzamelt `measure.js` unieke computed waarden (`fontSize`, `lineHeight`, `letterSpacing`, `fontWeight`, `fontFamily`, `color`, `backgroundColor`, `borderColor`, `borderRadius`, `spacing`) plus de horizontale overflow-check (`scrollWidth > innerWidth`).
- **Statische CSS-metingen (`style.css`):** geautomatiseerde telling rechtstreeks op `git show <commit>:style.css` (commentaren uitgesloten). Onderscheid tussen echte design-system-tokens (primitives + semantic tokens) en oude legacy-variabelen (`--primary`, `--dark`, `--accent`, `--text`, `--text-muted`, `--border`, `--secondary`, `--dark-secondary`, `--accent-light`, `--ink`, `--ink-light`).

### Vergelijking: Nulmeting vs. Tussenstand vs. Eindresultaat

| Metriek | Nulmeting (`8c5494f`) | Tussenstand (`9de26f4`) | Eindresultaat (`b6a3d3f`) | Verschil (Nul → Eind) |
|---|---:|---:|---:|---|
| **Unieke `font-size` (runtime 1440 / 768 / 390 px)** | 20 / 22 / 19 | 20 / 22 / 19 | **10 / 8 / 8** *(1280: 9)* | −50% / −64% / −58% |
| **Unieke `line-height` (runtime 1440 / 768 / 390 px)** | 27 / 28 / 26 | 27 / 28 / 26 | **17 / 14 / 14** *(1280: 16)* | −37% / −50% / −46% |
| **Unieke `letter-spacing` in px (runtime 1440 / 768 / 390 px)** *(oude regel, zie uitleg onder de tabel)* | 18 / 16 / 18 | 18 / 16 / 18 | **10 / 9 / 9** *(1280: 9)* | −44% / −44% / −50% |
| **Unieke tekstkleuren `color` (1440 / 768 / 390 px)** | 6 / 6 / 6 | 7 / 7 / 7 | **6 / 6 / 6** | `#ff8533` weg; `#b84900` erbij |
| **Unieke achtergrondkleuren `backgroundColor` (1440 px)** | 5 | 5 | **5** | Stabiel |
| **Unieke randkleuren `borderColor` (1440 px)** | 6 | 6 | **6** | Stabiel |
| **Unieke `spacing`-waarden (runtime 1440 / 768 / 390 px)** | 28 / 27 / 24 | 28 / 27 / 24 | **13 / 11 / 11** *(1280: 12)* | −54% / −59% / −54% |
| **Zichtbare `border-radius` (runtime DOM)** | 0 | 0 | **0** | D1 behouden |
| **`border-radius` in `style.css` (statisch)** | 4 | 4 | **1** *(decoratieve `.hero::before`)* | −3 (`.iphone-kader` weg) |
| **`box-shadow` in `style.css` (statisch)** | 1 | 1 | **0** | −1 (`.iphone-kader` weg) |
| **Vaste hex-kleurwaarden buiten `:root`** | 17 | 4 | **1** *(`#222b4c`, uitzondering)* | −94% |
| **Vaste kleurwaarden incl. `rgba()` buiten `:root`** | 29 (17 hex + 12 rgba) | 16 (4 hex + 12 rgba) | **12** (1 hex + 11 rgba) | −59% |
| **CSS-variabelen in `:root` (totaal)** | 12 *(11 legacy + 1)* | 42 *(31 tokens + 11 legacy)* | **62** *(62 tokens, 0 legacy)* | +50 echte tokens |
| **Plekken met `var(--...)` buiten `:root`** | 179 *(16 token + 163 legacy)* | 192 *(33 token + 159 legacy)* | **504** *(504 tokens, 0 legacy)* | 100% op semantic tokens |
| **Letterlijke `font-size` buiten `:root`** | 58 | 58 | **0** | −100% |
| **Breakpoints (`@media max-width`)** | 7 *(360–1100 px)* | 7 *(360–1100 px)* | **3** *(480, 768, 1280 px)* | −57% |
| **Horizontale overflow (`scrollWidth > innerWidth`)** | niet in json | 0 *(in shoot.js)* | **0 / 28** *(1440, 1280, 768, 390)* | 0 pagina's met overflow |

**Nieuwe meetmethode (ronde 2): verhoudingen in plaats van px.** De regel "unieke `letter-spacing` in px" is misleidend: `-0,03em` geeft op 176 px een andere px-waarde dan op 40 px, terwijl het systeemwaarde één is. Daarom meet `measure.js` nu `letterSpacing / fontSize` (em, 3 decimalen) en `lineHeight / fontSize` (2 decimalen). Alle drie de punten zijn opnieuw gemeten met dezelfde methode (nulmeting `8c5494f` en tussenstand `9de26f4` via worktrees; `nulmeting/meting-r2.json`, `tussenstand/meting-r2.json`, `na-r2-fase2/meting.json`):

| Metriek (runtime, alle 7 pagina's) | Nulmeting (`8c5494f`) | Tussenstand (`9de26f4`) | Eind ronde 2 (`bab592f`) |
|---|---:|---:|---:|
| Unieke tracking-verhoudingen (em), 1440 / 768 / 390 px | 12 / 12 / 12 | 12 / 12 / 12 | **5 / 5 / 5** |
| Unieke regelhoogte-verhoudingen, 1440 / 768 / 390 px | 9 / 9 / 9 | 9 / 9 / 9 | **7 / 7 / 7** |
| Unieke `font-size` (px), 1440 / 768 / 390 px | 20 / 22 / 19 | 20 / 22 / 19 | **10 / 8 / 8** |
| Unieke `spacing`-waarden (px), 1440 / 768 / 390 px | 28 / 27 / 24 | 28 / 27 / 24 | **14 / 13 / 13** |
| Pagina's met overflow (1440 / 768 / 390 px) | 0 / 0 / 0 | 0 / 0 / 0 | **0 / 0 / 0** |

- *Tracking op 1440 px, eind:* `-0,035` (logo), `-0,030` (Display), `0` (Body, H3 enz.), `0,040` (`figcaption`, geen Figma-stijl) en `0,120` (Label). Nulmeting: `-0,050, -0,040, -0,035, -0,030, -0,029, -0,020, 0, 0,040, 0,060, 0,100, 0,120, 0,140`.
- *Regelhoogte op 1440 px, eind:* `0,95` (Display), `1,00` (UI-stijlen), `1,05` (Display MD), `1,20` (H3), `1,40` (de maten-labels `<b>`, geen Figma-stijl), `1,50` (Body SM) en `1,60` (Body). Dit zijn 7 waarden, niet de verwachte ~5: `1,40` (maten-label) en `1,05` (de bewust behouden D11-afwijking, óók de officiële Display MD) staan er extra in. Nulmeting: `0,90, 0,95, 1,00, 1,05, 1,10, 1,40, 1,60, 1,70, 1,80`.
- *Spacing eind ronde 2: 14 in plaats van 13 (ronde 1).* De 2 extra waarden (`12 px` op `span.project-nummer` en `20 px` op `.sectie-kop-boven`) zijn **samengestelde compensaties** (`calc(var(--space-2) + var(--space-1))` en `calc(var(--space-3) + var(--space-1))`) en vallen dus buiten de 8-px-schaal; zie "Beslissing nodig". *(Op 1440 px komt alleen `12 px` erbij; `20 px` verschijnt op 768/390 px.)*
- *Eerlijke noot:* de verhoudingen zijn voor het eindresultaat van ronde 1 (`b6a3d3f`) niet gemeten; alleen de drie punten hierboven.

*Toelichting bij de 13 resterende computed `spacing`-waarden op 1440 px (eind ronde 1):* 8 ervan zijn de exacte systeemtokens (`4, 8, 16, 24, 32, 48, 64, 96 px`). De overige 5 komen niet uit off-scale tokens maar uit berekende marges/uitlijning: `20 px` en `258 px` (`margin: 0 auto` centrering op 1440 px), `186 px` (`calc(var(--space-8) + 90px)` ruimte onder de vaste navbar), en `2,2 px` / `4,2 px` (`0.08em` / `0.04em` optische afstand van `.logo-dot` en `.typ-cursor`).

---

## 3. Beslissingen D10 t/m D20 (per beslissing)

### Voorbereiding (commit `3087f2f`)
- `.vercelignore` toegevoegd met `design-system-checks/` zodat metingen niet op Vercel komen.
- `design-system-checks/BEGRIP.md` geschreven (Fase 0).
- Verouderd commentaar bij `--color-text-accent` (`/* D15, nog niet toegepast */`) gecorrigeerd.

### D10 — Heading H3 in Space Grotesk Bold 20 px, regelhoogte 120%
- **Commit:** `e6dbc15`
- **Bewijs:** `design-system-checks/na-d10-d11/meting.json`, `design-system-checks/na-d10-d11/screenshots/`
- **Wat is gedaan:**
  - Primitive (`--font-size-12` t/m `--font-size-176`) en semantic typografie-tokens (`--text-display-2xl` t/m `--text-label`, `--leading-*`, `--tracking-*`, `--font-body`) toegevoegd in `:root`.
  - `.case-columns h3`: van systeemfont `16 px` (`1rem`), gewicht `600`, regelhoogte `1.6` → `Space Grotesk`, `20 px` (`--text-heading-h3`), gewicht `700`, regelhoogte `1.2` (`--leading-heading`). Uitlijning van het oranje vierkantje (`::before`) bijgesteld van `align-items: center` naar `flex-start` + `margin-top: 0.45em`, omdat tweeregelige koppen op `project-s4y` (bijv. *"Formulieren in stappen"*) het vierkantje anders tussen de twee regels lieten zweven.
  - `.life-item h3`: van `24 px` (`1.5rem`), regelhoogte `1.6` → `20 px` (`--text-heading-h3`), regelhoogte `1.2` (`--leading-heading`).
- **Bewust niet aangepast:** `<h3 class="project-titel">` en `<h3 class="skill-fase-woord">` op `index.html` zijn semantisch `<h3>` maar visueel Display-koppen (gelijk aan `<h2 class="project-titel">` op `projecten.html`). Die blijven op de Display-stijl.

### D11 — Regelhoogte 95% voor display-koppen (105% voor Display MD)
- **Commit:** `f7740f2`
- **Bewijs:** `design-system-checks/na-d10-d11/meting.json`, `design-system-checks/na-d10-d11/screenshots/`
- **Per kop (oud → nieuw en controle op 390 & 768 px):**

| Selector | Oud | Nieuw | Effect / controle op 390 & 768 px |
|---|---:|---:|---|
| `.slogan` | `1.1` | **`1.05`** (`--leading-display-md`) | **Bewuste afwijking van D11:** bij `0.95` zakte het staartje van `p` (*Ontwerp*) op 390/768 px tot op de bovenkant van *Bouw het.* (risico op botsing in EN *Design/Build*). Met systeemtoken `1.05` blijven staartjes vrij. |
| `.life-statement` | `1.1` | **`1.05`** (`--leading-display-md`) | **Bewuste afwijking van D11:** bij `0.95` kwamen op 390 px de staartjes van `p` (*Discipline*) en `g` (*geen*) op ca. 1 px van `k` (*keuze*) en `h` (*het*). Met `1.05` voldoende ademruimte. |
| `.skill-fase-woord` | `1` | `0.95` (`--leading-display`) | Eén woord per kolom (*Denk.*, *Ontwerp.*, *Bouw.*): 1 regel op alle breedtes, geen overlap. |
| `.sectie-kop .about-titel` | `1.05` | `0.95` (`--leading-display`) | *Ik ben een* heeft geen staartjes; `.woorden-wissel` houdt `height: 1.1em`, dus staartjes (*UX designer*, *front-end developer*, *probleemoplosser*) worden niet afgekapt. |
| `.sectie-kop h1, h2` | `0.95` | `0.95` (`--leading-display`) | Was al `0.95`; nu via token. Staartjes raken niets op 390/768 px. |
| `.project-titel` | `1` | `0.95` (`--leading-display`) | Korte titels (*NEXT*, *Habit Tracker*, *Licht & Liefde*): op 390 px geen staartjes op regel 1. |
| `.case-title` | `0.9` | `0.95` (`--leading-display`) | **Verbetering** t.o.v. `0.9`: meer ruimte tussen 2 regels bij *Habit Tracker* en *Licht & Liefde* op 390 px. |
| `.coming-soon-name` | `1` | `0.95` (`--leading-display`) | Eén woord (*SITR*), altijd 1 regel. |
| `.case-chapter h2` | `1.1` | `1.05` (`--leading-display-md`) | Display MD: staartjes (`p`, `g`, `j`) blijven op 390 px schoon gescheiden op 2–3 regels. |
| `.contact-value` | `1.6` *(geërfd)* | `1.05` (`--leading-display-md`) | Display MD: gewrapt e-mailadres op 390 px compact zonder overlap. |
| `.meer-projecten .project-titel` | `1` *(geërfd)* | `1.05` (`--leading-display-md`) | **Verbetering**: `p` en `j` in *Meer projecten* staan op 390 px ruim boven *onderweg*. |

- **Hoogte-effect op homepage na D10 + D11:** `index-1440` ging van `6797 → 6688 px` (−109 px; met `0.95` op `.slogan` en `.life-statement` was dat −153 px, waarvan 44 px is teruggegeven door de veilige `1.05`-regelhoogte).

### D12 — Typeschaal (van 20–22 groottes naar de 13 systeemstijlen, in 4+1 commits)
- **Commits:**
  1. `68ebc8b` — Deel 1: Labels naar `12 px` (`--text-label`) en tracking `12%` (`--tracking-label`).
  2. `9eaf9e2` — Deel 2: Nav (`--text-nav`), knoppen (`--text-button`), nummers (`--text-number`, Space Grotesk 500) en Body SM (`--text-body-sm`, `line-height: 1.5`) naar `14 px`; logo naar `28 px` (`--text-logo`, mobiel `20 px`).
  3. `818aeac` — Deel 3: Bodytekst naar `16 px` (`--text-body-md`) en `18 px` (`--text-body-lg`), `line-height: 1.6` (`--leading-body`).
  4. `c41c9d0` — Deel 4: Display-koppen van `clamp(..., vw, ...)` naar vaste systeemtokens met responsive stappen op `768 px` en `480 px` (elimineert alle fractionele `vw`-groottes zoals `26,9 px`, `46,1 px`, `53,8 px`, `107,5 px`).
  5. `6fd6d5d` — **Tussenstap op 1280 px (bewuste verfijning van D12):** extra test op 769, 900, 1000, 1100 en 1280 px toonde weliswaar 0 overflow, maar liet `.case-title` op 769 px abrupt springen van `104 px` naar `176 px` (waardoor *Habit Tracker* en *Licht & Liefde* op 769–1100 px erg groot over 2 regels braken). Toegevoegd: `@media (max-width: 1280px) { .case-title { font-size: var(--text-display-xl); } }` (`104 px`) en `@media (max-width: 768px)` → `72 px` (`--text-display-lg`).
- **Bewijs:** `design-system-checks/na-d12/meting.json`, `design-system-checks/na-d12/screenshots/`
- **Overzicht van alle elementen met een groottewijziging van meer dan 1 px (t.o.v. tussenstand `9de26f4`):**

| Element / selector | Oude maat | Nieuwe maat | Verschil | Reden / stijl |
|---|---:|---:|---:|---|
| `.case-columns h3` (D10) | 16 px (`1rem`) | **20 px** (`--text-heading-h3`) | +4 px | Heading H3 |
| `.life-item h3` (D10) | 24 px (`1.5rem`) | **20 px** (`--text-heading-h3`) | −4 px | Heading H3 |
| `.hero-positie` (canvas hover) | 10,4 px (`0.65rem`) | **12 px** (`--text-label`) | +1,6 px | Label (alleen zichtbaar bij muis-hover op raster) |
| `.nav-links a` | 15,2 px (`0.95rem`) | **14 px** (`--text-nav`) | −1,2 px | Nav link |
| `.tijdlijn-wat span` | 15,2 px (`0.95rem`) | **14 px** (`--text-body-sm`) | −1,2 px | Body SM |
| `.case-columns p` | 15,2 px (`0.95rem`) | **14 px** (`--text-body-sm`) | −1,2 px | Body SM |
| `.case-changes li` | 15,2 px (`0.95rem`) | **14 px** (`--text-body-sm`) | −1,2 px | Body SM |
| `.footer-logo` | 24 px (`1.5rem`) | **28 px** (`--text-logo`) | +4 px | Zelfde Logo-token als navbar |
| `.logo` (`<= 480 px`) | 24 px (`1.5rem`) | **20 px** (`--text-heading-h3`) | −4 px | Ruimte in smalle mobiele navigatie (390 px) |
| `.about-body p` | 20 px (`1.25rem`) | **18 px** (`--text-body-lg`) | −2 px | Body LG |
| `.hero-uitleg` | 20,8 px (`1.3rem`) | **18 px** (`--text-body-lg`) | −2,8 px | Body LG |
| `.meer-projecten .project-titel` (1440) | 36 px (`2.25rem`) | **40 px** (`--text-display-md`) | +4 px | Display MD |
| `.project-titel` (1440) | 64 px (`4rem`) | **72 px** (`--text-display-lg`) | +8 px | Display LG |
| `.life-statement` (1440) | 64 px (`4rem`) | **72 px** (`--text-display-lg`) | +8 px | Display LG |
| `.skill-fase-woord` (1440) | 60 px (`3.75rem`) | **72 px** (`--text-display-lg`) | +12 px | Display LG *(40 px bij `<= 1280 px`)* |
| `.case-media .coming-soon-name` (1440) | 144 px (`9rem`) | **104 px** (`--text-display-xl`) | −40 px | Display XL (past strakker in 16:9-kaart) |
| `.case-title` (1280 / 768 / 390) | 176 / 107,5 / 64 px | **104 / 72 / 72 px** | −72 / −35,5 / +8 px | Stappen via D20-breakpoints (`176 px` op 1440 px) |
| `.slogan-regel` (768 / 390) | 56 / 46,8 px | **72 / 40 px** | +16 / −6,8 px | Display LG op tablet, Display MD op mobiel |
| `.contact-value` (390) | 24 px | **20 px** (`--text-heading-h3`) | −4 px | Minder harde afbreking van e-mailadres op 390 px |

### D13 — Spacingschaal (4 / 8 / 16 / 24 / 32 / 48 / 64 / 96 px) en layout-tokens
- **Commit:** `3eeb579`
- **Bewijs:** `design-system-checks/na-d13/meting.json`, `design-system-checks/na-d13/screenshots/`
- **Wat is gedaan:**
  - Alle `margin`, `padding` en `gap`-waarden omgezet naar `--space-1` t/m `--space-8`, plus `--layout-container-max` (`1400px`), `--layout-margin` (`32px`) en `--size-icon-button` (`48px` op `.pijl` en grids).
  - **Sectie-padding verlaagd van `128 px` (`8rem`) naar `96 px` (`--space-8`):** dit is de grootste systeemtoken. Visueel merkbaar: elke sectie werd 64 px compacter (32 px boven + 32 px onder), waardoor de totale paginahoogte van `index-1440` met 455 px afnam t.o.v. `na-d12` (`6631 → 6176 px`). Het verticale ritme blijft royaal en gelijkmatig.
  - **Afgeronde waarden naar de schaal:**
    - `0.2rem` / `0.25rem` / `0.35rem` (3,2–5,6 px) → **`4 px`** (`--space-1`)
    - `0.4rem` / `0.45rem` / `0.6rem` / `0.75rem` (6,4–12 px) → **`8 px`** (`--space-2`) — o.a. `.status-label` padding `5,6×12 px` → `4×8 px` (iets compacter, visueel scherp)
    - `0.85rem` / `0.9rem` / `1.1rem` / `1.25rem` (13,6–20 px) → **`16 px`** (`--space-3`) — o.a. `.knop` & `.knop-rand` verticale padding `13,6 px` → `16 px` (+4,8 px hogere knop, dichter bij `--size-control: 52px`), `.skill-lijst li` padding `14,4 → 16 px`, `.tijdlijn li` `17,6 → 16 px`, `.project-info` & `.case-media-grid` gap `20 → 16 px`
    - `1.5rem` / `1.75rem` (24–28 px) → **`24 px`** (`--space-4`)
    - `2rem` / `2.5rem` (32–40 px) → **`32 px`** (`--space-5`) — o.a. `.project-item` padding/gap `40 → 32 px`, `footer` en `.life-item` verticale padding `40 → 32 px`
    - `5rem` (80 px op `.case-media`) → **`64 px`** (`--space-7`)
- **Overflow-check na D13:** 0 overflows op alle 28 pagina/breedte-combinaties (`390, 768, 1280, 1440 px`).

### D17 — Ongebruikte kleuren en klassen verwijderen, legacy-aliassen migreren
- **Commit:** `d382f63`
- **Bewijs:** `design-system-checks/na-d17/meting.json`, `design-system-checks/na-d17/screenshots/` + volledige `grep` over alle `.html`, `.css` en `.js`-bestanden (incl. `script.js`, `inapp.js` en inline `style`-attributen).
- **Wat is verwijderd (0 matches in alle HTML/JS):**
  - Ongebruikte niet-systeemvariabelen in `:root`: `--secondary` (`#f5f5f5`), `--dark-secondary` (`#1a1a1a`), `--ink` (`#1a1a2e`), `--ink-light` (`#33334d`).
  - Ongebruikte CSS-blokken: `.figma-sectie`, `.figma-kader.iphone-kader` (bevatte alle 3 `#111820`-literals, `border-radius` en `box-shadow`), en `.case-soon*`.
- **Wat is vervangen:**
  - `--accent-light` (`#ff8533`, 2× gebruikt) → `var(--color-accent-fill)` (`#ff6b00`) in `.progress-bar` en `.coming-soon-label` (contrast op `#0a0a0a` = `6,93 : 1`), plus `rgba(255, 133, 51, 0.2)` → `rgba(255, 107, 0, 0.2)`. Daarna `--accent-light` verwijderd.
  - Alle 157 verwijzingen naar legacy-aliassen (`--primary`, `--dark`, `--accent`, `--text`, `--text-muted`, `--border`) omgezet naar semantic tokens (`--color-surface-*`, `--color-text-*`, `--color-text-on-accent`, `--color-accent-fill`, `--color-border-default`, `--color-border-strong`), en `1px` randen naar `--border-width-hairline`. Daarna de 6 legacy-aliassen verwijderd (0 verwijzingen over).
- **Bewust behouden:** `#222b4c` in `.project-beeld-uitsnede.licht-en-liefde-beeld` (actief gebruikt op `projecten.html` om de marineblauwe Licht & Liefde-screenshot zonder randen weer te geven met `object-fit: contain`).
- **Visuele controle:** Alle 4 `index`-opnames en alle 1440 px case-opnames waren **0 pixels afwijkend** t.o.v. D13 (enkel 5–8 px op `.coming-soon-label` op `projecten.html` en `project-sitr.html`).

### D19 — Zichtbare hover- en `:focus-visible`-statussen
- **Commit:** `09fdc9e`
- **Bewijs:** Geautomatiseerde Playwright toetsenbord-Tab-test (`index`: 18 tab-stops, `projecten`: 16 tab-stops, `project-next`: 15 tab-stops) + focus-screenshots.
- **Wat is gedaan:**
  - Globale `:focus-visible`-stijl voor alle links, knoppen en formuliervelden (`2px solid var(--color-text-accent)` = `#b84900`, `outline-offset: 3px`, contrast **5,26 : 1** op wit — hoger dan het oude `#ff6b00` dat met `2,86 : 1` onder WCAG 1.4.11 3:1 lag).
  - Primaire oranje knop `.knop:focus-visible`: `2px solid var(--color-border-strong)` (`#0a0a0a`, contrast **19,80 : 1** op wit rond de oranje knop).
  - Donkere footer (`footer a:focus-visible`): `2px solid var(--color-accent-fill)` (`#ff6b00`, contrast **6,93 : 1** op `#0a0a0a`).
  - `.knop-rand:hover/focus-visible` en `.nav-back:hover/focus-visible`: kleine oranje hovertekst verhuisd van `#ff6b00` (`2,86 : 1`) naar `var(--color-text-accent)` (`#b84900`, **5,26 : 1**).
  - `.case-media a` en `.figma-kader:focus-within` voorzien van zichtbare hover/focus-feedback.
  - `transition: all 0.3s` op `.nav-links a` en `.knop-rand` ingeperkt naar specifieke eigenschappen (`color`, `border-color`), omdat de Tab-test aantoonde dat `transition: all` de focus-outline zichtbaar vertraagde/vervaagde.

### D20 — Breakpoints harmoniseren naar 1280, 768 en 480 px
- **Commit:** `b6a3d3f`
- **Bewijs:** `design-system-checks/na/meting.json`, `design-system-checks/na/screenshots/`, plus randbreedte-test op `769 px` en `900 px` en taaltest op `390 px` (EN & FR).
- **Wat is gedaan:**
  - `1100 px` (`.project-item`, `.meer-projecten`) → `1280 px`
  - `1000 px` (`.skill-fases`, `.case-intro`, `.case-chapter`, `.nav-links`) → `768 px` (met op `<= 1280 px` compactere nav-gap, `.skill-fases` gap `32 px` en `.skill-fase-woord` `40 px`); `.life-grid` (2-koloms) → `1280 px`.
  - `900 px` (`.footer-content`) → `768 px` (met compactere gap `24 px` op `<= 1280 px`).
  - `600 px` (`.life-grid` 1-koloms) → `480 px`.
  - `360 px` → samengevoegd met `480 px` en verwijderd.
  - `.case-columns` aangepast van `repeat(3, minmax(0, 1fr))` naar `repeat(auto-fit, minmax(180px, 1fr))` nadat de randtest op `769 px` een overflow van 21 px (`790 > 769`) op `project-next` blootlegde bij het woord *Professionals*. Na deze aanpassing: **0 overflows op 769, 900, 390, 768, 1280 en 1440 px**.

---

## 4. Pixelvergelijking: Tussenstand (`9de26f4`) vs. Eindresultaat (`b6a3d3f`)

> **Let op (ronde 2): de percentages in de tabel hieronder zijn indicatief en niet vergelijkbaar.** Doordat secties korter werden, schuift alle inhoud onder de eerste verandering op; een pixelvergelijking over de volle hoogte telt dan vooral verschuiving, geen visueel verschil. Gebruik daarvoor de nieuwe vergelijking hieronder (alleen boven de vouw) en de naast-elkaar-afbeeldingen.

Alle 28 screenshots zijn vergeleken tussen `tussenstand/screenshots/` en `na/screenshots/` (diff-afbeeldingen lokaal opgeslagen in `design-system-checks/na/diff/`). Omdat de totale paginahoogte overal afnam (vooral door D13 sectie-padding `128 → 96 px` en D11/D12), geeft het overlap-percentage het aandeel verschoven/gewijzigde pixels binnen de gedeelde hoogte weer. **Indicatief, niet vergelijkbaar.**

| Pagina | 1440 px (hoogte & overlap-diff) | 1280 px (hoogte & overlap-diff) | 768 px (hoogte & overlap-diff) | 390 px (hoogte & overlap-diff) | Bedoeld? |
|---|---|---|---|---|---|
| `index` | 6797 → 6176 (−621 px, 9,21%) | 6858 → 6228 (−630 px, 9,73%) | 9655 → 8835 (−820 px, 12,03%) | 10166 → 9110 (−1056 px, 13,16%) | **Ja** (D10–D13, D20) |
| `projecten` | 4154 → 3782 (−372 px, 12,51%) | 4192 → 3691 (−501 px, 15,30%) | 6579 → 6097 (−482 px, 20,58%) | 6809 → 6069 (−740 px, 19,43%) | **Ja** (D11–D13, D17, D20) |
| `project-next` | 6462 → 6073 (−389 px, 17,54%) | 6279 → 5768 (−511 px, 19,99%) | 7396 → 6764 (−632 px, 30,64%) | 7060 → 6172 (−888 px, 23,82%) | **Ja** (D10–D13, D20) |
| `project-habit-tracker` | 3685 → 3363 (−322 px, 10,89%) | 3685 → 3295 (−390 px, 12,70%) | 5955 → 5482 (−473 px, 16,34%) | 5828 → 5223 (−605 px, 13,49%) | **Ja** (D11–D13, D20) |
| `project-s4y` | 4775 → 4324 (−451 px, 12,31%) | 4767 → 4229 (−538 px, 16,65%) | 4945 → 4341 (−604 px, 17,48%) | 6021 → 5190 (−831 px, 15,78%) | **Ja** (D10–D13, D20) |
| `project-licht-en-liefde` | 5501 → 5093 (−408 px, 12,51%) | 5341 → 4902 (−439 px, 16,07%) | 5643 → 5087 (−556 px, 18,63%) | 5992 → 5272 (−720 px, 16,53%) | **Ja** (D10–D13, D20) |
| `project-sitr` | 2146 → 2002 (−144 px, 13,07%) | 2112 → 1895 (−217 px, 21,02%) | 1941 → 1725 (−216 px, 29,93%) | 1880 → 1681 (−199 px, 26,01%) | **Ja** (D11–D13, D17, D20) |

### 4b. Betere vergelijking (ronde 2): naast elkaar en alleen boven de vouw

- **(a) Naast-elkaar-afbeeldingen** (links tussenstand `9de26f4`, rechts huidige stand `bab592f`) voor elke pagina op 390 en 1440 px: `design-system-checks/vergelijking/<pagina>-<breedte>-naast-elkaar.png` (14 bestanden, vallen onder `.gitignore`; elders bewaren). Twee ervan zijn visueel gecontroleerd (`index` 390 px en `projecten` 1440 px): navbar, hero, knoppen en labels staan op de verwachte plek; er is niets afgekapt.
- **(b) Pixelvergelijking van alleen de eerste 900 px** (tussenstand → huidige stand). Posities zijn daar het best vergelijkbaar, maar *niet identiek*: sinds de tussenstand zijn Inter, de typeschaal, de spacingschaal en de labels veranderd. De percentages zijn dus een **maat voor hoeveel er veranderd is, geen foutpercentage**. Volledige tabel: `design-system-checks/vergelijking-boven-de-vouw.md`.

| Pagina | 390 px: afwijkende pixels (% van 900 px) | 1440 px: afwijkende pixels (% van 900 px) |
|---|---|---|
| `index` | 50 456 (14,4%) | 99 165 (7,7%) |
| `projecten` | 45 861 (13,1%) | 102 966 (7,9%) |
| `project-next` | 31 201 (8,9%) | 83 585 (6,4%) |
| `project-habit-tracker` | 40 127 (11,4%) | 125 617 (9,7%) |
| `project-s4y` | 41 440 (11,8%) | 101 850 (7,9%) |
| `project-licht-en-liefde` | 36 721 (10,5%) | 116 369 (9,0%) |
| `project-sitr` | 25 842 (7,4%) | 91 923 (7,1%) |

Alleen het effect van ronde 2 (einde ronde 1 `b6a3d3f` → `bab592f`, boven de vouw): 390 px 4,8 tot 9,0%, 1440 px 2,2 tot 4,0% (`vergelijking-ronde2-boven-de-vouw.md`). Dat is vooral Inter (andere glyphs en regeleinden).

**Oorzaken per tussenstap (ter controle van onbedoelde verschuivingen):**
- **D10 + D11 (`na-d10-d11`):** `index-1440` −109 px (door `1.05` op `.slogan`/`.life-statement` en H3 `24→20 px`), case-pagina's −1 tot +25 px (`project-s4y` +25 px door tweeregelige 20 px H3).
- **D12 (`na-d12`):** `index-1440` extra −57 px (Body LG `20,8/20 → 18 px` en `line-height 1.8 → 1.6`).
- **D13 (`na-d13`):** `index-1440` extra −455 px (sectie-padding `128 → 96 px` over 6 secties + `gap`/`margin` op 8px-schaal).
- **D17 (`na-d17`):** **0 px** verschil op `index` (alle 4 breedtes) en alle 1440 px case-pagina's; enkel 5–8 px op `.coming-soon-label` (`#ff8533 → #ff6b00`) en de geplande `.case-title`-tussenstap op 1280/768 px.
- **D19:** **0 px** verschil in rusttoestand.
- **D20:** 0 overflow op alle breedtes; op 1280 px schakelen `.project-item` (3-koloms), `.life-grid` (2×2) en `.skill-fase-woord` (40 px) op het systeembreakpoint.

---

## 5. Toegankelijkheid (contrast & toetsenbord)

### Berekende WCAG 2.1-contrastwaarden

| Kleurcombinatie | Toepassing | Contrast | WCAG AA |
|---|---|---:|---|
| `#0a0a0a` op `#ffffff` | Primaire tekst (`--color-text-primary`), focus op `.knop` | **19,80 : 1** | AAA (≥ 7:1) |
| `#ffffff` op `#0a0a0a` | Footer-logo, `.knop:hover`, `.coming-soon-name` | **19,80 : 1** | AAA (≥ 7:1) |
| `rgba(255,255,255,0.7)` op `#0a0a0a` | Footer-links en copyright | **9,71 : 1** | AAA (≥ 7:1) |
| `#0a0a0a` op `#ff6b00` | Primaire knop `.knop` (`--color-text-on-accent`) | **6,93 : 1** | AA (≥ 4,5:1) |
| `#ff6b00` op `#0a0a0a` | Footer hover/focus, `.coming-soon-label` (D17) | **6,93 : 1** | AA (≥ 4,5:1) |
| `#666666` op `#ffffff` | Secundaire tekst (`--color-text-secondary`) | **5,74 : 1** | AA (≥ 4,5:1) |
| `#b84900` op `#ffffff` | Kleine accenttekst (D15), focus-outline op wit & hover `.knop-rand`/`.nav-back` (D19) | **5,26 : 1** | AA (≥ 4,5:1) & 1.4.11 (≥ 3:1) |
| `#ff6b00` op `#ffffff` | Grote merkkoppen (`.slogan`, `.woorden-wissel`, `.life-statement`, D2) | **2,86 : 1** | Onder 3:1 *(bewust behouden per D2 voor grote merkkoppen; niet voor kleine tekst)* |
| `#ffffff` op `#ff6b00` | Decoratieve badges `.ontwerp-kader b` / `.hero-positie` en `.pijl:hover` | **2,86 : 1** | Onder 4,5:1 *(bestaand gedrag; alleen kortstondig bij animatie/canvas-hover)* |

### Toetsenbordtest (Playwright `Tab`)
- **`index.html` (18 tab-stops):** 0 ontbrekende focus-indicatoren. Logo, nav-links, NL/EN/FR, `.knop-rand`, projectrijen en contactrijen tonen direct `2px solid #b84900` (`5,26 : 1`); primaire oranje `.knop` toont `2px solid #0a0a0a` (`19,80 : 1`).
- **`projecten.html` (16 tab-stops):** 0 ontbrekende focus-indicatoren. Alle 5 projectrijen en `.nav-back` tonen `#b84900`, footer-links tonen `2px solid #ff6b00` (`6,93 : 1`).
- **`project-next.html` (15 tab-stops):** alle eigen links, knoppen en afbeeldingslinks tonen een directe focus-ring. **Bevinding:** de ingebedde externe Figma-`<iframe>` vangt 8 opeenvolgende Tab-aanslagen intern op voordat de focus doorgaat naar `.case-next`. Met `.figma-kader:focus-within` krijgt het kader rond het prototype wel een duidelijke oranje-donkere focusrand (`#b84900`).

---

## 6. Wat niet is getest of afwijkt van het plan

Eerlijk overzicht van beperkingen en bewuste afwijkingen:
1. **Geen echte fysieke toestellen of andere browser-engines getest:** alles is gemeten in Chromium Headless Shell op macOS. Mobile Safari (iOS), Android Chrome, Firefox en echte touch-interactie zijn niet getest.
2. **Geen screenreaders getest:** geen handmatige test met VoiceOver of NVDA uitgevoerd (enkel DOM-structuur, contrast en visuele toetsenbord-Tab-navigatie).
3. **Figma-bestand:** *(gecorrigeerd in ronde 2)* in ronde 1 zijn de Figma-waarden via de Figma-MCP uitgelezen (alleen lezen, niets geschreven). In ronde 2 zijn de Figma-tekststijlen en tokens uit de opdracht van Hamza overgenomen; ze zijn in ronde 2 niet opnieuw door mij uit Figma gelezen. Overige beslissingen zijn met rust gelaten.
4. **Engels en Frans (i18n):** `scrollWidth > innerWidth` en navbar-hoogte/uitlijning zijn op `390 px` getest op alle 7 pagina's voor zowel `?lang=en` als `?lang=fr` (alle 14 combinaties `0 overflow`). Volledige pixel-diffs en screenshots voor EN/FR zijn niet gemaakt. Bovendien bevatten enkele nieuwere SEO-alinea's (zie `SEO-wijzigingen.md`) nog geen EN/FR-vertaling in `i18n.js`.
5. **Breedte `360 px` en `inapp.js`:** *(bijgewerkt in ronde 2)* na het verwijderen van `@media (max-width: 360px)` is `390 px` volledig gescreenshot en gemeten. In ronde 2 is `360 px` wél gemeten op overflow en navbar-hoogte (alle 7 pagina's, 0 overflow, navbar 65 px, index 70,2 px), maar niet gescreenshot. `inapp.js` (alleen actief in Instagram/Facebook/LinkedIn-webviews) is niet getest.
6. **Bewuste afwijkingen van de oorspronkelijke beslissingen:**
   - **D11:** `.slogan` en `.life-statement` staan op `1.05` (`--leading-display-md`) i.p.v. `0.95` om staartjes-botsing op `390 px` en `768 px` te vermijden.
   - **D12:** `.case-title` kreeg een extra tussenstap op `1280 px` (`176 → 104 px`, onder `768 px` `72 px`) om de sprong op `769–1100 px` te voorkomen.
   - **D13:** sectie-padding is verlaagd van `128 px` naar de hoogste token `96 px` (`--space-8`).
   - **D20:** `.case-columns` gebruikt `repeat(auto-fit, minmax(180px, 1fr))` zodat 769–1000 px niet horizontaal overloopt zonder extra breakpoint.
7. **Geen bezoekers- of gebruikerseffect gemeten:** dit rapport beschrijft uitsluitend ontwerp-, consistentie- en toegankelijkheidsmetingen in de code, geen effect op echte bezoekers of conversie.

---

## 7. Plekken die nog niet in het systeem passen (en waarom)

| Plek | Huidige waarde | Waarom niet in het systeem |
|---|---|---|
| ~~`body` lettertype (`--font-body`)~~ | ~~Systeemfont~~ | **Vervallen in ronde 2:** Inter 400/500/600 wordt geladen (`9fa8247`); `--font-body` is `"Inter", -apple-system, …` (systeemfont blijft als fallback). Gemeten: computed familie is Inter. |
| `.project-beeld-uitsnede.licht-en-liefde-beeld` | `background: #222b4c` | Enige overgebleven hex buiten `:root`: exacte achtergrondkleur van de Licht & Liefde-screenshot zodat `object-fit: contain` geen harde zwarte balken toont op `projecten.html`. |
| Transparante `rgba()`-waarden (11× in `style.css`) | `rgba(255,255,255,0.95)`, `0.7`, `0.35`, `rgba(255,107,0,0.08)`, `0.35`, `0.2`, `rgba(10,10,10,0.04)`, `rgba(0,0,0,0.1)` | Alpha-varianten voor backdrop-blur, hero-gloed/raster, footer-links op donker en Figma-rand; nog geen aparte alpha-tokens in het Figma-systeem. |
| Inline `style` op 2 Figma `<iframe>`'s (`project-next.html`, `project-licht-en-liefde.html`) | `border: 1px solid rgba(0, 0, 0, 0.1)` | Zit in de HTML-embedcode van Figma; HTML mocht niet worden aangepast. |
| `.hero::before` | `border-radius: 50%` | Decoratieve radiale achtergrondgloed (geen UI-component); zichtbare UI-componenten blijven 100% hoekig (`borderRadius: 0` in runtime). |
| `script.js` (canvas) & `inapp.js` (in-app banner) | `#ff6b00`, `#ffffff` in canvas; `#0a0a0a`, `#fff`, `#ff6b00`, `border-radius: 14px`/`999px` in `inapp.js` | JS bleef ongewijzigd volgens opdrachtregels. De kleuren in `script.js` zijn wel identiek aan de primitives. |
| `#hero`, `.projects-page`, `.case-hero` top-padding | `calc(var(--space-8) + 90px)` | `--nav-height` bestaat nu (94 px desktop, 65 px mobiel, gemeten) en stuurt de `min-height` van de navbar. Maar vervangen van de `90px` in deze paddings verschuift de inhoud +4 px op 1440 px en −25 px op 390 px (gemeten), dus de `90px` is een ontwerpwaarde en blijft. Zie "Beslissing nodig". |
| Optische glyph-spacing (`.logo-dot`, `.typ-cursor`, `.case-columns h3::before`) | `0.08em`, `0.04em`, `0.45em` | Moet proportioneel meeschalen met de lettergrootte. |
| *(Historische noot bij D12-commit `c41c9d0`)* | `0.65rem` (`.nav-back` op `<= 360px`), `0.75rem` & `0.95rem` (`.case-soon*`) | Stonden nog letterlijk op commit `c41c9d0`; inmiddels opgelost via `--text-label` (D13/D20) en verwijdering van het ongebruikte `.case-soon*` (D17). In het eindresultaat (`b6a3d3f`) staan **0** letterlijke `font-size`-waarden in `style.css`. |

---

## 8. Beste figuren en tabellen voor de paper

1. **Tabel: Voor/na-meting van het design system (`8c5494f` → `9de26f4` → `b6a3d3f`)** *(uit sectie 2)*  
   - *Voorstel bijschrift:* "Tabel X: Kwantitatieve vergelijking van de portfolio-code vóór (nulmeting `8c5494f`), tijdens (tussenstand `9de26f4`) en na (eindresultaat `b6a3d3f`) de implementatie van het design system. Het aantal unieke lettergroottes halveerde op desktop (20 naar 10) en het aantal unieke spacing-waarden daalde met 54% (28 naar 13), terwijl het aantal semantic token-verwijzingen steeg van 16 naar 504."
2. **Figuur: Visuele voor/na-vergelijking homepage 1440 px (`tussenstand/screenshots/index-1440.png` naast `na/screenshots/index-1440.png`)**  
   - *Voorstel bijschrift:* "Figuur X: De homepage op 1440 px vóór (links, `9de26f4`) en na (rechts, `b6a3d3f`) toepassing van D10 t/m D20. De visuele identiteit (hoekige vormentaal, kleurenpalet, structuur) bleef behouden terwijl koppen, bodytekst en witruimte op vaste tokens staan."
3. **Figuur: Bewuste iteratie bij D11 — close-up van `.life-statement` op 390 px (0,95 vs. 1,05)**  
   - *Voorstel bijschrift:* "Figuur X: Visuele regressiecontrole op 390 px bij beslissing D11. Regelhoogte 95% bracht staartjes van `p` en `g` tot op ~1 px van de volgende regel; op basis van de screenshotcontrole werd bijgesteld naar systeemtoken `--leading-display-md` (105%)."
4. **Figuur: D19 toetsenbordfocus in actie (`index` met zichtbare `:focus-visible`-ring op nav-link en primaire CTA)**  
   - *Voorstel bijschrift:* "Figuur X: Zichtbare toetsenbordfocus (`:focus-visible`) na D19 met uitsluitend bestaande systeemkleuren: `#b84900` op wit (contrast 5,26:1) voor links en `#0a0a0a` rond de primaire oranje knop (contrast 19,80:1)."
5. **Tabel: WCAG 2.1-contrastmatrix van het kleurensysteem** *(uit sectie 5)*  
   - *Voorstel bijschrift:* "Tabel X: Berekende WCAG 2.1-contrastverhoudingen van alle gebruikte tekst-, hover- en focuscombinaties in het geïmplementeerde design system."
6. **Tabel: Overzicht van alle typeschaal-aanpassingen > 1 px (D10 & D12)** *(uit sectie 3)*  
   - *Voorstel bijschrift:* "Tabel X: Gecontroleerde mapping van afwijkende `font-size`-waarden naar de 13 Figma-tekststijlen, inclusief de responsive tussenstap op 1280 px voor `.case-title`."

---

## 9. Overzicht van commits & vervolgstappen

### Lokale commits (nog niet gepusht)
- `7bb5b87` — `chore(design-system): meetscripts, nulmeting (8c5494f) en tussenstand (9de26f4)` *(al aanwezig)*
- `3087f2f` — `chore(design-system): voeg .vercelignore en BEGRIP.md toe, corrigeer D15-commentaar`
- `e6dbc15` — `refactor(css): D10 heading H3 naar Space Grotesk Bold 20 px en typografie-tokens in :root`
- `f7740f2` — `refactor(css): D11 regelhoogte 95% voor display-koppen (105% voor Display MD, .slogan en .life-statement)`
- `68ebc8b` — `refactor(css): D12 typeschaal deel 1, labels naar 12 px en tracking 12%`
- `9eaf9e2` — `refactor(css): D12 typeschaal deel 2, nav, knoppen, nummers en Body SM naar 14 px, logo naar 28 px`
- `818aeac` — `refactor(css): D12 typeschaal deel 3, bodytekst naar 16 px en 18 px met regelhoogte 160%`
- `c41c9d0` — `refactor(css): D12 typeschaal deel 4, display-koppen op vaste schaalstijlen`
- `3eeb579` — `refactor(css): D13 spacingschaal (4-96 px) en layout-tokens toepassen`
- `6fd6d5d` — `fix(css): D12 tussenstap op 1280 px voor .case-title (176 naar 104 px) tegen sprong op 769-1100 px`
- `d382f63` — `refactor(css): D17 ongebruikte kleuren en klassen verwijderd, legacy-aliassen omgezet naar semantic tokens`
- `09fdc9e` — `a11y(css): D19 zichtbare hover- en focus-visible-statussen met WCAG-contrast`
- `b6a3d3f` — `refactor(css): D20 breakpoints geharmoniseerd naar 1280, 768 en 480 px`
- *(laatste commit na dit rapport)* — `docs(design-system): voeg RAPPORT.md, eindmeting en overflow-check in meetscripts toe`

### Ronde 2 (lokaal, na `b167424`)
Zie sectie 10 voor de volledige lijst met commits per stap.

### Wat jij zelf nog moet doen
1. **Lokaal nakijken en pushen:** bekijk de commits (`git log --oneline -n 15`) en push handmatig naar `origin main` (`git push`) zodra je akkoord bent. Vercel publiceert dan de nieuwe `style.css` (en slaat `design-system-checks/` over dankzij `.vercelignore`).
2. **Controleren op je eigen telefoon:** open de live site na het pushen op je eigen smartphone (iOS Safari / Android Chrome) in NL, EN en FR, test de taalschakelaar, de hero-animatie en alle case-pagina's (inclusief *Habit Tracker* en *Licht & Liefde*).
3. **Screenshots een tweede plek / back-up geven:** de mappen `design-system-checks/*/screenshots/` en `design-system-checks/na/diff/` staan in `.gitignore` en zitten dus **niet** op GitHub. Kopieer ze naar een tweede opslagplek (bv. OneDrive, Google Drive of een USB-stick) zodat je de figuren voor je paper niet kwijtraakt.
4. **Worktree opruimen pas na inleveren:** laat `~/Downloads/portfolio-nulmeting` staan zolang je eventueel nog nulmeting-screenshots wilt herhalen.


---

## 10. Ronde 2: code en Figma gelijktrekken

**Methode.** Alle metingen met Playwright (Chromium Headless Shell 1217, `nl-BE`, instant scroll, analytics geblokkeerd, woordenwisselaar stil). Per stap is *elke* commit in een tijdelijke worktree (`~/Downloads/portfolio-r2-meting/<hash>`, poort 5601 en hoger) gemeten met `tools/elpos.js` (positie en grootte van alle zichtbare elementen, 390 / 768 / 1280 / 1440 px, 7 pagina's) en vergeleken met de vorige commit (`tools/elcmp.js`). Tabellen per stap: `design-system-checks/na-r2-stappen/*.md`. Overflow gemeten als `scrollWidth > innerWidth`. Lighthouse 12 (mobiel, standaard gesimuleerde throttling, 3 runs per pagina, mediaan) tegen een lokale `python3 -m http.server`, met de headless Chromium van Playwright. Zelfde methode voor, na Inter en na fase 2. Lighthouse op een lokale, ongecomprimeerde server is **niet** hetzelfde als PageSpeed Insights op Vercel: draai PageSpeed Insights zelf op de preview.

### 10.1 Fase 0: paritietsaudit (`370aba3`)
`PARITEIT.md` (tabel per tekststijl, gemeten op 1440 en 390 px). Daarna toegevoegd (zie onderaan `PARITEIT.md`): de onverklaarde tracking van "Denk het." (hieronder) en de stand na ronde 2 (`na-r2-fase2/PARITEIT-na.md`, gemeten op `f8b629a`; `bab592f` is daarna als laatste kleine fix toegevoegd).

### 10.2 Fase 1: Inter laden (`9fa8247`, `da3d825`)

| Meting (Lighthouse mobiel, mediaan van 3) | Vóór Inter | Na Inter | Eind fase 2 |
|---|---:|---:|---:|
| `index`: Performance | 97 | 97 | 97 |
| `index`: LCP / FCP | 2,28 s / 1,83 s | 2,28 s / 1,83 s | 2,34 s / 1,83 s |
| `index`: TBT / CLS | 54 ms / 0,0367 | 50 ms / 0,0390 | 46 ms / 0,0389 |
| `index`: fonts (verzoeken / KB) | 2 / 23,3 | 3 / 70,9 | 3 / 70,9 |
| `project-next`: Performance | 47 *(runs 56, 46, 47)* | 46 *(46, 46, 46)* | 47 *(47, 47, 47)* |
| `project-next`: LCP / FCP | 3,98 s / 1,57 s | 3,99 s / 1,83 s | 4,06 s / 1,56 s |
| `project-next`: TBT / CLS | 5361 ms / 0,0008 | 5575 ms / 0,0014 | 4933 ms / 0,0010 |

- **Stopcriterium niet gehaald:** performance daalde niet (>5 punten), LCP steeg niet >0,3 s (index 2,28 s vóór en na Inter, +0,00; `project-next` 3,98 → 3,99 s). *Correctie ronde 3:* aan het **eind van ronde 2** is de LCP van `index` 2,34 s (+0,06 s t.o.v. vóór Inter) en van `project-next` 4,06 s (+0,08 s). Dat blijft ver onder de 0,3 s-drempel, maar het is wel een meetbare stijging; of die door Inter of door ruis komt is niet te zeggen (3 runs, performance bleef 97). CLS steeg met 0,0023 (index) en 0,0006, dus ruim onder 0,01: **de fallback-`@font-face` met `size-adjust` (stap 1e) is niet nodig en niet gemaakt.**
- `project-next` heeft een lage score door de ingebedde Figma-iframe (TBT ≈ 5 s); die score schommelt (46 tot 56) en zegt weinig over Inter. De 3 runs ná Inter geven 46 / 46 / 46.
- Fontverzoeken in de Lighthouse-netwerklijst van `index`: 2 vóór, 3 na Inter. Gemeten **+47,6 KB** fontdata op `index` (23,3 → 70,9 KB). Het `project-next`-getal (520 KB) is niet uitgesplitst; de Figma-iframe kan daar ook fonts aan toevoegen.
- **Paginahoogtes veranderden** (Inter is breder, regels breken anders af): `index` 390 px 9110 → 9219 (+109), `project-next` 390 px 6172 → 6307 (+135), `index` 1440 px 6176 → 6201 (+25), `project-next` 1440 px 6073 → 6073 (0). Navbar-hoogte onveranderd (360/390/768/1280/1440 px). Overflow: 0 op 360, 390, 768, 1280 en 1440 px voor alle 7 pagina's.
- Gewichten (`da3d825`): 43 losse `font-weight`-getallen zijn tokens geworden (`--weight-regular/medium/semibold/bold`). Waarden zijn gelijk gebleven, de audit toonde al dat Nav 500, Button 600, Label 600 en Body 400 kloppen.

### 10.3 Fase 2: overige pariteit

| Stap | Commit | Wat | Gemeten effect (zie `na-r2-stappen/`) |
|---|---|---|---|
| Hero-tracking | `02ebaea` | "Denk het." (104 px / 40 px) had `-0,0092em` / `-0,024em` i.p.v. `-0,03em`. Oorzaak: `.slogan` (de h1) zette `letter-spacing: -0.03em`; kinderen erven die als vaste px (`-0,96 px`), niet als em. Fix: tracking op `.slogan-regel` (waar de grootte staat) | Na: `-0,030em` op 1440 en 390 px (audit). Hoogtes: 0 px verschil (`01-…md`). *Breedte van de regel is niet apart vergeleken.* |
| Display/MD mobiel | `4123e2f`, `bab592f` | 40 px op ≤768/≤480 px naar regelhoogte 1,05 (`.sectie-kop h1/h2/.about-titel`, `.project-titel`, `.skill-fase-woord`, `.life-statement`, `.slogan-regel`, `.case-media .coming-soon-name`); `.project-beeld .coming-soon-name` apart in `bab592f` | **Bedoeld** maar >2 px: `index` 390 px +59, 768 px +56; andere pagina's +4 tot +28 (+4 px per regel). Geen overflow. `bab592f`: 0 px |
| H3 mobiel | `59e24b9` | `.contact-value` en `.meer-projecten .project-titel` op ≤480 px: regelhoogte 1,2, tracking 0 | `index` 390 px +12, `projecten` +3. E-mailadres breekt af via bestaande `overflow-wrap: anywhere`; 0 overflow |
| `.life-item h3` | `3208ce4` | tracking `-0,02em` → 0 | 0 px |
| Logo | `971fa56` | `.logo` en `.footer-logo`: tracking `-0,035em` (`--tracking-logo`), regelhoogte 1 (`--leading-ui`); `.nav-container` kreeg `min-height` uit `--nav-height` | Navbar-hoogte onveranderd (94 / 65 px; `index` 105,4 / 70,2 px). `.footer-logo` −16,8 px (later gecompenseerd) |
| Logo mobiel | `d898bb9` | `--text-logo-compact` = 20 px voor het logo op ≤480 px | 0 px. **Bewuste afwijking van Figma (Logo 28 px)** |
| Label | `f874a59`, `6abbf0f` | 14 selectors met `--leading-ui`; NL/EN/FR-knoppen `text-transform: uppercase` (tekst staat al in hoofdletters) | −7,2 px per label; pagina's tot −122 px (`index` 390 px). Gecompenseerd, zie onder |
| Number | `9b6811e` | `.project-nummer`, `.case-chapter-num`, `.life-nummer` met regelhoogte 1 | −8,4 px per nummer; gecompenseerd |
| Nav link | `bbb860e` | `.nav-links a` met regelhoogte 1 | 0 px |
| Button | `1154e1f` | `.knop`, `.knop-rand`: `min-height: var(--size-control)` (52 px), `inline-flex`, regelhoogte 1; compacte mobiele nav-CTA ongewijzigd | Knop 56,4 → **52 px (−4,4 px per knop, bedoeld)**; pagina's −4 tot −13 px. Navbar `index` desktop 105,4 → 101 px |
| Compensatie | `ea10352`, `bca7b9d` | Padding uit de spacing-tokens: +4 px (`--space-1`) boven/onder labels en numbers, +8 px (`--space-2`) op footer-logo en `.status-label`; **daarnaast twee samengestelde waarden buiten de schaal: 12 px (`.project-nummer`, `.case-chapter-num`, `.coming-soon-label`: `calc(space-2 + space-1)`; `.tijdlijn-wanneer` krijgt 8 + 4 px en ligt wel op de schaal) en 20 px (`.sectie-kop-boven`: `calc(space-3 + space-1)`)** *(correctie ronde 3: eerder stond hier alleen 4 en 8 px)* | Zie totaal hieronder |
| `--radius-none` | `b9f8583` | Gebruik verzonnen? Nee: token blijft, commentaar toegevoegd | Geen gebruiksplek; `0` is de standaard. De enige `border-radius` in de CSS is `50%` op de decoratieve `.hero::before`-gloed |
| `--nav-height` voor `90px` | `e30acfa`, `f8b629a` | Test: vaste `90px` in 3 paddings vervangen door `--nav-height` | **Mislukt**: +4 px op 1440 px, −25 px op 390 px. Teruggedraaid |

**Totaal fase 2 t.o.v. de stand vóór regelhoogte 1** (`3208ce4`, na Inter, na Display/MD- en H3-mobiel): alle 28 combinaties binnen **−8 tot +7 px** paginahoogte, 0 overflow (`na-r2-stappen/99-totaal-…md`). Daarin zit −4,4 px per knop (bedoeld) en +4 px per Display/MD-regel (bedoeld).

| Paginahoogte | Na Inter (`ea19897`) | Eind (`bab592f`) |
|---|---:|---:|
| `index` 390 px | 9219 | 9289 |
| `project-next` 390 px | 6307 | 6303 |
| `index` 1440 px | 6201 | 6197 |
| `project-next` 1440 px | 6073 | 6071 |
| Pagina's met overflow (alle 7 × 5 breedtes, 360/390/768/1280/1440) | 0 | 0 |

**Wat NIET gelukt is zoals gevraagd:**
- Tijdens fase 2 gebruikte ik `git revert` + `--amend` verkeerd: commit `e30acfa` heet "Revert…" maar bevat nog de `--nav-height`-vervanging; `f8b629a` draait die echt terug (de hash `33ca024` in dat bericht bestaat niet meer; bedoeld is `e30acfa`). Ik heb geen geschiedenis herschreven.
- De compensatie levert 2 spacing-waarden op die niet op de schaal liggen (12 px, 20 px).

### 10.4 Beslissing nodig (niet door mij beslist)

1. **Stijl ontbreekt in Figma:** `figcaption` (12 px / 400 / 0,04em), de maten-labels `<b>` op `index` (12 px / 600 / regelhoogte 1,4, niet hoofdletters) en `li` op gewicht 500 (Body/LG 18 px is 400). Ongewijzigd gelaten.
2. **`<strong>` in lopende tekst:** 11 plaatsen op 6 pagina's, gewicht 600 (Body kent in Figma geen vette variant; `fase0/strong.json`).
3. **Display/MD op 28 px:** `.case-chapter h2`, `.sectie-kop .about-titel`, `.life-statement` (≤480 px) hebben 28 px met regelhoogte 1,05 en tracking −0,03em. Dat is geen Logo (1,0 / −0,035em) en er is geen Figma-stijl op 28 px voor koppen.
4. **`.life-statement` 72 px op regelhoogte 1,05** (Figma 0,95): D11-afwijking uit ronde 1 (staartjes); ongewijzigd.
5. **`span.project-nummer`:** 12 px op Space Grotesk 500 (Label is Inter 600) en 20 px op 500 in "Meer projecten" (H3 is 700). Geen Figma-stijl.
6. **Compacte CTA in mobiele navbar** (`.nav-actions .knop` ≤480 px): 12 px, geen hoofdletters, regelhoogte 1,6, geen 52 px. Alles forceren zou de navbar 5 px lager maken en de knop onbedoeld groter (52 px) maken.
7. **`--nav-height` voor de `90px`-paddings:** meting toont +4 px (1440) en −25 px (390). Ontwerpkeuze of aanpassen?
8. **Spacing buiten de schaal:** 12 px en 20 px door de compensatie. Alternatief op de schaal: 8 of 16 px, maar dan verschuiven nummers en sectiekoppen ca. 4 px.
9. **Index-navbar op desktop** is 4,4 px lager (105,4 → 101 px) doordat de knop nu 52 px is.
10. **Inter laden:** kost **+47,6 KB fonts** op `index` (23,3 → 70,9 KB), **CLS +0,0023** (0,0367 → 0,0390) en aan het eind van ronde 2 **LCP +0,06 s** (2,28 → 2,34 s); de Lighthouse-score bleef 97 *(correctie ronde 3: eerder stond hier "geen meetbaar effect", dat was te stellig)*. Geen overschrijding van de gestelde drempels.
11. **Figma-iframe op `project-next` en `project-licht-en-liefde`** vangt 8 Tab-aanslagen: niet oplosbaar zonder HTML-wijziging. Alleen gedocumenteerd.
12. **Contrast grote oranje tekst op wit (`#ff6b00` op `#ffffff` = 2,86 : 1, D2):** bewuste keuze, niets gewijzigd. Grote tekst heeft 3 : 1 nodig, dus deze combinaties zitten eronder:

| Selector | Grootte | Contrast |
|---|---|---:|
| `.slogan-regel[data-stage="design"] .regel-tekst` ("Ontwerp het.") | 104 / 72 / 40 px | 2,86 : 1 |
| `.woorden-wissel` | 72 / 40 / 28 px | 2,86 : 1 |
| `.life-statement span` | 72 / 28 px | 2,86 : 1 |
| `.project-item:hover .project-titel` | 72 / 40 px | 2,86 : 1 |
| `.skill-fase:hover .skill-fase-woord` | 72 / 40 px | 2,86 : 1 |
| `.contact-row:hover .contact-value` | 40 / 28 / 20 px | 2,86 : 1 |
| `.life-item:hover .life-nummer` | **14 px (klein, geen grote tekst)** | 2,86 : 1 |
| `.hero-rol-plus` (decoratief "+", `aria-hidden`) | 12 px | 2,86 : 1 |

*Opmerking:* de grootte-kolom komt uit de CSS (grootte per breakpoint), het contrast uit berekening (`#ff6b00` op `#ffffff`); niet opnieuw per element met de browser gemeten. De laatste twee rijen zijn kleine tekst en vallen buiten de "grote tekst"-uitzondering.

### 10.5 Nog bestaande afwijkingen van Figma
Mobiel logo 20 px (bewust), de punten 1 t/m 8 hierboven, en in `na-r2-fase2/PARITEIT-na.md`: Label 4 combinaties met verschil, Logo 2 (`h2` en `p.life-statement` op 28 px), Display/LG 1, Display/MD 1, H3 1, Body/LG 1.

### 10.6 Niet gemeten
Echte toestellen, Safari, Firefox, screenreaders, PageSpeed Insights op Vercel, EN/FR-schermen na ronde 2 (alleen NL gemeten), `inapp.js`, hover-/focusstanden na ronde 2, Lighthouse op andere pagina's dan `index` en `project-next`, en de breedte van tekstregels (alleen hoogte en positie vergeleken). *In ronde 3 is hiervan alsnog gemeten: WebKit (de engine van Safari), EN/FR, hover en focus, regellengte; zie sectie 11. Nog steeds niet gemeten: Firefox, echte toestellen, screenreaders, PageSpeed Insights, `inapp.js`.*


---

## 11. Ronde 3: wat in ronde 2 "niet gemeten" of "open" was

### 11.1 Omgeving en methode
- **Browsers:** Chromium Headless Shell **161.0.8219.4** en WebKit **27.2** (Playwright 1.66.1). **Firefox is niet gemeten:** de Playwright-Firefox 162.0.1 start in deze omgeving niet (`Could not find profile folder`, ook met een eigen profielmap en zonder sandbox).
- **Let op, Chromium-versie:** bij het installeren van WebKit en Firefox ruimde Playwright de oude Chromium (1217) op; ik gebruik nu 161. Controle: de NL-paginahoogtes van 35 pagina/breedte-combinaties zijn **identiek** aan de eerdere meting (`na-r2-fase2/check.json`, maximaal 0 px verschil), dus de reeks blijft vergelijkbaar.
- **Talen:** `?lang=en` en `?lang=fr` (zoals `i18n.js` het doet); gecontroleerd dat `html[lang]` klopt en dat de knoptekst vertaald is (`Let's talk`, `Parlons-en`).
- **Foutbron in mijn eigen meting (gecorrigeerd):** in de eerste EN/FR-runs draaiden vier metingen tegelijk op één simpele server. Daardoor kwam er één keer een pagina zonder stylesheet (EN, 360 px) en één keer een niet-vertaalde pagina (FR, 390 px) in de data. Die cellen zijn verwijderd en opnieuw gemeten; `tekstpassing.js` controleert nu of CSS, Inter en taal geladen zijn en herlaadt anders (1 herlaadactie nodig in EN en 1 in FR, daarna correct). `chromium-en/fr.json` (360 px `index` en `projecten`) zijn vervangen door de herhaalde meting. Twee metingen (`lines.js` en `hoverkind.js`) hadden bovendien een eigen fout (spaties uit de HTML meegeteld, resp. een `evaluate` met twee argumenten die stil alles oversloeg); beide zijn gecorrigeerd en opnieuw gedraaid.
- Scripts: `tools/r3.js`, `tekstpassing.js`, `interactie.js`, `hoverkind.js`, `lines.js`, `reduced.js`. Data: `na-r3-stappen/fase1/`, `na-r3-stappen/fase2/`.

### 11.2 Resultaten (fase 1, gemeten op `f6b4bf2`, dus vóór de fixes van ronde 3)

**EN, FR en browsers: overflow en paginahoogte** (7 pagina's × 360/390/768/1280/1440 px = 35 combinaties per rij)

| Browser / taal | Overflow (`scrollWidth > innerWidth`) | Hoogte t.o.v. Chromium-NL |
|---|---:|---|
| Chromium NL | 0 / 35 | — |
| Chromium EN | 0 / 35 | 0,96 – 1,00 × |
| Chromium FR | 0 / 35 | 0,97 – 1,02 × |
| WebKit NL | 0 / 35 | verschil > 4 px bij 2 combinaties (zie onder) |
| WebKit EN | 0 / 35 | 0,96 – 1,00 × |
| WebKit FR | 0 / 35 | 0,97 – 1,02 × |

- Een aantal EN/FR-pagina's heeft dezelfde hoogte als NL (o.a. `project-habit-tracker`, `project-sitr`). Dat past bij het eerder genoemde punt dat enkele SEO-alinea's nog geen EN/FR-vertaling hebben; niet apart onderzocht.

**Tekst, knoppen en navbar** (Chromium NL/EN/FR en WebKit FR; `tekstpassing.js`)
- **Tekst breder dan het eigen vak:** alleen `a.logo` ("Hamza"), en dat is het bewust uitstekende selectiekader (decoratief). Geen enkele andere tekst loopt uit zijn vak.
- **Overlap tussen navbar-elementen** (logo, taalknoppen, CTA, terug-link, nav-links): 0 in alle vier.
- **Knoppen en terug-link:** altijd 1 tekstregel, in alle talen en op alle breedtes (0 uitzonderingen). Kleinste marge tussen navbar-inhoud en rechterrand: **16 px** (op 360 en 390 px).
- Franse CTA's: `Parlons-en` (97,9 px) is smaller dan NL `Laten we praten` (126,9 px). De terug-link is in FR breder (79,3 px op `projecten`, 156,1 px op case-pagina's) maar past (marge 16 px).
- *Beperking:* mijn eerste, grovere test (bounding-box-overlap op alle tekst) gaf 35 "overlap"-meldingen. Die bleken uitsluitend de hero-slogan (regelhoogte 1,05 is kleiner dan het lettervak, de tekst zelf overlapt niet) en de bewust gestapelde woordenwisselaar. Dat is aan de hand van de elementlijst beoordeeld, niet met glyph-per-glyph-controle; twee schermafbeeldingen (`index` 390 px en `projecten` 1440 px) heb ik bekeken.

**Verschil WebKit en Chromium groter dan 4 px (paginahoogte)**
| Combinatie | Verschil | Oorzaak |
|---|---:|---|
| 360 px `index` (NL / EN / FR) | +42 px (NL, EN en FR gelijk) | `h3.project-titel` "Habit Tracker" (40 px) breekt in WebKit over 2 regels (84 px) in een vak van 240 px, in Chromium 1 regel (42 px) |
| 360 px `projecten` (NL / EN / FR) | +12 tot +13 px | zelfde soort afbreking |
Alle andere 33 combinaties per taal: verschil ≤ 4 px. Geen overflow in WebKit. (De oorzaak is met `elpos.js` op elementniveau vastgesteld.)

**Hover en focus-visible** (Chromium, alle 7 pagina's; focus op 1440 en 390 px via Tab, hover op 1440 px; `interactie.js`, `hoverkind.js`)
- **115 interactieve elementen op 1440 px en 111 op 390 px:** alle worden met Tab bereikt, alle tonen `:focus-visible`, alle hebben een `2px solid` focusring. 0 zonder zichtbare indicator.
- **Contrast van de ring** (tegen de dichtstbijzijnde effen achtergrond van de ouder): `#b84900` op wit 5,26 : 1 (60 elementen op 1440 px), `#0a0a0a` op wit 19,80 : 1 (7), `#ff6b00` op `#0a0a0a` 6,93 : 1 (42), `#b84900` op `#0a0a0a` **3,76 : 1** (6, de kleinste). Alle ≥ 3 : 1. *Beperking:* waar een element op een afbeelding of verloop staat, is niet tegen de afbeelding gemeten; de navbar (wit 95%) is als wit gerekend.
- **Hover:** 7 logo's schalen (transform, geen lay-out), 65 links wisselen kleur, 7 knoppen wisselen achtergrond en kleur; bij 36 elementen verandert het element zelf niets (de taalknop NL die al actief is, en kaarten/rijen waar de hover op de kinderen werkt). Op 36 kaarten/rijen/nav-links/footer-links (`hoverkind.js`, eerste 3 per type) is bij hover **0** lay-outverschuiving gemeten (offsetgeometrie van het element en alle kinderen, buren en documenthoogte). *Beperking:* alleen de eerste 3 per type; Safari tabt standaard niet naar links (browserinstelling), dat is niet gemeten.

**Regellengte** (tekens per volle regel van lopende tekst, norm 45–80; `lines.js`, na correctie van de telling)
- **390 px:** alle alineatypes zitten tussen 6 en 44 tekens per volle regel (vak 260 – 326 px). Dat is onder 45, wat bij zo'n smal scherm normaal is; niets aangepast.
- **768 en 1440 px:** het merendeel van de tekst ligt binnen 45–80 (`hero-uitleg` 61–67, `.sectie-kop p` 47–57, `.about-body p` 73–81). Daarbuiten: **onder 45** bij `.project-uitleg` (37–54), `.skill-fase-uitleg` (35–39), `.life-item p` (28–38), `.tijdlijn li` (21–35) en `.case-changes li` (9–95, tabelrijen); **boven 80** bij `.case-lead p` (67–83), `.case-chapter-body p` (61–86), `.about-body p` (tot 81) en een 14 px-`p` op 768 px (90–96). Geen wijziging: de afwijkingen zijn klein of horen bij kolombreedtes/tabelrijen, en je vroeg niets te wijzigen zonder noodzaak.

**Reduced motion** (`reduced.js`, na 6,5 s en direct na hover)
- Vóór de fix liepen onder `prefers-reduced-motion: reduce` nog door: `pulse` (logo-punt, alle 7 pagina's) en `float` (hero-gloed), `scroll-behavior` bleef `smooth`, en 79 van 79 gemeten hover-transities liepen. Alleen `statusPulse` en 2 transities waren afgedekt (2 `reduce`-regels in `style.css`).

### 11.3 Hersteld (fase 2)
| Commit | Wat | Voor → na |
|---|---|---|
| `09d52cf` | Reduced motion: `html { scroll-behavior: auto }` en alle `animation-` en `transition-duration` naar 0,01 ms met 1 iteratie en zonder vertraging | Lopende oneindige animaties 2 → **0**; `scroll-behavior` `smooth` → `auto`; hover-transities lopend 79/79 → **0/79**. Zonder reduce **ongewijzigd** (`pulse` 14 combinaties, hover 79/79; `na-r3-stappen/fase2/reduced-na.json`). Alle keyframes eindigen op de rustwaarde; schermafbeelding `index` 1440 px in reduce-modus bekeken (hero, logo-kader, knoppen normaal) |
| `248321b` | `body { font-weight: var(--weight-regular) }` (was impliciet 400) | Histogram van `font-weight`, `font-size`, `line-height` en `font-family` op 7 pagina's × 1440/390 px: **0 verschillen** (`gewichten-voor/na.json`) |

- **Niet gedaan, met reden:** geen overflow, afgekapte tekst of onzichtbare focusring gevonden, dus daar valt niets te herstellen. `--radius-none` blijft staan zoals gedocumenteerd: er bestaat geen radius om op `0` te zetten (de enige `border-radius` is `50%` op de decoratieve hero-gloed).

### 11.4 Wat niet gelukt is
- Firefox start niet (zie 11.1).
- Mijn eerste EN/FR-metingen waren deels onbetrouwbaar door parallelle belasting; hersteld door opnieuw meten, maar het toont dat de metingen gevoelig zijn voor belasting.
- `figcaption` en andere stijlen zonder Figma-equivalent zijn niet getoetst op iets anders dan afmetingen.

### 11.5 Nog niet gemeten
Firefox, echte toestellen (iOS Safari, Android Chrome, touch), screenreaders (VoiceOver, NVDA), PageSpeed Insights op Vercel, `inapp.js`, hover op alle kaarten (alleen eerste 3 per type), Tab-volgorde in Safari, focus tegen afbeeldingsachtergronden, EN/FR-schermafbeeldingen (alleen maten en overflow), prestaties in EN/FR.

### 11.6 Keuzetabel: de 12 punten uit 10.4 (niet door mij beslist)
Effecten zijn gemeten of, waar aangegeven, direct uit de gemeten waarden berekend; "niet gemeten" betekent dat ik het effect niet heb gemeten.

| # | Punt | Laten zoals het is | Aanpassen (effect) |
|---|---|---|---|
| 1 | `figcaption`, maten-labels `<b>`, `li` op 500 hebben geen Figma-stijl | Ongewijzigd | Naar Label/Body: Label heeft regelhoogte 1 (−7,2 px per 12 px-regel; maten-label 1,4 → 1: −4,8 px, berekend) en bij `figcaption` hoofdletters en tracking 0,04 → 0,12em (breedte niet gemeten); `li` 500 → 400 (breedte niet gemeten) |
| 2 | `<strong>` op 600 in lopende tekst (11 plaatsen) | Ongewijzigd | Naar 500 of 400: geen lay-outhoogte-effect verwacht, regeleinden kunnen verschuiven (niet gemeten) |
| 3 | Koppen op 28 px (Display-regelhoogte 1,05, tracking −0,03em) | Ongewijzigd | Naar Logo (1,0 / −0,035em): −1,4 px per regel (berekend); of een nieuwe 28 px-stijl in Figma |
| 4 | `.life-statement` 72 px op 1,05 (Figma 0,95) | Ongewijzigd | Naar 0,95: −7,2 px per regel (berekend); risico op botsende staartjes (ronde 1) |
| 5 | `span.project-nummer` 12 px op 500 en 20 px op 500 | Ongewijzigd | Naar Inter 600 (Label) en Space Grotesk 700 (H3): alleen gewicht; breedte niet gemeten |
| 6 | Mobiele nav-CTA: 12 px, geen hoofdletters, 37,2 px hoog | Ongewijzigd | Naar Button/52 px: +14,8 px hoog; navbar op `index` ≤ 480 px van 70,2 → ca. 85 px (berekend) |
| 7 | `90px` in hero/projecten/case-padding | Ongewijzigd | Naar `--nav-height`: **gemeten** +4 px op 1440 px, −25 px op 390 px |
| 8 | Spacing 12 px en 20 px (compensatie) | Ongewijzigd | Naar 8 en 16 px (op de schaal): ca. −4 px per element (berekend), tekst staat dan ca. 4 px hoger |
| 9 | Navbar `index` desktop 101 px (was 105,4 px) | Ongewijzigd | `min-height` op de navbar-actie terug naar 105,4 px: +4,4 px (gemeten 105,4 → 101) |
| 10 | Inter laden (+47,6 KB, CLS +0,0023, LCP +0,06 s) | Ongewijzigd | Terug naar systeemfont: Figma-Body (Inter) niet meer gehaald; paginahoogtes veranderen (de Inter-wissel gaf in ronde 2 +0 tot +154 px per pagina, het meest op `projecten` bij 360 px) |
| 11 | Figma-iframe vangt 8 Tab-aanslagen (`project-next`, `project-licht-en-liefde`) | Ongewijzigd | HTML aanpassen (niet binnen de regels van ronde 2 en 3): gemeten 8 aanslagen minder |
| 12 | Grote oranje tekst `#ff6b00` op wit, 2,86 : 1 (D2) | Ongewijzigd | Naar `#b84900` (5,26 : 1): contrast +2,4, maar de merkkleur van de koppen verandert. Twee kleine teksten (`.life-nummer` hover 14 px, "+" in de hero) vallen onder 3 : 1 en zijn geen grote tekst |

### 11.7 Samenvatting in gewone taal (voor Hamza)
**Wat goed is.** In Chromium en WebKit (Safari-engine), in NL, EN en FR, op 360, 390, 768, 1280 en 1440 px is er nergens horizontale overflow. Knoppen en navigatie passen overal op één regel en overlappen niet, ook niet met de lange Franse teksten. Elk klikbaar element heeft een duidelijke focusring van minstens 3 : 1 contrast (kleinste 3,76 : 1) en hover verschuift niets. De Chromium-wissel veranderde je meetreeks niet (0 px verschil).

**Wat fout was en hersteld is.** Voor mensen die "minder beweging" aan hebben staan, bleven de pulserende logo-punt en de zwevende gloed nonstop bewegen, de pagina scrolde vloeiend en alle hover-effecten liepen. Dat is nu uit (commit `09d52cf`); voor andere bezoekers is niets veranderd. Daarnaast gebruikt `body` nu het gewichtstoken (`248321b`); dat is zonder zichtbaar verschil gemeten.

**Wat ik niet kon of kan zeggen.** Firefox start niet in mijn testomgeving. WebKit toont op 360 px de kop "Habit Tracker" over twee regels (index +42 px); dat is geen fout maar wel een verschil. Echte telefoons, screenreaders en PageSpeed Insights op Vercel zijn niet gemeten.

**Wat jij moet beslissen.** De 12 punten in 11.6, elk met "laten" of "aanpassen" en het effect in px. Ik heb er geen enkele zelf beslist.

**Eerlijk over mezelf.** Mijn eerste EN/FR-metingen waren deels onbetrouwbaar (pagina zonder stijl, niet-vertaalde pagina) doordat ik te veel tegelijk draaide; die zijn herhaald. De conclusies hierboven rusten op de herhaalde metingen.

**Bewijs:** `design-system-checks/na-r3-stappen/fase1/` (ruwe metingen), `.../fase2/` (na-metingen), `design-system-checks/tools/` (scripts), `RAPPORT.md` sectie 10 en 11. Niets is gepusht; de screenshotmappen zitten niet in git.
