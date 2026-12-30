#!/usr/bin/env python3
"""Erzeugt alle App-Icons aus den beiden Icon-Mastern in design/.

Master (2048 × 2048 px, Gemini-Ausgabe vom 11.12.2026):
  design/app-icon.jpg              komplettes Icon: Ohr mit Schatten auf Salbei-Verlauf
  design/app-icon-transparent.png  nur das Ohr, transparent, deckungsgleich zu app-icon.jpg

Erzeugt:
  icons/icon-192.png, icons/icon-512.png   PWA-Manifest (any + maskable; das Ohr liegt in der 80-%-Sicherheitszone)
  icons/apple-touch-icon-v2.png            180 px (Safari-Favoriten, iOS-Home-Bildschirm)
  css/icons/app-icon.jpg                   288 px (Über-Fenster, Rechtsseiten)
  icons/favicon-32-v2.png, icons/favicon-64-v2.png   Squircle wie im Über-Fenster, Ohr etwas größer als im App-Icon
  design/app-icon-ios-1024.png             iOS-App-Icon (RGB ohne Alpha), sync-ios.sh kopiert es
  design/android-launcher/res/…            adaptives Android-Launcher-Icon (Hintergrund, Vordergrund, Monochrom,
                                           Legacy- und runde Icons), sync-android.sh kopiert es ins Android-Projekt
  design/android-launcher/ic_launcher-playstore.png   512 px für die Play-Console

Wo das Ohr kleiner oder anders platziert sein muss (Android-Sicherheitszone, runde Icons), wird das Bild neu
zusammengesetzt: Hintergrund als Fit des Salbei-Verlaufs aus app-icon.jpg (quadratisches Polynom), Schatten aus
der Alpha-Maske nachgebildet (an die Vorlage angepasst), darüber das transparente Ohr.

Aufruf: python3 scripts/build-app-icons.py
"""
import math
import sys
from pathlib import Path

try:
    from PIL import Image, ImageChops, ImageDraw, ImageFilter
except ImportError:
    sys.exit("Fehler: Pillow fehlt (python3 -m pip install pillow).")

ROOT = Path(__file__).resolve().parent.parent
DESIGN = ROOT / "design"
ICONS = ROOT / "icons"
MASTER_FULL = DESIGN / "app-icon.jpg"
MASTER_EAR = DESIGN / "app-icon-transparent.png"
ANDROID = DESIGN / "android-launcher"

# Salbei-Verlauf der Vorlage als Polynom in u, v ∈ [-0.5, 0.5] (Bildmitte = 0):
# Wert = c0 + c1·u + c2·v + c3·u² + c4·v² + c5·u·v, je Kanal R, G, B (Fit über die freie Fläche, Restfehler ≈ 1).
BG_COEF = (
    (180.61, -21.34, -27.64, -7.52, -3.91, 11.84),
    (199.96, -16.67, -20.27, -7.22, -5.94, 8.90),
    (185.03, -20.18, -24.35, -8.25, -6.27, 5.03),
)
# Schatten als Anteil der Ohr-Bildgröße: (dx, dy, Weichheit, Deckkraft) – nah und hart plus weit und sehr leicht
SHADOWS = ((4 / 256, 7 / 256, 3 / 256, 0.34), (8 / 256, 14 / 256, 24 / 256, 0.023))
# Ohr-Abstand von der Bildmitte (Anteil der Bildgröße) und Mittelpunkt/Radius des kleinsten umschließenden Kreises
EAR_MAX_R_FROM_CENTER = 0.384
EAR_CIRCLE_CENTER = (0.5386, 0.4976)
EAR_CIRCLE_R = 0.3657

# Browser merken sich Tab- und Lesezeichen-Icons unter ihrer Adresse. Ändert sich das Motiv, hier hochzählen und die
# <link>-Zeilen in index.html und den Rechtstext-Seiten anpassen, sonst zeigen Lesezeichen weiter das alte Bild.
WEB_ICON_REV = "v2"

WORK = 1024  # Arbeitsauflösung für zusammengesetzte Bilder


def background(size, span=1.0):
    """Salbei-Verlauf in beliebiger Größe (klein berechnet, glatt hochskaliert).
    span > 1 setzt den Verlauf über den Rand hinaus fort, z. B. für Androids 108-dp-Ebene, von der nur 72 dp sichtbar sind."""
    n = 128
    img = Image.new("RGB", (n, n))
    px = img.load()
    for y in range(n):
        v = ((y + 0.5) / n - 0.5) * span
        for x in range(n):
            u = ((x + 0.5) / n - 0.5) * span
            f = (1, u, v, u * u, v * v, u * v)
            px[x, y] = tuple(max(0, min(255, int(round(sum(a * b for a, b in zip(f, c)))))) for c in BG_COEF)
    return img.resize((size, size), Image.BICUBIC).convert("RGBA")


