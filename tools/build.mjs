#!/usr/bin/env node
/* Static site builder for the Awadh Hospital Pharmacy public record.
 * Reads assets/js/data.js + tools/i18n.mjs and writes plain HTML pages.
 * Output is committed, so the site itself needs no build step to serve.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { T } from "./i18n.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

/* ------------------------------------------------------------------ data */

const dataSource = fs.readFileSync(path.join(REPO, "assets/js/data.js"), "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(dataSource, sandbox);
const D = sandbox.window.PHARMACY_DATA;

const ABS_ORIGIN = D.site.origin + D.site.basePath; // https://subham460.github.io/design3
const PAGE_PATH = {
  record: { en: "pharmacy/", hi: "hi/pharmacy/" },
  order: { en: "order/", hi: "hi/order/" },
  poster: { en: "poster/", hi: "hi/poster/" }
};
const PAGE_FILE = {
  record: { en: "pharmacy/index.html", hi: "hi/pharmacy/index.html" },
  order: { en: "order/index.html", hi: "hi/order/index.html" },
  poster: { en: "poster/index.html", hi: "hi/poster/index.html" }
};

/* Relative prefix from a page back to the repository root (the folder that holds
 * index.html and assets/). The site may be served from a domain root OR from a
 * project sub-path such as /design3/, so links are relative to the page:
 *   /design3/pharmacy/     -> ../      /design3/hi/pharmacy/ -> ../../
 *   /design3/order/        -> ../      /design3/hi/order/    -> ../../
 *   /design3/poster/       -> ../      /design3/hi/poster/   -> ../../ */
const rootFor = (lang) => (lang === "hi" ? "../../" : "../");
const absUrl = (page, lang) => ABS_ORIGIN + "/" + PAGE_PATH[page][lang];

/* --------------------------------------------------------------- helpers */

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const fmt = (s, vars) => String(s).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));
const fill = (tpl, vars) => tpl.replaceAll("{shown}", vars.shown).replaceAll("{total}", vars.total);

const HI_WEEKDAYS = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
const HI_MONTHS = [
  "जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून",
  "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"
];

function longDate(iso, lang) {
  const d = new Date(iso + "T00:00:00Z");
  if (lang === "hi") {
    return `${HI_WEEKDAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${HI_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  }
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  }).format(d);
}
function shortDate(iso, lang) {
  const d = new Date(iso + "T00:00:00Z");
  if (lang === "hi") return `${d.getUTCDate()} ${HI_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit", month: "short", year: "numeric", timeZone: "UTC"
  }).format(d);
}
const inr = (n, lang) =>
  new Intl.NumberFormat(lang === "hi" ? "hi-IN" : "en-IN", {
    style: "currency", currency: "INR", minimumFractionDigits: 2, maximumFractionDigits: 2
  }).format(n);

const langAttr = (lang) => (lang === "hi" ? "hi" : "en-IN");
const pageTitleSuffix = () => "Awadh Hospital Pharmacy";

/* ------------------------------------------------------- shared fragments */

function langSwitch(lang, page, root, t) {
  const en = root + PAGE_PATH[page].en;
  const hi = root + PAGE_PATH[page].hi;
  const enCurrent = lang === "en" ? ' aria-current="true"' : "";
  const hiCurrent = lang === "hi" ? ' aria-current="true"' : "";
  return `<div class="lang-switch" role="group" aria-label="${esc(t.langLabel)}">
  <span class="lang-label">${esc(t.langLabel)}</span>
  <a class="lang-link${lang === "en" ? " is-active" : ""}" href="${esc(en)}" hreflang="en" lang="en"${enCurrent} data-lang-link>${esc(t.langEn)}</a>
  <span class="lang-sep" aria-hidden="true">/</span>
  <a class="lang-link${lang === "hi" ? " is-active" : ""}" href="${esc(hi)}" hreflang="hi" lang="hi"${hiCurrent} data-lang-link>${esc(t.langHi)}</a>
</div>`;
}

function siteHeader(lang, page, root, t) {
  const rp = (p) => root + PAGE_PATH[p][lang];
  const sec = (id) => (page === "record" ? `#${id}` : `${rp("record")}#${id}`);
  const orderHref = rp("order");
  const links = [
    { href: sec("licence"), label: t.nav.licence },
    { href: sec("pharmacists"), label: t.nav.pharmacists },
    { href: sec("stock"), label: t.nav.stock },
    { href: sec("prices"), label: t.nav.prices },
    { href: sec("poster"), label: t.nav.poster },
    { href: sec("corrections"), label: t.nav.corrections, cls: "nav-item-corr" },
    { href: orderHref, label: t.nav.order, page: "order", cls: "nav-item-order" }
  ];
  const menu = links
    .map(
      (l) =>
        `<li${l.cls ? ` class="${l.cls}"` : ""}><a class="nav-link" href="${esc(l.href)}"${l.page === page ? ' aria-current="page"' : ""}>${esc(l.label)}</a></li>`
    )
    .join("\n");

  return `<a class="skip-link" href="#main">${esc(t.skip)}</a>
<header class="site-header" id="top">
  <div class="topbar">
    <div class="container topbar-inner">
      <p class="topbar-note"><span class="sq" aria-hidden="true"></span>${esc(t.topbarNote)}<span class="topbar-dot" aria-hidden="true">·</span><span class="topbar-nologin">${esc(t.topbarNoLogin)}</span></p>
      <div class="topbar-side">
        <a class="topbar-order" href="${esc(orderHref)}">${esc(t.orderShort)}</a>
        ${langSwitch(lang, page, root, t)}
      </div>
    </div>
  </div>
  <div class="masthead container">
    <p class="masthead-side masthead-left"><span>${esc(t.mastheadLeftA)}</span><span>${esc(t.mastheadLeftB)}</span></p>
    <a class="brand" href="${esc(rp("record"))}">
      <span class="brand-orn" aria-hidden="true">❦</span>
      <span class="brand-name">${esc(D.licence.pharmacyName)}</span>
      <span class="brand-sub">${esc(t.brandSub)}</span>
    </a>
    <p class="masthead-side masthead-right"><span>${esc(t.mastheadRightA)}</span><span>${esc(t.mastheadRightB)}</span></p>
  </div>
  <nav class="nav site-nav" aria-label="${esc(t.navAria)}">
    <div class="nav-inner">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-menu" data-nav-toggle data-label-open="${esc(t.menuToggle)}" data-label-close="${esc(t.menuClose)}">
        <span class="nav-toggle-bars" aria-hidden="true"><span></span><span></span><span></span></span>
        <span class="nav-toggle-text" data-nav-toggle-text>${esc(t.menuToggle)}</span>
      </button>
      <ul class="nav-menu" id="site-menu">
${menu}
      </ul>
      <a class="nav-call" href="${esc(D.corrections.phoneHref)}"><span class="sq sq-primary" aria-hidden="true"></span><span class="nav-call-label">${esc(t.navCall)}</span><span class="nav-call-number">${esc(D.corrections.phoneDisplay)}</span></a>
    </div>
  </nav>
</header>`;
}

