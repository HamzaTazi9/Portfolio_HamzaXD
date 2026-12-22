# Begrip van de codebase (Fase 0)

Volledige analyse op basis van alle 7 HTML-pagina's, `style.css` (2425 regels), `script.js`, `i18n.js`, `inapp.js`, `README.md`, `SEO-wijzigingen.md`, `design-system-checks/README.md`, de scripts in `design-system-checks/tools/` en de git-historie (`8c5494f` t/m `7bb5b87`).

---

## 1. Opbouw van `style.css`

`style.css` is één gedeeld stylesheet voor alle 7 pagina's, opgebouwd uit deze blokken:

| Regels | Onderdeel | Beschrijving |
|---|---|---|
| 1–5 | Reset | `* { margin: 0; padding: 0; box-sizing: border-box; }` |
| 7–68 | `:root` tokens & aliassen | Primitives (6 kleuren), semantic tokens (kleuren, spacing 4–96 px, vorm/layout, `--font-display`) + 11 legacy-variabelen (`--primary` t/m `--ink-light`). |
| 70–82 | Basis (`body`, `html`) | Systeemfont (`-apple-system, ...`), `line-height: 1.6`, `overflow-x: hidden`, `scroll-behavior: smooth`. |
| 84–95 | `.progress-bar` | Vaste voortgangsbalk bovenaan (3 px hoog, gradient met `--accent` en `--accent-light`). |
| 97–375 | Navigatie (`#navbar`, `.logo`, `.logo-kader`, `.nav-links`) | Fixed nav, Figma-selectiekader rond het logo met 4 hoekpunten en 4 animerende hulplijnen, desktop-navigatielinks. |
| 377–394, 785–801 | Knoppen (`.knop`, `.knop-rand`) | Primaire oranje CTA-knop en secundaire randknop. |
| 396–783 | Hero (`.hero`, `#hero`, `.slogan`, `.ontwerp-kader`, `.hero-buttons`) | Achtergrondglow (`::before`), muis-spotlight (`.hero-licht`), 64 px raster (`.hero-raster`), canvas (`.hero-tekenvlak`), coördinatenlabel (`.hero-positie`), rol, slogan met 3-stappen intro-animatie, uitleg, knoppen, statusindicator. |
| 803–807 | Generieke `section` | `padding: 8rem 2rem; max-width: 1400px; margin: 0 auto;` |
| 809–892 | Skills (`.skill-fases`) | 3-koloms grid (`Denk.` / `Ontwerp.` / `Bouw.`), labels, display-woord, uitleg, lijst met oranje vierkantje. |
| 894–1003 | Over mij (`.about-titel`, `.woorden-wissel`, `.about-grid`, `.tijdlijn`) | Roterende titel, 2-koloms bio + opleidingstijdlijn. |
| 1005–1100 | Contact (`.contact-list`, `.contact-row`) | Grote linkrijen met label, waarde en draaiende `.pijl`. |
| 1102–1192 | Footer (`footer`, `.footer-content`) | Donkere balk (`--dark`) met logo, footer-nav, copyright en terug-naar-boven-link. |
| 1194–1202 | Scroll reveal (`.reveal`, `.reveal.active`) | Fade-in + translateY bij scrollen. |
| 1203–1216 | Mobile override (768 px) | Verbergt `.nav-links` (dubbel met 1000 px onderaan) en schaalt `.slogan-regel`. |
| 1218–1261 | Coming soon placeholder (`.coming-soon-visual`) | Donkere placeholderkaart met radiale oranje gloed voor SITR. |
| 1263–1642 | Sectiekoppen & projectlijst (`.sectie-kop`, `.project-lijst`, `.project-item`) | Redactionele sectiekop met lijn, genummerde projectrijen (nummer, tekst, status + tags, 4:3 beeld met `.selectie-kader`, `.pijl`). |
| 1644–2153 | Case-study-pagina's (`.nav-back`, `.case-hero`, `.case-intro`, `.case-meta`, `.case-media`, `.figma-kader`, `.case-chapters`, `.case-columns`, `.case-changes`, `.case-soon`, `.case-next`, `.meer-projecten`) | Hero met grote titel, intro + definitielijst, screenshots/Figma-embed, genummerde hoofdstukken, 3-koloms subblokken, voor/na-tabel, volgend project. Bevat ongebruikte klassen `.figma-sectie`, `.iphone-kader` en `.case-soon*`. |
| 2155–2276 | Taalschakelaar & responsive nav (`.nav-actions`, `.lang-switch`) | NL/EN/FR-knoppen met actieve oranje onderstreping, compacte nav op `<= 480px` en `<= 360px`, verbergen `.nav-links` onder `1000px`. |
| 2278–2334 | Sectielijn-animatie (`.sectie-kop-boven.nog-tekenen`, `.getekend`, `.lijn-hoekje`) | Smart-guide lijn met hoekpunten bij in beeld scrollen. |
| 2336–2425 | Buiten het scherm (`.life-grid`, `.life-item`, `.life-statement`) | 4-koloms interessekaarten met selectiekader en groot discipline-statement. |

