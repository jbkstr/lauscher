#!/usr/bin/env python3
"""Baut kleine Maskottchen-Posen (168 px PNG, 256 Farben, transparent) aus Gemini-Originalen und trägt sie
in samples/mascot-bundle.js bzw. samples/mascot-metal-bundle.js ein.

Freistellen und Farbangleich kommen aus scripts/build-mascot-hd.py, damit klein und groß gleich aussehen.
Format wie der Bestand: Motiv höchstens 156 px, mittig in 168 × 168 px.

Aufruf:
  # neue Posen hinten an eine Stimmung anhängen (Farben an den Durchschnitt des Looks angeglichen)
  python3 scripts/build-mascot-small.py add --look standard --mood idle <bild> [<bild> …]
  # bestehende Posen ersetzen: Neuzeichnungen mit Vorlagen-Namen (hd_standard_idle_03.jpg), Platz bleibt gleich,
  # Farben an die bisherige kleine Pose angeglichen
  python3 scripts/build-mascot-small.py replace <hd_standard_idle_03.jpg> [<datei|ordner> …]
  # nur Vorschau (bisher | neu), am Bundle ändert sich nichts
  python3 scripts/build-mascot-small.py replace <ordner> --preview vorschau.png
  # Lücken aus BACKGROUND_HOLES (scripts/build-mascot-hd.py), die in den kleinen Posen noch weiß sind, durchsichtig
  # machen – nur dort, der Rest der Pose bleibt unverändert (ältere Posen sind anders aufbereitet als ihr Original)
  python3 scripts/build-mascot-small.py fix-holes [--preview vorschau.png]
Danach python3 scripts/build-mascot-hd.py laufen lassen (HD-Bundle ordnet die neuen Posen per Bildvergleich zu).
"""
import argparse
import base64
import importlib.util
import io
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
_spec = importlib.util.spec_from_file_location("build_mascot_hd", ROOT / "scripts" / "build-mascot-hd.py")
hd = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(hd)

SIZE = 168
MOTIF = 156
BUNDLES = {"standard": ROOT / "samples" / "mascot-bundle.js", "metal": ROOT / "samples" / "mascot-metal-bundle.js"}


def render_small(im: Image.Image, ref: Image.Image = None, target=None, name: str = "", like_ref: bool = False) -> Image.Image:
    """Original (weißer Hintergrund oder echter Alphakanal) → 168-px-Pose. ref: bisherige kleine Pose, target: Farbziel des Looks,
    name: Posen-Name (hd_standard_idle_03) für die geprüften Lücken aus BACKGROUND_HOLES.
    like_ref: Figur so groß und so platziert wie in ref (wie das HD-Skript) statt Motiv mittig in MOTIF px."""
    def placement(bbox):
        """(Skalierung, x, y) der Figur auf der 168-px-Fläche."""
        bw, bh = bbox[2] - bbox[0], bbox[3] - bbox[1]
        if like_ref:
            rb = hd.alpha_bbox(ref.getchannel("A"))
            side, x, y = hd.hd_placement(bw, bh, max(rb[2] - rb[0], rb[3] - rb[1]) / ref.width, ref)
            return SIZE / side, x * SIZE / side, y * SIZE / side
        sc = MOTIF / max(bw, bh)
        return sc, (SIZE - bw * sc) / 2, (SIZE - bh * sc) / 2

    def hole_is_background(center, bbox):
        # eingeschlossene weiße Fläche: durchsichtig, wenn sie es in der bisherigen kleinen Pose auch ist
        sc, ox, oy = placement(bbox)
        return hd.ref_alpha_at(ref, (center[0] - bbox[0]) * sc + ox, (center[1] - bbox[1]) * sc + oy) < 128

    def background_points(bbox):
        sc, ox, oy = placement(bbox)
        return [((px / 100 * SIZE - ox) / sc + bbox[0], (py / 100 * SIZE - oy) / sc + bbox[1]) for px, py, *_ in hd.BACKGROUND_HOLES.get(name, ())]

    alpha = hd.cutout(im, hole_is_background if ref is not None else None, background_points, name)
    rgba = im.convert("RGB").copy()
    rgba.putalpha(alpha)
    box = hd.alpha_bbox(alpha)
    fig = rgba.crop(box)
    sc, ox, oy = placement(box)
    w, h = max(1, round(fig.width * sc)), max(1, round(fig.height * sc))
    fig = fig.convert("RGBa").resize((w, h), Image.LANCZOS).convert("RGBA")
    canvas = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    # Die Figur bringt ihren Alphakanal schon mit. Als zusätzliche Maske
    # würde er die Deckkraft quadrieren und dünne Noten verschwinden lassen.
    canvas.paste(fig, (round(ox), round(oy)))
    return hd.color_match(canvas, ref, target=target)


