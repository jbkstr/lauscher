#!/usr/bin/env python3
"""
Erzeugt die angepasste App-Schrift „Lauscher Sans“ (WOFF2) aus Andika 7.000 (SIL OFL 1.1).

Änderungen gegenüber Andika 7.000:
  - Fest eingebackene OpenType-Varianten (in exakter Lookup-Reihenfolge):
    ss13, ss14, cv30, cv39, cv51, ss05, cv01, cv04, cv06, cv09
    (zweistöckiges a/g, balkenloses I, l mit Fußbogen, spitzes q, ruhige Kursive,
    moderne Ziffern 1, 4, 6, 9) inkl. angepasster f-Ligaturen (fi, fl, ff, ffi, ffl).
  - Ergänztes Auflösungszeichen ♮ (U+266E), optisch passend zu ♯ (U+266F) und ♭ (U+266D).
  - Optisch zentrierte vertikale Metriken (ascent=2376, descent=-922 bei 2048 UPEM),
    sodass Text auch in Safari/iOS ohne CSS-ascent-override mittig sitzt.
  - Subsetting auf alle benötigten Schriftsysteme der App (Latein inkl. Polnisch/Türkisch,
    Kyrillisch/Ukrainisch, Griechisch-Symbole, Interpunktion, Ziffern, Pfeile, Musikzeichen)
    und Kompression als WOFF2.
  - SIL-OFL-1.1-konforme Umbenennung auf „Lauscher Sans“ (ohne reservierte Namen „Andika“/„SIL“
    in den Schriftnamen; Copyright- und Lizenzvermerk bleiben vollständig erhalten).

Aufruf (mit fonttools + brotli, z. B. docs/font-lab/.venv/bin/python3):
  docs/font-lab/.venv/bin/python3 scripts/build-font.py
"""

import argparse
import glob
import os
import shutil
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables import otTables
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphCoordinates


BAKED_FEATURES = [
    "ss13", "ss14",
    "cv30", "cv39", "cv51",
    "ss05",
    "cv01", "cv04", "cv06", "cv09",
]

STYLES = [
    ("Andika-Regular.ttf",        "LauscherSans-Regular",        "Regular",        400, False),
    ("Andika-Medium.ttf",         "LauscherSans-Medium",         "Medium",         500, False),
    ("Andika-SemiBold.ttf",       "LauscherSans-SemiBold",       "SemiBold",       600, False),
    ("Andika-Bold.ttf",           "LauscherSans-Bold",           "Bold",           700, False),
    ("Andika-Italic.ttf",         "LauscherSans-Italic",         "Italic",         400, True),
    ("Andika-MediumItalic.ttf",   "LauscherSans-MediumItalic",   "Medium Italic",  500, True),
    ("Andika-SemiBoldItalic.ttf", "LauscherSans-SemiBoldItalic", "SemiBold Italic", 600, True),
    ("Andika-BoldItalic.ttf",     "LauscherSans-BoldItalic",     "Bold Italic",    700, True),
]

FAMILY_NAME = "Lauscher Sans"
VERSION_STR = "Version 1.000; Lauscher Sans (based on Andika 7.000)"
COPYRIGHT_STR = (
    "Copyright (c) 2004-2025 SIL International (https://software.sil.org/andika/). "
    "Modified 2026 as Lauscher Sans under the SIL Open Font License 1.1."
)
LICENSE_DESC = (
    "This Font Software is licensed under the SIL Open Font License, Version 1.1. "
    "Derived from Andika 7.000 with reserved font names removed."
)
LICENSE_URL = "https://openfontlicense.org"

# Optisch zentrierte Metriken (UPEM = 2048):
# Versalhöhe H = 1460 -> Mitte = 730; (2376 - 922) / 2 = 727, Zeilenhöhe = 3298 / 2048 = 161.0 %
TARGET_ASCENT = 2376
TARGET_DESCENT = -922
TARGET_LINE_GAP = 0