function siteFooter(lang, root, t) {
  const rp = (p, hash = "") => root + PAGE_PATH[p][lang] + hash;
  const sec = (id) => rp("record", `#${id}`);
  const otherLang = lang === "hi" ? "en" : "hi";
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand brand-footer" href="${esc(rp("record"))}">
          <span class="brand-orn" aria-hidden="true">❦</span>
          <span class="brand-name">${esc(D.licence.pharmacyName)}</span>
        </a>
        <p class="footer-tagline">${esc(t.footerTagline)}</p>
        <p class="footer-trust"><span class="sq sq-primary" aria-hidden="true"></span>${esc(t.footerTrust)}</p>
      </div>
      <nav class="footer-col" aria-label="${esc(t.footerColRecord)}">
        <p class="footer-head">${esc(t.footerColRecord)}</p>
        <ul>
          <li><a href="${esc(sec("licence"))}">${esc(t.nav.licence)}</a></li>
          <li><a href="${esc(sec("pharmacists"))}">${esc(t.nav.pharmacists)}</a></li>
          <li><a href="${esc(sec("stock"))}">${esc(t.nav.stock)}</a></li>
          <li><a href="${esc(sec("prices"))}">${esc(t.nav.prices)}</a></li>
        </ul>
      </nav>
      <nav class="footer-col" aria-label="${esc(t.footerColResources)}">
        <p class="footer-head">${esc(t.footerColResources)}</p>
        <ul>
          <li><a href="${esc(rp("poster"))}">${esc(t.nav.poster)}</a></li>
          <li><a href="${esc(rp("order"))}">${esc(t.footerOrder)}</a></li>
          <li><a href="${esc(sec("corrections"))}">${esc(t.footerCorrections)}</a></li>
          <li><a href="${esc(root + PAGE_PATH.record[otherLang])}" hreflang="${otherLang}">${esc(t.footerLangLink)}</a></li>
        </ul>
      </nav>
      <div class="footer-col footer-contact">
        <p class="footer-head">${esc(t.footerColContact)}</p>
        <ul>
          <li><a class="footer-phone" href="${esc(D.corrections.phoneHref)}">${esc(D.corrections.phoneDisplay)}</a></li>
          <li><span>${esc(D.corrections.hours[lang])}</span></li>
          <li><a href="mailto:${esc(D.corrections.email)}">${esc(D.corrections.email)}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-legal">
      <p class="footer-disclosure"><strong>${esc(t.demoBadge)}</strong> — ${esc(t.footerDisclosure)}</p>
      <p class="footer-copy">© 2026 ${esc(fmt(t.footerCopyright, { date: longDate(D.meta.lastReviewed, lang) }))}</p>
    </div>
  </div>
</footer>`;
}

function layout({ lang, page, root, title, description, bodyClass = "", main, includeHeader = true, includeFooter = true, extraHead = "" }) {
  const t = T[lang];
  const canonical = absUrl(page, lang);
  return `<!doctype html>
<html lang="${langAttr(lang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#f6f0e4">
  <link rel="canonical" href="${esc(canonical)}">
  <link rel="alternate" hreflang="en-IN" href="${esc(absUrl(page, "en"))}">
  <link rel="alternate" hreflang="hi" href="${esc(absUrl(page, "hi"))}">
  <link rel="alternate" hreflang="x-default" href="${esc(absUrl(page, "en"))}">
  <link rel="icon" type="image/svg+xml" href="${root}assets/img/favicon.svg">
  <link rel="preload" as="font" type="font/woff2" href="${root}assets/fonts/fraunces-latin-normal.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="${root}assets/fonts/source-serif-4-latin-normal.woff2" crossorigin>
  <link rel="stylesheet" href="${root}assets/css/fonts.css">
  <link rel="stylesheet" href="${root}assets/css/tokens.css">
  <link rel="stylesheet" href="${root}assets/css/components.css">
  <link rel="stylesheet" href="${root}assets/css/site.css">
  <link rel="stylesheet" href="${root}assets/css/site-pages.css">
  <script>document.documentElement.classList.add('js');</script>
  ${extraHead}
</head>
<body class="${esc(bodyClass)}" data-page="${page}" data-lang="${lang}">
${includeHeader ? siteHeader(lang, page, root, t) : ""}
${main}
${includeFooter ? siteFooter(lang, root, t) : ""}
<script src="${root}assets/js/data.js" defer></script>
<script src="${root}assets/js/site.js" defer></script>
</body>
</html>
`;
}

/* ---------------------------------------------------------- record page */

const STATUS_TONE = { in: "success", low: "warning", out: "destructive" };

function recordMain(lang, root) {
  const t = T[lang];
  const tEn = T.en;
  const counts = { in: 0, low: 0, out: 0 };
  D.stock.items.forEach((i) => counts[i.status]++);
  const stockTotal = D.stock.items.length;
  const priceTotal = D.prices.rows.length;
  const statusLabel = { in: t.statusIn, low: t.statusLow, out: t.statusOut };
  const lastUpdLong = longDate(D.stock.lastUpdated, lang);
  const nextRefLong = longDate(D.stock.nextRefresh, lang);
  const effectiveLong = longDate(D.prices.effectiveDate, lang);
  const posterHref = root + PAGE_PATH.poster[lang];
  const pdfHref = `${root}assets/downloads/awadh-counter-poster-a4.pdf`;

  const licenceRows = D.licence.numbers
    .map(
      (n) => `<li><span class="licence-form">${esc(n.form)}</span><span class="licence-no">${esc(n.number)}</span></li>`
    )
    .join("\n          ");

  const stats = [
    { n: D.licence.numbers.length, l: t.statForms, s: t.statFormsSub },
    { n: D.pharmacists.length, l: t.statPharmacists, s: t.statPharmacistsSub },
    { n: stockTotal, l: t.statStock, s: fmt(t.statStockSub, counts) },
    { n: priceTotal, l: t.statPrices, s: fmt(t.statPricesSub, { date: shortDate(D.prices.effectiveDate, lang) }) }
  ]
    .map(
      (s) => `<div class="stat">
        <p class="stat-num">${s.n}</p>
        <div><p class="stat-label">${esc(s.l)}</p><p class="stat-sub">${esc(s.s)}</p></div>
      </div>`
    )
    .join("\n      ");

  const pharmCards = D.pharmacists
    .map((p, i) => {
      const consent = shortDate(p.consentDate, lang);
      return `<article class="ph-card reveal" style="--reveal-index:${i}">
        <figure class="ph-figure">
          <img class="ph-photo" src="${root}${esc(p.photo)}" width="720" height="900" loading="lazy" decoding="async" alt="${esc(p.photoAlt[lang])}">
          <figcaption class="ph-caption">${esc(t.photoNote)}</figcaption>
        </figure>
        <div class="ph-body">
          <p class="ph-index">No. 0${i + 1}</p>
          <h3 class="ph-name">${esc(p.name)}</h3>
          <p class="ph-role"><span class="ph-role-label">${esc(t.roleLabel)}</span> ${esc(p.role[lang])}</p>
          <dl class="ph-meta">
            <div>
              <dt>${esc(t.regLabel)}</dt>
              <dd class="ph-reg">${esc(p.registration)}</dd>
            </div>
            <div>
              <dt>${esc(t.consentLabel)}</dt>
              <dd class="ph-consent">${esc(consent)}</dd>
            </div>
          </dl>
        </div>
      </article>`;
    })
    .join("\n      ");

  const stockRows = D.stock.items
    .map((item, i) => {
      const cat = D.categories[item.category][lang];
      const formText = item.form[lang];
      const sLabel = statusLabel[item.status];
      const search = [item.name, item.form.en, item.form.hi, D.categories[item.category].en, cat, sLabel, tEn.statusIn, tEn.statusLow, tEn.statusOut]
        .join(" ")
        .toLowerCase();
      return `<tr class="stock-row" data-stock-row data-status="${item.status}" data-search="${esc(search)}">
          <td class="cell-medicine"><span class="cell-label">${esc(t.colMedicine)}</span><span class="med-name">${esc(item.name)}</span><span class="med-form">${esc(formText)}</span></td>
          <td class="cell-category"><span class="cell-label">${esc(t.colCategory)}</span><span class="cell-value">${esc(cat)}</span></td>
          <td class="cell-status"><span class="cell-label">${esc(t.colStatus)}</span><span class="badge badge-soft stock-badge" data-tone="${STATUS_TONE[item.status]}"><span class="status-dot" aria-hidden="true"></span>${esc(sLabel)}</span></td>
        </tr>`;
    })
    .join("\n        ");

  const priceRows = D.prices.rows
    .map((row) => {
      const search = [row.manufacturer, row.brand, row.generic].join(" ").toLowerCase();
      return `<tr class="price-row" data-price-row data-search="${esc(search)}">
          <td class="cell-manufacturer"><span class="cell-label">${esc(t.colManufacturer)}</span><span class="cell-value">${esc(row.manufacturer)}</span></td>
          <td class="cell-brand"><span class="cell-label">${esc(t.colBrand)}</span><span class="brand-value">${esc(row.brand)}</span></td>
          <td class="cell-generic"><span class="cell-label">${esc(t.colGeneric)}</span><span class="cell-value">${esc(row.generic)}</span></td>
          <td class="cell-ptr money"><span class="cell-label">${esc(t.colPtr)}</span><span class="price-value">${inr(row.ptr, lang)}</span></td>
          <td class="cell-ptc money"><span class="cell-label">${esc(t.colPtc)}</span><span class="price-value">${inr(row.ptc, lang)}</span></td>
        </tr>`;
    })
    .join("\n        ");

  const posterBullets = t.posterBullets
    .map((b) => `<li>${esc(b)}</li>`)
    .join("\n          ");

  return `<main id="main" tabindex="-1">
  <section class="hero" aria-labelledby="page-title">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="kicker">${esc(t.heroKicker)}</p>
        <h1 class="hero-title" id="page-title">${esc(D.licence.pharmacyName)}</h1>
        <p class="hero-lede">${esc(t.heroLede)}</p>
        <p class="hero-demo"><span class="badge badge-solid" data-tone="warning">${esc(t.demoBadge)}</span><span class="hero-note">${esc(t.heroNote)}</span></p>
      </div>
      <aside class="card id-card" id="licence" aria-labelledby="licence-title">
        <div class="id-card-head">
          <h2 class="id-card-title" id="licence-title">${esc(t.licenceTitle)}</h2>
          <span class="label-tag">${esc(t.licenceTag)}</span>
        </div>
        <dl class="id-list">
          <div class="id-row">
            <dt>${esc(t.holderLabel)}</dt>
            <dd class="id-holder">${esc(D.licence.licenceHolder)}</dd>
          </div>
          <div class="id-row">
            <dt>${esc(t.numbersLabel)}</dt>
            <dd>
              <ul class="licence-list">
                ${licenceRows}
              </ul>
            </dd>
          </div>
          <div class="id-row">
            <dt>${esc(t.premisesLabel)}</dt>
            <dd class="id-address">${D.licence.addressLines.map(esc).join("<br>")}</dd>
          </div>
        </dl>
        <p class="id-card-foot">${esc(t.licenceFoot)}</p>
      </aside>
    </div>
  </section>

  <section class="stats-band" aria-label="${esc(t.licenceTitle)}">
    <div class="container stats">
      ${stats}
    </div>
  </section>

  <section class="section" id="pharmacists" aria-labelledby="pharmacists-title">
    <div class="container">
      <header class="section-head reveal">
        <p class="kicker">${esc(t.pharmKicker)}</p>
        <h2 id="pharmacists-title">${esc(t.pharmTitle)}</h2>
        <p class="section-intro">${esc(t.pharmIntro)}</p>
      </header>
      <div class="ph-grid">
      ${pharmCards}
      </div>
    </div>
  </section>

  <section class="section section-alt" id="stock" aria-labelledby="stock-title">
    <div class="container">
      <header class="section-head reveal">
        <p class="kicker">${esc(t.stockKicker)}</p>
        <h2 id="stock-title">${esc(t.stockTitle)}</h2>
        <p class="section-intro">${esc(t.stockIntro)}</p>
      </header>
      <div class="date-band reveal">
        <div class="date-item"><p class="date-label">${esc(t.lastUpdated)}</p><p class="date-value">${esc(lastUpdLong)}</p></div>
        <div class="date-item"><p class="date-label">${esc(t.nextRefresh)}</p><p class="date-value">${esc(nextRefLong)}</p><p class="date-note">${esc(t.cadence)}</p></div>
      </div>
      <div class="callout callout-indicative reveal">
        <p>${esc(t.indicativeLead)} <strong>${esc(t.indicativeStrong)}</strong> ${esc(t.indicativeTail)}</p>
        <a class="callout-phone" href="${esc(D.corrections.phoneHref)}"><span class="sq sq-primary" aria-hidden="true"></span>${esc(D.corrections.phoneDisplay)}</a>
      </div>
      <div class="toolbar" data-stock-toolbar>
        <div class="field field-search">
          <label class="field-label" for="stock-search">${esc(t.stockSearchLabel)}</label>
          <input class="input" id="stock-search" type="search" inputmode="search" autocomplete="off" placeholder="${esc(t.stockSearchPlaceholder)}" data-stock-search>
        </div>
        <div class="tabs stock-tabs" role="group" aria-label="${esc(t.stockSearchLabel)}">
          <button class="tab" type="button" data-stock-filter="all" aria-pressed="true">${esc(t.filterAll)} <span class="tab-count">${stockTotal}</span></button>
          <button class="tab" type="button" data-stock-filter="in" aria-pressed="false">${esc(t.statusIn)} <span class="tab-count">${counts.in}</span></button>
          <button class="tab" type="button" data-stock-filter="low" aria-pressed="false">${esc(t.statusLow)} <span class="tab-count">${counts.low}</span></button>
          <button class="tab" type="button" data-stock-filter="out" aria-pressed="false">${esc(t.statusOut)} <span class="tab-count">${counts.out}</span></button>
        </div>
      </div>
      <div class="result-row">
        <p class="result-count" role="status" aria-live="polite" data-stock-count data-tpl="${esc(t.stockCountTpl)}">${esc(fill(t.stockCountTpl, { shown: stockTotal, total: stockTotal }))}</p>
        <button class="btn btn-ghost btn-small" type="button" data-stock-reset hidden>${esc(t.clear)}</button>
      </div>
      <div class="table-scroll stock-table-wrap">
        <table class="table stock-table" aria-describedby="stock-demo">
          <caption class="sr-only">${esc(t.stockTitle)} — ${esc(t.lastUpdated)} ${esc(lastUpdLong)}</caption>
          <thead>
            <tr><th scope="col">${esc(t.colMedicine)}</th><th scope="col">${esc(t.colCategory)}</th><th scope="col">${esc(t.colStatus)}</th></tr>
          </thead>
          <tbody data-stock-body>
        ${stockRows}
          </tbody>
        </table>
      </div>
      <div class="empty-state" data-stock-empty hidden>
        <p class="empty-title">${esc(t.stockEmpty)}</p>
      </div>
      <p class="demo-note" id="stock-demo">${esc(fmt(t.stockDemo, { date: longDate(D.stock.lastUpdated, lang) }))}</p>
    </div>
  </section>

  <section class="section" id="prices" aria-labelledby="prices-title">
    <div class="container">
      <header class="section-head reveal">
        <p class="kicker">${esc(t.priceKicker)}</p>
        <h2 id="prices-title">${esc(t.priceTitle)}</h2>
        <p class="section-intro">${esc(t.priceIntro)}</p>
      </header>
      <div class="date-band date-band-single reveal">
        <div class="date-item"><p class="date-label">${esc(t.effectiveLabel)}</p><p class="date-value">${esc(effectiveLong)}</p></div>
        <p class="date-note date-note-inline">${esc(t.priceNote)}</p>
      </div>
      <div class="defs reveal">
        <div class="def">
          <p class="def-term">${esc(t.ptrTerm)}</p>
          <p class="def-text">${esc(t.ptrDef)}</p>
        </div>
        <div class="def">
          <p class="def-term">${esc(t.ptcTerm)}</p>
          <p class="def-text">${esc(t.ptcDef)}</p>
        </div>
      </div>
      <div class="toolbar toolbar-simple" data-price-toolbar>
        <div class="field field-search">
          <label class="field-label" for="price-search">${esc(t.priceSearchLabel)}</label>
          <input class="input" id="price-search" type="search" inputmode="search" autocomplete="off" placeholder="${esc(t.priceSearchPlaceholder)}" data-price-search>
        </div>
      </div>
      <div class="result-row">
        <p class="result-count" role="status" aria-live="polite" data-price-count data-tpl="${esc(t.priceCountTpl)}">${esc(fill(t.priceCountTpl, { shown: priceTotal, total: priceTotal }))}</p>
        <button class="btn btn-ghost btn-small" type="button" data-price-reset hidden>${esc(t.clear)}</button>
      </div>
      <p class="scroll-hint" data-price-hint hidden>${esc(t.priceScrollHint)}</p>
      <div class="table-scroll price-table-wrap" role="region" aria-label="${esc(t.priceScrollLabel)}" tabindex="0" data-price-region>
        <table class="table price-table">
          <caption class="sr-only">${esc(fmt(t.priceCaption, { date: longDate(D.prices.effectiveDate, lang) }))}</caption>
          <thead>
            <tr>
              <th scope="col" class="col-manufacturer">${esc(t.colManufacturer)}</th>
              <th scope="col" class="col-brand">${esc(t.colBrand)}</th>
              <th scope="col" class="col-generic">${esc(t.colGeneric)}</th>
              <th scope="col" class="col-money">${esc(t.colPtr)}</th>
              <th scope="col" class="col-money">${esc(t.colPtc)}</th>
            </tr>
          </thead>
          <tbody data-price-body>
        ${priceRows}
          </tbody>
        </table>
      </div>
      <div class="empty-state" data-price-empty hidden>
        <p class="empty-title">${esc(t.priceEmpty)}</p>
      </div>
      <p class="demo-note">${esc(t.priceDemo)}</p>
    </div>
  </section>

  <section class="section section-alt" id="poster" aria-labelledby="poster-title">
    <div class="container poster-grid">
      <figure class="poster-figure reveal">
        <a class="poster-preview-link" href="${esc(posterHref)}" aria-label="${esc(t.posterBtnPrint)}">
          <img class="poster-preview" src="${root}assets/img/poster-preview.webp" width="794" height="1123" loading="lazy" decoding="async" alt="${esc(t.posterAlt)}">
        </a>
        <figcaption class="poster-figcaption">${esc(t.heroKicker === "" ? "" : t.posterCaption)}</figcaption>
      </figure>
      <div class="poster-copy reveal" style="--reveal-index:1">
        <p class="kicker">${esc(t.posterKicker)}</p>
        <h2 id="poster-title">${esc(t.posterTitle)}</h2>
        <p class="section-intro">${esc(t.posterIntro)}</p>
        <ul class="tick-list">
          ${posterBullets}
        </ul>
        <div class="btn-row">
          <a class="btn btn-primary" href="${esc(posterHref)}">${esc(t.posterBtnPrint)}</a>
          <a class="btn btn-secondary" href="${esc(pdfHref)}" type="application/pdf">${esc(t.posterBtnPdf)}</a>
        </div>
        <p class="qr-links">
          <a class="link" href="${root}assets/img/qr-pharmacy.png" download>${esc(t.posterQrPng)}</a>
          <span aria-hidden="true">·</span>
          <a class="link" href="${root}assets/img/qr-pharmacy.svg" download>${esc(t.posterQrSvg)}</a>
        </p>
      </div>
    </div>
  </section>

  <section class="section" id="corrections" aria-labelledby="corrections-title">
    <div class="container">
      <div class="corrections-panel reveal">
        <div class="corrections-copy">
          <p class="kicker kicker-inverse">${esc(t.corrKicker)}</p>
          <h2 id="corrections-title">${esc(t.corrTitle)}</h2>
          <p class="corrections-intro">${esc(t.corrIntro)}</p>
        </div>
        <div class="corrections-contact">
          <p class="corrections-label">${esc(t.corrPhoneLabel)}</p>
          <a class="corrections-phone" href="${esc(D.corrections.phoneHref)}">${esc(D.corrections.phoneDisplay)}</a>
          <p class="corrections-hours"><span>${esc(t.corrHoursLabel)}</span> ${esc(D.corrections.hours[lang])}</p>
          <a class="btn btn-inverse" href="${esc(D.corrections.phoneHref)}">${esc(t.corrCall)} — ${esc(D.corrections.phoneDisplay)}</a>
        </div>
      </div>
      <div class="corrections-extra">
        <p class="demo-note">${esc(t.corrDemo)}</p>
        <p class="corrections-email"><span class="label-tag">${esc(t.corrEmailLabel)}</span> <a class="link" href="mailto:${esc(D.corrections.email)}">${esc(D.corrections.email)}</a> <span class="muted-small">${esc(t.corrEmailNote)}</span></p>
      </div>
    </div>
  </section>

  <section class="order-promo" aria-labelledby="order-promo-title">
    <div class="container order-promo-grid">
      <blockquote class="promo-quote reveal">
        <p class="promo-quote-text">${esc(t.orderQuote)}</p>
        <footer class="promo-quote-cite">${esc(t.orderQuoteCite)}</footer>
      </blockquote>
      <div class="promo-copy reveal" style="--reveal-index:1">
        <p class="kicker">${esc(t.orderKicker)}</p>
        <h2 id="order-promo-title">${esc(t.orderTitle)}</h2>
        <p class="section-intro">${esc(t.orderIntro)}</p>
        <div class="btn-row">
          <a class="btn btn-outline" href="${root}${PAGE_PATH.order[lang]}">${esc(t.orderBtn)}</a>
        </div>
        <p class="promo-note">${esc(t.orderNote)}</p>
      </div>
    </div>
  </section>
</main>`;
}

/* ----------------------------------------------------------- order page */

function orderTranscriptHtml() {
  return `<div class="transcript-meta">
  <p><strong>Source:</strong> Copy supplied by the project owner.</p>
  <p><strong>Letter No.:</strong> F.S.D.A./A.K./2026-27/838 (number handwritten)</p>
  <p><strong>Date:</strong> 01/10/2026</p>
</div>
<hr class="rule">
<h2 class="transcript-office">Office of the Commissioner, Food Safety and Drug Administration, Uttar Pradesh (U.P.), Lucknow</h2>
<p class="transcript-letterhead"><strong>Letter No.:</strong> F.S.D.A./A.K./2026-27/838 (number handwritten)<br><strong>Date:</strong> 01/10/2026</p>
<h3 class="transcript-order" id="dpco-25">ORDER</h3>
<p class="transcript-lead">Paragraph 25 of the Drug Price Control Order (DPCO), 2013 provides that:</p>
<blockquote class="transcript-quote"><p>“Every retailer and dealer shall display the price list, as furnished by the manufacturer or importer, at a conspicuous place on the premises where he carries on business, so that it is easily accessible to any person wishing to see or know it.”</p></blockquote>
<p>The above provision of the DPCO applies to all pharmacies, including hospital pharmacies.</p>
<p>The facts found during enforcement action taken by UPFSDA in recent months make it clear that licensed firms are not taking the action required under this provision. It has come to light during inspection/enforcement that drug manufacturers, marketers and stockists give heavy discounts to pharmacies located in various hospitals and sell medicines to them at rates far below the Maximum Retail Price (MRP), but no benefit of this discount reaches patients. The MRP of many medicines has been found to be several multiples of their purchase price, and pharmacies sell medicines to patients at prices far higher than their own purchase price.</p>
<p>Such a wide gap between the purchase price of medicines and their MRP/selling price also gives rise to the apprehension that the medicines may be counterfeit/spurious.</p>
<p>It is noteworthy that the Hon'ble Supreme Court has also taken cognizance of these facts in W.P.(C) No. 717/2026, Sanjay Kulshreshtha vs. Union of India, and other cases.</p>
<p>In view of the above facts, and in exercise of the powers conferred by Sections 18(B), 22(1)(cca) and 22(1)(d) of the Drugs and Cosmetics Act, 1940, all pharmacy licence holders located in the State are hereby directed as follows:</p>
<ol class="order-list" id="directions">
  <li id="direction-1">
    <p>It shall be mandatory for every pharmacy (Retail) to set up a public website and display the following information on it:</p>
    <ul class="order-sublist">
      <li>Licence details (name of the pharmacy, licence number, name of the licence holder and address of the licensed premises).</li>
      <li>Details of the pharmacist appointed by the pharmacy (firm/hospital): name, registration number and photograph.</li>
      <li>Stock details (weekly).</li>
    </ul>
  </li>
  <li id="direction-2"><p>The above information shall be updated regularly.</p></li>
  <li id="direction-3">
    <p>Pharmacies operating within hospital premises, or operated for hospital in-patients, where patients have no practical alternative for buying medicines/medical devices/nutraceuticals, must display their price list on the website in the following format:</p>
    <div class="table-scroll order-table-wrap" role="region" aria-label="Prescribed format for the hospital pharmacy price list" tabindex="0">
      <table class="table order-table">
        <caption class="sr-only">Prescribed format for the hospital pharmacy price list</caption>
        <thead>
          <tr>
            <th scope="col">Manufacturer name</th>
            <th scope="col">Brand name</th>
            <th scope="col">Generic drug name</th>
            <th scope="col">PTR: Price to Retail (Hospital)</th>
            <th scope="col">PTC: Price to Consumer</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
        </tbody>
      </table>
    </div>
    <ol class="order-alpha" type="a">
      <li>“Price to Retail” means the rate at which the hospital pharmacy purchases medicines from the manufacturer/marketer.</li>
      <li>“Price to Consumer” means the price fixed by the hospital pharmacy for sale to the patient.</li>
    </ol>
  </li>
  <li id="direction-4"><p>It shall be mandatory for all pharmacies to prominently display the website URL at their counter and to make it available to customers through an app, QR code, etc.</p></li>
</ol>
<p>UPFSDA is issuing the above directions in the wider public interest, keeping in view the uninterrupted supply of safe and quality medicines. This is not a price control order; it is based on self-disclosure of necessary information by pharmacies in the public interest.</p>
<p class="transcript-sign"><em>(Signature mark)</em><br><strong>(Dr. Roshan Jacob)</strong><br>Commissioner</p>
<hr class="rule">
<p><strong>Letter No.:</strong> F.S.D.A./A.K./2026-27/ <em>(number left blank)</em>, of even date.</p>
<p><strong>Copy forwarded to the following for information and necessary action:</strong></p>
<ol class="order-list order-copies">
  <li>Secretary, Food Safety and Drug Administration, U.P., Lucknow.</li>
  <li>All Divisional Commissioners, U.P.</li>
  <li>Additional Commissioner (Administration), Food Safety and Drug Administration, U.P., Lucknow.</li>
  <li>All District Magistrates, U.P.</li>
  <li>Deputy Commissioner (Drugs), Food Safety and Drug Administration, U.P., Lucknow.</li>
  <li>All Assistant Commissioners (Drugs), Office of the Divisional Commissioner, Food Safety and Drug Administration, U.P.</li>
  <li>All Drug Inspectors, Office of the District Magistrate, Food Safety and Drug Administration, U.P., with the direction to ensure that a copy of the said order reaches all pharmacies in their area of work.</li>
  <li>All Chemist &amp; Drugist Associations, U.P.</li>
  <li>Guard file.</li>
</ol>
<p class="transcript-sign"><em>(Signature mark)</em><br><strong>(Dr. Roshan Jacob)</strong><br>Commissioner</p>`;
}

function orderMain(lang, root) {
  const t = T[lang];
  const firstStop = t.orderRefNote.indexOf(". ");
  const orderNoteTitle = firstStop === -1 ? t.orderRefNote : t.orderRefNote.slice(0, firstStop + 1);
  const orderNoteBody = firstStop === -1 ? "" : t.orderRefNote.slice(firstStop + 2);
  const mapRows = t.orderMapRows
    .map(
      (r) => `<tr>
            <td data-label="${esc(t.orderMapColOrder)}"><span class="cell-label">${esc(t.orderMapColOrder)}</span>${esc(r.provision)}</td>
            <td data-label="${esc(t.orderMapColWhere)}"><span class="cell-label">${esc(t.orderMapColWhere)}</span><a class="link" href="${esc(root + r.href)}">${esc(r.where)}</a></td>
          </tr>`
    )
    .join("\n          ");

  return `<main id="main" tabindex="-1" class="order-page">
  <div class="order-print-head" aria-hidden="true">
    <p class="order-print-brand">${esc(D.licence.pharmacyName)}</p>
    <p class="order-print-meta">${esc(t.orderPrintHeader)} · ${esc(D.site.canonicalRecordUrl)}</p>
  </div>
  <section class="page-head">
    <div class="container page-head-inner">
      <div>
        <p class="kicker">${esc(t.orderPageKicker)}</p>
        <h1 class="page-title">${esc(t.orderPageH1)}</h1>
        <p class="page-sub">${esc(t.orderPageSub)}</p>
      </div>
      <div class="page-head-actions no-print">
        <button class="btn btn-primary" type="button" data-print>${esc(t.orderPrint)}</button>
        <a class="btn btn-ghost" href="${root}${PAGE_PATH.record[lang]}">${esc(t.orderBack)}</a>
      </div>
    </div>
  </section>

  <section class="order-body">
    <div class="container order-grid">
      <aside class="order-aside no-print">
        <div class="callout callout-note reveal">
          <p class="callout-title">${esc(orderNoteTitle)}</p>
          <p>${esc(orderNoteBody)}</p>
        </div>
        <nav class="order-toc" aria-label="${esc(t.orderMapTitle)}">
          <p class="order-toc-head">${esc(t.orderMapKicker)}</p>
          <ul>
            <li><a class="link" href="#dpco-25">DPCO, 2013 · Paragraph 25</a></li>
            <li><a class="link" href="#direction-1">Direction 1 · ${esc(t.nav.licence)}, ${esc(t.nav.pharmacists)}, ${esc(t.nav.stock)}</a></li>
            <li><a class="link" href="#direction-2">Direction 2 · Regular updates</a></li>
            <li><a class="link" href="#direction-3">Direction 3 · ${esc(t.nav.prices)}</a></li>
            <li><a class="link" href="#direction-4">Direction 4 · ${esc(t.nav.poster)}</a></li>
          </ul>
        </nav>
      </aside>

      <div class="order-main">
        <section class="transcript reveal" aria-labelledby="transcript-label">
          <header class="transcript-head no-print">
            <p class="kicker">${esc(t.orderTranscriptLabel)}</p>
            <p class="transcript-note">${esc(t.orderTranscriptNote)}</p>
          </header>
          <div class="transcript-paper"${lang === "hi" ? ' lang="en"' : ""}>
            ${orderTranscriptHtml()}
          </div>
        </section>
      </div>
    </div>
  </section>

  <section class="section order-map no-print" aria-labelledby="map-title">
    <div class="container">
      <header class="section-head reveal">
        <p class="kicker">${esc(t.orderMapKicker)}</p>
        <h2 id="map-title">${esc(t.orderMapTitle)}</h2>
        <p class="section-intro">${esc(t.orderMapIntro)}</p>
      </header>
      <div class="table-scroll">
        <table class="table map-table">
          <caption class="sr-only">${esc(t.orderMapTitle)}</caption>
          <thead>
            <tr><th scope="col">${esc(t.orderMapColOrder)}</th><th scope="col">${esc(t.orderMapColWhere)}</th></tr>
          </thead>
          <tbody>
          ${mapRows}
          </tbody>
        </table>
      </div>
      <p class="demo-note">${esc(t.orderFooterNote)}</p>
    </div>
  </section>
</main>`;
}

/* ----------------------------------------------------------- poster page */

function posterArticle(root) {
  const en = T.en;
  const hi = T.hi;
  const licences = D.licence.numbers
    .map((n) => `<li><span class="poster-lic-form">${esc(n.form)}</span><span class="poster-lic-no">${esc(n.number)}</span></li>`)
    .join("\n        ");
  return `<article class="poster" id="counter-poster" aria-label="Counter poster for ${esc(D.licence.pharmacyName)}">
  <header class="poster-head">
    <div class="poster-brand">
      <p class="poster-kicker">Public record · <span lang="hi">सार्वजनिक रिकॉर्ड</span></p>
      <p class="poster-name">${esc(D.licence.pharmacyName)}</p>
      <p class="poster-loc">Gomti Nagar, Lucknow · Uttar Pradesh 226010</p>
    </div>
    <div class="poster-stamp">
      <span>Demonstration record</span>
      <span lang="hi">प्रदर्शन रिकॉर्ड</span>
      <span class="poster-stamp-sub">Sample data · नमूना डेटा</span>
    </div>
  </header>
  <div class="poster-double-rule" aria-hidden="true"></div>
  <section class="poster-hero">
    <h1 class="poster-headline">Know your medicines<span class="poster-headline-dot">.</span></h1>
    <p class="poster-headline-hi" lang="hi">अपनी दवाइयाँ जानिए।</p>
    <p class="poster-sub">What this pharmacy must publish — and how to check it.</p>
    <p class="poster-sub-hi" lang="hi">यह फार्मेसी क्या प्रकाशित करती है — और उसे कैसे देखें।</p>
  </section>
  <section class="poster-main">
    <div class="poster-main-left">
      <p class="poster-label">Read the full public record · <span lang="hi">पूरा सार्वजनिक रिकॉर्ड पढ़ें</span></p>
      <p class="poster-url" aria-label="${esc(D.site.canonicalRecordUrl)}"><span>https://subham460.github.io</span><span>/design3/pharmacy/</span></p>
      <p class="poster-url-note">No login. No app. Open in any browser.<br><span lang="hi">लॉगिन नहीं। ऐप नहीं। किसी भी ब्राउज़र में खोलें।</span></p>
      <p class="poster-label poster-label-checks">What you can check · <span lang="hi">आप क्या देख सकते हैं</span></p>
      <ol class="poster-checks">
        <li><span class="poster-check-no">01</span><span><strong>Licence holder, premises &amp; Forms 20, 21, 20F</strong><span class="poster-hi" lang="hi">लाइसेंस धारक, परिसर और फॉर्म 20, 21, 20F</span></span></li>
        <li><span class="poster-check-no">02</span><span><strong>Appointed pharmacists &amp; council registrations</strong><span class="poster-hi" lang="hi">नियुक्त फार्मासिस्ट और परिषद पंजीकरण</span></span></li>
        <li><span class="poster-check-no">03</span><span><strong>Weekly stock, updated every Monday</strong><span class="poster-hi" lang="hi">साप्ताहिक स्टॉक, हर सोमवार अद्यतन</span></span></li>
        <li><span class="poster-check-no">04</span><span><strong>Hospital price list: manufacturer, brand, generic, PTR &amp; PTC</strong><span class="poster-hi" lang="hi">अस्पताल मूल्य सूची: निर्माता, ब्रांड, जेनेरिक, PTR और PTC</span></span></li>
      </ol>
    </div>
    <div class="poster-qr">
      <div class="poster-qr-frame">
        <img src="${root}assets/img/qr-pharmacy.svg" width="480" height="480" alt="QR code linking to the public record at ${esc(D.site.canonicalRecordUrl)}">
      </div>
      <p class="poster-qr-cap">Scan with your phone camera</p>
      <p class="poster-qr-cap poster-hi" lang="hi">फोन के कैमरे से स्कैन करें</p>
    </div>
  </section>
  <section class="poster-details">
    <div class="poster-col poster-col-lic">
      <p class="poster-label">Licence numbers · <span lang="hi">लाइसेंस नंबर</span></p>
      <ul class="poster-licences">
        ${licences}
      </ul>
    </div>
    <div class="poster-col poster-col-address">
      <p class="poster-label">Licensed premises · <span lang="hi">लाइसेंस प्राप्त परिसर</span></p>
      <p class="poster-address">${D.licence.addressLines.map(esc).join(" ")}</p>
    </div>
    <div class="poster-col poster-col-contact">
      <p class="poster-label">Corrections &amp; stock confirmation · <span lang="hi">सुधार और स्टॉक की पुष्टि</span></p>
      <p class="poster-phone">${esc(D.corrections.phoneDisplay)}</p>
      <p class="poster-hours">Monday–Saturday · 9:00 am – 6:00 pm</p>
      <p class="poster-hours" lang="hi">सोमवार–शनिवार · सुबह 9:00 – शाम 6:00</p>
      <p class="poster-contact-note">Call to confirm stock before travelling, or to report a wrong detail.<br><span lang="hi">यात्रा से पहले स्टॉक की पुष्टि करें, या गलत विवरण की सूचना दें।</span></p>
    </div>
  </section>
  <section class="poster-update" aria-label="Update dates">
    <p><span class="poster-update-k">Last updated · <span lang="hi">अंतिम बार अपडेट</span></span><span class="poster-update-v">${esc(longDate(D.stock.lastUpdated, "en"))}</span></p>
    <p><span class="poster-update-k">Next update · <span lang="hi">अगला अपडेट</span></span><span class="poster-update-v">${esc(longDate(D.stock.nextRefresh, "en"))}</span></p>
    <p><span class="poster-update-k">Effective · <span lang="hi">प्रभावी</span></span><span class="poster-update-v">${esc(shortDate(D.prices.effectiveDate, "en"))}</span></p>
  </section>
  <footer class="poster-foot">
    <p class="poster-legal"><strong>Demonstration record · Fictional pharmacy · Sample data.</strong> Not affiliated with the Government of Uttar Pradesh. <span lang="hi">प्रदर्शन रिकॉर्ड · काल्पनिक फार्मेसी · नमूना डेटा। उत्तर प्रदेश सरकार से कोई संबंध नहीं।</span></p>
    <p class="poster-version">Effective ${esc(shortDate(D.prices.effectiveDate, "en"))} · v${esc(D.meta.version)}<br><span lang="hi">प्रभावी ${esc(shortDate(D.prices.effectiveDate, "hi"))}</span></p>
  </footer>
</article>`;
}

function posterMain(lang, root) {
  const t = T[lang];
  return `<main id="main" tabindex="-1" class="poster-page">
  <div class="poster-toolbar no-print">
    <div class="container poster-toolbar-inner">
      <div class="poster-toolbar-copy">
        <p class="kicker">${esc(t.posterToolbarKicker)}</p>
        <p class="poster-toolbar-title">${esc(t.posterToolbarTitle)}</p>
        <p class="poster-toolbar-note">${esc(t.posterToolbarNote)}</p>
      </div>
      <div class="poster-toolbar-actions">
        <button class="btn btn-primary" type="button" data-print>${esc(t.posterBtnPrint)}</button>
        <a class="btn btn-secondary" href="${root}assets/downloads/awadh-counter-poster-a4.pdf" type="application/pdf">${esc(t.posterBtnPdf)}</a>
        <a class="btn btn-ghost" href="${root}${PAGE_PATH.record[lang]}">${esc(t.orderBack)}</a>
      </div>
    </div>
  </div>
  <div class="poster-stage">
    ${posterArticle(root)}
  </div>
  <div class="poster-footnote no-print">
    <div class="container">
      <div class="poster-footnote-row">
        <p>${esc(lang === "hi" ? t.posterAlt : T.hi.posterAlt)}</p>
        <div class="poster-footnote-links">
          <a class="link" href="${root}assets/img/qr-pharmacy.png" download>${esc(t.posterQrPng)}</a>
          <span aria-hidden="true">·</span>
          <a class="link" href="${root}assets/img/qr-pharmacy.svg" download>${esc(t.posterQrSvg)}</a>
          <span aria-hidden="true">·</span>
          <a class="link" href="${root}${PAGE_PATH.poster[lang === "en" ? "hi" : "en"]}" hreflang="${lang === "en" ? "hi" : "en"}">${lang === "en" ? "हिंदी पृष्ठ" : "English page"}</a>
        </div>
      </div>
    </div>
  </div>
</main>`;
}

/* ----------------------------------------------------------- root + 404 */

function rootRedirect() {
  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Awadh Hospital Pharmacy — Public Record</title>
  <meta name="description" content="Public pharmacy record of Awadh Hospital Pharmacy, Gomti Nagar, Lucknow: licence, pharmacists, weekly stock and hospital price list.">
  <meta http-equiv="refresh" content="0; url=pharmacy/">
  <link rel="canonical" href="${esc(absUrl("record", "en"))}">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <style>
    body { margin: 0; background: #f6f0e4; color: #231c14; font-family: Georgia, serif; display: grid; place-items: center; min-height: 100vh; text-align: center; }
    a { color: #8a2a1c; }
  </style>
</head>
<body>
  <main>
    <p>Opening the public record of Awadh Hospital Pharmacy…</p>
    <p><a href="pharmacy/">Continue to the public record</a></p>
  </main>
  <script>location.replace("pharmacy/");</script>
</body>
</html>
`;
}

