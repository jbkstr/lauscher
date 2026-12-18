#!/usr/bin/env python3
"""Lauscher • Ko-lokalisierte Wissensquellen in klassische Sprachskripte übersetzen."""
import argparse
import json
from pathlib import Path
import shutil
import subprocess
import sys

from knowledge_sources import ROOT, LANGS, entries, source_files


def build(root: Path, check: bool, dev: bool) -> int:
    node = shutil.which("node") or next((p for p in ("/usr/local/bin/node", "/opt/homebrew/bin/node") if Path(p).is_file()), None)
    if not node:
        sys.exit("Fehler: Node.js fehlt.")
    paths = source_files(root)
    files = [str(p.relative_to(root)) for p in paths]
    cards = [card for path in paths for card in entries(path)]
    missing = sum(len(card.missing()) for card in cards)
    if missing:
        msg = "1 Übersetzung fehlt" if missing == 1 else f"{missing} Übersetzungen fehlen"
        print(f"⚠ Wissen: {msg} (scripts/knowledge-batch.py status).", file=sys.stderr)
    result = subprocess.run([node, str(Path(__file__).with_name("compile-knowledge.js"))],
                            cwd=root, input=json.dumps(dict(langs=LANGS, files=files, cardCount=len(cards))),
                            stdout=subprocess.PIPE, text=True)
    if result.returncode:
        return result.returncode
    packs = json.loads(result.stdout)
    dist = root / "knowledge/dist"
    if not check:
        dist.mkdir(parents=True, exist_ok=True)
    stale = []
    unexpected = [p.name for p in dist.glob("knowledge-*.js") if p.stem.removeprefix("knowledge-") not in LANGS]
    if unexpected:
        sys.exit("Unerwartete Wissenspakete: " + ", ".join(sorted(unexpected)))
    for lang in LANGS:
        path = dist / f"knowledge-{lang}.js"
        content = (f"// Lauscher • Wissen ({lang}) – erzeugt von scripts/build-knowledge.py\n"
                   '// Quelle: knowledge/ – nie von Hand bearbeiten!\n"use strict";\n'
                   + packs[lang] + "\n").encode("utf-8")
        if not path.is_file() or path.read_bytes() != content:
            if check:
                stale.append(path.name)
            else:
                path.write_bytes(content)
    if stale:
        print("✗ Wissenspakete fehlen oder sind veraltet: " + ", ".join(stale))
        print("  Neu erzeugen mit: python3 scripts/build-knowledge.py")
        return 1
    if check and missing and not dev:
        return 1
    print(f"✓ knowledge/dist/ aktuell ({len(files)} Quellen, {len(LANGS)} Sprachen).")
    return 0


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--check", action="store_true", help="Nur prüfen, nichts schreiben")
    parser.add_argument("--dev", action="store_true", help="Bei --check fehlende Zielsprachen nur melden")
    args = parser.parse_args()
    try:
        sys.exit(build(args.root.resolve(), args.check, args.dev))
    except ValueError as exc:
        sys.exit(str(exc))
