#!/usr/bin/env python3
"""
Lauscher • Englische Fassungen für Suchmaschinen und Link-Vorschau

Suchmaschinen und Messenger lesen nur die Adresse und den Kopf der Seite, nicht die in der App gewählte Sprache.
Deshalb gibt es auf lauscher.app zwei Adressen mit englischem Kopf und sonst gleichem Inhalt:
  /en        → en.html           (aus index.html, die App)
  /teachers  → teachers-en.html  (aus teachers.html, Seite für Lehrkräfte)

Läuft nur in .github/workflows/deploy.yml, nach dem Kopieren der Webdateien. Nichts davon liegt im Repo.

Aufruf: python3 scripts/build-english-pages.py --site _site
"""
from __future__ import annotations

import argparse
import re
from pathlib import Path

SITE = "https://lauscher.app/"
IMAGE_ALT = "Lauschebär the raccoon cups a hand to one ear. Next to the raccoon it says: Lauscher."
PAGES = [
    {
        "source": "index.html", "target": "en.html", "path": "en",
        "title": "Lauscher • Practice ear training and music theory",
        "description": "Train your ear with Lauschebär: intervals, chords, rhythm and sight-reading. "
                       "Free, no sign-up, no ads, no trackers, right in your browser.",
    },
    {
        "source": "teachers.html", "target": "teachers-en.html", "path": "teachers",
        "title": "Lauscher for teachers",
        "description": "Ear training homework by link or QR code: three ready-made tasks, a short guide "
                       "and the privacy facts in five sentences.",
    },
]


def replace_once(html: str, pattern: str, value: str, source: str) -> str:
    """Ersetzt den Teil zwischen den beiden Gruppen. Bricht ab, wenn die Stelle fehlt oder mehrfach vorkommt."""
    html, count = re.subn(pattern, lambda m: m[1] + value + m[2], html)
    if count != 1:
        raise SystemExit(f"Fehler: {source}: {pattern} kommt {count}-mal vor, erwartet ist einmal.")
    return html


def build_page(html: str, page: dict[str, str]) -> str:
    url = SITE + page["path"]
    changes = [
        (r'(<html lang=")de(">)', "en"),
        (r"(<title>)[^<]*(</title>)", page["title"]),
        (r'(<meta name="description" content=")[^"]*(">)', page["description"]),
        (r'(<link rel="canonical" href=")[^"]*(">)', url),
        (r'(<meta property="og:title" content=")[^"]*(">)', page["title"]),
        (r'(<meta property="og:description" content=")[^"]*(">)', page["description"]),
        (r'(<meta property="og:url" content=")[^"]*(">)', url),
        (r'(<meta property="og:locale" content=")[^"]*(">)', "en_US"),
        (r'(<meta property="og:image:alt" content=")[^"]*(">)', IMAGE_ALT),
    ]
    for pattern, value in changes:
        html = replace_once(html, pattern, value, page["source"])
    return html


def main() -> int:
    parser = argparse.ArgumentParser(description="Erzeugt die Seiten mit englischem Kopf für lauscher.app.")
    parser.add_argument("--site", type=Path, required=True, help="Ordner mit den fertigen Webdateien")
    args = parser.parse_args()
    for page in PAGES:
        html = (args.site / page["source"]).read_text(encoding="utf-8")
        (args.site / page["target"]).write_text(build_page(html, page), encoding="utf-8")
        print(f"✓ {page['target']} aus {page['source']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
