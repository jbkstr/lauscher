#!/usr/bin/env python3
"""Baut die Bild-Referenzen für den Gemini-Skill (design/gemini-visual-kit/) aus den aktuellen HD-Posen neu.

Erzeugt:
  references/ref_<stimmung>.png, references/metal_ref_<stimmung>.png  Grundposen einzeln, 512 px auf Weiß
  references/mascot-model-sheet.png      Modellblatt der 8 Grundstimmungen
  references/mascot-standard-all.png     alle Standard-Posen, eine Zeile pro Stimmung, mit Namen
  references/mascot-metal-all.png        alle Metal-Posen, ebenso
  references/delivery-check.png          Abgabe-Probe für Transparenz und Größen von 42 bis 129 px
  references/color-palette.png           Figur, Icon und aktuelle App-Farben
  references/learning-moments.png        Ausdruck beim Zuhören, Fragen, Vergleichen und Freuen
  references/app-screenshots.png         nur mit --screens: drei Handy-Screenshots nebeneinander
  poses/<standard|metal>/<look>_<stimmung>_<nr>.jpg   jede Pose einzeln, 512 px auf Weiß (zum Anhängen im Chat)
  lauscher-art-director/lauscher-references.pdf       alles als eine PDF (Skills nehmen keine PNG/JPG an)

Quelle sind samples/mascot-hd-bundle.js (384 px, Reihenfolge = Platz in der Varianten-Liste) und für das Logo-
Brustbild samples/mascot-bundle.js (nur klein vorhanden). App-Icon und Charaktermodell bleiben unverändert.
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
    from PIL import Image, ImageColor, ImageDraw, ImageFont
except ImportError:
    sys.exit("Fehler: Pillow fehlt (python3 -m pip install pillow).")

ROOT = Path(__file__).resolve().parent.parent
KIT = ROOT / "design" / "gemini-visual-kit"
REFS = KIT / "references"
POSES = KIT / "poses"
PDF = KIT / "lauscher-art-director" / "lauscher-references.pdf"
FONT_DIR = ROOT / "scripts" / "android" / "res" / "font"
MOODS = ["idle", "listening", "happy", "awaiting", "question", "thinking", "break"]
MOOD_INFO = {
    "logo": "Brustbild / Logo",
    "idle": "Startseite, neutral",
    "listening": "Audio läuft, hört zu",
    "happy": "Richtige Antwort",
    "awaiting": "Wartet auf Antwort",
    "question": "Offene Frage, sucht den Ton",
    "thinking": "Grübelt oder vergleicht",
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
    weight = "bold" if bold else "regular"
    return ImageFont.truetype(str(FONT_DIR / f"lauscher_sans_{weight}.ttf"), size)


def decode(uri: str) -> Image.Image:
    return Image.open(io.BytesIO(base64.b64decode(uri.split(",", 1)[1]))).convert("RGBA")


def load_hd():
    """Nach Einsatz in der App gruppieren, dabei die HD-Dateinamen beibehalten."""
    src = (ROOT / "samples" / "mascot-hd-bundle.js").read_text(encoding="utf-8")
    metal_hd = ROOT / "samples" / "mascot-metal-hd-bundle.js"
    if metal_hd.is_file():
        src += "\n" + metal_hd.read_text(encoding="utf-8")
    out = {"standard": {m: [] for m in MOODS}, "metal": {m: [] for m in MOODS}}
    for name, uri in re.findall(r"// (hd_\w+) ←[^\n]*\n\s*\"(data:image/[a-z]+;base64,[^\"]+)\"", src):
        _, look, mood, _nr = name.split("_")
        # Wie standardMascotVariants in js/themes-mascot.js. Die ursprüngliche
        # Kennung bleibt für die Zuordnung zu den Originalzeichnungen erhalten.
        if name == "hd_standard_question_11":
            mood = "happy"
        out[look][mood].append((name, decode(uri)))
    return out


def load_logo() -> Image.Image:
    src = (ROOT / "samples" / "mascot-bundle.js").read_text(encoding="utf-8")
    m = re.search(r"\blogo: \"(data:image/[a-z]+;base64,[^\"]+)\"", src)
    if not m:
        sys.exit("Fehler: Logo-Brustbild in samples/mascot-bundle.js nicht gefunden.")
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
           "Je Zeile eine Stimmung, links die Grundpose. Die Bildnamen bleiben auch bei geänderter Verwendung erhalten.")
    for r, mood in enumerate(MOODS):
        y = 100 + r * row_h
        d.text((20, y + 50), mood, font=font(24, True), fill=INK)
        d.text((20, y + 82), f"{len(rows[mood])} Posen", font=font(17), fill=MUTED)
        for c, (name, fig) in enumerate(rows[mood]):
            x = label_w + c * thumb
            sheet.paste(fit(fig, thumb - 8, 0.92, BG), (x + 4, y))
            d.text((x + thumb // 2, y + thumb - 6), Path(pose_file(name)).stem, anchor="ma", font=font(13), fill=MUTED)
    return sheet


def theme_color(css: str, selector: str, token: str = "bg-base") -> str:
    block = re.search(rf"^{re.escape(selector)}\s*\{{([^}}]*)\}}", css, re.M)
    color = block and re.search(rf"--{re.escape(token)}:\s*(#[0-9a-fA-F]{{6}});", block[1])
    if not color:
        sys.exit(f"Fehlender Farbwert in tokens-themes.css für {selector} --{token}")
    return color[1]


def color_palette(css: str) -> Image.Image:
    sheet = Image.new("RGB", (1320, 900), BG)
    d = ImageDraw.Draw(sheet)
    groups = [
        ("Charaktermodell 1.0", [("Creme", "#F4E8D5"), ("Fell hell", "#B9A793"), ("Fell mittel", "#8F7D6C"),
                               ("Ringe und Pfoten", "#654B3B"), ("Tusche", "#483A2F"), ("Innenohr", "#D9805F")]),
        ("App-Icon", [("Salbeigrün", "#B1C4B5"), ("Ohrform", "#243545"), ("Koralle", "#FF6A52")]),
        ("Hintergründe der App · Auswahl", [
            ("Waldlichtung hell", theme_color(css, ":root")),
            ("Waldlichtung dunkel", theme_color(css, ':root[data-appearance="dark"]')),
            ("Morgentau", theme_color(css, ':root[data-theme="morgentau"]')),
            ("Abenddämmerung", theme_color(css, ':root[data-theme="abenddaemmerung"]')),
            ("Konzertsaal", theme_color(css, ':root[data-theme="konzertsaal"]')),
            ("Mitternachts-Jazz", theme_color(css, ':root[data-theme="mitternacht"][data-appearance="dark"]')),
            ("Metal", theme_color(css, ':root[data-theme="metal"][data-appearance="dark"]'))]),
        ("Akzente · Waldlichtung hell", [(label, theme_color(css, ":root", token)) for label, token in [
            ("Salbei", "sage"), ("Pfirsich", "peach"), ("Flieder", "lilac"),
            ("Salbei kräftig", "sage-strong"), ("Text", "raccoon-dark")]]),
    ]
    for row, (title, colors) in enumerate(groups):
        y = 16 + row * 220
        d.text((24, y), title, font=font(24, True), fill=INK)
        for col, (label, color) in enumerate(colors):
            x = 24 + col * 184
            d.rounded_rectangle((x, y + 46, x + 168, y + 140), 12, color, outline="#C9C4BA")
            d.text((x, y + 146), color, font=font(18, True), fill=INK)
            d.text((x, y + 172), label, font=font(16), fill=MUTED)
    return sheet


def delivery_check(hd, css: str) -> Image.Image:
    """Zeigt, wie eine fertige Abgabe aussehen muss: dieselbe Pose auf hellem, dunklem und farbigem Grund
    (Lücken durchsichtig, helle Teile der Figur deckend) und in App-Größe."""
    # Pose mit Lücke zwischen Arm und Körper (Pfote in der Hüfte), damit die Transparenz in Lücken sichtbar wird
    fig = next((f for n, f in hd["standard"]["idle"] if n == "hd_standard_idle_02"), hd["standard"]["idle"][0][1])
    sheet = Image.new("RGB", (1320, 900), BG)
    d = ImageDraw.Draw(sheet)
    header(d, "Abgabe-Probe: echte Transparenz",
           "PNG mit Alphakanal. Die Figur muss auf jedem App-Hintergrund funktionieren – kein weißer Rand, kein Schatten.")
    grounds = [
        (ImageColor.getrgb(theme_color(css, ":root")), "Waldlichtung hell"),
        (ImageColor.getrgb(theme_color(css, ':root[data-appearance="dark"]')), "Waldlichtung dunkel"),
        (ImageColor.getrgb(theme_color(css, ':root[data-theme="metal"][data-appearance="dark"]')), "Metal"),
        ((90, 218, 210), "Türkis zur Kantenprüfung"),
    ]
    for i, (col, label) in enumerate(grounds):
        x = 24 + i * 322
        sheet.paste(fit(fig, 300, 0.9, col), (x, 110))
        d.text((x, 420), label, font=font(18, True), fill=INK)
    notes = [
        "Richtig: Hintergrund überall durchsichtig, auch in Lücken (zwischen Arm und Körper, Kabel- und Ständer-Schlaufen).",
        "Richtig: Helle Teile der Figur bleiben voll deckend: Augenweiß, Bauch, Notenblätter, Buchseiten, Glas.",
        "Falsch: ein gemaltes Grau-Weiß-Karomuster statt echter Transparenz, Bodenschatten oder Rahmen.",
        "Gesicht und Geste müssen schon im Kleinformat erkennbar sein. Auf der Bühne kommen die Hörbögen separat dazu.",
        "Die Angaben gelten bei Originalgröße des Bildbogens. In der PDF hängt die Anzeige vom Zoom ab.",
    ]
    for i, line in enumerate(notes):
        d.text((24, 470 + i * 30), line, font=font(19), fill=INK if i < 3 else MUTED)
    for j, (size, label) in enumerate([(42, "Lektion"), (64, "Bühne"), (96, "Bühne"), (129, "Startseite")]):
        x = 24 + j * 322
        for k, (col, _) in enumerate(grounds[:2]):
            pad = Image.new("RGB", (150, 150), col)
            side = round(size * 60 / 64)  # Bild im 64er-ViewBox von getMascotSVG
            small = fig.resize((side, side), Image.LANCZOS)
            pad.paste(small, ((150 - side) // 2, (150 - side) // 2), small)
            sheet.paste(pad, (x + k * 154, 640))
        d.text((x, 800), f"{label} · {size} px", font=font(18, True), fill=INK)
    return sheet


def learning_moments(hd) -> Image.Image:
    sheet = Image.new("RGB", (1440, 910), BG)
    d = ImageDraw.Draw(sheet)
    header(d, "Lauscher im Lernmoment", "Die App ergänzt Hörbögen und Fragezeichen. Zeichne die Figur ohne diese Effekte.")
    examples = [
        ("listening", "metal_listening_01", "Zuhören", "Der Blick folgt dem Klang.",
         "Die Lücke zur Pfote bleibt frei."),
        ("question", "standard_question_01", "Offene Frage", "Die Lupe zeigt Neugier.",
         "Ein Ton ist noch gesucht."),
        ("thinking", "standard_thinking_01", "Nach einem Fehler", "Die weichen Brauen laden ein,",
         "noch einmal hinzuhören."),
        ("happy", "standard_question_11", "Mitfreude", "Die offenen Arme und das Lachen",
         "passen zur richtigen Lösung."),
    ]
    for i, (mood, name, title, first, second) in enumerate(examples):
        look = name.split("_")[0]
        fig = next(fig for key, fig in hd[look][mood] if key == "hd_" + name)
        x = 24 + 350 * i
        d.rounded_rectangle((x, 138, x + 340, 730), 18, fill="#FFFFFF")
        d.text((x + 15, 155), title, font=font(24, True), fill=INK)
        sheet.paste(fit(fig, 320), (x + 10, 208))
        d.text((x + 15, 550), mood, font=font(21, True), fill=INK)
        d.text((x + 15, 586), name, font=font(17), fill=MUTED)
        d.multiline_text((x + 15, 639), first + "\n" + second, font=font(17), fill=INK, spacing=4)
    d.text((24, 772), "Zwei Besonderheiten im Katalog", font=font(23, True), fill=INK)
    d.text((24, 816), "standard_question_11 behält seinen Dateinamen und gehört ausschließlich zu happy. Es erscheint kein Fragezeichen.", font=font(19), fill=INK)
    d.text((24, 850), "standard_thinking_08 mit der Notenrolle steht für konzentriertes Grübeln. Für Fehlerreaktionen wirkt der Blick zu streng.", font=font(19), fill=INK)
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
    css = (ROOT / "css" / "tokens-themes.css").read_text(encoding="utf-8")
    check = delivery_check(hd, css)
    check.save(REFS / "delivery-check.png", optimize=True)
    pages.append(check)
    if args.screens:
        screens_sheet(args.screens).save(REFS / "app-screenshots.png", optimize=True)
    palette = color_palette(css)
    palette.save(REFS / "color-palette.png", optimize=True)
    moments = learning_moments(hd)
    moments.save(REFS / "learning-moments.png", optimize=True)
    pages += [palette, Image.open(REFS / "app-icon.jpg").convert("RGB"),
              Image.open(REFS / "app-screenshots.png").convert("RGB"), moments]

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