---

## 2. UI-onderdelen en bijbehorende klassen

- **Navigatie:** `#navbar`, `.nav-container`, `.logo`, `.logo-dot`, `.logo-kader` (+ `i`, `.hulplijn*`), `.nav-links`, `.nav-actions`, `.lang-switch`, `.nav-back`, `.progress-bar`.
- **Knoppen:** `.knop` (primair oranje, zwart tekst, hover naar zwart met wit tekst), `.knop-rand` (transparant met zwarte rand, hover oranje rand & tekst), `.pijl` (48×48 px icoonknop in `.project-item` en `.contact-row`), `.lang-switch button`.
- **Labels & badges:** `.hero-rol`, `.sectie-kop-boven` / `.sectie-label`, `.project-teller`, `.skill-fase-label`, `.tijdlijn-wanneer`, `.contact-label`, `.status-label` / `.status-label.is-live`, `.coming-soon-label`, `.case-meta dt`, `.case-changes-head span`, `.nav-back`, `.hero-positie`, `.ontwerp-kader b`.
- **Kaarten & grids:** `.skill-fases` / `.skill-fase` / `.skill-lijst`, `.life-grid` / `.life-item` (met `.selectie-kader`), `.case-columns`, `.case-media-grid` / `.case-media-phones`.
- **Projectlijst:** `.project-lijst`, `.project-item` (ook `.is-coming-soon`, `.habit-tracker-item`, `.meer-projecten`), `.project-nummer`, `.project-tekst`, `.project-titel`, `.project-uitleg`, `.project-info`, `.project-tags`, `.project-beeld`, `.project-beeld-uitsnede` (met `.licht-en-liefde-beeld` en `.habit-tracker-media`), `.selectie-kader`, `.pijl`, `.alle-projecten`.
- **Case-pagina's:** `.case-hero`, `.case-title`, `.case-intro`, `.case-lead`, `.case-meta`, `.case-media` (`figcaption`), `.figma-kader` / `.case-prototype`, `.case-chapters` / `.case-chapter` / `.case-chapter-num` / `.case-chapter-body`, `.case-columns`, `.case-changes`, `.case-next`.
- **Footer:** `footer`, `.footer-content`, `.footer-logo`, `.footer-nav`, `.footer-copyright`, `.footer-top`.
- **Ongebruikte CSS-klassen (0 matches in alle 7 HTML- en 3 JS-bestanden):**
  - `.figma-sectie`
  - `.figma-kader.iphone-kader` (en `::before`, `iframe`) — bevat `#111820`, `border-radius` en `box-shadow`
  - `.case-soon`, `.case-soon-head`, `.case-soon-note`, `.case-soon-list`
  - (Ter info: `.habit-tracker-item`, `.habit-tracker-media` en `.habit-tracker-preview` staan wel in HTML maar hebben geen CSS-regels.)

---

## 3. JavaScript-invloed op stijl en layout

