#!/usr/bin/env python3
"""
Lauscher • Trägt die fertige Release-APK in die Downloadseite für Android ein (android-page/release.js).

Version und Build kommen aus version.js, Größe und Prüfsumme aus der Datei. So passt die Anzeige immer zur APK.

Aufruf:
    python3 scripts/android-release.py PFAD/lauscher-0.20.0-beta-buildN-release.apk
"""

import argparse
import datetime
import hashlib
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOWNLOAD_BASE = "https://github.com/jbkstr/lauscher/releases/download"


def read_version(text: str) -> tuple[str, int]:
    name = re.search(r'\bname\s*:\s*"([^"]+)"', text)
    build = re.search(r"\bbuild\s*:\s*(\d+)", text)
    if not name or not build:
        sys.exit("Fehler: Version oder Build in version.js nicht gefunden.")
    return name.group(1), int(build.group(1))


def update_release(text: str, values: dict[str, str]) -> str:
    for key, value in values.items():
        text, count = re.subn(rf"^(  {key}: ).*?(,?)$", lambda m: f"{m.group(1)}{value}{m.group(2)}", text, flags=re.M)
        if count != 1:
            sys.exit(f"Fehler: Feld „{key}“ in release.js nicht eindeutig gefunden.")
    return text


def main() -> int:
    parser = argparse.ArgumentParser(description="Trägt die Release-APK in android-page/release.js ein.")
    parser.add_argument("apk", type=Path, help="signierte APK aus Android Studio")
    parser.add_argument("--root", type=Path, default=ROOT, help="Projektordner")
    args = parser.parse_args()

    version, build = read_version((args.root / "version.js").read_text(encoding="utf-8"))
    expected = f"lauscher-{version}-build{build}-release.apk"
    if not args.apk.is_file():
        sys.exit(f"Fehler: {args.apk} nicht gefunden.")
    if args.apk.name != expected:
        sys.exit(f"Fehler: Die APK heißt {args.apk.name}, zu version.js gehört {expected}.")
    data = args.apk.read_bytes()
    out = args.root / "android-page" / "release.js"
    out.write_text(update_release(out.read_text(encoding="utf-8"), {
        "version": f'"{version}"',
        "build": str(build),
        "date": f'"{datetime.date.today().isoformat()}"',
        "bytes": str(len(data)),
        "sha256": f'"{hashlib.sha256(data).hexdigest()}"',
        "url": f'"{DOWNLOAD_BASE}/v{version}/{expected}"',
    }), encoding="utf-8")
    print(f"✓ android-page/release.js: {version} (Build {build}), {len(data)} Bytes.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
