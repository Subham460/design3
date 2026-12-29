#!/usr/bin/env node
/* Renders the bilingual A4 counter poster (poster/index.html) to:
 *   assets/downloads/awadh-counter-poster-a4.pdf   (one A4 page, print media)
 *   assets/img/poster-preview.webp                 (site preview image)
 * Run: npm run assets:poster   (after `npm run assets:qr` and `npm run build`)
 * Requires devDependencies (playwright + chromium, sharp): npx playwright install chromium
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");
const PORT = Number(process.env.POSTER_PORT || 4173);
const BASE = `http://127.0.0.1:${PORT}`;

const outPdf = path.join(REPO, "assets/downloads/awadh-counter-poster-a4.pdf");
const outPreview = path.join(REPO, "assets/img/poster-preview.webp");
const outPng = process.env.POSTER_PNG || path.join(os.tmpdir(), "awadh-poster-preview.png");

fs.mkdirSync(path.dirname(outPdf), { recursive: true });
fs.mkdirSync(path.dirname(outPreview), { recursive: true });
fs.mkdirSync(path.dirname(outPng), { recursive: true });

/* Serve the static site for the duration of the render. */
const server = spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1"], {
  cwd: REPO,
  stdio: "ignore"
});
const stop = () => {
  try {
    server.kill("SIGTERM");
  } catch {}
};

async function waitForServer(url, tries = 50) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error("Static server did not start at " + url);
}

let browser;
try {
  await waitForServer(`${BASE}/poster/`);
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 1300 }, deviceScaleFactor: 1 });
  await page.goto(`${BASE}/poster/`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => {
    const img = document.querySelector(".poster-qr-frame img");
    return img && img.complete && img.naturalWidth > 0;
  });

  /* PDF — print media, poster is exactly 210mm x 297mm at zoom 1. */
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: outPdf,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 }
  });

  /* Preview image — screen media, unscaled poster element. */
  await page.emulateMedia({ media: "screen" });
  await page.evaluate(() => {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
  });
  const poster = page.locator("#counter-poster");
  const buffer = await poster.screenshot({ type: "png" });
  fs.writeFileSync(outPng, buffer);
  await sharp(buffer)
    .resize({ width: 794, withoutEnlargement: false })
    .webp({ quality: 86, effort: 5 })
    .toFile(outPreview);

  const dims = await sharp(buffer).metadata();
  console.log(`Poster element screenshot: ${dims.width}x${dims.height}px`);
  console.log("Wrote", path.relative(REPO, outPdf));
  console.log("Wrote", path.relative(REPO, outPreview));
  console.log("Wrote", outPng);
} finally {
  if (browser) await browser.close();
  stop();
}
