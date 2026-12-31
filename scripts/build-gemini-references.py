#!/usr/bin/env python3
"""Baut die Bild-Referenzen für den Gemini-Skill (design/gemini-visual-kit/) aus den aktuellen HD-Posen neu.

Erzeugt:
  references/ref_<stimmung>.png, references/metal_ref_<stimmung>.png  Grundposen einzeln, 512 px auf Weiß
  references/mascot-model-sheet.png      Modellblatt der 8 Grundstimmungen
  references/mascot-standard-all.png     alle Standard-Posen, eine Zeile pro Stimmung, mit Namen
  references/mascot-metal-all.png        alle Metal-Posen, ebenso
  references/delivery-check.png          Abgabe-Probe: transparent auf hellem & dunklem Grund, Größenprobe 48/96 px
  references/app-screenshots.png         nur mit --screens: drei Handy-Screenshots nebeneinander
  poses/<standard|metal>/<look>_<stimmung>_<nr>.jpg   jede Pose einzeln, 512 px auf Weiß (zum Anhängen im Chat)
  lauscher-art-director/lauscher-references.pdf       alles als eine PDF (Skills nehmen keine PNG/JPG an)

Quelle sind samples/mascot-hd-bundle.js (384 px, Reihenfolge = Platz in der Varianten-Liste) und für das Logo-
Brustbild samples/mascot-start-bundle.js (nur klein vorhanden). Farbpalette und App-Icon bleiben, wie sie sind.
Weiß statt transparent, weil manche Bild-KIs angehängte Transparenz als Schwarz lesen.

Aufruf:
  python3 scripts/build-gemini-references.py
  python3 scripts/build-gemini-references.py --screens <ordner>   # home-light.png, exercise-light.png, home-metal.png
"""
import argparse
import base64
import io
import re
import shutil
import sys
from pathlib import Path

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    sys.exit("Fehler: Pillow fehlt (python3 -m pip install pillow).")

ROOT = Path(__file__).resolve().parent.parent
KIT = ROOT / "design" / "gemini-visual-kit"
REFS = KIT / "references"
POSES = KIT / "poses"
PDF = KIT / "lauscher-art-director" / "lauscher-references.pdf"
FONT_DIR = ROOT / "fonts" / "Andika"
MOODS = ["idle", "listening", "happy", "awaiting", "question", "thinking", "break"]
MOOD_INFO = {
    "logo": "Brustbild / Logo",
    "idle": "Startseite, neutral",
    "listening": "Audio läuft, hört zu",
    "happy": "Richtige Antwort",
    "awaiting": "Wartet auf Antwort",
    "question": "Falsch / unsicher",
    "thinking": "Grübelt, Teilerfolg",
    "break": "Pause-Erinnerung",
}
BG = (243, 239, 232)        # warmes Papier wie die übrigen Referenzbögen
INK = (34, 34, 40)
MUTED = (96, 96, 104)
SINGLE = 512
POSE_JPEG_QUALITY = 90
SCREEN_NAMES = [("home-light", "Startseite (Theme Waldlichtung, hell)"),
                ("exercise-light", "Übung: Lauscher als Sticker auf der Bühne"),
                ("home-metal", "Startseite (Theme Metal, dunkel)")]


def font(size: int, bold: bool = False):
    return ImageFont.truetype(str(FONT_DIR / ("Andika-Bold.ttf" if bold else "Andika-Regular.ttf")), size)


def decode(uri: str) -> Image.Image:
    return Image.open(io.BytesIO(base64.b64decode(uri.split(",", 1)[1]))).convert("RGBA")


def load_hd():
    """{'standard'|'metal': {stimmung: [(name, bild), …]}} in Bundle-Reihenfolge."""
    src = (ROOT / "samples" / "mascot-hd-bundle.js").read_text(encoding="utf-8")
    metal_hd = ROOT / "samples" / "mascot-metal-hd-bundle.js"
    if metal_hd.is_file():
        src += "\n" + metal_hd.read_text(encoding="utf-8")
    out = {"standard": {m: [] for m in MOODS}, "metal": {m: [] for m in MOODS}}
    for name, uri in re.findall(r"// (hd_\w+) ←[^\n]*\n\s*\"(data:image/[a-z]+;base64,[^\"]+)\"", src):
        _, look, mood, _nr = name.split("_")
        out[look][mood].append((name, decode(uri)))
    return out


def load_logo() -> Image.Image:
    src = (ROOT / "samples" / "mascot-start-bundle.js").read_text(encoding="utf-8")
    m = re.search(r"\blogo: \"(data:image/[a-z]+;base64,[^\"]+)\"", src)
    if not m:
        sys.exit("Fehler: Logo-Brustbild in samples/mascot-start-bundle.js nicht gefunden.")
    return decode(m.group(1))


