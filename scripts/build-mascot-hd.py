#!/usr/bin/env python3
"""Baut samples/mascot-hd-bundle.js: scharfe Maskottchen-Posen für große Anzeigen (Startseite, Konto,
Pausen-Erinnerung, Willkommen, Tagesrunde, Hausaufgaben).

Quelle sind die Gemini-Originale (weißer Hintergrund, 1024–2048 px) in design/gemini-output/. Jedes Original
wird per Bildvergleich der passenden Pose in samples/mascot-bundle.js bzw. samples/mascot-metal-bundle.js
zugeordnet. Daraus ergeben sich Stimmung, Standard/Metal und der Bildausschnitt (gleicher Rand wie die
kleine Pose). Dann wird der weiße Hintergrund freigestellt, auf HD_SIZE px verkleinert und als WebP eingebettet.
Die Farben werden pro Bild an die kleine Pose angeglichen (Gemini liefert hellere Ohren & Fell als der
eingebaute Bestand), damit der Bär groß und klein gleich aussieht.
Originale ohne passende Pose im Bundle werden übersprungen (erst ins normale Bundle einbauen).

Aufruf:
  python3 scripts/build-mascot-hd.py                 # Quelle: design/gemini-output/
  python3 scripts/build-mascot-hd.py --src <ordner>  # z. B. aus einem Worktree den Haupt-Checkout nutzen
Braucht Pillow mit WebP (python3 -m pip install pillow).
"""
import argparse
import base64
import colorsys
import io
import re
import sys
from pathlib import Path

try:
    from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps, ImageStat, features
except ImportError:
    sys.exit("Fehler: Pillow fehlt (python3 -m pip install pillow).")

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "samples" / "mascot-hd-bundle.js"
HD_SIZE = 384          # Kantenlänge: reicht für ~128 CSS-px auf 3×-Displays
WEBP_QUALITY = 86
MATCH_MAX = 16.0       # mittlere Abweichung (0–255) bis zu der ein Original als Treffer gilt
THUMB = 56
MOODS = ["idle", "listening", "happy", "awaiting", "question", "thinking", "break"]