function notFoundPage() {
  const t = T.en;
  /* Self-contained on purpose: a 404 can be served at any URL depth, so this page
   * uses inline Warm Editorial colours and an absolute canonical link instead of
   * shared stylesheets or relative asset paths. */
  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.notFoundTitle)} | ${pageTitleSuffix("en")}</title>
  <meta name="description" content="${esc(t.notFoundText)}">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#f6f0e4">
  <meta name="robots" content="noindex">
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 32px 20px;
      background: #f6f0e4;
      color: #231c14;
      font-family: "Source Serif 4", Georgia, "Times New Roman", serif;
      font-size: 18px;
      line-height: 1.6;
    }
    main { width: 100%; max-width: 560px; }
    .kicker {
      margin: 0 0 12px;
      font-family: "DM Mono", ui-monospace, Menlo, Consolas, monospace;
      font-size: 12px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #8a2a1c;
    }
    h1 {
      margin: 0 0 16px;
      font-family: Fraunces, Georgia, "Times New Roman", serif;
      font-size: clamp(34px, 8vw, 48px);
      line-height: 1.05;
      letter-spacing: -0.02em;
      font-weight: 600;
    }
    p { margin: 0 0 24px; }
    a.btn {
      display: inline-block;
      padding: 12px 22px;
      border-radius: 999px;
      background: #8a2a1c;
      color: #fffaf0;
      font-family: "DM Mono", ui-monospace, Menlo, Consolas, monospace;
      font-size: 13px;
      letter-spacing: 0.06em;
      text-decoration: none;
    }
    a.btn:hover { background: #5a1d12; }
    a.btn:focus-visible { outline: 3px solid #b3261e; outline-offset: 3px; }
    .alt { margin: 18px 0 0; font-size: 15px; }
    .alt a { color: #8a2a1c; text-underline-offset: 3px; }
    .foot {
      margin: 36px 0 0;
      padding-top: 16px;
      border-top: 1px solid #e7dcc6;
      font-family: "DM Mono", ui-monospace, Menlo, Consolas, monospace;
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #675a47;
    }
  </style>
</head>
<body>
  <main id="main" tabindex="-1">
    <p class="kicker">404 · ${esc(D.licence.pharmacyName)}</p>
    <h1>${esc(t.notFoundTitle)}</h1>
    <p>${esc(t.notFoundText)}</p>
    <p><a class="btn" href="${esc(D.site.canonicalRecordUrl)}">${esc(t.notFoundBtn)}</a></p>
    <p class="alt"><a href="${esc(D.site.canonicalRecordUrl.replace(/pharmacy\/$/, "hi/pharmacy/"))}" hreflang="hi" lang="hi">सार्वजनिक रिकॉर्ड हिंदी में देखें</a></p>
    <p class="foot">Demonstration record · sample data · not affiliated with the Government of Uttar Pradesh</p>
  </main>
</body>
</html>
`;
}

/* --------------------------------------------------------------- writing */

function write(rel, content) {
  const file = path.join(REPO, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log("write", rel, `(${(content.length / 1024).toFixed(1)} kB)`);
}

for (const lang of ["en", "hi"]) {
  const t = T[lang];
  const root = rootFor(lang);

  write(
    PAGE_FILE.record[lang],
    layout({
      lang,
      page: "record",
      root,
      title:
        lang === "hi"
          ? "Awadh Hospital Pharmacy — सार्वजनिक रिकॉर्ड, लखनऊ"
          : "Awadh Hospital Pharmacy — Public Record, Lucknow",
      description:
        lang === "hi"
          ? "Awadh Hospital Pharmacy (अवध हॉस्पिटल फार्मेसी), गोमती नगर, लखनऊ का सार्वजनिक फार्मेसी रिकॉर्ड: लाइसेंस विवरण, नियुक्त फार्मासिस्ट, साप्ताहिक स्टॉक और अस्पताल दवा मूल्य सूची। लॉगिन की आवश्यकता नहीं।"
          : "Public pharmacy record of Awadh Hospital Pharmacy, Gomti Nagar, Lucknow: licence details, appointed pharmacists, weekly stock and the hospital medicine price list. No login required.",
      bodyClass: "record-page",
      main: recordMain(lang, root)
    })
  );

  write(
    PAGE_FILE.order[lang],
    layout({
      lang,
      page: "order",
      root,
      title: t.orderPageTitle,
      description: t.orderPageDesc,
      bodyClass: "order-transcript-page",
      main: orderMain(lang, root)
    })
  );

  write(
    PAGE_FILE.poster[lang],
    layout({
      lang,
      page: "poster",
      root,
      title: t.posterPageTitle,
      description: t.posterPageDesc,
      bodyClass: "poster-body",
      main: posterMain(lang, root)
    })
  );
}

write("index.html", rootRedirect());
write("404.html", notFoundPage());

console.log("Build complete.");
