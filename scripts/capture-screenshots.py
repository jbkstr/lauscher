#!/usr/bin/env python3
"""
Lauscher • Automatisierte Screenshot-Datenbank 2.0 (App, iPad & Webapp, DE & EN)

Startet einen lokalen statischen Webserver und steuert Google Chrome im
Headless-Modus direkt über das Chrome DevTools Protocol (CDP) – ganz ohne
npm, Playwright oder externe Python-Pakete.

Erzeugt eine lebendige, interaktive Screenshot-Datenbank („App in Aktion“):
  screenshots/
    gallery.html           (filterbare Übersicht mit Kategorie-, Theme- & Format-Filtern + Lightbox)
    manifest.json          (Metadaten: Version, Commit, Theme, Sprache, Viewport)
    de/app/*.png           (Smartphone Hochformat 390×844 @3x = 1170×2532)
    de/app-landscape/*.png (Smartphone Querformat 844×390 @3x = 2532×1170)
    de/ipad/*.png          (iPad Hochformat 1024×1366 @2x = 2048×2732, optional)
    de/ipad-landscape/*.png(iPad Querformat 1366×1024 @2x = 2732×2048, optional)
    de/webapp/*.png        (Desktop/Tablet Querformat 1200×800 @2x = 2400×1600)
    en/...

Aufruf:
  python3 scripts/capture-screenshots.py
  python3 scripts/capture-screenshots.py --langs de,en --platforms app,ipad,webapp
  python3 scripts/capture-screenshots.py --shots 01,10,18,21,23,25,28 --out screenshots
"""

from __future__ import annotations

import argparse
import base64
import functools
import http.server
import json
import os
import re
import shutil
import socket
import socketserver
import struct
import subprocess
import sys
import tempfile
import threading
import time
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

CHROME_CANDIDATES = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    shutil.which("google-chrome") or "",
    shutil.which("chromium") or "",
    shutil.which("chromium-browser") or "",
]

PLATFORMS = {
    "app": {
        "label_de": "App (Hochformat)",
        "label_en": "App (Portrait)",
        "width": 390,
        "height": 844,
        "scale": 3,
        "mobile": True,
        "native_mock": True,
    },
    "app-landscape": {
        "label_de": "App (Querformat)",
        "label_en": "App (Landscape)",
        "width": 844,
        "height": 390,
        "scale": 3,
        "mobile": True,
        "native_mock": True,
    },
    "ipad": {
        "label_de": "iPad (Hochformat)",
        "label_en": "iPad (Portrait)",
        "width": 1024,
        "height": 1366,
        "scale": 2,
        "mobile": True,
        "native_mock": True,
    },
    "ipad-landscape": {
        "label_de": "iPad (Querformat)",
        "label_en": "iPad (Landscape)",
        "width": 1366,
        "height": 1024,
        "scale": 2,
        "mobile": True,
        "native_mock": True,
    },
    "webapp": {
        "label_de": "Webapp (Querformat)",
        "label_en": "Web App (Landscape)",
        "width": 1200,
        "height": 800,
        "scale": 2,
        "mobile": False,
        "native_mock": False,
    },
}

THEME_LABELS = {
    "waldlichtung": {"de": "Folk", "en": "Folk"},
    "morgentau": {"de": "Klassik", "en": "Classical"},
    "abenddaemmerung": {"de": "Jazz", "en": "Jazz"},
    "ambient": {"de": "Ambient", "en": "Ambient"},
    "metal": {"de": "Metal", "en": "Metal"},
    "konzertsaal": {"de": "Konzertsaal", "en": "Concert Hall"},
    "mitternacht": {"de": "Mitternacht", "en": "Midnight"},
    "analogstudio": {"de": "Analogstudio", "en": "Analog Studio"},
    "klangkosmos": {"de": "Klangkosmos", "en": "Sound Cosmos"},
    "cvd-protan": {"de": "Rotschwäche", "en": "Red-weak"},
    "cvd-deutan": {"de": "Grünschwäche", "en": "Green-weak"},
    "cvd-tritan": {"de": "Blauschwäche", "en": "Blue-weak"},
    "cvd-achromat": {"de": "Ohne Farbe", "en": "No Color"},
}

CATEGORY_LABELS = {
    "start": {"de": "Start & Tagesrunde", "en": "Home & Daily Round"},
    "exercises": {"de": "Gehörbildung & Notation", "en": "Ear Training & Notation"},
    "tablature": {"de": "Tabulatur & Gitarre", "en": "Tablature & Guitar"},
    "paths": {"de": "Lernpfade & Fortschritt", "en": "Learning Paths & Progress"},
    "tools": {"de": "Praxis-Werkzeuge", "en": "Practice Tools"},
    "knowledge": {"de": "Wissen & Unterricht", "en": "Knowledge & Teaching"},
    "themes": {"de": "Themes & Barrierefreiheit", "en": "Themes & Accessibility"},
    "audio": {"de": "Klang & Mixer", "en": "Sound & Mixer"},
    "account": {"de": "Konto & Statistik", "en": "Account & Stats"},
}

