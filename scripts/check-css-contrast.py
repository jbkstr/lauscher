#!/usr/bin/env python3
"""
Lauscher • WCAG-2.1-AA-Kontrastprüfung über alle eingebauten Themes (nur Python-Stdlib, kein pip/npm).

Bildet die CSS-Kaskade von css/*.css für jedes Theme × Erscheinungsbild nach und prüft:

  token-core     Grundtext- & Status-Text-Tokens auf den Grundflächen (≥ 4,5:1)        → Fehler
  token-pair     Token-Paare nach Namensschema (--x-fg/-ink/-text ↔ --x-bg) und
                 kuratierte Paare (Primärknopf, Akzent-Schrift, Klaviatur, Griffbrett) → Fehler
  token-ui       Nicht-Text-Kontrast (≥ 3:1): Status-Flächen, Icon-Tinte auf Pastell   → Fehler
  token-ext      Erweiterte Token-Matrix (theoretische Kombinationen)                  → Hinweis
  rule           Regeln (gleicher Selektor, inkl. Theme-Overrides), die Schrift- UND
                 Hintergrundfarbe festlegen (samt Glanzverlauf als background-image);
                 Zustände (:hover, .active …) erben fehlende Werte in Kaskadenfolge
                 von ihren Teilzuständen                                               → Fehler
  rule-inherit   Komponenten mit eigener Fläche ohne eigene Schriftfarbe: geerbter
                 Grundtext (--raccoon-dark) bzw. Deckkraft < 1 (Heuristik)             → Hinweis
  status-misuse  `color: var(--status-ok|warn|err)` statt `--status-*-text`            → Fehler
                 (css/*.css, index.html, app.js, js/*.js)
  focus          :focus-visible-Ringe (outline/box-shadow) gegen die Grundflächen (≥ 3:1) → Fehler
  opacity        Schrift unter Deckkraft < 1 (auch geerbt); jede solche Regel muss eingeordnet
                 sein (OPACITY_TEXT_CASES / OPACITY_EXEMPT), dazu <text opacity> in JS-SVG  → Fehler
  placeholder    Platzhalter aller Eingabefelder, Chrome/Safari und Firefox            → Fehler
  composite      Schrift aus einer Klasse, Fläche aus einer anderen am selben Element  → Fehler
  focus-lost     outline: none, dessen Ersatz eine andere Regel überschreibt           → Fehler
  ui-state       Aktiv-/Auswahl-Rahmen gegen Grundflächen (≥ 3:1, Heuristik)           → Hinweis

Farben: #rgb/#rgba/#rrggbb/#rrggbbaa, rgb()/rgba() (Komma- & Leerzeichen-Syntax, %), hsl()/hsla(),
Farbnamen, transparent, currentColor, verschachtelte var(--x, fallback) und color-mix(in srgb, …)
(mit Vormultiplikation des Alphas wie in CSS Color 5). Halbtransparente Schrift wird über die Fläche,
halbtransparente Flächen werden über Seitengrund UND Karte gelegt – gewertet wird der schlechtere Fall.
Was sich nicht auflösen lässt, steht ausdrücklich unter „nicht auflösbar“.

Die letzten vier Kategorien bilden das Element nach: DOM-Pfade bzw. Klassenkombinationen aus index.html und den
Skripten, Selektoren mit :not()/:is(), Vererbung von außen nach innen, Gruppen-Deckkraft und Glanzverläufe.
--css DATEI prüft ohne Markup.

Grenzen (bewusst): rule/focus rechnen je Selektor-Text (ein Selektor + seine Theme-Varianten), nicht je DOM-Element;
geerbte Farben aus Elternelementen dort nur heuristisch; Regeln in @media/@container gelten als eigener Kontext.
Deaktiviert (ausgenommen) sind nur :disabled, aria-disabled="true", .is-disabled, .disabled und :read-only.

Aufruf:
  python3 scripts/check-css-contrast.py                   # Übersicht + Fehler nach Theme, Exit 1 bei Fehlern
  python3 scripts/check-css-contrast.py --by rule         # Fehler nach Regel gruppiert (alle Themes je Zeile)
  python3 scripts/check-css-contrast.py --theme konzertsaal --appearance dark
  python3 scripts/check-css-contrast.py --category rule,focus --hints   # Hinweise mit ausgeben
  python3 scripts/check-css-contrast.py --json > contrast.json
  python3 scripts/check-css-contrast.py --report          # immer Exit 0 (nur berichten)
  python3 scripts/check-css-contrast.py --strict          # Hinweise zählen auch als Fehler
  python3 scripts/check-css-contrast.py --tokens          # aufgelöste Kern-Tokens je Theme ausgeben
  python3 scripts/check-css-contrast.py --write-baseline b.json / --baseline b.json   # nur Neues melden

Baseline: scripts/css-contrast-baseline.json hält die bekannten Pflicht-Verstöße fest; check-project.py meldet nur
neue. Nach Kontrast-Korrekturen neu schreiben:
  python3 scripts/check-css-contrast.py --report --write-baseline scripts/css-contrast-baseline.json
"""
import argparse
import colorsys
import functools
import itertools
import json
import math
import os
import re
import sys
from collections import OrderedDict, defaultdict
from html.parser import HTMLParser
from pathlib import Path
from typing import NamedTuple

from stylesheets import stylesheet_paths

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DEFAULT_THEMES = ["waldlichtung", "morgentau", "abenddaemmerung", "ambient", "metal", "tuttifrutti",
                  "konzertsaal", "mitternacht", "analogstudio", "klangkosmos",
                  "cvd-protan", "cvd-deutan", "cvd-tritan", "cvd-achromat"]
DEFAULT_DARK_ONLY = ["metal", "mitternacht", "klangkosmos"]

AA_NORMAL = 4.5
AA_LARGE = 3.0
AA_UI = 3.0

HARD_CATEGORIES = ["token-core", "token-pair", "token-ui", "rule", "status-misuse", "focus", "opacity",
                   "placeholder", "composite", "focus-lost"]
SOFT_CATEGORIES = ["token-ext", "rule-inherit", "ui-state"]
ALL_CATEGORIES = HARD_CATEGORIES + SOFT_CATEGORIES

CATEGORY_LABELS = {
    "token-core": "Grundtext & Status-Text auf Grundflächen",
    "token-pair": "Token-Paare (Vorder-/Hintergrund)",
    "token-ui": "Nicht-Text-Tokens (Icons, Status-Flächen)",
    "token-ext": "Erweiterte Token-Matrix (theoretisch)",
    "rule": "Regeln mit Schrift- & Hintergrundfarbe",
    "rule-inherit": "Geerbte Schrift / Deckkraft (Heuristik)",
    "status-misuse": "Status-Flächenfarbe als Schriftfarbe",
    "focus": "Fokusringe (:focus-visible)",
    "ui-state": "Aktiv-/Auswahl-Rahmen (Heuristik)",
    "opacity": "Text unter Deckkraft < 1",
    "placeholder": "Platzhalter in Eingabefeldern",
    "composite": "Schrift und Fläche aus verschiedenen Klassen",
    "focus-lost": "Fokus durch eine andere Regel unsichtbar",
}

# ── Kern-Token-Sätze ────────────────────────────────────────────────────────────────────────────────────────────
CORE_TEXT = ["--raccoon-dark", "--raccoon-muted", "--text-muted",
             "--status-ok-text", "--status-warn-text", "--status-err-text"]
CORE_SURFACES = ["--bg-base", "--surface-white", "--surface-card", "--surface-warm"]
EXT_TEXT = CORE_TEXT + ["--raccoon-mid", "--icon-ink", "--sage-strong", "--peach-strong", "--lilac-strong"]
EXT_SURFACES = CORE_SURFACES + ["--surface-soft", "--surface-hover", "--sage-soft", "--peach-soft", "--lilac-soft"]
# Kuratierte Text-Paare (fg, bg, Ziel, Begründung)
CURATED_TEXT_PAIRS = [
    ("--btn-primary-fg", "--btn-primary-bg", AA_NORMAL, "Primärknopf"),
    ("--on-strong-accent", "--sage-strong", AA_NORMAL, "Schrift auf kräftigem Salbei"),
    ("--on-strong-accent", "--peach-strong", AA_NORMAL, "Schrift auf kräftigem Pfirsich"),
    ("--on-strong-accent", "--lilac-strong", AA_NORMAL, "Schrift auf kräftigem Flieder"),
    ("--sage-strong", "--sage-soft", AA_NORMAL, "Akzent-Schrift auf zarter Salbei-Fläche"),
    ("--peach-strong", "--peach-soft", AA_NORMAL, "Akzent-Schrift auf zarter Pfirsich-Fläche"),
    ("--lilac-strong", "--lilac-soft", AA_NORMAL, "Akzent-Schrift auf zarter Flieder-Fläche"),
    ("--sage-strong", "--sage", AA_NORMAL, "Akzent-Schrift auf voller Salbei-Fläche"),
    ("--peach-strong", "--peach", AA_NORMAL, "Akzent-Schrift auf voller Pfirsich-Fläche"),
    ("--lilac-strong", "--lilac", AA_NORMAL, "Akzent-Schrift auf voller Flieder-Fläche"),
    ("--raccoon-dark", "--sage", AA_NORMAL, "Grundtext auf Salbei-Kachel"),
    ("--raccoon-dark", "--peach", AA_NORMAL, "Grundtext auf Pfirsich-Kachel"),
    ("--raccoon-dark", "--lilac", AA_NORMAL, "Grundtext auf Flieder-Kachel"),
    ("--raccoon-dark", "--mute-bg", AA_NORMAL, "Grundtext auf Stumm-Fläche"),
    ("--piano-white-active-ink", "--piano-white-active-bg", AA_NORMAL, "Klaviatur: aktive weiße Taste"),
    ("--piano-black-solfege-ink", "--piano-black-solfege-bg", AA_NORMAL, "Klaviatur: Solfège auf schwarzer Taste"),
    ("--key-wrong-ink", "--key-wrong-bg", AA_NORMAL, "Klaviatur: falsche Taste"),
    ("--status-ok-text", "--sage-soft", AA_NORMAL, "Status-OK auf Salbei-Tönung"),
    ("--text-muted", "--sage-soft", AA_NORMAL, "Nebentext auf Salbei-Tönung (Taktnummern, Atemlegende)"),
    ("--status-err-text", "--mute-bg", AA_NORMAL, "Status-Fehler auf Rot-Tönung"),
]
# Nicht-Text (≥ 3:1)
CURATED_UI_PAIRS = [
    ("--icon-ink", "--sage", "Icon-Tinte auf Salbei-Kachel"),
    ("--icon-ink", "--peach", "Icon-Tinte auf Pfirsich-Kachel"),
    ("--icon-ink", "--lilac", "Icon-Tinte auf Flieder-Kachel"),
    ("--icon-ink", "--surface-card", "Icon-Tinte auf Karte"),
    ("--status-ok", "--surface-card", "Status-OK-Fläche/Icon auf Karte"),
    ("--status-warn", "--surface-card", "Status-Warn-Fläche/Icon auf Karte"),
    ("--status-err", "--surface-card", "Status-Fehler-Fläche/Icon auf Karte"),
    ("--status-ok", "--bg-base", "Status-OK-Fläche/Icon auf Seitengrund"),
    ("--status-warn", "--bg-base", "Status-Warn-Fläche/Icon auf Seitengrund"),
    ("--status-err", "--bg-base", "Status-Fehler-Fläche/Icon auf Seitengrund"),
    ("--btn-primary-bg", "--surface-card", "Primärknopf-Fläche auf Karte"),
    ("--btn-primary-bg", "--bg-base", "Primärknopf-Fläche auf Seitengrund"),
    ("--fb-root-bg", "--fb-board-bg", "Griffbrett: Grundton-Punkt auf Brett"),
    ("--fb-tone-bg", "--fb-board-bg", "Griffbrett: Ton-Punkt auf Brett"),
    ("--fb-char-bg", "--fb-board-bg", "Griffbrett: Charakterton-Punkt auf Brett"),
]

# Komponenten-Schlüsselwörter für die Heuristik „geerbte Schrift“
COMPONENT_WORDS = re.compile(r"(card|modal|dialog|sheet|popover|panel|pill|chip|btn|button|tile|stage|dock|input|"
                             r"toast|menu|dropdown|tooltip|bubble|banner|row|tab|seg|badge|tag|hint|note|callout|box|"
                             r"trigger|option|item|link|label|title|text|head|eyebrow)", re.I)
NON_TEXT_WORDS = re.compile(r"(fill|track|dot|line|ring|progress|indicator|thumb|glow|shadow|overlay|backdrop|scrim|"
                            r"layer|mask|bar\b|-bar|divider|rule|edge|stripe|wedge|halo|spark|burst|svg|path|circle|"
                            r"knob|handle|slider|meter|wave|grid-line|-bg\b|swatch|preview-dot|noise|texture)", re.I)

STATE_PSEUDO = re.compile(r":(hover|focus-visible|focus-within|focus|active|checked|visited)\b")
STATE_ATTR = re.compile(r"\[(aria-(?:pressed|checked|selected|expanded|current)(?:=\"[^\"]*\")?|open)\]")
STATE_CLASSES = ["active", "is-active", "selected", "is-selected", "is-open", "open", "is-on", "is-current",
                 "current", "is-playing", "playing", "is-correct", "is-wrong", "btn-correct", "btn-wrong",
                 "correct", "wrong", "is-done", "done", "is-checked", "is-recording", "recording", "is-running",
                 "running", "is-target", "is-focus-match", "is-picked", "picked", "is-chosen"]
STATE_CLASS_RE = re.compile(r"\.(" + "|".join(re.escape(c) for c in STATE_CLASSES) + r")(?![\w-])")
# Nur echte Sperren befreien von der Kontrastpflicht. .is-locked (gesperrte Meilensteine) und .is-muted (stumm) sind
# lesbare Zustände; :not(:disabled) heißt „bedienbar“ und zählt deshalb nicht (is_disabled).
DISABLED_RE = re.compile(r":disabled\b|\[disabled\]|\[aria-disabled=\"true\"\]|\.is-disabled(?![\w-])|"
                         r"\.disabled(?![\w-])|:read-only\b")
NEGATION_RE = re.compile(r":not\((?:[^()]|\([^()]*\))*\)")
SKIP_SELECTOR_RE = re.compile(r"::-webkit-scrollbar|::-moz-selection|\.visually-hidden|\.sr-only|::marker|"
                              r"::-webkit-(?:inner|outer)-spin-button|::-webkit-search")