def thumb(im: Image.Image) -> Image.Image:
    im = im.copy()
    im.thumbnail((THUMB, THUMB), Image.LANCZOS)
    can = Image.new("RGB", (THUMB, THUMB), (255, 255, 255))
    can.paste(im, ((THUMB - im.width) // 2, (THUMB - im.height) // 2))
    return can


def clampi(v: int, lo: int, hi: int) -> int:
    return max(lo, min(hi, v))


def alpha_bbox(alpha: Image.Image):
    return alpha.point(lambda a: 255 if a > 20 else 0).getbbox()


def pose_image(uri: str) -> Image.Image:
    return Image.open(io.BytesIO(base64.b64decode(uri.split(",", 1)[1]))).convert("RGBA")


def pose_thumb(uri: str):
    im = pose_image(uri)
    bbox = alpha_bbox(im.getchannel("A"))
    bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
    bg.alpha_composite(im)
    fill = max(bbox[2] - bbox[0], bbox[3] - bbox[1]) / im.width
    return thumb(bg.convert("RGB").crop(bbox)), fill


def cutout(im: Image.Image):
    """Weißen, mit dem Rand verbundenen Hintergrund freistellen (helle Flächen in der Figur bleiben)."""
    w, h = im.size
    mn = ImageChops.darker(ImageChops.darker(im.getchannel("R"), im.getchannel("G")), im.getchannel("B"))
    cand = mn.point(lambda v: 255 if v >= 232 else 0)
    seeds = [(x, y) for x in range(0, w, 64) for y in (0, h - 1)] + [(x, y) for y in range(0, h, 64) for x in (0, w - 1)]
    for p in seeds:
        if cand.getpixel(p) == 255:
            ImageDraw.floodfill(cand, p, 128)
    alpha = cand.point(lambda v: 0 if v == 128 else 255)
    # weißen Saum entfernen: Maske minimal schrumpfen, dann weich auslaufen lassen
    k = max(3, round(w / 700) * 2 + 1)
    return alpha.filter(ImageFilter.MinFilter(k)).filter(ImageFilter.GaussianBlur(w / 1400))


def _bands(px):
    """Mittlere HSV-Werte für Ohren/Wangen (Rot-Orange) und Fell-Mitteltöne."""
    ear, fur = [], []
    for r, g, b, a in px:
        if a < 200:
            continue
        h, sat, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        if (h < 0.08 or h > 0.95) and sat > 0.35 and v > 0.45:
            ear.append((h if h < 0.5 else h - 1, sat, v))
        elif sat < 0.25 and 0.35 < v < 0.85:
            fur.append((h, sat, v))
    avg = lambda lst: tuple(sum(x[i] for x in lst) / len(lst) for i in range(3)) if len(lst) > 40 else None
    return avg(ear), avg(fur)


def color_match(hd: Image.Image, ref: Image.Image) -> Image.Image:
    """Gleicht Ohren/Wangen und Fell-Mitteltöne der HD-Pose an die kleine Bestands-Pose an."""
    clamp = lambda x, lo, hi: max(lo, min(hi, x))
    e_hd, f_hd = _bands(hd.resize(ref.size, Image.LANCZOS).getdata())
    e_ref, f_ref = _bands(ref.getdata())
    ear = (0.0, 1.0, 1.0)
    fur = (1.0, 1.0)
    if e_hd and e_ref:
        ear = (clamp(e_ref[0] - e_hd[0], -0.02, 0.02), clamp(e_ref[1] / e_hd[1], 0.85, 1.15), clamp(e_ref[2] / e_hd[2], 0.7, 1.05))
    if f_hd and f_ref:
        fur = (clamp(f_ref[1] / max(f_hd[1], 1e-3), 0.85, 1.15), clamp(f_ref[2] / f_hd[2], 0.8, 1.05))
    out = []
    for r, g, b, a in hd.getdata():
        if a == 0:
            out.append((r, g, b, a))
            continue
        h, sat, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        # weiche Gewichte statt harter Masken, damit an Übergängen keine Kanten entstehen
        hue_d = min(abs(h), abs(h - 1))
        w_ear = clamp((sat - 0.25) / 0.15, 0, 1) * clamp((0.12 - hue_d) / 0.05, 0, 1) * clamp((v - 0.35) / 0.15, 0, 1)
        w_fur = (1 - w_ear) * clamp((0.32 - sat) / 0.1, 0, 1) * clamp((v - 0.25) / 0.1, 0, 1) * clamp((0.92 - v) / 0.08, 0, 1)
        h = (h + ear[0] * w_ear) % 1.0
        sat = clamp(sat * (1 + (ear[1] - 1) * w_ear + (fur[0] - 1) * w_fur), 0, 1)
        v = clamp(v * (1 + (ear[2] - 1) * w_ear + (fur[1] - 1) * w_fur), 0, 1)
        r2, g2, b2 = colorsys.hsv_to_rgb(h, sat, v)
        out.append((round(r2 * 255), round(g2 * 255), round(b2 * 255), a))
    res = Image.new("RGBA", hd.size)
    res.putdata(out)
    return res


def render_hd(im: Image.Image, fill: float, ref: Image.Image) -> bytes:
    alpha = cutout(im)
    rgba = im.copy()
    rgba.putalpha(alpha)
    fig = rgba.crop(alpha_bbox(alpha))
    side = round(max(fig.size) / fill)
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    # Lage wie die kleine Pose (Bestand ist unten bündig gesetzt): Mitte der Figur waagerecht, Unterkante gleich
    rb = alpha_bbox(ref.getchannel("A"))
    cx = (rb[0] + rb[2]) / 2 / ref.width * side
    bottom = rb[3] / ref.height * side
    x = clampi(round(cx - fig.width / 2), 0, side - fig.width)
    y = clampi(round(bottom - fig.height), 0, side - fig.height)
    canvas.paste(fig, (x, y), fig)
    small = color_match(canvas.resize((HD_SIZE, HD_SIZE), Image.LANCZOS), ref)
    buf = io.BytesIO()
    small.save(buf, "WEBP", quality=WEBP_QUALITY, method=6)
    return buf.getvalue()


def parse_std(src: str):
    poses = []
    block = re.search(r"const LAUSCHER_MASCOT_VARIANTS = \{(.*?)\n\};", src, re.S).group(1)
    for m in re.finditer(r"^\s+([a-z]+):\s*\[(.*?)\]", block, re.M | re.S):
        for i, uri in enumerate(re.findall(r'"(data:image/png;base64,[^"]+)"', m.group(2))):
            poses.append(("std", m.group(1), i, uri))
    return poses


def parse_metal(src: str):
    pool = dict(re.findall(r'^\s+(m_[a-z_0-9]+):\s*"(data:image/png;base64,[^"]+)"', src, re.M))
    block = re.search(r"const LAUSCHER_MASCOT_METAL_VARIANTS = \{(.*?)\n\};", src, re.S).group(1)
    poses = []
    for m in re.finditer(r"^\s+([a-z]+):\s*\[(.*?)\]", block, re.M | re.S):
        for i, key in enumerate(re.findall(r"LAUSCHER_MASCOT_METAL_POOL\.(m_[a-z_0-9]+)", m.group(2))):
            poses.append(("metal", m.group(1), i, pool[key]))
    return poses


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--src", type=Path, default=ROOT / "design" / "gemini-output", help="Ordner mit Gemini-Originalen")
    args = ap.parse_args()
    if not features.check("webp"):
        sys.exit("Fehler: Pillow wurde ohne WebP-Unterstützung gebaut.")
    if not args.src.is_dir():
        sys.exit(f"Fehler: Quellordner fehlt: {args.src} (in Worktrees ggf. --src auf den Haupt-Checkout setzen)")

    poses = parse_std((ROOT / "samples" / "mascot-bundle.js").read_text(encoding="utf-8"))
    poses += parse_metal((ROOT / "samples" / "mascot-metal-bundle.js").read_text(encoding="utf-8"))
    pose_data = [(p, *pose_thumb(p[3])) for p in poses]

    files = sorted(f for f in args.src.rglob("*") if f.suffix.lower() in (".jpg", ".jpeg", ".png"))
    entries, skipped = [], []
    for f in files:
        im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
        prev = im.copy()
        prev.thumbnail((512, 512))
        mask = ImageOps.invert(prev.convert("L")).point(lambda v: 255 if v > 28 else 0)
        bbox = mask.getbbox()
        if not bbox:
            skipped.append((f, "leer"))
            continue
        sc = im.width / prev.width
        t = thumb(im.crop(tuple(int(round(v * sc)) for v in bbox)))
        scores = [(sum(ImageStat.Stat(ImageChops.difference(t, pt)).mean) / 3, f, p, fl) for p, pt, fl in pose_data]
        if min(s[0] for s in scores) > MATCH_MAX:
            skipped.append((f, f"keine passende Pose im Bundle (Abweichung {min(s[0] for s in scores):.1f})"))
            continue
        entries += [s for s in scores if s[0] <= MATCH_MAX]

    # Eindeutige Zuordnung: bester Treffer zuerst, jedes Original und jede Pose nur einmal
    # (ähnliche Originale, z. B. zwei Fragen-Posen, landen so bei ihrer jeweils eigenen Pose)
    best, used_files = {}, set()
    for score, f, pose, fill in sorted(entries, key=lambda s: s[0]):
        key = pose[:3]
        if key in best or f in used_files:
            continue
        best[key] = {"file": f, "pool": pose[0], "mood": pose[1], "idx": pose[2], "fill": fill, "score": score, "uri": pose[3]}
        used_files.add(f)
    for f in files:
        if f not in used_files and not any(s[0] == f for s in skipped):
            skipped.append((f, "Pose schon durch ein ähnlicheres Original belegt"))

    out = {"std": {m: [] for m in MOODS}, "metal": {m: [] for m in MOODS}}
    total = 0
    for key in sorted(best, key=lambda k: (k[0], MOODS.index(k[1]), k[2])):
        e = best[key]
        im = ImageOps.exif_transpose(Image.open(e["file"])).convert("RGB")
        webp = render_hd(im, e["fill"], pose_image(e["uri"]))
        total += len(webp)
        out[e["pool"]][e["mood"]].append((e["file"].name, "data:image/webp;base64," + base64.b64encode(webp).decode("ascii")))

    def js_map(name, data):
        lines = [f"const {name} = {{"]
        for mood in MOODS:
            items = data[mood]
            lines.append(f"  {mood}: [" + ("" if items else "],"))
            for i, (fname, uri) in enumerate(items):
                lines.append(f"    // {fname}")
                lines.append(f'    "{uri}"' + ("," if i < len(items) - 1 else ""))
            if items:
                lines.append("  ],")
        lines[-1] = lines[-1].rstrip(",")
        lines.append("};")
        return "\n".join(lines)

    count = sum(len(v) for d in out.values() for v in d.values())
    js = "\n".join([
        f"// Lauscher • Maskottchen in HD ({count} Posen, {HD_SIZE} px WebP, transparent) für große Anzeigen.",
        "// Erzeugt von scripts/build-mascot-hd.py aus den Gemini-Originalen – nicht von Hand bearbeiten.",
        "// Wird nach dem Start im Hintergrund nachgeladen (loadMascotHdBundle in js/catalogs.js).",
        js_map("LAUSCHER_MASCOT_HD_VARIANTS", out["std"]),
        "",
        js_map("LAUSCHER_MASCOT_METAL_HD_VARIANTS", out["metal"]),
        "",
    ])
    OUT.write_text(js, encoding="utf-8")

    for pool in ("std", "metal"):
        print(f"{pool:5}: " + ", ".join(f"{m} {len(out[pool][m])}" for m in MOODS))
    for f, why in skipped:
        print(f"  übersprungen: {f.name} ({why})")
    print(f"✓ {OUT.relative_to(ROOT)} erzeugt: {count} Posen, {total / 1024:.0f} KB WebP, Datei {OUT.stat().st_size / 1024:.0f} KB.")


if __name__ == "__main__":
    main()