HOLE_LIGHT = 215   # fix-holes: Lücke gilt in der kleinen Pose als noch weiß ab diesem dunkelsten Farbkanal
HOLE_DARK = 140    # … Randpixel bis zu diesem Wert bleiben unverändert (Kontur), hellere werden entmischt
HOLE_MAX_PX = 260  # … größere helle Flächen sind keine Lücke (Bauch, Buchseite): Abbruch


def _hole_seed(px, w, h, point):
    """Hellster fast neutraler, deckender Pixel bis 1 px um den Punkt (Prozent der Pose) oder None."""
    cx, cy = round(point[0] / 100 * w), round(point[1] / 100 * h)
    best = None
    for y in range(max(0, cy - 1), min(h, cy + 2)):
        for x in range(max(0, cx - 1), min(w, cx + 2)):
            r, g, b, a = px[x, y]
            v = min(r, g, b)
            if a > 200 and v >= HOLE_LIGHT and max(r, g, b) - v <= 40 and (best is None or v > best[0]):
                best = (v, (x, y))
    return best and best[1]


def has_light_hole(im: Image.Image, point) -> bool:
    """Ist die kleine Pose beim Punkt (Prozent der Pose, ±1 px) noch deckend hell (weiße Lücke)?"""
    return _hole_seed(im.load(), *im.size, point) is not None


def clear_small_hole(im: Image.Image, point) -> int:
    """Macht die helle Lücke beim Punkt (Prozent der Pose) in der kleinen Pose durchsichtig, ohne den Rest
    anzufassen: Kernpixel werden durchsichtig, Mischpixel am Rand zur Kontur werden entmischt (Weißanteil →
    Durchsichtigkeit). Liefert die Pixelzahl (0 = dort ist nichts Helles); ValueError, wenn die Fläche ausläuft."""
    px = im.load()
    w, h = im.size
    seed = _hole_seed(px, w, h, point)
    if seed is None:
        return 0

    def grows(p):
        r, g, b, a = px[p]
        return a > 200 and min(r, g, b) >= HOLE_LIGHT and max(r, g, b) - min(r, g, b) <= 40

    # helle Kernfläche (auch schräg verbunden: in 168 px sind schmale Lücken oft nur diagonale Pixelketten)
    region, todo = {seed}, [seed]
    while todo:
        x, y = todo.pop()
        for q in ((x + dx, y + dy) for dx in (-1, 0, 1) for dy in (-1, 0, 1)):
            if 0 <= q[0] < w and 0 <= q[1] < h and q not in region and grows(q):
                region.add(q)
                todo.append(q)
                if len(region) > HOLE_MAX_PX:
                    raise ValueError(f"helle Fläche bei {point} größer als {HOLE_MAX_PX} px – keine Lücke?")
    hole = tuple(sum(px[p][i] for p in region) / len(region) for i in range(3))
    hv = min(hole)
    ring = {(x + dx, y + dy) for x, y in region for dx in (-1, 0, 1) for dy in (-1, 0, 1)}
    for x, y in ring:
        if not (0 <= x < w and 0 <= y < h):
            continue
        r, g, b, a = px[x, y]
        v = min(r, g, b)
        if a == 0 or v <= HOLE_DARK:
            continue
        k = min(1.0, (v - HOLE_DARK) / max(1.0, hv - HOLE_DARK))  # Weißanteil des Pixels
        if k >= 0.95:
            px[x, y] = (r, g, b, 0)
        else:
            px[x, y] = tuple(max(0, min(255, round((c - k * hc) / (1 - k)))) for c, hc in zip((r, g, b), hole)) + (round(a * (1 - k)),)
    return len(region)


def png_uri(im: Image.Image) -> str:
    buf = io.BytesIO()
    im.quantize(colors=256, method=Image.Quantize.FASTOCTREE).save(buf, "PNG", optimize=True)
    return "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def look_target(look: str):
    """Mittlere Ohren-/Fellfarben aller Posen eines Looks (Farbziel für neue Posen ohne Vorbild)."""
    poses = [p for p in hd.load_poses() if p[0] == ("std" if look == "standard" else "metal")]
    bands = [hd._bands(hd.pose_image(p[3]).getdata()) for p in poses]
    avg = lambda vals: tuple(sum(v[i] for v in vals) / len(vals) for i in range(3)) if vals else None
    return avg([b[0] for b in bands if b[0]]), avg([b[1] for b in bands if b[1]])


def load_original(path: Path) -> Image.Image:
    return hd.load_original(path)  # RGBA bei echtem Alphakanal, sonst RGB mit weißem Hintergrund


# ---------- Bundle bearbeiten ----------

