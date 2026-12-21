# Rapport: Design System in Portfolio-code (D10 t/m D20)

**Project:** Portfolio Hamza Tazi (`https://portfolio-hamza-xd.vercel.app/`)  
**Opleiding / Vak:** Digital Experience Design (Thomas More) — Eindopdracht *Data-driven Design*  
**Datum metingen:** 2026-12-21  
**Reikwijdte:** Toepassing van het Figma design system (*Reverse engineer portfolio — Atomic Design (iteratie 1)*, beslissingen D10 t/m D20) in de live statische CSS-code (`style.css`), zonder wijziging van inhoud of HTML-structuur en zonder JS-wijzigingen.

---

## 1. Overzicht van meetpunten

| Meetpunt | Map | Commit | Datum | Doel |
|---|---|---|---|---|
| *(Context)* Start | — | `b3d88b0` | 2025-09-24 | Eerste commit van de repo; uitsluitend context, niet in de voor/na-tabel. |
| **Nulmeting** | `nulmeting/` | `8c5494f` | 2026-12-02 | Referentie **vóór** het design system (vóór tokenlaag en D15). Gemeten via aparte worktree (`~/Downloads/portfolio-nulmeting`). |
| **Tussenstand** | `tussenstand/` | `9de26f4` | 2026-12-21 | Na tokenlaag (`683b474`) en D15 kleine oranje tekst `#B84900` (`9de26f4`). Controlepunt tegen onbedoelde verschuivingen. |
| Tussenstap D10+D11 | `na-d10-d11/` | `f7740f2` | 2026-12-21 | Na Heading H3 (D10) en display-regelhoogte (D11 incl. bijstelling `.slogan`/`.life-statement`). |
| Tussenstap D12 | `na-d12/` | `c41c9d0` | 2026-12-21 | Na volledige typeschaal D12 (4 deelcommits), vóór D13. |
| Tussenstap D13 | `na-d13/` | `3eeb579` | 2026-12-21 | Na spacingschaal 4–96 px en layout-tokens (D13). |
| Tussenstap D17 | `na-d17/` | `d382f63` | 2026-12-21 | Na tussenstap `.case-title` (`6fd6d5d`) en kleuropschoning/tokenmigratie (D17). |
| **Eindresultaat** | `na/` | `b6a3d3f` | 2026-12-21 | Eindstand van de CSS na D10, D11, D12, D13, D17, D19 en D20. |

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
| **Unieke `letter-spacing` (runtime 1440 / 768 / 390 px)** | 18 / 16 / 18 | 18 / 16 / 18 | **10 / 9 / 9** *(1280: 9)* | −44% / −44% / −50% |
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

*Toelichting bij de 13 resterende computed `spacing`-waarden op 1440 px:* 8 ervan zijn de exacte systeemtokens (`4, 8, 16, 24, 32, 48, 64, 96 px`). De overige 5 komen niet uit off-scale tokens maar uit berekende marges/uitlijning: `20 px` en `258 px` (`margin: 0 auto` centrering op 1440 px), `186 px` (`calc(var(--space-8) + 90px)` ruimte onder de vaste navbar), en `2,2 px` / `4,2 px` (`0.08em` / `0.04em` optische afstand van `.logo-dot` en `.typ-cursor`).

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

Alle 28 screenshots zijn vergeleken tussen `tussenstand/screenshots/` en `na/screenshots/` (diff-afbeeldingen lokaal opgeslagen in `design-system-checks/na/diff/`). Omdat de totale paginahoogte overal afnam (vooral door D13 sectie-padding `128 → 96 px` en D11/D12), geeft het overlap-percentage het aandeel verschoven/gewijzigde pixels binnen de gedeelde hoogte weer.

