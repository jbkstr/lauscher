#!/usr/bin/env python3
"""
Lauscher • Automatisierter Store-Grafik-Generator (App Store & Google Play, DE & EN)

Rendert pixelgenaue Store-Karten und Feature-Grafiken aus der lokalen
Screenshot-Datenbank (`screenshots/`) mit Google Chrome via CDP – ganz ohne
npm, Playwright oder externe Bildbearbeitungs-Bibliotheken.

Verwendet die echten Lauscher-Schriften (`LauscherDisplay-Bold.woff2`,
`LauscherSans-*.woff2`), das Original-App-Icon und echte Screenshots aus
`scripts/capture-screenshots.py`.

Formate:
  iphone   App Store iPhone 6.7"    (1290 × 2796 px, 7 Karten)
  ipad     App Store iPad 13"       (2064 × 2752 px, 7 Karten)
  play     Google Play Smartphone   (1080 × 1920 px, 7 Karten)
  feature  Google Play Feature      (1024 ×  500 px, 1 Banner)

Aufruf:
  python3 scripts/build-store-graphics.py
  python3 scripts/build-store-graphics.py --langs de,en --formats iphone,ipad,play,feature
  python3 scripts/build-store-graphics.py --screenshots screenshots --out docs/store-assets
"""

from __future__ import annotations

import argparse
import base64
import html
import importlib.util
import json
import shutil
import subprocess
import tempfile
import time
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent

_spec = importlib.util.spec_from_file_location("capture_screenshots", HERE / "capture-screenshots.py")
capture = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(capture)


FORMATS = {
    "iphone": {
        "label_de": "App Store · iPhone 6,7″",
        "label_en": "App Store · iPhone 6.7″",
        "width": 1290,
        "height": 2796,
        "kind": "vertical",
        "device": "phone",
        "source_platforms": ["app"],
    },
    "ipad": {
        "label_de": "App Store · iPad 13″",
        "label_en": "App Store · iPad 13″",
        "width": 2064,
        "height": 2752,
        "kind": "vertical",
        "device": "tablet",
        "source_platforms": ["ipad", "app"],
    },
    "play": {
        "label_de": "Google Play · Smartphone",
        "label_en": "Google Play · Phone",
        "width": 1080,
        "height": 1920,
        "kind": "vertical",
        "device": "phone",
        "source_platforms": ["app"],
    },
    "feature": {
        "label_de": "Google Play · Feature-Grafik",
        "label_en": "Google Play · Feature Graphic",
        "width": 1024,
        "height": 500,
        "kind": "banner",
        "device": "banner",
        "source_platforms": ["app"],
    },
}


