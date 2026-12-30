#!/usr/bin/env python3
"""Baut samples/mascot-hd-bundle.js: scharfe Maskottchen-Posen für große Anzeigen (Startseite, Konto,
Pausen-Erinnerung, Willkommen, Tagesrunde, Hausaufgaben).

Quelle sind die Gemini-Originale (1024–2048 px) in design/gemini-output/: ältere mit weißem Hintergrund (JPG/PNG),
seit Nano Banana 3 auch PNGs mit echtem Alphakanal (dann wird der Alphakanal direkt übernommen). Jedes Original
wird per Bildvergleich der passenden Pose in samples/mascot-bundle.js bzw. samples/mascot-metal-bundle.js
zugeordnet. Daraus ergeben sich Stimmung, Standard/Metal und der Bildausschnitt (gleicher Rand wie die
kleine Pose). Dann wird der weiße Hintergrund freigestellt (bzw. der Alphakanal übernommen), auf HD_SIZE px verkleinert und als WebP eingebettet.
Die Farben werden pro Bild an die kleine Pose angeglichen (Gemini liefert hellere Ohren & Fell als der
eingebaute Bestand), damit der Bär groß und klein gleich aussieht.
Originale ohne passende Pose im Bundle werden übersprungen (erst per scripts/build-mascot-small.py add ins normale
Bundle einbauen). Eingeschlossene reinweiße Flächen (Lücke zwischen Arm und Körper, Felder im Absperrgitter …) werden
durchsichtig, wenn die kleine Pose dort durchsichtig ist oder die Lücke in BACKGROUND_HOLES steht (einzeln geprüft).
Neuzeichnungen nach den Vorlagen aus scripts/export-mascot-redraw-templates.py tragen den Posen-Namen
(hd_standard_idle_03.jpg) und werden direkt über den Namen zugeordnet.

Zusätzlich entsteht samples/mascot-splash-bundle.js: wenige lauschende Posen (SPLASH_POSES) in SPLASH_SIZE px für
den Startbildschirm. Es lädt früh als normales Skript, weil das HD-Bundle beim Start noch nicht da ist.

Aufruf:
  python3 scripts/build-mascot-hd.py                 # Quelle: design/gemini-output/
  python3 scripts/build-mascot-hd.py --src <ordner>  # z. B. aus einem Worktree den Haupt-Checkout nutzen
Braucht Pillow mit WebP (python3 -m pip install pillow).
"""
import argparse
import base64
import colorsys
import hashlib
import io
import json
import re
import sys
from pathlib import Path

try:
    from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps, ImageStat, features