| Pagina | 1440 px (hoogte & overlap-diff) | 1280 px (hoogte & overlap-diff) | 768 px (hoogte & overlap-diff) | 390 px (hoogte & overlap-diff) | Bedoeld? |
|---|---|---|---|---|---|
| `index` | 6797 → 6176 (−621 px, 9,21%) | 6858 → 6228 (−630 px, 9,73%) | 9655 → 8835 (−820 px, 12,03%) | 10166 → 9110 (−1056 px, 13,16%) | **Ja** (D10–D13, D20) |
| `projecten` | 4154 → 3782 (−372 px, 12,51%) | 4192 → 3691 (−501 px, 15,30%) | 6579 → 6097 (−482 px, 20,58%) | 6809 → 6069 (−740 px, 19,43%) | **Ja** (D11–D13, D17, D20) |
| `project-next` | 6462 → 6073 (−389 px, 17,54%) | 6279 → 5768 (−511 px, 19,99%) | 7396 → 6764 (−632 px, 30,64%) | 7060 → 6172 (−888 px, 23,82%) | **Ja** (D10–D13, D20) |
| `project-habit-tracker` | 3685 → 3363 (−322 px, 10,89%) | 3685 → 3295 (−390 px, 12,70%) | 5955 → 5482 (−473 px, 16,34%) | 5828 → 5223 (−605 px, 13,49%) | **Ja** (D11–D13, D20) |
| `project-s4y` | 4775 → 4324 (−451 px, 12,31%) | 4767 → 4229 (−538 px, 16,65%) | 4945 → 4341 (−604 px, 17,48%) | 6021 → 5190 (−831 px, 15,78%) | **Ja** (D10–D13, D20) |
| `project-licht-en-liefde` | 5501 → 5093 (−408 px, 12,51%) | 5341 → 4902 (−439 px, 16,07%) | 5643 → 5087 (−556 px, 18,63%) | 5992 → 5272 (−720 px, 16,53%) | **Ja** (D10–D13, D20) |
| `project-sitr` | 2146 → 2002 (−144 px, 13,07%) | 2112 → 1895 (−217 px, 21,02%) | 1941 → 1725 (−216 px, 29,93%) | 1880 → 1681 (−199 px, 26,01%) | **Ja** (D11–D13, D17, D20) |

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
3. **Figma-bestand niet rechtstreeks uitgelezen:** geen Figma MCP-toegang beschikbaar; gewerkt op basis van de meegegeven specificatie (D10 t/m D20). Overige beslissingen zijn met rust gelaten.
4. **Engels en Frans (i18n):** `scrollWidth > innerWidth` en navbar-hoogte/uitlijning zijn op `390 px` getest op alle 7 pagina's voor zowel `?lang=en` als `?lang=fr` (alle 14 combinaties `0 overflow`). Volledige pixel-diffs en screenshots voor EN/FR zijn niet gemaakt. Bovendien bevatten enkele nieuwere SEO-alinea's (zie `SEO-wijzigingen.md`) nog geen EN/FR-vertaling in `i18n.js`.
5. **Breedte `360 px` en `inapp.js`:** na het verwijderen van `@media (max-width: 360px)` is `390 px` volledig gescreenshot en gemeten (met 31+ px marge in de navbar), maar `360 px` is niet apart gescreenshot. `inapp.js` (alleen actief in Instagram/Facebook/LinkedIn-webviews) is niet getest.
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
| `body` lettertype (`--font-body`) | Systeemfont (`-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif`) | Figma gebruikt **Inter**, maar Google Fonts laadt in de 7 HTML-bestanden alleen *Space Grotesk*. HTML-structuur mocht niet wijzigen en overschakelen op Inter zou elke alinea doen verschuiven. |
| `.project-beeld-uitsnede.licht-en-liefde-beeld` | `background: #222b4c` | Enige overgebleven hex buiten `:root`: exacte achtergrondkleur van de Licht & Liefde-screenshot zodat `object-fit: contain` geen harde zwarte balken toont op `projecten.html`. |
| Transparante `rgba()`-waarden (11× in `style.css`) | `rgba(255,255,255,0.95)`, `0.7`, `0.35`, `rgba(255,107,0,0.08)`, `0.35`, `0.2`, `rgba(10,10,10,0.04)`, `rgba(0,0,0,0.1)` | Alpha-varianten voor backdrop-blur, hero-gloed/raster, footer-links op donker en Figma-rand; nog geen aparte alpha-tokens in het Figma-systeem. |
| Inline `style` op 2 Figma `<iframe>`'s (`project-next.html`, `project-licht-en-liefde.html`) | `border: 1px solid rgba(0, 0, 0, 0.1)` | Zit in de HTML-embedcode van Figma; HTML mocht niet worden aangepast. |
| `.hero::before` | `border-radius: 50%` | Decoratieve radiale achtergrondgloed (geen UI-component); zichtbare UI-componenten blijven 100% hoekig (`borderRadius: 0` in runtime). |
| `script.js` (canvas) & `inapp.js` (in-app banner) | `#ff6b00`, `#ffffff` in canvas; `#0a0a0a`, `#fff`, `#ff6b00`, `border-radius: 14px`/`999px` in `inapp.js` | JS bleef ongewijzigd volgens opdrachtregels. De kleuren in `script.js` zijn wel identiek aan de primitives. |
| `#hero`, `.projects-page`, `.case-hero` top-padding | `calc(var(--space-8) + 90px)` | `90px` compenseert de vaste `#navbar`-hoogte; heeft nog geen apart `--nav-height`-token. |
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

### Wat jij zelf nog moet doen
1. **Lokaal nakijken en pushen:** bekijk de commits (`git log --oneline -n 15`) en push handmatig naar `origin main` (`git push`) zodra je akkoord bent. Vercel publiceert dan de nieuwe `style.css` (en slaat `design-system-checks/` over dankzij `.vercelignore`).
2. **Controleren op je eigen telefoon:** open de live site na het pushen op je eigen smartphone (iOS Safari / Android Chrome) in NL, EN en FR, test de taalschakelaar, de hero-animatie en alle case-pagina's (inclusief *Habit Tracker* en *Licht & Liefde*).
3. **Screenshots een tweede plek / back-up geven:** de mappen `design-system-checks/*/screenshots/` en `design-system-checks/na/diff/` staan in `.gitignore` en zitten dus **niet** op GitHub. Kopieer ze naar een tweede opslagplek (bv. OneDrive, Google Drive of een USB-stick) zodat je de figuren voor je paper niet kwijtraakt.
4. **Worktree opruimen pas na inleveren:** laat `~/Downloads/portfolio-nulmeting` staan zolang je eventueel nog nulmeting-screenshots wilt herhalen.