CARDS = [
    {
        "id": "01",
        "slug": "hero_sounds_like_music",
        "primary_shot": "01",
        "secondary_shot": "18",
        "dark": False,
        "bg": "linear-gradient(160deg, #FAF7F2 0%, #EDF6F0 52%, #D7EDE0 100%)",
        "glow": "radial-gradient(circle at 82% 22%, rgba(46, 111, 78, 0.16), transparent 55%)",
        "ink": "#25293E",
        "muted": "#4F556D",
        "accent": "#2E6F4E",
        "accent_soft": "#DFF2E7",
        "badge_de": "GEHÖRBILDUNG & MUSIKTHEORIE",
        "badge_en": "EAR TRAINING & MUSIC THEORY",
        "headline_de": "Gehörbildung, die wie Musik klingt",
        "headline_en": "Ear training that sounds like music",
        "sub_de": "Tagesrunde, 7 echte Instrumente und persönliche Lernerfolge – ohne Druck, 100 % lokal.",
        "sub_en": "Daily rounds, 7 sampled instruments, and real musical progress — zero pressure, 100% local.",
        "chips_de": ["Tagesrunde", "7 echte Instrumente", "Kein Login"],
        "chips_en": ["Daily Round", "7 Real Instruments", "No Account"],
    },
    {
        "id": "02",
        "slug": "dictation_and_understanding",
        "primary_shot": "23",
        "secondary_shot": "27",
        "dark": False,
        "bg": "linear-gradient(160deg, #F8F6FB 0%, #EEEAF7 54%, #DFD8F2 100%)",
        "glow": "radial-gradient(circle at 18% 20%, rgba(74, 59, 140, 0.14), transparent 52%)",
        "ink": "#262442",
        "muted": "#535071",
        "accent": "#4A3B8C",
        "accent_soft": "#E6E0F8",
        "badge_de": "NOTEN, DIKTATE & VERSTEHEN",
        "badge_en": "STAFF, DICTATION & THEORY",
        "headline_de": "Hören, notieren und wirklich verstehen",
        "headline_en": "Hear, write down, and truly understand",
        "sub_de": "Freie Melodie-, Rhythmus- und Mehrstimmen-Diktate samt „Warum?“-Wissensbrücke direkt aus der Übung.",
        "sub_en": "Free melody, rhythm, and multi-voice dictations with a direct “Why?” theory bridge from every exercise.",
        "chips_de": ["Noten-Editor", "Takt-Prüfung", "„Warum?“-Brücke"],
        "chips_en": ["Staff Editor", "Per-Bar Check", "“Why?” Bridge"],
    },
    {
        "id": "03",
        "slug": "guitar_bass_tablature",
        "primary_shot": "10",
        "secondary_shot": "21",
        "dark": False,
        "bg": "linear-gradient(160deg, #FDF7F2 0%, #F9EBDF 52%, #F4D8C2 100%)",
        "glow": "radial-gradient(circle at 80% 26%, rgba(156, 74, 26, 0.16), transparent 54%)",
        "ink": "#2F2623",
        "muted": "#615048",
        "accent": "#9C4A1A",
        "accent_soft": "#FBE3D1",
        "badge_de": "GITARRE, BASS & TABULATUR",
        "badge_en": "GUITAR, BASS & TABLATURE",
        "headline_de": "Tabs hören, greifen und vergleichen",
        "headline_en": "Hear, fret, and master tabs",
        "sub_de": "Griffbrett „Als Tab“ mit Spiel-Marker, 6 Tabulatur-Übungen und echter A/B-Hörvergleich nach Fehlern.",
        "sub_en": "Live “As Tab” fretboard with moving playhead, 6 tablature modes, and A/B audio comparison after mistakes.",
        "chips_de": ["Gitarre & Bass", "Spieltechniken", "A/B-Vergleich"],
        "chips_en": ["Guitar & Bass", "Playing Signs", "A/B Compare"],
    },
    {
        "id": "04",
        "slug": "band_loops_and_tools",
        "primary_shot": "25",
        "secondary_shot": "26",
        "dark": True,
        "bg": "linear-gradient(160deg, #161822 0%, #202434 54%, #1A2B2B 100%)",
        "glow": "radial-gradient(circle at 80% 18%, rgba(242, 166, 90, 0.22), transparent 50%)",
        "ink": "#F6F4EE",
        "muted": "#BFC5D6",
        "accent": "#F2A65A",
        "accent_soft": "rgba(242, 166, 90, 0.18)",
        "badge_de": "STUDIO & 10 PRAXIS-TOOLS",
        "badge_en": "STUDIO & 10 PRACTICE TOOLS",
        "headline_de": "Echte Band-Loops & 10 Werkzeuge",
        "headline_en": "Real band loops & 10 tools",
        "sub_de": "Stereobild im Band-Mix, Stimmgerät, Metronom, Quintenzirkel, Kapodaster und Nashville immer dabei.",
        "sub_en": "Band-mix soundstage, chromatic tuner, metronome, circle of fifths, capo, and Nashville right at hand.",
        "chips_de": ["Soundstage", "Live-Stimmgerät", "10 Werkzeuge"],
        "chips_en": ["Soundstage", "Live Tuner", "10 Tools"],
    },
    {
        "id": "05",
        "slug": "learning_paths_and_progress",
        "primary_shot": "19",
        "secondary_shot": "20",
        "dark": False,
        "bg": "linear-gradient(160deg, #F4F9F6 0%, #E3F2EA 54%, #CEE8DA 100%)",
        "glow": "radial-gradient(circle at 20% 22%, rgba(46, 111, 78, 0.17), transparent 52%)",
        "ink": "#202D2B",
        "muted": "#4C5E59",
        "accent": "#236244",
        "accent_soft": "#D6EFE1",
        "badge_de": "11 LERNPFADE & HÖRVERGLEICH",
        "badge_en": "11 LEARNING PATHS & CHECKS",
        "headline_de": "Dein Pfad – vom Start bis zur Prüfung",
        "headline_en": "Your path — from first notes to auditions",
        "sub_de": "Klare Etappen für Chor, Songs, Gitarre, Jazz & Hochschule plus persönlicher Vorher-Nachher-Hörvergleich.",
        "sub_en": "Guided stages for choir, songs, guitar, jazz & auditions — plus a personal before-and-after listening check.",
        "chips_de": ["11 Lernpfade", "Mein Hörvergleich", "80 Prüfungen"],
        "chips_en": ["11 Paths", "Listening Check", "80 Exams"],
    },
    {
        "id": "06",
        "slug": "jazz_metal_and_themes",
        "primary_shot": "22",
        "secondary_shot": "24",
        "dark": True,
        "bg": "linear-gradient(160deg, #101218 0%, #1C1F2B 54%, #261B23 100%)",
        "glow": "radial-gradient(circle at 78% 20%, rgba(224, 112, 79, 0.22), transparent 50%)",
        "ink": "#F7F5F2",
        "muted": "#C2C6D4",
        "accent": "#F08C6A",
        "accent_soft": "rgba(240, 140, 106, 0.18)",
        "badge_de": "JAZZ, METAL & EIGENER STIL",
        "badge_en": "JAZZ, METAL & YOUR STYLE",
        "headline_de": "Swing, Akkorde und dein eigener Look",
        "headline_en": "Swing, voicings, and your own look",
        "sub_de": "Jazzphrasen mit Swing, interaktives Griffbrett und 9 Themes – vom warmen Folk bis zum Metal-HD-Lauscher.",
        "sub_en": "Swing jazz phrases, interactive fretboard, and 9 themes — from warm Folk to the dark Metal HD mascot.",
        "chips_de": ["Jazz & Swing", "Griffe setzen", "9 Themes"],
        "chips_en": ["Jazz & Swing", "Find the Frets", "9 Themes"],
    },
    {
        "id": "07",
        "slug": "offline_accessible_classroom",
        "primary_shot": "28",
        "secondary_shot": "29",
        "dark": False,
        "bg": "linear-gradient(160deg, #F5F8FC 0%, #E7EFF9 54%, #D7E5F5 100%)",
        "glow": "radial-gradient(circle at 82% 22%, rgba(31, 78, 121, 0.14), transparent 52%)",
        "ink": "#1C2B3A",
        "muted": "#4B5D70",
        "accent": "#1F578A",
        "accent_soft": "#DCEAF7",
        "badge_de": "BARRIEREFREI, OFFLINE & UNTERRICHT",
        "badge_en": "ACCESSIBLE, OFFLINE & TEACHING",
        "headline_de": "Für alle Augen – 100 % offline & kostenlos",
        "headline_en": "Built for every eye — 100% offline & free",
        "sub_de": "4 Farbsehschwäche-Themes, 12 Sprachen, Entdecker-Modus, QR-Hausaufgaben und null Tracking.",
        "sub_en": "4 color-vision themes, 12 languages, Explorer Mode, QR homework links, and zero tracking.",
        "chips_de": ["4 Farbseh-Themes", "12 Sprachen", "QR-Hausaufgaben"],
        "chips_en": ["4 Color Themes", "12 Languages", "QR Homework"],
    },
]


