#!/usr/bin/env python3
"""Prüft die ausgelieferten Maskottchen auf Freistellungs- und Größenfehler (Pillow, keine Originale nötig)."""
import re
import runpy
import sys
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
SAMPLES = SCRIPTS.parent / "samples"

# Deckende Details und freie Zwischenräume, Pixel im jeweiligen Bundle.
# Standard hat pro Stimmung eine zusätzliche kleine Grundpose auf Platz 1.
# Bei Neuzeichnungen die Messpunkte zusammen mit den Effekt-Ankern prüfen.
OPAQUE = {
    "standard_idle_09": [(96, 108), (92, 110)],
    "standard_awaiting_01": [(123, 44)],
    "standard_awaiting_05": [(109, 101)],
    "standard_awaiting_06": [(145, 117), (147, 131)],
    "standard_happy_03": [(64, 64)],
    "standard_question_01": [(76, 56), (103, 44)],
    "standard_question_03": [(86, 56)],
    "standard_question_04": [(73, 53)],
    "metal_happy_05": [(87, 65)],
    "metal_idle_09": [(31, 45), (32, 44)],
    "metal_listening_01": [(37, 126)],  # sichtbarer Schwanz wie in HD
    "metal_awaiting_01": [(104, 47)],
    "metal_awaiting_02": [(55, 54)],
    "metal_awaiting_03": [(96, 44)],
    "metal_question_01": [(73, 51)],
    "metal_question_02": [(80, 48)],
    "metal_question_03": [(66, 58), (90, 52)],
    "metal_question_04": [(63, 43), (87, 50)],
    "metal_thinking_02": [(71, 52)],
    "metal_thinking_03": [(52, 51), (76, 47)],
    "metal_thinking_04": [(107, 92), (111, 93), (113, 94)],
    "metal_thinking_05": [(61, 53), (89, 52)],
    "hd_standard_happy_02": [(155, 150)],
    "hd_standard_idle_08": [(218, 244), (211, 251)],
    "hd_standard_awaiting_04": [(250, 231)],
    "hd_standard_awaiting_05": [(331, 268), (336, 300)],
    "hd_metal_idle_06": [(181, 246)],
    "hd_standard_question_02": [(202, 131)],
    "hd_standard_question_03": [(177, 120)],
    "hd_metal_question_04": [(202, 116)],
}

CLEAR = {
    "metal_break_02": [(129, 66), (138, 57)],  # kein abgelöster Dampf neben der Tasse
    "hd_metal_break_02": [(299, 154), (296, 157)],
    "metal_listening_01": [(123, 68)],  # zwischen erhobener Pfote und Wange
    "standard_awaiting_06": [(145, 125), (155, 125)],
    "hd_standard_awaiting_05": [(330, 284), (358, 284)],
    "metal_idle_06": [(77, 99), (78, 100)],
    "hd_metal_idle_06": [(177, 229), (180, 231)],
}


def poses():
    kit = runpy.run_path(str(SCRIPTS / "build-gemini-references.py"))
    for moods in kit["load_hd"]().values():
        for variants in moods.values():
            yield from variants
    build = runpy.run_path(str(SCRIPTS / "build-mascot-hd.py"))
    src = (SAMPLES / "mascot-start-bundle.js").read_text(encoding="utf-8")
    for mood, uri in re.findall(r'^  ([a-z]+): "(data:image/png;base64,[^"]+)"', src, re.M):
        if mood != "logo":
            yield f"standard_{mood}_01", kit["decode"](uri)
    for pool, mood, index, uri in build["load_poses"]():
        look = "standard" if pool == "std" else "metal"
        number = index + (2 if pool == "std" else 1)
        yield f"{look}_{mood}_{number:02d}", kit["decode"](uri)


def main():
    seen, errors = set(), []
    for name, image in poses():
        seen.add(name)
        alpha = image.getchannel("A")
        for xy in OPAQUE.get(name, ()):
            if alpha.getpixel(xy) < 245:
                errors.append(f"{name}: Motiv bei {xy} durchsichtig")
        for xy in CLEAR.get(name, ()):
            if alpha.getpixel(xy) > 10:
                errors.append(f"{name}: Hintergrund bei {xy} nicht frei")
        # Die längere Seite zählt, damit auch liegende Posen korrekt gemessen werden.
        box = alpha.point(lambda a: 255 if a >= 128 else 0).getbbox()
        if not box:
            errors.append(f"{name}: leer")
            continue
        x, y, right, bottom = box
        fill = max(right - x, bottom - y) / image.width
        if not 0.90 <= fill <= 0.95:
            errors.append(f"{name}: Motiv füllt {fill:.1%} statt ca. 93 %")
    checked = OPAQUE.keys() | CLEAR.keys()
    errors.extend(f"{name}: Pose fehlt" for name in sorted(checked - seen))
    if errors:
        sys.exit("\n".join(errors))
    print(f"✓ {len(seen)} Posen auf Größe und {len(checked)} auf Freistellungsdetails geprüft.")


if __name__ == "__main__":
    main()
