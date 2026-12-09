#!/usr/bin/env python3
"""Payment badges: official card-brand artwork placed at the Figma badge sizes.

Inputs (read-only):
  tokens/icons/payment-badges/payment-badges.json   sizes, card style, sources (hand-written)
  tokens/icons/payment-badges/source/*.svg          the brands' own files, as downloaded (never edit)

Writes:
  tokens/icons/payment-badges/badges/<brand>[-small].svg   one SVG per Figma variant size
  tokens/icons/payment-badges/preview.html                  every badge, default and small, with sources

Run from the repo root:  python3 scripts/payment-badges/build.py
         --art           also print each brand's artwork as one clean SVG (shapes and fills only, the
                         same geometry), with an FNV-1a hash, for importing into Figma.

The artwork is never redrawn, recolored or stretched: each brand file's shapes are copied as they are
(whitespace inside path data collapsed), then scaled uniformly and centered in the badge. Visa and
Mastercard keep their files' own clear space and sit on the white card; American Express and Discover
are cropped to their own badge shape (payment-badges.json "crop") and fill the badge; American Express gets a
white backing the size of its box, because its letters are cut out of the box.
"""
import hashlib
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
DIR = REPO / "tokens/icons/payment-badges"
SVGNS = "{http://www.w3.org/2000/svg}"


def fmt(v):
    s = f"{v:.4f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def shapes(src):
    """The source file's filled shapes, in paint order: (tag, attrs) with a resolved fill."""
    root = ET.parse(src).getroot()
    classes = {}
    for st in root.iter(SVGNS + "style"):
        for name, body in re.findall(r"\.([\w-]+)\s*\{([^}]*)\}", st.text or ""):
            m = re.search(r"fill\s*:\s*([^;]+)", body)
            if m:
                classes[name] = m.group(1).strip()
    vb = [float(x) for x in root.get("viewBox").split()]
    out = []
    for el in root.iter():
        tag = el.tag.replace(SVGNS, "")
        if tag not in ("path", "rect", "polygon", "circle", "ellipse"):
            continue
        fill = el.get("fill") or classes.get(el.get("class", ""), "#000000")
        if fill == "none":
            continue
        a = {"fill": fill.upper() if fill.startswith("#") else fill}
        for k in ("d", "points", "x", "y", "width", "height", "cx", "cy", "r", "rx", "ry"):
            if el.get(k) is not None:
                a[k] = re.sub(r"\s+", " ", el.get(k)).strip()
        out.append((tag, a))
    return vb, out


def art_svg(brand):
    """One brand's artwork as a clean SVG: its viewBox (cropped for mark badges) and its shapes."""
    vb, sh = shapes(DIR / brand["source"])
    if brand.get("crop"):
        vb = brand["crop"]
    body = "".join(f"<{t} " + " ".join(f'{k}="{v}"' for k, v in a.items()) + "/>" for t, a in sh)
    return vb, body, (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(fmt(x) for x in vb)}">'
                      f"{body}</svg>")


def place(vb, box):
    """Uniform scale and offset that contain viewBox vb in box (x, y, w, h), centered."""
    x, y, w, h = box
    s = min(w / vb[2], h / vb[3])
    return s, x + (w - vb[2] * s) / 2 - vb[0] * s, y + (h - vb[3] * s) / 2 - vb[1] * s


def badge_svg(spec, brand, b):
    w, h = b["width"], b["height"]
    vb, body, _ = art_svg(brand)
    parts = []
    if brand["placement"] == "card":
        card = spec["card"]
        bw = card["borderWidth"]
        r = card["radius"][b["size"]]
        parts.append(f'<rect x="{fmt(bw / 2)}" y="{fmt(bw / 2)}" width="{fmt(w - bw)}" height="{fmt(h - bw)}" '
                     f'rx="{fmt(r - bw / 2)}" fill="{card["fill"]}" stroke="{card["border"]}" '
                     f'stroke-width="{fmt(bw)}"/>')
        box = (bw, bw, w - 2 * bw, h - 2 * bw)
    else:
        box = (0, 0, w, h)
    s, tx, ty = place(vb, box)
    if brand.get("backing"):
        bk = brand["backing"]
        parts.append(f'<rect x="{fmt(tx + vb[0] * s)}" y="{fmt(ty + vb[1] * s)}" width="{fmt(vb[2] * s)}" '
                     f'height="{fmt(vb[3] * s)}" rx="{fmt(bk["radius"] * s)}" fill="{bk["fill"]}"/>')
    parts.append(f'<g transform="translate({fmt(tx)} {fmt(ty)}) scale({s:.6f})">{body}</g>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{fmt(w)}" height="{fmt(h)}" '
            f'viewBox="0 0 {fmt(w)} {fmt(h)}" role="img" aria-label="{brand["name"]}">'
            f'<title>{brand["name"]}</title>{"".join(parts)}</svg>\n')


def brand_bytes(path):
    """The file as the brand published it. A C2PA content-credentials block (a <metadata> manifest and its
    xmlns:c2pa attribute) that a copy tool appended is left in the file but not counted in the check."""
    b = path.read_bytes()
    b = re.sub(rb"<metadata><c2pa:manifest>.*?</c2pa:manifest></metadata>", b"", b, flags=re.S)
    return b.replace(b' xmlns:c2pa="http://c2pa.org/manifest"', b"")


