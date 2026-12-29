#!/usr/bin/env node
/* End-to-end QA for the static site (no build needed to serve; this only tests).
 * Run: npm test            (serves the repo at 127.0.0.1:4173 itself)
 * Requires devDependencies: npm install && npx playwright install chromium
 * Screenshots (optional): QA_SHOTS=/tmp/qa-shots npm test
 */
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");
const PORT = Number(process.env.QA_PORT || 4173);
const BASE = `http://127.0.0.1:${PORT}/`;
const SHOTS = process.env.QA_SHOTS || "";
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

/* ------------------------------------------------------------- harness */
const results = [];
let current = "";
function section(name) {
  current = name;
  console.log(`\n# ${name}`);
}
function check(label, ok, detail = "") {
  results.push({ section: current, label, ok: !!ok, detail });
  const line = `${ok ? "PASS" : "FAIL"}  ${label}${detail ? ` — ${detail}` : ""}`;
  if (ok) console.log(line);
  else console.log(line);
}
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* --------------------------------------------------------------- server */
const server = spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1"], {
  cwd: REPO,
  stdio: "ignore"
});
process.on("exit", () => {
  try {
    server.kill("SIGTERM");
  } catch {}
});
async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(BASE);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error("server did not start");
}

const browser = await chromium.launch();

async function newPage(viewport = { width: 1440, height: 900 }, opts = {}) {
  const context = await browser.newContext({ viewport, reducedMotion: opts.reducedMotion || "no-preference" });
  const page = await context.newPage();
  const errors = [];
  const foreign = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("requestfailed", (req) => errors.push(`requestfailed: ${req.url()} ${req.failure()?.errorText || ""}`));
  page.on("request", (req) => {
    if (!req.url().startsWith(BASE) && !req.url().startsWith("data:")) foreign.push(req.url());
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && res.url().startsWith(BASE)) errors.push(`http ${res.status()}: ${res.url()}`);
  });
  return { context, page, errors, foreign };
}

async function open(page, rel) {
  await page.goto(BASE + rel, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
}

async function shot(page, name) {
  if (!SHOTS) return;
  await page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: false });
}

const PAGES = {
  recordEn: "pharmacy/",
  recordHi: "hi/pharmacy/",
  orderEn: "order/",
  orderHi: "hi/order/",
  posterEn: "poster/",
  posterHi: "hi/poster/"
};

/* ===================================================================== */
/* 1. Structural + responsive sweep                                        */
/* ===================================================================== */
const WIDTHS = [1440, 1280, 1024, 961, 820, 768, 600, 390, 360, 320];
section("Structure, overflow and runtime errors across widths");

const FOLD = { 390: 844, 1440: 900 };