SHOTS = [
    {
        "id": "01",
        "slug": "home_hero_folk_light",
        "category": "start",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Startseite mit Tagesrunde & Lernpfad",
        "title_en": "Home Screen with Daily Round & Learning Path",
        "caption_de": "Lebendige Startseite mit aktivem Lernpfad („Songs nach Gehör“), Tagesrunde, „Gerade knifflig“-Hinweis, Fokus-Markierungen und HD-Lauschebär.",
        "caption_en": "Lived-in home hub with active learning path (“Songs by Ear”), daily round, tricky-spot cue, personal focus badges, and HD Lauscher mascot.",
        "marketing_tag": "Hero / Store #1",
    },
    {
        "id": "02",
        "slug": "cadence_in_action_folk_light",
        "category": "exercises",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Kadenz-Übung in Aktion (Gelöst + Warum?)",
        "title_en": "Cadence Training in Action (Solved + Why?)",
        "caption_de": "Aktive 4-Takt-Kadenz mit direktem grünem Feedback, aufgedeckter Stufe samt Funktionsname, Serie und „Warum?“-Wissensbrücke.",
        "caption_en": "Active 4-bar harmonic cadence with instant green feedback, revealed degree and function name, streak counter, and “Why?” knowledge bridge.",
        "marketing_tag": "Core Feature",
    },
    {
        "id": "03",
        "slug": "solfege_keyboard_klassik_light",
        "category": "exercises",
        "theme": "morgentau",
        "appearance": "light",
        "title_de": "Solfège mit interaktiver Klaviatur",
        "title_en": "Solfège with Interactive Keyboard",
        "caption_de": "Tonstufen (Do–Re–Mi) im tonalen Kontext direkt auf der interaktiven Klaviatur erleben – mit aktiv getroffener Taste im Theme Klassik.",
        "caption_en": "Experience scale degrees (Do–Re–Mi) directly on an interactive piano keyboard — active solved key in the Classical theme.",
        "marketing_tag": "Interactive Keyboard",
    },
    {
        "id": "04",
        "slug": "notation_chords_klassik_light",
        "category": "exercises",
        "theme": "morgentau",
        "appearance": "light",
        "title_de": "Notenlesen & Akkorde im Notensystem",
        "title_en": "Sight-Reading & Chords on the Staff",
        "caption_de": "Gestochen scharfes SVG-Notensystem mit Dreiklängen und Umkehrungen samt sofortiger visueller wie akustischer Rückmeldung.",
        "caption_en": "Crisp vector staff notation for triads and inversions with instant visual and musical feedback.",
        "marketing_tag": "Music Reading",
    },
    {
        "id": "05",
        "slug": "rhythm_dictation_jazz_dark",
        "category": "exercises",
        "theme": "abenddaemmerung",
        "appearance": "dark",
        "title_de": "Rhythmus-Diktat mitten in der Eingabe",
        "title_en": "Rhythm Dictation Mid-Input (Dark Mode)",
        "caption_de": "Gezeichnete Rhythmus-Notation im 4-Schlag-Raster mit bereits gelösten Schlägen – im augenschonenden Jazz-Dunkelmodus.",
        "caption_en": "Hand-crafted rhythm notation with solved beats building up live in the dark Jazz theme.",
        "marketing_tag": "Dark Mode / Rhythm",
    },
    {
        "id": "06",
        "slug": "exam_result_review_folk_light",
        "category": "exercises",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Prüfungs-Auswertung („Bestanden“ + Hör-Rückschau)",
        "title_en": "Exam Results (“Passed” + Audio Review)",
        "caption_de": "Bestandene Kategorie-Prüfung (80 %) mit klarer Auswertung und direkter A/B-Hör-Rückschau („Deine Wahl“ vs. „Gesucht“).",
        "caption_en": "Passed category exam (80%) with clear breakdown and direct side-by-side audio review for missed questions.",
        "marketing_tag": "Exam Mode",
    },
    {
        "id": "07",
        "slug": "warmup_arpeggio_folk_light",
        "category": "exercises",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Einsing-Helfer mit Live-Klaviatur",
        "title_en": "Vocal Warmup with Live Keyboard",
        "caption_de": "Laufendes Einsingen mit Arpeggio-Führung, Stimmumfang-Steuerung und mitlaufender, leuchtender Live-Klaviatur.",
        "caption_en": "Active vocal warmup with arpeggio guide, vocal range controls, and animated live keyboard highlights.",
        "marketing_tag": "Vocal Warmup",
    },
    {
        "id": "08",
        "slug": "tools_hub_jazz_light",
        "category": "tools",
        "theme": "abenddaemmerung",
        "appearance": "light",
        "title_de": "Werkzeugkasten (10 Praxis-Tools)",
        "title_en": "Practice Toolkit (10 Tools)",
        "caption_de": "Alle 10 Praxis-Werkzeuge an einem Ort: Metronom, Stimmgerät, Bordun, Freies Spiel, Klaviatur-Guide, Griffbrett, Quintenzirkel, Kapodaster, Transponierer und Nashville.",
        "caption_en": "All 10 practice tools in one place: metronome, tuner, drone, free play, keyboard guide, fretboard, circle of fifths, capo, transposer, and Nashville.",
        "marketing_tag": "Toolkit / Store #4",
    },
    {
        "id": "09",
        "slug": "metronome_active_folk_light",
        "category": "tools",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Praxis-Metronom in Aktion (108 BPM)",
        "title_en": "Practice Metronome in Action (108 BPM)",
        "caption_de": "Laufendes Metronom mit Tap-Tempo, Betonungsmustern, Unterteilungen und klarem visuellem Akzent-Impuls auf Schlag 1.",
        "caption_en": "Active metronome with tap tempo, custom beat accents, subdivisions, and crisp visual downbeat pulse.",
        "marketing_tag": "Metronome",
    },
    {
        "id": "10",
        "slug": "fretboard_as_tab_folk_light",
        "category": "tablature",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Gitarren-Griffbrett mit „Als Tab“-Ansicht",
        "title_en": "Guitar Fretboard with “As Tab” View",
        "caption_de": "Akkorde und Tonleitern gleichzeitig auf dem Griffbrett, im Notensystem und als Tabulatur mit mitlaufendem Spiel-Marker.",
        "caption_en": "Chords and scales shown simultaneously on the guitar neck, on the staff, and as live tablature with a moving playhead.",
        "marketing_tag": "Guitar & Tab / Store #3",
    },
    {
        "id": "11",
        "slug": "nashville_capo_klassik_dark",
        "category": "tools",
        "theme": "morgentau",
        "appearance": "dark",
        "title_de": "Nashville-Zahlensystem (12-Tonarten-Matrix)",
        "title_en": "Nashville Number System (12-Key Matrix)",
        "caption_de": "Tonarten-Diagramm mit Kapodaster-Übersetzer, hörbaren Stufen-Akkorden und 12-Tonarten-Matrix für Band & Songwriting.",
        "caption_en": "Interactive chord degree chart with capo translator, playable chords, and full 12-key matrix for bands and songwriters.",
        "marketing_tag": "Nashville / USP",
    },
    {
        "id": "12",
        "slug": "circle_of_fifths_jazz_light",
        "category": "tools",
        "theme": "abenddaemmerung",
        "appearance": "light",
        "title_de": "Interaktiver Quintenzirkel",
        "title_en": "Interactive Circle of Fifths",
        "caption_de": "Visuelles Klangrad mit Dur-/Moll-Parallelen, Vorzeichen und hörbaren Stufen-Akkorden im Jazz-Theme.",
        "caption_en": "Visual interactive circle of fifths with major/minor rings, key signatures, and playable diatonic chords.",
        "marketing_tag": "Theory Visual",
    },
    {
        "id": "13",
        "slug": "knowledge_article_folk_dark",
        "category": "knowledge",
        "theme": "waldlichtung",
        "appearance": "dark",
        "title_de": "Wissensartikel mit Hörbeispielen",
        "title_en": "Knowledge Article with Audio Demos",
        "caption_de": "Tiefgehende Musiktheorie-Artikel in 10 Sprachen mit direkt abspielbaren Klangbeispielen und Querverweisen zu Übungen.",
        "caption_en": "In-depth music theory articles in 10 languages with directly playable audio demos and links to practice exercises.",
        "marketing_tag": "Editorial Depth",
    },
    {
        "id": "14",
        "slug": "home_metal_mascot_dark",
        "category": "themes",
        "theme": "metal",
        "appearance": "dark",
        "title_de": "Metal-Theme & Metal-HD-Lauscher",
        "title_en": "Metal Theme & Metal HD Mascot",
        "caption_de": "Das eigenständige Metal-Theme bringt eigene Metal-HD-Maskottchen-Posen und kantiges Obsidian-UI mit.",
        "caption_en": "The dedicated Metal theme switches live to custom Metal HD mascot poses and a sharp obsidian UI.",
        "marketing_tag": "Branding / Theme Showcase",
    },
    {
        "id": "15",
        "slug": "mixer_reverb_folk_light",
        "category": "audio",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Instrumenten-Mixer, Klavierklang & Raumhall",
        "title_en": "Instrument Mixer, Piano Sound & Reverb",
        "caption_de": "7 gesampelte Instrumente, drei Klavierklänge (Fokus, Natürlich, Warm) und individueller Raumhall – 100 % offline erzeugt.",
        "caption_en": "7 sampled instruments, three piano voicings (Focus, Natural, Warm), and per-instrument room reverb — 100% offline.",
        "marketing_tag": "Audio Quality",
    },
    {
        "id": "16",
        "slug": "explorer_mode_home_folk_light",
        "category": "start",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Entdecker-Modus (Kinder & Einsteiger)",
        "title_en": "Explorer Mode (Kids & Beginners)",
        "caption_de": "Aufgeräumter Einstieg ohne Profi-Bereiche – mit kindgerechtem Lernpfad und optionaler 4-stelliger Eltern-PIN.",
        "caption_en": "Focused beginner view hiding advanced areas — with a kid-friendly learning path and optional 4-digit parent PIN.",
        "marketing_tag": "Kids & Beginners",
    },
    {
        "id": "17",
        "slug": "account_profile_folk_light",
        "category": "account",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Mein Konto (Kalender, Knifflig & Meilensteine)",
        "title_en": "My Account (Calendar, Tricky Spots & Milestones)",
        "caption_de": "Persönlicher Übe-Kalender, Wochenziel, „Gerade knifflig“-Übersicht, Meilensteine, eigene Mixe und Farbdesigner – 100 % lokal.",
        "caption_en": "Personal practice calendar, weekly goal, tricky-spots list, milestones, practice mixes, and theme designer — 100% local.",
        "marketing_tag": "Local Account",
    },
    {
        "id": "18",
        "slug": "daily_round_summary_folk_light",
        "category": "start",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Tagesrunde · Persönlicher Rückblick & Zugabe",
        "title_en": "Daily Round · Personal Summary & Encore",
        "caption_de": "Abgeschlossene Tagesrunde mit konkretem persönlichem Lernerfolg, grünem Wochen-Übestreifen und freiwilliger musikalischer Zugabe.",
        "caption_en": "Completed daily round highlighting a real personal milestone, weekly practice strip, and optional musical encore.",
        "marketing_tag": "Daily Round / Store #1",
    },
    {
        "id": "19",
        "slug": "learning_path_detail_folk_light",
        "category": "paths",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Lernpfad „Songs nach Gehör“ im Fortschritt",
        "title_en": "Learning Path “Songs by Ear” in Progress",
        "caption_de": "Strukturierter Lernpfad mit abgehakten Etappen, Fortschrittsbalken, nächster Empfehlung und integriertem „Mein Hörvergleich“.",
        "caption_en": "Structured learning path showing completed stages, progress bar, next recommended step, and built-in “My Listening Check”.",
        "marketing_tag": "Learning Paths / Store #5",
    },
    {
        "id": "20",
        "slug": "hearing_comparison_result_folk_light",
        "category": "paths",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Mein Hörvergleich (Vorher-Nachher 7/12 → 10/12)",
        "title_en": "My Listening Check (Before & After 7/12 → 10/12)",
        "caption_de": "Echter persönlicher Vorher-Nachher-Vergleich mit zwei Daten und hörbarem Rückblick auf einen früher verwechselten Akkord.",
        "caption_en": "Personal before-and-after listening check across two dates with an audio replay of a chord you previously mixed up.",
        "marketing_tag": "Measurable Progress",
    },
    {
        "id": "21",
        "slug": "tab_ear_compare_folk_light",
        "category": "tablature",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Tab nach Gehör · Aktiver A/B-Fehlervergleich",
        "title_en": "Tab by Ear · Active A/B Comparison",
        "caption_de": "Gitarren-Riff mit Rhythmus im direkten Hörvergleich: „Deine Wahl“ gegen „Gesucht“ mit markierter Abweichung und Hörtipp.",
        "caption_en": "Guitar riff with rhythm in active A/B comparison: “Your pick” vs. “Target” with highlighted mismatch and listening cue.",
        "marketing_tag": "Tablature / Store #3",
    },
    {
        "id": "22",
        "slug": "tab_place_chord_metal_dark",
        "category": "tablature",
        "theme": "metal",
        "appearance": "dark",
        "title_de": "Griffe setzen auf dem Tab-Griffbrett (Metal)",
        "title_en": "Find the Frets on the Tab Board (Metal)",
        "caption_de": "Akkord direkt auf dem interaktiven 5-Bund-Tab-Griffbrett gesetzt und geprüft – im kantigen Metal-Dunkel-Look.",
        "caption_en": "Chord placed and verified directly on the interactive 5-fret tab fretboard — shown in the dark Metal theme.",
        "marketing_tag": "Interactive Tab / Metal",
    },
    {
        "id": "23",
        "slug": "melody_dictation_action_klassik_light",
        "category": "exercises",
        "theme": "morgentau",
        "appearance": "light",
        "title_de": "Freies Melodiediktat mit Noten-Editor & Prüfung",
        "title_en": "Free Melody Dictation with Staff Editor & Check",
        "caption_de": "Selbst notierte Takte im SVG-Notensystem mit Takt-Prüfung (Takt 1 bestätigt, gezielter Hinweis für Takt 2) und Noten-Steuerleiste.",
        "caption_en": "Self-written bars on the SVG staff with per-bar checking (bar 1 confirmed, targeted hint for bar 2) and notation toolbar.",
        "marketing_tag": "Free Dictation / Store #2",
    },
    {
        "id": "24",
        "slug": "jazz_phrases_swing_jazz_dark",
        "category": "exercises",
        "theme": "abenddaemmerung",
        "appearance": "dark",
        "title_de": "Jazzphrasen mit Swing im Jazz-Dunkelmodus",
        "title_en": "Jazz Phrases with Swing (Dark Jazz Theme)",
        "caption_de": "Kurzes Jazz-Motiv mit Swing-Hinweis, drei Notenbildern zum Vergleichen und direkter musikalischer Auflösung.",
        "caption_en": "Short jazz motif with swing cue, three rhythmic staff options to compare, and instant musical feedback.",
        "marketing_tag": "Jazz & Swing",
    },
    {
        "id": "25",
        "slug": "soundstage_mix_analog_dark",
        "category": "exercises",
        "theme": "analogstudio",
        "appearance": "dark",
        "title_de": "Soundstage · Band-Mix im Stereo-Panorama",
        "title_en": "Soundstage · Band Mix Stereo Panorama",
        "caption_de": "Echter Band-Loop im Stereo-Halbkreis aufgelöst – alle Instrumente im Panorama plus eigener Tipp-Vergleich im Analogstudio-Theme.",
        "caption_en": "Full band loop revealed on a stereo semicircle panorama with all instrument positions and user-guess comparison in Analog Studio.",
        "marketing_tag": "Band Loops / Store #4",
    },
    {
        "id": "26",
        "slug": "tuner_live_folk_dark",
        "category": "tools",
        "theme": "waldlichtung",
        "appearance": "dark",
        "title_de": "Chromatisches Stimmgerät live auf A4 (440 Hz)",
        "title_en": "Chromatic Tuner Live Locked on A4 (440 Hz)",
        "caption_de": "Live-Stimmgerät mit sauber eingerastetem Ton (A4 · 440,0 Hz · +0,4 ct), präzisem Zeigerinstrument, Spektrum und Saitenwahl.",
        "caption_en": "Live chromatic tuner locked right in tune (A4 · 440.0 Hz · +0.4 ct) with needle gauge, spectrum view, and string selector.",
        "marketing_tag": "Live Tuner Tool",
    },
    {
        "id": "27",
        "slug": "why_sound_bridge_folk_light",
        "category": "knowledge",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Wissensbrücke „Warum klingt das so?“",
        "title_en": "Knowledge Bridge “Why Does It Sound Like That?”",
        "caption_de": "Direkt aus der Übung geöffnet: vergleicht deine gewählte Antwort mit dem gesuchten Klang – samt Erklärung und Abspielknöpfen.",
        "caption_en": "Opened straight from an active exercise: compares your pick with the target sound, complete with explanation and audio buttons.",
        "marketing_tag": "Hear & Understand / Store #2",
    },
    {
        "id": "28",
        "slug": "color_vision_themes_deutan_light",
        "category": "themes",
        "theme": "cvd-deutan",
        "appearance": "light",
        "title_de": "Farbsehschwäche-Themes (Grünschwäche aktiv)",
        "title_en": "Color Vision Themes (Green-Weak Active)",
        "caption_de": "Vier geprüfte Farbsehschwäche-Themes (Protan, Deutan, Tritan, Achromatopsie) mit Live-Vorschau, Helligkeitskontrast und Mustern.",
        "caption_en": "Four tested color-vision themes (protan, deutan, tritan, achromatopsia) with live preview, luminance contrast, and dashed patterns.",
        "marketing_tag": "Accessibility / Store #6",
    },
    {
        "id": "29",
        "slug": "homework_qr_share_folk_light",
        "category": "knowledge",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "QR-Hausaufgaben für den Musikunterricht",
        "title_en": "QR Homework Links for Music Lessons",
        "caption_de": "Übungen und Mixe direkt als QR-Code oder Link mit Schülerinnen und Schülern teilen – ganz ohne Login oder Server.",
        "caption_en": "Share exercises and practice mixes directly with students via QR code or link — zero logins, zero servers.",
        "marketing_tag": "Teaching & Classroom",
    },
]