# Elemente, die nur ein Icon zeigen: Für Grafiken reichen 3:1 (WCAG 1.4.11)
ICON_ONLY_SELECTORS = {
    ".ach-icon-wrap": "Meilenstein-Symbol (SVG, aria-hidden, js/achievements.js)",
    ".node-progress-mark": "Haken am Lernpfad-Knoten (SVG, aria-hidden, js/categories.js, js/learning-paths.js)",
    ".mix-step-icon-btn": "Pfeile und × im Übe-Mix (SVG mit aria-label, js/practice-mix.js)",
}
# Regeln, deren Element gar keine Schrift trägt
NO_TEXT_SELECTORS = {
    ".warmup-kb-black.is-active": "schwarze Taste der Einsing-Klaviatur ohne Beschriftung (js/warmup.js)",
}
ACTIVE_RE = re.compile(r":active\b")
INTERACTION_RE = re.compile(r":(?:hover|active|focus|focus-visible|focus-within)\b")
# Daran ist ein Fokus zu erkennen (neben einer outline)
FOCUS_CUES = ("shadow", "border", "bg", "color", "svgfill", "stroke", "decoration", "transform")
# Deckkraft < 1 ohne Schrift oder auf wirklich Inaktivem. Einträge mit Leerzeichen gelten für genau diesen Selektor,
# sonst für jedes Element mit allen genannten Klassen bzw. IDs.
OPACITY_EXEMPT = {
    # Inaktive Bedienelemente (dafür gilt WCAG 1.4.3 nicht)
    ".practice-cal-day.is-future": "inaktiv: künftiger Tag ist ein disabled-Knopf",
    ".k-filter-pill.is-capped": "inaktiv: aria-disabled, Auswahl-Obergrenze erreicht",
    ".is-combo-blocked": "inaktiv: aria-disabled (Akkord-Kombination)",
    ".piano-key-inactive": "inaktiv: Taste außerhalb der Tonleiter, aria-disabled",
    ".module-chip-btn.exam-locked": "inaktiv: in Prüfungen disabled",
    "#degreeButtonsGrid": "inaktiv beim Mitsummen (pointer-events: none)",
    "#solfegeKeyboardWrap": "inaktiv beim Mitsummen (pointer-events: none)",
    ".tutorial-choice-dimmed": "inaktiv: das Tutorial lässt nur die Zielantwort zu",
    ".tv-voice-btn.is-locked": "inaktiv: Vorgabe-Stimme, disabled",
    # Kurzer Zustand
    ".metro-tap-circle.is-beat-muted": "Aufblitzen unter 0,3 s je Schlag",
    # Grafik und Zierde ohne Schrift
    "#heroStaffReflection": "Nur der dekorative Lichtreflex über den Notenlinien (SVG, aria-hidden)",
    ".freq-spec-fill": "Balken im Frequenzspektrum",
    ".inst-range-mid-tick": "Teilstrich",
    ".cat-chevron": "Zierpfeil ›",
    ".notation-staff-line": "Notenlinie",
    ".notation-ledger-line": "Hilfslinie",
    ".metro-pendulum-orb": "Pendelkugel",
    ".melody-staff-note": "wartender Notenkopf (SVG)",
    ".tuner-tick": "Skalenstrich",
    ".tuner-gauge-zone": "Skalenfeld",
    ".sing-pad-level": "Pegel",
    ".daily-round-week-dot": "Wochenpunkt",
    ".meter-dot": "Schlagpunkt",
    ".degree-distance-fill": "Abstandsbalken",
    ".ivis-stem": "Abstandsgrafik (SVG)",
    ".ivis-arc": "Abstandsgrafik (SVG)",
    ".ivis-arrow": "Abstandsgrafik (SVG)",
    ".ifb-inlay": "Griffbrett-Einlage (SVG)",
    ".ifb-span": "Griffbrett-Markierung (SVG)",
    ".ss-target-ray": "Strahl im Stereobild",
    ".ss-live-ray": "Strahl im Stereobild",
    ".drone-ring": "Zierring",
    ".drone-ring-2": "Zierring",
    ".drone-ring-3": "Zierring",
    ".drone-ring-core": "Zierring",
    ".sing-sight-staff .bar-active": "Taktmarkierung im Sing-Blatt",
    ".ach-bonus-dot": "Farbpunkt",
    ".theme-swatches": "Farbtupfer der Theme-Auswahl",
    ".practice-cal-exam-dot": "Prüfungspunkt",
    ".rw-note-ring": "Ring im Ton-Rad (SVG)",
    ".rhythm-entry-fill-track": "Füllstandsbalken",
    ".rhythm-entry-bar-bg": "Taktfläche (SVG-Rechteck)",
    ".melody-dict-bar-bg": "Taktfläche (SVG-Rechteck)",
    ".tv-system-brace": "Akkoladenstrich",
    ".cd-col-highlight": "Spaltenmarkierung (SVG)",
    ".nts-tempo-play": "▶ als Icon",
    ".fb-string-wire": "Saite (Linie)",
    ".piano-key-inactive .piano-note-hint": "inaktiv: Tonname auf einer Taste außerhalb der Tonleiter",
    ".node-progress-mark": "Haken-Icon (SVG)",
}
# Text unter Deckkraft < 1: DOM-Pfade (außen → innen) mit Zuständen in {…}. Jede solche Regel muss hier oder in
# OPACITY_EXEMPT vorkommen. "@rect.x": Die Fläche kommt aus dieser SVG-Form.
OPACITY_TEXT_CASES = (
    "div.modal-dialog button.homework-save-exercise-btn:hover",
    "div.piano-keyboard button.piano-black-key.key-in-scale{,.is-root-key} > span.piano-black-label",
    "div.midi-fallback-kb button.piano-black-key.key-in-scale{,.is-root-key,.is-selected,.is-done}"
    " > span.piano-black-label",
    "main#viewFreeplay button.freeplay-kb-black{,.is-root-key,.is-char-key,.is-active,.is-pressed}"
    " > span.freeplay-kb-black-label",
)
# (Listenname, Liste, Kategorie, die sie nutzt) – ungenutzte Einträge melden, damit keine Ausnahme liegen bleibt
EXCEPTION_LISTS = (("ICON_ONLY_SELECTORS", ICON_ONLY_SELECTORS, "rule"),
                   ("NO_TEXT_SELECTORS", NO_TEXT_SELECTORS, "rule"),
                   ("OPACITY_EXEMPT", OPACITY_EXEMPT, "opacity"),
                   ("OPACITY_TEXT_CASES", OPACITY_TEXT_CASES, "opacity"))
# Klaviertasten beschriften sich unten (flex-end): Die Schrift steht auf dem untersten Verlaufsstopp
BOTTOM_LABEL_CLASSES = ("piano-black-key", "freeplay-kb-black", "warmup-kb-black", "piano-white-key",
                        "freeplay-kb-white", "warmup-kb-white")
PSEUDO_EL_RE = re.compile(r"::?(before|after)\b")
FOCUS_RE = re.compile(r":focus-visible\b|:focus\b(?!-within)")
UI_STATE_RE = re.compile(STATE_ATTR.pattern + r"|" + STATE_CLASS_RE.pattern + r"|:checked\b")

# ── CSS-Farbnamen (CSS Color 4) ─────────────────────────────────────────────────────────────────────────────────
_NAMED = (
    "aliceblue:f0f8ff antiquewhite:faebd7 aqua:00ffff aquamarine:7fffd4 azure:f0ffff beige:f5f5dc bisque:ffe4c4 "
    "black:000000 blanchedalmond:ffebcd blue:0000ff blueviolet:8a2be2 brown:a52a2a burlywood:deb887 "
    "cadetblue:5f9ea0 chartreuse:7fff00 chocolate:d2691e coral:ff7f50 cornflowerblue:6495ed cornsilk:fff8dc "
    "crimson:dc143c cyan:00ffff darkblue:00008b darkcyan:008b8b darkgoldenrod:b8860b darkgray:a9a9a9 "
    "darkgreen:006400 darkgrey:a9a9a9 darkkhaki:bdb76b darkmagenta:8b008b darkolivegreen:556b2f "
    "darkorange:ff8c00 darkorchid:9932cc darkred:8b0000 darksalmon:e9967a darkseagreen:8fbc8f "
    "darkslateblue:483d8b darkslategray:2f4f4f darkslategrey:2f4f4f darkturquoise:00ced1 darkviolet:9400d3 "
    "deeppink:ff1493 deepskyblue:00bfff dimgray:696969 dimgrey:696969 dodgerblue:1e90ff firebrick:b22222 "
    "floralwhite:fffaf0 forestgreen:228b22 fuchsia:ff00ff gainsboro:dcdcdc ghostwhite:f8f8ff gold:ffd700 "
    "goldenrod:daa520 gray:808080 green:008000 greenyellow:adff2f grey:808080 honeydew:f0fff0 hotpink:ff69b4 "
    "indianred:cd5c5c indigo:4b0082 ivory:fffff0 khaki:f0e68c lavender:e6e6fa lavenderblush:fff0f5 "
    "lawngreen:7cfc00 lemonchiffon:fffacd lightblue:add8e6 lightcoral:f08080 lightcyan:e0ffff "
    "lightgoldenrodyellow:fafad2 lightgray:d3d3d3 lightgreen:90ee90 lightgrey:d3d3d3 lightpink:ffb6c1 "
    "lightsalmon:ffa07a lightseagreen:20b2aa lightskyblue:87cefa lightslategray:778899 lightslategrey:778899 "
    "lightsteelblue:b0c4de lightyellow:ffffe0 lime:00ff00 limegreen:32cd32 linen:faf0e6 magenta:ff00ff "
    "maroon:800000 mediumaquamarine:66cdaa mediumblue:0000cd mediumorchid:ba55d3 mediumpurple:9370db "
    "mediumseagreen:3cb371 mediumslateblue:7b68ee mediumspringgreen:00fa9a mediumturquoise:48d1cc "
    "mediumvioletred:c71585 midnightblue:191970 mintcream:f5fffa mistyrose:ffe4e1 moccasin:ffe4b5 "
    "navajowhite:ffdead navy:000080 oldlace:fdf5e6 olive:808000 olivedrab:6b8e23 orange:ffa500 "
    "orangered:ff4500 orchid:da70d6 palegoldenrod:eee8aa palegreen:98fb98 paleturquoise:afeeee "
    "palevioletred:db7093 papayawhip:ffefd5 peachpuff:ffdab9 peru:cd853f pink:ffc0cb plum:dda0dd "
    "powderblue:b0e0e6 purple:800080 rebeccapurple:663399 red:ff0000 rosybrown:bc8f8f royalblue:4169e1 "
    "saddlebrown:8b4513 salmon:fa8072 sandybrown:f4a460 seagreen:2e8b57 seashell:fff5ee sienna:a0522d "
    "silver:c0c0c0 skyblue:87ceeb slateblue:6a5acd slategray:708090 slategrey:708090 snow:fffafa "
    "springgreen:00ff7f steelblue:4682b4 tan:d2b48c teal:008080 thistle:d8bfd8 tomato:ff6347 "
    "turquoise:40e0d0 violet:ee82ee wheat:f5deb3 white:ffffff whitesmoke:f5f5f5 yellow:ffff00 "
    "yellowgreen:9acd32"
)
NAMED_COLORS = {k: v for k, v in (p.split(":") for p in _NAMED.split())}


# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# CSS-Parser (Regeln, at-Regeln, Deklarationen mit Zeilennummer)
# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════

class SourceLine(NamedTuple):
    path: str
    number: int

    def __str__(self):
        return f"{self.path}:{self.number}"


class Node:
    __slots__ = ("type", "name", "prelude", "selector", "selectors", "decls", "children", "line", "parent")

    def __init__(self, type_, line=0, parent=None):
        self.type = type_
        self.name = ""
        self.prelude = ""
        self.selector = ""
        self.selectors = []
        self.decls = []
        self.children = []
        self.line = line
        self.parent = parent


def split_top_level(text, sep=","):
    if "(" not in text and "[" not in text and '"' not in text and "'" not in text:
        if sep == " ":
            return text.split()
        if sep not in text:
            s = text.strip()
            return [s] if s else []
        return [p.strip() for p in text.split(sep) if p.strip()]
    out, buf, depth, quote = [], [], 0, None
    i = 0
    while i < len(text):
        ch = text[i]
        if quote:
            buf.append(ch)
            if ch == "\\" and i + 1 < len(text):
                buf.append(text[i + 1])
                i += 2
                continue
            if ch == quote:
                quote = None
            i += 1
            continue
        if ch in "\"'":
            quote = ch
        elif ch in "([":
            depth += 1
        elif ch in ")]":
            depth -= 1
        if depth == 0 and ((sep == " " and ch.isspace()) or ch == sep):
            if "".join(buf).strip():
                out.append("".join(buf).strip())
            buf = []
            i += 1
            continue
        buf.append(ch)
        i += 1
    if "".join(buf).strip():
        out.append("".join(buf).strip())
    return out


def parse_css(text, source, root):
    starts = [0]
    for m in re.finditer("\n", text):
        starts.append(m.end())

    def line_of(off):
        lo, hi = 0, len(starts) - 1
        while lo < hi:
            mid = (lo + hi + 1) >> 1
            if starts[mid] <= off:
                lo = mid
            else:
                hi = mid - 1
        return SourceLine(source, lo + 1)

    stack = [root]
    buf = []
    buf_start = 0
    depth = 0
    i = 0
    n = len(text)

    def flush_decl(raw, start):
        raw = raw.strip()
        if not raw:
            return
        node = stack[-1]
        if raw.startswith("@"):
            return
        idx = raw.find(":")
        if idx <= 0:
            return
        prop = raw[:idx].strip()
        value = raw[idx + 1:].strip()
        important = bool(re.search(r"!\s*important\s*$", value, re.I))
        if important:
            value = re.sub(r"\s*!\s*important\s*$", "", value, flags=re.I).strip()
        if not prop.startswith("--"):
            prop = prop.lower()
        node.decls.append((prop, value, important, line_of(start)))

    while i < n:
        ch = text[i]
        if ch == "/" and i + 1 < n and text[i + 1] == "*":
            end = text.find("*/", i + 2)
            i = n if end == -1 else end + 2
            continue
        if ch in "\"'":
            j = i + 1
            while j < n and text[j] != ch:
                if text[j] == "\\":
                    j += 1
                j += 1
            if not "".join(buf).strip():
                buf_start = i
            buf.append(text[i:j + 1])
            i = j + 1
            continue
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
        if depth > 0:
            if not "".join(buf).strip():
                buf_start = i
            buf.append(ch)
            i += 1
            continue
        if ch == "{":
            prelude = "".join(buf).strip()
            line = line_of(buf_start)
            parent = stack[-1]
            if prelude.startswith("@"):
                m = re.match(r"^@([\w-]+)\s*([\s\S]*)$", prelude)
                node = Node("at", line, parent)
                node.name = (m.group(1) if m else prelude).lower()
                node.prelude = re.sub(r"\s+", " ", m.group(2).strip()) if m else ""
            else:
                node = Node("rule", line, parent)
                node.selector = re.sub(r"\s+", " ", prelude)
                node.selectors = split_top_level(node.selector)
            parent.children.append(node)
            stack.append(node)
            buf = []
            i += 1
            buf_start = i
            continue
        if ch == "}":
            flush_decl("".join(buf), buf_start)
            buf = []
            if len(stack) > 1:
                stack.pop()
            i += 1
            buf_start = i
            continue
        if ch == ";":
            flush_decl("".join(buf), buf_start)
            buf = []
            i += 1
            buf_start = i
            continue
        if not "".join(buf).strip():
            buf_start = i
        buf.append(ch)
        i += 1


def walk(node, ancestors=()):
    for child in node.children:
        yield child, ancestors
        yield from walk(child, ancestors + (child,))


# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Farben & WCAG
# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════

class Color:
    __slots__ = ("r", "g", "b", "a")

    def __init__(self, r, g, b, a=1.0):
        self.r, self.g, self.b, self.a = float(r), float(g), float(b), max(0.0, min(1.0, float(a)))

    def hex(self):
        h = "#%02X%02X%02X" % tuple(int(round(max(0, min(255, v)))) for v in (self.r, self.g, self.b))
        if self.a < 0.999:
            h += "%02X" % int(round(self.a * 255))
        return h

    def opaque(self):
        return self.a >= 0.999


TRANSPARENT = Color(0, 0, 0, 0)


class Unresolved(Exception):
    pass


def _num(s, scale=1.0):
    s = s.strip()
    if s.endswith("%"):
        return float(s[:-1]) / 100.0 * scale
    return float(s)


def _hue(s):
    s = s.strip().lower()
    for unit, f in (("deg", 1.0), ("grad", 0.9), ("rad", 180.0 / math.pi), ("turn", 360.0)):
        if s.endswith(unit):
            return float(s[:-len(unit)]) * f
    return float(s)


def parse_plain_color(raw):
    """Farbe ohne var()/color-mix(). Rückgabe Color oder None."""
    v = raw.strip().lower()
    if not v:
        return None
    m = re.fullmatch(r"#([0-9a-f]{3,8})", v)
    if m:
        h = m.group(1)
        if len(h) in (3, 4):
            h = "".join(c * 2 for c in h)
        if len(h) not in (6, 8):
            return None
        return Color(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), int(h[6:8], 16) / 255.0 if len(h) == 8 else 1.0)
    m = re.fullmatch(r"rgba?\((.*)\)", v)
    if m:
        body = m.group(1).replace("/", " / ")
        if "," in body:
            parts = [p.strip() for p in body.replace(" / ", ",").split(",")]
        else:
            main, _, alpha = body.partition(" / ")
            parts = main.split() + ([alpha.strip()] if alpha.strip() else [])
        if len(parts) < 3:
            return None
        try:
            r, g, b = (_num(p, 255.0) for p in parts[:3])
            a = _num(parts[3]) if len(parts) > 3 else 1.0
        except ValueError:
            return None
        return Color(r, g, b, a)
    m = re.fullmatch(r"hsla?\((.*)\)", v)
    if m:
        body = m.group(1).replace("/", " / ")
        if "," in body:
            parts = [p.strip() for p in body.replace(" / ", ",").split(",")]
        else:
            main, _, alpha = body.partition(" / ")
            parts = main.split() + ([alpha.strip()] if alpha.strip() else [])
        if len(parts) < 3:
            return None
        try:
            h = _hue(parts[0]) % 360.0
            s = _num(parts[1]) if parts[1].endswith("%") else float(parts[1]) / 100.0
            l = _num(parts[2]) if parts[2].endswith("%") else float(parts[2]) / 100.0
            a = _num(parts[3]) if len(parts) > 3 else 1.0
        except ValueError:
            return None
        r, g, b = colorsys.hls_to_rgb(h / 360.0, max(0, min(1, l)), max(0, min(1, s)))
        return Color(r * 255, g * 255, b * 255, a)
    if v == "transparent":
        return Color(0, 0, 0, 0)
    if v in NAMED_COLORS:
        h = NAMED_COLORS[v]
        return Color(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))
    return None