FEATURE_COPY = {
    "de": {
        "eyebrow": "GEHÖRBILDUNG & MUSIKTHEORIE",
        "title": "Lauscher",
        "tagline": "Gehörbildung, die wie Musik klingt – mit echten Instrumenten, Tabulatur, Diktaten & 10 Werkzeugen.",
        "pills": ["100 % offline", "70+ Übungen", "12 Sprachen", "Kein Login"],
        "primary_shot": "01",
        "secondary_shot": "25",
        "tertiary_shot": "10",
    },
    "en": {
        "eyebrow": "EAR TRAINING & MUSIC THEORY",
        "title": "Lauscher",
        "tagline": "Ear training that sounds like music — with real instruments, tablature, dictations & 10 tools.",
        "pills": ["100% offline", "70+ Exercises", "12 Languages", "No Account"],
        "primary_shot": "01",
        "secondary_shot": "25",
        "tertiary_shot": "10",
    },
}


def find_shot_file(shots_dir: Path, lang: str, shot_id: str, preferred_platforms: list[str]) -> tuple[Path, str] | tuple[None, None]:
    for plat in preferred_platforms:
        plat_dir = shots_dir / lang / plat
        if not plat_dir.is_dir():
            continue
        matches = sorted(plat_dir.glob(f"{shot_id}_*.png"))
        if matches:
            return matches[0], plat
    return None, None


def rel_url(path: Path, base_root: Path) -> str:
    return "/" + path.resolve().relative_to(base_root.resolve()).as_posix()


def font_face_css() -> str:
    return """
    @font-face {
      font-family: 'Lauscher Display';
      src: url('/css/fonts/LauscherDisplay/LauscherDisplay-Bold.woff2') format('woff2');
      font-weight: 700;
      font-style: normal;
      font-display: block;
    }
    @font-face {
      font-family: 'Lauscher Sans';
      src: url('/css/fonts/LauscherSans/LauscherSans-Regular.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: block;
    }
    @font-face {
      font-family: 'Lauscher Sans';
      src: url('/css/fonts/LauscherSans/LauscherSans-Medium.woff2') format('woff2');
      font-weight: 500;
      font-style: normal;
      font-display: block;
    }
    @font-face {
      font-family: 'Lauscher Sans';
      src: url('/css/fonts/LauscherSans/LauscherSans-SemiBold.woff2') format('woff2');
      font-weight: 600;
      font-style: normal;
      font-display: block;
    }
    @font-face {
      font-family: 'Lauscher Sans';
      src: url('/css/fonts/LauscherSans/LauscherSans-Bold.woff2') format('woff2');
      font-weight: 700;
      font-style: normal;
      font-display: block;
    }
    """