def fit(fig: Image.Image, side: int, fill: float = 0.9, bg=(255, 255, 255)) -> Image.Image:
    """Figur zuschneiden, auf fill × side einpassen, mittig auf einfarbigen Grund setzen."""
    box = fig.getchannel("A").point(lambda a: 255 if a > 20 else 0).getbbox()
    fig = fig.crop(box)
    sc = side * fill / max(fig.size)
    fig = fig.resize((max(1, round(fig.width * sc)), max(1, round(fig.height * sc))), Image.LANCZOS)
    can = Image.new("RGBA", (side, side), bg + (255,))
    can.alpha_composite(fig, ((side - fig.width) // 2, (side - fig.height) // 2))
    return can.convert("RGB")


def header(draw: ImageDraw.ImageDraw, title: str, sub: str):
    draw.text((24, 16), title, font=font(34, True), fill=INK)
    draw.text((24, 62), sub, font=font(18), fill=MUTED)


def model_sheet(hd, logo) -> Image.Image:
    cell, cols = 330, 4
    figs = [("logo", logo)] + [(m, hd["standard"][m][0][1]) for m in MOODS]
    sheet = Image.new("RGB", (cell * cols, 100 + 2 * (cell + 70)), BG)
    d = ImageDraw.Draw(sheet)
    header(d, "Lauscher – Modellblatt: die 8 Grundstimmungen",
           "Grundpose je Stimmung, wie in der App (HD, 384 px; Logo nur klein vorhanden). Hintergrund in der App transparent.")
    for i, (mood, fig) in enumerate(figs):
        x, y = (i % cols) * cell, 100 + (i // cols) * (cell + 70)
        sheet.paste(fit(fig, cell - 20, 0.92, BG), (x + 10, y))
        d.text((x + 14, y + cell - 12), mood, font=font(22, True), fill=INK)
        d.text((x + 14, y + cell + 16), MOOD_INFO[mood], font=font(17), fill=MUTED)
    return sheet


def all_sheet(hd, look: str) -> Image.Image:
    rows = hd[look]
    thumb, label_w = 150, 190
    cols = max(len(v) for v in rows.values())
    total = sum(len(v) for v in rows.values())
    row_h = thumb + 30
    sheet = Image.new("RGB", (label_w + cols * thumb + 20, 100 + len(MOODS) * row_h + 10), BG)
    d = ImageDraw.Draw(sheet)
    title = "Standard-Look" if look == "standard" else "Metal-Look"
    header(d, f"Lauscher – alle {total} Posen im {title}",
           "Eine Zeile pro Stimmung, links die Grundpose. Name unter dem Bild = Dateiname der Einzelpose in poses/.")
    for r, mood in enumerate(MOODS):
        y = 100 + r * row_h
        d.text((20, y + 50), mood, font=font(24, True), fill=INK)
        d.text((20, y + 82), f"{len(rows[mood])} Posen", font=font(17), fill=MUTED)
        for c, (name, fig) in enumerate(rows[mood]):
            x = label_w + c * thumb
            sheet.paste(fit(fig, thumb - 8, 0.92, BG), (x + 4, y))
            d.text((x + 8, y + thumb - 6), pose_file(name).rsplit(".", 1)[0], font=font(13), fill=MUTED)
    return sheet


def delivery_check(hd) -> Image.Image:
    """Zeigt, wie eine fertige Abgabe aussehen muss: dieselbe Pose auf hellem, dunklem und farbigem Grund
    (Lücken durchsichtig, helle Teile der Figur deckend) und in App-Größe."""
    # Pose mit Lücke zwischen Arm und Körper (Pfote in der Hüfte), damit die Transparenz in Lücken sichtbar wird
    fig = next((f for n, f in hd["standard"]["idle"] if n == "hd_standard_idle_02"), hd["standard"]["idle"][0][1])
    sheet = Image.new("RGB", (1320, 900), BG)
    d = ImageDraw.Draw(sheet)
    header(d, "Abgabe-Probe: echte Transparenz",
           "PNG mit Alphakanal. Die Figur muss auf jedem App-Hintergrund funktionieren – kein weißer Rand, kein Schatten.")
    grounds = [((250, 247, 242), "Waldlichtung hell"), ((33, 35, 41), "Waldlichtung dunkel"),
               ((9, 10, 13), "Metal"), ((184, 224, 200), "Salbei-Akzent")]
    for i, (col, label) in enumerate(grounds):
        x = 24 + i * 322
        sheet.paste(fit(fig, 300, 0.9, col), (x, 110))
        d.text((x, 420), label, font=font(18, True), fill=INK)
    notes = [
        "Richtig: Hintergrund überall durchsichtig, auch in Lücken (zwischen Arm und Körper, Kabel- und Ständer-Schlaufen).",
        "Richtig: Helle Teile der Figur bleiben voll deckend: Augenweiß, Bauch, Notenblätter, Buchseiten, Glas.",
        "Falsch: ein gemaltes Grau-Weiß-Karomuster statt echter Transparenz, Bodenschatten oder Rahmen.",
        "Größenprobe: So klein erscheint Lauscher in Übungen (48 px) und auf der Startseite (96 px). Gesicht und Geste",
        "müssen auch dort klar lesbar sein.",
    ]
    for i, line in enumerate(notes):
        d.text((24, 470 + i * 30), line, font=font(19), fill=INK if i < 3 else MUTED)
    for j, (size, col) in enumerate([(48, (250, 247, 242)), (96, (250, 247, 242)), (48, (33, 35, 41)), (96, (33, 35, 41))]):
        x = 24 + j * 180
        pad = Image.new("RGB", (150, 150), col)
        small = fit(fig, size, 0.95, col)
        pad.paste(small, ((150 - size) // 2, (150 - size) // 2))
        sheet.paste(pad, (x, 640))
        d.text((x, 800), f"{size} px", font=font(17), fill=MUTED)
    return sheet


def screens_sheet(folder: Path) -> Image.Image:
    shots = [(Image.open(folder / f"{n}.png").convert("RGB"), label) for n, label in SCREEN_NAMES]
    w = 400
    shots = [(im.resize((w, round(im.height * w / im.width)), Image.LANCZOS), label) for im, label in shots]
    h = max(im.height for im, _ in shots)
    sheet = Image.new("RGB", (40 + len(shots) * (w + 40), h + 110), BG)
    d = ImageDraw.Draw(sheet)
    for i, (im, label) in enumerate(shots):
        x = 40 + i * (w + 40)
        d.text((x, 30), label, font=font(19), fill=INK)
        sheet.paste(im, (x, 80))
    return sheet


def pose_file(name: str) -> str:
    _, look, mood, nr = name.split("_")
    return f"{look}_{mood}_{nr}.jpg"


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--screens", type=Path, help="Ordner mit home-light.png, exercise-light.png, home-metal.png")
    args = ap.parse_args()
    hd, logo = load_hd(), load_logo()
    missing = [f"{look} {m}" for look in hd for m in MOODS if not hd[look][m]]
    if missing:
        sys.exit("Fehler: keine HD-Pose für " + ", ".join(missing))

    pages = []
    sheet = model_sheet(hd, logo)
    sheet.save(REFS / "mascot-model-sheet.png", optimize=True)
    pages.append(sheet)
    for mood in ["logo"] + MOODS:
        img = fit(logo if mood == "logo" else hd["standard"][mood][0][1], SINGLE)
        img.save(REFS / f"ref_{mood}.png", optimize=True)
        pages.append(img)
    for look in ("standard", "metal"):
        sheet = all_sheet(hd, look)
        sheet.save(REFS / f"mascot-{look}-all.png", optimize=True)
        if look == "metal":
            for mood in MOODS:
                img = fit(hd["metal"][mood][0][1], SINGLE)
                img.save(REFS / f"metal_ref_{mood}.png", optimize=True)
                pages.append(img)
        pages.append(sheet)
    check = delivery_check(hd)
    check.save(REFS / "delivery-check.png", optimize=True)
    pages.append(check)
    if args.screens:
        screens_sheet(args.screens).save(REFS / "app-screenshots.png", optimize=True)
    pages += [Image.open(REFS / "color-palette.png").convert("RGB"), Image.open(REFS / "app-icon.jpg").convert("RGB"),
              Image.open(REFS / "app-screenshots.png").convert("RGB")]

    # Einzelposen zum Anhängen: alter Bestand wird komplett ersetzt
    count = 0
    for look in ("standard", "metal"):
        folder = POSES / look
        if folder.exists():
            shutil.rmtree(folder)
        folder.mkdir(parents=True)
        for mood in MOODS:
            for name, fig in hd[look][mood]:
                fit(fig, SINGLE).save(folder / pose_file(name), quality=POSE_JPEG_QUALITY, optimize=True)
                count += 1

    pages[0].save(PDF, save_all=True, append_images=pages[1:], resolution=110, quality=88)
    print(f"✓ {PDF.relative_to(ROOT)}: {len(pages)} Seiten, {PDF.stat().st_size // 1024} KB")
    print(f"✓ {REFS.relative_to(ROOT)}/ aktualisiert, {count} Einzelposen in {POSES.relative_to(ROOT)}/")


if __name__ == "__main__":
    main()
