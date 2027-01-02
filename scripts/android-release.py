#!/usr/bin/env python3
"""
Lauscher • Stellt die neueste veröffentlichte Android-APK für lauscher.app/android bereit.

Läuft bei jedem Veröffentlichen der Website (.github/workflows/deploy.yml), auch direkt nach einem neuen GitHub-Release.
Von Hand ist nichts einzutragen. Das Skript
  1. sucht unter den veröffentlichten GitHub-Releases die APK mit der höchsten Build-Nummer,
  2. prüft sie gegen Größe und Prüfsumme von GitHub,
  3. schreibt Version, Datum, Größe, Prüfsumme und Adresse in SITE/android-page/release.js,
  4. legt die APK in Teilen nach OUT/android/ (Cloudflare nimmt höchstens 25 MiB je Datei an), dazu apk.json.
     Zusammengesetzt wird sie beim Herunterladen von .github/cloudflare/apk-download.js.

Aufruf (braucht gh mit Lesezugriff auf das Repository):
    python3 scripts/android-release.py --repo jbkstr/lauscher --site _site --out _apk
"""

import argparse
import datetime
import hashlib
import json
import re
import subprocess
import sys
import time
from pathlib import Path
from zoneinfo import ZoneInfo

DOWNLOAD_BASE = "https://lauscher.app/android"
APK_RE = re.compile(r"lauscher-(?P<version>[0-9A-Za-z.-]+)-build(?P<build>\d+)-release\.apk")
PART_BYTES = 20 * 1024 * 1024


def gh(*args: str, attempts: int = 3) -> bytes:
    for attempt in range(1, attempts + 1):
        result = subprocess.run(["gh", *args], capture_output=True)
        if result.returncode == 0:
            return result.stdout
        if attempt < attempts:
            time.sleep(5 * attempt)
    sys.exit(f"Fehler: gh {' '.join(args[:2])} ist fehlgeschlagen: {result.stderr.decode(errors='replace').strip()}")


def pick_release(releases: list[dict]) -> dict:
    """Neueste veröffentlichte APK. Entwürfe und Releases ohne passende APK zählen nicht."""
    found = []
    for release in releases:
        if release.get("draft"):
            continue
        for asset in release.get("assets", []):
            match = APK_RE.fullmatch(asset["name"])
            if match and asset.get("state", "uploaded") == "uploaded":
                found.append({
                    "file": asset["name"], "version": match["version"], "build": int(match["build"]),
                    "bytes": asset["size"], "digest": asset.get("digest") or "", "url": asset["url"],
                    "published": release["published_at"],
                })
    if not found:
        sys.exit("Fehler: Kein veröffentlichtes GitHub-Release mit einer APK gefunden.")
    return max(found, key=lambda apk: apk["build"])


def update_release(text: str, values: dict[str, str]) -> str:
    for key, value in values.items():
        text, count = re.subn(rf"^(  {key}: ).*?(,?)$", lambda m: f"{m.group(1)}{value}{m.group(2)}", text, flags=re.M)
        if count != 1:
            sys.exit(f"Fehler: Feld „{key}“ in release.js nicht eindeutig gefunden.")
    return text


def publish(apk: dict, data: bytes, site: Path, out: Path) -> None:
    sha256 = hashlib.sha256(data).hexdigest()
    if len(data) != apk["bytes"]:
        sys.exit(f"Fehler: {apk['file']} hat {len(data)} statt {apk['bytes']} Bytes.")
    if apk["digest"] and apk["digest"] != f"sha256:{sha256}":
        sys.exit(f"Fehler: Die Prüfsumme von {apk['file']} passt nicht zu GitHub.")

    published = datetime.datetime.fromisoformat(apk["published"].replace("Z", "+00:00"))
    page = site / "android-page" / "release.js"
    page.write_text(update_release(page.read_text(encoding="utf-8"), {
        "version": f'"{apk["version"]}"',
        "build": str(apk["build"]),
        "date": f'"{published.astimezone(ZoneInfo("Europe/Berlin")).date().isoformat()}"',
        "bytes": str(len(data)),
        "sha256": f'"{sha256}"',
        "url": f'"{DOWNLOAD_BASE}/{apk["file"]}"',
    }), encoding="utf-8")

    target = out / "android"
    target.mkdir(parents=True)
    parts = []
    for start in range(0, len(data), PART_BYTES):
        parts.append(f"{apk['file']}.part{len(parts) + 1}")
        (target / parts[-1]).write_bytes(data[start:start + PART_BYTES])
    (target / "apk.json").write_text(
        json.dumps({
            "version": apk["version"],
            "build": apk["build"],
            "file": apk["file"],
            "bytes": len(data),
            "sha256": sha256,
            "parts": parts,
        }, indent=2) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description="Stellt die neueste veröffentlichte Android-APK für lauscher.app/android bereit.")
    parser.add_argument("--repo", required=True, help="GitHub-Repository, z. B. jbkstr/lauscher")
    parser.add_argument("--site", type=Path, required=True, help="gebaute Website mit android-page/release.js")
    parser.add_argument("--out", type=Path, required=True, help="neuer Ordner für die Teile der APK")
    args = parser.parse_args()

    apk = pick_release(json.loads(gh("api", f"repos/{args.repo}/releases?per_page=100")))
    asset_path = apk["url"].removeprefix("https://api.github.com/")
    data = gh("api", asset_path, "-H", "Accept: application/octet-stream")
    publish(apk, data, args.site, args.out)
    print(f"✓ lauscher.app/android: {apk['version']} (Build {apk['build']}), {len(data)} Bytes.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