def build_vertical_card_html(
    card: dict,
    lang: str,
    fmt: dict,
    primary_url: str,
    secondary_url: str | None,
    primary_platform: str,
) -> str:
    w, h = fmt["width"], fmt["height"]
    is_tablet = fmt["device"] == "tablet"
    is_play = fmt["height"] == 1920
    scale = h / 2796.0

    # Typografie- & Layout-Proportionen sauber an jedes Store-Format angepasst
    pad_x = round(w * (0.068 if is_tablet else 0.072))
    pad_top = round(h * (0.052 if is_tablet else (0.048 if is_play else 0.056)))
    badge_fs = round((34 if is_tablet else 28) * scale)
    head_fs = round((102 if is_tablet else (92 if is_play else 88)) * scale)
    sub_fs = round((42 if is_tablet else (38 if is_play else 37)) * scale)
    chip_fs = round((30 if is_tablet else 27) * scale)

    bezel_color = "#131620" if not card["dark"] else "#0A0C12"
    bezel_ring = "rgba(255,255,255,0.14)" if card["dark"] else "rgba(20,24,38,0.18)"
    shadow = (
        "0 48px 110px rgba(0, 0, 0, 0.58), 0 12px 30px rgba(0, 0, 0, 0.36)"
        if card["dark"]
        else "0 44px 96px rgba(32, 37, 58, 0.24), 0 12px 28px rgba(32, 37, 58, 0.12)"
    )
    sec_shadow = (
        "0 36px 80px rgba(0, 0, 0, 0.56)"
        if card["dark"]
        else "0 30px 68px rgba(32, 37, 58, 0.22)"
    )

    chips_html = "".join(
        f'<span class="chip">{html.escape(c)}</span>' for c in card[f"chips_{lang}"]
    )

    # Sekundäres schwebendes Detail-Gerät nur wenn vorhanden
    # Auf iPad mit echten iPad-Shots großzügiger iPad-Rahmen + kleiner Smartphone-Peek;
    # auf Smartphone ein dominantes Hauptgerät links/mitte + leicht gedrehter Peek rechts.
    has_sec = bool(secondary_url)
    primary_is_ipad = primary_platform == "ipad"

    if is_tablet and primary_is_ipad:
        primary_w = round(w * (0.74 if has_sec else 0.80))
        primary_left = round(w * (0.055 if has_sec else 0.10))
        primary_top = round(h * 0.335)
        frame_radius = 52
        screen_radius = 38
        bezel_pad = 22
        sec_w = round(w * 0.27)
        sec_right = round(w * 0.04)
        sec_bottom = round(h * -0.045)
    elif is_tablet:
        primary_w = round(w * 0.52)
        primary_left = round(w * 0.09)
        primary_top = round(h * 0.33)
        frame_radius = 64
        screen_radius = 48
        bezel_pad = 20
        sec_w = round(w * 0.35)
        sec_right = round(w * 0.07)
        sec_bottom = round(h * -0.04)
    elif is_play:
        primary_w = round(w * (0.64 if has_sec else 0.72))
        primary_left = round(w * (0.065 if has_sec else 0.14))
        primary_top = round(h * 0.325)
        frame_radius = 48
        screen_radius = 36
        bezel_pad = 14
        sec_w = round(w * 0.37)
        sec_right = round(w * 0.04)
        sec_bottom = round(h * -0.09)
    else:
        primary_w = round(w * (0.73 if has_sec else 0.80))
        primary_left = round(w * (0.06 if has_sec else 0.10))
        primary_top = round(h * 0.325)
        frame_radius = round(64 * (w / 1290.0))
        screen_radius = round(48 * (w / 1290.0))
        bezel_pad = round(18 * (w / 1290.0))
        sec_w = round(w * 0.41)
        sec_right = round(w * 0.04)
        sec_bottom = round(h * -0.06)

    sec_html = ""
    if has_sec:
        sec_rad = round(frame_radius * 0.78)
        sec_srad = round(screen_radius * 0.78)
        sec_pad = max(10, round(bezel_pad * 0.7))
        sec_html = f"""
        <div class="device secondary" style="
          width: {sec_w}px;
          right: {sec_right}px;
          bottom: {sec_bottom}px;
          border-radius: {sec_rad}px;
          padding: {sec_pad}px;
        ">
          <div class="screen" style="border-radius: {sec_srad}px;">
            <img src="{html.escape(secondary_url)}" alt="">
          </div>
        </div>
        """

    return f"""<!doctype html>
<html lang="{lang}">
<head>
  <meta charset="utf-8">
  <style>
    {font_face_css()}
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    html, body {{
      width: {w}px;
      height: {h}px;
      overflow: hidden;
      font-family: 'Lauscher Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background: {card['bg']};
      color: {card['ink']};
      position: relative;
      -webkit-font-smoothing: antialiased;
    }}
    .bg-glow {{
      position: absolute;
      inset: 0;
      background: {card['glow']};
      pointer-events: none;
    }}
    .staff-decor {{
      position: absolute;
      inset: 0;
      opacity: {'0.07' if card['dark'] else '0.06'};
      pointer-events: none;
    }}
    .header {{
      position: relative;
      z-index: 3;
      padding: {pad_top}px {pad_x}px 0;
      display: flex;
      flex-direction: column;
      gap: {round(22 * scale)}px;
    }}
    .top-row {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }}
    .badge {{
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: {card['accent_soft']};
      color: {card['accent']};
      font-size: {badge_fs}px;
      font-weight: 700;
      letter-spacing: 0.08em;
      padding: {round(12 * scale)}px {round(24 * scale)}px;
      border-radius: 999px;
      border: 1.5px solid {'rgba(255,255,255,0.12)' if card['dark'] else 'rgba(0,0,0,0.06)'};
    }}
    .brand-mini {{
      display: inline-flex;
      align-items: center;
      gap: {round(14 * scale)}px;
      font-family: 'Lauscher Display', 'Lauscher Sans', sans-serif;
      font-size: {round(36 * scale)}px;
      font-weight: 700;
      color: {card['ink']};
      opacity: 0.92;
    }}
    .brand-mini img {{
      width: {round(58 * scale)}px;
      height: {round(58 * scale)}px;
      border-radius: {round(15 * scale)}px;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.16);
    }}
    h1 {{
      font-family: 'Lauscher Display', 'Lauscher Sans', sans-serif;
      font-size: {head_fs}px;
      line-height: 1.05;
      letter-spacing: -0.02em;
      font-weight: 700;
      max-width: 96%;
    }}
    .sub {{
      font-size: {sub_fs}px;
      line-height: 1.32;
      font-weight: 500;
      color: {card['muted']};
      max-width: 94%;
    }}
    .chips {{
      display: flex;
      flex-wrap: wrap;
      gap: {round(14 * scale)}px;
      margin-top: {round(6 * scale)}px;
    }}
    .chip {{
      font-size: {chip_fs}px;
      font-weight: 600;
      padding: {round(10 * scale)}px {round(22 * scale)}px;
      border-radius: 999px;
      background: {'rgba(255,255,255,0.09)' if card['dark'] else 'rgba(255,255,255,0.78)'};
      color: {card['ink']};
      border: 1.5px solid {'rgba(255,255,255,0.14)' if card['dark'] else 'rgba(37,41,62,0.10)'};
      backdrop-filter: blur(8px);
    }}
    .stage {{
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
    }}
    .device {{
      position: absolute;
      background: {bezel_color};
      border: 2px solid {bezel_ring};
      box-shadow: {shadow};
    }}
    .device.primary {{
      width: {primary_w}px;
      left: {primary_left}px;
      top: {primary_top}px;
      border-radius: {frame_radius}px;
      padding: {bezel_pad}px;
      z-index: 4;
    }}
    .device.secondary {{
      z-index: 5;
      transform: rotate(3.2deg);
      box-shadow: {sec_shadow};
    }}
    .screen {{
      overflow: hidden;
      background: #111319;
      border-radius: {screen_radius}px;
      line-height: 0;
    }}
    .screen img {{
      width: 100%;
      height: auto;
      display: block;
    }}
  </style>
</head>
<body>
  <div class="bg-glow"></div>
  <svg class="staff-decor" viewBox="0 0 {w} {h}" preserveAspectRatio="none" aria-hidden="true">
    <g stroke="{card['ink']}" stroke-width="2" fill="none">
      <path d="M -80 {round(h*0.28)} Q {round(w*0.35)} {round(h*0.23)} {w+80} {round(h*0.31)}" />
      <path d="M -80 {round(h*0.295)} Q {round(w*0.35)} {round(h*0.245)} {w+80} {round(h*0.325)}" />
      <path d="M -80 {round(h*0.31)} Q {round(w*0.35)} {round(h*0.26)} {w+80} {round(h*0.34)}" />
      <path d="M -80 {round(h*0.325)} Q {round(w*0.35)} {round(h*0.275)} {w+80} {round(h*0.355)}" />
      <path d="M -80 {round(h*0.34)} Q {round(w*0.35)} {round(h*0.29)} {w+80} {round(h*0.37)}" />
    </g>
  </svg>

  <header class="header">
    <div class="top-row">
      <span class="badge">{html.escape(card[f"badge_{lang}"])}</span>
      <span class="brand-mini">
        <img src="/icons/icon-512.png" alt="">
        Lauscher
      </span>
    </div>
    <h1>{html.escape(card[f"headline_{lang}"])}</h1>
    <p class="sub">{html.escape(card[f"sub_{lang}"])}</p>
    <div class="chips">{chips_html}</div>
  </header>

  <div class="stage">
    <div class="device primary">
      <div class="screen">
        <img src="{html.escape(primary_url)}" alt="">
      </div>
    </div>
    {sec_html}
  </div>
</body>
</html>
"""