def find_chrome() -> str:
    for path in CHROME_CANDIDATES:
        if path and os.path.isfile(path):
            return path
    raise FileNotFoundError(
        "Google Chrome/Chromium wurde nicht gefunden. Bitte Chrome installieren oder Pfad über --chrome angeben."
    )


def get_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def read_app_version() -> dict:
    txt = (ROOT / "version.js").read_text(encoding="utf-8")
    name = re.search(r'name:\s*"([^"]+)"', txt)
    build = re.search(r'build:\s*(\d+)', txt)
    date = re.search(r'date:\s*"([^"]+)"', txt)
    return {
        "name": name.group(1) if name else "unknown",
        "build": int(build.group(1)) if build else 0,
        "date": date.group(1) if date else "",
    }


def read_git_commit() -> str:
    try:
        return subprocess.check_output(
            ["git", "rev-parse", "--short", "HEAD"], cwd=ROOT, stderr=subprocess.DEVNULL
        ).decode().strip()
    except Exception:
        return "unknown"


class QuietHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


class ThreadedTCPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def start_static_server(directory: Path):
    handler = functools.partial(QuietHTTPRequestHandler, directory=str(directory))
    server = ThreadedTCPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, port


class SimpleCDPClient:
    """Minimaler RFC-6455 WebSocket-Client für Chrome DevTools Protocol (nur Python-Stdlib)."""

    def __init__(self, ws_url: str, timeout: float = 30.0):
        m = re.match(r"^ws://([^:/]+):(\d+)(/.*)$", ws_url)
        if not m:
            raise ValueError(f"Ungültige WebSocket-URL: {ws_url}")
        host, port, path = m.group(1), int(m.group(2)), m.group(3)
        self.sock = socket.create_connection((host, port), timeout=timeout)
        self.sock.settimeout(timeout)
        self._buf = bytearray()
        self._msg_id = 0

        key = base64.b64encode(os.urandom(16)).decode()
        req = (
            f"GET {path} HTTP/1.1\r\n"
            f"Host: {host}:{port}\r\n"
            f"Upgrade: websocket\r\n"
            f"Connection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {key}\r\n"
            f"Sec-WebSocket-Version: 13\r\n\r\n"
        )
        self.sock.sendall(req.encode("ascii"))
        resp = b""
        while b"\r\n\r\n" not in resp:
            chunk = self.sock.recv(4096)
            if not chunk:
                raise ConnectionError("WebSocket-Handshake abgebrochen")
            resp += chunk
        header, rest = resp.split(b"\r\n\r\n", 1)
        if b"101" not in header.split(b"\r\n", 1)[0]:
            raise ConnectionError(f"WebSocket-Handshake fehlgeschlagen: {header.decode(errors='ignore')}")
        self._buf.extend(rest)

    def close(self):
        try:
            self.sock.close()
        except Exception:
            pass

    def _recv_exact(self, n: int) -> bytes:
        while len(self._buf) < n:
            chunk = self.sock.recv(65536)
            if not chunk:
                raise ConnectionError("WebSocket-Verbindung geschlossen")
            self._buf.extend(chunk)
        out = bytes(self._buf[:n])
        del self._buf[:n]
        return out

    def _send_frame(self, payload: bytes, opcode: int = 0x1):
        mask = os.urandom(4)
        length = len(payload)
        header = bytearray([0x80 | opcode])
        if length < 126:
            header.append(0x80 | length)
        elif length < 65536:
            header.append(0x80 | 126)
            header.extend(struct.pack("!H", length))
        else:
            header.append(0x80 | 127)
            header.extend(struct.pack("!Q", length))
        header.extend(mask)
        masked = bytes(b ^ mask[i & 3] for i, b in enumerate(payload))
        self.sock.sendall(bytes(header) + masked)

    def _recv_message(self) -> str:
        fragments = []
        while True:
            b1, b2 = self._recv_exact(2)
            fin = (b1 & 0x80) != 0
            opcode = b1 & 0x0F
            masked = (b2 & 0x80) != 0
            length = b2 & 0x7F
            if length == 126:
                length = struct.unpack("!H", self._recv_exact(2))[0]
            elif length == 127:
                length = struct.unpack("!Q", self._recv_exact(8))[0]
            mask_key = self._recv_exact(4) if masked else None
            data = self._recv_exact(length)
            if mask_key:
                data = bytes(b ^ mask_key[i & 3] for i, b in enumerate(data))
            if opcode == 0x8:
                raise ConnectionError("WebSocket vom Server geschlossen")
            if opcode == 0x9:  # Ping -> Pong
                self._send_frame(data, opcode=0xA)
                continue
            if opcode == 0xA:  # Pong
                continue
            fragments.append(data)
            if fin:
                return b"".join(fragments).decode("utf-8", errors="replace")

    def call(self, method: str, params: dict | None = None) -> dict:
        self._msg_id += 1
        target_id = self._msg_id
        payload = json.dumps({"id": target_id, "method": method, "params": params or {}}).encode("utf-8")
        self._send_frame(payload, opcode=0x1)
        while True:
            raw = self._recv_message()
            msg = json.loads(raw)
            if msg.get("id") == target_id:
                if "error" in msg:
                    raise RuntimeError(f"CDP-Fehler bei {method}: {msg['error']}")
                return msg.get("result", {})

    def eval_js(self, expression: str, await_promise: bool = True):
        res = self.call(
            "Runtime.evaluate",
            {
                "expression": expression,
                "returnByValue": True,
                "awaitPromise": await_promise,
            },
        )
        if "exceptionDetails" in res:
            details = res["exceptionDetails"]
            desc = details.get("exception", {}).get("description") or details.get("text") or str(details)
            raise RuntimeError(f"JS-Fehler: {desc}")
        return res.get("result", {}).get("value")


