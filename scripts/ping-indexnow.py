#!/usr/bin/env python3
"""
Lauscher • Meldet veröffentlichte URLs aus _site/sitemap.xml per IndexNow an Bing, DuckDuckGo, Ecosia & ChatGPT Search.

Läuft in .github/workflows/deploy.yml erst nach erfolgreichem Live-Check auf lauscher.app.
Ein Fehler beim IndexNow-Endpunkt bricht den Deploy nie ab (nur Hinweis), da die Website bereits live ist.

Aufruf:
  python3 scripts/ping-indexnow.py --site _site --key-file .github/cloudflare/indexnow.key
  python3 scripts/ping-indexnow.py --site _site --key-file .github/cloudflare/indexnow.key --dry-run
"""
from __future__ import annotations

import argparse
import json
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ENDPOINT = "https://api.indexnow.org/indexnow"
HOST = "lauscher.app"
NS = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}


def build_payload(site: Path, key_file: Path) -> dict:
    key = key_file.read_text(encoding="utf-8").strip()
    if not key or not key.isalnum() or len(key) < 8:
        raise ValueError(f"Ungültiger IndexNow-Schlüssel in {key_file}")
    sitemap = site / "sitemap.xml"
    root = ET.fromstring(sitemap.read_text(encoding="utf-8"))
    urls = [u.findtext("sm:loc", "", NS).strip() for u in root.findall("sm:url", NS)]
    urls = [u for u in urls if u.startswith(f"https://{HOST}/")]
    if not urls:
        raise ValueError(f"Keine {HOST}-URLs in {sitemap} gefunden")
    return {
        "host": HOST,
        "key": key,
        "keyLocation": f"https://{HOST}/{key}.txt",
        "urlList": urls,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Meldet Sitemap-URLs per IndexNow.")
    parser.add_argument("--site", type=Path, required=True)
    parser.add_argument("--key-file", type=Path, required=True)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    payload = build_payload(args.site, args.key_file)
    if args.dry_run:
        print(f"✓ IndexNow dry-run: {len(payload['urlList'])} URLs, keyLocation={payload['keyLocation']}")
        return 0

    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        ENDPOINT,
        data=data,
        method="POST",
        headers={
            "Content-Type": "application/json; charset=utf-8",
            "User-Agent": "Lauscher-Deploy/1.0 (+https://lauscher.app/)",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            status = resp.status
            if status in (200, 202):
                print(f"✓ IndexNow: {len(payload['urlList'])} URLs gemeldet (HTTP {status}).")
            else:
                print(f"::warning::IndexNow antwortete mit HTTP {status}.")
    except (urllib.error.URLError, TimeoutError, OSError) as err:
        print(f"::warning::IndexNow nicht erreichbar ({err}) – Deploy bleibt erfolgreich.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