### `script.js`
1. **Scroll progress bar:** zet inline `progressBar.style.width = "${scrolled}%"`.
2. **Navbar scroll-state:** toggelt `.scrolled` op `#navbar` bij `window.scrollY > 100` (verandert `border-bottom-color`).
3. **Hero spotlight:** zet CSS-variabelen `--spot-x` en `--spot-y` inline op `#hero` bij `pointermove`.
4. **Logo-kader:** voegt `.is-animating` (eerste bezoek/refresh) of `.is-static` (interne navigatie / `prefers-reduced-motion`) toe aan `#navbar .logo-kader`.
5. **Sectielijnen:** voegt `.nog-tekenen` en twee `<i class="lijn-hoekje">` toe aan elke `.sectie-kop-boven`; via `IntersectionObserver` komt `.getekend` erbij.
6. **Hero intro-animatie:** voegt `.is-animating` en achtereenvolgens `.role-in`, `.think-sketch`, `.think-fill`, `.design-select`, `.design-fill`, `.design-done`, `.intro-in`, `.build-done` toe aan `#hero`. Injecteert `<span class="typ-cursor">` en vult `.ontwerp-kader b` met de gemeten px-afmetingen van "Ontwerp het.". Bij `languagechange` springt de animatie meteen naar het einde.
7. **Hero canvas (`#heroTekenvlak` + `#heroPositie`):** tekent op desktop (`hover: hover`) een 64×64 px rastercel met hardcoded canvas-kleuren `#ff6b00`, `#ffffff` en `rgba(255, 107, 0, ...)`, en verplaatst `#heroPositie` via inline `style.transform` + `.is-visible`.
8. **Woordenwisselaar (`#woordenWissel`):** schakelt elke 2400 ms `.is-active` en `.is-leaving` op `.woord` (in meetscripts stilgezet door `setInterval` met 2400 ms te onderscheppen).
9. **Scroll reveal:** voegt `.active` toe aan `.reveal`-secties zodra ze in de viewport komen.

### `inapp.js`
- Alleen actief in in-app webviews (Facebook, Instagram, LinkedIn, TikTok, Snapchat, Messenger, Line). Injecteert een vaste balk met inline CSS (`#0a0a0a`, `#fff`, `#ff6b00`, `border-radius: 14px` / `999px`, `box-shadow`). Komt op gewone browsers en in de metingen niet in de DOM.

