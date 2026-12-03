#!/usr/bin/env python3
"""Exportiert alle Maskottchen-Posen ohne hochaufgelöstes Original als Vorlagen zum Neuzeichnen in Gemini.

Jede Vorlage heißt wie die Pose, die sie ersetzen soll (z. B. hd_standard_idle_03.png). Gemini bekommt sie
auf weißem Hintergrund und auf 512 px vergrößert (wie die Referenzen im Gemini-Kit). Unter genau diesem Namen
kommt die Neuzeichnung zurück nach design/gemini-output/<datum>/; scripts/build-mascot-hd.py ordnet sie dann
über den Namen zu. Dazu entstehen overview.jpg (alle Vorlagen mit Namen) und quality_reference_standard.jpg /
quality_reference_metal.jpg (je ein scharfes Gemini-Original als Maßstab für Linien & Fell) sowie
eye_reference.jpg (Köpfe mit dem aktuellen Augen-Stil, zum Angleichen alter „Knopfaugen“).

Aufruf:
  python3 scripts/export-mascot-redraw-templates.py                       # nach design/gemini-redraw/templates/
  python3 scripts/export-mascot-redraw-templates.py --src <originale> --out <ordner>
Anleitung: design/gemini-visual-kit/redraw-hd.md
"""
import argparse
import importlib.util
import math
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("build_mascot_hd", ROOT / "scripts" / "build-mascot-hd.py")
hd = importlib.util.module_from_spec(spec)
spec.loader.exec_module(hd)

SIZE = 512
# Reihenfolge = Priorität: Stimmungen, die groß zu sehen sind (Startseite, Pause, Willkommen) zuerst
PRIORITY = ["idle", "break", "happy", "listening", "awaiting", "question", "thinking"]
# Originale für eye_reference.jpg (Dateiname ohne Endung): geradeaus, zur Seite, nach oben – Standard & Metal
EYE_REFERENCE_SOURCES = ["gemini-idle02", "gemini-question03", "gemini-thinking03",
                         "metal-awaiting01", "metal-idle03", "metal-thinking01"]


def head_crop(im):
    """Schneidet den Kopf (oberer Teil der Figur) aus einem Original auf weißem Grund."""
    im = im.convert("RGB")
    mn = ImageChops.darker(ImageChops.darker(im.getchannel("R"), im.getchannel("G")), im.getchannel("B"))
    x0, y0, x1, y1 = mn.point(lambda v: 255 if v < 225 else 0).getbbox()
    return im.crop((x0, y0, x1, y0 + round((y1 - y0) * 0.5)))


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--src", type=Path, default=ROOT / "design" / "gemini-output", help="Ordner mit Gemini-Originalen")
    ap.add_argument("--out", type=Path, default=ROOT / "design" / "gemini-redraw" / "templates", help="Zielordner")
    args = ap.parse_args()
    if not args.src.is_dir():
        sys.exit(f"Fehler: Quellordner fehlt: {args.src} (in Worktrees ggf. --src auf den Haupt-Checkout setzen)")

    poses = hd.load_poses()
    best, _ = hd.match_originals(args.src, poses)
    missing = [p for p in poses if p[:3] not in best]
    missing.sort(key=lambda p: (p[0] != "std", PRIORITY.index(p[1]), p[2]))

    args.out.mkdir(parents=True, exist_ok=True)
    for old in list(args.out.glob("hd_*.png")) + list(args.out.glob("quality_reference_*.jpg")):
        old.unlink()
    tiles = []
    for pool, mood, idx, uri in missing:
        name = hd.template_name(pool, mood, idx)
        im = hd.pose_image(uri)
        big = im.resize((SIZE, SIZE), Image.LANCZOS)
        white = Image.new("RGBA", (SIZE, SIZE), (255, 255, 255, 255))
        white.alpha_composite(big)
        white.convert("RGB").save(args.out / f"{name}.png", optimize=True)
        tiles.append((name, white))

    # Qualitäts-Referenzen: je ein scharfes Original pro Look, an dem Gemini Linien & Fell ausrichtet
    for pool, label in (("std", "standard"), ("metal", "metal")):
        refs = sorted((e for e in best.values() if e["pool"] == pool and e["score"] > 0),
                      key=lambda e: (PRIORITY.index(e["mood"]), e["idx"]))
        if refs:
            ref = Image.open(refs[0]["file"]).convert("RGB")
            ref.thumbnail((1024, 1024), Image.LANCZOS)
            ref.save(args.out / f"quality_reference_{label}.jpg", quality=92)

    # Augen-Referenz: Köpfe aus scharfen Originalen mit offenen Augen in verschiedenen Blickrichtungen.
    # Damit gleicht Gemini alte „Knopfaugen“ an den aktuellen Augen-Stil an (siehe redraw-hd.md).
    heads = []
    for name in EYE_REFERENCE_SOURCES:
        hit = next(iter(sorted(args.src.rglob(name + ".*"))), None)
        if hit:
            heads.append(head_crop(Image.open(hit)))
    if heads:
        cols_e = 3
        cw, ch = 480, 360
        eyes = Image.new("RGB", (cols_e * cw, math.ceil(len(heads) / cols_e) * ch), (255, 255, 255))
        for i, head in enumerate(heads):
            head.thumbnail((cw - 20, ch - 20), Image.LANCZOS)
            eyes.paste(head, ((i % cols_e) * cw + (cw - head.width) // 2, (i // cols_e) * ch + (ch - head.height) // 2))
        eyes.save(args.out / "eye_reference.jpg", quality=92)

    # Übersicht mit Namen
    cols, tile, label_h = 8, 200, 26
    rows = math.ceil(len(tiles) / cols)
    sheet = Image.new("RGB", (cols * tile, rows * (tile + label_h)), (255, 255, 255))
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype(str(ROOT / "fonts" / "Andika" / "Andika-Regular.ttf"), 13)
    except OSError:
        font = ImageFont.load_default()
    for i, (name, im) in enumerate(tiles):
        x, y = (i % cols) * tile, (i // cols) * (tile + label_h)
        sheet.paste(im.convert("RGB").resize((tile, tile), Image.LANCZOS), (x, y))
        draw.text((x + 6, y + tile + 4), name.removeprefix("hd_"), fill=(47, 51, 64), font=font)
    sheet.save(args.out / "overview.jpg", quality=88)

    std = sum(1 for p in missing if p[0] == "std")
    print(f"✓ {len(missing)} Vorlagen ({std} Standard, {len(missing) - std} Metal) in {args.out}")
    print(f"  Mit Original (schon scharf): {len(best)} Posen. Übersicht: {args.out / 'overview.jpg'}")


if __name__ == "__main__":
    main()