except ImportError:
    sys.exit("Fehler: Pillow fehlt (python3 -m pip install pillow).")

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "samples" / "mascot-hd-bundle.js"
METAL_HD_OUT = ROOT / "samples" / "mascot-metal-hd-bundle.js"
SPLASH_OUT = ROOT / "samples" / "mascot-splash-bundle.js"
HD_SIZE = 384          # Kantenlänge: reicht für ~128 CSS-px auf 3×-Displays
WEBP_QUALITY = 86
MATCH_MAX = 16.0       # mittlere Abweichung (0–255) bis zu der ein Original als Treffer gilt
THUMB = 56
HOLE_FIND_SHARE = 0.00003  # eingeschlossene weiße Flächen ab 0,003 % des Bildes finden (für BACKGROUND_HOLES auch schmale Lücken)
HOLE_MIN_SHARE = 0.001     # automatisch (Abgleich mit der kleinen Pose) erst ab 0,1 % – Augenweiß & Zähne liegen meist darunter,
HOLE_MIN_WHITE = 248       # … und nur, wenn sie fast reinweiß ist (Buchseiten, Bauch sind dunkler). Kleinere Lücken: BACKGROUND_HOLES
HOLE_AUTO_SHARE = 0.001    # ohne kleine Pose als Vorbild (neue Posen): ab 0,1 % freistellen (Lücken in Pokal-Henkeln, Gitarrenständer)
HOLE_SEARCH = 0.01         # BACKGROUND_HOLES: Suchradius um den Punkt, in Bildbreiten
ALPHA_MIN_CLEAR = 0.05     # PNG mit Alphakanal gilt als echt transparent, wenn ≥ 5 % des Bildes durchsichtig sind …
ALPHA_MAX_EDGE = 64        # … und der Bildrand im Mittel fast durchsichtig ist (sonst: weißer Hintergrund wie bisher)
ALPHA_FLOOR = 8            # Deckkraft darunter (Rauschen, Hauch-Schatten) wird ganz durchsichtig
WHITE_EDGE_MIN = 0.9       # Warnung, wenn weniger als 90 % des Bildrands weiß sind (gemaltes Schachbrett, Schatten, Rahmen)
# Einzeln geprüfte Lücken, durch die im Original der weiße Hintergrund scheint (zwischen Arm und Körper, Kabel-
# und Ständer-Schlaufen, Stuhlbeine …). Sie werden immer durchsichtig – auch wenn die kleine Pose dort noch weiß ist
# (dann per scripts/build-mascot-small.py fix-holes nachziehen) oder die Fläche klein bzw. nicht ganz reinweiß ist.
# Punkte in Prozent der Pose (x, y), gleich für HD und klein. Ein drittes Element "hd" heißt: fix-holes lässt den
# Punkt aus, weil die ältere kleine Pose dort anders gezeichnet ist (Denkblase statt Striche, andere Haltung).
# Gewolltes Weiß (Augen, Zähne, Notenblätter, Buchseiten, Lupenglas) steht hier nicht.
# Stand: alle Posen am 06.12.2026 einzeln auf dunklem Grund geprüft.
BACKGROUND_HOLES = {
    "hd_standard_idle_01": [(55.1, 54.7), (24.9, 55.0)],
    "hd_standard_idle_02": [(55.3, 54.7)],
    "hd_standard_idle_07": [(72.7, 67.4)],
    "hd_standard_idle_09": [(13.6, 83.2)],
    "hd_standard_listening_01": [(71.3, 34.4)],
    "hd_standard_listening_03": [(43.5, 22.7), (44.7, 36.6)],
    "hd_standard_listening_05": [(37.9, 44.9)],
    "hd_standard_happy_06": [(10.6, 30.1)],
    "hd_standard_happy_07": [(70.5, 24.7)],
    "hd_standard_awaiting_05": [(71.1, 67.1), (85.9, 74.0), (93.2, 74.0)],
    "hd_standard_awaiting_06": [(75.2, 23.1)],
    "hd_standard_awaiting_08": [(24.6, 41.6)],
    "hd_standard_question_04": [(34.1, 34.8), (37.8, 44.5)],
    "hd_standard_question_05": [(38.8, 41.1)],
    "hd_standard_question_08": [(38.4, 41.6)],
    "hd_standard_thinking_01": [(36.7, 28.1)],
    "hd_standard_thinking_04": [(26.0, 24.9), (59.8, 55.1)],
    "hd_standard_thinking_05": [(33.5, 36.5, "hd"), (29.7, 36.7, "hd")],
    "hd_standard_thinking_06": [(24.1, 34.1, "hd")],
    "hd_standard_thinking_08": [(63.7, 38.2)],
    "hd_standard_thinking_09": [(66.5, 42.2)],
    "hd_metal_idle_02": [(66.1, 52.6)],
    "hd_metal_idle_03": [(22.0, 55.5)],
    "hd_metal_idle_04": [(37.9, 72.7)],
    "hd_metal_idle_07": [(49.5, 64.0)],
    "hd_metal_idle_08": [(66.1, 86.7)],
    "hd_metal_listening_01": [(74.4, 39.8)],
    "hd_metal_listening_03": [(72.0, 40.6), (64.0, 47.6)],
    "hd_metal_listening_04": [(37.6, 41.4)],
    "hd_metal_happy_03": [(46.1, 90.5), (49.8, 90.6)],
    "hd_metal_awaiting_03": [(41.2, 89.0), (47.0, 88.9)],
    "hd_metal_awaiting_04": [(67.1, 41.0), (66.3, 57.0), (36.1, 56.6)],
    "hd_metal_awaiting_06": [(71.8, 58.1), (72.7, 63.0)],
    "hd_metal_question_01": [(86.8, 36.2)],
    "hd_metal_question_02": [(74.5, 40.9), (43.3, 42.6, "hd")],
    "hd_metal_question_05": [(31.8, 37.8)],
    "hd_metal_question_07": [(73.4, 41.2)],
    "hd_metal_question_08": [(61.8, 41.2)],
    "hd_metal_thinking_02": [(82.5, 62.7), (76.4, 65.8), (81.2, 68.4)],
    "hd_metal_thinking_04": [(74.2, 24.6), (73.8, 37.4)],
    "hd_metal_thinking_07": [(77.9, 77.1)],
    "hd_metal_break_02": [(41.8, 72.6)],
    "hd_metal_break_06": [(63.6, 92.9), (59.8, 93.5), (66.2, 93.9)],
    "hd_metal_break_07": [(9.0, 76.7), (65.0, 93.0), (61.4, 93.7), (67.4, 94.0)],
}
# Startbildschirm (#startupSplash): Bär frei und groß (~240 CSS-px) → eigene, größere Fassung weniger Posen.
# wave = Mitte der Schallwellen-Bögen neben dem lauschenden Ohr, in Prozent des Bildes (x, y).
SPLASH_SIZE = 576
SPLASH_WEBP_QUALITY = 82
SPLASH_POSES = {
    "hd_standard_listening_01": {"wave": (84, 13)},
    "hd_standard_listening_03": {"wave": (87, 14)},
    "hd_metal_listening_01": {"wave": (87, 14)},
    "hd_metal_listening_02": {"wave": (87, 22)},
}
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