def mix_srgb(c1, p1, c2, p2):
    """color-mix(in srgb, c1 p1, c2 p2) nach CSS Color 5 (Prozente normalisiert, Alpha vormultipliziert)."""
    if p1 is None and p2 is None:
        p1 = p2 = 0.5
    elif p1 is None:
        p1 = 1.0 - p2
    elif p2 is None:
        p2 = 1.0 - p1
    total = p1 + p2
    if total <= 0:
        raise Unresolved("color-mix mit 0 %")
    mult = min(1.0, total)
    p1, p2 = p1 / total, p2 / total
    a = c1.a * p1 + c2.a * p2
    if a <= 0:
        return Color(0, 0, 0, 0)
    r = (c1.r * c1.a * p1 + c2.r * c2.a * p2) / a
    g = (c1.g * c1.a * p1 + c2.g * c2.a * p2) / a
    b = (c1.b * c1.a * p1 + c2.b * c2.a * p2) / a
    return Color(r, g, b, a * mult)


def composite(fg, bg):
    """fg über bg legen (bg muss deckend sein)."""
    a = fg.a
    return Color(fg.r * a + bg.r * (1 - a), fg.g * a + bg.g * (1 - a), fg.b * a + bg.b * (1 - a), 1.0)


def luminance(c):
    def ch(v):
        s = v / 255.0
        return s / 12.92 if s <= 0.04045 else ((s + 0.055) / 1.055) ** 2.4
    return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b)


def contrast(fg, bg):
    l1, l2 = luminance(fg), luminance(bg)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Selektoren: Theme-Bedingungen, Spezifität, Normalform
# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════

THEME_ATTR_RE = re.compile(r"\[data-theme=\"([\w-]+)\"\]")
THEME_PREFIX_RE = re.compile(r"\[data-theme\^=\"([\w-]+)\"\]")   # Themen-Familie, z. B. [data-theme^="cvd-"]
APP_ATTR_RE = re.compile(r"\[data-appearance=\"([\w-]+)\"\]")
NOT_THEME_RE = re.compile(r":not\(\s*\[data-theme=\"([\w-]+)\"\]\s*\)")
NOT_APP_RE = re.compile(r":not\(\s*\[data-appearance=\"([\w-]+)\"\]\s*\)")


class SelInfo:
    __slots__ = ("raw", "key", "themes", "prefix", "not_themes", "appearance", "spec")

    def applies(self, theme, appearance):
        if self.themes is not None and theme not in self.themes:
            return False
        if self.prefix and not theme.startswith(self.prefix):
            return False
        if theme in self.not_themes:
            return False
        if self.appearance and self.appearance != appearance:
            return False
        return True


def specificity(sel):
    """(ids, classes/attrs/pseudo-classes, types/pseudo-elements) – :is/:not/:has = max der Argumente, :where = 0."""
    s = re.sub(r"\"[^\"]*\"|'[^']*'", "\"\"", sel)
    a = b = c = 0
    i = 0
    n = len(s)
    while i < n:
        ch = s[i]
        if ch == "#":
            a += 1
            i += 1
            while i < n and (s[i].isalnum() or s[i] in "-_\\"):
                i += 1
        elif ch == ".":
            b += 1
            i += 1
            while i < n and (s[i].isalnum() or s[i] in "-_\\"):
                i += 1
        elif ch == "[":
            b += 1
            depth = 1
            i += 1
            while i < n and depth:
                if s[i] == "[":
                    depth += 1
                elif s[i] == "]":
                    depth -= 1
                i += 1
        elif ch == ":":
            pseudo_el = i + 1 < n and s[i + 1] == ":"
            j = i + (2 if pseudo_el else 1)
            k = j
            while k < n and (s[k].isalnum() or s[k] in "-_"):
                k += 1
            name = s[j:k].lower()
            arg = None
            if k < n and s[k] == "(":
                depth = 1
                m = k + 1
                while m < n and depth:
                    if s[m] == "(":
                        depth += 1
                    elif s[m] == ")":
                        depth -= 1
                    m += 1
                arg = s[k + 1:m - 1]
                k = m
            if pseudo_el or name in ("before", "after", "first-line", "first-letter"):
                c += 1
            elif name == "where":
                pass
            elif name in ("is", "not", "has", "matches", "-webkit-any"):
                best = (0, 0, 0)
                for part in split_top_level(arg or ""):
                    best = max(best, specificity(part))
                a, b, c = a + best[0], b + best[1], c + best[2]
            elif name in ("nth-child", "nth-last-child") and arg and " of " in arg:
                best = (0, 0, 0)
                for part in split_top_level(arg.split(" of ", 1)[1]):
                    best = max(best, specificity(part))
                a, b, c = a + best[0], b + best[1] + 1, c + best[2]
            else:
                b += 1
            i = k
        elif ch.isalpha() or ch == "*":
            j = i
            while j < n and (s[j].isalnum() or s[j] in "-_*"):
                j += 1
            if s[i:j] != "*":
                c += 1
            i = j
        else:
            i += 1
    return (a, b, c)


def sel_info(raw):
    info = SelInfo()
    info.raw = raw
    s = raw
    nots_theme = set(NOT_THEME_RE.findall(s))
    nots_app = set(NOT_APP_RE.findall(s))
    s_wo_not = NOT_THEME_RE.sub("", NOT_APP_RE.sub("", s))
    themes = set(THEME_ATTR_RE.findall(s_wo_not))
    apps = set(APP_ATTR_RE.findall(s_wo_not))
    info.themes = themes if themes else None
    if len(themes) > 1:
        info.themes = set()  # widersprüchlich → gilt nie
    prefixes = THEME_PREFIX_RE.findall(s_wo_not)
    info.prefix = prefixes[0] if prefixes else None
    info.not_themes = nots_theme
    app = None
    if apps:
        app = apps.pop() if len(apps) == 1 else "never"
    elif nots_app:
        if nots_app == {"dark"}:
            app = "light"
        elif nots_app == {"light"}:
            app = "dark"
    info.appearance = app
    info.spec = specificity(raw)
    key = THEME_ATTR_RE.sub("", THEME_PREFIX_RE.sub("", APP_ATTR_RE.sub("", s_wo_not)))
    key = re.sub(r"\s+", " ", key).strip()
    key = re.sub(r"^(?::root|html)\s+(?=\S)", "", key)   # :root .x ≡ .x
    key = re.sub(r"^(?::root|html)(?=[>+~])", "", key).strip()
    if key in ("", "html"):
        key = ":root"
    info.key = key
    return info


def is_disabled(key):
    return DISABLED_RE.search(NEGATION_RE.sub("", key)) is not None


def base_state_key(key):
    k = STATE_PSEUDO.sub("", key)
    k = STATE_ATTR.sub("", k)
    k = STATE_CLASS_RE.sub("", k)
    k = re.sub(r"\s+", " ", k).strip()
    return k


_WS_COLLAPSE_RE = re.compile(r"\s+")
_PSEUDO_SPLIT_RE = re.compile(r"::?(?:before|after|placeholder|first-line|first-letter|selection)\b")
_PSEUDO_TAIL_RE = re.compile(r"::?(before|after|placeholder|first-line|first-letter|selection)\b.*$")
_VAR_FULL_RE = re.compile(r"var\(\s*(--[\w-]+)\s*(?:,\s*([\s\S]*))?\)")
_COLOR_MIX_FULL_RE = re.compile(r"color-mix\(\s*in\s+([\w-]+)\s*,\s*([\s\S]*)\)", re.I)
_PCT_RIGHT_RE = re.compile(r"([\s\S]*?)\s+([\d.]+)%")
_PCT_LEFT_RE = re.compile(r"([\d.]+)%\s+([\s\S]*)")
_GRADIENT_FIND_RE = re.compile(r"((?:repeating-)?(?:linear|radial|conic)-gradient)\(", re.I)


@functools.lru_cache(maxsize=None)
def state_spans(key):
    """Textbereiche der Zustands-Bedingungen im Selektor: Pseudoklassen, ARIA-/open-Attribute, Zustandsklassen
    und ganze :not()-Klammern (ohne sie passt der Selektor erst recht)."""
    spans = []
    pos = 0
    while True:
        start = key.find(":not(", pos)
        if start < 0:
            break
        depth, i = 1, start + 5
        while i < len(key) and depth:
            ch = key[i]
            if ch == "(":
                depth += 1
            elif ch == ")":
                depth -= 1
            i += 1
        spans.append((start, i))
        pos = i
    for regex in (STATE_PSEUDO, STATE_ATTR, STATE_CLASS_RE):
        for m in regex.finditer(key):
            if not any(a <= m.start() < b for a, b in spans):
                spans.append(m.span())
    spans.sort()
    return tuple(spans)


@functools.lru_cache(maxsize=None)
def sub_state_keys(key, limit=6):
    """Alle Selektoren, die ein Element in diesem Zustand ebenfalls treffen: derselbe Selektor mit jeder Teilmenge
    der Zustände (.a.is-target:hover → .a, .a.is-target, .a:hover, .a.is-target:hover)."""
    spans = state_spans(key)[:limit]
    if not spans:
        return (key,) if key else ()
    keys = []
    seen = set()
    for mask in range(1 << len(spans)):
        out, last = [], 0
        for i, (a, b) in enumerate(spans):
            if not mask & (1 << i):
                out.append(key[last:a])
                last = b
        out.append(key[last:])
        k = _WS_COLLAPSE_RE.sub(" ", "".join(out)).strip()
        if k and k not in seen:
            seen.add(k)
            keys.append(k)
    return tuple(keys)


def split_compounds(key):
    """Selektor → [(Kombinator davor, Compound)], z. B. ".a > .b .c" → [("", ".a"), (">", ".b"), (" ", ".c")]."""
    parts, buf, depth, comb, pending = [], "", 0, "", False
    for ch in key:
        if ch in "([":
            depth += 1
        elif ch in ")]":
            depth -= 1
        if depth == 0 and ch in " >+~":
            if buf:
                parts.append((comb, buf))
                buf, comb, pending = "", " ", True
            if ch != " ":
                comb, pending = ch, True
            continue
        buf += ch
    if buf:
        parts.append((comb, buf))
    return parts


@functools.lru_cache(maxsize=None)
def subject_of(key):
    """Letztes Compound ohne Pseudo-Element (das Element, das die Regel gestaltet)."""
    parts = split_compounds(key)
    last = parts[-1][1] if parts else ""
    return _PSEUDO_SPLIT_RE.split(last)[0]


@functools.lru_cache(maxsize=None)
def selector_ancestors(key):
    """Vorfahren laut Selektor-Kette (längste zuerst); Pseudo-Element → erzeugendes Element."""
    out = []
    k = key
    pm = _PSEUDO_TAIL_RE.search(k)
    if pm:
        k = k[:pm.start()].strip()
        if k:
            out.append(k)
    # Top-Level in Compounds zerlegen
    parts, buf, depth = [], "", 0
    i = 0
    while i < len(k):
        ch = k[i]
        if ch in "([":
            depth += 1
        elif ch in ")]":
            depth -= 1
        if depth == 0 and (ch in " >+~"):
            j = i
            comb = ""
            while j < len(k) and k[j] in " >+~":
                if k[j] != " ":
                    comb = k[j]
                j += 1
            parts.append((buf, comb or " "))
            buf = ""
            i = j
            continue
        buf += ch
        i += 1
    parts.append((buf, None))
    for n in range(len(parts) - 1, 0, -1):
        comb = parts[n - 1][1]
        if comb in ("+", "~"):
            break   # Geschwister, kein Vorfahr
        prefix = ""
        for idx in range(n):
            prefix += parts[idx][0] + ("" if idx == n - 1 else (" " if parts[idx][1] == " " else " %s " % parts[idx][1]))
        prefix = prefix.strip()
        if prefix and prefix not in out:
            out.append(prefix)
    return tuple(out)


def has_class(compound, name):
    """Compound nennt die Klasse selbst (nicht nur innerhalb von :not())."""
    bare = re.sub(r":not\([^()]*(?:\([^()]*\))?[^()]*\)", "", compound)
    return re.search(r"\." + re.escape(name) + r"(?![\w-])", bare) is not None


# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Elemente: Selektoren gegen DOM-Pfade (für Deckkraft-, Mehrklassen- und Platzhalter-Prüfung)
# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════

PSEUDO_ELEMENTS = ("before", "after", "placeholder", "first-line", "first-letter", "selection", "marker")
DYNAMIC_PSEUDOS = ("hover", "focus", "focus-visible", "focus-within", "active", "checked", "disabled", "read-only",
                   "visited", "empty")
SIMPLE_SELECTOR_RE = re.compile(r"(?P<tag>^(?:[a-zA-Z][\w-]*|\*))|#(?P<id>[\w-]+)|\.(?P<cls>[\w-]+)|"
                                r"\[(?P<attr>[^\]]*)\]|(?P<colons>::?)(?P<pseudo>[\w-]+)")


class Compound(NamedTuple):
    tag: str
    ids: frozenset
    classes: frozenset
    attrs: frozenset        # (Name, Wert oder None)
    states: frozenset       # dynamische Pseudoklassen
    element: str            # Pseudo-Element ("after", "placeholder" …) oder ""
    nots: tuple             # je :not() die Alternativen als Teilselektoren
    anys: tuple             # je :is()/:where() die Alternativen
    never: bool             # Struktur-Pseudoklassen u. Ä.: trifft nie


@functools.lru_cache(maxsize=None)
def parse_compound(text):
    tag, element, never = "", "", False
    ids, classes, attrs, states, nots, anys = set(), set(), set(), set(), [], []
    i = 0
    while i < len(text):
        m = SIMPLE_SELECTOR_RE.match(text, i)
        if not m:
            never = True
            break
        i = m.end()
        if m.group("tag"):
            tag = m.group("tag").lower()
        elif m.group("id"):
            ids.add(m.group("id"))
        elif m.group("cls"):
            classes.add(m.group("cls"))
        elif m.group("attr") is not None:
            name, eq, value = m.group("attr").partition("=")
            if name.rstrip().endswith(("^", "$", "*", "~", "|")):
                never = True
            attrs.add((name.strip(), value.strip().strip("\"'") if eq else None))
        else:
            name, arg = m.group("pseudo").lower(), None
            if i < len(text) and text[i] == "(":
                depth, j = 1, i + 1
                while j < len(text) and depth:
                    depth += {"(": 1, ")": -1}.get(text[j], 0)
                    j += 1
                arg, i = text[i + 1:j - 1], j
            if name == "not":
                nots.append(tuple(parse_selector(a) for a in split_top_level(arg or "")))
            elif name in ("is", "where", "matches", "-webkit-any"):
                anys.append(tuple(parse_selector(a) for a in split_top_level(arg or "")))
            elif m.group("colons") == "::" or name in PSEUDO_ELEMENTS:
                element = name
            elif name in DYNAMIC_PSEUDOS:
                states.add(name)
            elif name == "root":
                tag = "html"
            else:
                never = True
    return Compound(tag, frozenset(ids), frozenset(classes), frozenset(attrs), frozenset(states), element,
                    tuple(nots), tuple(anys), never)


@functools.lru_cache(maxsize=None)
def parse_selector(key):
    """Selektor → [(Kombinator davor, Compound)]."""
    return [(comb, parse_compound(c)) for comb, c in split_compounds(key)]


def expand_braces(text):
    """"a{,.x} b" → ["a b", "a.x b"] – Schreibweise für Zustände in den Textfällen."""
    m = re.search(r"\{([^{}]*)\}", text)
    if not m:
        return [text]
    return [x for alt in m.group(1).split(",") for x in expand_braces(text[:m.start()] + alt + text[m.end():])]


class Element(NamedTuple):
    tag: str
    ids: frozenset
    classes: frozenset
    attrs: frozenset
    states: frozenset
    element: str            # Pseudo-Element; Klassen & Co. sind dann die des erzeugenden Elements
    shape: object           # SVG-Form, deren Füllung die Fläche dieses Knotens bildet (oder None)


def element_from(c, element="", shape=None):
    return Element(c.tag, c.ids, c.classes, c.attrs, c.states, element, shape)