def _std_list(src: str, mood: str):
    block = re.search(r"const LAUSCHER_MASCOT_VARIANTS = \{\n(.*?)\n\};", src, re.S)
    m = re.search(rf"^  {mood}: \[\n(.*?)\n  \]", block.group(1), re.M | re.S)
    if not m:
        sys.exit(f"Fehler: Stimmung „{mood}“ fehlt in LAUSCHER_MASCOT_VARIANTS.")
    start = block.start(1) + m.start(1)
    return start, start + len(m.group(1)), m.group(1).split("\n")


def std_append(src: str, mood: str, uri: str) -> str:
    a, b, lines = _std_list(src, mood)
    lines[-1] = lines[-1].rstrip(",") + ","
    lines.append(f'    "{uri}"')
    return src[:a] + "\n".join(lines) + src[b:]


def std_replace(src: str, mood: str, idx: int, uri: str) -> str:
    a, b, lines = _std_list(src, mood)
    quoted = [i for i, line in enumerate(lines) if line.strip().startswith('"data:')]
    if idx >= len(quoted):
        sys.exit(f"Fehler: {mood} hat keine Pose Nr. {idx + 1}.")
    i = quoted[idx]
    lines[i] = f'    "{uri}"' + ("," if lines[i].rstrip().endswith(",") else "")
    return src[:a] + "\n".join(lines) + src[b:]


def _metal_list(src: str, mood: str):
    block = re.search(r"const LAUSCHER_MASCOT_METAL_VARIANTS = \{\n(.*?)\n\};", src, re.S)
    m = re.search(rf"^  {mood}: \[\n(.*?)\n  \]", block.group(1), re.M | re.S)
    if not m:
        sys.exit(f"Fehler: Stimmung „{mood}“ fehlt in LAUSCHER_MASCOT_METAL_VARIANTS.")
    start = block.start(1) + m.start(1)
    return start, start + len(m.group(1)), m.group(1).split("\n")


def metal_set_pool(src: str, key: str, uri: str) -> str:
    line = f'  {key}: "{uri}"'
    pat = re.compile(rf'^  {key}: "data:[^"]+"(,?)$', re.M)
    m = pat.search(src)
    if m:
        return src[:m.start()] + line + m.group(1) + src[m.end():]
    end = re.search(r"const LAUSCHER_MASCOT_METAL_POOL = \{\n(.*?)\n\};", src, re.S)
    body = end.group(1)
    return src[:end.start(1)] + body.rstrip(",") + ",\n" + line + src[end.end(1):]


def metal_append(src: str, mood: str, uri: str) -> str:
    used = set(re.findall(rf"^  (m_{mood}_\d+):", src, re.M))
    n = 1
    while f"m_{mood}_{n}" in used:
        n += 1
    key = f"m_{mood}_{n}"
    src = metal_set_pool(src, key, uri)
    a, b, lines = _metal_list(src, mood)
    lines[-1] = lines[-1].rstrip(",") + ","
    lines.append(f"    LAUSCHER_MASCOT_METAL_POOL.{key}")
    return src[:a] + "\n".join(lines) + src[b:]


def metal_replace(src: str, mood: str, idx: int, uri: str) -> str:
    _, _, lines = _metal_list(src, mood)
    keys = [re.search(r"\.(m_[a-z_0-9]+)", line).group(1) for line in lines if "LAUSCHER_MASCOT_METAL_POOL." in line]
    if idx >= len(keys):
        sys.exit(f"Fehler: {mood} hat keine Pose Nr. {idx + 1}.")
    return metal_set_pool(src, keys[idx], uri)


def update_count(src: str, look: str) -> str:
    if look == "standard":
        block = re.search(r"const LAUSCHER_MASCOT_VARIANTS = \{(.*?)\n\};", src, re.S).group(1)
        n = len(re.findall(r'^\s+(?:"data:|LAUSCHER_MASCOT_DATA_URIS\.)', block, re.M))
        return re.sub(r"\d+ Posen-Varianten", f"{n} Posen-Varianten", src, count=1)
    block = re.search(r"const LAUSCHER_MASCOT_METAL_POOL = \{(.*?)\n\};", src, re.S).group(1)
    n = len(re.findall(r"^  m_", block, re.M))
    return re.sub(r"\d+ dedizierte Pos", f"{n} dedizierte Pos", src, count=1)


# ---------- Vorschau ----------