def fnv1a(s):
    h = 0x811C9DC5
    for byte in s.encode("utf-8"):
        h = ((h ^ byte) * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def wallet_svg(m):
    """A wallet mark from its Figma export (source/figma/), cropped to the card or mark (viewBox). Card marks keep the
    artwork's paths only and get the card badges' white card with a 1px #D6DCE5 inside border (Figma's own card,
    clip and soft shadow dropped). Mark placements (Apple Pay, Google Pay, the bare logos) keep the whole drawing,
    masks and strokes included; only Figma's clip and shadow filter are dropped."""
    src = (DIR / m["source"]).read_text()
    x, y, w, h = (float(v) for v in m["viewBox"].split())
    if m["placement"] == "card":
        body = re.sub(r"<defs>.*?</defs>", "", src, flags=re.S)
        inner = (f'<rect x="{fmt(x + 0.5)}" y="{fmt(y + 0.5)}" width="{fmt(w - 1)}" height="{fmt(h - 1)}" rx="4.5" '
                 f'fill="#FFFFFF" stroke="#D6DCE5" stroke-width="1"/>' + "".join(re.findall(r"<path\b[^>]*/>", body)))
    else:
        inner = re.sub(r"^.*?<svg\b[^>]*>|</svg>\s*$", "", src, flags=re.S)
        inner = re.sub(r"<filter\b.*?</filter>|<clipPath\b.*?</clipPath>", "", inner, flags=re.S)
        inner = re.sub(r'\s(filter|clip-path)="url\(#[^)]*\)"', "", inner)
        inner = re.sub(r"<rect width=\"[\d.]+\" height=\"[\d.]+\" fill=\"white\"/>", "", inner)  # Figma's frame background
        inner = re.sub(r"\s*\n\s*", "", inner)
        # Inline Figma's <use> references (stroke outlines kept in <defs>) so every renderer draws them the same.
        defs = dict(re.findall(r'<path id="([^"]+)" d="([^"]+)"/>', inner))
        inner = re.sub(r'<use xlink:href="#([^"]+)"([^>]*)/>', lambda u: f'<path d="{defs[u.group(1)]}"{u.group(2)}/>', inner)
        inner = re.sub(r"<defs>(<path id=\"[^\"]+\" d=\"[^\"]+\"/>)*</defs>", "", inner)
    xl = ' xmlns:xlink="http://www.w3.org/1999/xlink"' if "xlink:" in inner else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg"{xl} width="{fmt(m["width"])}" height="{fmt(m["height"])}" '
            f'viewBox="{m["viewBox"]}" fill="none" role="img" aria-label="{m["name"]}"><title>{m["name"]}</title>{inner}</svg>\n')


def main():
    spec = json.loads((DIR / "payment-badges.json").read_text())
    for key, brand in spec["brands"].items():
        got = hashlib.sha256(brand_bytes(DIR / brand["source"])).hexdigest()
        if got != brand["sha256"]:
            raise SystemExit(f"{brand['source']} changed (sha256 {got}); the source files are never edited")
    (DIR / "badges").mkdir(exist_ok=True)
    cells = []
    for b in spec["badges"]:
        brand = spec["brands"][b["brand"]]
        svg = badge_svg(spec, brand, b)
        (DIR / b["file"]).write_text(svg)
        names = ", ".join(f["name"] for f in b["figma"])
        cells.append(f'<figure><div class="stage">{svg.strip()}</div><figcaption><b>{b["file"]}</b><br>'
                     f'{fmt(b["width"])} &times; {fmt(b["height"])}<br>Figma: {names}</figcaption></figure>')
    for m in spec.get("wallets", {}).get("marks", []):
        svg = wallet_svg(m)
        (DIR / m["file"]).write_text(svg)
        cells.append(f'<figure><div class="stage">{svg.strip()}</div><figcaption><b>{m["file"]}</b><br>'
                     f'{fmt(m["width"])} &times; {fmt(m["height"])}<br>Figma: {m["figma"]["name"]} (wallet mark, from Figma)</figcaption></figure>')
    srcs = "".join(f'<li><b>{v["name"]}</b>: {v["sourceName"]}. From {v["from"]}, {v["retrieved"]}. '
                   f'Colors: {", ".join(f"{k} {c}" for k, c in v["colors"].items())}.</li>'
                   for v in spec["brands"].values())
    (DIR / "preview.html").write_text(f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Payment badges</title>
<style>
body{{font:14px/1.5 "Noto Sans",system-ui,sans-serif;margin:24px;color:#141414;max-width:70rem}}
.grid{{display:flex;flex-wrap:wrap;gap:16px}}
figure{{margin:0;width:200px}}
.stage{{background:#d7d6d2;padding:16px;display:flex;align-items:center;justify-content:center;height:72px}}
.stage svg{{transform:scale(1.5)}}
figcaption{{font-size:12px;margin-top:6px}}
li{{margin-bottom:6px}}
</style></head><body>
<h1>Payment badges</h1>
<p>Generated by <code>scripts/payment-badges/build.py</code> from <code>payment-badges.json</code> and the brands'
own files in <code>source/</code>. Shown at 1.5&times; on the documentation stage.</p>
<div class="grid">{"".join(cells)}</div>
<h2>Sources</h2><ul>{srcs}</ul>
</body></html>
""")
    print(f"wrote {len(spec['badges'])} badges, {len(spec.get('wallets', {}).get('marks', []))} wallet marks and preview.html")
    if "--art" in sys.argv:
        for key, brand in spec["brands"].items():
            vb, _, svg = art_svg(brand)
            print(json.dumps({"brand": key, "fnv": fnv1a(svg), "len": len(svg), "svg": svg}))


if __name__ == "__main__":
    main()
