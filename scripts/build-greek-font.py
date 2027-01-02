#!/usr/bin/env python3
"""
Erzeugt die griechischen Zeichen für „Lauscher Sans“ (WOFF2) aus Commissioner (SIL OFL 1.1).

Andika, die Vorlage von Lauscher Sans, enthält nur einzelne griechische Buchstaben als Symbole. Commissioner
von Kostas Bartsokas ist für Griechisch gezeichnet und passt in Höhe, Strichstärke und Buchstabenform dazu.

  - Nur griechische Zeichen (U+0370–U+03FF), damit die Dateien klein bleiben. css/tokens-themes.css bindet sie
    über `unicode-range` unter demselben Familiennamen ein, also gelten sie auch in SVG-Texten und auf Canvas.
    Der Browser lädt sie erst, wenn griechischer Text vorkommt.
  - Gewichtsachse 400–700, Kursive mit fester Neigung, übrige Achsen auf den Standard gesetzt.
  - Vertikale Metriken wie Lauscher Sans, damit Zeilen beim Schriftwechsel nicht springen.
  - Eigener Schriftname „Lauscher Sans Greek“, Copyright- und Lizenzvermerk bleiben erhalten.

Aufruf (mit fonttools + brotli), Quelle: Commissioner[FLAR,VOLM,slnt,wght].ttf und OFL.txt aus
https://github.com/google/fonts/tree/main/ofl/commissioner
  python3 scripts/build-greek-font.py --src Commissioner.ttf --license OFL.txt
"""

import argparse
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
FAMILY_NAME = "Lauscher Sans Greek"
GREEK = range(0x0370, 0x0400)
GREEK_PICKER_TEXT = "ΕλληνικάΆκου λίγο πιο προσεκτικά."
STYLES = (("LauscherSansGreek", "Regular", 0), ("LauscherSansGreek-Italic", "Italic", -10))
# Verhältnis zur Geviertgröße wie in scripts/build-font.py (2376 / -922 bei 2048 UPEM)
ASCENT, DESCENT = 2376 / 2048, -922 / 2048
# Der Akzent steht links vor dem Großbuchstaben (Ά, Έ …) und ragt in der Vorlage aus dem Zeichen heraus. Am
# Zeilenanfang von Feldern mit `overflow: hidden` würde er abgeschnitten, deshalb bekommt er etwas Platz.
ACCENTED_CAPITALS = "ΆΈΉΊΌΎΏ"
ACCENT_BEARING = 0.045


def make_room_for_accents(font):
    glyf, metrics, cmap = font["glyf"], font["hmtx"], font.getBestCmap()
    bearing = round(ACCENT_BEARING * font["head"].unitsPerEm)
    for name in {cmap[ord(char)] for char in ACCENTED_CAPITALS}:
        glyph = glyf[name]
        shift = bearing - glyph.xMin
        if shift <= 0:
            continue
        if glyph.isComposite():
            for component in glyph.components:
                component.x += shift
        else:
            glyph.coordinates.translate((shift, 0))
        glyph.recalcBounds(glyf)
        metrics[name] = (metrics[name][0] + shift, glyph.xMin)


def build(src, out_file, style, slant):
    font = TTFont(src)
    axes = {axis.axisTag: axis for axis in font["fvar"].axes}
    limits = {tag: axis.defaultValue for tag, axis in axes.items() if tag != "wght"}
    limits["slnt"] = slant
    limits["wght"] = (400, 700)
    font = instancer.instantiateVariableFont(font, limits)

    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["kern", "mark", "mkmk", "ccmp", "locl"]
    options.name_IDs = ["*"]
    options.notdef_outline = True
    options.hinting = False
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=[cp for cp in GREEK if cp in font.getBestCmap()])
    subsetter.subset(font)
    make_room_for_accents(font)

    upem = font["head"].unitsPerEm
    ascent, descent = round(ASCENT * upem), round(DESCENT * upem)
    font["hhea"].ascent = font["OS/2"].sTypoAscender = font["OS/2"].usWinAscent = ascent
    font["hhea"].descent = font["OS/2"].sTypoDescender = descent
    font["OS/2"].usWinDescent = -descent
    font["hhea"].lineGap = font["OS/2"].sTypoLineGap = 0
    if "MVAR" in font:
        del font["MVAR"]

    ps_name = FAMILY_NAME.replace(" ", "") + "-" + style
    names = {1: FAMILY_NAME, 2: style, 3: f"1.000;{ps_name}", 4: f"{FAMILY_NAME} {style}", 6: ps_name,
             16: FAMILY_NAME, 17: style, 25: FAMILY_NAME.replace(" ", "")}
    for name_id, text in names.items():
        font["name"].setName(text, name_id, 3, 1, 0x409)
    font.flavor = "woff2"
    font.save(out_file)
    print(f"{out_file.relative_to(ROOT)}: {len(font.getBestCmap())} Zeichen, {out_file.stat().st_size / 1024:.1f} KB")


def main():
    parser = argparse.ArgumentParser(description="Griechische Zeichen für Lauscher Sans aus Commissioner bauen")
    parser.add_argument("--src", required=True, help="Commissioner als variable TTF")
    parser.add_argument("--license", required=True, help="OFL.txt von Commissioner")
    args = parser.parse_args()
    out_dir = ROOT / "css/fonts/LauscherSansGreek"
    out_dir.mkdir(parents=True, exist_ok=True)
    for file_name, style, slant in STYLES:
        build(args.src, out_dir / f"{file_name}.woff2", style, slant)
    # Schlankes Name-Subset für die Sprachliste beim Erststart (analog JP/KR)
    picker_opts = subset.Options()
    picker_opts.flavor = "woff2"
    picker_opts.layout_features = ["*"]
    picker_opts.recalc_timestamp = False
    picker_font = TTFont(str(out_dir / "LauscherSansGreek.woff2"))
    picker_sub = subset.Subsetter(options=picker_opts)
    picker_sub.populate(unicodes=sorted({ord(c) for c in GREEK_PICKER_TEXT if 0x0370 <= ord(c) <= 0x03FF}))
    picker_sub.subset(picker_font)
    picker_font.save(str(out_dir / "LauscherSansGreek-Name.woff2"))
    header = (
        "Lauscher Sans Greek — Customized derivative for Lauscher (2026)\n"
        "Based on Commissioner by Kostas Bartsokas (https://github.com/kosbarts/Commissioner),\n"
        "licensed under the SIL Open Font License, Version 1.1.\n"
        "\n"
        "Original copyright notice & full license text:\n"
        "-----------------------------------------------------------\n"
    )
    (out_dir / "OFL.txt").write_text(header + Path(args.license).read_text(encoding="utf-8"), encoding="utf-8")


if __name__ == "__main__":
    main()