def build_feature_banner_html(
    lang: str,
    primary_url: str,
    secondary_url: str | None,
    tertiary_url: str | None,
) -> str:
    copy = FEATURE_COPY[lang]
    pills_html = "".join(f'<span class="pill">{html.escape(p)}</span>' for p in copy["pills"])
    sec_html = (
        f'<div class="phone phone-b"><div class="screen"><img src="{html.escape(secondary_url)}" alt=""></div></div>'
        if secondary_url
        else ""
    )
    tert_html = (
        f'<div class="phone phone-c"><div class="screen"><img src="{html.escape(tertiary_url)}" alt=""></div></div>'
        if tertiary_url
        else ""
    )
    return f"""<!doctype html>
<html lang="{lang}">
<head>
  <meta charset="utf-8">
  <style>
    {font_face_css()}
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    html, body {{
      width: 1024px;
      height: 500px;
      overflow: hidden;
      font-family: 'Lauscher Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background: linear-gradient(128deg, #FAF7F2 0%, #EAF4EE 52%, #D4EBDC 100%);
      color: #25293E;
      position: relative;
      -webkit-font-smoothing: antialiased;
    }}
    .glow {{
      position: absolute;
      inset: 0;
      background:
        radial-gradient(circle at 78% 25%, rgba(46, 111, 78, 0.22), transparent 52%),
        radial-gradient(circle at 12% 88%, rgba(229, 140, 58, 0.14), transparent 45%);
    }}
    .staff {{
      position: absolute;
      inset: 0;
      opacity: 0.07;
    }}
    .left {{
      position: relative;
      z-index: 4;
      width: 560px;
      height: 100%;
      padding: 44px 20px 42px 52px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 15px;
    }}
    .brand {{
      display: flex;
      align-items: center;
      gap: 16px;
    }}
    .brand img {{
      width: 72px;
      height: 72px;
      border-radius: 18px;
      box-shadow: 0 10px 24px rgba(37, 41, 62, 0.18);
    }}
    .eyebrow {{
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.09em;
      color: #2E6F4E;
      margin-bottom: 2px;
    }}
    .title {{
      font-family: 'Lauscher Display', 'Lauscher Sans', sans-serif;
      font-size: 52px;
      line-height: 1.0;
      letter-spacing: -0.02em;
      font-weight: 700;
    }}
    .tagline {{
      font-size: 20px;
      line-height: 1.36;
      font-weight: 500;
      color: #495069;
      max-width: 470px;
    }}
    .pills {{
      display: flex;
      flex-wrap: wrap;
      gap: 9px;
      margin-top: 4px;
    }}
    .pill {{
      font-size: 13.5px;
      font-weight: 700;
      color: #23593E;
      background: rgba(255, 255, 255, 0.84);
      border: 1.5px solid rgba(46, 111, 78, 0.18);
      border-radius: 999px;
      padding: 6px 14px;
    }}
    .phones {{
      position: absolute;
      inset: 0;
      z-index: 3;
      pointer-events: none;
    }}
    .phone {{
      position: absolute;
      background: #141722;
      border: 1.5px solid rgba(255, 255, 255, 0.2);
      border-radius: 28px;
      padding: 8px;
      box-shadow: 0 22px 48px rgba(24, 30, 48, 0.28);
    }}
    .screen {{
      border-radius: 21px;
      overflow: hidden;
      background: #101218;
      line-height: 0;
    }}
    .screen img {{
      width: 100%;
      height: auto;
      display: block;
    }}
    .phone-a {{
      width: 214px;
      right: 175px;
      top: 32px;
      transform: rotate(-5.5deg);
      z-index: 5;
    }}
    .phone-b {{
      width: 192px;
      right: 26px;
      top: 66px;
      transform: rotate(6.5deg);
      z-index: 4;
    }}
    .phone-c {{
      width: 168px;
      right: 332px;
      top: 158px;
      transform: rotate(-11deg);
      z-index: 3;
      opacity: 0.96;
    }}
  </style>
</head>
<body>
  <div class="glow"></div>
  <svg class="staff" viewBox="0 0 1024 500" preserveAspectRatio="none" aria-hidden="true">
    <g stroke="#25293E" stroke-width="1.5" fill="none">
      <path d="M -40 340 Q 280 280 1064 360" />
      <path d="M -40 352 Q 280 292 1064 372" />
      <path d="M -40 364 Q 280 304 1064 384" />
      <path d="M -40 376 Q 280 316 1064 396" />
      <path d="M -40 388 Q 280 328 1064 408" />
    </g>
  </svg>

  <section class="left">
    <div class="brand">
      <img src="/icons/icon-512.png" alt="">
      <div>
        <div class="eyebrow">{html.escape(copy['eyebrow'])}</div>
        <div class="title">{html.escape(copy['title'])}</div>
      </div>
    </div>
    <p class="tagline">{html.escape(copy['tagline'])}</p>
    <div class="pills">{pills_html}</div>
  </section>

  <div class="phones">
    {tert_html}
    {sec_html}
    <div class="phone phone-a">
      <div class="screen"><img src="{html.escape(primary_url)}" alt=""></div>
    </div>
  </div>
</body>
</html>
"""


