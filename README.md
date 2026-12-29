# Awadh Hospital Pharmacy — Public Record (Warm Editorial)

A complete, static, client-demo-ready public-record website for a fictional hospital pharmacy in Gomti Nagar, Lucknow, built against the **UP Pharmacy Public Record** requirements (UP FDA order dated 01 October 2026, requirements spec v1.1.0) using only the **Warm Editorial** design system.

- **Live site:** <https://subham460.github.io/design3/pharmacy/> · **Hindi:** <https://subham460.github.io/design3/hi/pharmacy/>
- **Repository:** <https://github.com/Subham460/design3>
- **Canonical record URL (QR target and single source of truth):** `https://subham460.github.io/design3/pharmacy/`
  (stored as `site.canonicalRecordUrl` in `assets/js/data.js`)
- **Served from:** `gh-pages` branch (repo root, `.nojekyll`), a mirror of `main`. No build step, server runtime or GitHub Actions are needed to view or deploy the site.
- **Design system reference:** [`DESIGN.md`](DESIGN.md) (Warm Editorial tokens, type scale, component recipes and rules).

> **Demonstration record — fictional data.** "Awadh Hospital Pharmacy", its licence holder, licence numbers, pharmacists, registration numbers, stock, prices, phone number and email are fictional sample data. The site is **not affiliated with the Government of Uttar Pradesh** and is not an official government publication. Every page, the poster and the poster PDF say so.

---

## 1. Page map

| URL | File | `lang` | What it is |
|-----|------|--------|------------|
| `/design3/` | `index.html` | — | Tiny redirect page to `/design3/pharmacy/` (meta refresh + JS + visible link) so the root URL is shareable. |
| `/design3/pharmacy/` | `pharmacy/index.html` | `en-IN` | **Public record (English).** All P0 content on one page: licence identity card, pharmacists, weekly stock, hospital price list, poster/QR, corrections, order link. |
| `/design3/hi/pharmacy/` | `hi/pharmacy/index.html` | `hi` | **Public record (Hindi, Devanagari).** Complete translation of every P0 block; official names, numbers, brands and prices stay as printed. |
| `/design3/order/` | `order/index.html` | `en-IN` | Reference transcript of the UP FDA order (paragraph 25 + Directions 1–4), with a mapping table back to the record sections. |
| `/design3/hi/order/` | `hi/order/index.html` | `hi` | Hindi page chrome, notes and labels; the order wording itself stays verbatim in English inside a `lang="en"` block. |
| `/design3/poster/` | `poster/index.html` | `en-IN` | Printable **bilingual** A4 counter poster, with a print button and direct links to the PDF and QR files. |
| `/design3/hi/poster/` | `hi/poster/index.html` | `hi` | The same bilingual poster with Hindi page chrome. |
| `/design3/404.html` | `404.html` | `en-IN` | Self-contained not-found page (inline Warm Editorial styles, no shared assets — it can be served at any URL depth) with links to the English and Hindi records. |

Record page sections (stable anchors, used by the language switcher, the order mapping table and the navigation):

`#licence` · `#pharmacists` · `#stock` · `#prices` · `#poster` · `#corrections` · order link block

Language equivalents: English `/pharmacy/#prices` ↔ Hindi `/hi/pharmacy/#prices` (the switcher keeps the current hash on every page).

### Assets