def build_init_script(lang: str, native_mock: bool) -> str:
    """Erzeugt ein realistisches, aktiv genutztes Demo-Profil (Tagesrunde, Lernpfad, Kalender, Hörvergleich)."""
    user_name = "Lena" if lang == "de" else "Alex"
    visual = {
        "appearance": "light",
        "theme": "waldlichtung",
        "language": lang,
        "autoNextAfterCorrect": False,
        "playCorrectAnswerAudio": False,
        "onboardingDone": True,
        "explorerMode": False,
        "explorerPinHash": "",
    }
    native_js = ""
    if native_mock:
        native_js = """
        window.Capacitor = {
          isNativePlatform: () => true,
          getPlatform: () => "ios",
          Plugins: {}
        };
        """
    return f"""
    (() => {{
      window.__shotErrors = [];
      window.addEventListener("error", (e) => {{
        window.__shotErrors.push(`${{e.filename || ""}}:${{e.lineno || 0}} ${{e.message || e}}`);
      }});
      window.addEventListener("unhandledrejection", (e) => {{
        window.__shotErrors.push(`unhandledrejection: ${{String(e.reason || e)}}`);
      }});

      const now = new Date();
      const todayIdx = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
      const dayKey = (offsetDays) => {{
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offsetDays);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${{y}}-${{m}}-${{day}}`;
      }};

      // Realistische Übungstage der letzten drei Wochen (Kalender & Wochen-Streifen lebendig)
      const practiceDayList = [];
      const practiceDayCounts = {{}};
      const practiceDaySeconds = {{}};
      const practiceDayLog = {{}};
      [
        [-18, 12, 480], [-16, 15, 660], [-14, 18, 780], [-11, 14, 540],
        [-10, 22, 960], [-8, 12, 480], [-6, 16, 720], [-4, 14, 600],
        [-3, 18, 840], [-1, 16, 660], [0, 12, 540]
      ].forEach(([off, done, secs]) => {{
        const k = dayKey(off);
        practiceDayList.push(k);
        practiceDayCounts[k] = done;
        practiceDaySeconds[k] = secs;
        practiceDayLog[k] = {{ count: done, seconds: secs, modes: ["interval-chords", "cadence", "tab-ear"] }};
      }});

      // Realistischer Hörvergleich Dur/Moll (Ausgangstest vor 10 Tagen: 7/12 → heute: 10/12)
      const orderA = [0, 3, 7, 1, 5, 10, 2, 8, 4, 6, 9, 11];
      const majorIdsA = [0, 3, 5, 7, 8, 10];
      const answersA = orderA.map((id, idx) => {{
        const truth = majorIdsA.includes(id) ? "major" : "minor";
        // 5 gezielte Fehler im Ausgangstest (Ergebnis: 7/12)
        if ([1, 3, 6, 8, 10].includes(idx)) return truth === "major" ? "minor" : "major";
        return truth;
      }});
      const orderB = [2, 5, 0, 9, 3, 11, 7, 4, 1, 8, 6, 10];
      const answersB = orderB.map((id, idx) => {{
        const truth = majorIdsA.includes(id) ? "minor" : "major";
        // 2 Fehler im Folgedurchgang (Ergebnis: 10/12 → +3 Fortschritt!)
        if ([4, 9].includes(idx)) return truth === "major" ? "minor" : "major";
        return truth;
      }});

      // Freigeschaltete Meilensteine (u. a. schaltet Bonus-Themes bis Analogstudio frei)
      const unlockedIds = [
        "first-sound", "category-explorer", "knowledge-reader", "tool-explorer",
        "mastered-first", "mastered-five", "streak-5", "streak-10", "tritone-tamer",
        "interval-all-directions", "cadence-minor-ear", "rhythm-allrounder",
        "exam-first", "exam-five-total", "path-first-stage",
        "days-3", "days-7", "days-21", "day-time-15", "solved-50", "solved-250",
        "soundstage-ear", "chord-sight-reader", "sing-session"
      ];
      const unlockedMap = {{}};
      unlockedIds.forEach((id, i) => {{ unlockedMap[id] = Date.now() - (24 - i) * 86400000; }});

      // Abgehakte Stufen für „Songs nach Gehör“ & „Tabs lesen lernen“ (8-er Mastered-Tupel gemäß sanitizeLevelStats)
      const mastered = (dayOff) => [20, 1048575, todayIdx + dayOff, 3, 1, 0, todayIdx + dayOff + 14, 0];
      const practiced = (dayOff) => [8, 191, todayIdx + dayOff];

      const profile = {{
        schemaVersion: 26,
        name: {json.dumps(user_name)},
        role: "hobby",
        instruments: ["Klavier", "Gitarre"],
        focus: "harmony",
        focuses: ["harmony", "rhythm"],
        notation: {json.dumps("de" if lang == "de" else "en")},
        notationManual: false,
        intervalNotation: {json.dumps("de" if lang == "de" else "en")},
        intervalNotationManual: false,
        hasPracticed: true,
        showHomeQuickMixes: false,
        exerciseTutorials: false,
        singAlongTips: false,
        singAlongIntroDone: true,
        modesRootHintSeen: true,
        chordRootHintSeen: true,
        cadenceKeyHintSeen: true,
        showAchievements: false,
        showProgressHints: true,
        weeklyGoalDays: 4,
        dailyRoundLength: 12,
        learningPath: {{ activeId: "songs-by-ear", startedDay: todayIdx - 14 }},
        hearingComparisons: {{
          majorMinor: {{
            baseline: {{ day: todayIdx - 10, planVersion: 1, variant: "A", order: orderA, answers: answersA }},
            followUp: {{ day: todayIdx, planVersion: 1, variant: "B", order: orderB, answers: answersB }}
          }}
        }},
        levelStats: {{
          "chord-arp-up:0": mastered(-13),
          "chord-arp-up:1": mastered(-11),
          "interval-chords:0": mastered(-12),
          "interval-chords:1": mastered(-9),
          "interval-melodic:1": mastered(-7),
          "cadence:1": mastered(-5),
          "cadence:1:last": mastered(-5),
          "cadence:2:last": practiced(-1),
          "cadence-minor:1:last": practiced(-2),
          "tab-read:1": mastered(-6),
          "tab-read:2": mastered(-4),
          "tab-ear:1": mastered(-3),
          "tab-ear:2": practiced(-1),
          "rhythm-dictation:1": mastered(-5),
          "rhythm-dictation:2": practiced(-1)
        }},
        reviewWeights: {{
          "interval-melodic": {{ "m6": [3.4, todayIdx - 1], "tritone": [2.8, todayIdx - 2] }},
          "interval-chords": {{ "dim": [3.2, todayIdx - 1], "m7b5": [2.5, todayIdx - 2] }},
          "cadence": {{ "VI": [2.9, todayIdx - 1] }}
        }},
        reviewConfusions: {{
          "interval-melodic": {{ "m6->M6": [3, todayIdx - 1] }},
          "interval-chords": {{ "dim->min": [3, todayIdx - 1] }}
        }},
        examHistory: [
          {{
            id: "ex_demo_1",
            examId: "cadence_l1",
            category: "cadence",
            title: {json.dumps("Kadenzen · Stufe 1" if lang == "de" else "Cadences · Level 1")},
            score: 9,
            total: 10,
            pct: 90,
            durationSec: 142,
            passed: true,
            strict: false,
            timestamp: Date.now() - 4 * 86400000
          }},
          {{
            id: "ex_demo_2",
            examId: "interval_l1",
            category: "interval",
            title: {json.dumps("Intervalle · Stufe 1" if lang == "de" else "Intervals · Level 1")},
            score: 8,
            total: 10,
            pct: 80,
            durationSec: 128,
            passed: true,
            strict: false,
            timestamp: Date.now() - 2 * 86400000
          }}
        ],
        mixes: [
          {{
            id: "mix_demo_week",
            name: {json.dumps("Wochen-Mix: Gehör & Gitarre" if lang == "de" else "Weekly Mix: Ear & Guitar")},
            items: [
              {{ mode: "interval-chords", level: 1, count: 4 }},
              {{ mode: "cadence", level: 2, count: 4 }},
              {{ mode: "tab-ear", level: 3, count: 4 }}
            ]
          }}
        ],
        achievements: {{
          unlocked: unlockedMap,
          stats: {{
            practiceDays: practiceDayList,
            practiceDayCounts: practiceDayCounts,
            practiceDaySeconds: practiceDaySeconds,
            practiceDayLog: practiceDayLog,
            bestPracticeDaySeconds: 960,
            solvedCount: 286,
            dailyRoundsCompleted: 8,
            knowledgeSeen: ["article:art-song-tricks", "article:art-4chords", "article:art-functional"]
          }}
        }}
      }};

      try {{
        localStorage.clear();
        localStorage.setItem("lauschebaer_practice_stats_v1", "on");
        localStorage.setItem("lauschebaer_visual_prefs_v1", {json.dumps(json.dumps(visual))});
        localStorage.setItem("lauschebaer_profile_v1", JSON.stringify(profile));
      }} catch (_e) {{}}
      {native_js}
    }})();
    """