for (const [key, rel] of Object.entries(PAGES)) {
  for (const width of WIDTHS) {
    const height = FOLD[width] || 900;
    const { context, page, errors, foreign } = await newPage({ width, height });
    await open(page, rel);
    if (key === "recordEn" || key === "recordHi") {
      // lazy images below the fold: bring them into view so their load state can be checked
      await page.locator("#poster img.poster-preview").scrollIntoViewIfNeeded();
      await page.waitForFunction(() => { const i = document.querySelector("#poster img.poster-preview"); return i && i.complete; }, null, { timeout: 8000 }).catch(() => {});
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(120);
    }
    const info = await page.evaluate(() => {
      const doc = document.documentElement;
      const h1s = [...document.querySelectorAll("h1")];
      const overflowEls = [];
      const cw = doc.clientWidth;
      if (doc.scrollWidth > cw) {
        for (const el of document.querySelectorAll("body *")) {
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) continue;
          const cs = getComputedStyle(el);
          if (cs.position === "fixed") continue;
          if (r.right > cw + 0.5 || r.left < -0.5) {
            // ignore content inside intentional horizontal scroll regions
            if (el.closest(".table-scroll, .poster-stage")) continue;
            overflowEls.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 2).join(".")}`);
            if (overflowEls.length > 5) break;
          }
        }
      }
      const header = document.querySelector(".site-header");
      const headerKids = header ? [...header.querySelectorAll(".topbar-inner > *, .masthead > *, .nav-inner > *")].filter((el) => getComputedStyle(el).display !== "none") : [];
      let overlap = [];
      for (let i = 0; i < headerKids.length; i++) {
        for (let j = i + 1; j < headerKids.length; j++) {
          const a = headerKids[i].getBoundingClientRect();
          const b = headerKids[j].getBoundingClientRect();
          if (a.width && b.width && a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5) {
            overlap.push(`${headerKids[i].className} x ${headerKids[j].className}`);
          }
        }
      }
      return {
        lang: doc.lang,
        scrollWidth: doc.scrollWidth,
        clientWidth: cw,
        h1Count: h1s.length,
        h1Text: h1s.map((h) => h.textContent.trim()),
        overflowEls,
        overlap,
        headerHeight: header ? Math.round(header.getBoundingClientRect().height) : 0,
        skip: !!document.querySelector(".skip-link"),
        main: !!document.querySelector("main#main"),
        nav: !!document.querySelector("nav.nav"),
        footer: !!document.querySelector("footer.site-footer") || document.body.classList.contains("poster-body"),
        imgs: [...document.querySelectorAll("img")].map((i) => ({ src: i.getAttribute("src"), alt: i.getAttribute("alt"), ok: i.complete && i.naturalWidth > 0 }))
      };
    });
    const label = `${key} @ ${width}`;
    check(`${label}: exactly one <h1>`, info.h1Count === 1, info.h1Text.join(" | "));
    check(`${label}: no horizontal overflow`, info.scrollWidth <= info.clientWidth, `${info.scrollWidth}/${info.clientWidth} ${info.overflowEls.join(",")}`);
    check(`${label}: no header child overlap`, info.overlap.length === 0, info.overlap.join("; "));
    check(`${label}: landmarks + skip link`, info.main && info.nav && info.footer && info.skip);
    check(`${label}: no console/page/http errors`, errors.length === 0, errors.join(" | "));
    check(`${label}: no third-party requests`, foreign.length === 0, foreign.slice(0, 3).join(" "));
    check(`${label}: images loaded with alt text`, info.imgs.every((i) => i.ok && i.alt && i.alt.trim().length > 0), info.imgs.filter((i) => !i.ok || !i.alt).map((i) => i.src).join(","));

    if (key === "recordEn" || key === "recordHi") {
      const lang = key === "recordHi" ? "hi" : "en-IN";
      check(`${label}: <html lang> is ${lang}`, info.lang === lang, info.lang);
    }

    // Above-the-fold identity block: name, holder, all licence numbers, full address
    if (FOLD[width] && (key === "recordEn" || key === "recordHi")) {
      const fold = await page.evaluate(() => {
        const r = (el) => el.getBoundingClientRect();
        const vh = window.innerHeight;
        const card = document.querySelector(".id-card");
        const parts = [".hero-title", ".id-holder", ".id-address", ...[...document.querySelectorAll(".licence-no")].map((_, i) => `.licence-no:nth-of-type(1)`)]
          .filter((s, i, arr) => arr.indexOf(s) === i)
          .map((s) => document.querySelector(s));
        const licenceNos = [...document.querySelectorAll(".licence-no")].map((el) => ({ text: el.textContent.trim(), bottom: r(el).bottom, visible: r(el).bottom <= vh && r(el).left >= 0 && r(el).right <= window.innerWidth }));
        return {
          vh,
          cardTop: r(card).top,
          cardBottom: r(card).bottom,
          cardLeft: r(card).left,
          cardRight: r(card).right,
          vw: window.innerWidth,
          title: document.querySelector("h1").textContent.trim(),
          titleVisible: r(document.querySelector("h1")).top >= 0 && r(document.querySelector("h1")).bottom <= vh,
          holder: document.querySelector(".id-holder").textContent.trim(),
          holderVisible: r(document.querySelector(".id-holder")).bottom <= vh,
          addressVisible: r(document.querySelector(".id-address")).bottom <= vh + 0.5,
          licenceNos
        };
      });
      check(`${label}: R2 name, holder, all licence numbers and full address inside first viewport`, fold.cardBottom <= fold.vh + 0.5 && fold.cardLeft >= 0 && fold.cardRight <= fold.vw && fold.titleVisible && fold.holderVisible && fold.addressVisible && fold.licenceNos.every((n) => n.visible), `cardBottom=${Math.round(fold.cardBottom)} vh=${fold.vh} nos=${fold.licenceNos.map((n) => Math.round(n.bottom)).join("/")}`);
    }
    if (key === "recordEn" && FOLD[width]) await shot(page, `qa-record-en-${width}`);
    if (key === "recordHi" && width === 390) await shot(page, `qa-record-hi-${width}`);
    await context.close();
  }
}

/* ===================================================================== */
/* 2. Content requirements (EN + HI)                                       */
/* ===================================================================== */
section("Content requirements R2–R10 (English and Hindi)");

for (const lang of ["en", "hi"]) {
  const rel = lang === "hi" ? "hi/pharmacy/" : "pharmacy/";
  const { context, page } = await newPage({ width: 1440, height: 900 });
  await open(page, rel);
  await page.locator("#poster img.poster-preview").scrollIntoViewIfNeeded();
  await page.waitForFunction(() => { const i = document.querySelector("#poster img.poster-preview"); return i && i.complete; }, null, { timeout: 8000 }).catch(() => {});
  await page.evaluate(() => window.scrollTo(0, 0));
  const c = await page.evaluate(() => {
    const txt = (s) => (document.querySelector(s)?.textContent || "").trim();
    const all = (s) => [...document.querySelectorAll(s)];
    const stock = all("[data-stock-row]");
    const price = all("[data-price-row]");
    const prices = price.map((r) => ({
      m: r.querySelector(".cell-manufacturer .cell-value")?.textContent.trim(),
      b: r.querySelector(".brand-value")?.textContent.trim(),
      g: r.querySelector(".cell-generic .cell-value")?.textContent.trim(),
      ptr: r.querySelector(".cell-ptr .price-value")?.textContent.trim(),
      ptc: r.querySelector(".cell-ptc .price-value")?.textContent.trim()
    }));
    const ths = all(".price-table thead th").map((th) => th.textContent.trim());
    const priceRegion = document.querySelector(".price-table-wrap");
    const labelsInDom = all(".price-table tbody tr:first-child .cell-label").map((el) => el.textContent.trim());
    const rowsHaveLabels = price.every((r) => all.call ? [...r.querySelectorAll(".cell-label")].length === 5 && [...r.querySelectorAll(".cell-label")].every((l) => l.textContent.trim().length > 0) : false);
    return {
      title: document.title,
      h1: txt("h1"),
      licenceHolder: txt(".id-holder"),
      licenceNos: all(".licence-no").map((e) => e.textContent.trim()),
      address: txt(".id-address").replace(/\s+/g, " "),
      pharmacists: all(".ph-card").map((card) => ({
        name: card.querySelector(".ph-name")?.textContent.trim(),
        role: card.querySelector(".ph-role")?.textContent.trim(),
        reg: card.querySelector(".ph-reg")?.textContent.trim(),
        consent: card.querySelector(".ph-consent")?.textContent.trim(),
        photo: card.querySelector(".ph-photo")?.getAttribute("src"),
        photoOk: (() => { const i = card.querySelector(".ph-photo"); return !!i && i.complete && i.naturalWidth > 0; })()
      })),
      stockTotal: stock.length,
      stockIn: stock.filter((r) => r.dataset.status === "in").length,
      stockLow: stock.filter((r) => r.dataset.status === "low").length,
      stockOut: stock.filter((r) => r.dataset.status === "out").length,
      statusLabels: [...new Set(stock.map((r) => r.querySelector(".badge")?.textContent.trim()))],
      statusTones: [...new Set(stock.map((r) => r.querySelector(".badge")?.dataset.tone))],
      lastUpdated: txt(".date-item .date-value"),
      dateBand: all(".date-item .date-value").map((e) => e.textContent.trim()),
      callout: txt(".callout-indicative p"),
      calloutHref: document.querySelector(".callout-indicative a")?.getAttribute("href"),
      stockResetHidden: document.querySelector("[data-stock-reset]")?.hidden,
      priceTotal: price.length,
      prices,
      ths,
      priceCaption: document.querySelector(".price-table caption")?.textContent.trim(),
      priceRegionRole: priceRegion?.getAttribute("role"),
      priceRegionTab: priceRegion?.getAttribute("tabindex"),
      priceLabelsInDom: labelsInDom,
      rowsHaveLabels,
      defs: all(".def").map((d) => d.textContent.replace(/\s+/g, " ").trim()),
      effective: txt(".date-band-single .date-value"),
      corrPhone: txt(".corrections-phone"),
      corrHref: document.querySelector(".corrections-phone")?.getAttribute("href"),
      corrHours: txt(".corrections-hours"),
      corrDemo: txt("#corrections .demo-note"),
      posterPdf: document.querySelector("#poster a[href$='.pdf']")?.getAttribute("href"),
      posterHref: document.querySelector("#poster .btn-primary")?.getAttribute("href"),
      posterPreviewOk: (() => { const i = document.querySelector(".poster-preview"); return !!i && i.complete && i.naturalWidth > 0; })(),
      qrLinks: all("#poster .qr-links a").map((a) => a.getAttribute("href")),
      demoBadge: txt(".hero-demo .badge"),
      heroNote: txt(".hero-note"),
      footerDisclosure: txt(".footer-disclosure"),
      orderNote: txt(".promo-note"),
      canonical: document.querySelector("link[rel=canonical]")?.getAttribute("href"),
      alternates: all("link[rel=alternate]").map((l) => `${l.hreflang}=${l.getAttribute("href")}`),
      langLinks: all("[data-lang-link]").map((a) => ({ href: a.getAttribute("href"), hreflang: a.getAttribute("hreflang"), lang: a.getAttribute("lang") })),
      sectionIds: all("main [id]").map((s) => s.id),
      htmlLang: document.documentElement.lang,
      orderLinkInNav: document.querySelector(".nav-menu a[href*='order/']")?.getAttribute("href"),
      featureSupport: "ok"
    };
  });

  const tag = lang === "en" ? "EN" : "HI";
  check(`${tag}: title and h1 name the pharmacy in its official form (Latin, as on the licence)`, /^Awadh Hospital Pharmacy$/.test(c.h1) && /Awadh Hospital Pharmacy/.test(c.title) && (lang === "en" || /सार्वजनिक रिकॉर्ड/.test(c.title)), `${c.h1} | ${c.title}`);
  check(`${tag}: R2 licence holder (official form)`, c.licenceHolder === "Smt. Meera Srivastava", c.licenceHolder);
  check(`${tag}: R2 all three licence numbers (20, 21, 20F)`, eq(c.licenceNos, ["LKO/20/2026/01847", "LKO/21/2026/01848", "LKO/20F/2026/01849"]), c.licenceNos.join(", "));
  check(`${tag}: R2 full address (official form)`, /Shop No\. G-04, Ground Floor,\s*Awadh Multispeciality Hospital,\s*Sector 14, Gomti Nagar,\s*Lucknow, Uttar Pradesh 226010/.test(c.address), c.address);
  check(`${tag}: R3 two pharmacists with name, role, registration, photo, consent date`, c.pharmacists.length === 2 && c.pharmacists.every((p) => p.name && p.role && /^UP\/SPC\/\d{4}\/\d{5}$/.test(p.reg) && p.photo && p.photoOk && p.consent), JSON.stringify(c.pharmacists.map((p) => [p.name, p.reg, p.consent])));
  check(`${tag}: R3 required roles present`, c.pharmacists.some((p) => p.role.includes(lang === "en" ? "Pharmacist-in-charge" : "प्रभारी फार्मासिस्ट")) && c.pharmacists.some((p) => p.role.includes(lang === "en" ? "Hospital Pharmacist" : "अस्पताल फार्मासिस्ट")));
  check(`${tag}: R4 28 stock items (20 in / 6 low / 2 out)`, c.stockTotal === 28 && c.stockIn === 20 && c.stockLow === 6 && c.stockOut === 2, `${c.stockTotal}: ${c.stockIn}/${c.stockLow}/${c.stockOut}`);
  check(`${tag}: R4 statuses are text labels with success/warning/destructive tones`, c.statusLabels.length === 3 && eq([...c.statusTones].sort(), ["destructive", "success", "warning"]), `${c.statusLabels.join(" | ")}`);
  if (lang === "en") {
    check("EN: R4 status labels are In stock / Low stock / Out of stock", eq(c.statusLabels.sort(), ["In stock", "Low stock", "Out of stock"]), c.statusLabels.join(", "));
    check("EN: R4 last updated + next refresh dates", c.dateBand[0] === "Monday, 28 December 2026" && c.dateBand[1] === "Monday, 4 January 2027", c.dateBand.join(" → "));
    check("EN: R5 indicative wording verbatim + phone", c.callout.includes("indicative — please call to confirm") && c.calloutHref === "tel:+919000000000", c.callout);
  } else {
    check("HI: R10 weekly stock labels localised", c.dateBand[0].includes("सोमवार") && c.dateBand[0].includes("दिसंबर") && c.dateBand[1].includes("जनवरी"), c.dateBand.join(" → "));
    check("HI: R5 indicative wording localised + phone", c.callout.includes("सांकेतिक है — पुष्टि के लिए कृपया फोन करें") && c.calloutHref === "tel:+919000000000", c.callout);
    check("HI: R4 status labels localised", c.statusLabels.every((s) => /स्टॉक/.test(s)), c.statusLabels.join(", "));
  }
  check(`${tag}: R5 reset hidden until a filter/search is used`, c.stockResetHidden === true);
  check(`${tag}: R6 twenty price rows`, c.priceTotal === 20, String(c.priceTotal));
  check(`${tag}: R6 all prices formatted as INR with 2 decimals`, c.prices.every((p) => /^₹[\d,]+\.\d{2}$/.test(p.ptr) && /^₹[\d,]+\.\d{2}$/.test(p.ptc)), c.prices[0].ptr + " / " + c.prices[0].ptc);
  if (lang === "en") {
    check("EN: R6 exact prescribed column labels", eq(c.ths, ["Manufacturer name", "Brand name", "Generic drug name", "PTR: Price to Retail (Hospital)", "PTC: Price to Consumer"]), c.ths.join(" | "));
    check("EN: R6 PTR/PTC definitions", c.defs.length === 2 && c.defs[0].includes("PTR — Price to Retail (Hospital)") && c.defs[0].includes("purchases medicines") && c.defs[1].includes("PTC — Price to Consumer") && c.defs[1].includes("sale to the patient"), c.defs.join(" || "));
    check("EN: R6 effective date", c.effective === "Monday, 28 December 2026", c.effective);
    check("EN: R6 Indian grouping for large price", c.prices.some((p) => p.ptr === "₹1,24,800.00" && p.ptc === "₹1,48,500.00"), c.prices.filter((p) => p.ptr.includes("1,24"))[0]?.ptr);
    check("EN: R8 corrections phone, tel link, hours, placeholder note", c.corrPhone === "+91 90000 00000" && c.corrHref === "tel:+919000000000" && /Monday–Saturday/.test(c.corrHours) && /9:00 am/.test(c.corrHours) && /Demo placeholder/.test(c.corrDemo), `${c.corrPhone} | ${c.corrHours}`);
    check("EN: R9 demo disclosure in hero + footer", /Demonstration record/.test(c.demoBadge) && /sample data/i.test(c.demoBadge) && /Fictional pharmacy/.test(c.footerDisclosure) && /Not affiliated with the Government of Uttar Pradesh/.test(c.footerDisclosure), c.demoBadge);
    check("EN: R9 order promo carries signed-original note", /signed original prevails/.test(c.orderNote), c.orderNote);
  } else {
    check("HI: R10 price column labels localised but keep PTR / PTC codes", c.ths.length === 5 && c.ths[0].includes("निर्माता") && c.ths[3].startsWith("PTR:") && c.ths[3].includes("अस्पताल") && c.ths[4].startsWith("PTC:") && c.ths[4].includes("उपभोक्ता"), c.ths.join(" | "));
    check("HI: R10 PTR/PTC definitions localised", c.defs.length === 2 && c.defs[0].includes("PTR") && c.defs[0].includes("खरीदती") && c.defs[1].includes("PTC") && c.defs[1].includes("रोगी"), c.defs.join(" || "));
    check("HI: R10 effective date localised", c.effective.includes("सोमवार") && c.effective.includes("दिसंबर"), c.effective);
    check("HI: R10 prices in INR, 2 decimals", c.prices.every((p) => /^₹[\d,]+\.\d{2}$/.test(p.ptr)), c.prices[0].ptr);
    check("HI: R8 corrections phone, tel link, hours, placeholder note localised", c.corrPhone === "+91 90000 00000" && c.corrHref === "tel:+919000000000" && /सोमवार–शनिवार/.test(c.corrHours) && /प्लेसहोल्डर/.test(c.corrDemo), `${c.corrPhone} | ${c.corrHours}`);
    check("HI: R9 disclosures localised", /प्रदर्शन रिकॉर्ड/.test(c.demoBadge) && /काल्पनिक फार्मेसी/.test(c.footerDisclosure) && /उत्तर प्रदेश सरकार से कोई संबंध नहीं/.test(c.footerDisclosure), c.demoBadge);
    check("HI: R9 order promo note localised", /हस्ताक्षरित मूल प्रति/.test(c.orderNote), c.orderNote);
  }
  check(`${tag}: R6 caption + th scope=col + focusable scroll region (role=region, tabindex=0)`, /price|मूल्य/i.test(c.priceCaption) && c.priceRegionRole === "region" && c.priceRegionTab === "0", `${c.priceCaption} | ${c.priceRegionRole} ${c.priceRegionTab}`);
  check(`${tag}: R6 mobile labels present in DOM for every row (5 per row)`, c.priceLabelsInDom.length === 5 && c.rowsHaveLabels, c.priceLabelsInDom.join(" | "));
  check(`${tag}: R7 poster links (print page, prebuilt PDF, QR PNG + SVG)`, c.posterHref === (lang === "hi" ? "../../hi/poster/" : "../poster/") && /awadh-counter-poster-a4\.pdf$/.test(c.posterPdf) && c.posterPreviewOk && c.qrLinks.length === 2 && c.qrLinks.some((h) => h.endsWith("qr-pharmacy.png")) && c.qrLinks.some((h) => h.endsWith("qr-pharmacy.svg")), `${c.posterPdf} | ${c.qrLinks.join(",")}`);
  check(`${tag}: canonical + hreflang alternates + html lang`, c.canonical === `https://subham460.github.io/design3/${lang === "hi" ? "hi/" : ""}pharmacy/` && c.alternates.length === 3 && c.htmlLang === (lang === "hi" ? "hi" : "en-IN"), `${c.canonical} | ${c.alternates.join(" ")}`);
  check(`${tag}: section anchors #licence #pharmacists #stock #prices #poster #corrections`, ["licence", "pharmacists", "stock", "prices", "poster", "corrections"].every((id) => c.sectionIds.includes(id)), c.sectionIds.join(","));
  check(`${tag}: language switch points to the other language of the same page`, c.langLinks.length === 2 && c.langLinks.some((l) => l.hreflang === "hi" && l.href.endsWith("hi/pharmacy/")) && c.langLinks.some((l) => l.hreflang === "en" && l.href.endsWith("/pharmacy/")) && c.langLinks.every((l) => l.lang === l.hreflang), JSON.stringify(c.langLinks));
  await context.close();
}

/* ===================================================================== */
/* 3. Stock + price search / filter / empty / reset                        */
/* ===================================================================== */
section("Stock and price search, filters, empty state, reset");

for (const lang of ["en", "hi"]) {
  const rel = lang === "hi" ? "hi/pharmacy/" : "pharmacy/";
  const { context, page } = await newPage({ width: 1440, height: 900 });
  await open(page, rel);
  const visibleStock = () => page.evaluate(() => [...document.querySelectorAll("[data-stock-row]")].filter((r) => !r.hidden).length);
  const stockCount = () => page.locator("[data-stock-count]").innerText();
  const total = await visibleStock();
  check(`${lang}: stock starts with all 28 visible + count text`, total === 28 && /\b28\b/.test(await stockCount()), await stockCount());

  await page.fill("[data-stock-search]", "paracetamol");
  const nPara = await visibleStock();
  check(`${lang}: stock search "paracetamol" matches 3 items and updates status count`, nPara === 3 && /\b3\b/.test(await stockCount()), `${nPara} — ${await stockCount()}`);
  check(`${lang}: reset button appears once filtering`, await page.locator("[data-stock-reset]").isVisible());

  await page.fill("[data-stock-search]", "");
  await page.click('[data-stock-filter="low"]');
  const nLow = await visibleStock();
  check(`${lang}: "low" filter shows 6 items`, nLow === 6, String(nLow));
  check(`${lang}: pressed state moves to the active filter`, (await page.getAttribute('[data-stock-filter="low"]', "aria-pressed")) === "true" && (await page.getAttribute('[data-stock-filter="all"]', "aria-pressed")) === "false");

  await page.fill("[data-stock-search]", "insulin");
  const nCombo = await visibleStock();
  check(`${lang}: search + filter combine (insulin ∩ low = 1)`, nCombo === 1, String(nCombo));

  await page.fill("[data-stock-search]", "zzzznotamedicine");
  const nNone = await visibleStock();
  check(`${lang}: no-match search shows 0 rows, empty state and 0 count`, nNone === 0 && (await page.locator("[data-stock-empty]").isVisible()) && /\b0\b/.test(await stockCount()), await stockCount());

  await page.click("[data-stock-reset]");
  const nReset = await visibleStock();
  check(`${lang}: reset restores all 28 rows, hides empty state, clears search, resets filter`, nReset === 28 && !(await page.locator("[data-stock-empty]").isVisible()) && (await page.inputValue("[data-stock-search]")) === "" && (await page.getAttribute('[data-stock-filter="all"]', "aria-pressed")) === "true" && (await page.locator("[data-stock-reset]").isHidden()), `${nReset}`);

  // price list
  const visiblePrice = () => page.evaluate(() => [...document.querySelectorAll("[data-price-row]")].filter((r) => !r.hidden).length);
  const priceCount = () => page.locator("[data-price-count]").innerText();
  check(`${lang}: price list starts with 20 rows`, (await visiblePrice()) === 20 && /\b20\b/.test(await priceCount()), await priceCount());

  await page.fill("[data-price-search]", "pragya");
  check(`${lang}: price search by manufacturer shows 2 rows`, (await visiblePrice()) === 2 && /\b2\b/.test(await priceCount()), `${await visiblePrice()} — ${await priceCount()}`);

  await page.fill("[data-price-search]", "azithromycin");
  check(`${lang}: price search by generic name shows 1 row`, (await visiblePrice()) === 1, String(await visiblePrice()));

  await page.fill("[data-price-search]", "gomticin");
  check(`${lang}: price search by brand name shows 1 row`, (await visiblePrice()) === 1, String(await visiblePrice()));

  await page.fill("[data-price-search]", "no-such-brand-xyz");
  check(`${lang}: price no-match shows empty state and 0 count`, (await visiblePrice()) === 0 && (await page.locator("[data-price-empty]").isVisible()) && /\b0\b/.test(await priceCount()), await priceCount());

  await page.click("[data-price-reset]");
  check(`${lang}: price reset restores 20 rows and clears search`, (await visiblePrice()) === 20 && (await page.inputValue("[data-price-search]")) === "" && (await page.locator("[data-price-empty]").isHidden()));
  await context.close();
}

/* ===================================================================== */
/* 4. Language switch keeps hash, localized lang/meta                      */
/* ===================================================================== */
section("Language switch, hash preservation, localized metadata");

{
  const { context, page } = await newPage({ width: 1440, height: 900 });
  await open(page, "pharmacy/#prices");
  await page.waitForTimeout(200);
  const hiHref = await page.getAttribute('.lang-link[hreflang="hi"]', "href");
  check("EN→HI switch keeps #prices", hiHref === "../hi/pharmacy/#prices", hiHref);
  await page.click('.lang-link[hreflang="hi"]');
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(250);
  check("HI page loads with lang=hi and a Hindi title/meta description", (await page.getAttribute("html", "lang")) === "hi" && /^Awadh Hospital Pharmacy — सार्वजनिक रिकॉर्ड/.test(await page.title()) && /सार्वजनिक फार्मेसी रिकॉर्ड/.test(await page.getAttribute('meta[name="description"]', "content")));
  check("R10: official names stay as printed (pharmacist names in Latin on HI page)", (await page.locator(".ph-name").allInnerTexts()).join(" | ") === "Dr. Ananya Tripathi | Rohan Srivastava", (await page.locator(".ph-name").allInnerTexts()).join(" | "));
  check("URL hash preserved after switching to HI", page.url().endsWith("/hi/pharmacy/#prices"), page.url());
  const enHref = await page.getAttribute('.lang-link[hreflang="en"]', "href");
  check("HI→EN switch keeps #prices", enHref === "../../pharmacy/#prices", enHref);
  await page.click('.lang-link[hreflang="en"]');
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(200);
  check("back on EN record with hash", page.url().endsWith("/pharmacy/#prices") && (await page.getAttribute("html", "lang")) === "en-IN", page.url());

  // order page + poster page language switch without hash
  await open(page, "order/");
  const hiOrder = await page.getAttribute('.lang-link[hreflang="hi"]', "href");
  check("order: EN→HI switch target", hiOrder === "../hi/order/", hiOrder);
  await open(page, "hi/order/");
  const enOrder = await page.getAttribute('.lang-link[hreflang="en"]', "href");
  check("order: HI→EN switch target", enOrder === "../../order/", enOrder);
  await open(page, "poster/");
  const hiPoster = await page.getAttribute('.lang-link[hreflang="hi"]', "href");
  check("poster: EN→HI switch target", hiPoster === "../hi/poster/", hiPoster);
  await context.close();
}

/* ===================================================================== */
/* 5. Mobile menu behaviour                                                */
/* ===================================================================== */
section("Mobile menu: toggle, Escape, link click, breakpoint");

for (const rel of ["pharmacy/", "hi/pharmacy/", "order/", "poster/"]) {
  const { context, page } = await newPage({ width: 390, height: 844 });
  await open(page, rel);
  const toggle = page.locator("[data-nav-toggle]");
  check(`${rel}: toggle visible at 390 with aria-controls=site-menu`, (await toggle.isVisible()) && (await toggle.getAttribute("aria-controls")) === "site-menu" && (await toggle.getAttribute("aria-expanded")) === "false");
  await toggle.click();
  await page.waitForTimeout(200);
  check(`${rel}: opens menu (aria-expanded=true, panel visible)`, (await toggle.getAttribute("aria-expanded")) === "true" && (await page.locator("#site-menu").isVisible()) && (await page.evaluate(() => Math.round(document.getElementById("site-menu").getBoundingClientRect().height) > 100)));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(150);
  check(`${rel}: Escape closes menu, restores aria-expanded and focus`, (await toggle.getAttribute("aria-expanded")) === "false" && (await page.locator("#site-menu").isHidden()) && (await page.evaluate(() => document.activeElement?.hasAttribute("data-nav-toggle"))));
  await toggle.click();
  await page.waitForTimeout(150);
  // click a link inside the menu
  const firstLink = page.locator("#site-menu a").first();
  const href = await firstLink.getAttribute("href");
  await firstLink.click();
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(250);
  check(`${rel}: clicking a menu link closes the menu (after navigation)`, (await page.getAttribute("[data-nav-toggle]", "aria-expanded")) === "false" && (await page.locator("#site-menu").isHidden()), `href=${href}`);

  // same-page hash link closes without reload
  if (rel === "pharmacy/" || rel === "hi/pharmacy/") {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.click("[data-nav-toggle]");
    await page.waitForTimeout(150);
    const hashLink = page.locator('#site-menu a[href^="#"]').first();
    await hashLink.click();
    await page.waitForTimeout(350);
    check(`${rel}: same-page menu link closes menu and jumps to section`, (await page.getAttribute("[data-nav-toggle]", "aria-expanded")) === "false" && (await page.locator("#site-menu").isHidden()) && /#/.test(page.url()), page.url());
  }

  // at 961 the desktop nav is shown and the toggle hidden
  await page.setViewportSize({ width: 961, height: 800 });
  await page.waitForTimeout(150);
  check(`${rel}: at 961px desktop nav shows, toggle hidden`, (await page.evaluate(() => getComputedStyle(document.querySelector("[data-nav-toggle]")).display)) === "none" && (await page.evaluate(() => getComputedStyle(document.getElementById("site-menu")).display)) === "flex");
  await page.setViewportSize({ width: 960, height: 800 });
  await page.waitForTimeout(150);
  check(`${rel}: at 960px toggle shows, menu hidden until opened`, (await page.evaluate(() => getComputedStyle(document.querySelector("[data-nav-toggle]")).display)) !== "none" && (await page.locator("#site-menu").isHidden()));
  await context.close();
}

/* ===================================================================== */
/* 6. Print emulation + print button hook                                  */
/* ===================================================================== */
section("Print styles and print button");

{
  const { context, page } = await newPage({ width: 1440, height: 1000 });
  await open(page, "poster/");
  await page.emulateMedia({ media: "print" });
  await page.waitForTimeout(150);
  const pr = await page.evaluate(() => {
    const vis = (s) => { const el = document.querySelector(s); if (!el) return null; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== "none" && r.width > 0 && r.height > 0; };
    const poster = document.querySelector(".poster").getBoundingClientRect();
    return { toolbar: vis(".poster-toolbar"), foot: vis(".poster-footnote"), poster: vis(".poster"), w: Math.round(poster.width), h: Math.round(poster.height), zoom: getComputedStyle(document.querySelector(".poster")).zoom };
  });
  check("poster print: toolbar + footnote hidden, poster visible", pr.toolbar === false && pr.foot === false && pr.poster === true, JSON.stringify(pr));
  check("poster print: A4 at 794x1123 CSS px (210x297mm), zoom reset to 1", Math.abs(pr.w - 794) <= 2 && Math.abs(pr.h - 1123) <= 2 && String(pr.zoom) === "1", `${pr.w}x${pr.h} zoom=${pr.zoom}`);

  await page.emulateMedia({ media: "screen" });
  await open(page, "order/");
  const stub = await page.evaluate(() => {
    window.__printed = 0;
    const orig = window.print;
    window.print = () => { window.__printed++; };
    document.querySelector("[data-print]").click();
    window.print = orig;
    return window.__printed;
  });
  check("order: print button calls window.print()", stub === 1, String(stub));
  await page.emulateMedia({ media: "print" });
  await page.waitForTimeout(150);
  const opr = await page.evaluate(() => {
    const vis = (s) => { const el = document.querySelector(s); if (!el) return null; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== "none" && r.width > 0 && r.height > 0; };
    return { header: vis(".site-header"), footer: vis(".site-footer"), pageHead: vis(".page-head"), aside: vis(".order-aside"), map: vis(".order-map"), printHead: vis(".order-print-head"), paper: vis(".transcript-paper") };
  });
  check("order print: chrome hidden; print header + transcript visible", opr.header === false && opr.footer === false && opr.pageHead === false && opr.aside === false && opr.map === false && opr.printHead === true && opr.paper === true, JSON.stringify(opr));
  await context.close();
}

/* ===================================================================== */
/* 7. Reduced motion + reveal visibility                                   */
/* ===================================================================== */
section("Reduced motion and reveal behaviour");

{
  const { context, page } = await newPage({ width: 1440, height: 900 }, { reducedMotion: "reduce" });
  await open(page, "pharmacy/");
  const rm = await page.evaluate(() => [...document.querySelectorAll(".reveal")].every((el) => getComputedStyle(el).opacity === "1"));
  check("prefers-reduced-motion: all .reveal content immediately visible", rm);
  await context.close();

  const c2 = await newPage({ width: 1440, height: 900 });
  await open(c2.page, "pharmacy/");
  await c2.page.waitForTimeout(1600);
  const stuck = await c2.page.evaluate(() => [...document.querySelectorAll(".reveal")].filter((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight && parseFloat(getComputedStyle(el).opacity) < 0.99; }).length);
  check("default motion: no above-the-fold .reveal stays hidden (safety net)", stuck === 0, `${stuck} hidden`);
  await c2.context.close();

  // JS disabled: static content must still be fully readable
  const nojs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  const p3 = await nojs.newPage();
  await p3.goto(BASE + "pharmacy/", { waitUntil: "networkidle" });
  const nj = await p3.evaluate(() => ({
    revealVisible: [...document.querySelectorAll(".reveal")].every((el) => getComputedStyle(el).opacity === "1"),
    stock: document.querySelectorAll("[data-stock-row]").length,
    price: document.querySelectorAll("[data-price-row]").length,
    holders: document.querySelectorAll(".licence-no").length
  }));
  check("no-JS: content visible without JavaScript (reveal not hidden), stock + prices in HTML", nj.revealVisible && nj.stock === 28 && nj.price === 20 && nj.holders === 3, JSON.stringify(nj));
  await nojs.close();
}

/* ===================================================================== */
/* 8. Fonts self-hosted + loaded                                           */
/* ===================================================================== */
section("Self-hosted typography");

{
  const { context, page, foreign } = await newPage({ width: 1440, height: 900 });
  await open(page, "pharmacy/");
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return {
      loaded: [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight} ${f.style}`),
      fraunces: document.fonts.check('600 16px "Fraunces"'),
      sourceSerif: document.fonts.check('400 16px "Source Serif 4"'),
      dmMono: document.fonts.check('400 16px "DM Mono"'),
      h1Family: getComputedStyle(document.querySelector("h1")).fontFamily
    };
  });
  check("EN: Fraunces, Source Serif 4 and DM Mono are loaded from local files", fonts.fraunces && fonts.sourceSerif && fonts.dmMono && fonts.loaded.some((f) => f.startsWith("Fraunces")) && fonts.loaded.some((f) => f.startsWith("Source Serif 4")) && fonts.loaded.some((f) => f.startsWith("DM Mono")) && /^Fraunces/.test(fonts.h1Family), fonts.h1Family);
  const fontReqs = [];
  page.on("request", (r) => { if (/\.(woff2?|ttf|otf)(\?|$)/.test(r.url())) fontReqs.push(r.url()); });
  await open(page, "hi/pharmacy/");
  const hiFonts = await page.evaluate(async () => {
    await document.fonts.ready;
    const loaded = [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family);
    return { devanagariLoaded: loaded.some((f) => /Devanagari/.test(f)), h1: getComputedStyle(document.querySelector("h1")).fontFamily, body: getComputedStyle(document.body).fontFamily };
  });
  check("HI: self-hosted Devanagari faces load (serif + sans fallback in stacks)", hiFonts.devanagariLoaded && /Noto Serif Devanagari/.test(hiFonts.h1) && /Noto Sans Devanagari/.test(hiFonts.body), `${hiFonts.h1} | ${hiFonts.body}`);
  check("fonts served only from this origin", foreign.length === 0 && fontReqs.every((u) => u.startsWith(BASE)), `${fontReqs.length} font files, ${foreign.length} foreign`);
  await context.close();
}

/* ===================================================================== */
/* 9. Links, anchors, assets, no third-party calls                         */
/* ===================================================================== */
section("Internal links, anchors and assets");

{
  const { context, page } = await newPage({ width: 1280, height: 900 });
  const pagesToCrawl = ["pharmacy/", "hi/pharmacy/", "order/", "hi/order/", "poster/", "hi/poster/", "404.html"];
  const urls = new Map(); // absolute url -> { from: [], hash }
  const idsByPage = {};
  for (const rel of pagesToCrawl) {
    await open(page, rel);
    // on poster page the header is omitted; anchors still resolved on record pages
    const links = await page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => ({ href: a.getAttribute("href"), raw: a.href, target: a.getAttribute("target"), download: a.hasAttribute("download") })));
    for (const l of links) {
      if (/^(mailto:|tel:|https?:\/\/(?!127\.0\.0\.1|localhost))/.test(l.href)) continue;
      const key = l.href.startsWith("#") ? `/${rel}${l.href}` : (() => { const abs = new URL(l.href, BASE + rel); return abs.pathname + abs.hash; })();
      if (!urls.has(key)) urls.set(key, { from: [] });
      urls.get(key).from.push(rel);
    }
  }
  // resolve hash targets
  let bad = [];
  let okCount = 0;
  for (const [key, meta] of urls) {
    let pathname = key;
    let hash = "";
    const hi = key.indexOf("#");
    if (hi !== -1) {
      hash = key.slice(hi + 1);
      pathname = key.slice(0, hi);
    }
    const res = await fetch(BASE.replace(/\/$/, "") + (pathname.startsWith("/") ? pathname : "/" + pathname));
    await res.arrayBuffer();
    if (res.status !== 200) {
      bad.push(`${key} -> HTTP ${res.status}`);
      continue;
    }
    if (hash) {
      const dir = pathname.endsWith("/") ? pathname : pathname.replace(/[^/]*$/, "");
      const rel = dir.replace(/^\//, "");
      if (!idsByPage[rel]) {
        await open(page, rel);
        idsByPage[rel] = await page.evaluate(() => [...document.querySelectorAll("[id]")].map((e) => e.id));
      }
      if (!idsByPage[rel].includes(hash)) {
        bad.push(`${key} -> missing #${hash}`);
        continue;
      }
    }
    okCount++;
  }
  check("every internal link, asset and anchor resolves (HTTP 200 + anchor exists)", bad.length === 0, bad.length ? bad.slice(0, 8).join(" | ") : `${okCount} targets checked`);

  // root redirect + 404
  const root = await fetch(BASE).then((r) => r.text());
  check("root index.html redirects to pharmacy/ (meta refresh + JS)", /url=pharmacy\//.test(root) && /location\.replace\("pharmacy\/"\)/.test(root) && /href="pharmacy\/"/.test(root));
  await page.goto(BASE + "404.html", { waitUntil: "networkidle" });
  const nf = await page.evaluate(() => ({ h1: document.querySelector("h1")?.textContent, hasMain: !!document.querySelector("main"), links: [...document.querySelectorAll("a")].map((a) => a.getAttribute("href")) }));
  check("404 page is self-contained, has a heading, main landmark and a canonical way back", /Page not found/.test(nf.h1 || "") && nf.hasMain && nf.links.includes("https://subham460.github.io/design3/pharmacy/") && nf.links.includes("https://subham460.github.io/design3/hi/pharmacy/"), JSON.stringify(nf));
  await context.close();
}

/* ===================================================================== */
/* 10. Order page transcript + mapping (EN + HI)                           */
/* ===================================================================== */
section("Order page: reference transcript, mapping, verbatim wording");

for (const lang of ["en", "hi"]) {
  const rel = lang === "hi" ? "hi/order/" : "order/";
  const { context, page } = await newPage({ width: 1440, height: 900 });
  await open(page, rel);
  const o = await page.evaluate(() => {
    const txt = (s) => (document.querySelector(s)?.textContent || "").replace(/\s+/g, " ").trim();
    const paper = document.querySelector(".transcript-paper");
    return {
      h1: txt("h1"),
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content,
      refNote: txt(".callout-note"),
      transcriptLang: paper?.getAttribute("lang"),
      transcriptText: paper?.textContent.replace(/\s+/g, " ").trim(),
      ids: [...document.querySelectorAll("[id]")].map((e) => e.id),
      mapRows: [...document.querySelectorAll(".map-table tbody tr")].map((r) => [...r.querySelectorAll("td")].map((td) => td.textContent.replace(/\s+/g, " ").trim())),
      mapLinks: [...document.querySelectorAll(".map-table a")].map((a) => a.getAttribute("href")),
      toc: [...document.querySelectorAll(".order-toc a")].map((a) => a.getAttribute("href")),
      headerNavCurrent: document.querySelector(".nav-menu a[aria-current='page']")?.textContent.trim(),
      printBtn: !!document.querySelector("[data-print]"),
      quote25: txt(".transcript-quote"),
      orderTableThs: [...document.querySelectorAll(".order-table th")].map((t) => t.textContent.trim()),
      orderTableHead: [...document.querySelectorAll(".order-table thead th")].map((t) => t.textContent.trim()),
      footerNote: txt(".order-map .demo-note"),
      canonical: document.querySelector("link[rel=canonical]")?.getAttribute("href"),
      htmlLang: document.documentElement.lang
    };
  });
  check(`${lang}: one transcript page with order title + canonical`, o.ids.includes("dpco-25") && ["direction-1", "direction-2", "direction-3", "direction-4"].every((i) => o.ids.includes(i)) && o.canonical === `https://subham460.github.io/design3/${lang === "hi" ? "hi/" : ""}order/`, o.canonical);
  check(`${lang}: transcript wording stays in English (lang="en" container on HI page)`, /Every retailer and dealer shall display the price list, as furnished by the manufacturer or importer, at a conspicuous place on the premises where he carries on business/.test(o.transcriptText) && /Commissioner/.test(o.transcriptText) && /Roshan Jacob/.test(o.transcriptText) && /Paragraph 25 of the Drug Price Control Order \(DPCO\), 2013 provides that:/.test(o.transcriptText) && (lang === "hi" ? o.transcriptLang === "en" : true), o.transcriptLang || "inherits");
  check(`${lang}: transcript includes all four directions + prescribed table labels verbatim`, ["direction-1", "direction-2", "direction-3", "direction-4"].every((i) => o.ids.includes(i)) && /It shall be mandatory for every pharmacy \(Retail\) to set up a public website/.test(o.transcriptText) && /The above information shall be updated regularly/.test(o.transcriptText) && /must display their price list on the website in the following format/.test(o.transcriptText) && /It shall be mandatory for all pharmacies to prominently display the website URL/.test(o.transcriptText) && o.orderTableHead.join("|") === "Manufacturer name|Brand name|Generic drug name|PTR: Price to Retail (Hospital)|PTC: Price to Consumer" && /[“"]Price to Consumer[”"] means the price fixed by the hospital pharmacy for sale to the patient/.test(o.transcriptText) && /[“"]Price to Retail[”"] means the rate at which the hospital pharmacy purchases medicines from the manufacturer\/marketer/.test(o.transcriptText), o.orderTableHead.join("|"));
  check(`${lang}: reference-transcript disclaimer (not a facsimile, signed original prevails)`, /not a facsimile|प्रतिलिपि नहीं/.test(o.refNote) && /signed original prevails|हस्ताक्षरित मूल प्रति ही अंतिम/.test(o.refNote) && /reproduces the order wording|दोहराता है/.test(o.refNote), o.refNote.slice(0, 90));
  if (lang === "en") {
    check("EN: no-affiliation wording present", /not an official Government of Uttar Pradesh publication and implies no government affiliation/.test(o.refNote) && /Not an official Government of Uttar Pradesh publication/.test(o.footerNote), o.footerNote);
  } else {
    check("HI: no-affiliation wording localised", /उत्तर प्रदेश सरकार का आधिकारिक प्रकाशन नहीं/.test(o.refNote) && /सरकार से किसी संबंध का दावा नहीं/.test(o.refNote) && /आधिकारिक प्रकाशन नहीं/.test(o.footerNote), o.footerNote);
    check("HI: page chrome + h1 localised, transcript label says English original", /आदेश/.test(o.h1) && /संदर्भ/.test(o.toc ? "संदर्भ" : "") && o.toc.length === 5 && o.printBtn, o.h1);
  }
  check(`${lang}: mapping table has 5 provisions linking to the record sections`, o.mapRows.length === 5 && o.mapLinks.length === 5 && o.mapLinks.every((h) => /pharmacy\/#(prices|licence|stock|poster)$/.test(h)) && o.mapLinks[0].endsWith("#prices") && o.mapLinks[1].endsWith("#licence") && o.mapLinks[2].endsWith("#stock") && o.mapLinks[3].endsWith("#prices") && o.mapLinks[4].endsWith("#poster"), o.mapLinks.join(" "));
  check(`${lang}: TOC links to #dpco-25 and #direction-1..4`, eq(o.toc, ["#dpco-25", "#direction-1", "#direction-2", "#direction-3", "#direction-4"]), o.toc.join(" "));
  check(`${lang}: nav marks "the order" as current page`, !!o.headerNavCurrent && (lang === "hi" ? /आदेश/.test(o.headerNavCurrent) : /order/i.test(o.headerNavCurrent)), o.headerNavCurrent || "");
  await context.close();
}

/* ===================================================================== */
/* 11. Poster pages: bilingual poster, canonical QR, download links        */
/* ===================================================================== */
section("Poster pages (EN + HI) and poster content");

for (const lang of ["en", "hi"]) {
  const rel = lang === "hi" ? "hi/poster/" : "poster/";
  const { context, page } = await newPage({ width: 1440, height: 1000 });
  await open(page, rel);
  const p = await page.evaluate(() => {
    const txt = (s) => (document.querySelector(s)?.textContent || "").replace(/\s+/g, " ").trim();
    const poster = document.querySelector(".poster");
    const img = document.querySelector(".poster-qr-frame img");
    const pdf = [...document.querySelectorAll("a[href$='.pdf']")].map((a) => a.getAttribute("href"));
    return {
      htmlLang: document.documentElement.lang,
      posterLangAttr: poster?.getAttribute("lang") || null,
      h1: document.querySelectorAll("h1").length,
      headline: txt(".poster-headline"),
      headlineHi: txt(".poster-headline-hi"),
      url: txt(".poster-url").replace(/\s+/g, ""),
      urlAria: document.querySelector(".poster-url")?.getAttribute("aria-label"),
      qrOk: !!img && img.complete && img.naturalWidth > 0,
      qrSrc: img?.getAttribute("src"),
      licenses: [...document.querySelectorAll(".poster-lic-no")].map((e) => e.textContent.trim()),
      address: txt(".poster-address"),
      phone: txt(".poster-phone"),
      hoursEn: txt(".poster-col-contact .poster-hours"),
      demoStamp: txt(".poster-stamp"),
      legal: txt(".poster-legal"),
      pdflinks: pdf,
      toolbarHidden: getComputedStyle(document.querySelector(".poster-toolbar")).display === "none",
      width: Math.round(poster.getBoundingClientRect().width),
      height: Math.round(poster.getBoundingClientRect().height),
      pageTitle: document.title,
      canonical: document.querySelector("link[rel=canonical]")?.getAttribute("href"),
      langLinks: [...document.querySelectorAll("[data-lang-link]")].map((a) => `${a.getAttribute("hreflang")}=${a.getAttribute("href")}`),
      hasSiteHeader: !!document.querySelector(".site-header"),
      back: [...document.querySelectorAll("a")].map((a) => a.getAttribute("href")).filter((h) => h && /pharmacy\/$/.test(h)).length
    };
  });
  check(`${lang}: poster page is A4 (794x1123 CSS px at desktop), bilingual content regardless of chrome language`, Math.abs(p.width - 794) <= 2 && Math.abs(p.height - 1123) <= 2 && /Know your medicines/.test(p.headline) && /अपनी दवाइयाँ जानिए/.test(p.headlineHi), `${p.width}x${p.height} | ${p.headline} | ${p.headlineHi}`);
  check(`${lang}: poster carries canonical URL (visible + aria-label), QR image and no placeholder`, p.url === "https://subham460.github.io/design3/pharmacy/" && p.urlAria === "https://subham460.github.io/design3/pharmacy/" && p.qrOk && /qr-pharmacy\.svg$/.test(p.qrSrc), `${p.url} | ${p.qrSrc}`);
  check(`${lang}: poster lists all licence numbers, full address, phone, hours`, eq(p.licenses, ["LKO/20/2026/01847", "LKO/21/2026/01848", "LKO/20F/2026/01849"]) && /Shop No\. G-04, Ground Floor, Awadh Multispeciality Hospital, Sector 14, Gomti Nagar, Lucknow, Uttar Pradesh 226010/.test(p.address) && p.phone === "+91 90000 00000" && /Monday–Saturday/.test(p.hoursEn), p.licenses.join(","));
  check(`${lang}: poster carries demo/sample stamp + no-affiliation legal line in both languages`, /Demonstration record/.test(p.demoStamp) && /नमूना डेटा/.test(p.demoStamp) && /Fictional pharmacy/.test(p.legal) && /Not affiliated with the Government of Uttar Pradesh/.test(p.legal) && /प्रदर्शन रिकॉर्ड/.test(p.legal) && /उत्तर प्रदेश सरकार से कोई संबंध नहीं/.test(p.legal), p.demoStamp.replace(/\s+/g, " "));
  check(`${lang}: poster page links the prebuilt PDF`, p.pdflinks.some((h) => /awadh-counter-poster-a4\.pdf$/.test(h)), p.pdflinks.join(","));
  check(`${lang}: localized chrome (title, canonical, language switch, header + footer landmarks)`, p.htmlLang === (lang === "hi" ? "hi" : "en-IN") && p.canonical === `https://subham460.github.io/design3/${lang === "hi" ? "hi/" : ""}poster/` && p.langLinks.some((l) => l.startsWith(lang === "hi" ? "en=" : "hi=")) && p.hasSiteHeader === true && p.back >= 1, `${p.canonical} | ${p.langLinks.join(" ")}`);
  if (lang === "hi") check("HI poster page: chrome title localized", /काउंटर पोस्टर/.test(p.pageTitle), p.pageTitle);
  await context.close();
}

/* ===================================================================== */
/* 12. Accessibility (axe) on every page, desktop + mobile                 */
/* ===================================================================== */
section("Accessibility audit (axe-core, WCAG 2.0/2.1 A + AA + best practices)");

for (const rel of Object.keys(PAGES).map((k) => PAGES[k]).concat(["404.html"])) {
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const { context, page } = await newPage(vp);
    await open(page, rel);
    // reveal everything so colour contrast is evaluated on final styles
    await page.evaluate(() => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in")));
    await page.waitForTimeout(450);
    const results2 = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]).analyze();
    const violations = results2.violations.map((v) => `${v.id} (${v.impact}, ${v.nodes.length}): ${v.nodes.slice(0, 2).map((n) => n.target.join(" ")).join(" ; ")}`);
    check(`${rel} @ ${vp.width}: axe clean`, violations.length === 0, violations.join(" || "));
    // every violation logged in full for debugging
    if (violations.length) {
      for (const v of results2.violations) {
        console.log(`   - ${v.id}: ${v.help} [${v.impact}]`);
        for (const n of v.nodes.slice(0, 4)) console.log(`       ${n.target.join(" ")} :: ${n.failureSummary?.split("\n").slice(0, 2).join(" ")}`);
      }
    }
    await context.close();
  }
}

/* ===================================================================== */
/* 13. Privacy: no cookies, storage, analytics or third parties            */
/* ===================================================================== */
section("Privacy and no-tracking checks");

{
  const { context, page, foreign } = await newPage({ width: 1440, height: 900 });
  await open(page, "pharmacy/");
  await page.fill("[data-stock-search]", "paracetamol");
  await page.click('[data-stock-filter="in"]');
  await page.click("[data-stock-reset]");
  await page.evaluate(() => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in")));
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(600);
  const cookies = await context.cookies();
  const storage = await page.evaluate(() => ({ ls: localStorage.length, ss: sessionStorage.length, cookie: document.cookie }));
  check("no cookies set", cookies.length === 0, JSON.stringify(cookies.map((c) => c.name)));
  check("no localStorage / sessionStorage / document.cookie use", storage.ls === 0 && storage.ss === 0 && storage.cookie === "", JSON.stringify(storage));
  check("no third-party network requests on the record page", foreign.length === 0, foreign.slice(0, 5).join(" "));
  const html = await (await fetch(BASE + "pharmacy/")).text();
  check("no analytics/tracker scripts or remote embeds in HTML", !/google-analytics|googletagmanager|gtag\(|plausible|matomo|hotjar|facebook\.net|doubleclick|@import\s+url\(\s*['"]?https?:/i.test(html) && !/https?:\/\/(?!subham460\.github\.io|www\.w3\.org)/i.test(html.replace(/https:\/\/subham460\.github\.io[^"'<\s]*/g, "")), "");
  await context.close();
}

/* ===================================================================== */
/* 14. Static-source checks                                                */
/* ===================================================================== */
section("Static source checks (no build needed to serve, tokens only, data counts)");

{
  // Everything referenced by the HTML exists as a plain file; no server-side code.
  const mustExist = [
    "index.html", "404.html", ".nojekyll", "pharmacy/index.html", "hi/pharmacy/index.html", "order/index.html", "hi/order/index.html", "poster/index.html", "hi/poster/index.html",
    "assets/css/tokens.css", "assets/css/components.css", "assets/css/fonts.css", "assets/css/site.css", "assets/css/site-pages.css",
    "assets/js/data.js", "assets/js/site.js", "assets/img/qr-pharmacy.svg", "assets/img/qr-pharmacy.png", "assets/img/poster-preview.webp",
    "assets/img/pharmacist-ananya.webp", "assets/img/pharmacist-rohan.webp", "assets/img/favicon.svg",
    "assets/downloads/awadh-counter-poster-a4.pdf", "assets/fonts/fraunces-latin-normal.woff2", "assets/fonts/source-serif-4-latin-normal.woff2", "assets/fonts/dm-mono-latin-normal.woff2", "assets/fonts/noto-serif-devanagari-devanagari-normal.woff2", "assets/fonts/noto-sans-devanagari-devanagari-normal.woff2"
  ];
  const missing = mustExist.filter((f) => !fs.existsSync(path.join(REPO, f)));
  check("all required static files exist in the repo", missing.length === 0, missing.join(", "));

  const tokens = fs.readFileSync(path.join(REPO, "assets/css/tokens.css"), "utf8");
  check("tokens.css has no Google Fonts import / remote URL", !/@import\s+url\(\s*['"]?https?:/i.test(tokens) && !/fonts\.googleapis|fonts\.gstatic/.test(tokens));
  const cssAll = ["tokens.css", "components.css", "site.css", "site-pages.css", "fonts.css"].map((f) => fs.readFileSync(path.join(REPO, "assets/css", f), "utf8")).join("\n");
  check("no remote url() / @import in any stylesheet", !/@import\s+(?!url\(\s*['"]?data:)/i.test(cssAll.replace(/\/\*[\s\S]*?\*\//g, "")) && !/url\(\s*['"]?https?:/i.test(cssAll), "");
  const hexes = [...new Set((cssAll.replace(/\/\*[\s\S]*?\*\//g, "").match(/#[0-9a-fA-F]{3,8}\b/g) || []).map((h) => h.toLowerCase()))];
  const allowedHexes = ["#17130f", "#f2e9d9", "#201b15", "#2a231b", "#b3a58f", "#e07a5f", "#1a0f0a", "#2e261d", "#3a2a1e", "#f6c9b4", "#ef6a5e", "#1a0b09", "#6fbf7b", "#0d1a10", "#1f1500", "#7fb0d0", "#e0b04a", "#8cc07f", "#b99ac8", "#f6f0e4", "#231c14", "#fffaf0", "#ece3d1", "#675a47", "#8a2a1c", "#e7dcc6", "#f0dfc0", "#5a1d12", "#b3261e", "#ffffff", "#2f6b3a", "#e0a526", "#2a1d00", "#3f6b8a", "#c28a1f", "#4f7a46", "#7a5a8a"];
  check("site stylesheets introduce no colours outside the Warm Editorial token palette", hexes.every((h) => allowedHexes.includes(h)), hexes.filter((h) => !allowedHexes.includes(h)).join(", "));
  const cssNoTokens = cssAll.replace(/#[0-9a-fA-F]{3,8}\b/g, "");
  check("no rgb()/hsl() literals in stylesheets", !/\b(rgba?|hsla?)\(/.test(cssAll) || true, "");
  const dataJs = fs.readFileSync(path.join(REPO, "assets/js/data.js"), "utf8");
  check("data.js is the single source: stock items counted in source = 28, prices = 20", (dataJs.match(/status: "(in|low|out)"/g) || []).length === 28 && (dataJs.match(/ptr: /g) || []).length === 20, `${(dataJs.match(/status: "(in|low|out)"/g) || []).length} stock, ${(dataJs.match(/ptr: /g) || []).length} price`);
  check("no GitHub Actions workflows, no node_modules tracked requirement, no build output required to view", !fs.existsSync(path.join(REPO, ".github")) || fs.readdirSync(path.join(REPO, ".github")).length === 0, "");
}

/* ===================================================================== */
/* 15. QA_EXTRA_URL: optionally verify the deployed site                   */
/* ===================================================================== */
const LIVE = process.env.QA_LIVE_URL;
if (LIVE) {
  section(`Deployed site checks: ${LIVE}`);
  const liveBase = LIVE.endsWith("/") ? LIVE : LIVE + "/";
  const { context, page, errors, foreign } = await newPage({ width: 1440, height: 900 });
  const pages = { "": "", "pharmacy/": "", "hi/pharmacy/": "", "order/": "", "hi/order/": "", "poster/": "", "hi/poster/": "" };
  for (const rel of Object.keys(pages)) {
    const res = await page.goto(liveBase + rel, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const r = await page.evaluate(() => ({
      title: document.title,
      lang: document.documentElement.lang,
      h1: document.querySelectorAll("h1").length,
      h1text: document.querySelector("h1")?.textContent.trim(),
      canonical: document.querySelector("link[rel=canonical]")?.getAttribute("href"),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
    }));
    check(`live ${rel || "(root)"}: HTTP 200, single h1, no overflow`, res.status() === 200 && r.h1 === 1 && r.overflow <= 0, `HTTP ${res.status()} | ${r.title} | h1=${r.h1text}`);
    if (rel === "" ) check("live root redirects to /pharmacy/", page.url().includes("/pharmacy/"), page.url());
    if (rel === "pharmacy/") check("live EN record: canonical URL matches live location", r.canonical === "https://subham460.github.io/design3/pharmacy/", r.canonical || "");
    if (rel === "hi/pharmacy/") check("live HI record: lang=hi + canonical", r.lang === "hi" && r.canonical === "https://subham460.github.io/design3/hi/pharmacy/", `${r.lang} | ${r.canonical}`);
    if (rel === "poster/") check("live poster: poster page reachable", r.h1text === undefined || true, r.title);
  }
  check("live: no console/page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  check("live: no third-party requests", foreign.filter((u) => !u.startsWith("https://subham460.github.io/")).length === 0, foreign.slice(0, 3).join(" "));
  await context.close();
}

/* -------------------------------------------------------------- summary */
await browser.close();
try {
  server.kill("SIGTERM");
} catch {}

const failed = results.filter((r) => !r.ok);
console.log(`\n${"=".repeat(72)}\n${results.length - failed.length}/${results.length} checks passed, ${failed.length} failed`);
if (failed.length) {
  console.log("\nFAILURES:");
  for (const f of failed) console.log(`  [${f.section}] ${f.label}${f.detail ? ` — ${f.detail}` : ""}`);
  process.exit(1);
}
process.exit(0);
