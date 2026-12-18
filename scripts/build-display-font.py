#!/usr/bin/env python3
"""
Erzeugt die Überschriften-Charakter-Schrift „Lauscher Display“ (WOFF2) aus Ysabeau (SIL OFL 1.1).

Änderungen gegenüber Ysabeau:
  - Statische Instanz bei wght = 700 (aus dem Variable-Font-Master via fontTools.varLib.instancer).
  - Fest eingebackene Versalziffern (lnum: 0–9 auf Versalhöhe statt Mediävalziffern) für ruhige
    Überschriften („Stufe 1–4“, „4/4-Takt“, „120 BPM“).
  - Optische Skalierung 1,08× direkt auf 1000 UPEM eingebacken, sodass die Versalhöhe (~711)
    exakt mit Lauscher Sans (~725) harmoniert – ohne CSS-Größen-Workarounds.
  - Sanft gestraffte Laufweite (-0,01 em = -10 Einheiten) direkt in den Metriken.
  - Optisch zentrierte vertikale Metriken (ascent = 1080, descent = -370 bei 1000 UPEM;
    Mitte 355 ≈ Versalmitte 355,5) für sauberen Sitz auch in Safari/iOS.
  - Musikvorzeichen ♯ (U+266F), ♭ (U+266D) und ♮ (U+266E) aus Lauscher Sans übernommen und
    auf 1000 UPEM skaliert (fehlen in Ysabeau).
  - Subsetting auf alle benötigten nicht-arabischen App-Sprachen (DE, EN, FR, ES, IT, PL, TR, UK)
    + Musik-/UI-Zeichen, inkl. kern, liga, calt (z. B. Qu), ccmp, locl, mark, mkmk; WOFF2-Kompression.
  - SIL-OFL-1.1-konforme Umbenennung auf „Lauscher Display“ unter Wahrung des Original-Copyrights.

Aufruf (mit fonttools + brotli, z. B. docs/font-lab/.venv/bin/python3):
  docs/font-lab/.venv/bin/python3 scripts/build-display-font.py
"""

import argparse
import glob
import os
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.ttLib.scaleUpem import scale_upem
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphCoordinates
from fontTools.varLib.instancer import instantiateVariableFont


FAMILY_NAME = "Lauscher Display"
SUB_NAME = "Bold"
PS_NAME = "LauscherDisplay-Bold"
VERSION_STR = "Version 1.000; Lauscher Display (based on Ysabeau)"
COPYRIGHT_STR = (
    "Copyright 2023 The Ysabeau Project Authors (https://github.com/CatharsisFonts/Ysabeau). "
    "Modified 2026 as Lauscher Display under the SIL Open Font License 1.1."
)
LICENSE_DESC = (
    "This Font Software is licensed under the SIL Open Font License, Version 1.1. "
    "Derived from Ysabeau and customized for Lauscher."
)
LICENSE_URL = "https://openfontlicense.org"

TARGET_WEIGHT = 700
OPTICAL_SCALE = 1.08          # entspricht scale: 1.08 im Display-Labor
TRACKING_UNITS = -10          # entspricht -0.010 em bei 1000 UPEM
TARGET_ASCENT = 1080          # Mitte (1080 - 370) / 2 = 355 ≈ capHeight/2 (355.5)
TARGET_DESCENT = -370
TARGET_LINE_GAP = 0


def collect_codebase_unicodes(repo_root):
    patterns = [
        "index.html", "css/*.css", "app.js", "audio.js", "i18n.js",
        "legal.js", "knowledge.js", "knowledge/dist/knowledge-*.js", "js/*.js", "i18n/*.js",
    ]
    cps = set()
    for pat in patterns:
        for fp in glob.glob(os.path.join(repo_root, pat)):
            if not os.path.isfile(fp):
                continue
            with open(fp, "r", encoding="utf-8", errors="ignore") as f:
                for ch in f.read():
                    cp = ord(ch)
                    if cp < 0x20:
                        continue
                    if (0x0600 <= cp <= 0x06FF) or (0x0750 <= cp <= 0x077F) or (0x08A0 <= cp <= 0x08FF):
                        continue
                    if (0xFB50 <= cp <= 0xFDFF) or (0xFE70 <= cp <= 0xFEFF):
                        continue
                    cps.add(cp)
    return cps