def build_shot_js(shot_id: str, lang: str, theme: str, appearance: str) -> str:
    return f"""
    (async () => {{
      const wait = (ms) => new Promise(r => setTimeout(r, ms));
      const raf2 = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

      // Splash & Onboarding sicher ausblenden
      document.getElementById("startupSplash")?.remove();
      document.getElementById("welcomeOnboarding")?.classList.add("hidden");
      document.body.classList.remove("onboarding-open");

      // Audio stumm & sofort fertig, damit keine echten Audio-Hänger entstehen
      if (typeof audioEngine !== "undefined" && audioEngine) {{
        audioEngine.isMuted = true;
        audioEngine.ensureReady = async () => true;
        audioEngine.playNote = () => {{}};
        audioEngine.playChord = () => {{}};
        audioEngine.playArpeggio = () => {{}};
        audioEngine.playInterval = () => {{}};
        audioEngine.playPercussion = () => {{}};
        audioEngine.triggerPercussion = () => {{}};
        audioEngine.playRootPad = () => {{}};
        audioEngine.playIntonationCue = () => {{}};
        audioEngine.playMelody = () => {{}};
      }}

      // Laufende Zustände & Modals sauber zurücksetzen
      if (typeof stopPlayback === "function") stopPlayback();
      if (typeof stopMetronome === "function" && state?.metronome?.running) stopMetronome();
      if (typeof stopTuner === "function") try {{ stopTuner(); }} catch (_e) {{}}
      if (typeof clearWarmupTimers === "function") clearWarmupTimers();
      if (typeof clearFretboardTimers === "function") clearFretboardTimers();
      if (typeof stopExerciseTutorial === "function") stopExerciseTutorial({{ silent: true }});
      if (typeof closeHearingComparison === "function" && typeof isHearingComparisonActive === "function" && isHearingComparisonActive()) {{
        try {{ closeHearingComparison({{ silent: true }}); }} catch (_e) {{}}
      }}
      if (typeof closeWhySoundModal === "function") try {{ closeWhySoundModal(); }} catch (_e) {{}}
      if (typeof closeSettingsSubView === "function") try {{ closeSettingsSubView(); }} catch (_e) {{}}
      if (typeof closeAllModals === "function") closeAllModals();
      if (typeof setModalVisibility === "function") setModalVisibility(null);
      document.querySelectorAll(".modal-backdrop").forEach(el => el.classList.add("modal-hidden"));

      // Meilenstein-Toasts im Screenshot-Modus ausblenden
      const hideAppToast = () => {{
        const t = document.getElementById("appToast");
        if (t) {{
          t.classList.remove("is-visible", "is-success", "is-error", "has-action");
          t.classList.add("hidden");
          t.textContent = "";
        }}
      }};
      hideAppToast();

      // Profil-State stabilisieren
      if (state.profile) {{
        state.profile.name = {json.dumps("Lena" if lang == "de" else "Alex")};
        state.profile.focus = "harmony";
        state.profile.focuses = ["harmony", "rhythm"];
        state.profile.hasPracticed = true;
        state.profile.exerciseTutorials = false;
        state.profile.singAlongTips = false;
        state.profile.singAlongIntroDone = true;
        state.profile.modesRootHintSeen = true;
        state.profile.chordRootHintSeen = true;
        state.profile.cadenceKeyHintSeen = true;
        state.profile.showAchievements = false;
        state.profile.showProgressHints = true;
      }}
      if (typeof dismissModesRootHint === "function") dismissModesRootHint(true);
      if (typeof dismissCadenceKeyHint === "function") dismissCadenceKeyHint(true);

      // Entdecker-Modus nur für Shot 16 aktivieren
      const wantExplorer = {json.dumps(shot_id == "16")};
      state.settings.explorerMode = wantExplorer;
      state.settings.explorerPinHash = wantExplorer && typeof hashExplorerPin === "function" ? hashExplorerPin("2580") : "";
      if (typeof syncExplorerModeUI === "function") syncExplorerModeUI();

      // Sprache, Theme & Appearance setzen
      state.settings.language = {json.dumps(lang)};
      state.settings.theme = {json.dumps(theme)};
      state.settings.appearance = {json.dumps(appearance)};
      state.settings.autoNextAfterCorrect = false;
      state.settings.playCorrectAnswerAudio = false;
      state.settings.onboardingDone = true;
      if (typeof applyAppLanguage === "function") applyAppLanguage({json.dumps(lang)}, false);
      if (typeof applyThemeAndAppearance === "function") {{
        applyThemeAndAppearance({json.dumps(theme)}, {json.dumps(appearance)});
      }} else {{
        document.documentElement.setAttribute("data-theme", {json.dumps(theme)});
        document.documentElement.setAttribute("data-appearance", {json.dumps(appearance)});
      }}

      // Lazy-Bundles sicher abwarten (HD-Maskottchen, Metal-HD, Wissen für DE/EN)
      if ({json.dumps(theme == "metal")}) {{
        if (typeof loadMascotMetalBundle === "function") await loadMascotMetalBundle();
        if (typeof loadMascotMetalHdBundle === "function") await loadMascotMetalHdBundle();
      }} else {{
        if (typeof loadMascotHdBundle === "function") await loadMascotHdBundle();
      }}
      if (typeof refreshMascotsForCurrentTheme === "function") refreshMascotsForCurrentTheme();

      const ensureKnowledgeReady = () => new Promise(resolve => {{
        if (typeof ensureKnowledgeLanguageLoaded !== "function") return resolve(true);
        let settled = false;
        const done = () => {{ if (!settled) {{ settled = true; resolve(true); }} }};
        const started = ensureKnowledgeLanguageLoaded({json.dumps(lang)}, done);
        if (!started) done();
        setTimeout(done, 2500);
      }});

      // Sauberer Ausgangszustand
      if (state.exam?.active && typeof cleanupActiveExamState === "function") {{
        cleanupActiveExamState({{ resetToPractice: true }});
      }}
      state.streakState = {{ count: 0, activeNoticeMilestone: 0, scopeKey: null }};

      const findChoiceButton = (targetKey, targetSymbol) => {{
        const btns = Array.from(document.querySelectorAll("#optionsGrid button, #degreeButtonsGrid button, .degrees-grid button, .degree-btn"));
        const norm = (s) => String(s || "").trim().toLowerCase();
        const exactSym = norm(targetSymbol);
        const exactKey = norm(targetKey);
        return btns.find(b =>
          b.dataset.choice === targetKey ||
          b.dataset.choiceKey === targetKey ||
          b.dataset.key === targetKey ||
          b.dataset.degree === targetKey ||
          b.dataset.cell === targetKey
        ) || btns.find(b => {{
          const head = norm(b.querySelector(".degree-roman, .degree-symbol, .opt-main, strong, .chord-name, span")?.textContent);
          return (exactSym && head === exactSym) || (exactKey && head === exactKey);
        }}) || btns.find(b => {{
          const txt = norm(b.textContent);
          return (exactSym && txt === exactSym) || (exactKey && txt === exactKey);
        }}) || btns[0] || null;
      }};

      const shotId = {json.dumps(shot_id)};

      if (shotId === "01" || shotId === "14") {{
        state.currentQuoteIndex = shotId === "01" ? 0 : 84;
        switchView("home", {{ skipHistoryPush: true }});
        if (typeof refreshCurrentQuoteLocalization === "function") refreshCurrentQuoteLocalization();
        if (typeof syncHomeFocusHighlights === "function") syncHomeFocusHighlights();
        if (typeof renderHomeDailyRoundRow === "function") renderHomeDailyRoundRow();
        if (typeof renderHomeTrickyHint === "function") renderHomeTrickyHint();
        if (typeof renderHomeMascot === "function") renderHomeMascot();
        document.querySelector(".main-content")?.scrollTo(0, 0);

      }} else if (shotId === "02") {{
        await ensureKnowledgeReady();
        state.settings.mode = "cadence";
        state.settings.difficulty = 2;
        state.settings.cadencePos = "last";
        state.settings.keyMode = "easy";
        switchView("exercise", {{ skipHistoryPush: true }});
        const ex = state.currentExercise;
        const targetKey = ex?.targetItem?.key;
        const targetSym = ex?.targetItem?.symbol || ex?.targetItem?.label || targetKey;
        state.streakState = {{ count: 3, activeNoticeMilestone: 0, scopeKey: "cadence" }};
        const matchBtn = findChoiceButton(targetKey, targetSym);
        if (matchBtn && typeof handleAnswer === "function" && targetKey) {{
          handleAnswer(targetKey, matchBtn);
        }}

      }} else if (shotId === "03") {{
        state.settings.mode = "solfege";
        state.settings.solfegeDifficulty = 2;
        switchView("exercise", {{ skipHistoryPush: true }});
        const ex = state.currentExercise;
        const targetMidi = ex?.targetItem?.midi ?? ex?.targetMidi ?? ex?.midi;
        const keyBtn = (targetMidi != null && document.getElementById(`solfegeKey_${{targetMidi}}`)) ||
                       document.querySelector("#solfegeKeyboardWrap .piano-white-key.key-in-scale");
        if (keyBtn) keyBtn.click();

      }} else if (shotId === "04") {{
        state.settings.mode = "notation-chords";
        state.settings.notationDifficulty = 2;
        switchView("exercise", {{ skipHistoryPush: true }});
        const ex = state.currentExercise;
        const targetKey = ex?.targetItem?.key || ex?.correctKey;
        const targetSym = ex?.targetItem?.symbol || ex?.targetItem?.label || targetKey;
        const matchBtn = findChoiceButton(targetKey, targetSym);
        if (matchBtn && typeof handleAnswer === "function" && targetKey) {{
          handleAnswer(targetKey, matchBtn);
        }} else if (matchBtn) {{
          matchBtn.click();
        }}

      }} else if (shotId === "05") {{
        state.settings.mode = "rhythm-dictation";
        state.settings.rhythmDictationDifficulty = 2;
        switchView("exercise", {{ skipHistoryPush: true }});
        const ex = state.currentExercise;
        for (let step = 0; step < 2; step++) {{
          const beatKey = ex?.rhythmSlots?.[step]?.cell?.key || ex?.beats?.[step]?.key;
          const matchBtn = findChoiceButton(beatKey, beatKey);
          if (beatKey && typeof handleAnswer === "function") {{
            handleAnswer(beatKey, matchBtn);
          }} else if (matchBtn) {{
            matchBtn.click();
          }}
        }}

      }} else if (shotId === "06") {{
        startCategoryExam("cadence", "cadence_l2");
        if (state.exam) state.exam.startedWallMs = Date.now() - 158000;
        await raf2();
        const totalQ = state.exam?.totalQuestions || 10;
        for (let i = 0; i < totalQ && state.exam?.active; i++) {{
          const ex = state.currentExercise;
          const targetKey = ex?.targetItem?.key;
          const targetSym = ex?.targetItem?.symbol || ex?.targetItem?.label || targetKey;
          const btns = Array.from(document.querySelectorAll("#optionsGrid button, #degreeButtonsGrid button, .degrees-grid button, .degree-btn"));
          const rightBtn = findChoiceButton(targetKey, targetSym);
          const wrongBtn = btns.find(b => b !== rightBtn);
          const wantWrong = (i === 1 || i === 5) && wrongBtn;
          if (wantWrong && typeof handleAnswer === "function") {{
            const altKey = ex?.choices?.find(o => o.key !== targetKey)?.key || ex?.options?.find(o => o.key !== targetKey)?.key || "IV";
            handleAnswer(altKey, wrongBtn);
          }} else if (rightBtn && typeof handleAnswer === "function" && targetKey) {{
            handleAnswer(targetKey, rightBtn);
          }} else if (rightBtn) {{
            rightBtn.click();
          }}
          if (state.exam?.active && state.exam.currentIdx < state.exam.totalQuestions - 1 && typeof advanceExamQuestion === "function") {{
            advanceExamQuestion();
          }} else if (state.exam?.active && typeof completeCategoryExam === "function") {{
            state.exam.startedWallMs = Date.now() - 158000;
            completeCategoryExam();
          }}
        }}
        document.querySelector("#viewExamResult")?.scrollTo(0, 0);

      }} else if (shotId === "07") {{
        openWarmupView("arpeggio-focus", {{ returnView: "home" }});
        state.warmup.stepIndex = 1;
        state.warmup.status = "running";
        renderWarmupView();
        updateWarmupKeyboardHighlights(60, [60, 64, 67, 72]);

      }} else if (shotId === "08") {{
        switchView("tools", {{ skipHistoryPush: true }});

      }} else if (shotId === "09") {{
        openMetronomeView("tools");
        setMetronomeBpm(108);
        state.metronome.running = true;
        if (typeof syncMetronomeTransportUI === "function") syncMetronomeTransportUI();
        const tiles = document.querySelectorAll(".metro-beat-tile");
        tiles.forEach((t, idx) => {{
          t.classList.toggle("is-current", idx === 0);
          t.classList.toggle("is-beat-hit", idx === 0);
        }});
        document.getElementById("metroTapCircle")?.classList.add("is-beat-accent");
        document.getElementById("metroPendulumTrack")?.classList.add("swing-right", "is-accent-hit");

      }} else if (shotId === "10") {{
        // Griffbrett mit aktivem „Als Tab“-Streifen + leuchtendem Spiel-Marker auf gegriffenem Ton
        if (state.profile) state.profile.fretboardTab = true;
        openFretboardView("tools");
        await raf2();
        const tabBtn = document.getElementById("fbTabToggleBtn");
        if (tabBtn && tabBtn.getAttribute("aria-pressed") !== "true") {{
          tabBtn.click();
          await raf2();
        }}
        if (typeof markFretboardTabBeat === "function") markFretboardTabBeat(2, 5000);
        if (typeof pulseFretboardPosition === "function") pulseFretboardPosition(3, 2, 5000, 5000);

      }} else if (shotId === "11") {{
        openNashvilleView("tools");
        state.nashvilleState = {{ keyIdx: 7, mode: "major", capoKeyIdx: 9, capoMode: "major", capoFret: 2 }};
        renderNashvilleView();

      }} else if (shotId === "12") {{
        state.circleOfFifthsState = {{ idx: 2, ringMode: "major", tab: "chords" }};
        switchView("circle", {{ skipHistoryPush: true }});

      }} else if (shotId === "13") {{
        await ensureKnowledgeReady();
        openKnowledgeArticle("art-4chords");

      }} else if (shotId === "15") {{
        switchView("home", {{ skipHistoryPush: true }});
        openMixerModal();
        await wait(60);
        document.getElementById("mixerTabReverbBtn")?.click();

      }} else if (shotId === "16") {{
        state.currentQuoteIndex = 0;
        switchView("home", {{ skipHistoryPush: true }});
        if (typeof refreshCurrentQuoteLocalization === "function") refreshCurrentQuoteLocalization();
        if (typeof syncExplorerModeUI === "function") syncExplorerModeUI();
        if (typeof syncHomeFocusHighlights === "function") syncHomeFocusHighlights();

      }} else if (shotId === "17") {{
        switchView("space", {{ skipHistoryPush: true }});
        if (typeof renderProfileAccountView === "function") renderProfileAccountView();
        if (typeof renderPracticeCalendar === "function") renderPracticeCalendar();
        if (typeof renderSpaceTrickyList === "function") renderSpaceTrickyList();

      }} else if (shotId === "18") {{
        // Abgeschlossene Tagesrunde mit persönlicher Erfolgs-Schlagzeile & musikalischer Zugabe
        switchView("home", {{ skipHistoryPush: true }});
        await raf2();
        if (typeof openDailyRoundSummary === "function") {{
          openDailyRoundSummary({{
            kind: "daily",
            completed: true,
            done: 12,
            firstTry: 10,
            hasEncore: true,
            encoreTopic: "majorMinor",
            notes: {json.dumps(
              [
                "Den Moll-Dreiklang hast du zuletzt zweimal auf Anhieb erkannt.",
                "Aufwärmen: alle 4 Klänge sofort erkannt.",
                "Kadenzen Stufe 2: 3 von 4 auf Anhieb."
              ] if lang == "de" else [
                "You recognised the minor triad twice in a row on the first try.",
                "Warm-up: all 4 sounds right on the first try.",
                "Cadences Level 2: 3 of 4 on the first try."
              ]
            )}
          }});
        }}

      }} else if (shotId === "19") {{
        // Lernpfad „Songs nach Gehör“ mit echtem Fortschritt & Hörvergleich-Karte
        if (typeof openLearningPathDetail === "function") {{
          openLearningPathDetail("songs-by-ear");
        }} else {{
          switchView("paths", {{ skipHistoryPush: true }});
        }}

      }} else if (shotId === "20") {{
        // Mein Hörvergleich: 7/12 → 10/12 Vorher-Nachher-Ergebnis
        switchView("space", {{ skipHistoryPush: true }});
        await raf2();
        if (typeof openHearingComparisonResult === "function") {{
          openHearingComparisonResult("majorMinor");
        }}

      }} else if (shotId === "21") {{
        // Tab nach Gehör (Stufe 3: Riff mit Rhythmus) im aktiven A/B-Fehlervergleich
        state.settings.mode = "tab-ear";
        state.settings.tabEarLevel = 3;
        state.settings.tabInstrument = "guitar";
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        const ex = state.currentExercise;
        const wrongKey = ex?.choices?.find(k => k !== ex?.targetItem?.key);
        if (wrongKey && typeof evaluateTabEarAnswer === "function") {{
          evaluateTabEarAnswer(ex, wrongKey, null);
        }}

      }} else if (shotId === "22") {{
        // Griffe setzen (Stufe 3: Offene Akkorde) auf dem 5-Bund-Tab-Griffbrett (Metal)
        state.settings.mode = "tab-place";
        state.settings.tabPlaceLevel = 3;
        state.settings.tabInstrument = "guitar";
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        const ex = state.currentExercise;
        if (ex && typeof listTabPlaceGrips === "function" && typeof toggleTabPlaceNote === "function") {{
          const grips = listTabPlaceGrips(ex.targetItem.key, ex.level) || [];
          const match = grips.find(g => g.from === ex.from) || grips[0];
          const frets = match?.frets;
          if (Array.isArray(frets)) {{
            frets.forEach((f, s) => {{
              if (f >= 0) toggleTabPlaceNote(ex, {{ s, f }});
            }});
            if (typeof checkTabPlaceChord === "function") {{
              checkTabPlaceChord(ex, null, {{}});
            }}
          }}
        }}

      }} else if (shotId === "23") {{
        // Freies Melodiediktat (Stufe 2): Takt 1 richtig, Takt 2 mit 1 gezielter Abweichung geprüft
        state.settings.mode = "notation-melody-dictation";
        state.settings.notationDifficulty = 2;
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        const ex = state.currentExercise;
        if (ex && Array.isArray(ex.targetBars) && typeof cloneMelodyDictBars === "function") {{
          ex.draftBars = cloneMelodyDictBars(ex.targetBars);
          // Letzten Ton im 2. Takt um einen Schritt verschieben, damit die Takt-Auswertung live sichtbar ist
          const barIdx = ex.draftBars.length > 1 ? 1 : 0;
          const bar = ex.draftBars[barIdx];
          if (Array.isArray(bar) && bar.length > 0) {{
            const lastNote = [...bar].reverse().find(ev => !ev.isRest && Number.isFinite(ev.step));
            if (lastNote) lastNote.step += 1;
          }}
          if (typeof finishMelodyDictation === "function") {{
            finishMelodyDictation(ex, false);
          }}
        }}

      }} else if (shotId === "24") {{
        // Jazzphrasen (Stufe 1) im Jazz-Dunkelmodus gelöst mit Swing-Hinweis
        state.settings.mode = "jazz-phrases";
        state.settings.jazzPhraseLevel = 1;
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        const ex = state.currentExercise;
        const targetKey = ex?.targetItem?.key;
        if (targetKey && typeof evaluateJazzPhraseChoice === "function") {{
          const btn = document.querySelector(`[data-choice="${{targetKey}}"], [data-jazz-choice="${{targetKey}}"]`);
          evaluateJazzPhraseChoice(ex, targetKey, btn, {{}});
        }}

      }} else if (shotId === "25") {{
        // Soundstage (Stufe 3: Stufenlos im Band-Mix) gelöst → volles Stereo-Panorama + Tipp-Vergleich
        state.settings.mode = "prod-soundstage";
        state.settings.prodSoundstageDifficulty = 3;
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        const ex = state.currentExercise;
        if (ex && ex.targetItem && typeof handleSoundstageSliderSubmit === "function") {{
          const targetPct = Math.round((Number(ex.targetItem.pan) || 0) * 100);
          const guessPct = Math.max(-100, Math.min(100, targetPct + (targetPct > 0 ? -12 : 12)));
          ex.sliderPct = guessPct;
          const slider = document.getElementById("soundstagePanSlider");
          if (slider) slider.value = String(guessPct);
          handleSoundstageSliderSubmit();
        }}

      }} else if (shotId === "26") {{
        // Chromatisches Stimmgerät live eingerastet auf A4 (440,0 Hz, +0,4 ct)
        if (typeof openTunerView === "function") {{
          openTunerView("tools");
        }} else {{
          switchView("tuner", {{ skipHistoryPush: true }});
        }}
        await raf2();
        if (typeof _tuner === "object" && _tuner) {{
          _tuner.running = true;
          _tuner.starting = false;
          _tuner.smoothCents = 0.4;
          _tuner.displayMidi = 69;
          _tuner.lastFreq = 440.1;
          _tuner.lastClarity = 0.96;
        }}
        const display = document.getElementById("tunerDisplay");
        if (display) {{
          display.classList.remove("is-idle", "is-quiet", "is-flat", "is-sharp");
          display.classList.add("is-in-tune", "is-running");
        }}
        if (typeof syncTunerStartButton === "function") syncTunerStartButton();
        const statusEl = document.getElementById("tunerStatus");
        if (statusEl) {{
          statusEl.textContent = {json.dumps("Mikrofon aktiv · Sauber auf A4 eingestimmt (100 % lokal)" if lang == "de" else "Microphone active · In tune on A4 (100% local)")};
        }}
        if (typeof buildTunerGauge === "function") buildTunerGauge();
        if (typeof renderTunerReadout === "function") {{
          renderTunerReadout({{ midi: 69, freq: 440.1, cents: 0.4, flat: false, tol: 4 }});
        }}
        if (typeof setTunerNeedle === "function") setTunerNeedle(0.4);
        if (typeof drawTunerSpectrum === "function") drawTunerSpectrum(440.1, 440.0, true);

      }} else if (shotId === "27") {{
        // Wissensbrücke „Warum klingt das so?“ live aus einer Intervall-Übung (inkl. Halbton-Unterschied & Song-Eselsbrücke)
        await ensureKnowledgeReady();
        state.settings.mode = "interval-melodic";
        state.settings.intervalDifficulty = 4;
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        const ex = state.currentExercise;
        const targetKey = ex?.targetItem?.key;
        const targetSemis = ex?.targetItem?.semitones;
        const pool = (ex?.choices || ex?.options || []).map(o => (typeof o === "string" ? o : o?.key)).filter(Boolean);
        // Nachbar-Intervall mit 1 Halbton Abstand wählen für besonders anschaulichen Vergleich
        const wrongKey = pool.find(k => {{
          if (k === targetKey) return false;
          const d = typeof getLocalizedIntervalDef === "function" ? getLocalizedIntervalDef(k) : null;
          return d && Number.isFinite(targetSemis) && Math.abs(d.semitones - targetSemis) === 1;
        }}) || pool.find(k => k !== targetKey);
        if (wrongKey && typeof handleAnswer === "function") {{
          const wrongBtn = findChoiceButton(wrongKey, wrongKey);
          handleAnswer(wrongKey, wrongBtn);
          await raf2();
        }}
        if (typeof openWhySoundModal === "function") {{
          openWhySoundModal();
        }}

      }} else if (shotId === "28") {{
        // Farbsehschwäche-Themes in den Einstellungen (Grünschwäche aktiv)
        switchView("home", {{ skipHistoryPush: true }});
        await raf2();
        if (typeof openSettingsModal === "function") openSettingsModal();
        await wait(60);
        if (typeof openSettingsSubView === "function") openSettingsSubView("color-vision");

      }} else if (shotId === "29") {{
        // QR-Hausaufgaben-Dialog mit echtem Mix & QR-Code
        switchView("space", {{ skipHistoryPush: true }});
        await raf2();
        if (typeof openHomeworkShareForMix === "function") {{
          openHomeworkShareForMix("mix_demo_week");
        }} else if (typeof openHomeworkShareModal === "function") {{
          openHomeworkShareModal({{ kind: "exercise", mode: "tab-ear", level: 3 }});
        }}
      }}

      document.querySelectorAll(".view-container, .main-content").forEach(el => {{ el.scrollTop = 0; }});
      // Bei Griffbrett „Als Tab“ leicht nach unten scrollen, damit Tabulatur + Spiel-Marker voll im Bild stehen
      if (shotId === "10" && window.innerHeight < 1000) {{
        const tabStrip = document.getElementById("fbTabStrip");
        if (tabStrip) {{
          tabStrip.scrollIntoView({{ block: "end", behavior: "instant" }});
        }}
      }}
      await document.fonts.ready;
      window.dispatchEvent(new Event("resize"));
      await raf2();
      if (typeof fitExerciseLayout === "function" && state.currentView === "exercise") {{
        fitExerciseLayout(true);
      }}
      if (typeof syncExerciseLandscapeDock === "function" && state.currentView === "warmup") {{
        syncExerciseLandscapeDock(document.getElementById("viewWarmup"));
      }}
      // Sichtbare Bilder (Maskottchen/HD) vollständig dekodieren lassen
      const imgs = Array.from(document.querySelectorAll("img")).filter(img => img.src && img.offsetParent !== null);
      await Promise.all(imgs.map(img => img.decode ? img.decode().catch(() => {{}}) : Promise.resolve()));
      await raf2();
      hideAppToast();
      await wait(140);
      hideAppToast();

      return {{
        view: state.currentView,
        modal: typeof getOpenModalName === "function" ? getOpenModalName() : null,
        theme: document.documentElement.getAttribute("data-theme"),
        appearance: document.documentElement.getAttribute("data-appearance"),
        lang: document.documentElement.getAttribute("lang"),
        errors: (window.__shotErrors || []).slice(-5)
      }};
    }})();
    """