| Path | What it is |
|------|------------|
| `assets/css/tokens.css` | Warm Editorial tokens (colours, type, spacing, radii, shadows, motion) + three layout helpers. Nothing else. |
| `assets/css/components.css` | Warm Editorial component recipes (buttons, inputs, cards, badges, nav, table, callout, link…), copied from `DESIGN.md` §7. |
| `assets/css/site.css`, `site-pages.css` | Page layout/composition and page-specific styles (record, order, poster, print rules). |
| `assets/css/fonts.css` | `@font-face` declarations for the self-hosted WOFF2 files. |
| `assets/fonts/*.woff2`, `assets/fonts/licenses/` | Self-hosted fonts + their SIL OFL licence texts. |
| `assets/js/data.js` | **Single data source**: licence, pharmacists, 28 stock items, 20 price rows, dates, contacts, canonical URLs. |
| `assets/js/site.js` | Progressive enhancement only: mobile menu, reveal animation, stock/price search + filter + empty state + reset, print buttons, language-link hash preservation. |
| `assets/img/qr-pharmacy.svg` / `.png` | QR code for the canonical record URL (SVG 480 px, PNG 1024 px). |
| `assets/img/poster-preview.webp` | 794 × 1123 preview of the poster (A4 at 96 dpi). |
| `assets/downloads/awadh-counter-poster-a4.pdf` | Prebuilt one-page A4 poster PDF. |
| `assets/img/pharmacist-ananya.webp`, `pharmacist-rohan.webp` | Illustrative stock portraits (see [Demo data, placeholders and disclosures](#5-demo-data-placeholders-and-disclosures)). |
| `assets/img/favicon.svg` | Favicon. |
| `tools/` | Build and verification scripts (not needed to serve the site). |
| `pharmacy/`, `hi/`, `order/`, `poster/`, `index.html`, `404.html` | **Generated static HTML, committed.** Do not edit by hand; edit `tools/build.mjs` / `tools/i18n.mjs` / `assets/js/data.js` and rebuild. |

---

## 2. Requirements → where they are satisfied

Every P0 requirement (R1–R10) from `requirements/core-requirements.md` has an owner section on the site, in both languages.

| ID | Requirement | Where it lives | How it is met |
|----|-------------|----------------|---------------|
| **R1** | Public, login-free website | Whole site | Plain static files on GitHub Pages. No login, OTP, paywall, app, cookie wall or permission prompt. No forms, no patient data, no storage. All required content is in the initial HTML — nothing behind tabs, accordions or modals — and stays readable with JavaScript disabled. |
| **R2** | Licence details in the first viewport | `#licence` (hero identity card) | Pharmacy name as on the licence (`Awadh Hospital Pharmacy`), licence holder (`Smt. Meera Srivastava`), **all three** licence numbers with their forms (Form 20 `LKO/20/2026/01847`, Form 21 `LKO/21/2026/01848`, Form 20F `LKO/20F/2026/01849`) and the full premises address including shop, building, sector, city, state and PIN. Measured bottom of the identity card: EN 819 px / HI 833 px at 390 × 844; EN 728 px / HI 737 px at 1440 × 900. |
| **R3** | All pharmacists, with photo and registration number | `#pharmacists` | Two individual cards: Dr. Ananya Tripathi (Pharmacist-in-charge, `UP/SPC/2014/04821`, consent recorded 14 August 2026) and Rohan Srivastava (Hospital Pharmacist, `UP/SPC/2018/11276`, consent recorded 2 September 2026). Each has a non-distorted photo (`720 × 900`, `object-fit` contained), alt text with name and role, and a visible consent date. |
| **R4** | Weekly stock details | `#stock` | 28 items (20 In stock, 6 Low stock, 2 Out of stock). Each row shows item name with strength/form/pack, category and a text status badge (success / warning / destructive tones — never colour alone). Visible **last updated** (Monday, 28 December 2026) and **next refresh** (Monday, 4 January 2027). Search + In/Low/Out/All filters, live result count (`role="status"`), clear empty state, Reset button that appears only when a filter/search is active. The notice **"indicative — please call to confirm"** with a tappable phone link sits above the list. |
| **R5** | Regular updates and dated information | `#stock`, `#prices`, footer | Stock carries last-updated + next-refresh; the price list carries its effective date and a last-reviewed date in the footer; all dates come from `assets/js/data.js` (`meta.lastReviewed`, `stock.lastUpdated`, `stock.nextRefresh`, `prices.effectiveDate`) and are rendered by one date formatter (English and Hindi month names). Dates are never computed from the visitor's clock. |
| **R6** | Hospital price list in the prescribed format | `#prices` | 20 fictional rows with exactly these visible column labels: `Manufacturer name`, `Brand name`, `Generic drug name`, `PTR: Price to Retail (Hospital)`, `PTC: Price to Consumer` (Hindi page translates the labels but keeps the `PTR:` / `PTC:` codes). Both definitions from the order are reproduced. Effective date shown above the table. Prices per pack in INR with two decimals and Indian digit grouping (the list includes `₹1,24,800.00` / `₹1,48,500.00` to demonstrate grouping). `<caption>`, `<th scope="col">`, a labelled focusable scroll region (`role="region"`, `tabindex="0"`, `aria-label`) with a visible scroll hint at middle widths. On screens ≤ 760 px the table restacks into cards and every value carries its column label **in the DOM** (`.cell-label` spans, not CSS `::before`). Search by manufacturer / brand / generic, live count, empty state, Reset. No horizontal scrolling at 1440 px. |
| **R7** | Counter URL + QR access | `#poster`, `/poster/`, `/hi/poster/` | Bilingual A4 poster (794 × 1123 CSS px, `@page A4`), large URL printed on two lines with a full `aria-label`, QR code, pharmacy name, all licence numbers, address, phone and hours. Prebuilt one-page PDF at `assets/downloads/awadh-counter-poster-a4.pdf`, preview WebP, QR SVG + PNG. The QR encodes `https://subham460.github.io/design3/pharmacy/` and is decoded and verified in the QR PNG, the rendered poster page (preview WebP) and the rendered PDF by `tools/verify_assets.py` using a real decoder (zxing-cpp). Print button on the poster page prints only the poster (toolbar and site chrome hidden). |
| **R8** | Corrections and accuracy contact | `#corrections` (plus poster, footer, order page footer) | Tappable `tel:` link (`+91 90000 00000` → `tel:+919000000000`), email link, opening hours (Monday–Saturday · 9:00 am – 6:00 pm; Hindi: सोमवार–शनिवार · सुबह 9:00 – शाम 6:00), what to report (wrong licence number, pharmacist detail, stock status or price) and a reminder to confirm stock before travelling. The phone is marked as a **demo placeholder** right next to it. |
| **R9** | Demo integrity, privacy and disclosure | Hero badge, footer, poster stamp, corrections note, order page | "Demonstration record · sample data" badge in the hero, "Fictional pharmacy and fictional data. Not affiliated with the Government of Uttar Pradesh; not an official publication." in the footer (both languages), a bilingual "Demonstration record / sample data" stamp on the poster, "Demo placeholder" labels on the contact details, "Sample data" in the price-list header. No government emblem or logo anywhere. The order page is labelled a convenience transcript, not a facsimile, and says the signed original prevails. |
| **R10** | Hindi (Devanagari) as well as English | `/hi/pharmacy/`, `/hi/order/`, `/hi/poster/` | Complete Hindi versions built from the same data source and the `hi` dictionary in `tools/i18n.mjs` — not a summary or stub. `lang="hi"` on Hindi pages (`lang="en-IN"` on English pages), localized `<title>` and meta description, translated dates (Hindi weekday and month names; digits stay Latin for consistency with prices and official numbers), localized status words, column labels, definitions, headings, notices and disclaimers. Official identifiers stay as printed on the record (pharmacy name, licence holder, address, pharmacists' names, licence and registration numbers, manufacturer/brand/generic names, URL, phone) in both languages. Visible language switcher in the header of every page (and on the poster pages), showing the active language and linking to the equivalent page with the same hash. Self-hosted Noto Serif / Sans Devanagari fallbacks (no tofu, no CDN). The counter poster is bilingual (English + Hindi) so one printed asset serves both; the Hindi poster page has Hindi chrome. The order wording stays verbatim in English inside a `lang="en"` block on the Hindi order page, with Hindi navigation, notes and mapping table around it. |

Additional engineering rules from the requirements repo that are covered: static-first and viewable without a build; no third-party runtime requests (fonts, scripts, images all local); one `<h1>` per page; landmarks `header`/`nav`/`main`/`footer`; skip link as the first focusable element; mobile menu closes on `Escape` (returning focus to the toggle) and on link click; reduced-motion support; no horizontal overflow at any width from 320 px to 1440 px; `@media screen` used for every mobile-only restack so print is never affected; no cookies, storage, analytics, trackers or permissions; no GitHub Actions.

---

## 3. Design system — Warm Editorial only

- **Tokens:** all colours, radii, shadows, durations and font stacks come from `assets/css/tokens.css` (generated from `DESIGN.md`). The QA suite checks that no stylesheet introduces a hex colour outside the Warm Editorial palette and that there are no remote `url()`/`@import` rules.
- **Typography:** Fraunces (display), Source Serif 4 (body), DM Mono (labels, numbers, dates), with Noto Serif Devanagari and Noto Sans Devanagari as Devanagari fallbacks in the stacks. All are self-hosted WOFF2 (SIL OFL; licence texts in `assets/fonts/licenses/`), with `font-display: swap` and `unicode-range` subsets.
- **Light theme by default.** There is no dark-mode toggle; the design is the warm paper light palette.
- **Motion:** gentle reveal-on-scroll (IntersectionObserver + a safety timeout); under `prefers-reduced-motion: reduce` all motion is removed and every `.reveal` element is immediately visible. Without JavaScript nothing is hidden (the `js` class is only added by an inline script; `.reveal` is visible unless `html.js` is present).
- **Components:** buttons, inputs, cards, badges, callouts, nav, tabs and table recipes are the Warm Editorial recipes from `DESIGN.md` §7; page CSS only composes them.

---

## 4. Rebuilding and regenerating assets

The committed HTML/CSS/JS/assets are what get served. The tooling only needs to be run when content changes or the URL changes.

### Prerequisites

- Node.js 20+ and npm
- `npm install` (installs build/QA devDependencies: `playwright`, `qrcode`, `sharp`, `jsqr`, `pngjs`, `@axe-core/playwright`)
- `npx playwright install chromium` (and `npx playwright install-deps chromium` on a fresh Linux box) for the poster PDF and the QA suite
- Python 3.10+ with `pymupdf`, `zxing-cpp` and `pillow` for `tools/verify_assets.py`:
  `python3 -m pip install pymupdf zxing-cpp pillow`

### Commands

| Command | What it does |
|---------|--------------|
| `npm run build` | Regenerates all eight HTML pages from `assets/js/data.js` + `tools/i18n.mjs` + `tools/build.mjs`. |
| `npm run assets:qr` | Regenerates `assets/img/qr-pharmacy.svg` (480 px) and `qr-pharmacy.png` (1024 px) from `site.canonicalRecordUrl` in `data.js`. Dark modules `#231c14` on `#fffaf0`, 3-module quiet zone, error correction level M. |
| `npm run assets:poster` | Serves the site on a local port, screenshots the poster element, writes `assets/img/poster-preview.webp`, then prints `/poster/` with print media to `assets/downloads/awadh-counter-poster-a4.pdf` (A4, one page, background graphics, CSS page size). Run after `npm run build`. |
| `python3 tools/verify_assets.py` | Decodes the QR PNG, the preview WebP and a 150 dpi render of the PDF with a real decoder and checks they all resolve to the canonical record URL; checks the PDF is exactly one A4 page, the preview is 794 × 1123 WebP, the SVG module grid matches the PNG, and the key poster strings are present in the PDF text. |
| `npm test` | Full Playwright + axe QA suite (`tools/qa.mjs`); starts its own static server on `127.0.0.1:4173` (`QA_PORT` to override) and needs no build. Set `QA_SHOTS=/some/dir` to save screenshots. |
| `npm run serve` | Serves the repo at `http://127.0.0.1:4173/` for manual viewing. |

### Full regeneration sequence (after changing data, copy or CSS)

```bash
npm install
npm run build                 # 1. HTML from data + i18n
npm run assets:qr             # 2. only needed if the canonical URL changed (safe to always run)
npm run assets:poster         # 3. preview + PDF from the freshly built poster
python3 tools/verify_assets.py  # 4. decoder + PDF/A4 checks
npm test                      # 5. Playwright + axe QA (629 checks)
```

If the **canonical URL changes**, update `site.origin`, `site.basePath`, `site.canonicalRecordUrl`, `site.canonicalOrderUrl` and `site.canonicalPosterUrl` in `assets/js/data.js`, then run the whole sequence. `tools/generate-qr.mjs`, `tools/build.mjs` and `tools/build-poster.mjs` all read those values, and `tools/verify_assets.py` reads the expected URL from `data.js`, so there is no second copy to forget. Keep an HTML redirect at any old URL that has already been printed.

---

## 5. Demo data, placeholders and disclosures

**Everything on this site is sample data.** All names, licence numbers, registration numbers, consent dates, stock, prices, dates and contact details are fictional and illustrative. Dates are fixed demo dates (order dated 1 October 2026; record last reviewed 28 December 2026; stock last updated Monday 28 December 2026; next refresh Monday 4 January 2027; prices effective 28 December 2026) and are not computed from the clock.

### Placeholder contacts (replace before any real launch)

| Channel | Placeholder | Where it appears |
|---------|-------------|------------------|
| Phone / corrections | `+91 90000 00000` · `tel:+919000000000` | Record page (`#corrections`, stock notice, footer), poster page/PDF, order page footer. Labelled "Demo placeholder" on the record page. |
| Email | `records@awadhpharmacy.in` | Record corrections block and footer, poster page, order page. The domain is illustrative and may not exist; labelled as a placeholder on the record page. |
| WhatsApp | `https://wa.me/919000000000` (defined in `data.js` only) | Not linked from the current pages; reserved if a WhatsApp channel is added. |
| Pharmacy identity | "Awadh Hospital Pharmacy", Gomti Nagar, Lucknow | Every page, the poster and the PDF. Fictional. |

### Demo content that must be replaced or verified for a real pharmacy

- [ ] Pharmacy name as on the licence, licence holder, all applicable licence numbers/forms and the full licensed premises address (`data.js` → `licence`).
- [ ] Pharmacist names, roles, State Pharmacy Council registration numbers, **recorded written consent dates** and consented photographs (`data.js` → `pharmacists`).
- [ ] Stock items, statuses, last-updated and next-refresh dates (`data.js` → `stock`).
- [ ] Price-list rows and effective date (`data.js` → `prices`); no zero or blank prices in a real list.
- [ ] Corrections phone, hours and email (`data.js` → `corrections`).
- [ ] Remove or update the "Demonstration record / fictional / sample data" disclosures **only when real data is in place** (hero badge and note, footer disclosure, corrections demo labels, price-list sample-data note, poster stamp and legal line, order page notes).
- [ ] Re-run the full regeneration sequence if the URL or anything printed on the poster changed.
- [ ] Update the Hindi dictionary (`tools/i18n.mjs`) and the data source together, and have a fluent Hindi speaker review the Hindi copy. Do not create transliterated replacements for official names or numbers.

### Images

- `assets/img/pharmacist-ananya.webp` and `pharmacist-rohan.webp` are **illustrative stock portraits**, not photographs of the fictional pharmacists named on the page and not real registration holders. They are used only as placeholders under the demo disclosure and must be replaced with photos published with recorded written consent. The poster does not use portraits.
- The poster preview and PDF are generated from the HTML poster; the QR code is generated from the canonical URL. No user data or third-party images are involved.

---

## 6. QA — what `npm test` verifies

`tools/qa.mjs` runs headless Chromium against the static site and performs **629 checks** (all passing at the time of writing). Summary by area:

- **Structure, overflow, runtime errors across widths** — every page × widths 1440, 1280, 1024, 961, 820, 768, 600, 390, 360 and 320 px: exactly one `<h1>`, no horizontal overflow, no overlapping header children, landmarks + skip link present, no console/page/HTTP errors, no third-party requests, all images loaded with alt text.
- **R2 first-viewport test** — at 390 × 844 and 1440 × 900 (EN and HI) the title, licence holder, full address and **all three licence numbers** are inside the first viewport and inside the horizontal bounds.
- **Content requirements R2–R10 (EN + HI)** — licence numbers and address, two pharmacists with registration numbers/photos/consent dates, 28 stock items (20 / 6 / 2) with text status badges and tone mapping, dates, the indicative notice and `tel:` link, 20 price rows, exact English column labels, PTR/PTC definitions, effective date, Indian grouping, 2-decimal INR prices, caption + focusable labelled scroll region, labels present in the DOM for all five cells of every price row, corrections phone/hours/placeholder note, poster links, demo disclosures, canonical/hreflang links, language-switch targets and `lang` attributes.
- **Search / filter / empty / reset** — stock search, status filters, combined search + filter, no-match empty state with zero count, Reset restoring all 28 rows and clearing the input/filters; price search by manufacturer, brand and generic, empty state, Reset — in both languages.
- **Language switching** — EN ↔ HI keeps the hash (`#prices`), carries the correct target, switches `lang` and localized title/description; order and poster switch targets verified.
- **Mobile menu** — toggle with `aria-controls` and `aria-expanded`, panel opens, `Escape` closes and returns focus to the toggle, clicking a menu link closes it (same-page hash links too), breakpoint boundary at 961 px / 960 px on the record, order and poster pages.
- **Print** — poster print media hides toolbar and chrome and lays the poster out at 794 × 1123 px (A4 at 96 dpi, zoom reset); the order page print button calls `window.print()`; order print hides the site header/footer, page heading, aside and mapping table, and shows the print header and transcript paper.
- **Reduced motion + no JavaScript** — all `.reveal` content visible under `prefers-reduced-motion` and with JS disabled; the unfiltered stock and price rows and identity fields are present in the HTML; safety net leaves no above-the-fold content hidden under normal motion.
- **Self-hosted typography** — Fraunces, Source Serif 4 and DM Mono load from local files; Noto Serif/Sans Devanagari load on Hindi pages; font requests stay on the origin.
- **Links, anchors and assets** — every internal link, asset, download and `#anchor` (from all seven pages including 404) resolves (HTTP 200 and the target id exists); the root redirects to `pharmacy/`; the 404 page has a heading, a `main` landmark and a link back.
- **Order page** — reference-transcript disclaimer, verbatim English wording (paragraph 25, all four directions, the prescribed table header, PTR/PTC definitions), the mapping table and its five anchor links, TOC links, localized chrome and `lang="en"` transcript block on the Hindi page.
- **Poster (EN + HI pages)** — A4 dimensions, bilingual headline, canonical URL visible and in `aria-label`, QR image loaded, licence numbers/address/phone/hours, demo stamp and legal lines in both languages, PDF link, localized chrome, header/footer landmarks.
- **Accessibility** — axe-core (WCAG 2.0/2.1 A + AA + best-practice rules) on all seven pages at 1440 × 900 and 390 × 844 with reveals settled: **zero violations**, no contrast exceptions.
- **Privacy** — no cookies, no localStorage/sessionStorage/`document.cookie`, no third-party requests, no analytics/tracker scripts or remote embeds in the HTML.
- **Static source checks** — required files exist, no remote `url()`/`@import`, palette-only hex colours, `data.js` contains 28 stock items and 20 price rows, no GitHub Actions workflows.

Optional live checks: `QA_LIVE_URL=https://subham460.github.io/design3/ npm test` additionally crawls the deployed site (HTTP 200 for root, record, order and poster in both languages; single `<h1>`; no overflow; canonical URLs; no console errors or foreign requests).

### Known deviations and notes

- **No accessibility exceptions.** Unlike v1, no text falls below WCAG AA contrast; the Warm Editorial palette passes at the sizes used.
- **QR error correction is level M (15 %), quiet zone 3 modules** rather than level H. The URL is short, the printed module size is large, and decoding is verified with a real decoder in the PNG, the preview WebP and a 150 dpi PDF render. If you prefer level H, change `errorCorrectionLevel` in `tools/generate-qr.mjs` and re-run the regeneration sequence; re-verify the PDF decode.
- **Official identifiers stay in Latin as printed on the record**, including on Hindi pages; only labels, explanations, dates, statuses and disclaimers are translated. The Hindi `<title>` and the Hindi meta description pair the official name with Hindi wording. This follows R10's rule that optional transliterations must not replace official names.
- **One bilingual poster serves both languages** (rather than separate English-only and Hindi-only posters), so the same QR, URL, licence numbers, address and phone are printed once and verified once. Both `/poster/` and `/hi/poster/` render that poster with localized page chrome.
- **The order page is a convenience transcript**, not a facsimile of the signed order; the mapping table from provisions to record sections is an addition for verifiability.
- **The Hindi copy is our translation** of the English dictionary. Before a real launch it should be reviewed by a fluent Hindi speaker (R10 asks for reviewed translation); the data currently present is complete and consistent.
- **Stock search** matches the visible item name, strength, form and pack text; **price search** matches manufacturer, brand and generic name only (not prices).
- **Demo dates are fixed** and labelled as demo; there is no routine silently rolling them forward.
- **Links are relative to each page** (`../` for English pages, `../../` for Hindi pages), so the same static files work at a domain root and under a project path such as `/design3/`. Only the 404 page uses absolute canonical links (it can be served at any depth); if you deploy to a different path or origin, update `site.*` in `data.js` and rebuild.

---

## 7. Deployment

- **Source of truth:** `main`. **Published branch:** `gh-pages` (a mirror of `main`), GitHub Pages serving the repository root of `gh-pages`.
- `.nojekyll` is committed so files/folders are served as plain static files.
- **Deploy:**

  ```bash
  git push origin main
  git push origin main:gh-pages
  ```

  GitHub Pages rebuilds automatically from `gh-pages`. Check with `gh run list`/the Pages API or the repository's **Settings → Pages** panel; if Pages is not yet enabled, set **Source: Deploy from a branch → `gh-pages` / (root)**.
- No GitHub Actions workflow is included (the site needs no build in CI). Generated HTML, CSS, JS, fonts, images and the PDF are committed, so the branch is directly servable.
- Canonical URLs, `hreflang` alternates and the Open Graph-free minimal head all point at `https://subham460.github.io/design3/...`. If you fork this to a different host or repository name, update `site.*` in `assets/js/data.js` first and re-run the sequence in §4.

---

## 8. Repository layout

```text
.
├── index.html, 404.html, .nojekyll      root redirect, not-found page, Pages marker
├── pharmacy/, hi/pharmacy/              public record (EN / HI)
├── order/, hi/order/                    reference transcript + mapping (EN / HI chrome)
├── poster/, hi/poster/                  printable bilingual A4 poster page (EN / HI chrome)
├── assets/
│   ├── css/                             tokens, components, fonts, site, site-pages
│   ├── js/                              data.js (single data source), site.js (behaviour)
│   ├── fonts/ (+ licenses/)             self-hosted WOFF2 fonts and OFL texts
│   ├── img/                             QR (svg/png), poster preview, pharmacist portraits, favicon
│   └── downloads/                       awadh-counter-poster-a4.pdf
├── tools/
│   ├── build.mjs                        static page generator (data.js + i18n.mjs → HTML)
│   ├── i18n.mjs                         English + Hindi dictionary
│   ├── generate-qr.mjs                  QR SVG + PNG
│   ├── build-poster.mjs                 poster preview + PDF
│   ├── verify_assets.py                 decoder + PDF/WebP/SVG verification
│   └── qa.mjs                           Playwright + axe QA suite
├── DESIGN.md                            Warm Editorial design specification
├── package.json, package-lock.json      devDependencies + scripts (not needed to serve)
└── README.md
```

## 9. Credits and licences

- **Fonts:** Fraunces, Source Serif 4, DM Mono, Noto Serif Devanagari, Noto Sans Devanagari — SIL Open Font License 1.1; licence texts in `assets/fonts/licenses/`. The WOFF2 files were fetched from the Google Fonts CSS API at build-authoring time and are self-hosted here; the site makes no request to Google at runtime.
- **Code, copy, poster and design implementation:** original work for this demo. The order wording reproduced in the transcript comes from the requirements repository's supplied transcript.
- **Portrait placeholders:** illustrative stock photographs used only as demo placeholders; replace with consented photographs of the real pharmacists before launch.
- **Demo data:** entirely fictional; no real person, pharmacy, licence, registration number or phone number is represented.
