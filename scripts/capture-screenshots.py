#!/usr/bin/env python3
"""
Lauscher • Automatisierte Screenshot-Bibliothek 3.2 (App, iPad & Webapp, DE & EN + weitere Sprachen)

Startet einen lokalen statischen Webserver und steuert Google Chrome im
Headless-Modus direkt über das Chrome DevTools Protocol (CDP) – ganz ohne
npm, Playwright oder externe Python-Pakete.

Erzeugt eine kuratierte, interaktive Roh-Screenshot-Bibliothek („App in Aktion“):
  screenshots/
    gallery.html           (filterbare Übersicht mit Hell/Dunkel-Modus, Store-/Neu-Filtern & Vergleichs-Lightbox)
    manifest.json          (Metadaten: Version, Commit, Theme, Sprache, Viewport, Qualitätsprüfung)
    de/app/*.png           (Smartphone Hochformat 390×844 @3x = 1170×2532)
    de/app-landscape/*.png (Smartphone Querformat 844×390 @3x = 2532×1170)
    de/ipad/*.png          (iPad Hochformat 1024×1366 @2x = 2048×2732)
    de/ipad-landscape/*.png(iPad Querformat 1366×1024 @2x = 2732×2048, optional)
    de/webapp/*.png        (Desktop/Tablet Querformat 1200×800 @2x = 2400×1600)
    en/...

Aufruf:
  python3 scripts/capture-screenshots.py
  python3 scripts/capture-screenshots.py --langs de,en --platforms app,ipad,webapp
  python3 scripts/capture-screenshots.py --shots 01,02,05,06,18,26,30 --out screenshots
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
        "short_de": "App Hoch",
        "short_en": "Phone",
        "width": 390,
        "height": 844,
        "scale": 3,
        "mobile": True,
        "native_mock": True,
    },
    "app-landscape": {
        "label_de": "App (Querformat)",
        "label_en": "App (Landscape)",
        "short_de": "App Quer",
        "short_en": "Landscape",
        "width": 844,
        "height": 390,
        "scale": 3,
        "mobile": True,
        "native_mock": True,
    },
    "ipad": {
        "label_de": "iPad (Hochformat)",
        "label_en": "iPad (Portrait)",
        "short_de": "iPad Hoch",
        "short_en": "iPad",
        "width": 1024,
        "height": 1366,
        "scale": 2,
        "mobile": True,
        "native_mock": True,
    },
    "ipad-landscape": {
        "label_de": "iPad (Querformat)",
        "label_en": "iPad (Landscape)",
        "short_de": "iPad Quer",
        "short_en": "iPad Land.",
        "width": 1366,
        "height": 1024,
        "scale": 2,
        "mobile": True,
        "native_mock": True,
    },
    "webapp": {
        "label_de": "Webapp (Querformat)",
        "label_en": "Web App (Landscape)",
        "short_de": "Webapp",
        "short_en": "Web App",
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
    "tuttifrutti": {"de": "Tutti Frutti", "en": "Tutti Frutti"},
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
    # --- 1. Start & Tagesrunde ---
    {
        "id": "01",
        "slug": "home_hero_folk_light",
        "category": "start",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Startseite mit Lauschebär, Sprechblase & Tagesrunde",
        "title_en": "Home Screen with Mascot, Speech Bubble & Daily Round",
        "caption_de": "Die Noten unter Lauschebärs Hörimpuls zeigen die heutige Übezeit. Darunter stehen der Lernpfad „Songs nach Gehör“ und die Tagesrunde.",
        "caption_en": "The notes below the listening tip show today’s practice time. The “Songs by Ear” learning path and daily round follow below.",
        "marketing_tag": "Hero / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "02",
        "slug": "home_scroll_graphite_dark",
        "category": "start",
        "theme": "waldlichtung",
        "appearance": "dark",
        "title_de": "Rauchglas-Kapsel & Scroll-Tiefe (Dunkel-Folk Graphit)",
        "title_en": "Frosted-Glass Capsule & Scroll Depth (Dark Folk Graphite)",
        "caption_de": "Leicht gescrollte Startseite im neuen tiefen Graphit-Dunkelmodus: zeigt die Lichtbrechung am Rand der Rauchglas-Kapsel, den weichen Header-Fade und alle Übungsbereiche.",
        "caption_en": "Slightly scrolled home view in the deeper graphite Dark Folk palette: highlights frosted-glass refraction along the capsule rim, soft header fade, and calm category cards.",
        "marketing_tag": "Rauchglas / Dark",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "03",
        "slug": "daily_round_summary_folk_light",
        "category": "start",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Tagesrunde · Persönlicher Rückblick & Zugabe",
        "title_en": "Daily Round · Personal Summary & Encore",
        "caption_de": "Abgeschlossene Tagesrunde mit konkretem persönlichem Lernerfolg, grünem Wochen-Übestreifen und freiwilliger musikalischer Zugabe.",
        "caption_en": "Completed daily round highlighting a real personal milestone, weekly practice strip, and optional musical encore.",
        "marketing_tag": "Daily Round / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "04",
        "slug": "explorer_mode_home_folk_light",
        "category": "start",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Entdecker-Modus (Kinder & Einsteiger)",
        "title_en": "Explorer Mode (Kids & Beginners)",
        "caption_de": "Aufgeräumter Einstieg ohne Profi-Bereiche – mit kindgerechtem Lernpfad, angepasster Startseiten-Karte und optionaler 4-stelliger Eltern-PIN.",
        "caption_en": "Focused beginner view hiding advanced areas — with a kid-friendly learning path, tailored home cards, and optional 4-digit parent PIN.",
        "marketing_tag": "Kids & Beginners",
        "store_candidate": False,
        "is_new": False,
    },

    # --- 2. Gehörbildung, Diktat & Notation ---
    {
        "id": "05",
        "slug": "cadence_in_action_folk_light",
        "category": "exercises",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Kadenz in Aktion (Gelöst, Bühnen-Sticker & Glas-Transport)",
        "title_en": "Cadence in Action (Solved, Stage Sticker & Glass Bar)",
        "caption_de": "Gelöste Kadenz mit vier Takten. Die Kacheln zeigen die Stufen und ihre harmonischen Funktionen.",
        "caption_en": "A solved four-bar cadence with scale degrees and harmonic functions shown on the tiles.",
        "marketing_tag": "Core Feature / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "06",
        "slug": "glass_menu_ambient_light",
        "category": "exercises",
        "theme": "ambient",
        "appearance": "light",
        "title_de": "Durchscheinendes Glas-Menü im Ambient-Theme",
        "title_en": "Translucent Glass Menu in Ambient Theme",
        "caption_de": "Übungsansicht im Ambient-Theme mit geöffnetem Glas-Auswahlmenü für die Tonart – schwebend über Bühne und Maskottchen-Sticker.",
        "caption_en": "Exercise view in the Ambient theme with an open translucent glass key menu floating cleanly above the stage and mascot sticker.",
        "marketing_tag": "Ambient / Glass UI",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "07",
        "slug": "solfege_keyboard_klassik_light",
        "category": "exercises",
        "theme": "morgentau",
        "appearance": "light",
        "title_de": "Solfège mit interaktiver Klaviatur",
        "title_en": "Solfège with Interactive Keyboard",
        "caption_de": "Tonstufen (Do–Re–Mi) im tonalen Kontext direkt auf der interaktiven Klaviatur erleben – mit aktiv getroffener Taste im Theme Klassik.",
        "caption_en": "Experience scale degrees (Do–Re–Mi) directly on an interactive piano keyboard — active solved key in the Classical theme.",
        "marketing_tag": "Interactive Keyboard",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "08",
        "slug": "notation_chords_klassik_light",
        "category": "exercises",
        "theme": "morgentau",
        "appearance": "light",
        "title_de": "Notenlesen & Akkorde im Notensystem",
        "title_en": "Sight-Reading & Chords on the Staff",
        "caption_de": "Gestochen scharfes SVG-Notensystem mit Dreiklängen und Umkehrungen samt sofortiger visueller wie akustischer Rückmeldung.",
        "caption_en": "Crisp vector staff notation for triads and inversions with instant visual and musical feedback.",
        "marketing_tag": "Music Reading",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "09",
        "slug": "melody_dictation_action_klassik_light",
        "category": "exercises",
        "theme": "morgentau",
        "appearance": "light",
        "title_de": "Freies Melodiediktat mit Noten-Editor & Takt-Prüfung",
        "title_en": "Free Melody Dictation with Staff Editor & Per-Bar Check",
        "caption_de": "Selbst notierte Takte im SVG-Notensystem mit Takt-Prüfung (Takt 1 bestätigt, gezielter Hinweis für Takt 2) und Noten-Steuerleiste.",
        "caption_en": "Self-written bars on the SVG staff with per-bar checking (bar 1 confirmed, targeted hint for bar 2) and notation toolbar.",
        "marketing_tag": "Free Dictation / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "10",
        "slug": "two_voice_dictation_klassik_dark",
        "category": "exercises",
        "theme": "morgentau",
        "appearance": "dark",
        "title_de": "Zweistimmdiktat mit Violin- & Bassschlüssel",
        "title_en": "Two-Voice Dictation with Treble & Bass Clefs",
        "caption_de": "Zweistimmiges Diktat im Klassik-Dunkelmodus mit Violin- und Bassschlüssel, geprüfter Ober- und Unterstimme sowie separater Stimm-Steuerung.",
        "caption_en": "Two-voice dictation in the dark Classical theme showing treble and bass staves, verified upper and lower voices, and individual voice playback controls.",
        "marketing_tag": "Two-Voice / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "11",
        "slug": "rhythm_dictation_jazz_dark",
        "category": "exercises",
        "theme": "abenddaemmerung",
        "appearance": "dark",
        "title_de": "Rhythmus-Diktat mitten in der Eingabe",
        "title_en": "Rhythm Dictation Mid-Input (Dark Mode)",
        "caption_de": "Das Rhythmusraster zeigt bereits gelöste und noch offene Schläge im Jazz-Dunkelmodus.",
        "caption_en": "The rhythm grid shows completed and remaining beats in the dark Jazz theme.",
        "marketing_tag": "Dark Mode / Rhythm",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "12",
        "slug": "jazz_phrases_swing_jazz_dark",
        "category": "exercises",
        "theme": "abenddaemmerung",
        "appearance": "dark",
        "title_de": "Jazzphrasen mit Swing im Jazz-Dunkelmodus",
        "title_en": "Jazz Phrases with Swing (Dark Jazz Theme)",
        "caption_de": "Kurzes Jazz-Motiv mit Swing-Hinweis, drei Notenbildern zum Vergleichen und direkter musikalischer Auflösung.",
        "caption_en": "Short jazz motif with swing cue, three rhythmic staff options to compare, and instant musical feedback.",
        "marketing_tag": "Jazz & Swing",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "13",
        "slug": "soundstage_mix_analog_dark",
        "category": "exercises",
        "theme": "analogstudio",
        "appearance": "dark",
        "title_de": "Soundstage · Band-Mix im Stereo-Panorama",
        "title_en": "Soundstage · Band Mix Stereo Panorama",
        "caption_de": "Echter Band-Loop im Stereo-Halbkreis aufgelöst – alle Instrumente im Panorama plus eigener Tipp-Vergleich im Analogstudio-Theme.",
        "caption_en": "Full band loop revealed on a stereo semicircle panorama with all instrument positions and user-guess comparison in Analog Studio.",
        "marketing_tag": "Band Loops / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "14",
        "slug": "warmup_arpeggio_folk_light",
        "category": "exercises",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Einsing-Helfer mit Live-Klaviatur",
        "title_en": "Vocal Warmup with Live Keyboard",
        "caption_de": "Laufendes Einsingen mit Arpeggio-Führung, Stimmumfang-Steuerung, leuchtender Live-Klaviatur und einheitlicher Transport-Glaskapsel.",
        "caption_en": "Active vocal warmup with arpeggio guide, vocal range controls, illuminated live keyboard, and unified glass transport bar.",
        "marketing_tag": "Vocal Warmup",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "15",
        "slug": "exam_result_review_folk_light",
        "category": "exercises",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Prüfungs-Auswertung („Bestanden“ + Hör-Rückschau)",
        "title_en": "Exam Results (“Passed” + Audio Review)",
        "caption_de": "Bestandene Kategorie-Prüfung mit Auswertung und direktem Hörvergleich zwischen gewählter und gesuchter Antwort.",
        "caption_en": "Passed category exam with a score breakdown and side-by-side audio review of missed questions.",
        "marketing_tag": "Exam Mode",
        "store_candidate": False,
        "is_new": False,
    },

    # --- 3. Tabulatur & Gitarre ---
    {
        "id": "16",
        "slug": "fretboard_as_tab_folk_light",
        "category": "tablature",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Gitarren-Griffbrett mit „Als Tab“-Ansicht",
        "title_en": "Guitar Fretboard with “As Tab” View",
        "caption_de": "Akkorde und Tonleitern gleichzeitig auf dem Griffbrett, im Notensystem und als Tabulatur mit Spiel-Marker, korrekter Enharmonik und In-App-Dropdowns.",
        "caption_en": "Chords and scales shown simultaneously on the guitar neck, staff, and live tablature with moving playhead, proper spelling, and in-app dropdowns.",
        "marketing_tag": "Guitar & Tab / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "17",
        "slug": "tab_ear_compare_folk_light",
        "category": "tablature",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Tab nach Gehör · Aktiver A/B-Fehlervergleich",
        "title_en": "Tab by Ear · Active A/B Comparison",
        "caption_de": "Gitarren-Riff mit Rhythmus im direkten Hörvergleich: „Deine Wahl“ gegen „Gesucht“ mit markierter Abweichung und Hörtipp.",
        "caption_en": "Guitar riff with rhythm in active A/B comparison: “Your pick” vs. “Target” with highlighted mismatch and listening cue.",
        "marketing_tag": "Tablature / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "18",
        "slug": "tab_place_chord_metal_dark",
        "category": "tablature",
        "theme": "metal",
        "appearance": "dark",
        "title_de": "Griffe setzen inkl. ×-Dämpfung (Metal)",
        "title_en": "Find the Frets with × Muted String (Metal)",
        "caption_de": "Offener D-Dur-Akkord auf dem 5-Bund-Tab-Griffbrett gesetzt und geprüft – samt × für nicht gespielte tiefe Saite, 0-Leersaite und Metal-Dunkel-Look.",
        "caption_en": "Open D major chord placed and verified on the 5-fret tab board — showing the × muted low string, 0 open string, and dark Metal styling.",
        "marketing_tag": "Interactive Tab / Store",
        "store_candidate": True,
        "is_new": False,
    },

    # --- 4. Lernpfade & Fortschritt ---
    {
        "id": "19",
        "slug": "learning_path_detail_folk_light",
        "category": "paths",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Lernpfad „Songs nach Gehör“ im Fortschritt",
        "title_en": "Learning Path “Songs by Ear” in Progress",
        "caption_de": "Einer von 11 strukturierten Lernpfaden mit abgehakten Etappen, Fortschrittsbalken, Einstiegs-Stufe „Dur oder Moll“ und „Mein Hörvergleich“.",
        "caption_en": "One of 11 structured learning paths showing completed stages, progress bar, starter level “Major or minor”, and built-in “My Listening Check”.",
        "marketing_tag": "Learning Paths / Store",
        "store_candidate": True,
        "is_new": False,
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
        "store_candidate": False,
        "is_new": False,
    },

    # --- 5. Praxis-Werkzeuge ---
    {
        "id": "21",
        "slug": "tools_hub_jazz_light",
        "category": "tools",
        "theme": "abenddaemmerung",
        "appearance": "light",
        "title_de": "Werkzeugkasten (10 Praxis-Tools)",
        "title_en": "Practice Toolkit (10 Tools)",
        "caption_de": "Alle 10 Praxis-Werkzeuge an einem Ort: Metronom, Stimmgerät, Bordun, Freies Spiel, Klaviatur-Guide, Griffbrett („Als Tab“), Quintenzirkel, Kapodaster, Transponierer und Nashville.",
        "caption_en": "All 10 practice tools in one place: metronome, tuner, drone, free play, keyboard guide, fretboard (“As Tab”), circle of fifths, capo, transposer, and Nashville.",
        "marketing_tag": "Toolkit / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "22",
        "slug": "metronome_active_folk_light",
        "category": "tools",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Praxis-Metronom in Aktion (108 BPM)",
        "title_en": "Practice Metronome in Action (108 BPM)",
        "caption_de": "Laufendes Metronom mit Tap-Tempo, Betonungsmustern, Unterteilungen und klarem visuellem Akzent-Impuls auf Schlag 1.",
        "caption_en": "Active metronome with tap tempo, custom beat accents, subdivisions, and crisp visual downbeat pulse.",
        "marketing_tag": "Metronome",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "23",
        "slug": "tuner_live_folk_dark",
        "category": "tools",
        "theme": "waldlichtung",
        "appearance": "dark",
        "title_de": "Chromatisches Stimmgerät live auf A4 (Graphit-Dunkel)",
        "title_en": "Chromatic Tuner Live Locked on A4 (Dark Graphite)",
        "caption_de": "Live-Stimmgerät sauber eingerastet (A4 · 440,0 Hz · +0,4 ct) mit Zeigerinstrument, Spektrum und Saitenwahl im neuen Graphit-Dunkelmodus.",
        "caption_en": "Live chromatic tuner locked in tune (A4 · 440.0 Hz · +0.4 ct) with needle gauge, spectrum view, and string selector in the deeper graphite dark mode.",
        "marketing_tag": "Live Tuner / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "24",
        "slug": "circle_of_fifths_jazz_light",
        "category": "tools",
        "theme": "abenddaemmerung",
        "appearance": "light",
        "title_de": "Interaktiver Quintenzirkel",
        "title_en": "Interactive Circle of Fifths",
        "caption_de": "Visuelles Klangrad mit Dur-/Moll-Parallelen, Vorzeichen und hörbaren Stufen-Akkorden im Jazz-Theme.",
        "caption_en": "Visual interactive circle of fifths with major/minor rings, key signatures, and playable diatonic chords.",
        "marketing_tag": "Theory Visual",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "25",
        "slug": "nashville_capo_klassik_dark",
        "category": "tools",
        "theme": "morgentau",
        "appearance": "dark",
        "title_de": "Nashville-Zahlensystem (12-Tonarten-Matrix)",
        "title_en": "Nashville Number System (12-Key Matrix)",
        "caption_de": "Tonarten-Diagramm mit Kapodaster-Übersetzer, hörbaren Stufen-Akkorden und vergrößerter 12-Tonarten-Matrix für Band & Songwriting.",
        "caption_en": "Interactive chord degree chart with capo translator, playable chords, and larger-target 12-key matrix for bands and songwriters.",
        "marketing_tag": "Nashville / USP",
        "store_candidate": False,
        "is_new": False,
    },

    # --- 6. Wissen & Unterricht ---
    {
        "id": "26",
        "slug": "piano_comping_article_folk_light",
        "category": "knowledge",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Klavier-Artikel „Vom Akkordblatt zum Song“ (Live-Groove)",
        "title_en": "Piano Article “From Chord Sheet to Song” (Live Groove)",
        "caption_de": "Eine leuchtende Klaviatur und ein Sechzehntelraster zeigen beim Anhören, wie beide Hände zusammenspielen.",
        "caption_en": "An illuminated keyboard and a sixteenth-note grid show how the two hands play together as you listen.",
        "marketing_tag": "Interactive Theory / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "27",
        "slug": "knowledge_hub_search_ambient_dark",
        "category": "knowledge",
        "theme": "ambient",
        "appearance": "dark",
        "title_de": "Wissens-Hub & Glaspillen-Suche (Ambient Dunkel)",
        "title_en": "Knowledge Hub & Glass Pill Search (Dark Ambient)",
        "caption_de": "Suche nach „Kadenz“ in Wissensartikeln und Nachschlagekarten mit hervorgehobenen Treffern im Ambient-Dunkelmodus.",
        "caption_en": "Search results for “Cadence” in articles and reference cards, with matches highlighted in dark Ambient.",
        "marketing_tag": "Knowledge & Search",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "28",
        "slug": "why_sound_bridge_folk_light",
        "category": "knowledge",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Wissensbrücke „Warum klingt das so?“",
        "title_en": "Knowledge Bridge “Why Does It Sound Like That?”",
        "caption_de": "Direkt aus der Übung geöffnet: vergleicht deine gewählte Antwort mit dem gesuchten Klang – samt Erklärung und Abspielknöpfen.",
        "caption_en": "Opened straight from an active exercise: compares your pick with the target sound, complete with explanation and audio buttons.",
        "marketing_tag": "Hear & Understand / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "29",
        "slug": "homework_qr_share_folk_light",
        "category": "knowledge",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "QR-Hausaufgaben für den Musikunterricht",
        "title_en": "QR Homework Links for Music Lessons",
        "caption_de": "Die erste Übung aus dem Wochen-Mix per QR-Code oder Link mit der Klasse teilen. Dafür ist kein Konto nötig.",
        "caption_en": "Share the first exercise from the weekly mix with the class using a QR code or link. No account needed.",
        "marketing_tag": "Teaching & Classroom",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "30",
        "slug": "settings_share_setup_folk_light",
        "category": "knowledge",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Einstellungen teilen (Unterricht & Eltern-Setup)",
        "title_en": "Share Settings (Teaching & Parent Setup)",
        "caption_de": "App-Setup aus Entdecker-Modus, Instrumenten, Lernpfad und Lernhilfen als Link/QR-Code zusammenstellen – mit Glas-Segmenten & In-App-Dropdown.",
        "caption_en": "Bundle Explorer Mode, instruments, learning path, and practice aids into a shareable QR/link — styled with glass segments and in-app dropdowns.",
        "marketing_tag": "Share Setup / Store",
        "store_candidate": True,
        "is_new": False,
    },

    # --- 7. Themes, Barrierefreiheit, Klang & Konto ---
    {
        "id": "31",
        "slug": "home_metal_mascot_dark",
        "category": "themes",
        "theme": "metal",
        "appearance": "dark",
        "title_de": "Metal-Theme & Metal-HD-Lauscher (Neue Startseite)",
        "title_en": "Metal Theme & Metal HD Mascot (New Home)",
        "caption_de": "Das eigenständige Metal-Theme zeigt den Metal-HD-Lauschebär links neben seiner Sprechblase im kantigen Obsidian-UI samt Rauchglas-Kapsel.",
        "caption_en": "The dedicated Metal theme places the custom Metal HD mascot next to its speech bubble in a sharp obsidian UI with frosted-glass bar.",
        "marketing_tag": "Branding / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "32",
        "slug": "color_vision_themes_deutan_light",
        "category": "themes",
        "theme": "cvd-deutan",
        "appearance": "light",
        "title_de": "Farbsehschwäche-Themes (Grünschwäche aktiv)",
        "title_en": "Color Vision Themes (Green-Weak Active)",
        "caption_de": "Vier Themes für Farbsehschwächen mit Live-Vorschau, Helligkeitskontrast und unterschiedlichen Rahmen für richtige und falsche Antworten.",
        "caption_en": "Four color vision themes with a live preview, luminance contrast and distinct borders for correct and incorrect answers.",
        "marketing_tag": "Accessibility / Store",
        "store_candidate": True,
        "is_new": False,
    },
    {
        "id": "33",
        "slug": "mixer_reverb_folk_light",
        "category": "audio",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Instrumenten-Mixer, satinierte Regler & Raumhall",
        "title_en": "Instrument Mixer, Satin Sliders & Reverb",
        "caption_de": "7 gesampelte Instrumente, drei Klavierklänge und individueller Raumhall – mit den neuen satinierten Glas-Reglern, 100 % offline erzeugt.",
        "caption_en": "7 sampled instruments, three piano voicings, and per-instrument room reverb — featuring the new satin glass sliders, 100% offline.",
        "marketing_tag": "Audio & Glass Sliders",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "34",
        "slug": "account_profile_folk_light",
        "category": "account",
        "theme": "waldlichtung",
        "appearance": "light",
        "title_de": "Mein Konto (Kalender, Knifflig & Meilensteine)",
        "title_en": "My Account (Calendar, Tricky Spots & Milestones)",
        "caption_de": "Persönlicher Übe-Kalender, Wochenziel, „Gerade knifflig“-Übersicht, Meilensteine, eigene Mixe und Farbdesigner – 100 % lokal ohne Login.",
        "caption_en": "Personal practice calendar, weekly goal, tricky-spots list, milestones, practice mixes, and theme designer — 100% local, zero login.",
        "marketing_tag": "Local Account",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "35",
        "slug": "studio_overview_analog_dark",
        "category": "exercises",
        "theme": "analogstudio",
        "appearance": "dark",
        "title_de": "Produktion und Mixing im Band-Mix",
        "title_en": "Production and Mixing in a Band Mix",
        "caption_de": "Die Übungsauswahl im Analogstudio zeigt EQ, Lautstärke-Balance, Hall und Kompression im Band-Mix.",
        "caption_en": "The Analog Studio exercise menu shows EQ, volume balance, reverb and compression in a band mix.",
        "marketing_tag": "Studio",
        "store_candidate": False,
        "is_new": False,
    },
    {
        "id": "36",
        "slug": "shepard_layers_ambient_light",
        "category": "knowledge",
        "theme": "ambient",
        "appearance": "light",
        "title_de": "Die drei Schichten der Shepard-Tonleiter",
        "title_en": "The Three Layers of the Shepard Scale",
        "caption_de": "Die Balken zeigen, wie die drei Stimmen beim Aufstieg lauter und leiser werden. Jede Stimme lässt sich einzeln anhören.",
        "caption_en": "The bars show how each of the three voices fades in or out as the scale climbs. Listen to each voice separately.",
        "marketing_tag": "Listening Examples",
        "store_candidate": False,
        "is_new": False,
    },
    # --- 8. Studio im Band-Mix ---
    {
        "id": "37",
        "slug": "studio_balance_analog_dark",
        "category": "exercises",
        "theme": "analogstudio",
        "appearance": "dark",
        "title_de": "Lautstärke-Balance mit zwei Reglern",
        "title_en": "Volume Balance with Two Faders",
        "caption_de": "Beide Spuren stimmen mit der Referenz überein. Das Mischpult zeigt, wie weit die Regler dafür bewegt wurden.",
        "caption_en": "Both tracks match the reference. The mixing desk shows how far each fader moved.",
        "marketing_tag": "Studio / Store",
        "store_candidate": True,
        "is_new": True,
    },
    {
        "id": "38",
        "slug": "studio_eq_analog_light",
        "category": "exercises",
        "theme": "analogstudio",
        "appearance": "light",
        "title_de": "EQ im Band-Mix",
        "title_en": "EQ in a Band Mix",
        "caption_de": "Die EQ-Kurve zeigt nach der Lösung, welches Frequenzband angehoben oder abgesenkt wurde.",
        "caption_en": "After a correct answer, the EQ curve shows which frequency band was boosted or cut.",
        "marketing_tag": "Studio / Store",
        "store_candidate": True,
        "is_new": True,
    },
    {
        "id": "39",
        "slug": "studio_reverb_ambient_dark",
        "category": "exercises",
        "theme": "ambient",
        "appearance": "dark",
        "title_de": "Halltiefe und Raum mit drei Instrumenten",
        "title_en": "Reverb and Depth with Three Instruments",
        "caption_de": "Die Bühne zeigt, welches Instrument vorn, in der Mitte und hinten zu hören ist.",
        "caption_en": "The stage shows which instrument sounds close, which sits in the middle and which sounds far away.",
        "marketing_tag": "Studio / Store",
        "store_candidate": True,
        "is_new": True,
    },
    {
        "id": "40",
        "slug": "studio_compression_jazz_dark",
        "category": "exercises",
        "theme": "abenddaemmerung",
        "appearance": "dark",
        "title_de": "Kompression im A/B-Vergleich",
        "title_en": "Comparing Compression in Mixes A and B",
        "caption_de": "Die Auflösung zeigt den komprimierten Mix und die Kennlinie des Kompressors.",
        "caption_en": "The answer reveals which mix was compressed and shows the compressor curve.",
        "marketing_tag": "Studio / Store",
        "store_candidate": True,
        "is_new": True,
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


def start_static_server(directory: Path, handler_class=QuietHTTPRequestHandler):
    handler = functools.partial(handler_class, directory=str(directory))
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
            if opcode == 0x9:
                self._send_frame(data, opcode=0xA)
                continue
            if opcode == 0xA:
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
        "playWrongAnswerCompare": False,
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

      const orderA = [0, 3, 7, 1, 5, 10, 2, 8, 4, 6, 9, 11];
      const majorIdsA = [0, 3, 5, 7, 8, 10];
      const answersA = orderA.map((id, idx) => {{
        const truth = majorIdsA.includes(id) ? "major" : "minor";
        if ([1, 3, 6, 8, 10].includes(idx)) return truth === "major" ? "minor" : "major";
        return truth;
      }});
      const orderB = [2, 5, 0, 9, 3, 11, 7, 4, 1, 8, 6, 10];
      const answersB = orderB.map((id, idx) => {{
        const truth = majorIdsA.includes(id) ? "minor" : "major";
        if ([4, 9].includes(idx)) return truth === "major" ? "minor" : "major";
        return truth;
      }});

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
        chordRootChangeSeen: true,
        intervalRootChangeSeen: true,
        majorMinorBreakSeen: true,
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
            title: {json.dumps("Wochen-Mix" if lang == "de" else "Weekly Mix")},
            steps: [
              {{ mode: "interval-chords", level: 1, limitValue: 4 }},
              {{ mode: "cadence", level: 2, limitValue: 4 }},
              {{ mode: "tab-ear", level: 3, limitValue: 4 }}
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
            knowledgeSeen: ["article:art-piano-comping", "article:art-4chords", "article:art-functional"]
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
      window.__shotErrors = [];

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

      // Laufende Zustände, Popovers, Dropdowns & Modals sauber zurücksetzen
      if (typeof stopPlayback === "function") stopPlayback();
      if (typeof stopMetronome === "function" && state?.metronome?.running) stopMetronome();
      if (typeof stopTunerSession === "function") try {{ stopTunerSession(); }} catch (_e) {{}}
      if (typeof clearWarmupTimers === "function") clearWarmupTimers();
      if (typeof clearFretboardTimers === "function") clearFretboardTimers();
      if (typeof stopExerciseTutorial === "function") stopExerciseTutorial({{ silent: true }});
      if (typeof closeWhySoundModal === "function") try {{ closeWhySoundModal(); }} catch (_e) {{}}
      if (typeof closeSettingsSubView === "function") try {{ closeSettingsSubView(); }} catch (_e) {{}}
      if (typeof closeFieldDropdown === "function") try {{ closeFieldDropdown(); }} catch (_e) {{}}
      if (typeof closeTransientPopovers === "function") try {{ closeTransientPopovers(); }} catch (_e) {{}}
      if (typeof setModalVisibility === "function") setModalVisibility(null);
      document.querySelectorAll(".modal-backdrop").forEach(el => el.classList.add("modal-hidden"));

      // Wissenssuche sauber leeren (falls vorheriger Shot gesucht hat)
      const kSearch = document.getElementById("knowledgeSearchInput");
      if (kSearch && kSearch.value) {{
        kSearch.value = "";
        kSearch.dispatchEvent(new Event("input", {{ bubbles: true }}));
      }}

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
        state.profile.chordRootChangeSeen = true;
        state.profile.intervalRootChangeSeen = true;
        state.profile.majorMinorBreakSeen = true;
        state.profile.cadenceKeyHintSeen = true;
        state.profile.showAchievements = false;
        state.profile.showProgressHints = true;
      }}
      if (typeof dismissModesRootHint === "function") dismissModesRootHint(true);
      if (typeof dismissCadenceKeyHint === "function") dismissCadenceKeyHint(true);

      // Entdecker-Modus nur für Shot 04 aktivieren
      const wantExplorer = {json.dumps(shot_id == "04")};
      state.settings.explorerMode = wantExplorer;
      state.settings.explorerPinHash = wantExplorer && typeof hashExplorerPin === "function" ? hashExplorerPin("2580") : "";
      if (typeof syncExplorerModeUI === "function") syncExplorerModeUI();

      // Sprache, Theme & Appearance sauber setzen (inkl. nachgeladenem Sprachpaket)
      const ensureI18nReady = (code) => new Promise(resolve => {{
        if (typeof ensureI18nLanguageLoaded !== "function") return resolve(true);
        let settled = false;
        const done = () => {{ if (!settled) {{ settled = true; resolve(true); }} }};
        const started = ensureI18nLanguageLoaded(code, done);
        if (!started) done();
        setTimeout(done, 2500);
      }});

      state.settings.language = {json.dumps(lang)};
      state.settings.theme = {json.dumps(theme)};
      state.settings.appearance = {json.dumps(appearance)};
      state.settings.autoNextAfterCorrect = false;
      state.settings.playCorrectAnswerAudio = false;
      state.settings.playWrongAnswerCompare = false;
      state.settings.onboardingDone = true;
      await ensureI18nReady({json.dumps(lang)});
      if (typeof refreshLanguageDependentUI === "function") {{
        refreshLanguageDependentUI({json.dumps(lang)});
      }} else if (typeof applyStaticDomLanguage === "function") {{
        applyStaticDomLanguage({json.dumps(lang)});
      }}
      if (typeof applyThemeAndAppearance === "function") {{
        applyThemeAndAppearance({json.dumps(theme)}, {json.dumps(appearance)});
      }} else {{
        document.documentElement.setAttribute("data-theme", {json.dumps(theme)});
        document.documentElement.setAttribute("data-appearance", {json.dumps(appearance)});
      }}

      // Lazy-Bundles sicher abwarten (HD-Maskottchen, Metal-HD, Wissen)
      if ({json.dumps(theme == "metal")}) {{
        if (typeof loadMascotMetalBundle === "function") await loadMascotMetalBundle();
        if (typeof loadMascotMetalHdBundle === "function") await loadMascotMetalHdBundle();
      }} else {{
        if (typeof loadMascotHdBundle === "function") await loadMascotHdBundle();
      }}
      if (typeof refreshAllVisibleMascotsForTheme === "function") {{
        refreshAllVisibleMascotsForTheme(true);
      }}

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

      // Deterministische, aussagekräftige Sprechblase auf der Startseite (ohne Zufall)
      const setDeterministicHeroThought = (preferTip = true) => {{
        if (typeof LAUSCHEBAER_QUOTES === "undefined" || !Array.isArray(LAUSCHEBAER_QUOTES)) return;
        const targetMode = state.settings.mode || "cadence";
        let idx = -1;
        if (preferTip) {{
          idx = LAUSCHEBAER_QUOTES.findIndex(q => Array.isArray(q.modes) && q.modes.includes(targetMode));
          if (idx < 0) idx = LAUSCHEBAER_QUOTES.findIndex(q => q.badge === "hero.listen");
        }}
        if (idx < 0) idx = 0;
        state.currentQuoteIndex = idx;
        state.heroQuoteContext = "continue:" + targetMode;
        const item = typeof getLocalizedQuote === "function" ? getLocalizedQuote(idx) : null;
        if (item) {{
          const badgeEl = document.getElementById("quoteCategoryBadge");
          const textEl = document.getElementById("heroQuoteText");
          if (badgeEl) badgeEl.textContent = item.cat;
          if (textEl) textEl.textContent = item.text;
        }}
        if (typeof rotateMascotSlot === "function") {{
          const mood = LAUSCHEBAER_QUOTES[idx]?.badge === "hero.listen" ? "listening" : "idle";
          rotateMascotSlot("heroMascotSvg", mood, {{ slot: "hero", forceRotate: true, animate: false }});
        }}
      }};

      const shotId = {json.dumps(shot_id)};
      let customScrollApplied = false;

      if (shotId === "01" || shotId === "02" || shotId === "31") {{
        state.settings.mode = "cadence";
        switchView("home", {{ skipHistoryPush: true }});
        if (typeof syncHomeFocusHighlights === "function") syncHomeFocusHighlights();
        if (typeof renderHomeDailyRoundRow === "function") renderHomeDailyRoundRow();
        if (typeof renderHomeTrickyHint === "function") renderHomeTrickyHint();
        setDeterministicHeroThought(shotId !== "31");
        if (shotId === "02") {{
          // Gezielter Scroll-Zustand, damit Rauchglas-Lichtbrechung an der Kapsel & Header-Fade klar sichtbar sind
          await raf2();
          const scroller = document.querySelector(".main-content") || document.getElementById("viewHome");
          if (scroller) {{
            const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
            scroller.scrollTop = Math.min(maxScroll, Math.round(window.innerWidth < 700 ? 225 : 175));
            scroller.dispatchEvent(new Event("scroll", {{ bubbles: true }}));
          }}
          if (typeof syncHeadFade === "function") syncHeadFade();
          customScrollApplied = true;
        }}

      }} else if (shotId === "03") {{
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

      }} else if (shotId === "04") {{
        switchView("home", {{ skipHistoryPush: true }});
        if (typeof syncExplorerModeUI === "function") syncExplorerModeUI();
        if (typeof syncHomeFocusHighlights === "function") syncHomeFocusHighlights();
        setDeterministicHeroThought(false);

      }} else if (shotId === "05") {{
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

      }} else if (shotId === "06") {{
        // Ambient-Theme + geöffnetes durchscheinendes Glas-Menü (#inlineKeyPopover) über Bühne & Sticker
        state.settings.mode = "cadence";
        state.settings.difficulty = 2;
        state.settings.cadencePos = "last";
        state.settings.keyMode = "easy";
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        document.querySelectorAll("#inlineKeyPopover .popover-pill-btn").forEach(b => {{
          b.classList.toggle("active", b.dataset.keymode === "easy");
        }});
        const keyBtn = document.getElementById("moduleKeyBtn");
        if (keyBtn && !keyBtn.classList.contains("hidden")) {{
          keyBtn.click();
        }} else {{
          const bpmBtn = document.getElementById("moduleBpmBtn");
          if (bpmBtn) bpmBtn.click();
        }}

      }} else if (shotId === "07") {{
        state.settings.mode = "solfege";
        state.settings.solfegeDifficulty = 2;
        switchView("exercise", {{ skipHistoryPush: true }});
        const ex = state.currentExercise;
        const targetMidi = ex?.targetItem?.midi ?? ex?.targetMidi ?? ex?.midi;
        const keyBtn = (targetMidi != null && document.getElementById(`solfegeKey_${{targetMidi}}`)) ||
                       document.querySelector("#solfegeKeyboardWrap .piano-white-key.key-in-scale");
        if (keyBtn) keyBtn.click();

      }} else if (shotId === "08") {{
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

      }} else if (shotId === "09") {{
        state.settings.mode = "notation-melody-dictation";
        state.settings.notationDifficulty = 3;
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        const ex = state.currentExercise;
        ex.draftBars = cloneMelodyDictBars(ex.targetBars);
        const note = ex.draftBars[1].find(ev => ev.kind === "note" && Number.isFinite(ev.staffStep));
        if (!note) throw new Error("09: Keine Note in Takt 2");
        note.staffStep += 1;
        const result = finishMelodyDictation(ex, false);
        if (result?.wrongBars?.length !== 1 || result.wrongBars[0] !== 1) {{
          throw new Error("09: Erwarteter Hinweis für Takt 2 fehlt");
        }}

      }} else if (shotId === "10") {{
        // Zweistimmiges Diktat (Stufe 2): beide Systeme (Violin- & Bassschlüssel) vollständig gelöst
        state.settings.mode = "notation-two-voice";
        state.settings.notationTwoVoiceLevel = 2;
        state.settings.notationDifficulty = 2;
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        const ex = state.currentExercise;
        if (ex && ex.isTwoVoiceDictation && ex.score?.voices && ex.editor?.drafts && typeof cloneMelodyDictBars === "function") {{
          const req = Array.isArray(ex.requiredVoices) && ex.requiredVoices.length ? ex.requiredVoices : ["upper"];
          for (const vid of req) {{
            if (ex.score.voices[vid]?.bars) {{
              ex.editor.drafts[vid] = cloneMelodyDictBars(ex.score.voices[vid].bars);
            }}
          }}
          if (typeof finishTwoVoiceDictation === "function") {{
            finishTwoVoiceDictation(ex, false);
          }}
        }}

      }} else if (shotId === "11") {{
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

      }} else if (shotId === "12") {{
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

      }} else if (shotId === "13") {{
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

      }} else if (shotId === "14") {{
        openWarmupView("arpeggio-focus", {{ returnView: "home" }});
        state.warmup.stepIndex = 1;
        state.warmup.status = "running";
        renderWarmupView();
        updateWarmupKeyboardHighlights(60, [60, 64, 67, 72]);

      }} else if (shotId === "15") {{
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

      }} else if (shotId === "16") {{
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

      }} else if (shotId === "17") {{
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

      }} else if (shotId === "18") {{
        // Griffe setzen (Stufe 3): Deterministischer D-Dur-Akkord inkl. × auf tiefer E-Saite & 0 auf D-Saite!
        state.settings.mode = "tab-place";
        state.settings.tabPlaceLevel = 3;
        state.settings.tabInstrument = "guitar";
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        if (typeof buildTabPlaceExercise === "function" && typeof listTabPlaceGrips === "function" && typeof cycleTabPlaceNote === "function") {{
          const grips = listTabPlaceGrips("2:maj", 3) || [];
          const pick = grips[0];
          if (pick) {{
            const ex = buildTabPlaceExercise(3, "2:maj", {{ from: pick.from, grip: pick.frets }});
            state.currentExercise = ex;
            if (typeof renderTabPlaceExercise === "function") renderTabPlaceExercise({{ ex }});
            if (typeof refreshTabPlaceView === "function") refreshTabPlaceView(ex);
            await raf2();
            pick.frets.forEach((f, s) => {{
              if (f >= 0) {{
                cycleTabPlaceNote(ex, {{ s, f }});
              }} else if (s === 0) {{
                // Zweimal tippen setzt das neue ×-Dämpfsymbol auf der ungespielten tiefen E-Saite
                cycleTabPlaceNote(ex, {{ s, f: 0 }});
                cycleTabPlaceNote(ex, {{ s, f: 0 }});
              }}
            }});
            if (typeof checkTabPlaceChord === "function") {{
              checkTabPlaceChord(ex, null, {{}});
            }}
          }}
        }}

      }} else if (shotId === "19") {{
        if (typeof openLearningPathDetail === "function") {{
          openLearningPathDetail("songs-by-ear");
        }} else {{
          switchView("paths", {{ skipHistoryPush: true }});
        }}

      }} else if (shotId === "20") {{
        switchView("space", {{ skipHistoryPush: true }});
        await raf2();
        if (typeof openHearingComparisonResult === "function") {{
          openHearingComparisonResult("majorMinor");
        }}

      }} else if (shotId === "21") {{
        switchView("tools", {{ skipHistoryPush: true }});

      }} else if (shotId === "22") {{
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

      }} else if (shotId === "23") {{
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

      }} else if (shotId === "24") {{
        state.circleOfFifthsState = {{ idx: 2, ringMode: "major", tab: "chords" }};
        switchView("circle", {{ skipHistoryPush: true }});

      }} else if (shotId === "25") {{
        openNashvilleView("tools");
        state.nashvilleState = {{ keyIdx: 7, mode: "major", capoKeyIdx: 9, capoMode: "major", capoFret: 2 }};
        renderNashvilleView();

      }} else if (shotId === "26") {{
        // Interaktiver Klavier-Artikel „Vom Akkordblatt zum Song“ mitten im Groove-Beispiel mit leuchtenden Tasten
        await ensureKnowledgeReady();
        openKnowledgeArticle("art-piano-comping");
        await raf2();
        const fig = document.querySelector('[data-comping-figure="groove"]') || document.querySelector('[data-comping-figure]');
        if (fig) {{
          const key = fig.dataset.compingFigure || "groove";
          if (typeof showPianoCompingBar === "function") showPianoCompingBar(fig, key, 0);
          if (typeof markPianoCompingStep === "function") markPianoCompingStep(fig, 4);
          await raf2();
          fig.scrollIntoView({{ block: "center", behavior: "instant" }});
          if (typeof syncHeadFade === "function") syncHeadFade();
          customScrollApplied = true;
        }}

      }} else if (shotId === "27") {{
        // Wissens-Hub im Ambient-Dunkelmodus mit aktiver Glaspillen-Suche & hervorgehobenen Treffern
        await ensureKnowledgeReady();
        switchView("knowledge", {{ skipHistoryPush: true }});
        await raf2();
        const inp = document.getElementById("knowledgeSearchInput");
        if (inp) {{
          inp.value = {json.dumps("Kadenz" if lang == "de" else "Cadence")};
          inp.dispatchEvent(new Event("input", {{ bubbles: true }}));
        }}

      }} else if (shotId === "28") {{
        await ensureKnowledgeReady();
        state.settings.mode = "interval-melodic";
        state.settings.intervalDifficulty = 4;
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        const ex = state.currentExercise;
        const targetKey = ex?.targetItem?.key;
        const targetSemis = ex?.targetItem?.semitones;
        const pool = (ex?.choices || ex?.options || []).map(o => (typeof o === "string" ? o : o?.key)).filter(Boolean);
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

      }} else if (shotId === "29") {{
        switchView("space", {{ skipHistoryPush: true }});
        await raf2();
        openHomeworkShareForMix("mix_demo_week");
        await raf2();
        const qr = document.querySelector("#homeworkShareQrWrap svg");
        if (!qr) throw new Error("29: QR-Code fehlt");
        if (window.innerHeight < 600) {{
          qr.scrollIntoView({{ block: "center", behavior: "instant" }});
          customScrollApplied = true;
        }}

      }} else if (shotId === "30") {{
        // Neue Unteransicht „Einstellungen teilen“ mit Unterrichts-/Eltern-Setup, Glas-Segmenten & In-App-Dropdown
        switchView("home", {{ skipHistoryPush: true }});
        await raf2();
        if (typeof openSettingsModal === "function") openSettingsModal();
        await wait(60);
        if (typeof openSettingsSubView === "function") openSettingsSubView("share-settings");
        await raf2();
        const titleInput = document.getElementById("settingsShareTitleInput");
        if (titleInput) {{
          titleInput.value = {json.dumps("Gitarren-Einstieg · Gruppe A" if lang == "de" else "Guitar Starter · Group A")};
          titleInput.dispatchEvent(new Event("input", {{ bubbles: true }}));
        }}
        if (typeof setSettingsShareValue === "function") {{
          setSettingsShareValue("instruments", ["Gitarre"]);
          setSettingsShareValue("path", "tabs-read");
        }}

      }} else if (shotId === "32") {{
        switchView("home", {{ skipHistoryPush: true }});
        await raf2();
        if (typeof openSettingsModal === "function") openSettingsModal();
        await wait(60);
        if (typeof openSettingsSubView === "function") openSettingsSubView("color-vision");

      }} else if (shotId === "33") {{
        switchView("home", {{ skipHistoryPush: true }});
        openMixerModal();
        await wait(60);
        document.getElementById("mixerTabReverbBtn")?.click();

      }} else if (shotId === "34") {{
        switchView("space", {{ skipHistoryPush: true }});
        if (typeof renderProfileAccountView === "function") renderProfileAccountView();
        if (typeof renderPracticeCalendar === "function") renderPracticeCalendar();
        if (typeof renderSpaceTrickyList === "function") renderSpaceTrickyList();

      }} else if (shotId === "35") {{
        state.profile.showCategoryDetails = window.innerHeight >= 1000;
        openCategoryPage("production", {{ skipHistoryPush: true }});
        await raf2();
        const group = document.querySelector('[data-open-cat-section="prod-balance"]')?.closest(".cat-group");
        if (!group) throw new Error("35: Band-Mix fehlt in der Übungsauswahl");
        if (window.innerHeight < 600) {{
          group.scrollIntoView({{ block: "center", behavior: "instant" }});
          customScrollApplied = true;
        }}

      }} else if (shotId === "36") {{
        await ensureKnowledgeReady();
        openKnowledgeArticle("art-shepard");
        await raf2();
        const layers = document.querySelector(".shepard-levels")?.closest(".article-highlight-box");
        if (layers?.querySelectorAll(".shepard-levels").length !== 3) {{
          throw new Error("36: Shepard-Schichten fehlen");
        }}
        layers.scrollIntoView({{ block: "center", behavior: "instant" }});
        customScrollApplied = true;

      }} else if (["37", "38", "39", "40"].includes(shotId)) {{
        const [mode, level] = {{
          "37": ["prod-balance", 4],
          "38": ["prod-eq-mix", 2],
          "39": ["prod-reverb", 4],
          "40": ["prod-comp", 1]
        }}[shotId];
        state.setProdLevel(mode, level);
        switchView("exercise", {{ skipHistoryPush: true }});
        await raf2();
        const ex = state.currentExercise;
        if (ex.type !== mode || ex.level !== level) throw new Error(shotId + ": Falsche Studioaufgabe");
        if (mode === "prod-balance") {{
          for (const track of ex.targetTracks) {{
            const slider = document.getElementById("studioBalSlider_" + track.id);
            slider.value = track.targetFaderDb;
            slider.dispatchEvent(new Event("input", {{ bubbles: true }}));
          }}
          handleProdBalanceFaderSubmit();
        }} else if (mode === "prod-eq-mix") {{
          handleProdEqMixDirectionPick(ex.direction);
          handleProdEqMixBandPick(ex.bandKey);
        }} else if (mode === "prod-reverb") {{
          ex.multiAssignments = Object.fromEntries(ex.targetTracks.map(t => [t.id, t.reverbKey]));
          handleProdReverbMultiSubmit();
        }} else {{
          handleProdCompAnswer(ex.targetItem.key);
        }}
        if (!ex.solved || document.getElementById("moduleTitleText").textContent !== getLocalizedExamModeName(mode)
            || document.getElementById("inputPromptText").textContent !== getStudioBandPrompt(ex)
            || document.getElementById("barsGrid").offsetHeight) {{
          throw new Error(shotId + ": Studio-Auflösung oder Übungskopf fehlerhaft");
        }}
      }}

      if (!customScrollApplied) {{
        document.querySelectorAll(".view-container, .main-content").forEach(el => {{ el.scrollTop = 0; }});
      }}
      // Bei Griffbrett „Als Tab“ leicht nach unten scrollen, damit Tabulatur + Spiel-Marker voll im Bild stehen
      if (shotId === "16" && window.innerHeight < 1000) {{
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
      if (typeof syncHeadFade === "function") syncHeadFade();

      // Sichtbare Bilder (Maskottchen/HD) vollständig dekodieren lassen und kurze Feedback-Pulse ausschwingen lassen
      const visibleImgs = Array.from(document.querySelectorAll("img")).filter(img => img.src && img.offsetParent !== null);
      await Promise.all(visibleImgs.map(img => img.decode ? img.decode().catch(() => {{}}) : Promise.resolve()));
      if (document.activeElement && typeof document.activeElement.blur === "function") {{
        document.activeElement.blur();
      }}
      await raf2();
      hideAppToast();
      await wait(420);
      hideAppToast();

      // Automatische Qualitätsprüfung pro Shot
      const brokenImages = visibleImgs.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.id || img.alt || img.src.slice(0, 48));
      const openModal = typeof getOpenModalName === "function" ? getOpenModalName() : null;
      let capsuleOverlap = false;
      if (!openModal && state.currentView === "exercise") {{
        const bar = document.querySelector("#exerciseActionBar, .exercise-transport-bar, .exercise-bottom-bar");
        const btns = Array.from(document.querySelectorAll("#optionsGrid button, #degreeButtonsGrid button, #solfegeKeyboardWrap button")).filter(el => el.offsetParent !== null);
        if (bar && btns.length) {{
          const br = bar.getBoundingClientRect();
          if (br.height > 0 && br.top > window.innerHeight * 0.5) {{
            capsuleOverlap = btns.some(b => b.getBoundingClientRect().bottom > br.top + 4);
          }}
        }}
      }}
      const activeEl = openModal
        ? document.querySelector(".modal-backdrop:not(.modal-hidden) .modal-dialog")
        : document.querySelector("#viewExercise:not(.hidden), .view-container:not(.hidden), [id^='view']:not(.hidden)");
      const emptyView = !activeEl || activeEl.getBoundingClientRect().height < 40;

      return {{
        view: state.currentView,
        modal: openModal,
        theme: document.documentElement.getAttribute("data-theme"),
        appearance: document.documentElement.getAttribute("data-appearance"),
        lang: document.documentElement.getAttribute("lang"),
        errors: (window.__shotErrors || []).slice(-5),
        brokenImages,
        capsuleOverlap,
        emptyView
      }};
    }})();
    """