def place_ear(ear, size, scale, center=(0.5, 0.5), anchor=(0.5, 0.5)):
    """Ohr-Master (Kantenlänge scale·size) so platzieren, dass sein Punkt `anchor` auf `center` des Bilds liegt."""
    s = max(1, round(size * scale))
    scaled = ear.resize((s, s), Image.LANCZOS)
    layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ox = round(center[0] * size - anchor[0] * s)
    oy = round(center[1] * size - anchor[1] * s)
    layer.alpha_composite(scaled, (max(0, ox), max(0, oy)), (max(0, -ox), max(0, -oy)))
    return layer, s


def shadow_layer(ear_layer, ear_px):
    """Schatten (schwarz mit Alpha) aus der Alpha-Maske des platzierten Ohrs."""
    alpha = ear_layer.split()[3]
    total = Image.new("L", ear_layer.size, 0)
    for dx, dy, blur, opacity in SHADOWS:
        sh = ImageChops.offset(alpha, round(dx * ear_px), round(dy * ear_px))
        sh = sh.filter(ImageFilter.GaussianBlur(blur * ear_px)).point(lambda v, o=opacity: round(v * o))
        total = ImageChops.add(total, sh)
    out = Image.new("RGBA", ear_layer.size, (0, 0, 0, 0))
    out.putalpha(total)
    return out


def compose(ear, size, scale, center=(0.5, 0.5), anchor=(0.5, 0.5), with_bg=True):
    ear_layer, ear_px = place_ear(ear, size, scale, center, anchor)
    out = background(size) if with_bg else Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.alpha_composite(shadow_layer(ear_layer, ear_px))
    out.alpha_composite(ear_layer)
    return out


def mask_shape(img, shape, radius_frac=0.0):
    """Rund, als Squircle oder mit abgerundeten Ecken freistellen (4-fach überabgetastet)."""
    w = img.size[0]
    big = w * 4
    m = Image.new("L", (big, big), 0)
    d = ImageDraw.Draw(m)
    if shape == "circle":
        d.ellipse((0, 0, big - 1, big - 1), fill=255)
    elif shape == "squircle":
        # Superellipse |x|⁵ + |y|⁵ = 1, dieselbe Form wie #lauscherSquircle in index.html
        half = (big - 1) / 2
        points = []
        for i in range(720):
            t = 2 * math.pi * i / 720
            c, s = math.cos(t), math.sin(t)
            points.append((half + half * math.copysign(abs(c) ** 0.4, c), half + half * math.copysign(abs(s) ** 0.4, s)))
        d.polygon(points, fill=255)
    else:
        d.rounded_rectangle((0, 0, big - 1, big - 1), radius=round(big * radius_frac), fill=255)
    m = m.resize((w, w), Image.LANCZOS)
    out = img.convert("RGBA")
    out.putalpha(ImageChops.multiply(out.split()[3], m))
    return out


def down(img, size):
    out = img.resize((size, size), Image.LANCZOS)
    if size <= 64:
        out = out.filter(ImageFilter.UnsharpMask(radius=0.6, percent=60, threshold=1))
    return out


def save_png(img, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, optimize=True)
    print(f"  {path.relative_to(ROOT)}  {img.size[0]}×{img.size[1]}")


def save_webp(img, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, lossless=True, method=6)
    print(f"  {path.relative_to(ROOT)}  {img.size[0]}×{img.size[1]}")


def round_icon(ear, size, fill=0.88):
    """Kreisrunde Variante: Ohr zentriert im kleinsten umschließenden Kreis, der `fill` des Durchmessers einnimmt."""
    scale = fill * 0.5 / EAR_CIRCLE_R
    img = compose(ear, WORK, scale, anchor=EAR_CIRCLE_CENTER)
    return down(mask_shape(img, "circle"), size)


def favicon(ear, size, fill=0.84):
    """Squircle für Tab und Lesezeichen: Ohr mittig, Höhe = `fill` der Kante und damit größer als im App-Icon (bei 16 px erkennbar)."""
    left, top, right, bottom = (v / ear.size[0] for v in ear.split()[3].point(lambda v: 255 if v > 128 else 0).getbbox())
    img = compose(ear, WORK, fill / (bottom - top), anchor=((left + right) / 2, (top + bottom) / 2))
    return down(mask_shape(img, "squircle"), size)