def has_real_alpha(im: Image.Image) -> bool:
    """True, wenn das Bild einen echten durchsichtigen Hintergrund hat (Gemini Nano Banana 3). Ein Alphakanal, der
    überall deckt (PNG mit weißem Hintergrund), oder ein gemaltes Transparenz-Schachbrett zählt nicht."""
    if im.mode not in ("RGBA", "LA", "PA") and not (im.mode == "P" and "transparency" in im.info):
        return False
    a = im.convert("RGBA").getchannel("A")
    small = a.resize((256, 256), Image.BOX)
    clear = sum(small.histogram()[:16]) / (256 * 256)
    edge = [small.getpixel((i, j)) for i in range(256) for j in (0, 255)] + [small.getpixel((j, i)) for i in range(256) for j in (0, 255)]
    return clear >= ALPHA_MIN_CLEAR and sum(edge) / len(edge) <= ALPHA_MAX_EDGE


def repair_source_alpha(im: Image.Image, path: Path) -> None:
    """Lokale Masken für die Originale vom 30.12.2026, gemeinsam für HD und Kleinbild.

    Nur exakt diese PNGs bearbeiten, damit die Koordinaten bei einer Neuzeichnung
    unter demselben Namen nicht versehentlich auf ein anderes Motiv wirken.
    """
    sources = {
        "hd_standard_idle_08": "8e7961715635037b",
        "hd_standard_awaiting_04": "c2175de19d5d7928",
        "hd_standard_awaiting_05": "6deb0060f166ec1c",
        "hd_metal_idle_06": "d7df7548a559fc3f",
    }
    name = path.stem
    if name not in sources or hashlib.sha256(path.read_bytes()).hexdigest()[:16] != sources[name]:
        return

    def backing(box, color):
        patch = im.crop(box)
        base = Image.new("RGBA", patch.size, color)
        base.alpha_composite(patch)
        im.paste(base, box)

    if name == "hd_standard_idle_08":
        backing((1115, 1286, 1195, 1356), "#faf1e2")  # Notenpapier
    elif name == "hd_standard_awaiting_04":
        backing((1166, 1223, 1197, 1255), "#f7ebda")  # Bauch zwischen den Pfoten
    elif name == "hd_standard_awaiting_05":
        # Nur die Innenseite des Glases hinterlegen. Der Rahmen bleibt frei.
        box = (1648, 1621, 1711, 1844)
        glass = im.crop(box)
        mask = Image.new("L", glass.size)
        draw = ImageDraw.Draw(mask)
        draw.polygon([(0, 0), (0, 33), (3, 46), (13, 69), (28, 69), (28, 0)], fill=255)
        draw.polygon([(18, 222), (18, 191), (24, 172), (42, 142), (62, 142), (62, 222)], fill=255)
        # Oben links ist die braune Kontur im RGB-Kanal noch erhalten.
        glass.putalpha(glass.getchannel("A").point(lambda a: min(255, 3 * a)))
        base = Image.new("RGBA", glass.size, "#fffaf2")
        base.alpha_composite(glass)
        im.paste(base, box, mask)
    elif name == "hd_metal_idle_06":
        im.paste((255, 255, 255, 0), (410, 627, 442, 651))  # Splitter vor dem Armband
        backing((440, 673, 451, 698), "#452f25")  # Spalt am Westensaum


def load_original(path: Path) -> Image.Image:
    """Gemini-Original laden: RGBA bei echtem Alphakanal, sonst RGB (weißer Hintergrund). Unter voll durchsichtigen
    Pixeln steht danach Weiß wie bei den weißen Originalen, damit beim Verkleinern keine fremde Farbe einblutet."""
    im = ImageOps.exif_transpose(Image.open(path))
    if not has_real_alpha(im):
        return im.convert("RGB")
    im = im.convert("RGBA")
    out = Image.new("RGBA", im.size, (255, 255, 255, 0))
    out.paste(im, mask=im.getchannel("A").point(lambda a: 255 if a else 0))
    repair_source_alpha(out, path)
    return out


def on_white(im: Image.Image) -> Image.Image:
    """Original als RGB auf weißem Grund (für Bildvergleich & Vorschau)."""
    if im.mode != "RGBA":
        return im.convert("RGB")
    bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
    bg.alpha_composite(im)
    return bg.convert("RGB")