def collect_codebase_unicodes(repo_root):
    """Sammelt alle nicht-arabischen Codepoints, die irgendwo in der App vorkommen."""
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
    """Umfassender Zeichenvorrat für alle 8 nicht-arabischen App-Sprachen + Nutzernamen + Musikzeichen."""
    ranges = [
        (0x0020, 0x007E),  # Basic Latin
        (0x00A0, 0x00FF),  # Latin-1 Supplement (DE, FR, ES, IT)
        (0x0100, 0x017F),  # Latin Extended-A (PL, TR, CZ, SK, HU, RO, ...)
        (0x0180, 0x024F),  # Latin Extended-B
        (0x02B0, 0x02FF),  # Spacing Modifier Letters
        (0x0300, 0x036F),  # Combining Diacritical Marks
        (0x0370, 0x03FF),  # Greek (Δ, α, β, ...)
        (0x0400, 0x04FF),  # Cyrillic (UK, RU, BG, SR, ...)
        (0x1E00, 0x1EFF),  # Latin Extended Additional
        (0x2000, 0x206F),  # General Punctuation (NBSP, NNBSP U+202F, …, – — „“ «»)
        (0x2070, 0x209F),  # Superscripts & Subscripts
        (0x20A0, 0x20CF),  # Currency Symbols (€, £, ₴, ₺, ...)
        (0x2100, 0x214F),  # Letterlike Symbols
        (0x2150, 0x218F),  # Number Forms (½, ¼, ¾, ...)
        (0x2190, 0x21FF),  # Arrows (→, ←, ↑, ↓, ↔, ...)
        (0x2200, 0x22FF),  # Mathematical Operators (−, ×, ≈, ≠, ≤, ≥, ...)
        (0x25A0, 0x25FF),  # Geometric Shapes
        (0x2600, 0x26FF),  # Miscellaneous Symbols (♯, ♭, ♮, ...)
        (0x2700, 0x27BF),  # Dingbats (✓, ✕, ...)
    ]
    cps = set()
    for lo, hi in ranges:
        cps.update(range(lo, hi + 1))
    cps.update(collect_codebase_unicodes(repo_root))
    cps.add(0x266E)  # ♮ MUSIC NATURAL SIGN
    return cps


def apply_baked_features(font, feature_tags):
    """Wendet die gewählten GSUB-Lookups in exakter OpenType-Reihenfolge auf cmap & liga an."""
    gsub = font["GSUB"].table
    flist = gsub.FeatureList.FeatureRecord
    llist = gsub.LookupList.Lookup

    lookup_indices = sorted({
        idx
        for rec in flist
        if rec.FeatureTag in feature_tags
        for idx in rec.Feature.LookupListIndex
    })

    def resolve_glyph(gname):
        g = gname
        for idx in lookup_indices:
            lk = llist[idx]
            for st in lk.SubTable:
                if hasattr(st, "mapping") and isinstance(st.mapping, dict) and g in st.mapping:
                    g = st.mapping[g]
                    break
                if hasattr(st, "alternates") and isinstance(st.alternates, dict) and g in st.alternates:
                    g = st.alternates[g][0]
                    break
        return g

    # 1. Alle Unicode-cmap-Untertabellen umschreiben
    remapped_count = 0
    for table in font["cmap"].tables:
        if not table.isUnicode():
            continue
        new_cmap = {}
        for cp, gname in table.cmap.items():
            resolved = resolve_glyph(gname)
            if resolved != gname:
                remapped_count += 1
            new_cmap[cp] = resolved
        table.cmap = new_cmap

    # 2. Standard-Ligaturen (liga: f+i, f+l, f+f, f+f+i, f+f+l) auf die gebackenen
    #    Eingangs- und Zielglyphen abstimmen, damit fi/fl weiter sauber funktionieren.
    liga_lidxs = sorted({
        idx
        for rec in flist
        if rec.FeatureTag == "liga"
        for idx in rec.Feature.LookupListIndex
    })
    for idx in liga_lidxs:
        lk = llist[idx]
        for st in lk.SubTable:
            if not hasattr(st, "ligatures"):
                continue
            new_ligs = {}
            for first, lig_list in st.ligatures.items():
                new_first = resolve_glyph(first)
                bucket = new_ligs.setdefault(new_first, [])
                for lig in lig_list:
                    lig.Component = [resolve_glyph(c) for c in lig.Component]
                    lig.LigGlyph = resolve_glyph(lig.LigGlyph)
                    bucket.append(lig)
            st.ligatures = new_ligs

    return remapped_count