def preview(rows, out: Path):
    """rows: [(titel, bisher|None, neu)] → Kontaktbogen auf hellem und dunklem Grund."""
    cell, pad = SIZE, 6
    w = 2 * 2 * (cell + pad) + pad
    sheet = Image.new("RGB", (w, len(rows) * (cell + 22) + pad), "white")
    d = ImageDraw.Draw(sheet)
    for r, (title, old, new) in enumerate(rows):
        y = r * (cell + 22) + 18
        d.text((pad, y - 15), title, fill=(60, 60, 60))
        for c, (img, bg) in enumerate([(old, (246, 241, 232)), (new, (246, 241, 232)), (old, (38, 42, 52)), (new, (38, 42, 52))]):
            x = pad + c * (cell + pad)
            tile = Image.new("RGBA", (cell, cell), bg + (255,))
            if img is not None:
                tile.alpha_composite(img)
            sheet.paste(tile.convert("RGB"), (x, y))
    sheet.save(out)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    sub = ap.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("add", help="neue Posen anhängen")
    a.add_argument("--look", choices=BUNDLES, default="standard")
    a.add_argument("--mood", choices=hd.MOODS, required=True)
    a.add_argument("files", type=Path, nargs="+")
    r = sub.add_parser("replace", help="Posen durch Neuzeichnungen (hd_<look>_<stimmung>_<nr>.*) ersetzen")
    r.add_argument("files", type=Path, nargs="+", help="Dateien oder Ordner")
    fx = sub.add_parser("fix-holes", help="noch weiße BACKGROUND_HOLES-Lücken in den kleinen Posen durchsichtig machen")
    for p in (a, r, fx):
        p.add_argument("--preview", type=Path, help="nur Vorschau-Bild schreiben, Bundle unverändert")
    args = ap.parse_args()

    rows, edits = [], {}
    if args.cmd == "fix-holes":
        poses = {hd.template_name(*p[:3]): p for p in hd.load_poses()}
        unknown = sorted(set(hd.BACKGROUND_HOLES) - set(poses))
        if unknown:
            sys.exit("Fehler: BACKGROUND_HOLES nennt unbekannte Posen: " + ", ".join(unknown))
        for name, points in hd.BACKGROUND_HOLES.items():
            points = [pt[:2] for pt in points if pt[2:] != ("hd",)]
            pool, mood, idx, uri = poses[name]
            old = hd.pose_image(uri)
            new = old.copy()
            sizes = []
            for pt in points:
                try:
                    sizes.append(clear_small_hole(new, pt))
                except ValueError as err:  # kleine Pose ist dort anders gezeichnet: Punkt auslassen
                    print(f"  übersprungen: {name}: {err}")
                    sizes.append(0)
            if not any(sizes):
                continue
            rows.append((f"{name}: {sum(1 for n in sizes if n)} Lücke(n), {sum(sizes)} px", old, new))
            look = "standard" if pool == "std" else "metal"
            edits.setdefault(look, []).append(("replace", mood, idx, png_uri(new), "Lücken freigestellt"))
        if not rows:
            print("✓ Keine kleine Pose ist an den BACKGROUND_HOLES-Punkten noch weiß.")
            return
    elif args.cmd == "add":
        target = look_target(args.look)
        for f in args.files:
            new = render_small(load_original(f), target=target)
            rows.append((f"{args.look} {args.mood} + {f.name}", None, new))
            edits.setdefault(args.look, []).append(("add", args.mood, None, png_uri(new), f.name))
    else:
        files = []
        for f in args.files:
            files += sorted(x for x in f.rglob("*") if x.suffix.lower() in (".jpg", ".jpeg", ".png")) if f.is_dir() else [f]
        poses = {hd.template_name(*p[:3]): p for p in hd.load_poses()}
        for f in files:
            m = hd.TEMPLATE_RE.match(f.stem)
            name = m and f"hd_{m.group(1)}_{m.group(2)}_{int(m.group(3)):02d}"
            if not name or name not in poses:
                print(f"  übersprungen: {f.name} (kein Vorlagen-Name einer vorhandenen Pose)")
                continue
            pool, mood, idx, uri = poses[name]
            old = hd.pose_image(uri)
            new = render_small(load_original(f), ref=old, name=name)
            rows.append((f"{name} ← {f.name}", old, new))
            look = "standard" if pool == "std" else "metal"
            edits.setdefault(look, []).append(("replace", mood, idx, png_uri(new), f.name))

    if args.preview:
        preview(rows, args.preview)
        print(f"✓ Vorschau: {args.preview} ({len(rows)} Posen, Spalten: bisher | neu auf hell, bisher | neu auf dunkel)")
        return
    for look, items in edits.items():
        path = BUNDLES[look]
        src = path.read_text(encoding="utf-8")
        for kind, mood, idx, uri, fname in items:
            if look == "standard":
                src = std_append(src, mood, uri) if kind == "add" else std_replace(src, mood, idx, uri)
            else:
                src = metal_append(src, mood, uri) if kind == "add" else metal_replace(src, mood, idx, uri)
            print(f"  {kind:7} {look} {mood}{'' if idx is None else f' Nr. {idx + 1}'} ← {fname} ({len(uri) * 3 // 4 // 1024} KB)")
        path.write_text(update_count(src, look), encoding="utf-8")
        print(f"✓ {path.relative_to(ROOT)} aktualisiert.")


if __name__ == "__main__":
    main()