def parse_path(text):
    """DOM-Pfad "div#x button.a.active:hover > span.b" (außen → innen). "g.zone@rect.box": Die Fläche kommt aus
    der Füllung des rect. "input.f::placeholder" hängt das Pseudo-Element als eigene Ebene an."""
    path = []
    for _, part in split_compounds(text):
        part, _, shape = part.partition("@")
        c = parse_compound(part)
        path.append(element_from(c, shape=element_from(parse_compound(shape)) if shape else None))
        if c.element:
            path.append(element_from(c, element=c.element))
    return path


def compound_matches(c, path, j):
    el = path[j]
    if c.never or c.element != el.element:
        return False
    if c.tag and c.tag != "*" and c.tag != el.tag:
        return False
    if not (c.ids <= el.ids and c.classes <= el.classes and c.states <= el.states):
        return False
    if any(a not in el.attrs and not (a[1] is None and any(n == a[0] for n, _ in el.attrs)) for a in c.attrs):
        return False
    k = j - 1 if el.element else j   # :not()/:is() gelten dem erzeugenden Element
    if any(selector_matches(alt, path, k) for group in c.nots for alt in group):
        return False
    return all(any(selector_matches(alt, path, k) for alt in group) for group in c.anys)


def selector_matches(parts, path, j, i=None):
    """Trifft der Selektor das Element path[j]? Geschwister-Kombinatoren gelten als unbekannt (trifft nicht)."""
    i = len(parts) - 1 if i is None else i
    if i < 0 or not compound_matches(parts[i][1], path, j):
        return False
    if i == 0:
        return True
    comb = parts[i][0]
    up = j - 2 if path[j].element else j - 1
    if comb == ">":
        return up >= 0 and selector_matches(parts, path, up, i - 1)
    if comb == " ":
        return any(selector_matches(parts, path, k, i - 1) for k in range(up, -1, -1))
    return False


# ── Markup: Felder mit Platzhalter ──
VOID_TAGS = frozenset("area base br col embed hr img input link meta source track wbr".split())
FIELD_TAGS = ("input", "textarea")


def markup_element(tag, attrs):
    a = {k: v or "" for k, v in attrs}
    return Element(tag, frozenset(x for x in (a.get("id"),) if x), frozenset(a.get("class", "").split()),
                   frozenset((k, v) for k, v in a.items() if k not in ("id", "class")), frozenset(), "", None)


class FieldParser(HTMLParser):
    """Felder mit Platzhalter samt Vorfahren."""

    def __init__(self):
        super().__init__()
        self.stack, self.fields = [], []

    def handle_starttag(self, tag, attrs):
        el = markup_element(tag, attrs)
        if tag in FIELD_TAGS and any(k == "placeholder" for k, _ in attrs):
            self.fields.append((self.stack + [el], self.getpos()[0]))
        if tag not in VOID_TAGS:
            self.stack.append(el)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return


def script_tags(text):
    """(Start-Tag, Zeile) für <input>/<textarea> in Skript-Vorlagen; ">" innerhalb von ${…} beendet das Tag nicht."""
    for m in re.finditer(r"<(?:%s)\b" % "|".join(FIELD_TAGS), text):
        depth, i = 0, m.end()
        while i < len(text) and not (text[i] == ">" and depth == 0):
            depth += {"{": 1, "}": -1}.get(text[i], 0)
            i += 1
        yield text[m.start():i + 1], text.count("\n", 0, m.start()) + 1


def placeholder_fields(sources):
    """[(DOM-Pfad, Fundstelle)] aller Felder mit Platzhalter aus index.html und den Skripten."""
    out = []
    for name, text in sources:
        if name.endswith(".html"):
            parser = FieldParser()
            parser.feed(text)
            out += [(path, SourceLine(name, line)) for path, line in parser.fields]
            continue
        for tag, line in script_tags(text):
            if not re.search(r"\bplaceholder=", tag):
                continue
            plain = re.sub(r"\$\{(?:[^{}]|\{[^{}]*\})*\}", "", tag)
            parser = FieldParser()
            parser.feed("<html><body>" + plain)
            out += [(path, SourceLine(name, line)) for path, _ in parser.fields]
    return out


def markup_sources(root=ROOT):
    """index.html und die App-Skripte."""
    base = Path(root)
    files = [base / "index.html", base / "app.js", base / "knowledge.js"] + sorted((base / "js").glob("*.js"))
    return [(f.relative_to(base).as_posix(), f.read_text(encoding="utf-8")) for f in files if f.exists()]


# ── Markup: Deckkraft an SVG-Text ──
SVG_FADED_TEXT_RE = re.compile(
    r"""<(?:text|tspan)\b(?:\$\{(?:[^{}]|\{[^{}]*\})*\}|[^<>$])*?\s(?:fill-)?opacity="(0?\.\d+)"(?:\$\{(?:[^{}]|\{[^{}]*\})*\}|[^<>$])*>""")


def faded_svg_texts(sources):
    """(Fundstelle, Deckkraft, Inhalt) für <text> mit festem opacity-Attribut in den Skripten."""
    for name, text in sources:
        if not name.endswith(".js"):
            continue
        for m in SVG_FADED_TEXT_RE.finditer(text):
            content = text[m.end():].split("</", 1)[0].strip()
            yield SourceLine(name, text.count("\n", 0, m.start()) + 1), float(m.group(1)), " ".join(content.split())[:60]


# ── Markup: Klassenkombinationen ──
INTERPOLATION_RE = re.compile(r"\$\{(?:[^{}]|\{[^{}]*\})*\}")
CLASS_ATTR_RE = re.compile(r"""class(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|`([^`]*)`)""")
MARKUP_STATE_RE = re.compile(r"^(?:is-|has-)|^(?:active|selected|open|current|correct|wrong|done|entry-status-btn)$")


def class_combos(sources):
    """Klassen, die laut Markup gemeinsam an einem Element stehen (nur feste Namen, ab zwei)."""
    combos = set()
    for _, text in sources:
        for m in CLASS_ATTR_RE.finditer(text):
            value = INTERPOLATION_RE.sub(" ", next(g for g in m.groups() if g is not None))
            classes = frozenset(c for c in value.split() if re.fullmatch(r"[A-Za-z_][\w-]*[\w]", c))
            if len(classes) >= 2:
                combos.add(classes)
    return combos


def witness(c, element=""):
    """Ein Element, auf das der Teilselektor passt (bei :is() die erste Alternative)."""
    ids, classes, attrs, states, tag = set(c.ids), set(c.classes), set(c.attrs), set(c.states), c.tag
    for group in c.anys:
        alt = group[0][-1][1]
        ids |= alt.ids
        classes |= alt.classes
        attrs |= alt.attrs
        states |= alt.states
        tag = tag or alt.tag
    return Element(tag, frozenset(ids), frozenset(classes), frozenset(attrs), frozenset(states), element, None)


def subject_variants(c):
    """Die Alternativen eines gestalteten Elements: (Klassen, Element) je :is()-Zweig."""
    options = [c]
    for group in c.anys:
        rest = c._replace(anys=())
        options = [rest._replace(ids=o.ids | a[-1][1].ids, classes=o.classes | a[-1][1].classes,
                                 attrs=o.attrs | a[-1][1].attrs, states=o.states | a[-1][1].states,
                                 tag=o.tag or a[-1][1].tag)
                   for o in options for a in group]
    return [witness(o) for o in options]


def over(src, dst):
    """Source-over mit Alpha auf beiden Seiten (für Gruppen-Deckkraft)."""
    a = src.a + dst.a * (1 - src.a)
    if a <= 0:
        return Color(0, 0, 0, 0)
    mix = [(s * src.a + d * dst.a * (1 - src.a)) / a for s, d in ((src.r, dst.r), (src.g, dst.g), (src.b, dst.b))]
    return Color(mix[0], mix[1], mix[2], a)


def fade(c, opacity):
    return Color(c.r, c.g, c.b, c.a * opacity)


def opacity_value(value):
    try:
        v = value.strip()
        return float(v[:-1]) / 100 if v.endswith("%") else float(v)
    except ValueError:
        return 1.0


# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Theme-Modell
# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════

def read_theme_lists():
    themes, dark_only = list(DEFAULT_THEMES), list(DEFAULT_DARK_ONLY)
    for rel in ("js/themes-mascot.js", "js/catalogs.js"):
        try:
            with open(os.path.join(ROOT, rel), encoding="utf8") as fh:
                m = re.search(r"const VALID_THEMES\s*=\s*\[([^\]]*)\]", fh.read())
                if m:
                    themes = re.findall(r"\"([\w-]+)\"", m.group(1)) or themes
                    break
        except OSError:
            pass
    try:
        with open(os.path.join(ROOT, "index.html"), encoding="utf8") as fh:
            m = re.search(r"if\s*\(((?:\s*theme\s*===\s*\"[\w-]+\"\s*\|?\|?)+)\)\s*effective\s*=\s*\"dark\"", fh.read())
            if m:
                dark_only = re.findall(r"\"([\w-]+)\"", m.group(1)) or dark_only
    except OSError:
        pass
    return themes, dark_only


class Variant:
    def __init__(self, theme, appearance):
        self.theme = theme
        self.appearance = appearance
        self.tokens = {}
        self._resolve_cache = {}
        self._expand_cache = {}

    @property
    def label(self):
        return "%s/%s" % (self.theme, "hell" if self.appearance == "light" else "dunkel")

    @property
    def id(self):
        return "%s|%s" % (self.theme, self.appearance)


class Model:
    """Hält Regeln, Token-Kaskade und Auflösung."""

    MAX_CANDIDATES = 12

    def __init__(self, paths, themes, dark_only):
        # Getrennte Parser-Zustände wie im Browser, ein gemeinsamer Baum für die Kaskade.
        self.tree = Node("root")
        self.sources = []
        for path in paths:
            source = Path(os.path.relpath(path, ROOT)).as_posix()
            self.sources.append(source)
            parse_css(path.read_text(encoding="utf-8"), source, self.tree)
        self.variants = []
        for t in themes:
            for app in (["dark"] if t in dark_only else ["light", "dark"]):
                self.variants.append(Variant(t, app))
        self.root_decls = []      # (prop, value, important, spec, order, SelInfo, line)
        self.local_props = defaultdict(list)   # Custom Properties außerhalb von :root: prop → [(value, key, line)]
        self.groups = OrderedDict()             # (context, key) → [entry]
        self._index, self._matches = None, {}
        self._eff_cache = {}
        self._collect()
        for v in self.variants:
            v.tokens = self._cascade_tokens(v)

    # ── Sammeln ──
    def _collect(self):
        order = 0
        for node, anc in walk(self.tree):
            if node.type != "rule":
                continue
            if any(a.type == "at" and (a.name in ("keyframes", "-webkit-keyframes", "font-face", "page")
                   or (a.name == "media" and "forced-colors: active" in a.prelude)) for a in anc):
                continue
            ctx_parts = [("@%s %s" % (a.name, a.prelude)).strip() for a in anc if a.type == "at"]
            context = " | ".join(ctx_parts)
            for sel in node.selectors:
                info = sel_info(sel)
                order += 1
                if not ctx_parts and info.key == ":root":
                    for d in node.decls:
                        if d[0].startswith("--"):
                            self.root_decls.append((d[0], d[1], d[2], info.spec, order, info, d[3]))
                    continue
                for d in node.decls:
                    if d[0].startswith("--"):
                        self.local_props[d[0]].append((d[1], info.key, d[3]))
                self.groups.setdefault((context, info.key), []).append({
                    "info": info, "decls": node.decls, "order": order, "line": node.line, "context": context,
                })

    def _cascade_tokens(self, variant):
        best = {}
        for prop, value, imp, spec, order, info, line in self.root_decls:
            if not info.applies(variant.theme, variant.appearance):
                continue
            rank = (imp, spec, order)
            cur = best.get(prop)
            if cur is None or rank >= cur[0]:
                best[prop] = (rank, value, line)
        return {k: (v[1], v[2]) for k, v in best.items()}

    # ── Auflösung (liefert Liste möglicher Farben, z. B. bei lokalen Variablen mehrere) ──
    def resolve(self, value, variant, local=None, current=None, depth=0, trail=None):
        """→ [(Color, note)] oder Unresolved."""
        if depth > 30:
            raise Unresolved("Verschachtelung zu tief: %s" % value)
        use_cache = not local and current is None and depth == 0
        if use_cache:
            cached = variant._resolve_cache.get(value)
            if cached is not None:
                if cached[0]:
                    return cached[1]
                raise Unresolved(cached[1])
            try:
                res = self._resolve_uncached(value, variant, local, current, depth)
            except Unresolved as exc:
                variant._resolve_cache[value] = (False, str(exc))
                raise
            variant._resolve_cache[value] = (True, res)
            return res
        return self._resolve_uncached(value, variant, local, current, depth)

    def _resolve_uncached(self, value, variant, local, current, depth):
        v = value.strip()
        if not v:
            raise Unresolved("leer")
        low = v.lower()
        if low == "currentcolor":
            if current:
                return current
            raise Unresolved("currentColor ohne bekannte Schriftfarbe")
        if low in ("inherit", "initial", "unset", "revert", "revert-layer", "none", "auto"):
            raise Unresolved("Schlüsselwort %s" % v)
        m = _VAR_FULL_RE.fullmatch(v)
        if m:
            name, fallback = m.group(1), m.group(2)
            if local and name in local:
                return [(c, n) for c, n in self.resolve(local[name], variant, local, current, depth + 1)]
            if name in variant.tokens:
                return self.resolve(variant.tokens[name][0], variant, local, current, depth + 1)
            if name in self.local_props:
                out = []
                errors = []
                for val, key, line in self.local_props[name][: self.MAX_CANDIDATES]:
                    try:
                        for c, n in self.resolve(val, variant, local, current, depth + 1):
                            out.append((c, "%s aus %s (%s)" % (name, key[:40], line)))
                    except Unresolved as e:
                        errors.append(str(e))
                if out:
                    return out[: self.MAX_CANDIDATES]
            if fallback is not None and fallback.strip():
                return self.resolve(fallback, variant, local, current, depth + 1)
            raise Unresolved("unbekannte Variable %s" % name)
        m = _COLOR_MIX_FULL_RE.fullmatch(v)
        if m:
            space = m.group(1).lower()
            if space != "srgb":
                raise Unresolved("color-mix in %s nicht unterstützt" % space)
            parts = split_top_level(m.group(2))
            if len(parts) != 2:
                raise Unresolved("color-mix mit %d Argumenten" % len(parts))

            def split_pct(s):
                s = s.strip()
                mm = _PCT_RIGHT_RE.fullmatch(s)
                if mm:
                    return mm.group(1), float(mm.group(2)) / 100.0
                mm = _PCT_LEFT_RE.fullmatch(s)
                if mm:
                    return mm.group(2), float(mm.group(1)) / 100.0
                return s, None
            a_str, pa = split_pct(parts[0])
            b_str, pb = split_pct(parts[1])
            ca = self.resolve(a_str, variant, local, current, depth + 1)
            cb = self.resolve(b_str, variant, local, current, depth + 1)
            out = []
            for c1, n1 in ca:
                for c2, n2 in cb:
                    note = "; ".join(x for x in (n1, n2) if x)
                    out.append((mix_srgb(c1, pa, c2, pb), note))
            return out[: self.MAX_CANDIDATES]
        c = parse_plain_color(v)
        if c is not None:
            return [(c, "")]
        if GRADIENT_RE.search(v):
            vals, _ = extract_bg_values(v)
            out = []
            for tok in vals:
                out.extend((cc, (n + "; Verlauf").strip("; ")) for cc, n in self.resolve(tok, variant, local, current, depth + 1))
            if out:
                return out[: self.MAX_CANDIDATES]
        raise Unresolved("kein Farbwert: %s" % v[:60])

    def expand(self, value, variant, local=None, depth=0):
        """Ersetzt var(--x, fb) textuell durch den Token-Wert (für Kurzschreibweisen wie box-shadow/background)."""
        if depth > 20 or "var(" not in value:
            return value
        use_cache = not local and depth == 0
        if use_cache:
            hit = variant._expand_cache.get(value)
            if hit is not None:
                return hit
        out, i = [], 0
        while True:
            j = value.find("var(", i)
            if j < 0:
                out.append(value[i:])
                break
            out.append(value[i:j])
            k, d = j + 4, 1
            while k < len(value) and d:
                if value[k] == "(":
                    d += 1
                elif value[k] == ")":
                    d -= 1
                k += 1
            inner = value[j + 4:k - 1]
            parts = split_top_level(inner)
            name = parts[0].strip() if parts else ""
            fb = inner[len(parts[0]) + 1:].strip() if len(parts) > 1 else None
            if local and name in local:
                rep = local[name]
            elif name in variant.tokens:
                rep = variant.tokens[name][0]
            elif name in self.local_props:
                rep = self.local_props[name][0][0]
            elif fb is not None:
                rep = fb
            else:
                rep = value[j:k]   # unverändert lassen → später „nicht auflösbar“
                out.append(rep)
                i = k
                continue
            out.append(self.expand(rep, variant, local, depth + 1))
            i = k
        res = "".join(out)
        if use_cache:
            variant._expand_cache[value] = res
        return res

    def token(self, name, variant):
        return self.resolve("var(%s)" % name, variant)

    # ── Elemente ──
    def matching(self, path):
        """Regelgruppen (Kontext, Selektor), die das letzte Element des Pfads treffen. Derselbe Pfad kommt in
        jeder Variante wieder, deshalb gemerkt."""
        key = tuple(path)
        hit = self._matches.get(key)
        if hit is not None:
            return hit
        if self._index is None:
            by_class, by_id, by_tag, rest = defaultdict(list), defaultdict(list), defaultdict(list), []
            for ck in self.groups:
                parts = parse_selector(ck[1])
                subject = parts[-1][1] if parts else None
                if subject and subject.classes:
                    by_class[min(subject.classes)].append((ck, parts))
                elif subject and subject.ids:
                    by_id[min(subject.ids)].append((ck, parts))
                elif subject and subject.tag not in ("", "*"):
                    by_tag[subject.tag].append((ck, parts))
                else:
                    rest.append((ck, parts))
            self._index = (by_class, by_id, by_tag, rest)
        by_class, by_id, by_tag, rest = self._index
        j = len(path) - 1
        candidates = [item for c in path[j].classes for item in by_class.get(c, ())]
        candidates += [item for i in path[j].ids for item in by_id.get(i, ())]
        candidates += by_tag.get(path[j].tag, []) + rest
        hit = self._matches[key] = [ck for ck, parts in candidates if selector_matches(parts, path, j)]
        return hit

    def cascade(self, matched, context, variant):
        """Gewinnende Deklarationen je Slot und eigene Variablen aus allen treffenden Regeln im Kontext."""
        best, local = {}, {}
        for ck in matched:
            if ck[0] and ck[0] != context:
                continue
            for e in self.groups[ck]:
                info = e["info"]
                if not info.applies(variant.theme, variant.appearance):
                    continue
                for idx, (prop, value, imp, line) in enumerate(e["decls"]):
                    rank = (imp, info.spec, e["order"], idx)
                    if prop.startswith("--"):
                        if prop not in local or rank >= local[prop][0]:
                            local[prop] = (rank, value)
                        continue
                    slots = self._PROP_TO_SLOT.get(prop)
                    # Die Kurzschrift background setzt auch background-image zurück
                    for slot in ((slots, "bg-image") if prop == "background" else (slots,) if slots else ()):
                        if slot not in best or rank >= best[slot]["rank"]:
                            best[slot] = {"rank": rank, "prop": prop, "value": value, "line": line, "group": ck}
        return best, {k: v[1] for k, v in local.items()}

    # ── Effektive Werte einer Selektor-Gruppe für eine Variante ──
    SLOT_PROPS = {
        "color": ("color",),
        "bg": ("background", "background-color"),
        "border": ("border", "border-color", "border-top-color", "border-bottom-color", "border-left-color",
                   "border-right-color", "border-block-color", "border-inline-color", "border-top", "border-bottom",
                   "border-left", "border-right", "border-block", "border-inline", "border-block-end",
                   "border-block-start", "border-inline-start", "border-inline-end"),
        "outline": ("outline", "outline-color"),
        "shadow": ("box-shadow",),
        "font-size": ("font-size",),
        "font-weight": ("font-weight",),
        "opacity": ("opacity",),
        "content": ("content",),
        "clip": ("background-clip", "-webkit-background-clip"),
        "fill": ("-webkit-text-fill-color",),
        "svgfill": ("fill",),
        "fill-opacity": ("fill-opacity",),
        "bg-image": ("background-image",),
        "stroke": ("stroke", "stroke-width"),
        "decoration": ("text-decoration",),
        "transform": ("transform",),
    }
    _PROP_TO_SLOT = {p: s for s, props in SLOT_PROPS.items() for p in props}

    def effective(self, context, key, variant):
        entries = self.groups.get((context, key))
        if not entries:
            return None
        ckey = (context, key, variant.id)
        cached = self._eff_cache.get(ckey)
        if cached is not None:
            return cached
        best = {}
        for e in entries:
            info = e["info"]
            if not info.applies(variant.theme, variant.appearance):
                continue
            locals_ = {d[0]: d[1] for d in e["decls"] if d[0].startswith("--")}
            for idx, (prop, value, imp, line) in enumerate(e["decls"]):
                slot = self._PROP_TO_SLOT.get(prop)
                if not slot:
                    continue
                rank = (imp, info.spec, e["order"], idx)
                cur = best.get(slot)
                if cur is None or rank >= cur["rank"]:
                    best[slot] = {"rank": rank, "prop": prop, "value": value, "line": line, "local": locals_,
                                  "sel": info.raw}
        self._eff_cache[ckey] = best
        return best


# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Prüfungen
# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════

GRADIENT_RE = re.compile(r"(?:repeating-)?(?:linear|radial|conic)-gradient\(", re.I)


@functools.lru_cache(maxsize=None)
def extract_bg_values(value):
    """Farb-Ausdrücke aus background/background-color. → (tupel, art) art ∈ color|gradient|image|none."""
    v = value.strip()
    low = v.lower()
    if low in ("none", "transparent", "inherit", "initial", "unset", "revert"):
        return (), "none"
    layers = split_top_level(v, ",")
    last = layers[-1] if layers else v
    found = []
    if GRADIENT_RE.search(v):
        for m in _GRADIENT_FIND_RE.finditer(v):
            start = m.end()
            depth, j = 1, start
            while j < len(v) and depth:
                if v[j] == "(":
                    depth += 1
                elif v[j] == ")":
                    depth -= 1
                j += 1
            for stop in split_top_level(v[start:j - 1], ","):
                for tok in split_top_level(stop, " "):
                    if _looks_like_color(tok):
                        found.append(tok)
        # zusätzliche Grundfarbe in der letzten Ebene
        for tok in split_top_level(last, " "):
            if _looks_like_color(tok) and not GRADIENT_RE.search(tok):
                found.append(tok)
        return tuple(found), "gradient"
    for tok in split_top_level(last, " "):
        if _looks_like_color(tok):
            found.append(tok)
    if found:
        return (found[-1],), "color"
    if "url(" in low or "image-set(" in low:
        return (), "image"
    return (), "none"


def _looks_like_color(tok):
    t = tok.strip().lower()
    if not t:
        return False
    if t.startswith(("var(", "color-mix(", "rgb", "hsl", "#")):
        return True
    return t in NAMED_COLORS or t in ("transparent", "currentcolor")


def extract_line_color(value):
    """Farbe aus border/outline-Kurzschreibweise."""
    for tok in split_top_level(value, " "):
        if _looks_like_color(tok):
            return tok
    return None


def extract_shadow_colors(value):
    out = []
    if value.strip().lower() == "none":
        return out
    for layer in split_top_level(value, ","):
        if "inset" in layer.split():
            pass
        for tok in split_top_level(layer, " "):
            if _looks_like_color(tok):
                out.append(tok)
    return out


def font_px(value):
    if not value:
        return None
    v = value.strip().lower()
    m = re.fullmatch(r"clamp\(([^,]+),.*\)", v)
    if m:
        v = m.group(1).strip()
    m = re.fullmatch(r"min\(([^,]+),.*\)|max\(([^,]+),.*\)", v)
    if m:
        v = (m.group(1) or m.group(2)).strip()
    m = re.fullmatch(r"([\d.]+)(px|rem)", v)
    if m:
        return float(m.group(1)) * (16.0 if m.group(2) == "rem" else 1.0)
    return None


def font_weight(value):
    if not value:
        return 400
    v = value.strip().lower()
    if v in ("bold", "bolder"):
        return 700
    try:
        return int(float(v))
    except ValueError:
        return 400


