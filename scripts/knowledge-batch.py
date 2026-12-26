#!/usr/bin/env python3
"""Lauscher • Fehlende Wissenstexte als JSON ausgeben und validiert ergänzen."""
import argparse
import json
from pathlib import Path
import re
import subprocess
import sys

from knowledge_sources import ROOT, entries, source_files
import glossary


def pending(root):
    return {f"{path.relative_to(root)}#{entry.index}": entry
            for path in source_files(root) for entry in entries(path) if entry.missing()}


def extract(cards, root=ROOT):
    payload = {"entries": [
        {"key": key, "de": card.values["de"], "en": card.values["en"],
         "translations": dict.fromkeys(card.missing(), "")}
        for key, card in cards.items()
    ]}
    if cards and glossary.glossary_path(root).is_file():
        missing_langs = []
        for card in cards.values():
            for lang in card.missing():
                if lang not in missing_langs:
                    missing_langs.append(lang)
        if missing_langs:
            try:
                payload["glossary"] = glossary.subset_for_languages(glossary.load_glossary(root), missing_langs)
            except (OSError, ValueError):
                pass
    return payload


def validate(card, lang, value):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{lang}: leerer Text")
    if "${" in value or (card.html and ("`" in value or "\\" in value)):
        raise ValueError(f"{lang}: keine Skriptausdrücke in Übersetzungen")
    source = card.values["en"]
    placeholders = r"\{[a-zA-Z0-9_]+\}"
    if sorted(re.findall(placeholders, source)) != sorted(re.findall(placeholders, value)):
        raise ValueError(f"{lang}: Platzhalter weichen ab")
    tags = r"<[!/?a-zA-Z][^>]*>"
    if re.findall(tags, value) != re.findall(tags, source):
        raise ValueError(f"{lang}: HTML-Tags, Links und Hörbeispiele müssen unverändert bleiben")


def apply(root, cards, payload, args):
    if not isinstance(payload, dict) or not isinstance(payload.get("entries"), list):
        raise ValueError("JSON-Objekt mit Liste 'entries' erwartet")
    edits = {}
    seen = set()
    for item in payload["entries"]:
        key = item.get("key") if isinstance(item, dict) else None
        if not isinstance(key, str) or key in seen or key not in cards:
            raise ValueError(f"Unbekannter, doppelter oder bereits übersetzter Eintrag: {key}")
        seen.add(key)
        card = cards[key]
        if any(item.get(lang) != card.values[lang] for lang in ("de", "en")):
            raise ValueError(f"{key}: DE/EN wurde seit dem Export verändert")
        translations = item.get("translations")
        if not isinstance(translations, dict) or set(translations).difference(card.missing()):
            raise ValueError(f"{key}: nur fehlende Zielsprachen sind zulässig")
        updates = {}
        for lang in card.missing():
            value = translations.get(lang)
            if args.partial and value in (None, ""):
                continue
            try:
                validate(card, lang, value)
            except ValueError as exc:
                raise ValueError(f"{key}: {exc}") from exc
            updates[lang] = value
        if updates:
            edits.setdefault(card.path, []).append((card, updates))

    glossary_notes = []
    if edits and glossary.glossary_path(root).is_file():
        try:
            g_data = glossary.load_glossary(root)
            for path, group in edits.items():
                rel = path.relative_to(root)
                for card, updates in group:
                    for lang, val in updates.items():
                        for msg in glossary.find_avoid_warnings(g_data, lang, val):
                            glossary_notes.append(f"{rel}#{card.index} [{lang}]: {msg}")
        except (OSError, ValueError):
            pass
    if glossary_notes:
        print(f"⚠ {len(glossary_notes)} Glossar-Hinweis(e) (kein Blocker – bitte kurz prüfen):")
        for note in glossary_notes[:20]:
            print(f"  - {note}")
        if len(glossary_notes) > 20:
            print(f"  … und {len(glossary_notes) - 20} weitere.")

    originals = {path: path.read_text(encoding="utf-8") for path in edits}
    changed = {}
    for path, group in edits.items():
        source = originals[path]
        for card, updates in sorted(group, key=lambda pair: pair[0].start, reverse=True):
            source = source[:card.start] + card.render(source, updates) + source[card.end:]
        changed[path] = source
    if changed and not args.dry_run:
        try:
            for path, source in changed.items():
                path.write_text(source, encoding="utf-8")
            subprocess.run([sys.executable, str(Path(__file__).with_name("build-knowledge.py")),
                            "--root", str(root)], check=True)
        except (OSError, subprocess.CalledProcessError):
            for path, source in originals.items():
                path.write_text(source, encoding="utf-8")
            raise
    print(f"✓ {len(changed)} Dateien " + ("geprüft." if args.dry_run else "aktualisiert."))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("status", help="Fehlende Übersetzungen anzeigen")
    export = commands.add_parser("extract", help="Kompaktes JSON exportieren")
    export.add_argument("--out", type=Path)
    update = commands.add_parser("apply", help="JSON prüfen, einpflegen und Sprachpakete bauen")
    update.add_argument("input", help="JSON-Datei oder - für stdin")
    update.add_argument("--dry-run", action="store_true", help="Nur Eingaben prüfen")
    update.add_argument("--partial", action="store_true", help="Leere Zielsprachen offen lassen")
    args = parser.parse_args()
    root = args.root.resolve()
    cards = pending(root)
    if args.command == "status":
        print(f"Wissen: {sum(len(c.missing()) for c in cards.values())} fehlende Übersetzungen in {len(cards)} Einträgen.")
        for key, card in cards.items():
            print(key, ", ".join(card.missing()))
    elif args.command == "extract":
        output = json.dumps(extract(cards, root), ensure_ascii=False, separators=(",", ":"))
        if args.out:
            args.out.write_text(output + "\n", encoding="utf-8")
        else:
            print(output)
    else:
        raw = sys.stdin.read() if args.input == "-" else Path(args.input).read_text(encoding="utf-8")
        apply(root, cards, json.loads(raw), args)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, subprocess.CalledProcessError) as exc:
        sys.exit(f"Fehler: {exc}")