def generate_store_gallery_html(manifest: dict, out_dir: Path):
    items_json = json.dumps(manifest["items"], ensure_ascii=False)
    meta = manifest["meta"]
    used_langs = sorted({it["lang"] for it in manifest["items"]})
    used_fmts = [f for f in FORMATS if any(it["format"] == f for it in manifest["items"])]

    lang_pills = "".join(f'<button class="pill" data-val="{l}">{l.upper()}</button>' for l in used_langs)
    fmt_pills = "".join(f'<button class="pill" data-val="{f}">{FORMATS[f]["label_de"]}</button>' for f in used_fmts)

    page = f"""<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lauscher • Store-Galerie ({meta['version']['name']})</title>
  <style>
    :root {{
      --bg: #FAF7F2;
      --card: #FFFFFF;
      --warm: #F3EFE6;
      --ink: #2E3147;
      --muted: #666B82;
      --sage: #2E6F4E;
      --sage-soft: #E5F4EB;
      --border: rgba(46, 49, 71, 0.13);
    }}
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.45;
      padding: 24px;
    }}
    header, .toolbar, .count-bar, .grid {{ max-width: 1420px; margin-left: auto; margin-right: auto; }}
    header {{ margin-bottom: 18px; }}
    h1 {{ font-size: 1.55rem; font-weight: 800; }}
    .meta {{ font-size: 0.86rem; color: var(--muted); margin-top: 4px; }}
    .toolbar {{
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 14px 16px;
      display: flex;
      flex-wrap: wrap;
      gap: 10px 18px;
      align-items: center;
      margin-bottom: 18px;
    }}
    .filter-group {{ display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }}
    .filter-label {{ font-size: 0.74rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); }}
    .pill {{
      border: 1.5px solid var(--border);
      background: var(--warm);
      color: var(--ink);
      border-radius: 999px;
      padding: 5px 12px;
      font-size: 0.82rem;
      font-weight: 700;
      cursor: pointer;
    }}
    .pill.active {{ background: var(--sage-soft); border-color: var(--sage); color: var(--sage); }}
    .count-bar {{ font-size: 0.85rem; color: var(--muted); font-weight: 600; margin-bottom: 14px; }}
    .grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 18px; }}
    .card {{
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 4px 16px rgba(46, 49, 71, 0.06);
    }}
    .thumb {{
      background: #E8E3D9;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 14px;
      height: 360px;
      cursor: zoom-in;
    }}
    .thumb img {{
      max-width: 100%;
      max-height: 100%;
      border-radius: 10px;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);
      object-fit: contain;
    }}
    .body {{ padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 6px; }}
    .badges {{ display: flex; flex-wrap: wrap; gap: 6px; }}
    .badge {{ font-size: 0.72rem; font-weight: 800; padding: 2px 8px; border-radius: 999px; background: var(--warm); }}
    .badge.tag {{ background: var(--sage-soft); color: var(--sage); }}
    .title {{ font-size: 0.96rem; font-weight: 800; }}
    .path {{ font-family: ui-monospace, Menlo, monospace; font-size: 0.72rem; color: var(--muted); }}
    .lightbox {{
      position: fixed; inset: 0; background: rgba(15, 17, 26, 0.9);
      display: none; align-items: center; justify-content: center; flex-direction: column;
      gap: 12px; padding: 24px; z-index: 100;
    }}
    .lightbox.open {{ display: flex; }}
    .lightbox img {{ max-width: 92vw; max-height: 84vh; border-radius: 12px; }}
    .lightbox-meta {{ color: #F2F4F8; text-align: center; }}
    .lb-close {{
      position: fixed; top: 18px; right: 22px; background: rgba(255,255,255,0.16); color: #fff;
      border: 1px solid rgba(255,255,255,0.28); border-radius: 999px; padding: 8px 14px; font-weight: 700; cursor: pointer;
    }}
  </style>
</head>
<body>
  <header>
    <h1>Lauscher • Store-Galerie (App Store & Google Play)</h1>
    <div class="meta">Version {meta['version']['name']} (Build {meta['version']['build']}) • Commit <code>{meta['gitCommit']}</code> • Erstellt: {meta['generatedAt']}</div>
  </header>
  <section class="toolbar">
    <div class="filter-group" data-filter="lang">
      <span class="filter-label">Sprache</span>
      <button class="pill active" data-val="all">Alle</button>
      {lang_pills}
    </div>
    <div class="filter-group" data-filter="format">
      <span class="filter-label">Format</span>
      <button class="pill active" data-val="all">Alle</button>
      {fmt_pills}
    </div>
  </section>
  <div id="countBar" class="count-bar"></div>
  <main id="grid" class="grid"></main>
  <div id="lightbox" class="lightbox" role="dialog" aria-modal="true">
    <button id="lbClose" class="lb-close" type="button">Schließen (Esc)</button>
    <img id="lbImg" alt="">
    <div id="lbMeta" class="lightbox-meta"></div>
  </div>
  <script>
    const ITEMS = {items_json};
    const filters = {{ lang: "all", format: "all" }};
    let visible = ITEMS, lbIdx = -1;
    function render() {{
      visible = ITEMS.filter(it =>
        (filters.lang === "all" || it.lang === filters.lang) &&
        (filters.format === "all" || it.format === filters.format)
      );
      document.getElementById("countBar").textContent = `${{visible.length}} von ${{ITEMS.length}} Store-Grafiken angezeigt`;
      document.getElementById("grid").innerHTML = visible.map((it, i) => `
        <article class="card">
          <div class="thumb" data-open="${{i}}"><img src="${{it.file}}" alt="${{it.headline}}" loading="lazy"></div>
          <div class="body">
            <div class="badges">
              <span class="badge">${{it.lang.toUpperCase()}}</span>
              <span class="badge tag">${{it.formatLabel}}</span>
              <span class="badge">${{it.width}}×${{it.height}}</span>
            </div>
            <div class="title">${{it.id}} · ${{it.headline}}</div>
            <div class="path">${{it.file}}</div>
          </div>
        </article>
      `).join("");
      document.querySelectorAll("[data-open]").forEach(el =>
        el.addEventListener("click", () => openLb(Number(el.dataset.open)))
      );
    }}
    function openLb(i) {{
      if (i < 0 || i >= visible.length) return;
      lbIdx = i;
      const it = visible[i];
      document.getElementById("lbImg").src = it.file;
      document.getElementById("lbMeta").textContent = `${{it.id}} · ${{it.headline}} (${{it.lang.toUpperCase()}} · ${{it.formatLabel}} · ${{it.width}}×${{it.height}})`;
      document.getElementById("lightbox").classList.add("open");
    }}
    function closeLb() {{ document.getElementById("lightbox").classList.remove("open"); lbIdx = -1; }}
    document.querySelectorAll(".filter-group").forEach(grp => {{
      const k = grp.dataset.filter;
      grp.querySelectorAll(".pill").forEach(btn => btn.addEventListener("click", () => {{
        filters[k] = btn.dataset.val;
        grp.querySelectorAll(".pill").forEach(b => b.classList.toggle("active", b === btn));
        render();
      }}));
    }});
    document.getElementById("lbClose").addEventListener("click", closeLb);
    document.getElementById("lightbox").addEventListener("click", e => {{ if (e.target.id === "lightbox") closeLb(); }});
    document.addEventListener("keydown", e => {{
      if (lbIdx < 0) return;
      if (e.key === "Escape") closeLb();
      else if (e.key === "ArrowRight") openLb((lbIdx + 1) % visible.length);
      else if (e.key === "ArrowLeft") openLb((lbIdx - 1 + visible.length) % visible.length);
    }});
    render();
  </script>
</body>
</html>
"""
    (out_dir / "gallery.html").write_text(page, encoding="utf-8")