def remove_corner_watermark(alpha: Image.Image, corner: float = 0.86) -> None:
    """Entfernt freistehende Inseln ganz in der Ecke unten rechts (sichtbares Gemini-Wasserzeichen).
    Kleine Inseln anderswo (Noten, Funken) bleiben erhalten."""
    w, h = alpha.size
    small = alpha.resize((256, 256), Image.NEAREST).point(lambda v: 255 if v > 127 else 0)
    sx, sy = w / 256, h / 256
    label = 1
    for y in range(256):
        for x in range(256):
            if small.getpixel((x, y)) != 255 or label > 250:
                continue
            ImageDraw.floodfill(small, (x, y), label)
            box = small.point(lambda v, lab=label: 255 if v == lab else 0).getbbox()
            if box and box[0] >= 256 * corner and box[1] >= 256 * corner:
                ImageDraw.Draw(alpha).rectangle(
                    [int((box[0] - 1) * sx), int((box[1] - 1) * sy), int((box[2] + 1) * sx), int((box[3] + 1) * sy)], fill=0)
            label += 1


def enclosed_white(cand: Image.Image, mn: Image.Image):
    """Weiße Flächen, die vom Rand aus nicht erreichbar sind (z. B. Lücke unter dem Kopfhörerbügel, zwischen Arm
    und Körper, Felder im Absperrgitter). Gesucht wird in höchstens 1024 px; Flächen unter HOLE_FIND_SHARE bleiben
    außen vor. Liefert [(maske in voller Größe, mittelpunkt, fläche_anteil, mittlere_helligkeit)]."""
    w, h = cand.size
    n = min(1024, max(w, h))
    small = cand.resize((n, n), Image.NEAREST).point(lambda v: 255 if v == 255 else 0)
    # Startpunkte nur in Flächen, die eine Erosion überstehen (Fell-Sprenkel fallen weg, schmale Ausläufer
    # gehören über die Flutfüllung trotzdem zur Fläche)
    seeds = small.filter(ImageFilter.MinFilter(3))
    mn_s = mn.resize((n, n), Image.BOX)
    white = cand.point(lambda v: 255 if v == 255 else 0)
    holes = []
    while True:
        box = seeds.getbbox()
        if not box:
            break
        row = seeds.crop((box[0], box[1], box[2], box[1] + 1)).tobytes()
        seed = (box[0] + row.index(255), box[1])
        ImageDraw.floodfill(seeds, seed, 0)
        if small.getpixel(seed) != 255:  # Fläche schon über eine andere Startstelle erfasst
            continue
        ImageDraw.floodfill(small, seed, 128)
        share = small.histogram()[128] / (n * n)
        if share < HOLE_FIND_SHARE:
            ImageDraw.floodfill(small, seed, 0)
            continue
        m = small.point(lambda v: 255 if v == 128 else 0)
        ImageDraw.floodfill(small, seed, 0)
        b = m.getbbox()
        # nur im Umfeld der Fläche auf volle Größe bringen und um 2 px weiten (Kante zur Kontur)
        fb = (max(0, int(b[0] * w / n) - 4), max(0, int(b[1] * h / n) - 4), min(w, -(-b[2] * w // n) + 4), min(h, -(-b[3] * h // n) + 4))
        part = m.resize((w, h), Image.NEAREST).crop(fb).filter(ImageFilter.MaxFilter(5))
        full = Image.new("L", (w, h), 0)
        full.paste(ImageChops.multiply(part, white.crop(fb)), fb[:2])
        holes.append((full, ((b[0] + b[2]) / 2 * w / n, (b[1] + b[3]) / 2 * h / n), share, ImageStat.Stat(mn_s, m).mean[0]))
    return holes


def cutout(im: Image.Image, hole_is_background=None, background_points=None, label: str = ""):
    """Weißen, mit dem Rand verbundenen Hintergrund freistellen (helle Flächen in der Figur bleiben).
    Eingeschlossene reinweiße Flächen werden ebenfalls durchsichtig, wenn hole_is_background(mitte, figur_bbox)
    zustimmt (HD: dort ist auch die kleine Pose durchsichtig); ohne Prüffunktion ab HOLE_AUTO_SHARE Bildanteil.
    background_points(figur_bbox) liefert Punkte in Original-Pixeln (aus BACKGROUND_HOLES): Die weiße Fläche dort
    wird immer durchsichtig.
    Originale mit echtem Alphakanal (RGBA aus load_original) brauchen das alles nicht: Ihr Alphakanal wird übernommen,
    nur Rauschen und das Wasserzeichen unten rechts fallen weg."""
    if im.mode == "RGBA":
        alpha = im.getchannel("A").point(lambda a: 0 if a < ALPHA_FLOOR else a)
        # Manche transparenten PNGs haben in der äußersten Pixelzeile bzw. -spalte
        # schwache Streifen. Sie blähen den Motivrahmen in beiden Größen auf.
        w, h = alpha.size
        for edge in ((0, 0, w, 1), (0, h - 1, w, h), (0, 0, 1, h), (w - 1, 0, w, h)):
            if alpha.crop(edge).getextrema()[1] < 128:
                alpha.paste(0, edge)
        remove_corner_watermark(alpha)
        if background_points and background_points(alpha_bbox(alpha)):
            print(f"  Hinweis: {label} hat echten Alphakanal – BACKGROUND_HOLES-Punkte werden nicht gebraucht.")
        return alpha
    w, h = im.size
    mn = ImageChops.darker(ImageChops.darker(im.getchannel("R"), im.getchannel("G")), im.getchannel("B"))
    cand = mn.point(lambda v: 255 if v >= 232 else 0)
    seeds = [(x, y) for x in range(0, w, 64) for y in (0, h - 1)] + [(x, y) for y in range(0, h, 64) for x in (0, w - 1)]
    for p in seeds:
        if cand.getpixel(p) == 255:
            ImageDraw.floodfill(cand, p, 128)
    edge = [cand.getpixel(p) for p in seeds]
    if sum(1 for v in edge if v == 128) < WHITE_EDGE_MIN * len(edge):
        print(f"  Warnung: {label or 'Bild'} – Bildrand nicht durchgehend weiß (Schachbrett, Schatten, Rahmen?). Ergebnis prüfen.")
    alpha = cand.point(lambda v: 0 if v == 128 else 255)
    remove_corner_watermark(alpha)
    bbox = alpha_bbox(alpha)
    points = background_points(bbox) if background_points else []
    r = HOLE_SEARCH * w
    hit = set()
    for mask, center, share, white in enclosed_white(cand, mn):
        near = [i for i, (x, y) in enumerate(points) if mask.crop((round(x - r), round(y - r), round(x + r), round(y + r))).getbbox()]
        hit.update(near)
        if hole_is_background:
            auto = share >= HOLE_MIN_SHARE and hole_is_background(center, bbox)
        else:
            auto = share >= HOLE_AUTO_SHARE
        if near or (auto and white >= HOLE_MIN_WHITE):
            alpha.paste(0, mask=mask)
    for i in sorted(set(range(len(points))) - hit):
        print(f"  Warnung: {label} – BACKGROUND_HOLES-Punkt Nr. {i + 1} trifft keine weiße Fläche.")
    # weißen Saum entfernen: Maske minimal schrumpfen, dann weich auslaufen lassen
    k = max(3, round(w / 700) * 2 + 1)
    trimmed = alpha.filter(ImageFilter.MinFilter(k))
    if label in ("hd_standard_thinking_05", "hd_standard_thinking_06"):
        # Die feinen Noten links vom Ohr sind schmaler als der Saumfilter.
        # Nur dort die bereits freigestellte Maske ohne Schrumpfen übernehmen.
        region = Image.new("L", im.size)
        ImageDraw.Draw(region).polygon([(round(x*w), round(y*h)) for x, y in
                                        ((.15, .26), (.26, .26), (.32, .35), (.31, .43), (.15, .43))], fill=255)
        trimmed.paste(alpha, mask=region)
    return trimmed.filter(ImageFilter.GaussianBlur(w / 1400))


def ref_alpha_at(ref: Image.Image, x: float, y: float) -> float:
    """Mittlere Deckkraft der kleinen Pose rund um (x, y) in ihren Pixel-Koordinaten."""
    xi, yi = clampi(round(x), 2, ref.width - 3), clampi(round(y), 2, ref.height - 3)
    return ImageStat.Stat(ref.getchannel("A").crop((xi - 2, yi - 2, xi + 3, yi + 3))).mean[0]


def _bands(px):
    """Mittlere HSV-Werte für Ohren/Wangen (Rot-Orange) und Fell-Mitteltöne."""
    ear, fur = [], []
    for r, g, b, a in px:
        if a < 200:
            continue
        h, sat, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        if (h < 0.08 or h > 0.95) and sat > 0.35 and v > 0.45:
            ear.append((h if h < 0.5 else h - 1, sat, v))
        elif sat < 0.32 and 0.35 < v < 0.85:
            fur.append((h, sat, v))
    avg = lambda lst: tuple(sum(x[i] for x in lst) / len(lst) for i in range(3)) if len(lst) > 40 else None
    return avg(ear), avg(fur)


def color_match(hd: Image.Image, ref: Image.Image = None, target=None) -> Image.Image:
    """Gleicht Ohren/Wangen und Fell-Mitteltöne der HD-Pose an die kleine Bestands-Pose an.
    Ein explizites target = (ohren, fell) hat Vorrang vor den aus ref gemessenen Farbwerten."""
    clamp = lambda x, lo, hi: max(lo, min(hi, x))
    e_hd, f_hd = _bands(hd.resize(ref.size, Image.LANCZOS).getdata() if ref else hd.getdata())
    e_ref, f_ref = target if target is not None else _bands(ref.getdata())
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


def hd_placement(fig_w: int, fig_h: int, fill: float, ref: Image.Image, ref_box=None):
    """Seitenlänge und Lage der Figur: wie die kleine Pose (Bestand ist unten bündig gesetzt),
    Mitte der Figur waagerecht und Unterkante gleich."""
    side = round(max(fig_w, fig_h) / fill)
    rb = ref_box or alpha_bbox(ref.getchannel("A"))
    cx = (rb[0] + rb[2]) / 2 / ref.width * side
    bottom = rb[3] / ref.height * side
    return side, clampi(round(cx - fig_w / 2), 0, side - fig_w), clampi(round(bottom - fig_h), 0, side - fig_h)


# Lokale Retuschen im fertigen 384-px-Ausschnitt. colors.json enthält je Pose
# den SHA-256-Präfix der zugehörigen Vorlage und die mit _bands gemessenen
# HSV-Farbziele des Kleinbilds vor der Retusche. So färbt z. B. ein geänderter
# Schwanz beim HD-Neubau nicht das Gesicht mit um.
DETAIL_DIR = ROOT / "design" / "mascot-details"
HD_DETAILS = json.loads((DETAIL_DIR / "colors.json").read_text(encoding="utf-8"))


def finish_hd_colors(image: Image.Image, ref: Image.Image, name: str, info) -> Image.Image:
    if not info:
        return color_match(image, ref)
    result = color_match(image, ref, target=(info["ear"], info["fur"]))
    with Image.open(DETAIL_DIR / f"{name}.png") as detail:
        # Beim Tassendampf auch den losen Rest im Alphakanal des Ausschnitts ersetzen.
        if "replace_rgba_at" in info:
            result.paste(detail, tuple(info["replace_rgba_at"]))
            return result
        # Nur die Farbe mischen, sämtliche Freistellungen beibehalten.
        result.paste(detail, mask=detail.getchannel("A"))
        result.putalpha(image.getchannel("A"))
    return result


def render_hd(im: Image.Image, fill: float, ref: Image.Image, size: int = HD_SIZE, quality: int = WEBP_QUALITY,
              name: str = "", source: Path = None) -> bytes:
    info = HD_DETAILS.get(name) if size == HD_SIZE else None
    if info and (not source or hashlib.sha256(source.read_bytes()).hexdigest()[:16] != info["source"]):
        info = None
    # Der entfernte Dampf bestimmte den rechten Rand des Kleinbilds. HD soll nicht verrutschen.
    ref_box = info.get("ref_box") if info else None

    def hole_is_background(center, bbox):
        side, x, y = hd_placement(bbox[2] - bbox[0], bbox[3] - bbox[1], fill, ref, ref_box)
        sc = ref.width / side
        return ref_alpha_at(ref, (center[0] - bbox[0] + x) * sc, (center[1] - bbox[1] + y) * sc) < 128

    def background_points(bbox):
        side, x, y = hd_placement(bbox[2] - bbox[0], bbox[3] - bbox[1], fill, ref, ref_box)
        return [(px / 100 * side - x + bbox[0], py / 100 * side - y + bbox[1]) for px, py, *_ in BACKGROUND_HOLES.get(name, ())]

    alpha = cutout(im, hole_is_background, background_points, name)
    rgba = im.copy()
    rgba.putalpha(alpha)
    fig = rgba.crop(alpha_bbox(alpha))
    side, x, y = hd_placement(fig.width, fig.height, fill, ref, ref_box)
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.paste(fig, (x, y), fig)
    image = canvas.resize((size, size), Image.LANCZOS)
    small = finish_hd_colors(image, ref, name, info)
    buf = io.BytesIO()
    small.save(buf, "WEBP", quality=quality, method=6)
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


TEMPLATE_RE = re.compile(r"^hd_(standard|metal)_([a-z]+)_(\d+)")


def template_name(pool: str, mood: str, idx: int) -> str:
    """Name einer Pose für Gemini-Neuzeichnungen, z. B. hd_standard_idle_03 (Nummer = Platz in der Varianten-Liste, ab 1)."""
    return f"hd_{'standard' if pool == 'std' else 'metal'}_{mood}_{idx + 1:02d}"


def load_poses():
    poses = parse_std((ROOT / "samples" / "mascot-bundle.js").read_text(encoding="utf-8"))
    poses += parse_metal((ROOT / "samples" / "mascot-metal-bundle.js").read_text(encoding="utf-8"))
    return poses


def match_originals(src: Path, poses):
    """Ordnet Originale den Posen zu: Dateien mit Vorlagen-Namen (hd_standard_idle_03.jpg) direkt,
    alle anderen per Bildvergleich. Liefert ({(pool, mood, idx): eintrag}, [(datei, grund)])."""
    pose_data = [(p, *pose_thumb(p[3])) for p in poses]
    by_key = {p[:3]: (p, fl) for p, _, fl in pose_data}
    files = sorted(f for f in src.rglob("*") if f.suffix.lower() in (".jpg", ".jpeg", ".png"))
    entries, skipped, best, used_files = [], [], {}, set()

    # 1) Neuzeichnungen mit Vorlagen-Namen: Zuordnung steht im Namen
    for f in files:
        m = TEMPLATE_RE.match(f.stem)
        if not m:
            continue
        key = ("std" if m.group(1) == "standard" else "metal", m.group(2), int(m.group(3)) - 1)
        if key not in by_key:
            skipped.append((f, "Name passt zu keiner Pose im Bundle"))
            continue
        if key in best:
            skipped.append((f, f"{best[key]['file'].name} hat denselben Namen"))
            continue
        pose, fill = by_key[key]
        best[key] = {"file": f, "pool": key[0], "mood": key[1], "idx": key[2], "fill": fill, "score": 0.0, "uri": pose[3]}
        used_files.add(f)

    # 2) Übrige Originale per Bildvergleich
    for f in files:
        if f in used_files or TEMPLATE_RE.match(f.stem):
            continue
        im = on_white(load_original(f))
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
    for score, f, pose, fill in sorted(entries, key=lambda s: s[0]):
        key = pose[:3]
        if key in best or f in used_files:
            continue
        best[key] = {"file": f, "pool": pose[0], "mood": pose[1], "idx": pose[2], "fill": fill, "score": score, "uri": pose[3]}
        used_files.add(f)
    for f in files:
        if f not in used_files and not any(s[0] == f for s in skipped):
            skipped.append((f, "Pose schon durch ein ähnlicheres Original belegt"))
    return best, skipped


def split_existing_hd_bundle():
    """Teilt ein bestehendes Kombibundle samples/mascot-hd-bundle.js verlustfrei in Standard-HD + Metal-HD."""
    src = OUT.read_text(encoding="utf-8")
    std_m = re.search(r"(const LAUSCHER_MASCOT_HD_VARIANTS = \{.*?\n\};)", src, re.S)
    metal_m = re.search(r"(const LAUSCHER_MASCOT_METAL_HD_VARIANTS = \{.*?\n\};)", src, re.S)
    if not std_m or not metal_m:
        sys.exit("Fehler: Bestehendes mascot-hd-bundle.js enthält nicht beide Varianten-Blöcke.")
    std_block, metal_block = std_m.group(1), metal_m.group(1)
    std_count = len(re.findall(r'"data:image/', std_block))
    metal_count = len(re.findall(r'"data:image/', metal_block))
    std_js = "\n".join([
        f"// Lauscher • Maskottchen in HD – Standard ({std_count} Posen, {HD_SIZE} px WebP, transparent) für große Anzeigen.",
        "// Erzeugt von scripts/build-mascot-hd.py aus den Gemini-Originalen – nicht von Hand bearbeiten.",
        "// Wird nach dem Start im Hintergrund nachgeladen (loadMascotHdBundle in js/themes-mascot.js).",
        std_block,
        "",
    ])
    metal_js = "\n".join([
        f"// Lauscher • Maskottchen in HD – Metal ({metal_count} Posen, {HD_SIZE} px WebP, transparent) für große Anzeigen.",
        "// Erzeugt von scripts/build-mascot-hd.py aus den Gemini-Originalen – nicht von Hand bearbeiten.",
        "// Wird nur im Metal-Theme nachgeladen (loadMascotMetalHdBundle in js/themes-mascot.js).",
        metal_block,
        "",
    ])
    OUT.write_text(std_js, encoding="utf-8")
    METAL_HD_OUT.write_text(metal_js, encoding="utf-8")
    print(
        f"✓ Aufgeteilt: {OUT.relative_to(ROOT)} ({std_count} Posen, {OUT.stat().st_size / 1024:.0f} KB) + "
        f"{METAL_HD_OUT.relative_to(ROOT)} ({metal_count} Posen, {METAL_HD_OUT.stat().st_size / 1024:.0f} KB)."
    )


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--src", type=Path, default=ROOT / "design" / "gemini-output", help="Ordner mit Gemini-Originalen")
    ap.add_argument("--split-existing", action="store_true", help="Bestehendes Kombibundle verlustfrei in Standard + Metal-HD aufteilen")
    args = ap.parse_args()
    if args.split_existing:
        split_existing_hd_bundle()
        return
    if not features.check("webp"):
        sys.exit("Fehler: Pillow wurde ohne WebP-Unterstützung gebaut.")
    if not args.src.is_dir():
        sys.exit(f"Fehler: Quellordner fehlt: {args.src} (in Worktrees ggf. --src auf den Haupt-Checkout setzen)")

    best, skipped = match_originals(args.src, load_poses())

    out = {"std": {m: [] for m in MOODS}, "metal": {m: [] for m in MOODS}}
    splash = {"std": [], "metal": []}
    total = 0
    for key in sorted(best, key=lambda k: (k[0], MOODS.index(k[1]), k[2])):
        e = best[key]
        im = load_original(e["file"])
        name = template_name(e["pool"], e["mood"], e["idx"])
        webp = render_hd(im, e["fill"], pose_image(e["uri"]), name=name, source=e["file"])
        total += len(webp)
        label = f"{name} ← {e['file'].name}"
        if name in SPLASH_POSES:
            big = render_hd(im, e["fill"], pose_image(e["uri"]), SPLASH_SIZE, SPLASH_WEBP_QUALITY, name)
            splash[e["pool"]].append((label, "data:image/webp;base64," + base64.b64encode(big).decode("ascii"), SPLASH_POSES[name]["wave"]))
        out[e["pool"]][e["mood"]].append((label, "data:image/webp;base64," + base64.b64encode(webp).decode("ascii")))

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

    std_count = sum(len(v) for v in out["std"].values())
    metal_count = sum(len(v) for v in out["metal"].values())
    std_js = "\n".join([
        f"// Lauscher • Maskottchen in HD – Standard ({std_count} Posen, {HD_SIZE} px WebP, transparent) für große Anzeigen.",
        "// Erzeugt von scripts/build-mascot-hd.py aus den Gemini-Originalen – nicht von Hand bearbeiten.",
        "// Wird nach dem Start im Hintergrund nachgeladen (loadMascotHdBundle in js/themes-mascot.js).",
        js_map("LAUSCHER_MASCOT_HD_VARIANTS", out["std"]),
        "",
    ])
    metal_js = "\n".join([
        f"// Lauscher • Maskottchen in HD – Metal ({metal_count} Posen, {HD_SIZE} px WebP, transparent) für große Anzeigen.",
        "// Erzeugt von scripts/build-mascot-hd.py aus den Gemini-Originalen – nicht von Hand bearbeiten.",
        "// Wird nur im Metal-Theme nachgeladen (loadMascotMetalHdBundle in js/themes-mascot.js).",
        js_map("LAUSCHER_MASCOT_METAL_HD_VARIANTS", out["metal"]),
        "",
    ])
    OUT.write_text(std_js, encoding="utf-8")
    METAL_HD_OUT.write_text(metal_js, encoding="utf-8")
    write_splash_bundle(splash)

    for pool in ("std", "metal"):
        print(f"{pool:5}: " + ", ".join(f"{m} {len(out[pool][m])}" for m in MOODS))
    for f, why in skipped:
        print(f"  übersprungen: {f.name} ({why})")
    print(
        f"✓ {OUT.relative_to(ROOT)} ({std_count} Posen, {OUT.stat().st_size / 1024:.0f} KB) + "
        f"{METAL_HD_OUT.relative_to(ROOT)} ({metal_count} Posen, {METAL_HD_OUT.stat().st_size / 1024:.0f} KB) erzeugt."
    )


def write_splash_bundle(splash):
    missing = sorted(set(SPLASH_POSES) - {lab.split(" ")[0] for pool in splash.values() for lab, _, _ in pool})
    if missing:
        sys.exit("Fehler: Splash-Posen ohne Original: " + ", ".join(missing))

    def js_list(items):
        lines = []
        for i, (label, uri, wave) in enumerate(items):
            lines.append(f"    // {label}")
            lines.append(f'    {{ src: "{uri}", wave: [{wave[0]}, {wave[1]}] }}' + ("," if i < len(items) - 1 else ""))
        return "\n".join(lines)

    count = sum(len(v) for v in splash.values())
    js = "\n".join([
        f"// Lauscher • Startbildschirm-Maskottchen ({count} lauschende Posen, {SPLASH_SIZE} px WebP, transparent).",
        "// Erzeugt von scripts/build-mascot-hd.py (SPLASH_POSES) – nicht von Hand bearbeiten.",
        "// Lädt früh als normales Skript; das Inline-Skript nach #startupSplash in index.html wählt je Look eine Pose.",
        "// wave: Mitte der Schallwellen neben dem Ohr in Prozent des Bildes (x, y).",
        "const LAUSCHER_MASCOT_SPLASH = {",
        "  standard: [",
        js_list(splash["std"]),
        "  ],",
        "  metal: [",
        js_list(splash["metal"]),
        "  ]",
        "};",
        "",
    ])
    SPLASH_OUT.write_text(js, encoding="utf-8")
    print(f"✓ {SPLASH_OUT.relative_to(ROOT)} erzeugt: {count} Posen, Datei {SPLASH_OUT.stat().st_size / 1024:.0f} KB.")


if __name__ == "__main__":
    main()
