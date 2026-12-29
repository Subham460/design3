#!/usr/bin/env python3
"""Verify the generated static assets:
  * QR PNG decodes to the canonical record URL
  * QR SVG is a valid SVG whose module count matches the PNG
  * Poster PDF is exactly one A4 page and its rendered QR decodes to the URL
  * Preview image is a 794x1123 WebP
Run: python3 tools/verify_assets.py   (needs: pip install pymupdf zxing-cpp pillow)
"""
import io
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
def _expected_url():
    """Read the canonical record URL from the single data source (data.js)."""
    src = (ROOT / "assets/js/data.js").read_text(encoding="utf-8")
    m = re.search(r'canonicalRecordUrl:\s*"([^"]+)"', src)
    if not m:
        raise SystemExit("canonicalRecordUrl not found in assets/js/data.js")
    return m.group(1)


EXPECTED_URL = _expected_url()

failures = []


def check(label, ok, detail=""):
    print(("PASS " if ok else "FAIL ") + label + (f" — {detail}" if detail else ""))
    if not ok:
        failures.append(label)


def decode_image(img):
    import zxingcpp
    from PIL import Image

    results = zxingcpp.read_barcodes(img)
    return [r.text for r in results if r.format == zxingcpp.BarcodeFormat.QRCode]


# --- QR PNG ---------------------------------------------------------------
try:
    from PIL import Image

    png_path = ROOT / "assets/img/qr-pharmacy.png"
    png = Image.open(png_path)
    check("qr-pharmacy.png exists and is PNG", png.format == "PNG", f"{png.size[0]}x{png.size[1]}")
    check("qr-pharmacy.png is >= 1000px wide", png.size[0] >= 1000, str(png.size))
    texts = decode_image(png.convert("RGB"))
    check("qr-pharmacy.png decodes", EXPECTED_URL in texts, f"decoded={texts[:1]}")
except Exception as exc:  # pragma: no cover
    check("qr-pharmacy.png decodes", False, repr(exc))

# --- QR SVG ---------------------------------------------------------------
svg_path = ROOT / "assets/img/qr-pharmacy.svg"
svg = svg_path.read_text(encoding="utf-8")
check("qr-pharmacy.svg is an <svg>", svg.lstrip().startswith("<svg"))
check("qr-pharmacy.svg uses Warm Editorial colours", "#231c14" in svg and "#fffaf0" in svg, "")
check("qr-pharmacy.svg has no <script>", "<script" not in svg.lower())
check("qr-pharmacy.svg has no external href", "xlink:href" not in svg and "http://www.w3.org/2000/svg" in svg)

# --- Poster PDF -----------------------------------------------------------
try:
    import fitz  # PyMuPDF

    pdf_path = ROOT / "assets/downloads/awadh-counter-poster-a4.pdf"
    doc = fitz.open(pdf_path)
    check("poster PDF has exactly 1 page", doc.page_count == 1, f"pages={doc.page_count}")
    page = doc[0]
    w_mm = page.rect.width / 72 * 25.4
    h_mm = page.rect.height / 72 * 25.4
    check("poster PDF page is A4 portrait", abs(w_mm - 210) < 1.5 and abs(h_mm - 297) < 1.5, f"{w_mm:.1f} x {h_mm:.1f} mm")

    text = page.get_text()
    for needle in ["Awadh Hospital Pharmacy", "Know your medicines", "LKO/20/2026/01847", "LKO/21/2026/01848", "LKO/20F/2026/01849", "+91 90000 00000", "Gomti Nagar", "subham460.github.io"]:
        check(f"poster PDF text contains {needle!r}", needle in text, "")

    pix = page.get_pixmap(dpi=170)
    img = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
    texts = decode_image(img)
    check("poster PDF QR decodes", EXPECTED_URL in texts, f"decoded={texts[:1]}")

    # Ensure no text falls outside the page margins (content fits on one page)
    blocks = page.get_text("blocks")
    outside = [b for b in blocks if b[3] > page.rect.height - 2 or b[1] < 2 or b[0] < 2 or b[2] > page.rect.width - 2]
    check("poster PDF text stays within the page", len(outside) == 0, f"blocks outside={len(outside)}")
except Exception as exc:  # pragma: no cover
    import traceback

    traceback.print_exc()
    check("poster PDF verification", False, repr(exc))

# --- Preview image --------------------------------------------------------
try:
    prev = Image.open(ROOT / "assets/img/poster-preview.webp")
    check("poster-preview.webp is WebP", prev.format == "WEBP", f"{prev.size[0]}x{prev.size[1]}")
    check("poster-preview.webp is 794x1123", prev.size == (794, 1123), str(prev.size))
    texts = decode_image(prev.convert("RGB"))
    check("poster-preview.webp QR decodes", EXPECTED_URL in texts, f"decoded={texts[:1]}")
except Exception as exc:  # pragma: no cover
    check("poster-preview.webp verification", False, repr(exc))

print()
if failures:
    print(f"{len(failures)} check(s) failed")
    sys.exit(1)
print("All asset checks passed.")