def render_store_assets(
    chrome_bin: str,
    shots_dir: Path,
    out_dir: Path,
    langs: list[str],
    formats: list[str],
    card_filter: set[str] | None,
):
    selected_cards = [c for c in CARDS if not card_filter or c["id"] in card_filter]
    if not selected_cards and any(FORMATS[f]["kind"] == "vertical" for f in formats):
        raise ValueError("Keine passenden Store-Karten gefunden.")

    # Temporäres HTML-Verzeichnis innerhalb von ROOT, damit der lokale Server Fonts, Icons & Shots unter "/" bedient
    tmp_render_dir = Path(tempfile.mkdtemp(prefix=".tmp_store_render_", dir=ROOT))
    server, http_port = capture.start_static_server(ROOT)
    cdp_port = capture.get_free_port()
    user_data_dir = tempfile.mkdtemp(prefix="lauscher_store_cdp_")

    chrome_cmd = [
        chrome_bin,
        "--headless=new",
        f"--remote-debugging-port={cdp_port}",
        f"--user-data-dir={user_data_dir}",
        "--no-first-run",
        "--no-default-browser-check",
        "--hide-scrollbars",
        "--disable-background-networking",
        "--disable-sync",
        "--window-size=2200,2850",
        "about:blank",
    ]
    chrome_proc = subprocess.Popen(chrome_cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    items = []
    try:
        ws_url = None
        deadline = time.time() + 15.0
        while time.time() < deadline:
            try:
                with urllib.request.urlopen(f"http://127.0.0.1:{cdp_port}/json/list", timeout=1.5) as resp:
                    targets = json.loads(resp.read().decode())
                    page_targets = [t for t in targets if t.get("type") == "page" and t.get("webSocketDebuggerUrl")]
                    if page_targets:
                        ws_url = page_targets[0]["webSocketDebuggerUrl"]
                        break
            except Exception:
                time.sleep(0.2)
        if not ws_url:
            raise RuntimeError("Headless Chrome DevTools-Endpoint konnte nicht erreicht werden.")

        cdp = capture.SimpleCDPClient(ws_url, timeout=60.0)
        try:
            cdp.call("Page.enable")
            cdp.call("Runtime.enable")

            jobs = []
            for lang in langs:
                for fmt_key in formats:
                    fmt = FORMATS[fmt_key]
                    if fmt["kind"] == "banner":
                        jobs.append((lang, fmt_key, None))
                    else:
                        for card in selected_cards:
                            jobs.append((lang, fmt_key, card))

            total = len(jobs)
            for idx, (lang, fmt_key, card) in enumerate(jobs, 1):
                fmt = FORMATS[fmt_key]
                w, h = fmt["width"], fmt["height"]
                target_dir = out_dir / lang / fmt_key
                target_dir.mkdir(parents=True, exist_ok=True)

                if fmt["kind"] == "banner":
                    copy = FEATURE_COPY.get(lang, FEATURE_COPY["en"])
                    p1, _ = find_shot_file(shots_dir, lang, copy["primary_shot"], fmt["source_platforms"])
                    p2, _ = find_shot_file(shots_dir, lang, copy["secondary_shot"], fmt["source_platforms"])
                    p3, _ = find_shot_file(shots_dir, lang, copy["tertiary_shot"], fmt["source_platforms"])
                    if not p1:
                        raise FileNotFoundError(f"Shot {copy['primary_shot']} ({lang}) fehlt in {shots_dir}. Zuerst scripts/capture-screenshots.py ausführen.")
                    doc_html = build_feature_banner_html(
                        lang,
                        rel_url(p1, ROOT),
                        rel_url(p2, ROOT) if p2 else None,
                        rel_url(p3, ROOT) if p3 else None,
                    )
                    fname = f"feature_graphic_{lang}.png"
                    card_id = "FG"
                    headline = copy["title"] + " – " + copy["tagline"]
                else:
                    p1, plat1 = find_shot_file(shots_dir, lang, card["primary_shot"], fmt["source_platforms"])
                    if not p1:
                        raise FileNotFoundError(
                            f"Shot {card['primary_shot']} ({lang}) fehlt in {shots_dir}. Zuerst scripts/capture-screenshots.py ausführen."
                        )
                    p2, _ = find_shot_file(shots_dir, lang, card["secondary_shot"], ["app"])
                    doc_html = build_vertical_card_html(
                        card,
                        lang,
                        fmt,
                        rel_url(p1, ROOT),
                        rel_url(p2, ROOT) if p2 else None,
                        plat1 or "app",
                    )
                    fname = f"{card['id']}_{card['slug']}.png"
                    card_id = card["id"]
                    headline = card[f"headline_{lang}"]

                html_file = tmp_render_dir / f"render_{idx}.html"
                html_file.write_text(doc_html, encoding="utf-8")
                url = f"http://127.0.0.1:{http_port}/{tmp_render_dir.name}/{html_file.name}"

                cdp.call(
                    "Emulation.setDeviceMetricsOverride",
                    {"width": w, "height": h, "deviceScaleFactor": 1, "mobile": False},
                )
                cdp.call("Page.navigate", {"url": url})
                cdp.eval_js(
                    """(async () => {
                      while (document.readyState !== 'complete') await new Promise(r => setTimeout(r, 20));
                      await document.fonts.ready;
                      const imgs = Array.from(document.querySelectorAll('img'));
                      await Promise.all(imgs.map(i => i.decode ? i.decode().catch(() => {}) : Promise.resolve()));
                      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
                      return true;
                    })()"""
                )
                shot_data = cdp.call("Page.captureScreenshot", {"format": "png", "fromSurface": True})
                png_bytes = base64.b64decode(shot_data["data"])
                (target_dir / fname).write_bytes(png_bytes)

                rel_path = f"{lang}/{fmt_key}/{fname}"
                items.append(
                    {
                        "id": card_id,
                        "lang": lang,
                        "format": fmt_key,
                        "formatLabel": fmt[f"label_{lang}"],
                        "headline": headline,
                        "width": w,
                        "height": h,
                        "file": rel_path,
                        "sizeBytes": len(png_bytes),
                    }
                )
                print(f"[{idx:02d}/{total:02d}] ✓ {rel_path} ({w}×{h}, {len(png_bytes) // 1024} KB)")
        finally:
            cdp.close()
    finally:
        chrome_proc.terminate()
        try:
            chrome_proc.wait(timeout=5)
        except Exception:
            chrome_proc.kill()
        server.shutdown()
        server.server_close()
        shutil.rmtree(user_data_dir, ignore_errors=True)
        shutil.rmtree(tmp_render_dir, ignore_errors=True)

    manifest = {
        "meta": {
            "app": "Lauscher",
            "version": capture.read_app_version(),
            "gitCommit": capture.read_git_commit(),
            "generatedAt": datetime.now(timezone.utc).astimezone().strftime("%Y-%m-%d %H:%M:%S %Z"),
            "langs": langs,
            "formats": formats,
            "totalGraphics": len(items),
        },
        "items": items,
    }
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    generate_store_gallery_html(manifest, out_dir)
    print(f"\n✓ Store-Galerie erstellt: {out_dir}")
    print(f"  → {len(items)} PNGs, manifest.json & gallery.html")


def main():
    parser = argparse.ArgumentParser(description="Erzeugt App-Store- & Google-Play-Grafiken aus der Screenshot-Datenbank.")
    parser.add_argument("--screenshots", default="screenshots", help="Quellordner der Roh-Screenshots (Standard: screenshots)")
    parser.add_argument("--out", default="docs/store-assets", help="Zielordner für Store-Grafiken (Standard: docs/store-assets)")
    parser.add_argument("--langs", default="de,en", help="Sprachen kommagetrennt (Standard: de,en)")
    parser.add_argument("--formats", default="iphone,ipad,play,feature", help="Formate: iphone,ipad,play,feature")
    parser.add_argument("--cards", default="", help="Optionale Karten-IDs z. B. 01,03,04")
    parser.add_argument("--chrome", default="", help="Optionaler Pfad zu Chrome/Chromium")
    args = parser.parse_args()

    chrome_bin = args.chrome or capture.find_chrome()
    shots_dir = Path(args.screenshots)
    if not shots_dir.is_absolute():
        shots_dir = ROOT / shots_dir
    out_dir = Path(args.out)
    if not out_dir.is_absolute():
        out_dir = ROOT / out_dir

    langs = [x.strip() for x in args.langs.split(",") if x.strip()]
    formats = [x.strip() for x in args.formats.split(",") if x.strip() in FORMATS]
    if not formats:
        raise ValueError(f"Keine gültigen Formate in --formats. Verfügbar: {', '.join(FORMATS)}")
    card_filter = {x.strip().zfill(2) for x in args.cards.split(",") if x.strip()} if args.cards else None

    render_store_assets(chrome_bin, shots_dir, out_dir, langs, formats, card_filter)


if __name__ == "__main__":
    main()