def add_natural_sign(font):
    """Fügt ♮ (U+266E, uni266E) passend zu Andikas ♯ (uni266F) und ♭ (uni266D) hinzu."""
    gname = "uni266E"

    # Abgeleitet direkt aus uni266F (♯):
    # - Vertikale Stämme: Breite 92 (wie ♯: 91–93), y = -280 .. 1490
    # - Schräge Querbalken: Steigung ~0.272 (wie ♯), vertikale Balkendicke 220 (wie ♯)
    # - Kontur 0 (außen): im Uhrzeigersinn; Kontur 1 (Loch): gegen den Uhrzeigersinn
    outer = [
        (160, 1490),
        (252, 1490),
        (252, 975),
        (580, 1064),
        (580, -280),
        (488, -280),
        (488, 259),
        (160, 170),
    ]
    inner = [
        (252, 415),
        (488, 479),
        (488, 819),
        (252, 755),
    ]

    glyph = Glyph()
    glyph.numberOfContours = 2
    glyph.coordinates = GlyphCoordinates(outer + inner)
    glyph.endPtsOfContours = [len(outer) - 1, len(outer) + len(inner) - 1]
    glyph.flags = bytearray([1] * (len(outer) + len(inner)))
    glyph.program = font["glyf"]["uni266F"].program.__class__()
    glyph.program.fromBytecode(b"")
    glyph.recalcBounds(font["glyf"])

    if gname not in font.getGlyphOrder():
        order = font.getGlyphOrder()
        order.append(gname)
        font.setGlyphOrder(order)

    font["glyf"][gname] = glyph
    # Advance Width 740 (lsb=160, xMax=580 -> rsb=160); harmonisch neben ♯ (875) und ♭ (800)
    font["hmtx"][gname] = (740, 160)

    for table in font["cmap"].tables:
        if table.isUnicode():
            table.cmap[0x266E] = gname


def fix_vertical_metrics(font):
    """Setzt optisch zentrierte Metriken und sichert WinAscent/WinDescent gegen Abschneiden."""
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
    # Bit 7 = USE_TYPO_METRICS: Browser & OS nutzen konsistent Typo-Metriken
    os2.fsSelection |= (1 << 7)

    # WinAscent/WinDescent decken die echten Glyphen-Grenzen ab (kein Clipping auf Windows/Android)
    os2.usWinAscent = max(TARGET_ASCENT, min(max_y, 2600))
    os2.usWinDescent = max(abs(TARGET_DESCENT), min(abs(min_y), 1100))