def generate_gallery_html(manifest: dict, out_dir: Path):
    items_json = json.dumps(manifest["items"], ensure_ascii=False)
    meta = manifest["meta"]

    # Dynamische Filter-Buttons passend zu den tatsächlich erzeugten Einträgen
    used_langs = sorted({it["lang"] for it in manifest["items"]})
    used_plats = [p for p in PLATFORMS if any(it["platform"] == p for it in manifest["items"])]
    used_cats = [c for c in CATEGORY_LABELS if any(it["category"] == c for it in manifest["items"])]
    used_themes = [t for t in THEME_LABELS if any(it["theme"] == t for it in manifest["items"])]

    lang_pills = "".join(f'<button class="pill" data-val="{l}">{l.upper()}</button>' for l in used_langs)
    plat_pills = "".join(
        f'<button class="pill" data-val="{p}">{PLATFORMS[p]["label_de"]}</button>' for p in used_plats
    )
    cat_pills = "".join(
        f'<button class="pill" data-val="{c}">{CATEGORY_LABELS[c]["de"]}</button>' for c in used_cats
    )
    theme_pills = "".join(
        f'<button class="pill" data-val="{t}">{THEME_LABELS[t]["de"]}</button>' for t in used_themes
    )

    html = f"""<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lauscher • Screenshot-Datenbank 2.0 ({meta['version']['name']})</title>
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
    header {{
      max-width: 1420px;
      margin: 0 auto 20px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 12px;
    }}
    h1 {{ font-size: 1.55rem; font-weight: 800; }}
    .meta {{ font-size: 0.86rem; color: var(--muted); }}
    .toolbar {{
      max-width: 1420px;
      margin: 0 auto 22px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 14px 16px;
      display: flex;
      flex-wrap: wrap;
      gap: 10px 18px;
      align-items: center;
      box-shadow: 0 4px 14px rgba(46, 49, 71, 0.05);
    }}
    .filter-group {{ display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }}
    .filter-label {{ font-size: 0.74rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); margin-right: 4px; }}
    .pill {{
      border: 1.5px solid var(--border);
      background: var(--warm);
      color: var(--ink);
      border-radius: 999px;
      padding: 5px 12px;
      font-size: 0.81rem;
      font-weight: 700;
      cursor: pointer;
    }}
    .pill.active {{
      background: var(--sage-soft);
      border-color: var(--sage);
      color: var(--sage);
    }}
    .search {{
      margin-left: auto;
      padding: 7px 12px;
      border: 1.5px solid var(--border);
      border-radius: 10px;
      font-size: 0.85rem;
      min-width: 220px;
      background: var(--bg);
      color: var(--ink);
    }}
    .count-bar {{
      max-width: 1420px;
      margin: 0 auto 14px;
      font-size: 0.85rem;
      color: var(--muted);
      font-weight: 600;
    }}
    .grid {{
      max-width: 1420px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
      gap: 18px;
    }}
    .card {{
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 4px 16px rgba(46, 49, 71, 0.06);
      transition: transform 0.14s ease, box-shadow 0.14s ease;
    }}
    .card:hover {{ transform: translateY(-2px); box-shadow: 0 10px 26px rgba(46, 49, 71, 0.11); }}
    .thumb-wrap {{
      background: #E8E3D9;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 14px;
      cursor: zoom-in;
      height: 295px;
    }}
    .card[data-appearance="dark"] .thumb-wrap {{ background: #191B22; }}
    .thumb-wrap img {{
      max-width: 100%;
      max-height: 100%;
      border-radius: 10px;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.22);
      object-fit: contain;
    }}
    .card-body {{ padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 7px; flex: 1; }}
    .badges {{ display: flex; flex-wrap: wrap; gap: 5px; }}
    .badge {{
      font-size: 0.7rem;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--warm);
      color: var(--ink);
    }}
    .badge.tag {{ background: var(--sage-soft); color: var(--sage); }}
    .card-title {{ font-size: 0.96rem; font-weight: 800; }}
    .card-caption {{ font-size: 0.82rem; color: var(--muted); flex: 1; }}
    .card-path {{ font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.72rem; color: var(--muted); word-break: break-all; }}
    .lightbox {{
      position: fixed;
      inset: 0;
      background: rgba(15, 17, 26, 0.9);
      display: none;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 12px;
      padding: 24px;
      z-index: 100;
    }}
    .lightbox.open {{ display: flex; }}
    .lightbox img {{
      max-width: 92vw;
      max-height: 82vh;
      border-radius: 12px;
      box-shadow: 0 18px 48px rgba(0, 0, 0, 0.5);
    }}
    .lightbox-meta {{ color: #F2F4F8; text-align: center; max-width: 780px; }}
    .lightbox-meta strong {{ display: block; font-size: 1rem; margin-bottom: 4px; }}
    .lightbox-meta span {{ font-size: 0.85rem; color: #C2C8D6; }}
    .lb-close {{
      position: fixed;
      top: 18px;
      right: 22px;
      background: rgba(255, 255, 255, 0.14);
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 999px;
      padding: 8px 14px;
      font-weight: 700;
      cursor: pointer;
    }}
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Lauscher • Screenshot-Datenbank 2.0</h1>
      <div class="meta">Version {meta['version']['name']} (Build {meta['version']['build']}) • Commit <code>{meta['gitCommit']}</code> • Erstellt: {meta['generatedAt']}</div>
    </div>
  </header>

  <section class="toolbar">
    <div class="filter-group" data-filter="lang">
      <span class="filter-label">Sprache</span>
      <button class="pill active" data-val="all">Alle</button>
      {lang_pills}
    </div>
    <div class="filter-group" data-filter="platform">
      <span class="filter-label">Format</span>
      <button class="pill active" data-val="all">Alle</button>
      {plat_pills}
    </div>
    <div class="filter-group" data-filter="category">
      <span class="filter-label">Bereich</span>
      <button class="pill active" data-val="all">Alle</button>
      {cat_pills}
    </div>
    <div class="filter-group" data-filter="theme">
      <span class="filter-label">Theme</span>
      <button class="pill active" data-val="all">Alle</button>
      {theme_pills}
    </div>
    <input id="searchInput" class="search" type="search" placeholder="Suchen (z. B. Tab, Soundstage, Jazz, QR)…">
  </section>

  <div id="countBar" class="count-bar"></div>
  <main id="grid" class="grid"></main>

  <div id="lightbox" class="lightbox" role="dialog" aria-modal="true">
    <button id="lbClose" class="lb-close" type="button">Schließen (Esc)</button>
    <img id="lbImg" alt="">
    <div class="lightbox-meta">
      <strong id="lbTitle"></strong>
      <span id="lbCaption"></span>
    </div>
  </div>

  <script>
    const ITEMS = {items_json};
    const filters = {{ lang: "all", platform: "all", category: "all", theme: "all", q: "" }};
    let visibleItems = ITEMS;
    let lbIndex = -1;

    function render() {{
      const q = filters.q.trim().toLowerCase();
      visibleItems = ITEMS.filter(it => {{
        if (filters.lang !== "all" && it.lang !== filters.lang) return false;
        if (filters.platform !== "all" && it.platform !== filters.platform) return false;
        if (filters.category !== "all" && it.category !== filters.category) return false;
        if (filters.theme !== "all" && it.theme !== filters.theme) return false;
        if (q) {{
          const hay = [it.id, it.title, it.caption, it.file, it.themeLabel, it.marketingTag, it.category, it.platformLabel].join(" ").toLowerCase();
          if (!hay.includes(q)) return false;
        }}
        return true;
      }});
      document.getElementById("countBar").textContent = `${{visibleItems.length}} von ${{ITEMS.length}} Screenshots angezeigt`;
      const grid = document.getElementById("grid");
      grid.innerHTML = visibleItems.map((it, idx) => `
        <article class="card" data-appearance="${{it.appearance}}">
          <div class="thumb-wrap" data-open="${{idx}}">
            <img src="${{it.file}}" alt="${{it.title}}" loading="lazy">
          </div>
          <div class="card-body">
            <div class="badges">
              <span class="badge">${{it.lang.toUpperCase()}}</span>
              <span class="badge">${{it.platformLabel}}</span>
              <span class="badge">${{it.themeLabel}} · ${{it.appearance === "dark" ? "Dunkel" : "Hell"}}</span>
              <span class="badge tag">${{it.marketingTag}}</span>
            </div>
            <div class="card-title">${{it.id}} · ${{it.title}}</div>
            <div class="card-caption">${{it.caption}}</div>
            <div class="card-path">${{it.file}} (${{it.pixelWidth}}×${{it.pixelHeight}})</div>
          </div>
        </article>
      `).join("");
      grid.querySelectorAll("[data-open]").forEach(el => {{
        el.addEventListener("click", () => openLightbox(Number(el.dataset.open)));
      }});
    }}

    function openLightbox(idx) {{
      if (idx < 0 || idx >= visibleItems.length) return;
      lbIndex = idx;
      const it = visibleItems[idx];
      document.getElementById("lbImg").src = it.file;
      document.getElementById("lbTitle").textContent = `${{it.id}} · ${{it.title}} (${{it.lang.toUpperCase()}} · ${{it.platformLabel}} · ${{it.themeLabel}})`;
      document.getElementById("lbCaption").textContent = it.caption;
      document.getElementById("lightbox").classList.add("open");
    }}

    function closeLightbox() {{
      document.getElementById("lightbox").classList.remove("open");
      lbIndex = -1;
    }}

    document.querySelectorAll(".filter-group").forEach(grp => {{
      const key = grp.dataset.filter;
      grp.querySelectorAll(".pill").forEach(btn => {{
        btn.addEventListener("click", () => {{
          filters[key] = btn.dataset.val;
          grp.querySelectorAll(".pill").forEach(b => b.classList.toggle("active", b === btn));
          render();
        }});
      }});
    }});
    document.getElementById("searchInput").addEventListener("input", e => {{
      filters.q = e.target.value;
      render();
    }});
    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", e => {{
      if (e.target.id === "lightbox") closeLightbox();
    }});
    document.addEventListener("keydown", e => {{
      if (lbIndex < 0) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") openLightbox((lbIndex + 1) % visibleItems.length);
      else if (e.key === "ArrowLeft") openLightbox((lbIndex - 1 + visibleItems.length) % visibleItems.length);
    }});

    render();
  </script>
</body>
</html>
"""
    (out_dir / "gallery.html").write_text(html, encoding="utf-8")