def build_keep_unicodes(repo_root):
    ranges = [
        (0x0020, 0x007E),  # Basic Latin
        (0x00A0, 0x00FF),  # Latin-1 Supplement
        (0x0100, 0x017F),  # Latin Extended-A (PL, TR, ...)
        (0x0180, 0x024F),  # Latin Extended-B
        (0x02B0, 0x02FF),  # Spacing Modifier Letters
        (0x0300, 0x036F),  # Combining Diacritical Marks
        (0x0370, 0x03FF),  # Greek
        (0x0400, 0x04FF),  # Cyrillic (UK, ...)
        (0x1E00, 0x1EFF),  # Latin Extended Additional
        (0x2000, 0x206F),  # General Punctuation
        (0x2070, 0x209F),  # Superscripts & Subscripts
        (0x20A0, 0x20CF),  # Currency
        (0x2100, 0x214F),  # Letterlike
        (0x2150, 0x218F),  # Number Forms
        (0x2190, 0x21FF),  # Arrows
        (0x2200, 0x22FF),  # Math Operators
        (0x25A0, 0x25FF),  # Geometric Shapes
        (0x2600, 0x26FF),  # Misc Symbols (♯ ♭ ♮)
        (0x2700, 0x27BF),  # Dingbats
    ]
    cps = set()
    for lo, hi in ranges:
        cps.update(range(lo, hi + 1))
    cps.update(collect_codebase_unicodes(repo_root))
    cps.update({0x266D, 0x266E, 0x266F})
    return cps


def bake_lnum(font):
    """Bäckt Versalziffern (lnum) als Standard in die cmap ein."""
    gsub = font["GSUB"].table
    lidxs = sorted({
        idx
        for rec in gsub.FeatureList.FeatureRecord
        if rec.FeatureTag == "lnum"
        for idx in rec.Feature.LookupListIndex
    })
    mapping = {}
    for idx in lidxs:
        for st in gsub.LookupList.Lookup[idx].SubTable:
            if hasattr(st, "mapping") and isinstance(st.mapping, dict):
                mapping.update(st.mapping)

    changed = 0
    for table in font["cmap"].tables:
        if not table.isUnicode():
            continue
        for cp, gname in list(table.cmap.items()):
            if gname in mapping:
                table.cmap[cp] = mapping[gname]
                changed += 1
    return changed