def rename_font_ofl(font, ps_name, sub_name, weight_class, is_italic):
    """OFL-konforme Umbenennung auf „Lauscher Sans“ ohne die reservierten Namen Andika/SIL."""
    name_table = font["name"]
    # Nur reguläre Namen behalten; alte Andika-Einträge sauber ersetzen
    name_table.names = []

    # Legacy 4-style mapping (Regular/Italic/Bold/Bold Italic) für Win/Mac + Typographic Family (16/17)
    if weight_class in (400, 700):
        legacy_family = FAMILY_NAME
        legacy_sub = sub_name
    else:
        legacy_family = f"{FAMILY_NAME} {sub_name.replace(' Italic', '')}"
        legacy_sub = "Italic" if is_italic else "Regular"

    full_name = f"{FAMILY_NAME} {sub_name}" if sub_name != "Regular" else FAMILY_NAME
    unique_id = f"1.000;LAUS;{ps_name}"

    entries = {
        0: COPYRIGHT_STR,
        1: legacy_family,
        2: legacy_sub,
        3: unique_id,
        4: full_name,
        5: VERSION_STR,
        6: ps_name,
        8: "Lauscher Project (derived from original OFL typeface)",
        9: "SIL International (original design); Lauscher Project (customization)",
        11: "https://github.com/jbkstr/lauscher",
        13: LICENSE_DESC,
        14: LICENSE_URL,
        16: FAMILY_NAME,
        17: sub_name,
    }

    for nid, text in entries.items():
        # Windows Unicode BMP (platformID=3, platEncID=1, langID=0x0409)
        name_table.setName(text, nid, 3, 1, 0x0409)

    os2 = font["OS/2"]
    os2.usWeightClass = weight_class
    # WWS/Style-Bits sauber halten
    if is_italic:
        os2.fsSelection |= (1 << 0)   # ITALIC
        os2.fsSelection &= ~(1 << 6)  # ~REGULAR
    else:
        os2.fsSelection &= ~(1 << 0)
    if weight_class >= 700:
        os2.fsSelection |= (1 << 5)   # BOLD
        os2.fsSelection &= ~(1 << 6)
    else:
        os2.fsSelection &= ~(1 << 5)
        if not is_italic and weight_class == 400:
            os2.fsSelection |= (1 << 6)  # REGULAR


def subset_font(font, keep_unicodes):
    """Reduziert die Schrift auf die benötigten Zeichen + OpenType-Kerning/Mark-Tabellen."""
    options = subset.Options()
    options.layout_features = ["kern", "liga", "ccmp", "locl", "mark", "mkmk"]
    options.drop_tables += ["Silf", "Glat", "Gloc", "Feat", "Sill", "DSIG"]
    options.name_IDs = ["*"]
    options.name_languages = ["*"]
    options.glyph_names = False
    options.hinting = True
    options.desubroutinize = False

    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=keep_unicodes)
    subsetter.subset(font)


def add_tabular_numerals_feature(font, is_italic):
    """Ergänzt ein GPOS-tnum-Feature für echte Tabellenziffern bei `font-variant-numeric: tabular-nums`.

    Andika 7.000 lässt die alternativen Ziffern cv01/cv04/cv06/cv09 (1, 4, 6, 9) in Medium/SemiBold/Bold
    bei 1200 statt 1213/1227/1240 UPEM, und die aufrechte „1“ sitzt stark links im Kasten (z. B. Bold
    lsb=177 vs. rsb=413). Über GPOS-tnum bleiben Fließtext und normale Umbrüche unverändert, während
    Tabellen-, Prozent- und Metronom-Ziffern exakt gleich breit und optisch ausbalanciert stehen.
    """
    if is_italic or "GPOS" not in font:
        return
    cmap = font.getBestCmap()
    hmtx = font["hmtx"]
    glyf = font["glyf"]
    digit_glyphs = [cmap[ord(c)] for c in "0123456789" if ord(c) in cmap]
    if len(digit_glyphs) < 10:
        return

    target_aw = max(hmtx[gn][0] for gn in digit_glyphs)
    adjustments = {}
    for ch in "0123456789":
        gn = cmap[ord(ch)]
        aw, lsb = hmtx[gn]
        daw = target_aw - aw
        if ch == "1":
            g = glyf[gn]
            ink_w = g.xMax - g.xMin
            dx = round((target_aw - ink_w) / 2) - lsb
        elif daw != 0:
            dx = round(daw / 2)
        else:
            dx = 0
        if dx != 0 or daw != 0:
            adjustments[gn] = (dx, daw)

    if not adjustments:
        return

    ordered_glyphs = sorted(adjustments.keys(), key=font.getGlyphID)
    cov = otTables.Coverage()
    cov.glyphs = ordered_glyphs

    st = otTables.SinglePos()
    st.Format = 2
    st.Coverage = cov
    st.ValueFormat = 0x0001 | 0x0004  # XPlacement | XAdvance
    st.Value = []
    for gn in ordered_glyphs:
        dx, daw = adjustments[gn]
        vr = otTables.ValueRecord()
        vr.XPlacement = dx
        vr.XAdvance = daw
        st.Value.append(vr)
    st.ValueCount = len(st.Value)

    lk = otTables.Lookup()
    lk.LookupType = 1  # SinglePos
    lk.LookupFlag = 0
    lk.SubTable = [st]
    lk.SubTableCount = 1

    gpos = font["GPOS"].table
    lookup_idx = len(gpos.LookupList.Lookup)
    gpos.LookupList.Lookup.append(lk)
    gpos.LookupList.LookupCount = len(gpos.LookupList.Lookup)

    feat = otTables.Feature()
    feat.FeatureParams = None
    feat.LookupListIndex = [lookup_idx]
    feat.LookupCount = 1

    frec = otTables.FeatureRecord()
    frec.FeatureTag = "tnum"
    frec.Feature = feat

    flist = gpos.FeatureList.FeatureRecord
    insert_idx = 0
    while insert_idx < len(flist) and flist[insert_idx].FeatureTag < "tnum":
        insert_idx += 1
    flist.insert(insert_idx, frec)
    gpos.FeatureList.FeatureCount = len(flist)

    def patch_langsys(ls):
        if ls is None:
            return
        ls.FeatureIndex = [i + 1 if i >= insert_idx else i for i in ls.FeatureIndex]
        ls.FeatureIndex.append(insert_idx)
        ls.FeatureIndex.sort()
        ls.FeatureCount = len(ls.FeatureIndex)

    for sr in gpos.ScriptList.ScriptRecord:
        patch_langsys(sr.Script.DefaultLangSys)
        for lr in sr.Script.LangSysRecord:
            patch_langsys(lr.LangSys)