def capture_matrix(chrome_bin: str, out_dir: Path, langs: list[str], platforms: list[str], shot_filter: set[str] | None):
    shots = [s for s in SHOTS if not shot_filter or s["id"] in shot_filter]
    if not shots:
        raise ValueError("Keine passenden Shots gefunden.")

    server, http_port = start_static_server(ROOT)
    base_url = f"http://127.0.0.1:{http_port}/index.html"
    cdp_port = get_free_port()
    user_data_dir = tempfile.mkdtemp(prefix="lauscher_cdp_")

    chrome_cmd = [
        chrome_bin,
        "--headless=new",
        f"--remote-debugging-port={cdp_port}",
        f"--user-data-dir={user_data_dir}",
        "--no-first-run",
        "--no-default-browser-check",
        "--hide-scrollbars",
        "--mute-audio",
        "--autoplay-policy=no-user-gesture-required",
        "--disable-background-networking",
        "--disable-sync",
        "--metrics-recording-only",
        "--window-size=1400,1400",
        "about:blank",
    ]
    chrome_proc = subprocess.Popen(
        chrome_cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
    )

    items = []
    js_errors_seen = []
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

        cdp = SimpleCDPClient(ws_url, timeout=45.0)
        try:
            cdp.call("Page.enable")
            cdp.call("Runtime.enable")
            cdp.call("Emulation.setFocusEmulationEnabled", {"enabled": True})

            total = len(langs) * len(platforms) * len(shots)
            done = 0

            for lang in langs:
                for plat_key in platforms:
                    plat = PLATFORMS[plat_key]
                    target_dir = out_dir / lang / plat_key
                    target_dir.mkdir(parents=True, exist_ok=True)

                    is_landscape = plat["width"] > plat["height"]
                    cdp.call(
                        "Emulation.setDeviceMetricsOverride",
                        {
                            "width": plat["width"],
                            "height": plat["height"],
                            "deviceScaleFactor": plat["scale"],
                            "mobile": plat["mobile"],
                            "screenOrientation": {
                                "type": "landscapePrimary" if is_landscape else "portraitPrimary",
                                "angle": 90 if is_landscape else 0,
                            },
                        },
                    )
                    cdp.call("Emulation.setTouchEmulationEnabled", {"enabled": bool(plat["mobile"])})

                    init_res = cdp.call(
                        "Page.addScriptToEvaluateOnNewDocument",
                        {"source": build_init_script(lang, plat["native_mock"])},
                    )
                    init_script_id = init_res.get("identifier")

                    cdp.call("Page.navigate", {"url": f"{base_url}?shot_ctx={lang}_{plat_key}"})
                    ready_deadline = time.time() + 25.0
                    is_ready = False
                    while time.time() < ready_deadline:
                        is_ready = cdp.eval_js(
                            "Boolean(document.readyState === 'complete' && typeof tr === 'function' && typeof state !== 'undefined' && typeof switchView === 'function' && typeof setExplorerMode === 'function' && document.getElementById('viewHome'))"
                        )
                        if is_ready:
                            break
                        time.sleep(0.15)
                    if not is_ready:
                        diag = cdp.eval_js(
                            "({readyState: document.readyState, tr: typeof tr, state: typeof state, switchView: typeof switchView, setExplorerMode: typeof setExplorerMode, errors: window.__shotErrors || []})"
                        )
                        raise RuntimeError(f"App nicht bereit für {lang}/{plat_key}: {diag}")
                    time.sleep(0.35)

                    for shot in shots:
                        done += 1
                        fname = f"{shot['id']}_{shot['slug']}.png"
                        rel_path = f"{lang}/{plat_key}/{fname}"
                        info = cdp.eval_js(build_shot_js(shot["id"], lang, shot["theme"], shot["appearance"]))
                        shot_data = cdp.call(
                            "Page.captureScreenshot",
                            {"format": "png", "fromSurface": True},
                        )
                        png_bytes = base64.b64decode(shot_data["data"])
                        (target_dir / fname).write_bytes(png_bytes)

                        errs = info.get("errors", []) if isinstance(info, dict) else []
                        if errs:
                            js_errors_seen.append((rel_path, errs))

                        theme_meta = THEME_LABELS.get(shot["theme"], {"de": shot["theme"], "en": shot["theme"]})
                        items.append(
                            {
                                "id": shot["id"],
                                "slug": shot["slug"],
                                "lang": lang,
                                "platform": plat_key,
                                "platformLabel": plat[f"label_{lang}"],
                                "category": shot["category"],
                                "theme": shot["theme"],
                                "themeLabel": theme_meta.get(lang, theme_meta["de"]),
                                "appearance": shot["appearance"],
                                "title": shot[f"title_{lang}"],
                                "caption": shot[f"caption_{lang}"],
                                "marketingTag": shot["marketing_tag"],
                                "file": rel_path,
                                "viewportWidth": plat["width"],
                                "viewportHeight": plat["height"],
                                "scale": plat["scale"],
                                "pixelWidth": plat["width"] * plat["scale"],
                                "pixelHeight": plat["height"] * plat["scale"],
                                "sizeBytes": len(png_bytes),
                                "capturedView": info.get("view") if isinstance(info, dict) else "",
                                "capturedModal": info.get("modal") if isinstance(info, dict) else None,
                            }
                        )
                        modal_str = f" [modal:{info.get('modal')}]" if isinstance(info, dict) and info.get("modal") else ""
                        print(f"[{done:02d}/{total:02d}] ✓ {rel_path} ({len(png_bytes) // 1024} KB){modal_str}")

                    if init_script_id:
                        cdp.call("Page.removeScriptToEvaluateOnNewDocument", {"identifier": init_script_id})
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

    manifest = {
        "meta": {
            "app": "Lauscher",
            "version": read_app_version(),
            "gitCommit": read_git_commit(),
            "generatedAt": datetime.now(timezone.utc).astimezone().strftime("%Y-%m-%d %H:%M:%S %Z"),
            "langs": langs,
            "platforms": platforms,
            "totalScreenshots": len(items),
        },
        "items": items,
    }
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    generate_gallery_html(manifest, out_dir)
    print(f"\n✓ Screenshot-Datenbank erstellt: {out_dir}")
    print(f"  → {len(items)} PNGs, manifest.json & gallery.html")
    if js_errors_seen:
        print(f"\n⚠ JS-Fehler während der Aufnahme ({len(js_errors_seen)}):")
        for rel_path, errs in js_errors_seen:
            print(f"  - {rel_path}: {errs}")


