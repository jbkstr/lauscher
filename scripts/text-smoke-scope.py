#!/usr/bin/env python3
"""Ermittelt aus den Änderungen seit main (inkl. nicht committeter Dateien), welche Sprachen und
Ansichts-Gruppen der Text-Layout-Smoke-Test (scripts/text-layout-smoke.js) prüfen sollte, und gibt den
passenden Aufruf für die Browser-Konsole aus.

  python3 scripts/text-smoke-scope.py               # gegen main
  python3 scripts/text-smoke-scope.py --base v0.12.0-beta
  python3 scripts/text-smoke-scope.py --all-langs   # bei Layout-Änderungen alle 12 statt der Stress-Auswahl

Regeln:
  - Übersetzungsdateien (i18n/*.js): genau die Sprachen der geänderten Zeilen
    (geänderte deutsche Schlüssel zählen als "de").
  - Layout & Code (css/*.css, index.html, js/*.js …): Stress-Auswahl de, fr, pl, uk, ar, ur
    (Quelle, lange Wörter, kyrillisch, beide RTL-Schriften) – mit --all-langs alle 12.
  - Gruppen nach Datei; unbekannte Dateien oder globale Dateien → alle Gruppen.
"""
import argparse
from importlib import import_module
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ALL_LANGS = ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"]
STRESS_LANGS = ["de", "fr", "pl", "uk", "ar", "ur"]
ALL_GROUPS = ["main", "welcome", "tools", "knowledge", "knowledge-detail", "legal", "categories", "exams",
              "paths", "account", "settings", "modals", "exercise"]
# Grobe Laufzeit je Sprache bei 360×640 in Sekunden (gemessen Dez. 2026)
GROUP_SECONDS = {"main": 3, "welcome": 10, "tools": 8, "knowledge": 3, "knowledge-detail": 60, "legal": 6,
                 "categories": 12, "exams": 5, "paths": 4, "account": 5, "settings": 5, "modals": 2, "exercise": 60}

TOOLS = {"metronome", "tuner", "tuner-dsp", "freeplay", "fretboard", "nashville", "capo", "drone",
         "transpose", "piano-guide", "warmup"}
EXERCISE = {"exercises", "melody-staff", "sing-along", "exercise-stage", "exercise-notation", "playback", "rhythm-tap", "listen-only", "generators", "notation-generators", "root-choice", "sing-match", "sing-melody", "sing-sight",
            "voice-dictation", "voice-listening", "tab-read", "tab-ear", "tab-phrases", "tab-symbols", "tab-chords", "tab-input", "tab-place", "tab-dictation", "notation-two-voice", "cadence-dictation", "soundstage", "intonation", "midi-play", "tutorial", "notation", "pitch-capture"}
JS_GROUPS = {
    "categories": ["categories"],
    "exam": ["exams"],
    "profile": ["account", "main"],
    "practice-insights": ["account", "main"],
    "achievements": ["account"],
    "navigation": ["settings", "modals", "main"],
    "about-window": ["modals"],
    "onboarding": ["welcome", "main"],
    "daily-round": ["modals", "main"],
    **dict.fromkeys(["closing-music", "closing-music-score", "closing-music-performance",
                     "listening-pause", "listening-pause-score", "listening-pause-performance"], ["modals"]),
    "hearing-comparison": ["modals", "paths", "account"],
    **dict.fromkeys(["listening-aid", "major-minor-break", "interval-lesson", "inner-hearing"], ["modals"]),
    "answer-selection": ["modals", "exercise"],
    **dict.fromkeys(["musical-encore", "ending-quiz"], ["modals"]),
    "hearing-comparison-plan": ["modals", "paths", "account"],
    "hearing-comparison-storage": ["modals", "paths", "account"],
    "learning-paths": ["paths", "welcome", "main", "account"],
    "path-marks": ["modals", "paths"],
    "homework": ["modals"],
    "lesson-card": ["modals", "main"],
    "web-move": ["main"],
    "app-install": ["modals"],
    "settings-share": ["settings", "modals", "welcome"],
    "knowledge-demos": ["knowledge-detail", "tools"],
    **dict.fromkeys(["knowledge-figures", "knowledge-figures-chords", "knowledge-figures-scales", "knowledge-figures-cadences", "knowledge-figures-lines",
                     "knowledge-figures-keys", "knowledge-figures-rhythm", "knowledge-figures-notation", "knowledge-figures-marks", "knowledge-figures-tablature",
                     "knowledge-figures-timeline", "knowledge-figures-vocals", "knowledge-figures-sing-and-play", "knowledge-figures-arranging",
                     "knowledge-figures-sound", "knowledge-figures-physics", "knowledge-figures-intonation", "knowledge-figures-production"], ["knowledge-detail"]),
    **dict.fromkeys(["guide-figures", "guide-figures-harmony", "guide-figures-chords", "guide-figures-scales", "guide-figures-rhythm", "guide-figures-warmup", "guide-figures-tablature", "guide-figures-tab-exercises", "guide-figures-notation", "guide-figures-production"], ["categories"]),
    "knowledge-ui": ["knowledge", "knowledge-detail", "tools"],
    "knowledge-bridge": ["knowledge-detail", "exercise", "tools"],
    "why-sound": ["exercise"],
    "notation-terms": ["knowledge-detail", "exercise"],
    "midi": ["settings", "tools", "exercise"],
    "reminders": ["settings"],
}
I18N_GROUPS = {
    "quotes": ["main"],
    "phrases-exercises": ["exercise", "categories", "exams"],
    "phrases-tools": ["tools"],
    "phrases-sing": ["exercise"],
    "phrases-midi": ["settings", "tools", "exercise"],
    "achievements": ["account"],
    "notation-terms": ["knowledge-detail", "exercise"],
}
LANG_LINE_RE = re.compile(r'^[+-]\s*"?(de|en|fr|es|it|pl|tr|uk|ur|ar|nl|da|no|sv|el)"?\s*:')