def generate_gallery_html(manifest: dict, out_dir: Path):
    items_json = json.dumps(manifest["items"], ensure_ascii=False)
    meta = manifest["meta"]

    used_langs = sorted({it["lang"] for it in manifest["items"]})
    used_plats = [p for p in PLATFORMS if any(it["platform"] == p for it in manifest["items"])]
    used_cats = [c for c in CATEGORY_LABELS if any(it["category"] == c for it in manifest["items"])]
    used_themes = [t for t in THEME_LABELS if any(it["theme"] == t for it in manifest["items"])]
    plat_short_map = {p: PLATFORMS[p]["short_de"] for p in used_plats}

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

    page = f"""<!doctype html>
<html lang="de" data-ui-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lauscher • Screenshot-Bibliothek 3.2 ({meta['version']['name']})</title>
  <style>
    :root {{
      --bg: #FAF7F2;
      --card: #FFFFFF;
      --warm: #F3EFE6;
      --thumb: #E8E3D9;
      --thumb-dark: #16181F;
      --ink: #25293E;
      --muted: #5F657C;
      --sage: #2E6F4E;
      --sage-soft: #E3F3EA;
      --amber: #9C4A1A;
      --amber-soft: #FBE9DC;
      --lilac: #4F3F8F;
      --lilac-soft: #ECE8FA;
      --warn: #B42318;
      --warn-soft: #FEECEB;
      --border: rgba(37, 41, 62, 0.13);
      --shadow: 0 4px 18px rgba(37, 41, 62, 0.06);
      --shadow-hover: 0 12px 28px rgba(37, 41, 62, 0.12);
    }}
    html[data-ui-theme="dark"] {{
      --bg: #15181E;
      --card: #1E222B;
      --warm: #272C37;
      --thumb: #2A2F3A;
      --thumb-dark: #101218;
      --ink: #EEF0F6;
      --muted: #A3A9BC;
      --sage: #7ED4A8;
      --sage-soft: rgba(126, 212, 168, 0.16);
      --amber: #F5B584;
      --amber-soft: rgba(245, 181, 132, 0.16);
      --lilac: #C5BAFF;
      --lilac-soft: rgba(197, 186, 255, 0.16);
      --warn: #FF8E85;
      --warn-soft: rgba(255, 142, 133, 0.16);
      --border: rgba(238, 240, 246, 0.12);
      --shadow: 0 6px 20px rgba(0, 0, 0, 0.32);
      --shadow-hover: 0 14px 32px rgba(0, 0, 0, 0.48);
    }}
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.45;
      padding: 24px;
      transition: background 0.18s ease, color 0.18s ease;
    }}
    header, .toolbar, .status-bar, .grid {{ max-width: 1480px; margin-left: auto; margin-right: auto; }}
    header {{
      margin-bottom: 18px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }}
    h1 {{ font-size: 1.55rem; font-weight: 800; letter-spacing: -0.015em; }}
    .meta {{ font-size: 0.84rem; color: var(--muted); margin-top: 3px; }}
    .header-actions {{ display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }}
    .ui-btn {{
      border: 1.5px solid var(--border);
      background: var(--card);
      color: var(--ink);
      border-radius: 999px;
      padding: 7px 14px;
      font-size: 0.82rem;
      font-weight: 700;
      cursor: pointer;
    }}
    .ui-btn:hover {{ border-color: var(--sage); }}
    .toolbar {{
      margin-bottom: 18px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-shadow: var(--shadow);
    }}
    .toolbar-row {{
      display: flex;
      flex-wrap: wrap;
      gap: 10px 18px;
      align-items: center;
    }}
    .filter-group {{ display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }}
    .filter-label {{
      font-size: 0.72rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted);
      margin-right: 2px;
    }}
    .pill {{
      border: 1.5px solid var(--border);
      background: var(--warm);
      color: var(--ink);
      border-radius: 999px;
      padding: 4px 11px;
      font-size: 0.79rem;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.12s ease, border-color 0.12s ease, color 0.12s ease;
    }}
    .pill.active {{
      background: var(--sage-soft);
      border-color: var(--sage);
      color: var(--sage);
    }}
    .search {{
      margin-left: auto;
      padding: 7px 13px;
      border: 1.5px solid var(--border);
      border-radius: 999px;
      font-size: 0.84rem;
      min-width: 240px;
      background: var(--bg);
      color: var(--ink);
    }}
    .status-bar {{
      margin-bottom: 14px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      font-size: 0.84rem;
      color: var(--muted);
      font-weight: 600;
    }}
    .qa-summary {{ display: flex; gap: 8px; flex-wrap: wrap; }}
    .qa-chip {{
      font-size: 0.75rem;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--sage-soft);
      color: var(--sage);
    }}
    .qa-chip.warn {{ background: var(--warn-soft); color: var(--warn); }}
    .grid {{
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 18px;
    }}
    .card {{
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 18px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: var(--shadow);
      transition: transform 0.14s ease, box-shadow 0.14s ease;
    }}
    .card:hover {{ transform: translateY(-2px); box-shadow: var(--shadow-hover); }}
    .thumb-wrap {{
      background: var(--thumb);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 14px;
      cursor: zoom-in;
      height: 300px;
      position: relative;
    }}
    .card[data-appearance="dark"] .thumb-wrap {{ background: var(--thumb-dark); }}
    .thumb-wrap img {{
      max-width: 100%;
      max-height: 100%;
      border-radius: 11px;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.24);
      object-fit: contain;
    }}
    .card-body {{ padding: 14px 16px 15px; display: flex; flex-direction: column; gap: 7px; flex: 1; }}
    .badges {{ display: flex; flex-wrap: wrap; gap: 5px; }}
    .badge {{
      font-size: 0.69rem;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--warm);
      color: var(--ink);
    }}
    .badge.tag {{ background: var(--sage-soft); color: var(--sage); }}
    .badge.new {{ background: var(--lilac-soft); color: var(--lilac); }}
    .badge.store {{ background: var(--amber-soft); color: var(--amber); }}
    .badge.warn {{ background: var(--warn-soft); color: var(--warn); }}
    .card-title {{ font-size: 0.95rem; font-weight: 800; }}
    .card-caption {{ font-size: 0.81rem; color: var(--muted); flex: 1; }}
    .card-foot {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: 2px;
      padding-top: 8px;
      border-top: 1px solid var(--border);
    }}
    .card-path {{
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.7rem;
      color: var(--muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }}
    .copy-btn {{
      flex-shrink: 0;
      border: 1px solid var(--border);
      background: var(--warm);
      color: var(--ink);
      border-radius: 8px;
      padding: 3px 8px;
      font-size: 0.7rem;
      font-weight: 700;
      cursor: pointer;
    }}
    .copy-btn:hover {{ border-color: var(--sage); color: var(--sage); }}
    .lightbox {{
      position: fixed;
      inset: 0;
      background: rgba(11, 13, 20, 0.92);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 12px;
      padding: 20px 24px;
      z-index: 100;
    }}
    .lightbox.open {{ display: flex; }}
    .lb-top {{
      width: 100%;
      max-width: 1180px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }}
    .lb-switchers {{ display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }}
    .lb-pill {{
      border: 1px solid rgba(255, 255, 255, 0.24);
      background: rgba(255, 255, 255, 0.1);
      color: #F2F4F8;
      border-radius: 999px;
      padding: 5px 12px;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
    }}
    .lb-pill.active {{ background: #2E6F4E; border-color: #7ED4A8; color: #FFFFFF; }}
    .lb-actions {{ display: flex; gap: 8px; align-items: center; }}
    .lb-stage {{
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
    }}
    .lightbox img {{
      max-width: 92vw;
      max-height: 74vh;
      border-radius: 12px;
      box-shadow: 0 22px 54px rgba(0, 0, 0, 0.56);
    }}
    .lightbox-meta {{ color: #F2F4F8; text-align: center; max-width: 860px; }}
    .lightbox-meta strong {{ display: block; font-size: 0.98rem; margin-bottom: 3px; }}
    .lightbox-meta span {{ font-size: 0.83rem; color: #C2C8D6; }}
    .lightbox-sub {{ font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.73rem; color: #9BA3B8; margin-top: 4px; }}
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Lauscher • Screenshot-Bibliothek 3.2</h1>
      <div class="meta">Version {meta['version']['name']} (Build {meta['version']['build']}) • Commit <code>{meta['gitCommit']}</code> • Erstellt: {meta['generatedAt']}</div>
    </div>
    <div class="header-actions">
      <button id="resetFiltersBtn" class="ui-btn" type="button">Filter zurücksetzen</button>
      <button id="uiThemeToggle" class="ui-btn" type="button">Dunkelmodus</button>
    </div>
  </header>

  <section class="toolbar">
    <div class="toolbar-row">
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
      <div class="filter-group" data-filter="appearance">
        <span class="filter-label">Modus</span>
        <button class="pill active" data-val="all">Alle</button>
        <button class="pill" data-val="light">Hell</button>
        <button class="pill" data-val="dark">Dunkel</button>
      </div>
      <div class="filter-group" data-filter="highlight">
        <span class="filter-label">Fokus</span>
        <button class="pill active" data-val="all">Alle</button>
        <button class="pill" data-val="store">Store-Kandidaten</button>
        <button class="pill" data-val="new">Neu im Update</button>
        <button class="pill" data-val="issues">Nur Auffälligkeiten</button>
      </div>
      <input id="searchInput" class="search" type="search" placeholder="Suchen (z. B. Rauchglas, Klavier, Ambient, QR)…">
    </div>
    <div class="toolbar-row">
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
    </div>
  </section>

  <div class="status-bar">
    <div id="countBar"></div>
    <div id="qaSummary" class="qa-summary"></div>
  </div>
  <main id="grid" class="grid"></main>

  <div id="lightbox" class="lightbox" role="dialog" aria-modal="true">
    <div class="lb-top">
      <div id="lbSwitchers" class="lb-switchers"></div>
      <div class="lb-actions">
        <button id="lbCopyPath" class="lb-pill" type="button">Pfad kopieren</button>
        <a id="lbOpenRaw" class="lb-pill" href="#" target="_blank" rel="noopener" style="text-decoration:none;">Original</a>
        <button id="lbClose" class="lb-pill" type="button">Schließen (Esc)</button>
      </div>
    </div>
    <div class="lb-stage">
      <img id="lbImg" alt="">
    </div>
    <div class="lightbox-meta">
      <strong id="lbTitle"></strong>
      <span id="lbCaption"></span>
      <div id="lbSub" class="lightbox-sub"></div>
    </div>
  </div>

  <script>
    const ITEMS = {items_json};
    const PLAT_SHORT = {json.dumps(plat_short_map, ensure_ascii=False)};
    const filters = {{ lang: "all", platform: "all", appearance: "all", highlight: "all", category: "all", theme: "all", q: "" }};
    let visibleItems = ITEMS;
    let lbItem = null;

    function hasIssues(it) {{
      const q = it.qa || {{}};
      return (q.errors && q.errors.length > 0) || (q.brokenImages && q.brokenImages.length > 0) || Boolean(q.emptyView) || Boolean(q.capsuleOverlap);
    }}

    function issueText(it) {{
      const q = it.qa || {{}};
      const parts = [];
      if (q.errors?.length) parts.push(`${{q.errors.length}} JS-Fehler`);
      if (q.brokenImages?.length) parts.push(`${{q.brokenImages.length}} Bild(er)`);
      if (q.capsuleOverlap) parts.push("Kapsel-Überdeckung");
      if (q.emptyView) parts.push("Leere Ansicht");
      return parts.join(" · ");
    }}

    function copyText(text, btn) {{
      if (navigator.clipboard?.writeText) {{
        navigator.clipboard.writeText(text).then(() => {{
          if (!btn) return;
          const prev = btn.textContent;
          btn.textContent = "Kopiert ✓";
          setTimeout(() => {{ btn.textContent = prev; }}, 1200);
        }}).catch(() => {{}});
      }}
    }}

    function render() {{
      const q = filters.q.trim().toLowerCase();
      visibleItems = ITEMS.filter(it => {{
        if (filters.lang !== "all" && it.lang !== filters.lang) return false;
        if (filters.platform !== "all" && it.platform !== filters.platform) return false;
        if (filters.appearance !== "all" && it.appearance !== filters.appearance) return false;
        if (filters.highlight === "store" && !it.storeCandidate) return false;
        if (filters.highlight === "new" && !it.isNew) return false;
        if (filters.highlight === "issues" && !hasIssues(it)) return false;
        if (filters.category !== "all" && it.category !== filters.category) return false;
        if (filters.theme !== "all" && it.theme !== filters.theme) return false;
        if (q) {{
          const hay = [it.id, it.title, it.caption, it.file, it.themeLabel, it.marketingTag, it.category, it.platformLabel].join(" ").toLowerCase();
          if (!hay.includes(q)) return false;
        }}
        return true;
      }});

      const totalIssues = ITEMS.filter(hasIssues).length;
      const storeCount = ITEMS.filter(it => it.storeCandidate).length;
      document.getElementById("countBar").textContent = `${{visibleItems.length}} von ${{ITEMS.length}} Screenshots angezeigt`;
      document.getElementById("qaSummary").innerHTML =
        `<span class="qa-chip">${{storeCount}} Store-Kandidaten</span>` +
        (totalIssues === 0
          ? `<span class="qa-chip">✓ Alle ${{ITEMS.length}} fehlerfrei geprüft</span>`
          : `<span class="qa-chip warn">⚠ ${{totalIssues}} mit Prüfhinweis</span>`);

      const grid = document.getElementById("grid");
      grid.innerHTML = visibleItems.map((it, idx) => {{
        const warn = hasIssues(it);
        return `
        <article class="card" data-appearance="${{it.appearance}}">
          <div class="thumb-wrap" data-open="${{idx}}">
            <img src="${{it.file}}" alt="${{it.title}}" loading="lazy">
          </div>
          <div class="card-body">
            <div class="badges">
              <span class="badge">${{it.lang.toUpperCase()}}</span>
              <span class="badge">${{it.platformLabel}}</span>
              <span class="badge">${{it.themeLabel}} · ${{it.appearance === "dark" ? "Dunkel" : "Hell"}}</span>
              ${{it.isNew ? '<span class="badge new">Neu</span>' : ''}}
              ${{it.storeCandidate ? '<span class="badge store">Store</span>' : ''}}
              <span class="badge tag">${{it.marketingTag}}</span>
              ${{warn ? `<span class="badge warn">⚠ ${{issueText(it)}}</span>` : ''}}
            </div>
            <div class="card-title">${{it.id}} · ${{it.title}}</div>
            <div class="card-caption">${{it.caption}}</div>
            <div class="card-foot">
              <div class="card-path" title="${{it.file}}">${{it.file}} (${{it.pixelWidth}}×${{it.pixelHeight}})</div>
              <button class="copy-btn" type="button" data-copy="${{it.file}}">Pfad</button>
            </div>
          </div>
        </article>`;
      }}).join("");

      grid.querySelectorAll("[data-open]").forEach(el => {{
        el.addEventListener("click", () => openLightboxByItem(visibleItems[Number(el.dataset.open)]));
      }});
      grid.querySelectorAll("[data-copy]").forEach(btn => {{
        btn.addEventListener("click", (e) => {{
          e.stopPropagation();
          copyText(btn.dataset.copy, btn);
        }});
      }});
    }}

    function openLightboxByItem(it) {{
      if (!it) return;
      lbItem = it;
      document.getElementById("lbImg").src = it.file;
      document.getElementById("lbTitle").textContent = `${{it.id}} · ${{it.title}} (${{it.lang.toUpperCase()}} · ${{it.platformLabel}} · ${{it.themeLabel}} · ${{it.appearance === "dark" ? "Dunkel" : "Hell"}})`;
      document.getElementById("lbCaption").textContent = it.caption;
      const kb = Math.round((it.sizeBytes || 0) / 1024);
      document.getElementById("lbSub").textContent = `${{it.file}} • ${{it.pixelWidth}}×${{it.pixelHeight}} px • ${{kb}} KB` + (hasIssues(it) ? ` • ⚠ ${{issueText(it)}}` : " • ✓ Geprüft");
      document.getElementById("lbOpenRaw").href = it.file;

      // Direkt-Vergleich zwischen Formaten und Sprachen desselben Shots
      const siblings = ITEMS.filter(x => x.id === it.id);
      const langs = [...new Set(siblings.map(x => x.lang))];
      const plats = [...new Set(siblings.filter(x => x.lang === it.lang).map(x => x.platform))];
      const sw = document.getElementById("lbSwitchers");
      const langHtml = langs.map(l => `<button type="button" class="lb-pill ${{l === it.lang ? 'active' : ''}}" data-lb-lang="${{l}}">${{l.toUpperCase()}}</button>`).join("");
      const platHtml = plats.map(p => `<button type="button" class="lb-pill ${{p === it.platform ? 'active' : ''}}" data-lb-plat="${{p}}">${{PLAT_SHORT[p] || p}}</button>`).join("");
      sw.innerHTML = langHtml + '<span style="opacity:.35;color:#fff;margin:0 2px;">|</span>' + platHtml;
      sw.querySelectorAll("[data-lb-lang]").forEach(b => b.addEventListener("click", () => {{
        const target = siblings.find(x => x.lang === b.dataset.lbLang && x.platform === it.platform) || siblings.find(x => x.lang === b.dataset.lbLang);
        if (target) openLightboxByItem(target);
      }}));
      sw.querySelectorAll("[data-lb-plat]").forEach(b => b.addEventListener("click", () => {{
        const target = siblings.find(x => x.lang === it.lang && x.platform === b.dataset.lbPlat);
        if (target) openLightboxByItem(target);
      }}));

      document.getElementById("lightbox").classList.add("open");
    }}

    function closeLightbox() {{
      document.getElementById("lightbox").classList.remove("open");
      lbItem = null;
    }}

    function stepLightbox(delta) {{
      if (!lbItem || !visibleItems.length) return;
      const curIdx = visibleItems.findIndex(x => x.file === lbItem.file);
      const nextIdx = curIdx < 0 ? 0 : (curIdx + delta + visibleItems.length) % visibleItems.length;
      openLightboxByItem(visibleItems[nextIdx]);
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
    document.getElementById("resetFiltersBtn").addEventListener("click", () => {{
      Object.assign(filters, {{ lang: "all", platform: "all", appearance: "all", highlight: "all", category: "all", theme: "all", q: "" }});
      document.getElementById("searchInput").value = "";
      document.querySelectorAll(".filter-group").forEach(grp => {{
        grp.querySelectorAll(".pill").forEach(b => b.classList.toggle("active", b.dataset.val === "all"));
      }});
      render();
    }});
    const themeToggle = document.getElementById("uiThemeToggle");
    themeToggle.addEventListener("click", () => {{
      const isDark = document.documentElement.getAttribute("data-ui-theme") === "dark";
      document.documentElement.setAttribute("data-ui-theme", isDark ? "light" : "dark");
      themeToggle.textContent = isDark ? "Dunkelmodus" : "Hellmodus";
    }});
    document.getElementById("lbCopyPath").addEventListener("click", function () {{
      if (lbItem) copyText(lbItem.file, this);
    }});
    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", e => {{
      if (e.target.id === "lightbox") closeLightbox();
    }});
    document.addEventListener("keydown", e => {{
      if (!lbItem) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") stepLightbox(1);
      else if (e.key === "ArrowLeft") stepLightbox(-1);
    }});

    render();
  </script>
</body>
</html>
"""
    (out_dir / "gallery.html").write_text(page, encoding="utf-8")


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
    qa_warnings = []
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

                        qa = {
                            "errors": info.get("errors", []) if isinstance(info, dict) else [],
                            "brokenImages": info.get("brokenImages", []) if isinstance(info, dict) else [],
                            "capsuleOverlap": bool(info.get("capsuleOverlap")) if isinstance(info, dict) else False,
                            "emptyView": bool(info.get("emptyView")) if isinstance(info, dict) else False,
                        }
                        if qa["errors"] or qa["brokenImages"] or qa["capsuleOverlap"] or qa["emptyView"]:
                            qa_warnings.append((rel_path, qa))

                        theme_meta = THEME_LABELS.get(shot["theme"], {"de": shot["theme"], "en": shot["theme"]})
                        lang_key = lang if lang in ("de", "en") else "en"
                        items.append(
                            {
                                "id": shot["id"],
                                "slug": shot["slug"],
                                "lang": lang,
                                "platform": plat_key,
                                "platformLabel": plat[f"label_{lang_key}"],
                                "category": shot["category"],
                                "theme": shot["theme"],
                                "themeLabel": theme_meta.get(lang_key, theme_meta["de"]),
                                "appearance": shot["appearance"],
                                "title": shot[f"title_{lang_key}"],
                                "caption": shot[f"caption_{lang_key}"],
                                "marketingTag": shot["marketing_tag"],
                                "storeCandidate": bool(shot.get("store_candidate")),
                                "isNew": bool(shot.get("is_new")),
                                "file": rel_path,
                                "viewportWidth": plat["width"],
                                "viewportHeight": plat["height"],
                                "scale": plat["scale"],
                                "pixelWidth": plat["width"] * plat["scale"],
                                "pixelHeight": plat["height"] * plat["scale"],
                                "sizeBytes": len(png_bytes),
                                "capturedView": info.get("view") if isinstance(info, dict) else "",
                                "capturedModal": info.get("modal") if isinstance(info, dict) else None,
                                "qa": qa,
                            }
                        )
                        modal_str = f" [modal:{info.get('modal')}]" if isinstance(info, dict) and info.get("modal") else ""
                        warn_str = " ⚠" if (qa["errors"] or qa["brokenImages"] or qa["capsuleOverlap"] or qa["emptyView"]) else ""
                        print(f"[{done:03d}/{total:03d}] ✓ {rel_path} ({len(png_bytes) // 1024} KB){modal_str}{warn_str}")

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
            "warningsCount": len(qa_warnings),
        },
        "items": items,
    }
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    generate_gallery_html(manifest, out_dir)
    print(f"\n✓ Screenshot-Bibliothek 3.2 erstellt: {out_dir}")
    print(f"  → {len(items)} PNGs, manifest.json & gallery.html")
    if qa_warnings:
        print(f"\n⚠ Prüfhinweise während der Aufnahme ({len(qa_warnings)}):")
        for rel_path, qa in qa_warnings:
            print(f"  - {rel_path}: {qa}")


def main():
    parser = argparse.ArgumentParser(description="Erzeugt die Lauscher Screenshot-Bibliothek 3.2 (DE & EN, App, iPad & Webapp).")
    parser.add_argument("--out", default="screenshots", help="Zielordner (Standard: screenshots)")
    parser.add_argument("--langs", default="de,en", help="Sprachen kommagetrennt (Standard: de,en)")
    parser.add_argument(
        "--platforms",
        default="app,app-landscape,ipad,webapp",
        help="Plattformen kommagetrennt: app,app-landscape,ipad,ipad-landscape,webapp (Standard: app,app-landscape,ipad,webapp)",
    )
    parser.add_argument("--shots", default="", help="Optionale Shot-IDs z. B. 01,02,06,18,26")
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