def write_ofl_license(src_dir, out_dir):
    src_ofl = os.path.join(src_dir, "OFL.txt")
    dst_ofl = os.path.join(out_dir, "OFL.txt")
    with open(src_ofl, "r", encoding="utf-8") as f:
        orig_ofl = f.read()

    header = (
        "Lauscher Sans — Customized derivative for Lauscher (2026)\n"
        "Based on Andika 7.000 by SIL International (https://software.sil.org/andika/),\n"
        "licensed under the SIL Open Font License, Version 1.1.\n"
        "Reserved Font Names of the original typeface are not used in this modified version.\n"
        "\n"
        "Original copyright notice & full license text:\n"
        "-----------------------------------------------------------\n"
    )
    with open(dst_ofl, "w", encoding="utf-8") as f:
        f.write(header + orig_ofl)


LATIN_CORE_RANGES = [
    (0x0020, 0x007E),
    (0x00A0, 0x00FF),
    (0x010C, 0x010C), (0x0119, 0x0119), (0x011B, 0x011B), (0x0142, 0x0142),
    (0x0152, 0x0153), (0x0161, 0x0161), (0x0178, 0x0178), (0x017C, 0x017C), (0x0192, 0x0192),
    (0x0394, 0x0394),
    (0x2000, 0x206F), (0x20AC, 0x20AC), (0x2190, 0x2194), (0x2212, 0x2212),
    (0x25B6, 0x25B6), (0x25CF, 0x25CF), (0x266D, 0x266F), (0x2713, 0x2715),
]
CYRILLIC_RANGE = range(0x0400, 0x0500)
CYR_PICKER_TEXT = "МоваУкраїнськаПрислухайся трохи уважніше."


def latin_core_unicodes():
    cps = set()
    for lo, hi in LATIN_CORE_RANGES:
        cps.update(range(lo, hi + 1))
    return cps


def write_woff2_subset(src_path, dst_path, unicodes):
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    opts.recalc_timestamp = False
    f = TTFont(src_path)
    sub = subset.Subsetter(options=opts)
    sub.populate(unicodes=sorted(unicodes))
    sub.subset(f)
    f.save(dst_path)


