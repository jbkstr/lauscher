#!/usr/bin/env python3
"""
Erzeugt die japanischen Zeichen für „Lauscher Sans“ (WOFF2) aus Zen Maru Gothic (SIL OFL 1.1).

Zen Maru Gothic von Yoshimichi Ohira ist eine runde Gothic-Schrift. Ihre weichen Strichenden passen zu Lauscher
Sans und zum Ton der App, die Kanji bleiben dabei auch in kleinen Größen gut lesbar.

  - Nur japanische Zeichen: Kana, japanische Satz- und Vollbreitenzeichen, die 2965 Kanji der JIS-Stufe 1 und
    alle Kanji, die in den Texten der App vorkommen. Lateinische Buchstaben, Ziffern und Musikzeichen kommen
    weiter aus Lauscher Sans. css/tokens-themes.css bindet die Dateien über `unicode-range` unter demselben
    Familiennamen ein, der Browser lädt sie erst bei japanischem Text.
  - „LauscherSansJP-Name-*“ enthält nur Name und Motto der Sprache. So braucht die Sprachauswahl in anderen Sprachen nicht die
    große Datei.
  - Zwei Schnitte (Medium und Bold), vertikale Metriken wie Lauscher Sans, damit Zeilen beim Schriftwechsel
    nicht springen.
  - Eigener Schriftname „Lauscher Sans JP“, Copyright- und Lizenzvermerk bleiben erhalten.

Aufruf (mit fonttools + brotli), Quelle: ZenMaruGothic-Medium.ttf, ZenMaruGothic-Bold.ttf und OFL.txt aus
https://github.com/google/fonts/tree/main/ofl/zenmarugothic
  python3 scripts/build-japanese-font.py --src ORDNER
"""

import argparse
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FAMILY_NAME = "Lauscher Sans JP"
OUT_DIR = ROOT / "css/fonts/LauscherSansJP"
TEXT_FILES = ("i18n/dist/lang-ja.js", "knowledge/dist/knowledge-ja.js")
# Name und Motto aus APP_LANGUAGES (i18n.js), wie in der Sprachliste beim ersten Start
PICKER_TEXT = "日本語もう少し、耳をすませて。"
# Verhältnis zur Geviertgröße wie in scripts/build-font.py (2376 / -922 bei 2048 UPEM)
ASCENT, DESCENT = 2376 / 2048, -922 / 2048


def is_japanese(cp):
    """Dieselben Bereiche wie `unicode-range` in css/tokens-themes.css."""
    return 0x3000 <= cp <= 0x30FF or 0x4E00 <= cp <= 0x9FFF or 0xFF00 <= cp <= 0xFFEF


def jis_level_1():
    for row in range(16, 48):
        for cell in range(1, 95):
            try:
                yield ord(bytes((row + 0xA0, cell + 0xA0)).decode("euc_jp"))
            except UnicodeDecodeError:
                continue


def app_characters():
    text = "".join((ROOT / rel).read_text(encoding="utf-8") for rel in TEXT_FILES)
    return {ord(char) for char in text if is_japanese(ord(char))}


def build(src, out_file, style, codepoints):
    font = TTFont(src)
    # Windows-Tastaturen schreiben die Wellenlinie als U+FF5E, die Vorlage kennt nur U+301C
    for table in font["cmap"].tables:
        if table.isUnicode() and 0x301C in table.cmap:
            table.cmap.setdefault(0xFF5E, table.cmap[0x301C])
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["kern", "mark", "mkmk", "ccmp"]
    options.name_IDs = ["*"]
    options.notdef_outline = True
    options.hinting = False
    options.drop_tables += ["vhea", "vmtx", "VORG"]
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=codepoints)
    subsetter.subset(font)

    upem = font["head"].unitsPerEm
    ascent, descent = round(ASCENT * upem), round(DESCENT * upem)
    font["hhea"].ascent = font["OS/2"].sTypoAscender = font["OS/2"].usWinAscent = ascent
    font["hhea"].descent = font["OS/2"].sTypoDescender = descent
    font["OS/2"].usWinDescent = -descent
    font["hhea"].lineGap = font["OS/2"].sTypoLineGap = 0

    ps_name = f"{FAMILY_NAME.replace(' ', '')}-{style}"
    names = {1: FAMILY_NAME, 2: style, 3: f"1.000;{ps_name}", 4: f"{FAMILY_NAME} {style}", 6: ps_name,
             16: FAMILY_NAME, 17: style}
    font["name"].names = [record for record in font["name"].names if record.langID == 0x409]
    for name_id, text in names.items():
        font["name"].setName(text, name_id, 3, 1, 0x409)
    font.recalcTimestamp = False
    font.flavor = "woff2"
    font.save(out_file)
    print(f"{out_file.relative_to(ROOT)}: {len(font.getBestCmap())} Zeichen, {out_file.stat().st_size / 1024:.1f} KB")
    return set(font.getBestCmap())


def main():
    parser = argparse.ArgumentParser(description="Japanische Zeichen für Lauscher Sans aus Zen Maru Gothic bauen")
    parser.add_argument("--src", required=True, type=Path, help="Ordner mit ZenMaruGothic-*.ttf und OFL.txt")
    args = parser.parse_args()
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    needed = app_characters()
    full = needed | set(jis_level_1()) | set(range(0x3000, 0x3100)) | set(range(0xFF00, 0xFFF0))
    for style in ("Medium", "Bold"):
        src = args.src / f"ZenMaruGothic-{style}.ttf"
        covered = build(src, OUT_DIR / f"LauscherSansJP-{style}.woff2", style, sorted(full))
        missing = "".join(chr(cp) for cp in sorted(needed - covered))
        if missing:
            raise SystemExit(f"Fehler: Zen Maru Gothic {style} fehlen Zeichen aus den App-Texten: {missing}")
        build(src, OUT_DIR / f"LauscherSansJP-Name-{style}.woff2", style, [ord(char) for char in PICKER_TEXT])

    header = (
        "Lauscher Sans JP — Customized derivative for Lauscher (2026)\n"
        "Based on Zen Maru Gothic by Yoshimichi Ohira (https://github.com/googlefonts/zen-marugothic),\n"
        "licensed under the SIL Open Font License, Version 1.1.\n"
        "\n"
        "Original copyright notice & full license text:\n"
        "-----------------------------------------------------------\n"
    )
    (OUT_DIR / "OFL.txt").write_text(header + (args.src / "OFL.txt").read_text(encoding="utf-8"), encoding="utf-8")


if __name__ == "__main__":
    main()