class Checker:
    def __init__(self, model, args):
        self.m = model
        self.args = args
        self.results = []        # dict je geprüftem Paar
        self.markup = []         # [(Datei, Text)] für die Platzhalter-Prüfung
        self.unresolved = []     # dict
        self.exempt = 0
        self.used_exceptions = set()
        self.stale_exceptions = []
        self._bases_cache = {}
        self._sub_state_groups = {}
        self._anc_groups_cache = {}

    def _listed(self, key, selectors):
        """Trifft ein Eintrag der Ausnahmelisten das gestaltete Element? Dann als benutzt merken.
        Einträge mit Leerzeichen meinen genau den Selektor."""
        subject = parse_compound(subject_of(key))
        for entry in selectors:
            if " " in entry:
                hit = entry == key
            else:
                want = parse_compound(entry)
                hit = bool(want.classes or want.ids) and want.classes <= subject.classes and want.ids <= subject.ids
            if hit:
                self.used_exceptions.add(entry)
                return True
        return False

    def add(self, cat, variant, fg_hex, bg_hex, ratio, target, where, what, note="", status="verifiziert", extra=None):
        r = {
            "category": cat,
            "theme": variant.theme if variant else "*",
            "appearance": variant.appearance if variant else "*",
            "variant": variant.label if variant else "alle",
            "fg": fg_hex, "bg": bg_hex,
            "ratio": round(ratio, 2) if ratio is not None else None,
            "target": target,
            "pass": ratio is None or ratio + 1e-9 >= target,
            "where": where, "what": what, "note": note, "status": status,
        }
        if extra:
            r.update(extra)
            for prefix in ("", "bg_"):
                loc = r.get(prefix + "line")
                if isinstance(loc, SourceLine):
                    r[prefix + "file"] = loc.path
                    r[prefix + "line"] = loc.number
        self.results.append(r)

    def miss(self, cat, variant, where, what, reason):
        self.unresolved.append({"category": cat, "variant": variant.label if variant else "alle",
                                "where": where, "what": what, "reason": reason})

    # ── Hilfen ──
    def _bases(self, variant, anc_bg=None):
        """Mögliche Untergründe für halbtransparente Flächen: bekannter Vorfahr, sonst Seitengrund UND Karte."""
        if anc_bg:
            return anc_bg
        cached = self._bases_cache.get(variant.id)
        if cached is not None:
            return cached
        out = []
        for name, label in (("--bg-base", "Seitengrund"), ("--surface-card", "Karte")):
            try:
                c = self.m.token(name, variant)[0][0]
                if not c.opaque():
                    c = composite(c, Color(255, 255, 255))
                out.append((c, label))
            except Unresolved:
                pass
        res = out or [(Color(255, 255, 255), "Weiß")]
        self._bases_cache[variant.id] = res
        return res

    def _worst(self, fgs, bgs, variant, opacity=1.0, anc_bg=None):
        """Schlechtestes (und bestes) Verhältnis über alle Kandidaten. → (ratio, fg_hex, bg_hex, note, best)"""
        worst = None
        best = 0.0
        for bg, bn in bgs:
            bg_layers = [(bg, bn)] if bg.opaque() else [(composite(bg, base), (bn + " über " + bl).strip())
                                                         for base, bl in self._bases(variant, anc_bg)]
            for bgc, bnote in bg_layers:
                for fg, fn in fgs:
                    f = Color(fg.r, fg.g, fg.b, fg.a * opacity)
                    fgc = composite(f, bgc) if not f.opaque() else f
                    ratio = contrast(fgc, bgc)
                    best = max(best, ratio)
                    note = "; ".join(x for x in (fn, bnote) if x)
                    if worst is None or ratio < worst[0]:
                        worst = (ratio, fg.hex(), bgc.hex(), note)
        return worst + (best,)

    INHERITED_SLOTS = ("color", "bg", "font-size", "font-weight", "opacity", "content", "clip", "fill")

    def _sub_state_targets(self, context, key):
        ckey = (context, key)
        cached = self._sub_state_groups.get(ckey)
        if cached is not None:
            return cached
        groups = self.m.groups
        contexts = (context, "") if context else ("",)
        targets = tuple(
            (ctx, other)
            for other in sub_state_keys(key)
            for ctx in contexts
            if not (other == key and ctx == context) and (ctx, other) in groups
        )
        self._sub_state_groups[ckey] = targets
        return targets

    def _eff_with_base(self, context, key, v):
        """Effektive Werte eines Selektors. Ein Zustand (:hover, .active …) trifft auch alle Regeln seiner
        Teilzustände und des Grundzustands; je Eigenschaft gewinnt die Deklaration mit dem höchsten Rang
        (!important, Spezifität, Reihenfolge) wie in der Kaskade."""
        m = self.m
        base_eff = m.effective(context, key, v)
        eff = base_eff
        derived = []
        for ctx, other in self._sub_state_targets(context, key):
            inherited = m.effective(ctx, other, v)
            if not inherited:
                continue
            for slot in self.INHERITED_SLOTS:
                if slot in inherited and (eff is None or slot not in eff or inherited[slot]["rank"] > eff[slot]["rank"]):
                    if eff is None:
                        eff = {}
                    elif eff is base_eff:
                        eff = dict(eff)
                    eff[slot] = inherited[slot]
                    if slot not in derived:
                        derived.append(slot)
        return eff, derived

    def _ancestors(self, key):
        """Vorfahren laut Selektor-Kette (längste zuerst); Pseudo-Element → erzeugendes Element."""
        return selector_ancestors(key)

    def _ancestor_targets(self, context, key):
        ckey = (context, key)
        cached = self._anc_groups_cache.get(ckey)
        if cached is not None:
            return cached
        groups = self.m.groups
        contexts = (context, "") if context else ("",)
        targets = []
        for anc in selector_ancestors(key):
            for ctx in contexts:
                if (ctx, anc) in groups or self._sub_state_targets(ctx, anc):
                    targets.append((ctx, anc))
        res = tuple(targets)
        self._anc_groups_cache[ckey] = res
        return res

    def _ancestor_context(self, context, key, v):
        """→ dict(bg=[(Color, note)], bg_where, color=[(Color, note)], color_where) aus der Selektor-Kette."""
        res = {}
        for ctx, anc in self._ancestor_targets(context, key):
            eff, _ = self._eff_with_base(ctx, anc, v)
            if not eff:
                continue
            if "color" not in res and "color" in eff:
                try:
                    res["color"] = self.m.resolve(eff["color"]["value"], v, eff["color"]["local"])
                    res["color_where"] = "%s (%s)" % (anc[:60], eff["color"]["line"])
                except Unresolved:
                    pass
            if "bg" not in res and "bg" in eff:
                vals, kind = extract_bg_values(self.m.expand(eff["bg"]["value"], v, eff["bg"]["local"]))
                if kind in ("color", "gradient") and vals:
                    cands = []
                    try:
                        for bv in vals:
                            cands.extend(self.m.resolve(bv, v, eff["bg"]["local"], current=res.get("color")))
                    except Unresolved:
                        cands = []
                    cands = [(c if c.opaque() else composite(c, self._bases(v)[0][0]), "Fläche von %s" % anc[:50])
                             for c, n in cands if c.a > 0.05]
                    if cands:
                        res["bg"] = cands
                        res["bg_where"] = "%s (%s)" % (anc[:60], eff["bg"]["line"])
            if "bg" in res and "color" in res:
                return res
        return res

    # ── 1. Token-Prüfungen ──
    def check_tokens(self):
        pairs = []
        for fg in CORE_TEXT:
            for bg in CORE_SURFACES:
                pairs.append(("token-core", fg, bg, AA_NORMAL, "Text"))
        core = {(p[1], p[2]) for p in pairs}
        for fg, bg, target, why in CURATED_TEXT_PAIRS:
            pairs.append(("token-pair", fg, bg, target, why))
        for fg, bg, why in CURATED_UI_PAIRS:
            pairs.append(("token-ui", fg, bg, AA_UI, why))
        seen = {(p[1], p[2]) for p in pairs}
        # Namensschema: --x-fg/-ink/-text ↔ --x-bg (z. B. --fb-root-fg/--fb-root-bg)
        all_tokens = set()
        for v in self.m.variants:
            all_tokens.update(v.tokens.keys())
        for name in sorted(all_tokens):
            m = re.fullmatch(r"(--[\w-]+?)-(fg|ink|text)", name)
            if not m:
                continue
            stem = m.group(1)
            for bg in (stem + "-bg", stem + "-bg-top", stem + "-bg-bottom", stem + "-fill"):
                if bg in all_tokens and (name, bg) not in seen:
                    pairs.append(("token-pair", name, bg, AA_NORMAL, "Namensschema"))
                    seen.add((name, bg))
        for fg in EXT_TEXT:
            for bg in EXT_SURFACES:
                if (fg, bg) not in seen and (fg, bg) not in core:
                    pairs.append(("token-ext", fg, bg, AA_NORMAL, "Matrix"))
                    seen.add((fg, bg))
        for v in self.m.variants:
            for cat, fg, bg, target, why in pairs:
                where = "Token %s auf %s" % (fg, bg)
                if why == "Namensschema" and not (fg in v.tokens and bg in v.tokens):
                    continue
                try:
                    fgs = self.m.token(fg, v)
                    bgs = self.m.token(bg, v)
                except Unresolved as e:
                    if cat != "token-ext":
                        self.miss(cat, v, where, why, str(e))
                    continue
                w = self._worst(fgs, bgs, v)
                src = v.tokens.get(fg, ("", 0))[1]
                self.add(cat, v, w[1], w[2], w[0], target, where, why, w[3],
                         extra={"line": src, "token_fg": fg, "token_bg": bg})

    # ── 2. Regel-Paare ──
    def check_rules(self):
        m = self.m
        for (context, key), entries in m.groups.items():
            if SKIP_SELECTOR_RE.search(key):
                continue
            disabled = is_disabled(key)
            pseudo = bool(PSEUDO_EL_RE.search(key))
            for v in m.variants:
                if not any(e["info"].applies(v.theme, v.appearance) for e in entries):
                    continue
                eff, derived = self._eff_with_base(context, key, v)
                if not eff or ("color" not in eff and "bg" not in eff):
                    continue
                op = self._opacity(eff)
                if op <= 0.01:
                    continue   # ausgeblendeter Zustand (opacity: 0)
                if disabled:
                    self.exempt += 1
                    continue
                if not pseudo and self._listed(key, NO_TEXT_SELECTORS):
                    self.exempt += 1
                    continue
                anc = self._ancestor_context(context, key, v)
                if "color" in eff and "bg" in eff:
                    self._rule_pair(context, key, v, eff, derived, pseudo, anc, op)
                elif "bg" in eff:
                    self._rule_inherit(context, key, v, eff, pseudo, anc, op)
                elif "color" in eff:
                    self._rule_color_only(context, key, v, eff, pseudo, anc, op)

    def _opacity(self, eff):
        o = eff.get("opacity")
        if not o:
            return 1.0
        try:
            val = o["value"].strip()
            return float(val[:-1]) / 100 if val.endswith("%") else float(val)
        except ValueError:
            return 1.0

    def _target(self, eff, pseudo, key):
        if not pseudo and self._listed(key, ICON_ONLY_SELECTORS):
            return AA_UI, "reines Icon"
        if pseudo:
            content = (eff.get("content") or {}).get("value", "")
            if not re.search(r"[A-Za-zÀ-ÿ0-9]", content.replace("attr(", "")) or content.strip() in ('""', "''"):
                return AA_UI, "Grafik (Pseudo-Element)"
        px = font_px((eff.get("font-size") or {}).get("value"))
        wt = font_weight((eff.get("font-weight") or {}).get("value"))
        if px is not None and (px >= 24 or (px >= 18.66 and wt >= 700)):
            return AA_LARGE, "Großtext (%.0f px, %d)" % (px, wt)
        return AA_NORMAL, ""

    def _where(self, context, key, slot_info):
        loc = str(slot_info["line"])
        ctx = (" [%s]" % context) if context else ""
        return loc, key + ctx

    def _skip_text(self, eff):
        cval = (eff.get("color") or {}).get("value", "")
        clip = (eff.get("clip") or {}).get("value", "")
        fill = (eff.get("fill") or {}).get("value", "")
        return "text" in clip or cval.strip().lower() in ("transparent", "inherit") or fill.strip().lower() == "transparent"

    def _resolve_bg(self, v, eff, cur, cat, loc, what):
        bg_raw = self.m.expand(eff["bg"]["value"], v, eff["bg"]["local"])
        bg_vals, kind = extract_bg_values(bg_raw)
        if kind in ("none", "image") or not bg_vals:
            return None, kind
        if any(x.strip().lower() == "currentcolor" for x in bg_vals):
            return None, "currentcolor"   # Form in Schriftfarbe (Strich, Punkt) – kein Text auf Fläche
        if kind == "gradient" and self._labelled_at_bottom(what):
            bg_vals = bg_vals[-1:]
        bgs = []
        for bv in bg_vals:
            try:
                bgs.extend(self.m.resolve(bv, v, eff["bg"]["local"], current=cur))
            except Unresolved as e:
                self.miss(cat, v, loc, what, "Fläche: " + str(e))
                return None, "unresolved"
        bgs = [(c, n) for c, n in bgs if c.a > 0.001]
        return (bgs or None), kind

    def _labelled_at_bottom(self, what):
        key = what.split(" [", 1)[0]
        subject = subject_of(key)
        return not PSEUDO_EL_RE.search(key) and any(has_class(subject, c) for c in BOTTOM_LABEL_CLASSES)

    def _status_for(self, w, target, kind, extra_vermutet=False):
        # Verlauf: Text liegt evtl. nur auf dem hellen bzw. dunklen Teil → nur „vermutet“, wenn der beste Stopp reicht
        if kind == "gradient" and w[4] + 1e-9 >= target:
            return "vermutet"
        return "vermutet" if extra_vermutet else "verifiziert"

    def _rule_pair(self, context, key, v, eff, derived, pseudo, anc, op):
        if self._skip_text(eff):
            return
        loc, what = self._where(context, key, eff["color"] if "color" not in derived else eff["bg"])
        try:
            fgs = self.m.resolve(eff["color"]["value"], v, eff["color"]["local"])
        except Unresolved as e:
            self.miss("rule", v, loc, what, "Schrift: " + str(e))
            return
        bgs, kind = self._resolve_bg(v, eff, fgs, "rule", loc, what)
        if not bgs:
            return
        # Glanzverlauf: background-image über der Flächenfarbe (die Kurzschrift background setzt ihn zurück)
        image, gloss = eff.get("bg-image"), []
        if image and image["prop"] == "background-image" and GRADIENT_RE.search(image["value"]) and (
                eff["bg"]["prop"] != "background" or image["rank"] > eff["bg"]["rank"]):
            gloss = self._gloss(image["value"], v, image["local"], fgs[0][0])
            bgs = [(over(g, c), n) for c, n in bgs for g in gloss] or bgs
        target, tnote = self._target(eff, pseudo, key)
        w = self._worst(fgs, bgs, v, opacity=op, anc_bg=anc.get("bg"))
        translucent = any(not c.opaque() for c, _ in bgs)
        notes = [x for x in (tnote, ("Verlauf: bester Stopp %.2f" % w[4] if kind == "gradient" else ""),
                             ("Deckkraft %.2f" % op if op < 1 else ""),
                             ("mit Glanzverlauf" if gloss else ""),
                             ("vom Grundzustand: " + ", ".join(derived) if derived else ""),
                             ("Untergrund %s" % anc["bg_where"] if translucent and anc.get("bg") else ""), w[3]) if x]
        self.add("rule", v, w[1], w[2], w[0], target, loc, what, "; ".join(notes),
                 status=self._status_for(w, target, kind, bool(derived) or (translucent and not anc.get("bg"))),
                 extra={"line": eff["color"]["line"], "bg_line": eff["bg"]["line"], "key": key, "context": context})

    def _rule_inherit(self, context, key, v, eff, pseudo, anc, op):
        if pseudo or NON_TEXT_WORDS.search(key):
            return
        loc, what = self._where(context, key, eff["bg"])
        if anc.get("color"):
            fgs, src, cat, status = anc["color"], "Schrift von %s" % anc["color_where"], "rule", "verifiziert"
        else:
            if not COMPONENT_WORDS.search(key):
                return
            try:
                fgs = self.m.token("--raccoon-dark", v)
            except Unresolved:
                return
            src, cat, status = "geerbte Grundschrift --raccoon-dark angenommen", "rule-inherit", "vermutet"
        bgs, kind = self._resolve_bg(v, eff, fgs, cat, loc, what)
        if not bgs:
            return
        target, tnote = self._target(eff, False, key)
        w = self._worst(fgs, bgs, v, opacity=op, anc_bg=anc.get("bg"))
        status = self._status_for(w, target, kind, status == "vermutet")
        self.add(cat, v, w[1], w[2], w[0], target, loc, what,
                 "; ".join(x for x in (src, tnote, ("Verlauf: bester Stopp %.2f" % w[4] if kind == "gradient" else ""),
                                       ("Deckkraft %.2f" % op if op < 1 else ""), w[3]) if x),
                 status=status, extra={"line": eff["bg"]["line"], "key": key, "context": context})

    def _rule_color_only(self, context, key, v, eff, pseudo, anc, op):
        if self._skip_text(eff):
            return
        loc, what = self._where(context, key, eff["color"])
        target, tnote = self._target(eff, pseudo, key)
        try:
            fgs = self.m.resolve(eff["color"]["value"], v, eff["color"]["local"])
        except Unresolved as e:
            if anc.get("bg") or op < 1:
                self.miss("rule", v, loc, what, "Schrift: " + str(e))
            return
        if anc.get("bg"):
            w = self._worst(fgs, anc["bg"], v, opacity=op)
            self.add("rule", v, w[1], w[2], w[0], target, loc, what,
                     "; ".join(x for x in ("Fläche von %s" % anc["bg_where"], tnote,
                                           ("Deckkraft %.2f" % op if op < 1 else "")) if x),
                     status=self._status_for(w, target, "color"),
                     extra={"line": eff["color"]["line"], "key": key, "context": context})
        elif op < 1.0 and not pseudo and COMPONENT_WORDS.search(key):
            try:
                bgs = self.m.token("--surface-card", v)
            except Unresolved:
                return
            w = self._worst(fgs, bgs, v, opacity=op)
            self.add("rule-inherit", v, w[1], w[2], w[0], target, loc, what,
                     "; ".join(x for x in ("Deckkraft %.2f auf Karte angenommen" % op, tnote) if x),
                     status="vermutet", extra={"line": eff["opacity"]["line"], "key": key, "context": context})

    # ── 3. Status-Flächenfarben als Schrift ──
    def check_status_misuse(self):
        pat = re.compile(r"(?<![\w-])color\s*:\s*var\(\s*--status-(ok|warn|err)\s*[,)]")
        for node, anc in walk(self.m.tree):
            if node.type != "rule":
                continue
            for prop, value, imp, line in node.decls:
                if prop == "color" and re.match(r"var\(\s*--status-(ok|warn|err)\s*[,)]", value):
                    self.add("status-misuse", None, value, "", None, 0, str(line),
                             node.selector[:120], "Fläche/Rahmen-Token als Schriftfarbe – --status-*-text nutzen",
                             extra={"pass": False, "line": line})
        files = ["index.html", "app.js"] + sorted("js/" + f for f in os.listdir(os.path.join(ROOT, "js"))
                                                  if f.endswith(".js"))
        for rel in files:
            try:
                with open(os.path.join(ROOT, rel), encoding="utf8") as fh:
                    for i, line in enumerate(fh, 1):
                        for mm in pat.finditer(line):
                            self.add("status-misuse", None, mm.group(0), "", None, 0, "%s:%d" % (rel, i),
                                     line.strip()[:120], "Inline-Stil: --status-*-text nutzen",
                                     extra={"pass": False, "line": i})
            except OSError:
                pass
        for r in self.results:
            if r["category"] == "status-misuse":
                r["pass"] = False

    # ── 4. Fokusringe ──
    def check_focus(self):
        """Ein Fokus-Indikator gilt als sichtbar, wenn mindestens eine Schicht (outline, box-shadow, Rahmenfarbe)
        gegen ALLE angrenzenden Grundflächen ≥ 3:1 erreicht (WCAG 1.4.11). Gewertet wird die beste Schicht."""
        m = self.m
        for (context, key), entries in m.groups.items():
            if not FOCUS_RE.search(key) or ":not(:focus-visible)" in key:
                continue
            for v in m.variants:
                eff = m.effective(context, key, v)
                if not eff or not any(e["info"].applies(v.theme, v.appearance) for e in entries):
                    continue
                layers = []
                if "outline" in eff:
                    val = eff["outline"]["value"]
                    val = m.expand(val, v, eff["outline"]["local"])
                    if val.strip().lower() not in ("none", "0", "0px", "transparent"):
                        tok = extract_line_color(val) if eff["outline"]["prop"] == "outline" else val
                        if tok:
                            layers.append(("outline", tok, eff["outline"]))
                if "shadow" in eff:
                    for tok in extract_shadow_colors(m.expand(eff["shadow"]["value"], v, eff["shadow"]["local"])):
                        layers.append(("box-shadow", tok, eff["shadow"]))
                if "border" in eff:
                    val = eff["border"]["value"]
                    tok = val if eff["border"]["prop"].endswith("-color") else extract_line_color(val)
                    if tok and tok.strip().lower() not in ("transparent",):
                        layers.append(("Rahmen", tok, eff["border"]))
                if not layers:
                    continue
                loc = str(layers[0][2]["line"])
                cur = None
                if "color" in eff:
                    try:
                        cur = m.resolve(eff["color"]["value"], v, eff["color"]["local"])
                    except Unresolved:
                        cur = None
                anc = self._ancestor_context(context, key, v)
                if cur is None:
                    cur = anc.get("color")
                if cur is None:
                    try:
                        cur = m.token("--raccoon-dark", v)
                    except Unresolved:
                        cur = None
                surfaces = []
                if anc.get("bg"):
                    surfaces.append((anc["bg"], "Fläche " + anc["bg_where"]))
                for surf in ("--bg-base", "--surface-card"):
                    try:
                        surfaces.append((m.token(surf, v), surf))
                    except Unresolved:
                        pass
                best_layer = None
                for kind, tok, slot in layers:
                    try:
                        cands = m.resolve(tok, v, slot["local"], current=cur)
                    except Unresolved as e:
                        self.miss("focus", v, loc, key, "%s: %s" % (kind, e))
                        continue
                    worst_for_layer = None
                    for sc, sname in surfaces:
                        w = self._worst(cands, sc, v)
                        if worst_for_layer is None or w[0] < worst_for_layer[0]:
                            worst_for_layer = (w[0], w[1], w[2], "%s gegen %s" % (kind, sname))
                    if worst_for_layer and (best_layer is None or worst_for_layer[0] > best_layer[0]):
                        best_layer = worst_for_layer
                if best_layer:
                    self.add("focus", v, best_layer[1], best_layer[2], best_layer[0], AA_UI, loc,
                             key + ((" [%s]" % context) if context else ""),
                             "beste Schicht: " + best_layer[3] + "; Schichten: " + ", ".join(sorted({l[0] for l in layers})),
                             extra={"line": layers[0][2]["line"], "key": key})

    # ── 5. Aktiv-/Auswahl-Rahmen ──
    def check_ui_state(self):
        m = self.m
        for (context, key), entries in m.groups.items():
            if not UI_STATE_RE.search(key) or is_disabled(key) or PSEUDO_EL_RE.search(key):
                continue
            for v in m.variants:
                eff = m.effective(context, key, v)
                if not eff or "border" not in eff:
                    continue
                val = eff["border"]["value"]
                tok = val if eff["border"]["prop"].endswith("-color") else extract_line_color(val)
                if not tok or tok.strip().lower() in ("transparent", "currentcolor"):
                    continue
                loc = str(eff["border"]["line"])
                try:
                    cands = m.resolve(tok, v, eff["border"]["local"])
                    surf = m.token("--surface-card", v)
                except Unresolved as e:
                    self.miss("ui-state", v, loc, key, str(e))
                    continue
                w = self._worst(cands, surf, v)
                self.add("ui-state", v, w[1], w[2], w[0], AA_UI, loc, key, "Rahmen gegen Karte; " + w[3],
                         status="vermutet", extra={"line": eff["border"]["line"], "key": key})

    # ── 6. Deckkraft ──
    def _opacity_rules(self):
        """Regeln mit 0 < opacity < 1, die Schrift treffen können → {(Kontext, Selektor): Fundstelle}."""
        out = OrderedDict()
        for ck, entries in self.m.groups.items():
            key = ck[1]
            if is_disabled(key) or ACTIVE_RE.search(key):
                continue
            for e in entries:
                for prop, value, imp, line in e["decls"]:
                    if prop == "opacity" and 0.01 < opacity_value(value) < 0.999 and not self._graphic_pseudo(ck):
                        out.setdefault(ck, line)
        return out

    def _graphic_pseudo(self, ck):
        """Pseudo-Elemente ohne Buchstaben sind Grafik; Platzhalter prüft check_placeholders."""
        element = parse_compound(split_compounds(ck[1])[-1][1]).element
        if element in ("", "first-line", "first-letter"):
            return False
        if element not in ("before", "after"):
            return True
        eff, _ = self._eff_with_base(ck[0], ck[1], self.m.variants[0])
        content = ((eff or {}).get("content") or {}).get("value", "")
        return not re.search(r"[A-Za-zÀ-ÿ0-9]|attr\(", content)

    def _paint(self, value, v, local, current):
        """Farbkandidaten einer Deklaration; None, wenn sie den geerbten Wert stehen lässt."""
        low = value.strip().lower()
        if low in ("inherit", "unset", "revert", "revert-layer", "currentcolor"):
            return None
        try:
            return self.m.resolve(value, v, local, current)
        except Unresolved:
            return None

    def _fills(self, decl, v, local, color, bottom_label, clear=False):
        """Flächen-Kandidaten aus background/-color; [] ohne Fläche. clear: auch ganz durchsichtige behalten."""
        vals, kind = extract_bg_values(self.m.expand(decl["value"], v, local))
        if kind in ("none", "image") or any(x.strip().lower() == "currentcolor" for x in vals):
            return []
        if kind == "gradient" and bottom_label:
            vals = vals[-1:]
        out = []
        for val in vals:
            out.extend(self._paint(val, v, local, color) or [])
        return [(c, n) for c, n in out if clear or c.a > 0.001]

    def _gloss(self, value, v, local, color, height=0.3):
        """Glanzverlauf über der Flächenfarbe (background-image): durchscheinende Farbe an der Oberkante der
        Schrift. Bei anderen als senkrechten Verläufen alle durchscheinenden Stopps."""
        fallback = [c for c, _ in self._fills({"value": value}, v, local, color, False, clear=True)
                    if not c.opaque()]
        text = self.m.expand(value, v, local).strip()
        m = re.fullmatch(r"linear-gradient\((.*)\)", text, re.S)
        if not m or len(split_top_level(text)) > 1:
            return fallback
        args = [a.strip() for a in split_top_level(m.group(1))]
        if re.fullmatch(r"180deg|to\s+bottom", args[0]):
            args = args[1:]
        stops = []
        for arg in args:
            pos = re.search(r"\s+([\d.]+)%$", arg)
            paint = self._paint(arg[:pos.start()] if pos else arg, v, local, color)
            if not paint:
                return fallback
            stops.append((paint[0][0], float(pos.group(1)) / 100 if pos else None))
        if not stops or all(c.opaque() for c, _ in stops):
            return []
        known = [(i, p) for i, (_, p) in enumerate(stops) if p is not None]
        if not known or known[0][0] != 0:
            known.insert(0, (0, 0.0))
        if known[-1][0] != len(stops) - 1:
            known.append((len(stops) - 1, 1.0))
        pos = [0.0] * len(stops)
        for (i, a), (j, b) in zip(known, known[1:]):
            for k in range(i, j + 1):
                pos[k] = a + (b - a) * (k - i) / (j - i or 1)
        pos[known[0][0]] = known[0][1]
        if height <= pos[0]:
            return [stops[0][0]]
        for (c1, _), (c2, _), a, b in zip(stops, stops[1:], pos, pos[1:]):
            if a <= height <= b:
                f = (height - a) / (b - a) if b > a else 1.0
                alpha = c1.a + (c2.a - c1.a) * f
                if alpha <= 0:
                    return [TRANSPARENT]
                mix = [(x * c1.a * (1 - f) + y * c2.a * f) / alpha for x, y in ((c1.r, c2.r), (c1.g, c2.g), (c1.b, c2.b))]
                return [Color(mix[0], mix[1], mix[2], alpha)]
        return [stops[-1][0]]

    def _render(self, path, context, v, engine=""):
        """Wie der Browser von außen nach innen: → (Schrift-Kandidaten, [(Flächen, Deckkraft, Regel)], Schriftgrad,
        Gewicht, getroffene Regeln)."""
        m = self.m
        try:
            color = m.token("--raccoon-dark", v)   # Grundschrift von html/body
        except Unresolved:
            color = [(Color(0, 0, 0), "")]
        fill, size, weight, local, levels, matched = None, 16.0, 400, {}, [], set()
        for i, el in enumerate(path):
            rules = m.matching(path[: i + 1])
            matched.update(rules)
            best, own = m.cascade(rules, context, v)
            local = dict(local, **own)
            if el.element == "placeholder" and "color" not in best:
                if engine != "firefox":     # Chrome und Safari: Grau; Firefox behält die Feldfarbe
                    color = [(Color(117, 117, 117), "Browser-Grau")]
            elif el.tag in ("button", "input", "select", "textarea") and "color" not in best and not el.element:
                color = [(Color(255, 255, 255) if v.appearance == "dark" else Color(0, 0, 0), "Browser-Vorgabe")]
            elif "color" in best:
                color = self._paint(best["color"]["value"], v, local, color) or color
            if "svgfill" in best:
                fill = self._paint(best["svgfill"]["value"], v, local, color) or color
            if "font-size" in best:
                value = best["font-size"]["value"].strip()
                rel = re.fullmatch(r"([\d.]+)(em|%)", value)
                px = size * float(rel.group(1)) / (100 if rel.group(2) == "%" else 1) if rel else font_px(value)
                size = px or size
            if "font-weight" in best:
                weight = font_weight(best["font-weight"]["value"])
            bottom = bool(el.classes & frozenset(BOTTOM_LABEL_CLASSES))
            fills = []
            if "bg" in best:
                fills = self._fills(best["bg"], v, local, color, bottom)
            if "bg" not in best and el.tag in FIELD_TAGS and not el.element:
                fills = [(Color(59, 59, 59) if v.appearance == "dark" else Color(255, 255, 255), "Browser-Feld")]
            image = best.get("bg-image")
            if fills and image and image["prop"] == "background-image" and GRADIENT_RE.search(image["value"]):
                gloss = self._gloss(image["value"], v, local, color)
                fills = [(over(g, c), n) for c, n in fills for g in gloss] or fills
            if el.shape:
                shape_rules = m.matching(path[: i + 1] + [el.shape])
                matched.update(shape_rules)
                shape, _ = m.cascade(shape_rules, context, v)
                if "svgfill" in shape:
                    alpha = opacity_value(shape["fill-opacity"]["value"]) if "fill-opacity" in shape else 1.0
                    paint = self._paint(shape["svgfill"]["value"], v, local, color) or []
                    fills = [(fade(c, alpha), n) for c, n in paint]
            op = best.get("opacity")
            alpha = opacity_value(op["value"]) if op else 1.0
            if el.element == "placeholder" and not op and engine == "firefox":
                alpha = 0.54    # Firefox blendet Platzhalter ohne opacity: 1 ab
            levels.append((fills or [(TRANSPARENT, "")], alpha, (op["group"], op["line"]) if op else None))
        if path[-1].tag in ("text", "tspan") and fill:
            color = fill
        return color, levels, size, weight, matched

    def _compose(self, fgs, levels, v):
        """Schlechtestes Verhältnis mit Gruppen-Deckkraft: Schrift- und Flächenpixel getrennt nach außen mischen."""
        worst = None
        bases = self._bases(v)
        for fg, fn in fgs:
            for fills in itertools.islice(itertools.product(*[lv[0] for lv in levels]), 48):
                text, back = fg, TRANSPARENT
                for (bg, _), (_, opacity, _) in zip(reversed(fills), reversed(levels)):
                    text, back = fade(over(text, bg), opacity), fade(over(back, bg), opacity)
                for base, name in bases:
                    f, b = over(text, base), over(back, base)
                    ratio = contrast(f, b)
                    if worst is None or ratio < worst[0]:
                        worst = (ratio, f.hex(), b.hex(), "; ".join(x for x in (fn, "Seite: " + name) if x))
        return worst

    def _check_case(self, path, context, v, targets):
        """→ (Ergebnis, Schriftgrad-Ziel) oder None, wenn in diesem Zustand nichts abgeschwächt ist."""
        color, levels, size, weight, _ = self._render(path, context, v)
        faded = [lv[2] for lv in levels if lv[1] < 0.999 and lv[2] and lv[2][0] in targets]
        if not faded:
            return None
        large = size >= 24 or (size >= 18.66 and weight >= 700)
        if self._listed(" ".join("." + c for c in sorted(path[-1].classes)) or "*", ICON_ONLY_SELECTORS):
            target = AA_UI
        else:
            target = AA_LARGE if large else AA_NORMAL
        worst = self._compose(color, levels, v)
        return worst, target, faded[-1], min(lv[1] for lv in levels)

    def check_opacity(self):
        rules = self._opacity_rules()
        targets = {ck for ck in rules if not self._listed(ck[1], OPACITY_EXEMPT)}
        covered, worst = set(), OrderedDict()
        for template in OPACITY_TEXT_CASES:
            for case in expand_braces(template):
                path = parse_path(case)
                matched = set()
                for i, el in enumerate(path):
                    matched.update(self.m.matching(path[: i + 1]))
                    if el.shape:
                        matched.update(self.m.matching(path[: i + 1] + [el.shape]))
                if not matched & targets:
                    continue
                self.used_exceptions.add(template)
                covered |= matched & targets
                for context in [""] + sorted({c for c, _ in matched if c}):
                    for v in self.m.variants:
                        found = self._check_case(path, context, v, targets)
                        if not found:
                            continue
                        (ratio, _, _, _), target, (ck, _), _ = found
                        old = worst.get((v.id, ck))
                        if old is None or ratio - target < old[0]:
                            worst[(v.id, ck)] = (ratio - target, v, found, case)
        for _, v, found, case in worst.values():
            (ratio, fg, bg, note), target, (ck, line), opacity = found
            self.add("opacity", v, fg, bg, ratio, target, str(line), ck[1] + ((" [%s]" % ck[0]) if ck[0] else ""),
                     "Deckkraft %.2f; %s; Fall: %s" % (opacity, note, case), extra={"line": line, "key": ck[1]})
        # Dasselbe als Attribut im SVG-Markup: Das sieht keine CSS-Regel
        for where, value, content in faded_svg_texts(self.markup):
            # Der Wert gehört zum Fingerprint: Zwei gleiche Vorlagen dürfen sich in der Baseline nicht verdecken
            self.add("opacity", None, "", "", None, 0, str(where), "SVG-Text %s (Deckkraft %g)" % (content, value),
                     "opacity=%.2f am <text>: Schriftfarbe statt Deckkraft verwenden" % value,
                     extra={"pass": False, "line": where})
        for ck, line in rules.items():
            if ck in targets and ck not in covered:
                self.add("opacity", None, "", "", None, 0, str(line), ck[1] + ((" [%s]" % ck[0]) if ck[0] else ""),
                         "Deckkraft < 1 ohne Einordnung: lieber Farbe (--text-muted) statt opacity, sonst in "
                         "OPACITY_TEXT_CASES oder OPACITY_EXEMPT eintragen", extra={"pass": False, "line": line})

    # ── 7. Platzhalter ──
    def check_placeholders(self):
        """Ohne eigene ::placeholder-Regel gilt Browser-Grau, ohne opacity: 1 blendet Firefox zusätzlich ab."""
        for path, where in placeholder_fields(self.markup):
            field = path[-1]
            full = path + [field._replace(element="placeholder")]
            name = "#" + min(field.ids) if field.ids else ".".join([field.tag] + sorted(field.classes))
            for v in self.m.variants:
                results = []
                for engine, label in (("", ""), ("firefox", "; in Firefox")):
                    color, levels, size, weight, _ = self._render(full, "", v, engine)
                    results.append((self._compose(color, levels, v), size, weight, label))
                (ratio, fg, bg, note), size, weight, label = min(results, key=lambda r: r[0][0])
                target = AA_LARGE if size >= 24 or (size >= 18.66 and weight >= 700) else AA_NORMAL
                best, _ = self.m.cascade(self.m.matching(full), "", v)
                loc = best["color"]["line"] if "color" in best else where
                self.add("placeholder", v, fg, bg, ratio, target, str(loc), name, note + label, extra={"line": loc})

    # ── 8. Schrift und Fläche aus verschiedenen Klassen ──
    def _class_rules(self):
        """Regeln mit Schrift oder Fläche je Klasse des gestalteten Elements."""
        index = defaultdict(list)
        for ck, entries in self.m.groups.items():
            key = ck[1]
            if is_disabled(key) or ACTIVE_RE.search(key):
                continue
            props = {d[0] for e in entries for d in e["decls"]}
            kinds = (bool(props & {"color"}), bool(props & {"background", "background-color"}))
            if not any(kinds):
                continue
            parts = parse_selector(key)
            if not parts or parts[-1][1].element or parts[-1][1].never:
                continue
            chain = [witness(c) for _, c in parts[:-1]]
            for subject in subject_variants(parts[-1][1]):
                for cls in subject.classes:
                    index[cls].append((ck, subject, chain, kinds))
        return index

    def check_composite(self):
        """Bekommt ein Element Schrift und Fläche aus verschiedenen Klassen (.btn-tool + .tv-bar-btn), sieht die
        Regelprüfung das Paar nie. Die Kombinationen stammen aus dem Markup, die Zustände aus den Schriftregeln."""
        index, worst, seen = self._class_rules(), OrderedDict(), set()
        for combo in sorted(class_combos(self.markup), key=sorted):
            # Kandidaten teilen mit dem Element eine echte Klasse; weitere dürfen nur Zustände sein
            rules = [r for cls in sorted(combo) if not MARKUP_STATE_RE.match(cls) for r in index.get(cls, ())
                     if all(MARKUP_STATE_RE.match(c) for c in r[1].classes - combo)]
            if not any(r[3][1] for r in rules):
                continue
            for ck, subject, chain, kinds in rules:
                if not kinds[0] or kinds[1]:
                    continue
                # Wo das Element steht, verraten nur Regeln seiner eigenen Klasse, nicht die der Basisklasse
                own = {c for c in subject.classes & combo if not MARKUP_STATE_RE.match(c)}
                leaf = subject._replace(classes=subject.classes | combo)
                paths = [chain + [leaf]]
                for other in rules:
                    if other[2] and other[2] != chain and own & other[1].classes:
                        paths.append(other[2] + chain + [leaf])
                signature = (ck, leaf, tuple(tuple(x) for x in paths))
                if signature in seen:
                    continue
                seen.add(signature)
                for context in sorted({"", ck[0]}):
                    for v in self.m.variants:
                        found = None
                        for path in paths:
                            best, _ = self.m.cascade(self.m.matching(path), context, v)
                            fg, bg = best.get("color"), best.get("bg")
                            if not fg or not bg or fg["group"] == bg["group"]:
                                found = None
                                break
                            color, levels, size, weight, _ = self._render(path, context, v)
                            if all(c.a == 0 for c, _ in levels[-1][0]):
                                found = None
                                break
                            result = self._compose(color, levels, v)
                            large = size >= 24 or (size >= 18.66 and weight >= 700)
                            target = AA_LARGE if large else AA_NORMAL
                            if self._listed(fg["group"][1], ICON_ONLY_SELECTORS):
                                target = AA_UI
                            if result[0] + 1e-9 >= target:
                                found = None
                                break
                            if found is None or result[0] > found[0][0]:
                                found = (result, target, fg, bg)
                        if not found:
                            continue
                        result, target, fg, bg = found
                        key = (v.id, fg["group"], bg["group"])
                        if key not in worst or result[0] - target < worst[key][0]:
                            worst[key] = (result[0] - target, v, result, target, fg, bg, combo)
        for _, v, (ratio, fg_hex, bg_hex, note), target, fg, bg, combo in worst.values():
            self.add("composite", v, fg_hex, bg_hex, ratio, target, str(fg["line"]),
                     "%s auf %s" % (fg["group"][1], bg["group"][1]),
                     "Element mit .%s; %s" % (".".join(sorted(combo)), note), extra={"line": fg["line"]})

    # ── 9. Fokus, den eine andere Regel überschreibt ──
    def _subjects(self, key):
        """(Element, Vorfahren) je Alternative des gestalteten Elements."""
        parts = parse_selector(key)
        if not parts or parts[-1][1].element or parts[-1][1].never:
            return []
        chain = [witness(c) for _, c in parts[:-1]]
        return [(subject, chain) for subject in subject_variants(parts[-1][1])]

    def check_focus_lost(self):
        """outline: none mit Ersatz (Rahmen, Schatten …) reicht nicht, wenn eine spezifischere Regel genau diesen
        Ersatz wieder überschreibt. Verglichen wird das Element mit und ohne Fokus."""
        focus, others = [], defaultdict(list)
        for ck, entries in self.m.groups.items():
            key = ck[1]
            if ck[0] or is_disabled(key):
                continue
            decls = [d for e in entries for d in e["decls"]]
            slots = {self.m._PROP_TO_SLOT.get(d[0]) for d in decls}
            if FOCUS_RE.search(key) and ":not(:focus-visible)" not in key:
                if any(d[0] == "outline" and re.match(r"(none|0)\b", d[1].strip()) for d in decls):
                    focus += [(ck, subject, chain, slots) for subject, chain in self._subjects(key) if subject.classes]
            elif not INTERACTION_RE.search(key) and slots & set(FOCUS_CUES):
                for subject, chain in self._subjects(key):
                    for cls in subject.classes:
                        others[cls].append((ck, subject, chain, slots))
        combos, found, seen = class_combos(self.markup), OrderedDict(), set()
        for ck, subject, chain, slots in focus:
            override = [r for cls in sorted(subject.classes) for r in others.get(cls, ())]
            override += [r for combo in combos if subject.classes <= combo
                         for cls in sorted(combo - subject.classes) if not MARKUP_STATE_RE.match(cls)
                         for r in others.get(cls, ())]
            for other_ck, other, other_chain, other_slots in override:
                classes = subject.classes | other.classes
                if not slots & other_slots & set(FOCUS_CUES) or other_ck == ck:
                    continue
                if not (other.classes <= subject.classes or any(classes <= combo for combo in combos)):
                    continue
                leaf = Element(subject.tag or other.tag, subject.ids | other.ids, classes,
                               subject.attrs | other.attrs, subject.states | other.states, "", None)
                idle = other_chain + chain + [leaf._replace(states=other.states - {"focus", "focus-visible"})]
                focused = other_chain + chain + [leaf._replace(states=leaf.states | {"focus", "focus-visible"})]
                signature = (ck, other_ck, tuple(focused))
                if signature in seen:
                    continue
                seen.add(signature)
                rules_idle, rules_focused = self.m.matching(idle), self.m.matching(focused)
                for v in self.m.variants:
                    before, local_before = self.m.cascade(rules_idle, "", v)
                    after, local_after = self.m.cascade(rules_focused, "", v)

                    def value(best, local, slot):
                        d = best.get(slot)
                        return self.m.expand(d["value"], v, local).strip() if d else ""

                    outline = value(after, local_after, "outline").lower()
                    if not outline or not re.match(r"(none|0)\b", outline):
                        continue
                    if any(value(before, local_before, c) != value(after, local_after, c) for c in FOCUS_CUES):
                        continue
                    lost = [after[c] for c in FOCUS_CUES if c in slots and c in after and after[c]["group"] != ck]
                    line = lost[0]["line"] if lost else "css"
                    name = lost[0]["group"][1] if lost else other_ck[1]
                    found.setdefault((v.id, ck[1], name), (v, line, "%s überschrieben von %s" % (ck[1], name)))
        for v, line, what in found.values():
            self.add("focus-lost", v, "", "", None, 0, str(line), what,
                     "Fokus ändert nichts Sichtbares: Ersatz für outline: none hat zu geringen Vorrang",
                     extra={"pass": False, "line": line})

    def run(self, categories, complete=True):
        """complete: alle Stylesheets und Theme-Varianten – nur dann sind ungenutzte Ausnahmen aussagekräftig."""
        if any(c.startswith("token") for c in categories):
            self.check_tokens()
        if "rule" in categories or "rule-inherit" in categories:
            self.check_rules()
        if "status-misuse" in categories:
            self.check_status_misuse()
        if "focus" in categories:
            self.check_focus()
        if "ui-state" in categories:
            self.check_ui_state()
        if "opacity" in categories:
            self.check_opacity()
        if "placeholder" in categories:
            self.check_placeholders()
        if "composite" in categories:
            self.check_composite()
        if "focus-lost" in categories:
            self.check_focus_lost()
        self.results = [r for r in self.results if r["category"] in categories]
        self.unresolved = [u for u in self.unresolved if u["category"] in categories]
        if complete:
            self.stale_exceptions = ["%s: %s" % (name, entry) for name, entries, category in EXCEPTION_LISTS
                                     if category in categories for entry in entries if entry not in self.used_exceptions]


# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Ausgabe
# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════

def fingerprint(r):
    # Ohne Zeilennummer, damit Änderungen weiter oben die Baseline nicht entwerten
    where = re.sub(r":\d+(?=\s|$)", "", r["where"])
    return "%s|%s|%s|%s" % (r["category"], r["variant"], where, r["what"])


def print_tokens(model, variants):
    names = ["--bg-base", "--surface-card", "--surface-warm", "--raccoon-dark", "--raccoon-muted",
             "--status-ok-text", "--status-warn-text", "--status-err-text", "--btn-primary-bg", "--btn-primary-fg"]
    print("Variante".ljust(26) + "".join(n.replace("--", "")[:13].ljust(14) for n in names))
    for v in variants:
        row = v.label.ljust(26)
        for n in names:
            try:
                row += model.token(n, v)[0][0].hex().ljust(14)
            except Unresolved:
                row += "?".ljust(14)
        print(row)


def main():
    ap = argparse.ArgumentParser(description="WCAG-Kontrastprüfung für alle Lauscher-Themes (css/*.css)")
    ap.add_argument("--css", type=Path, help="eine einzelne CSS-Datei statt der Kaskade aus index.html prüfen")
    ap.add_argument("--theme", help="nur diese Themes (Komma-Liste)")
    ap.add_argument("--appearance", choices=["light", "dark"], help="nur hell oder dunkel")
    ap.add_argument("--category", help="Kategorien (Komma-Liste): " + ", ".join(ALL_CATEGORIES))
    ap.add_argument("--by", choices=["theme", "rule"], default="theme", help="Gruppierung der Fehlerliste")
    ap.add_argument("--hints", action="store_true", help="auch Hinweis-Kategorien ausführlich ausgeben")
    ap.add_argument("--strict", action="store_true", help="Hinweise zählen für den Exit-Code mit")
    ap.add_argument("--report", action="store_true", help="immer Exit-Code 0")
    ap.add_argument("--json", action="store_true", help="Ergebnis als JSON auf stdout")
    ap.add_argument("--tokens", action="store_true", help="aufgelöste Kern-Tokens je Variante zeigen")
    ap.add_argument("--unresolved", action="store_true", help="nicht auflösbare Werte vollständig auflisten")
    ap.add_argument("--limit", type=int, default=40, help="max. Zeilen je Gruppe in der Textausgabe (0 = alle)")
    ap.add_argument("--baseline", help="bekannte Befunde (JSON aus --write-baseline) nicht als Fehler werten")
    ap.add_argument("--write-baseline", help="aktuelle Fehler als Baseline-JSON schreiben")
    args = ap.parse_args()

    paths = [args.css] if args.css else stylesheet_paths(Path(ROOT))
    themes, dark_only = read_theme_lists()
    model = Model(paths, themes, dark_only)
    if args.theme:
        wanted = {t.strip() for t in args.theme.split(",")}
        unknown = wanted - set(themes)
        if unknown:
            ap.error("unbekannte Themes: " + ", ".join(sorted(unknown)))
        model.variants = [v for v in model.variants if v.theme in wanted]
    if args.appearance:
        model.variants = [v for v in model.variants if v.appearance == args.appearance]

    if args.tokens:
        print_tokens(model, model.variants)
        return 0

    categories = ALL_CATEGORIES if not args.category else [c.strip() for c in args.category.split(",")]
    bad = [c for c in categories if c not in ALL_CATEGORIES]
    if bad:
        ap.error("unbekannte Kategorien: " + ", ".join(bad))
    checker = Checker(model, args)
    checker.markup = [] if args.css else markup_sources()
    checker.run(categories, complete=not (args.css or args.theme or args.appearance))

    hard = set(HARD_CATEGORIES) | (set(SOFT_CATEGORIES) if args.strict else set())
    baseline = set()
    if args.baseline:
        with open(args.baseline, encoding="utf8") as fh:
            baseline = set(json.load(fh).get("fingerprints", []))
    failures = [r for r in checker.results if not r["pass"]]
    for r in failures:
        r["baseline"] = fingerprint(r) in baseline
    counted = [r for r in failures if r["category"] in hard and not r["baseline"]]
    # Baseline-Einträge, die nicht mehr auftreten (behoben) – Baseline dann neu schreiben, damit sie nicht wiederkommen
    current_hard = {fingerprint(r) for r in failures if r["category"] in hard}
    args.baseline_stale = sorted(baseline - current_hard)

    if args.write_baseline:
        with open(args.write_baseline, "w", encoding="utf8") as fh:
            json.dump({"fingerprints": sorted({fingerprint(r) for r in failures if r["category"] in hard})},
                      fh, ensure_ascii=False, indent=1)

    if args.json:
        out = {
            "css": ", ".join(model.sources),
            "variants": [v.label for v in model.variants],
            "categories": categories,
            "summary": summarize(checker, model, hard),
            "failures": failures,
            "unresolved": checker.unresolved,
            "exempt_disabled": checker.exempt,
            "stale_exceptions": checker.stale_exceptions,
            "checked": len(checker.results),
            "baseline": {
                "file": args.baseline,
                "new": len(counted),
                "known": sum(1 for r in failures if r["baseline"]),
                "stale": args.baseline_stale,
            } if args.baseline else None,
        }
        json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
        print()
    else:
        print_text(checker, model, args, hard, failures)

    if args.report:
        return 0
    return 1 if counted or checker.stale_exceptions else 0


