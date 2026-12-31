#!/usr/bin/env python3
"""
Lauscher • Effekt-Anker der Maskottchen-Posen prüfen & ergänzen (js/mascot-fx.js, MASCOT_FX_ANCHORS).

Jede Lausch- und Frage-Pose braucht einen Anker [x %, y %, Seite] – Lauschen: direkt außerhalb des
lauschenden Ohrs bzw. der Pfote (Bögen & Notenfaden), Frage: Mitte der freien Ecke für den Haken.
Schlüssel ist ein Fingerabdruck der Bild-URI (getMascotFxPoseKey), nicht die Listenposition.

  python3 scripts/mascot-fx-anchors.py                    # fehlende & verwaiste Anker auflisten, Vorschläge ausgeben
  python3 scripts/mascot-fx-anchors.py --preview out.png  # alle Posen mit Raster (10 %) und gesetzten Ankern

Vorschläge: Frage-Posen bekommen automatisch die freie Ecke rechts oben neben dem Kopf (aus dem Alphakanal),
Lausch-Posen nur einen Platzhalter – Ohr und Seite bitte in der Vorschau bestimmen. Danach Logik-Tests laufen lassen.
Braucht Node (zum Lesen der Bundles) und Pillow.
"""
import argparse
import base64
import io
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FX_JS = ROOT / "js" / "mascot-fx.js"
POOLS = [
    ("Standard 168 px", "LAUSCHER_MASCOT_VARIANTS"),
    ("Standard HD", "LAUSCHER_MASCOT_HD_VARIANTS"),
    ("Metal 168 px", "LAUSCHER_MASCOT_METAL_VARIANTS"),
    ("Metal HD", "LAUSCHER_MASCOT_METAL_HD_VARIANTS"),
]
MOODS = ["listening", "question"]

DUMP_JS = r"""
const vm = require("vm"), fs = require("fs"), path = require("path");
const root = process.argv[1], ctx = {};
vm.createContext(ctx);
for (const f of ["samples/mascot-start-bundle.js", "samples/mascot-bundle.js", "samples/mascot-hd-bundle.js", "samples/mascot-metal-bundle.js", "samples/mascot-metal-hd-bundle.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8").replace(/^const /gm, "var "), ctx);
}
const names = JSON.parse(process.argv[2]), moods = JSON.parse(process.argv[3]), out = {};
for (const n of names) { out[n] = {}; for (const m of moods) out[n][m] = (ctx[n] && ctx[n][m]) || []; }
process.stdout.write(JSON.stringify(out));
"""