def main():
    parser = argparse.ArgumentParser(description="Erzeugt die Lauscher Screenshot-Datenbank 2.0 (DE & EN, App, iPad & Webapp).")
    parser.add_argument("--out", default="screenshots", help="Zielordner (Standard: screenshots)")
    parser.add_argument("--langs", default="de,en", help="Sprachen kommagetrennt (Standard: de,en)")
    parser.add_argument(
        "--platforms",
        default="app,app-landscape,webapp",
        help="Plattformen kommagetrennt: app,app-landscape,ipad,ipad-landscape,webapp (Standard: app,app-landscape,webapp)",
    )
    parser.add_argument("--shots", default="", help="Optionale Shot-IDs z. B. 01,10,18,21")
    parser.add_argument("--chrome", default="", help="Optionaler Pfad zu Chrome/Chromium")
    args = parser.parse_args()

    chrome_bin = args.chrome or find_chrome()
    out_dir = Path(args.out)
    if not out_dir.is_absolute():
        out_dir = ROOT / out_dir
    langs = [x.strip() for x in args.langs.split(",") if x.strip()]
    platforms = [x.strip() for x in args.platforms.split(",") if x.strip() in PLATFORMS]
    if not platforms:
        raise ValueError(f"Keine gültige Plattform in --platforms. Verfügbar: {', '.join(PLATFORMS)}")
    shot_filter = {x.strip().zfill(2) for x in args.shots.split(",") if x.strip()} if args.shots else None

    capture_matrix(chrome_bin, out_dir, langs, platforms, shot_filter)


if __name__ == "__main__":
    main()