def apply_optical_scale_and_tracking(font):
    """Skaliert die Schrift sauber um OPTICAL_SCALE auf 1000 UPEM und strafft die Laufweite."""
    orig_upem = font["head"].unitsPerEm
    scaled_upem = int(round(orig_upem / OPTICAL_SCALE))
    font["head"].unitsPerEm = scaled_upem
    scale_upem(font, 1000)

    # Laufweite (-10 Einheiten = -0.01 em) auf alle nicht-kombinierenden Zeichen anwenden
    hmtx = font["hmtx"]
    glyf = font["glyf"]
    for gname in font.getGlyphOrder():
        aw, lsb = hmtx[gname]
        if aw <= 0:
            continue
        if gname == "space":
            hmtx[gname] = (max(120, aw + TRACKING_UNITS // 2), lsb)
            continue
        if aw < 160:
            continue
        delta = TRACKING_UNITS
        shift = delta // 2  # -5 Einheiten links, -5 rechts
        new_aw = max(120, aw + delta)
        new_lsb = lsb + shift
        hmtx[gname] = (new_aw, new_lsb)
        g = glyf[gname]
        if g.numberOfContours > 0:
            coords, end_pts, flags = g.getCoordinates(glyf)
            coords.translate((shift, 0))
            g.coordinates = coords
            g.recalcBounds(glyf)
        elif g.numberOfContours < 0:
            for comp in g.components:
                if hasattr(comp, "x"):
                    comp.x += shift
            g.recalcBounds(glyf)


def transplant_accidentals(font, lauscher_sans_path):
    """Übernimmt ♯, ♭ und ♮ aus Lauscher Sans und skaliert sie passend auf 1000 UPEM."""
    src = TTFont(lauscher_sans_path)
    src_upem = src["head"].unitsPerEm
    # Leicht an Ysabeaus Versalhöhe (~711 vs 725) und etwas luftigere Display-Optik angepasst
    scale = (1000.0 / src_upem) * 0.98
    src_cmap = src.getBestCmap()

    for cp, dst_name in [(0x266D, "uni266D"), (0x266E, "uni266E"), (0x266F, "uni266F")]:
        src_gname = src_cmap.get(cp)
        if not src_gname:
            raise RuntimeError(f"Vorzeichen U+{cp:04X} fehlt in {lauscher_sans_path}")
        sg = src["glyf"][src_gname]
        coords, end_pts, flags = sg.getCoordinates(src["glyf"])
        scaled_coords = [(int(round(x * scale)), int(round(y * scale))) for x, y in coords]

        ng = Glyph()
        ng.numberOfContours = sg.numberOfContours
        ng.coordinates = GlyphCoordinates(scaled_coords)
        ng.endPtsOfContours = list(end_pts)
        ng.flags = bytearray(flags)
        ng.program = font["glyf"]["H"].program.__class__()
        ng.program.fromBytecode(b"")
        ng.recalcBounds(font["glyf"])

        if dst_name not in font.getGlyphOrder():
            order = font.getGlyphOrder()
            order.append(dst_name)
            font.setGlyphOrder(order)

        font["glyf"][dst_name] = ng
        src_aw, src_lsb = src["hmtx"][src_gname]
        font["hmtx"][dst_name] = (int(round(src_aw * scale)), int(round(src_lsb * scale)))

        for table in font["cmap"].tables:
            if table.isUnicode():
                table.cmap[cp] = dst_name


def fix_vertical_metrics(font):
    hhea = font["hhea"]
    os2 = font["OS/2"]
    glyf = font["glyf"]

    max_y = TARGET_ASCENT
    min_y = TARGET_DESCENT
    for gn in font.getGlyphOrder():
        g = glyf[gn]
        if g.numberOfContours != 0:
            if g.yMax > max_y:
                max_y = g.yMax
            if g.yMin < min_y:
                min_y = g.yMin

    hhea.ascent = TARGET_ASCENT
    hhea.descent = TARGET_DESCENT
    hhea.lineGap = TARGET_LINE_GAP

    os2.sTypoAscender = TARGET_ASCENT
    os2.sTypoDescender = TARGET_DESCENT
    os2.sTypoLineGap = TARGET_LINE_GAP
    os2.fsSelection |= (1 << 7)  # USE_TYPO_METRICS

    os2.usWinAscent = max(TARGET_ASCENT, min(max_y, 1250))
    os2.usWinDescent = max(abs(TARGET_DESCENT), min(abs(min_y), 460))


def rename_font_ofl(font):
    name_table = font["name"]
    name_table.names = []

    entries = {
        0: COPYRIGHT_STR,
        1: FAMILY_NAME,
        2: SUB_NAME,
        3: f"1.000;LAUS;{PS_NAME}",
        4: f"{FAMILY_NAME} {SUB_NAME}",
        5: VERSION_STR,
        6: PS_NAME,
        8: "Lauscher Project (derived from Ysabeau under SIL OFL 1.1)",
        9: "Christian Thalmann / Catharsis Fonts (original design); Lauscher Project (customization)",
        11: "https://github.com/jbkstr/lauscher",
        13: LICENSE_DESC,
        14: LICENSE_URL,
        16: FAMILY_NAME,
        17: SUB_NAME,
    }
    for nid, text in entries.items():
        name_table.setName(text, nid, 3, 1, 0x0409)

    os2 = font["OS/2"]
    os2.usWeightClass = TARGET_WEIGHT
    os2.fsSelection &= ~(1 << 0)  # ~ITALIC
    os2.fsSelection &= ~(1 << 6)  # ~REGULAR
    os2.fsSelection |= (1 << 5)   # BOLD


def subset_font(font, keep_unicodes):
    options = subset.Options()
    options.layout_features = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk"]
    options.drop_tables += ["DSIG"]
    options.name_IDs = ["*"]
    options.name_languages = ["*"]
    options.glyph_names = False
    options.hinting = True
    options.desubroutinize = False

    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=keep_unicodes)
    subsetter.subset(font)


def write_ofl_license(src_ofl_path, out_dir):
    with open(src_ofl_path, "r", encoding="utf-8") as f:
        orig_ofl = f.read()

    header = (
        "Lauscher Display — Customized heading derivative for Lauscher (2026)\n"
        "Based on Ysabeau by Christian Thalmann / Catharsis Fonts\n"
        "(https://github.com/CatharsisFonts/Ysabeau), licensed under the SIL Open Font License 1.1.\n"
        "Musical accidentals (sharp, flat, natural) derived from Lauscher Sans (Andika 7.000, SIL OFL 1.1).\n"
        "\n"
        "Original copyright notice & full license text:\n"
        "\n"
    )
    with open(os.path.join(out_dir, "OFL.txt"), "w", encoding="utf-8") as f:
        f.write(header + orig_ofl)


def main():
    parser = argparse.ArgumentParser(description="Build Lauscher Display WOFF2 from Ysabeau")
    parser.add_argument("--src", default="docs/font-lab/display-bases/ysabeau/Ysabeau[wght].ttf")
    parser.add_argument("--ofl", default="docs/font-lab/display-bases/ysabeau/OFL.txt")
    parser.add_argument("--sans", default="css/fonts/LauscherSans/LauscherSans-Bold.woff2")
    parser.add_argument("--out", default="css/fonts/LauscherDisplay")
    parser.add_argument("--ttf-out", default="")
    args = parser.parse_args()

    repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    src_path = os.path.join(repo_root, args.src) if not os.path.isabs(args.src) else args.src
    ofl_path = os.path.join(repo_root, args.ofl) if not os.path.isabs(args.ofl) else args.ofl
    sans_path = os.path.join(repo_root, args.sans) if not os.path.isabs(args.sans) else args.sans
    out_dir = os.path.join(repo_root, args.out) if not os.path.isabs(args.out) else args.out
    os.makedirs(out_dir, exist_ok=True)

    keep_unicodes = build_keep_unicodes(repo_root)
    print(f"Lade {src_path} (Instanz wght={TARGET_WEIGHT}) …")
    font = TTFont(src_path)
    font = instantiateVariableFont(font, {"wght": TARGET_WEIGHT})

    lnum_changed = bake_lnum(font)
    apply_optical_scale_and_tracking(font)
    transplant_accidentals(font, sans_path)
    subset_font(font, keep_unicodes)
    fix_vertical_metrics(font)
    rename_font_ofl(font)

    if args.ttf_out:
        ttf_out = os.path.join(repo_root, args.ttf_out) if not os.path.isabs(args.ttf_out) else args.ttf_out
        os.makedirs(ttf_out, exist_ok=True)
        font.flavor = None
        font.save(os.path.join(ttf_out, f"{PS_NAME}.ttf"))

    font.flavor = "woff2"
    out_path = os.path.join(out_dir, f"{PS_NAME}.woff2")
    font.save(out_path)
    write_ofl_license(ofl_path, out_dir)

    size_kb = os.path.getsize(out_path) / 1024
    print(
        f"Fertig! {PS_NAME}.woff2 -> {size_kb:.1f} KB "
        f"(glyphen={len(font.getGlyphOrder())}, lnum={lnum_changed}, "
        f"UPEM={font['head'].unitsPerEm}, capH={font['OS/2'].sCapHeight}, "
        f"ascent={font['hhea'].ascent}, descent={font['hhea'].descent})"
    )


if __name__ == "__main__":
    main()