### `i18n.js`
- Nederlands is de brontekst in de HTML. Elementen met `data-i18n` (vervangt `innerHTML`) en `data-i18n-attr` (vervangt `alt`, `content`, `aria-label`) worden vertaald naar `en` of `fr`.
- Taalselectie via `?lang=`, `localStorage("portfolio-lang")`, of `navigator.language`. Zet `document.documentElement.lang` en `aria-pressed` op `.lang-switch button`.
- **Let op (ook vermeld in `SEO-wijzigingen.md`):** enkele recent toegevoegde SEO-teksten hebben geen `data-i18n` of hebben in EN/FR nog oudere/kortere vertalingen (o.a. de nieuwe alinea's op `project-habit-tracker.html`, het nieuwe overzicht onderaan `projecten.html`, de Habit Tracker-kaart op `index.html`/`projecten.html`, en de footer op `project-habit-tracker.html`).

---

## 4. Breakpoints in `style.css` (huidig)

| Breakpoint | Aantal blokken | Regels | Componenten |
|---|---:|---|---|
| `max-width: 1100px` | 2 | 1571, 2139 | `.project-item`, `.meer-projecten` |
| `max-width: 1000px` | 4 | 887, 2056, 2272, 2407 | `.skill-fases`, `.case-intro`/`.case-chapter`, `.nav-links`, `.life-grid` |
| `max-width: 900px` | 1 | 1170 | `.footer-content` |
| `max-width: 768px` | 7 | 1075, 1203, 1600, 1950, 2023, 2071, 2148 | `.contact-row`, `.nav-links`/`.slogan`, `.about-grid`/`.sectie-kop`/`.project-item`, `.case-media-grid`/`.case-changes`, `.case-soon-list`, `.case-title`/`.case-chapter`/`.case-columns`/`.case-next`, `.meer-projecten` |
| `max-width: 600px` | 1 | 2413 | `.life-grid`, `.life-nummer`, `.life-statement` |
| `max-width: 480px` | 1 | 2209 | `.nav-container`, `.logo`, `.nav-actions`, `.lang-switch`, `.nav-actions .knop` |
| `max-width: 360px` | 1 | 2232 | `.logo`, `.nav-actions`, `.lang-switch`, `.nav-back`, `.nav-actions .knop` |
| `prefers-reduced-motion: reduce` | 2 | 567, 1634 | `.hero-status-dot`, `.project-item` transities |

Doel voor **D20**: terugbrengen naar de 3 systeembreakpoints **1280px, 768px, 480px** (met behoud van `prefers-reduced-motion`), waarbij we per verplaatsing controleren op layoutbreuk en overflow bij 1440, 1280, 768 en 390 px.

---

## 5. Waarden buiten het design system

### A. Kleuren en variabelen
- **Commentaar fout:** regel 25 zegt `--color-text-accent: var(--color-orange-700); /* D15, nog niet toegepast */`, terwijl commit `9de26f4` dit al op 4 plekken toepaste.
- **Legacy-aliassen nog in gebruik (157 verwijzingen):** `--accent` (50×), `--text` (42×), `--text-muted` (29×), `--border` (28×), `--dark` (5×), `--primary` (3×). Allemaal om te zetten naar de semantic tokens (`--color-*`) alvorens de aliassen te verwijderen.
- **D17 ongebruikte niet-systeemvariabelen (0× gebruikt):** `--secondary` (`#f5f5f5`), `--dark-secondary` (`#1a1a1a`), `--ink` (`#1a1a2e`), `--ink-light` (`#33334d`).
- **D17 nog gebruikte niet-systeemvariabele:** `--accent-light` (`#ff8533`) — 2× gebruikt (`.progress-bar` gradient op regel 90 en `.coming-soon-label` tekstkleur op regel 1259).
- **Hardcoded kleur-literals buiten `:root`:**
  - `#111820` (3×, regels 1779/1781/1794) + `rgba(17, 24, 32, 0.22)` (regel 1782) in het ongebruikte `.iphone-kader`.
  - `#222b4c` (regel 1520) in `.project-beeld-uitsnede.licht-en-liefde-beeld` — **wel in gebruik** op `projecten.html` als exacte achtergrondkleur achter de Licht & Liefde-screenshot (`object-fit: contain`).
  - Transparante/decoratieve `rgba(...)`-waarden:
    - `rgba(255, 255, 255, 0.95)` (`#navbar` achtergrond met backdrop-blur)
    - `rgba(255, 255, 255, 0.7)` (footer-links & copyright op donker)
    - `rgba(255, 255, 255, 0.35)` (`.coming-soon-label` rand)
    - `rgba(255, 107, 0, 0.08)` (`.hero::before` en `.hero-licht`), `rgba(255, 107, 0, 0.35)` en `rgba(255, 133, 51, 0.2)` (`.coming-soon-visual`)
    - `rgba(10, 10, 10, 0.04)` (`.hero-raster`)
    - `rgba(0, 0, 0, 0.1)` (`.figma-kader` rand, plus inline op de 2 Figma `<iframe>`'s in `project-next.html` en `project-licht-en-liefde.html`)
    - `black` in `mask-image` op `.hero-raster` (regel 456, geen zichtbare kleur maar alfamasker).
  - Buiten CSS: `#ff6b00` en `#ffffff` in `script.js` (canvas) en inline styles in `inapp.js`.

### B. Typografie (`font-size`, `line-height`, `font-family`)
- **Gemeten in tussenstand (`meting.json`):** 20 unieke `font-size`-waarden op 1440 px, 22 op 768 px en 19 op 390 px; 27 unieke `line-height`-waarden op 1440 px.
- **Geen enkele `font-size` of `line-height` gebruikt momenteel een CSS-token.**
- **Body-lettertype:** Figma specificeert Inter voor Body/Nav/Button/Label; de live code laadt alleen `Space Grotesk` uit Google Fonts en gebruikt systeemfont (`-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif`) op `body`. We voegen een `--font-body`-token toe met de huidige systeemstack (geen HTML-wijziging en geen ongewenste tekstverschuiving) en documenteren dit verschil in `RAPPORT.md`.
- **Belangrijkste afwijkingen t.o.v. de 13 Figma-tekststijlen:**
  - **D10 (H3):** `.case-columns h3` is nu `1rem` (16 px) in systeemfont (600) i.p.v. Space Grotesk Bold 20 px (`1.25rem`), regelhoogte 120%; `.life-item h3` is `1.5rem` (24 px) in Space Grotesk Bold (zonder expliciete `line-height: 1.2`).
  - **D11 (Display regelhoogte 95%):** `.slogan` heeft `1.1`, `.case-title` heeft `0.9`, `.project-titel` en `.skill-fase-woord` en `.coming-soon-name` hebben `1`, `.sectie-kop .about-titel` heeft `1.05`, `.life-statement` en `.case-chapter h2` hebben `1.1`. Alleen `.sectie-kop h1/h2` heeft al `0.95`. (Voor Display MD 40 px is het systeem 105%, voor LG/XL/2XL 95%.)
  - **D12 (Typeschaal naar 13 stijlen):**
    - Labels: mix van `0.65rem` (10,4 px), `0.75rem` (12 px) en `0.8rem` (12,8 px) → systeem: **Label 12 px** (`0.75rem`).
    - Buttons / Nav / Numbers / Body SM: mix van `0.8rem` (12,8 px), `0.9rem` (14,4 px) en `0.95rem` (15,2 px) → systeem: **Button / Nav link / Number / Body SM = 14 px** (`0.875rem`).
    - Body MD / LG: mix van `1rem` (16 px), `1.05rem` (16,8 px), `1.1rem` (17,6 px), `1.15rem` (18,4 px), `1.25rem` (20 px), `1.3rem` (20,8 px) → systeem: **Body MD 16 px** (`1rem`), **Body LG 18 px** (`1.125rem`).
    - Logo: `1.8rem` (28,8 px), mobiel `1.5rem`/`1.3rem`, footer `1.5rem` (24 px) → systeem: **Logo 28 px** (`1.75rem`).
    - Display: `clamp(...)`-waarden met uiteenlopende min/max (`2.25rem`, `2.5rem`, `3.5rem`, `3.75rem`, `4rem`, `4.5rem`, `6.5rem`, `9rem`, `11rem`) → mappen op **Display MD 40 px** (`2.5rem`), **LG 72 px** (`4.5rem`), **XL 104 px** (`6.5rem`), **2XL 176 px** (`11rem`).

### C. Spacing & layout (D13)
- **Geen enkele `margin`, `padding`, `gap`, `max-width` of knoppenmaat gebruikt momenteel de tokens `--space-1` t/m `--space-8`, `--layout-container-max`, `--size-icon-button`, enz.**
- **Veel off-scale waarden (niet in 4/8/16/24/32/48/64/96 px):**
  - `0.2rem` (3,2 px), `0.35rem` (5,6 px), `0.4rem` (6,4 px), `0.45rem` (7,2 px), `0.6rem` (9,6 px), `0.75rem` (12 px), `0.8rem` (12,8 px), `0.85rem` (13,6 px), `0.9rem` (14,4 px), `1.1rem` (17,6 px), `1.25rem` (20 px), `1.75rem` (28 px), `2.5rem` (40 px), `5rem` (80 px), `8rem` (128 px).
  - Merk op: `section` heeft nu `padding: 8rem 2rem` (128 px boven/onder) en `#hero`/`.projects-page`/`.case-hero` hebben `calc(8rem + 90px)`. De hoogste spacing-token is `--space-8: 96px` (`6rem`). Bij D13 moeten we bewust beoordelen hoe sectie-padding (`128px` vs `96px`) en kleine padding (`12px` vs `8px`/`16px`) worden behandeld zodat de visuele balans en hoogtes beheerst blijven.

### D. Vorm, schaduwen en interactie (D1, D19)
- **Border-radius & schaduwen:** in de live DOM zijn er al 0 zichtbare `border-radius`- en `box-shadow`-waarden (`meting.json`: `borderRadius: 0`). In `style.css` staan alleen nog `border-radius: 50%` op de decoratieve `.hero::before` glow en `border-radius` + `box-shadow` op het ongebruikte `.iphone-kader`.
- **Focus-statussen (D19):** momenteel hebben alleen `.contact-row`, `.project-item` en `.lang-switch button` een expliciete `:focus-visible`-regel. Ontbrekend op: `.logo`, `.nav-links a`, `.nav-back`, `.knop`, `.knop-rand`, `.footer-logo`, `.footer-nav a`, `.footer-top`, en links rond afbeeldingen (`.case-media a`).
