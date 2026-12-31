#!/usr/bin/env python3
"""
Lauscher • Dev-Profil erzeugen

Schreibt dev/lauscher-dev-profile.json: eine normale Profil-Sicherung (Format-Version 2),
in der alle Meilensteine freigeschaltet sind – damit sind auch alle Bonus-Themes und
Musiker-Titel verfügbar. In der App über „Konto → Profil laden“ einspielen.

Die Sicherung enthält nur Profil-Name, Meilensteine und den gewählten Titel. Beim Laden
ersetzt sie das Profil (Name, Meilensteine, Prüfungsverlauf, Mixe …); Darstellung
(Theme, Sprache) sowie Schwächen-Gewichte und Stufen-Stand des Geräts bleiben erhalten.

Meilenstein-IDs und Titel kommen direkt aus js/achievements.js, das Schema aus js/profile-schema.js.
Nach neuen Meilensteinen neu erzeugen – ein Logik-Test (scripts/run-tests.js) meldet,
wenn die Datei nicht mehr alles freischaltet.

Aufruf:
  python3 scripts/build-dev-profile.py
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ACHIEVEMENTS_JS = ROOT / "js" / "achievements.js"
SCHEMA_JS = ROOT / "js" / "profile-schema.js"
OUTPUT = ROOT / "dev" / "lauscher-dev-profile.json"

# Feste Werte, damit die Datei nur bei echten Katalog-Änderungen anders aussieht
UNLOCKED_AT_MS = 1765368000000  # 2025-12-10T12:00:00Z
EXPORTED_AT = "2026-12-10T12:00:00.000Z"


def extract_block(source: str, start_marker: str, end_marker: str) -> str:
    start = source.find(start_marker)
    end = source.find(end_marker, start + 1)
    if start < 0 or end < 0:
        sys.exit(f"Fehler: Abschnitt {start_marker!r} nicht in js/achievements.js gefunden.")
    return source[start:end]


def main() -> None:
    ach_src = ACHIEVEMENTS_JS.read_text(encoding="utf-8")
    catalog_block = extract_block(ach_src, "const ACHIEVEMENTS_CATALOG = [", "const ACHIEVEMENT_VALID_IDS")
    titles_block = extract_block(ach_src, "const ACHIEVEMENT_TITLES = [", "const ACHIEVEMENTS_CATALOG = [")

    milestone_ids = re.findall(r'^\s{4}id:\s*"([a-z0-9-]+)"', catalog_block, re.MULTILINE)
    title_ids = re.findall(r'id:\s*"(title-[a-z0-9-]+)"', titles_block)
    if not milestone_ids or not title_ids:
        sys.exit("Fehler: Keine Meilensteine oder Titel in js/achievements.js gefunden.")
    if len(set(milestone_ids)) != len(milestone_ids):
        sys.exit("Fehler: Doppelte Meilenstein-IDs in js/achievements.js.")

    schema_match = re.search(r"const PROFILE_SCHEMA_VERSION = (\d+);", SCHEMA_JS.read_text(encoding="utf-8"))
    if not schema_match:
        sys.exit("Fehler: PROFILE_SCHEMA_VERSION nicht in js/profile-schema.js gefunden.")

    payload = {
        "app": "Lauschebaer",
        "version": 2,
        "exportedAt": EXPORTED_AT,
        "appVersion": "Dev-Profil",
        "progressStored": True,
        "profile": {
            "schemaVersion": int(schema_match.group(1)),
            "name": "Dev",
            "hasPracticed": True,
            "showAchievements": True,
            # Der letzte Titel ist der seltenste – zeigt sofort, dass alles frei ist
            "selectedTitleId": title_ids[-1],
            "achievements": {
                "unlocked": {achievement_id: UNLOCKED_AT_MS for achievement_id in milestone_ids},
                "stats": {}
            }
        }
    }

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"✓ {OUTPUT.relative_to(ROOT)}: {len(milestone_ids)} Meilensteine, Titel „{title_ids[-1]}“")


if __name__ == "__main__":
    main()