def pose_key(uri: str) -> str:
    """Gleicher Fingerabdruck wie getMascotFxPoseKey (FNV-1a über ~509 Stichproben + Länge, Basis 36)."""
    h = 2166136261
    n = len(uri)
    step = max(1, n // 509)
    for i in range(0, n, step):
        h ^= ord(uri[i])
        h = (h * 16777619) & 0xFFFFFFFF
    return to36(h) + to36(n)


def to36(v: int) -> str:
    digits = "0123456789abcdefghijklmnopqrstuvwxyz"
    if v == 0:
        return "0"
    s = ""
    while v:
        v, r = divmod(v, 36)
        s = digits[r] + s
    return s


def load_uris():
    names = [p[1] for p in POOLS]
    res = subprocess.run(["node", "-e", DUMP_JS, str(ROOT), json.dumps(names), json.dumps(MOODS)],
                         capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def load_anchors():
    src = FX_JS.read_text(encoding="utf-8")
    body = src[src.index("const MASCOT_FX_ANCHORS"):]
    body = body[:body.index("});")]
    return {m.group(1): [float(m.group(2)), float(m.group(3)), int(m.group(4))]
            for m in re.finditer(r'"([0-9a-z]+)":\s*\[\s*(-?[\d.]+),\s*(-?[\d.]+),\s*(-?1)\s*\]', body)}


def image_of(uri: str):
    from PIL import Image
    data = base64.b64decode(uri.split(",", 1)[1])
    return Image.open(io.BytesIO(data)).convert("RGBA")


def free_corner(img, side: int = 1):
    """Freie Fläche für den Frage-Haken nahe der oberen Kopfecke (Raster 100 × 100, Box wie fxQuestion bei 64 px)."""
    from PIL import Image
    n = 100
    a = img.getchannel("A").resize((n, n), Image.BILINEAR).load()
    m = [[a[x, y] > 60 for x in range(n)] for y in range(n)]
    at = lambda x, y: 0 <= x < n and 0 <= y < n and m[y][x]
    top = next(y for y in range(n) if any(m[y]))
    xs = [x for y in range(top, min(n, top + 22)) for x in range(n) if m[y][x]]
    hx = sum(xs) / len(xs)
    best = None
    for fy in range(14, 42):
        for fx in range(40, 104):
            x = fx if side > 0 else 100 - fx
            x0, x1 = (x - 9, x + 12) if side > 0 else (x - 12, x + 9)
            if any(at(xx, yy) for yy in range(fy - 19, fy + 16) for xx in range(x0, x1 + 1)):
                continue
            d = ((x - (hx + side * 24)) ** 2 + (fy - (top + 6)) ** 2) ** 0.5
            if best is None or d < best[0]:
                best = (d, x, fy)
    return [best[1], best[2], side] if best else None


def preview(uris, anchors, out_path: Path):
    from PIL import Image, ImageDraw
    tiles = [(label, mood, i, uri) for label, var in POOLS for mood in MOODS for i, uri in enumerate(uris[var][mood])]
    t, cols = 220, 8
    rows = (len(tiles) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * t, rows * (t + 28)), (250, 247, 242))
    dr = ImageDraw.Draw(sheet)
    for k, (label, mood, i, uri) in enumerate(tiles):
        x0, y0 = (k % cols) * t, (k // cols) * (t + 28)
        tile = Image.new("RGBA", (t, t), (232, 228, 220, 255))
        tile.alpha_composite(image_of(uri).resize((t, t)))
        sheet.paste(tile.convert("RGB"), (x0, y0))
        for g in range(1, 10):
            c = (200, 90, 70) if g == 5 else (160, 160, 180)
            dr.line([(x0 + g * t // 10, y0), (x0 + g * t // 10, y0 + t)], fill=c)
            dr.line([(x0, y0 + g * t // 10), (x0 + t, y0 + g * t // 10)], fill=c)
        a = anchors.get(pose_key(uri))
        if a:
            ax, ay = x0 + a[0] / 100 * t, y0 + a[1] / 100 * t
            dr.ellipse([ax - 5, ay - 5, ax + 5, ay + 5], outline=(184, 105, 75), width=3)
            dr.line([(ax, ay), (ax + a[2] * 18, ay)], fill=(184, 105, 75), width=3)
        dr.text((x0 + 4, y0 + t + 2), f"{label} · {mood} {i + 1}", fill=(0, 0, 0))
        dr.text((x0 + 4, y0 + t + 14), pose_key(uri) + ("" if a else "  FEHLT"), fill=(150, 40, 30) if not a else (90, 90, 90))
    sheet.save(out_path)
    print(f"Vorschau: {out_path}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--preview", type=Path, help="Kontaktbogen aller Lausch- & Frage-Posen mit Ankern schreiben")
    args = ap.parse_args()
    uris = load_uris()
    anchors = load_anchors()
    seen, missing = set(), []
    for label, var in POOLS:
        for mood in MOODS:
            for i, uri in enumerate(uris[var][mood]):
                key = pose_key(uri)
                seen.add(key)
                if key not in anchors:
                    missing.append((label, mood, i, uri, key))
    orphans = [k for k in anchors if k not in seen]
    if not missing and not orphans:
        print(f"✓ Alle {len(seen)} Lausch- & Frage-Posen haben einen Effekt-Anker.")
    for label, mood, i, uri, key in missing:
        guess = free_corner(image_of(uri)) if mood == "question" else None
        value = guess if guess else "[x, y, Seite]  /* Ohr in der Vorschau bestimmen */"
        print(f'  "{key}": {json.dumps(value) if guess else value}, // {label} · {mood} {i + 1}')
    for key in orphans:
        print(f"  verwaist (Pose nicht mehr im Bundle): {key}")
    if args.preview:
        preview(uris, anchors, args.preview)
    return 1 if missing or orphans else 0


if __name__ == "__main__":
    sys.exit(main())