def monochrome(ear_layer):
    """Android-Themensymbol: Navy deckend, Koralle halb, Creme frei – so bleibt die Ohrmuschel erkennbar."""
    lum = ear_layer.convert("RGB").convert("L")
    weight = lum.point(lambda v: max(0, min(255, round((225 - v) / (225 - 70) * 255))))
    out = Image.new("RGBA", ear_layer.size, (255, 255, 255, 0))
    out.putalpha(ImageChops.multiply(ear_layer.split()[3], weight))
    return out


def main():
    for p in (MASTER_FULL, MASTER_EAR):
        if not p.exists():
            sys.exit(f"Fehler: Master fehlt: {p.relative_to(ROOT)}")
    full = Image.open(MASTER_FULL).convert("RGB")
    ear = Image.open(MASTER_EAR).convert("RGBA")
    if full.size != ear.size:
        sys.exit("Fehler: app-icon.jpg und app-icon-transparent.png müssen gleich groß und deckungsgleich sein.")

    print("Web & PWA:")
    for size in (192, 512):
        save_png(down(full, size), ICONS / f"icon-{size}.png")
    save_png(down(full, 180), ICONS / f"apple-touch-icon-{WEB_ICON_REV}.png")
    small = down(full, 288)
    (ROOT / "css/icons").mkdir(parents=True, exist_ok=True)
    small.save(ROOT / "css/icons/app-icon.jpg", quality=90, optimize=True, progressive=True)
    print("  css/icons/app-icon.jpg  288×288")
    for size in (32, 64):
        save_png(favicon(ear, size), ICONS / f"favicon-{size}-{WEB_ICON_REV}.png")

    print("iOS:")
    save_png(down(full, 1024).convert("RGB"), DESIGN / "app-icon-ios-1024.png")

    print("Android:")
    # Adaptives Icon: 108-dp-Ebenen, der Launcher zeigt davon die mittleren 72 dp (Maske Kreis, Squircle o. ä.).
    # Das Ohr bekommt in diesen 72 dp denselben Anteil wie im iOS-Icon (Master auf 72/108 verkleinert, Rand bis 0,256) –
    # es liegt damit gut in der 66-dp-Sicherheitszone (Radius 0,306), auch bei knappen Masken bleibt Luft.
    fg_scale = 72 / 108
    ear_layer, ear_px = place_ear(ear, WORK, fg_scale)
    fg = Image.new("RGBA", (WORK, WORK), (0, 0, 0, 0))
    fg.alpha_composite(shadow_layer(ear_layer, ear_px))
    fg.alpha_composite(ear_layer)
    bg = background(WORK, span=108 / 72)  # Verlauf wie im iOS-Icon über die sichtbaren 72 dp
    mono = monochrome(ear_layer)
    legacy = mask_shape(compose(ear, WORK, 1.0), "rounded", 0.18)
    legacy_round = round_icon(ear, WORK, fill=0.86)
    densities = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
    for name, f in densities.items():
        res = ANDROID / "res" / f"mipmap-{name}"
        layer = round(108 * f)
        icon = round(48 * f)
        save_webp(down(fg, layer), res / "ic_launcher_foreground.webp")
        save_webp(down(bg, layer).convert("RGB"), res / "ic_launcher_background.webp")
        save_webp(down(mono, layer), res / "ic_launcher_monochrome.webp")
        save_webp(down(legacy, icon), res / "ic_launcher.webp")
        save_webp(legacy_round.resize((icon, icon), Image.LANCZOS), res / "ic_launcher_round.webp")
    adaptive = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<!-- Erzeugt von scripts/build-app-icons.py – nicht von Hand bearbeiten -->\n'
        '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
        '    <background android:drawable="@mipmap/ic_launcher_background"/>\n'
        '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n'
        '    <monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>\n'
        '</adaptive-icon>\n'
    )
    anydpi = ANDROID / "res" / "mipmap-anydpi-v26"
    anydpi.mkdir(parents=True, exist_ok=True)
    for name in ("ic_launcher.xml", "ic_launcher_round.xml"):
        (anydpi / name).write_text(adaptive, encoding="utf-8")
        print(f"  {(anydpi / name).relative_to(ROOT)}")
    save_png(down(full, 512), ANDROID / "ic_launcher-playstore.png")
    print("✓ App-Icons erzeugt")


if __name__ == "__main__":
    main()