def git(*args):
    return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, check=False).stdout


changed_files = import_module("test-scope").changed_files


def langs_from_diff(merge_base, path):
    langs = set()
    for line in git("diff", "-U0", merge_base, "--", path).splitlines():
        if not line or line[0] not in "+-" or line.startswith(("+++", "---")):
            continue
        if not line[1:].strip():
            continue
        m = LANG_LINE_RE.match(line)
        langs.add(m.group(1) if m else "de")
    if not langs and os.path.exists(os.path.join(ROOT, path)):
        langs.add("de")  # neue, noch nicht versionierte Datei
    return langs


def plan(base="main", all_langs=False):
    merge_base, files = changed_files(base)
    langs, groups, reasons = set(), set(), []
    layout_langs = ALL_LANGS if all_langs else STRESS_LANGS

    for f in files:
        name = os.path.basename(f)
        stem = name[:-3] if name.endswith(".js") else name
        if f.startswith(("i18n/dist/", "knowledge/dist/", "scripts/", "docs/", "design/", ".github/")) or f.endswith(".md") or f == "sw.js":
            continue
        if f.startswith("i18n/") and f.endswith(".js"):
            found = langs_from_diff(merge_base, f)
            langs |= found
            groups |= set(I18N_GROUPS.get(stem, ALL_GROUPS))
            reasons.append(f"{f}: Sprachen {', '.join(sorted(found))}")
        elif f == "knowledge.js" or f.startswith("knowledge/"):
            # Mehrzeilige HTML-Vorlagen können jede Sprache betreffen.
            langs |= set(layout_langs) | langs_from_diff(merge_base, f)
            groups |= {"knowledge", "knowledge-detail", "categories"}
            reasons.append(f"{f}: Wissen")
        elif name == "legal.js":
            langs |= {"de", "en"}
            groups |= {"legal", "modals"}
            reasons.append(f"{f}: Rechtstexte (de, en)")
        elif name == "whats-new.js":
            langs |= {"de", "en"}
            groups |= {"modals"}
            reasons.append(f"{f}: Was ist neu (de, en)")
        elif f.startswith("js/") and stem in TOOLS:
            langs |= set(layout_langs)
            groups.add("tools")
            reasons.append(f"{f}: Werkzeug")
        elif f.startswith("js/") and stem in EXERCISE:
            langs |= set(layout_langs)
            groups.add("exercise")
            if stem in ("notation", "tutorial"):
                groups.add("knowledge-detail")
            reasons.append(f"{f}: Übungen")
        elif f.startswith("js/") and stem in JS_GROUPS:
            langs |= set(layout_langs)
            groups |= set(JS_GROUPS[stem])
            reasons.append(f"{f}: {', '.join(JS_GROUPS[stem])}")
        elif f.endswith((".js", ".css", ".html")) and not f.startswith("samples/"):
            langs |= set(layout_langs)
            groups |= set(ALL_GROUPS)
            reasons.append(f"{f}: global (alle Gruppen)")

    lang_list = [l for l in ALL_LANGS if l in langs]
    group_list = [g for g in ALL_GROUPS if g in groups]
    return merge_base, lang_list, group_list, reasons


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--base", default="main")
    ap.add_argument("--all-langs", action="store_true")
    args = ap.parse_args()

    merge_base, lang_list, group_list, reasons = plan(args.base, args.all_langs)
    if not lang_list:
        print("Keine text- oder layoutrelevanten Änderungen gegenüber", args.base)
        return 0

    seconds = len(lang_list) * sum(GROUP_SECONDS[g] for g in group_list)
    print("Änderungen seit", args.base, f"({merge_base[:7]}):")
    for r in reasons:
        print("  -", r)
    print()
    opts = [f"langs: {lang_list!r}".replace("'", '"')]
    if set(group_list) != set(ALL_GROUPS):
        opts.append(f"groups: {group_list!r}".replace("'", '"'))
    print(f"Aufruf (ca. {max(1, round(seconds / 60))} Min. bei 360×640):")
    print(f"  runLauscherTextSmoke({{ {', '.join(opts)} }});")
    return 0


if __name__ == "__main__":
    sys.exit(main())
