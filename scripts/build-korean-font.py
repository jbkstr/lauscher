#!/usr/bin/env python3
"""
Erzeugt die koreanischen Zeichen für „Lauscher Sans“ (WOFF2) aus NanumSquareRound (SIL OFL 1.1).

NanumSquareRound von NAVER und Sandoll hat runde Strichenden, die zu Lauscher Sans und zum Ton der App passen.
Die Silbenblöcke bleiben auch in kleinen Größen gut lesbar.

  - Nur koreanische Zeichen: alle 11172 Silben und die einzelnen Buchstaben (Jamo). Die Silben sind aus wenigen
    Bausteinen zusammengesetzt, deshalb bleiben die Dateien trotzdem klein. Lateinische Buchstaben, Ziffern, Satz-
    und Musikzeichen kommen weiter aus Lauscher Sans. css/tokens-themes.css bindet die Dateien über
    `unicode-range` unter demselben Familiennamen ein, der Browser lädt sie erst bei koreanischem Text.
  - „LauscherSansKR-Name-*“ enthält nur Name und Motto der Sprache. So braucht die Sprachauswahl in anderen Sprachen nicht die
    vollen Dateien.
  - Zwei Schnitte (Regular und Bold), vertikale Metriken wie Lauscher Sans, damit Zeilen beim Schriftwechsel
    nicht springen.
  - Eigener Schriftname „Lauscher Sans KR“, denn „Nanum“ ist ein geschützter Name (Reserved Font Name).
    Copyright- und Lizenzvermerk bleiben erhalten.

Aufruf (mit fonttools + brotli), Quelle: NanumSquareRoundR.ttf und NanumSquareRoundB.ttf von
https://hangeul.naver.com/font sowie Copyright-Vermerk und Lizenztext der Nanum-Schriften als OFL.txt
  python3 scripts/build-korean-font.py --src ORDNER
"""

import argparse
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FAMILY_NAME = "Lauscher Sans KR"
OUT_DIR = ROOT / "css/fonts/LauscherSansKR"
TEXT_FILES = ("i18n/dist/lang-ko.js", "knowledge/dist/knowledge-ko.js")
# Name und Motto aus APP_LANGUAGES (i18n.js), wie in der Sprachliste beim ersten Start
PICKER_TEXT = "한국어조금더귀기울여들어요"
STYLES = {"Regular": "R", "Bold": "B"}
# Verhältnis zur Geviertgröße wie in scripts/build-font.py (2376 / -922 bei 2048 UPEM)
ASCENT, DESCENT = 2376 / 2048, -922 / 2048


def is_korean(cp):
    """Dieselben Bereiche wie `unicode-range` in css/tokens-themes.css."""
    return 0x3130 <= cp <= 0x318F or 0xAC00 <= cp <= 0xD7A3


def app_characters():
    text = "".join((ROOT / rel).read_text(encoding="utf-8") for rel in TEXT_FILES)
    return {ord(char) for char in text if is_korean(ord(char))}


def build(src, out_file, style, codepoints):
    font = TTFont(src)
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
    font["name"].names = [record for record in font["name"].names if record.platformID == 3 and record.langID == 0x409]
    for name_id, text in names.items():
        font["name"].setName(text, name_id, 3, 1, 0x409)
    font.recalcTimestamp = False
    font.flavor = "woff2"
    font.save(out_file)
    print(f"{out_file.relative_to(ROOT)}: {len(font.getBestCmap())} Zeichen, {out_file.stat().st_size / 1024:.1f} KB")
    return set(font.getBestCmap())


def main():
    parser = argparse.ArgumentParser(description="Koreanische Zeichen für Lauscher Sans aus NanumSquareRound bauen")
    parser.add_argument("--src", required=True, type=Path, help="Ordner mit NanumSquareRoundR/B.ttf und OFL.txt")
    args = parser.parse_args()
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    needed = app_characters()
    full = [*range(0x3130, 0x3190), *range(0xAC00, 0xD7A4)]
    for style, suffix in STYLES.items():
        src = args.src / f"NanumSquareRound{suffix}.ttf"
        covered = build(src, OUT_DIR / f"LauscherSansKR-{style}.woff2", style, full)
        missing = "".join(chr(cp) for cp in sorted(needed - covered))
        if missing:
            raise SystemExit(f"Fehler: NanumSquareRound {style} fehlen Zeichen aus den App-Texten: {missing}")
        build(src, OUT_DIR / f"LauscherSansKR-Name-{style}.woff2", style, [ord(char) for char in PICKER_TEXT])

    header = (
        "Lauscher Sans KR — Customized derivative for Lauscher (2026)\n"
        "Based on NanumSquareRound by NAVER Corporation and Sandoll Communications (https://hangeul.naver.com/font),\n"
        "licensed under the SIL Open Font License, Version 1.1.\n"
        "Reserved Font Names of the original typeface are not used in this modified version.\n"
        "\n"
        "Original copyright notice & full license text:\n"
        "-----------------------------------------------------------\n"
    )
    (OUT_DIR / "OFL.txt").write_text(header + (args.src / "OFL.txt").read_text(encoding="utf-8"), encoding="utf-8")


if __name__ == "__main__":
    main()
