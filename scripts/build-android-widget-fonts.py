#!/usr/bin/env python3
"""
Lauscher • Schriften für die Android-Widgets (scripts/android/res/font/)

Android lädt keine WOFF2-Dateien. Dieses Skript wandelt die drei benötigten Schnitte von
„Lauscher Sans“ und die griechische Ergänzungsschrift (beide SIL OFL 1.1, Lizenztexte unter
css/fonts/*/OFL.txt, sie reisen mit den Web-Dateien in der App mit) unverändert in TTF um.
Nach jeder Änderung an css/fonts/ neu ausführen.

Aufruf (mit fonttools + brotli, z. B. docs/font-lab/.venv/bin/python3):
  docs/font-lab/.venv/bin/python3 scripts/build-android-widget-fonts.py
"""

from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "css" / "fonts"
OUT_DIR = ROOT / "scripts" / "android" / "res" / "font"


def save_ttf(font: TTFont, name: str) -> None:
    font.flavor = None
    # Zeitstempel der Quelle behalten, damit gleiche Eingaben gleiche Dateien ergeben
    font.recalcTimestamp = False
    out_file = OUT_DIR / f"{name}.ttf"
    font.save(out_file)
    print(f"{out_file.relative_to(ROOT)}: {out_file.stat().st_size / 1024:.0f} KB")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for style in ("Regular", "Medium", "Bold"):
        save_ttf(TTFont(FONTS / "LauscherSans" / f"LauscherSans-{style}.woff2"), f"lauscher_sans_{style.lower()}")
    for style, weight in (("regular", 400), ("bold", 700)):
        greek = TTFont(FONTS / "LauscherSansGreek" / "LauscherSansGreek.woff2")
        save_ttf(instancer.instantiateVariableFont(greek, {"wght": weight}), f"lauscher_sans_greek_{style}")


if __name__ == "__main__":
    main()