def split_woff2_subsets(src_woff2, out_dir, ps_name):
    """Teilt eine fertige LauscherSans-WOFF2 in Latin-Core (Standardname), -ext und -cyrillic."""
    core = latin_core_unicodes()
    cyr = set(CYRILLIC_RANGE)
    cmap = set(TTFont(src_woff2).getBestCmap().keys())
    ext = cmap - core - cyr
    write_woff2_subset(src_woff2, os.path.join(out_dir, f"{ps_name}.woff2"), core)
    write_woff2_subset(src_woff2, os.path.join(out_dir, f"{ps_name}-ext.woff2"), ext)
    write_woff2_subset(src_woff2, os.path.join(out_dir, f"{ps_name}-cyrillic.woff2"), cyr)
    if ps_name in ("LauscherSans-Regular", "LauscherSans-Bold"):
        style = ps_name.split("-", 1)[1]
        picker_cps = {ord(c) for c in CYR_PICKER_TEXT if 0x0400 <= ord(c) <= 0x04FF}
        write_woff2_subset(src_woff2, os.path.join(out_dir, f"LauscherSans-CyrName-{style}.woff2"), picker_cps)


def main():
    parser = argparse.ArgumentParser(description="Build Lauscher Sans WOFF2 font family from Andika 7.000")
    parser.add_argument("--src", default="docs/font-lab/andika7", help="Verzeichnis mit Andika-7.000-TTFs")
    parser.add_argument("--out", default="css/fonts/LauscherSans", help="Zielverzeichnis für Lauscher Sans WOFF2")
    parser.add_argument("--ttf-out", default="", help="Optionales Verzeichnis für zusätzliche TTF-Vorschaudateien")
    args = parser.parse_args()

    repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    src_dir = os.path.join(repo_root, args.src) if not os.path.isabs(args.src) else args.src
    out_dir = os.path.join(repo_root, args.out) if not os.path.isabs(args.out) else args.out
    os.makedirs(out_dir, exist_ok=True)
    if args.ttf_out:
        ttf_out = os.path.join(repo_root, args.ttf_out) if not os.path.isabs(args.ttf_out) else args.ttf_out
        os.makedirs(ttf_out, exist_ok=True)
    else:
        ttf_out = ""

    keep_unicodes = build_keep_unicodes(repo_root)
    print(f"Ziel-Zeichenvorrat: {len(keep_unicodes)} Codepoints")

    total_bytes = 0
    for src_name, ps_name, sub_name, weight_class, is_italic in STYLES:
        src_path = os.path.join(src_dir, src_name)
        if not os.path.isfile(src_path):
            print(f"FEHLER: Quelldatei fehlt: {src_path}", file=sys.stderr)
            sys.exit(1)

        font = TTFont(src_path)
        remapped = apply_baked_features(font, BAKED_FEATURES)
        add_natural_sign(font)
        subset_font(font, keep_unicodes)
        add_tabular_numerals_feature(font, is_italic)
        fix_vertical_metrics(font)
        rename_font_ofl(font, ps_name, sub_name, weight_class, is_italic)

        if ttf_out:
            font.flavor = None
            font.save(os.path.join(ttf_out, f"{ps_name}.ttf"))

        font.flavor = "woff2"
        full_tmp = os.path.join(out_dir, f".{ps_name}-full.woff2")
        font.save(full_tmp)
        try:
            split_woff2_subsets(full_tmp, out_dir, ps_name)
        finally:
            if os.path.exists(full_tmp):
                os.remove(full_tmp)
        out_path = os.path.join(out_dir, f"{ps_name}.woff2")
        size = os.path.getsize(out_path)
        total_bytes += size
        print(
            f"  {ps_name:30s} -> {size/1024:6.1f} KB "
            f"(glyphen={len(font.getGlyphOrder())}, remapped={remapped}, "
            f"ascent={font['hhea'].ascent}, descent={font['hhea'].descent})"
        )

    write_ofl_license(src_dir, out_dir)
    print(f"Fertig! Gesamtgröße: {total_bytes/1024:.1f} KB (8 WOFF2-Schnitte) in {out_dir}")


if __name__ == "__main__":
    main()