def summarize(checker, model, hard):
    counts = defaultdict(lambda: [0, 0])
    for r in checker.results:
        c = counts[(r["variant"], r["category"])]
        c[0] += 1
        if not r["pass"]:
            c[1] += 1
    summ = OrderedDict()
    for v in model.variants:
        row = OrderedDict()
        for cat in ALL_CATEGORIES:
            c = counts.get((v.label, cat))
            if c:
                row[cat] = {"checked": c[0], "failed": c[1]}
        summ[v.label] = row
    for cat in ALL_CATEGORIES:
        c = counts.get(("alle", cat))
        if c:
            summ.setdefault("alle", OrderedDict())[cat] = {"checked": c[0], "failed": c[1]}
    return summ


def print_text(checker, model, args, hard, failures):
    limit = args.limit or 10 ** 9
    cats = [c for c in ALL_CATEGORIES if any(r["category"] == c for r in checker.results)]
    print("WCAG-2.1-AA-Kontrast • %s • %d Varianten • %d Paare geprüft (%d deaktivierte Zustände ausgenommen)"
          % (", ".join(model.sources), len(model.variants), len(checker.results), checker.exempt))
    print()
    short = {"token-core": "core", "token-pair": "paar", "token-ui": "ui", "token-ext": "ext*", "rule": "regel",
             "rule-inherit": "erbt*", "status-misuse": "status", "focus": "fokus", "ui-state": "aktiv*",
             "opacity": "deckkraft", "placeholder": "platzh.", "composite": "klassen",
             "focus-lost": "fokus weg"}
    header = "Variante".ljust(24) + "".join(short[c].rjust(13) for c in cats)
    print(header)
    print("-" * len(header))
    for v in model.variants:
        line = v.label.ljust(24)
        for c in cats:
            rs = [r for r in checker.results if r["category"] == c and r["variant"] == v.label]
            if not rs:
                line += "—".rjust(13)
                continue
            f = sum(1 for r in rs if not r["pass"])
            cell = ("%d/%d" % (len(rs) - f, len(rs))) + ("" if f == 0 else " ✗")
            line += cell.rjust(13)
        print(line)
    for cat in ALL_CATEGORIES:
        glob = [r for r in checker.results if r["variant"] == "alle" and r["category"] == cat]
        if glob:
            print("%s %d Stelle(n) unabhängig vom Theme" % ((short[cat] + " (global):").ljust(24), len(glob)))
    print("(bestanden/geprüft; * = Hinweis-Kategorie, zählt nur mit --strict)")
    print()

    shown = [r for r in failures if r["category"] in hard or args.hints]
    hidden = len(failures) - len(shown)
    if not shown:
        print("Keine Fehler in den Pflicht-Kategorien." + (" (%d Hinweise – mit --hints anzeigen)" % hidden if hidden else ""))
    elif args.by == "theme":
        by_var = OrderedDict()
        for r in shown:
            by_var.setdefault(r["variant"], []).append(r)
        for var, rs in by_var.items():
            print("━━ %s – %d Verstoß/Verstöße" % (var, len(rs)))
            for cat in ALL_CATEGORIES:
                group = sorted((r for r in rs if r["category"] == cat), key=lambda r: (r["ratio"] or 0))
                if not group:
                    continue
                print("  ▸ %s (%s)" % (CATEGORY_LABELS[cat], cat))
                for r in group[:limit]:
                    print("    " + fmt_row(r))
                if len(group) > limit:
                    print("    … %d weitere (--limit 0 zeigt alle)" % (len(group) - limit))
            print()
    else:
        by_rule = OrderedDict()
        for r in shown:
            by_rule.setdefault((r["category"], r["where"], r["what"]), []).append(r)
        items = sorted(by_rule.items(), key=lambda kv: (ALL_CATEGORIES.index(kv[0][0]), min((x["ratio"] or 0) for x in kv[1])))
        cur = None
        n = 0
        for (cat, where, what), rs in items:
            if cat != cur:
                print("▸ %s (%s)" % (CATEGORY_LABELS[cat], cat))
                cur, n = cat, 0
            n += 1
            if n > limit:
                if n == limit + 1:
                    print("    … weitere (--limit 0 zeigt alle)")
                continue
            worst = min(rs, key=lambda x: (x["ratio"] or 0))
            vars_ = ", ".join("%s %.2f" % (x["variant"], x["ratio"]) if x["ratio"] is not None else x["variant"] for x in rs)
            print("  %s  %s" % (where, what[:110]))
            if worst["ratio"] is not None:
                print("      schlechtester Fall %.2f:1 < %.1f  %s auf %s  %s" % (worst["ratio"], worst["target"], worst["fg"],
                                                                                worst["bg"], worst["note"][:90]))
            else:
                print("      " + worst["note"])
            print("      Varianten: " + vars_[:400])
        print()
    if hidden and shown:
        print("(%d Hinweise ausgeblendet – mit --hints anzeigen)" % hidden)

    if checker.unresolved:
        print("Nicht auflösbar: %d Stellen" % len(checker.unresolved))
        uniq = OrderedDict()
        for u in checker.unresolved:
            uniq.setdefault((u["category"], u["where"], u["what"], u["reason"]), []).append(u["variant"])
        rows = list(uniq.items())
        for (cat, where, what, reason), vars_ in rows[: (10 ** 9 if args.unresolved else 15)]:
            print("  [%s] %s %s – %s (%d Varianten)" % (cat, where, what[:70], reason[:80], len(vars_)))
        if len(rows) > 15 and not args.unresolved:
            print("  … %d weitere (--unresolved zeigt alle)" % (len(rows) - 15))
    counted = [r for r in failures if r["category"] in hard and not r.get("baseline")]
    print()
    print("Ergebnis: %d Fehler in Pflicht-Kategorien%s, %d Hinweise, %d nicht auflösbar."
          % (len(counted), (" (+%d aus Baseline)" % sum(1 for r in failures if r.get("baseline"))) if args.baseline else "",
             sum(1 for r in failures if r["category"] not in hard), len(checker.unresolved)))
    if args.baseline and args.baseline_stale:
        print("Baseline: %d Einträge treten nicht mehr auf – neu schreiben mit --write-baseline %s"
              % (len(args.baseline_stale), args.baseline))
    if checker.stale_exceptions:
        print("Veraltete Ausnahmen (bitte entfernen): " + "; ".join(checker.stale_exceptions))


def fmt_row(r):
    if r["ratio"] is None:
        return "%s  %s – %s" % (r["where"], r["what"][:100], r["note"])
    return "%5.2f:1 < %.1f  %s auf %s  %s  %s%s" % (
        r["ratio"], r["target"], r["fg"], r["bg"], r["where"], r["what"][:90],
        ("  (" + r["note"][:90] + ")") if r["note"] else "")


if __name__ == "__main__":
    sys.exit(main())
