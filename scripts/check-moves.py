#!/usr/bin/env python3
"""
Verschiebe-Prüfung: Zeigt, ob beim Teilen von Dateien wirklich nur Code verschoben wurde.

Vergleicht alle Funktionen, Klassen, Variablen und Aufrufe auf oberster Ebene mit einem früheren Stand,
Zeichen für Zeichen (nur Leerzeichen am Zeilenende zählen nicht). Meldet, was umgezogen ist und was sich
geändert hat, dazu Teile, die jetzt früher oder später geladen werden als bisher.

    python3 scripts/check-moves.py                  # gegen origin/main, geänderte Teile nur anzeigen
    python3 scripts/check-moves.py --only-moves     # Fehler, sobald sich etwas anderes als der Ort geändert hat
    python3 scripts/check-moves.py --base HEAD~1
"""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from js_units import Unit, split_units  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
_SCRIPT_TAG_RE = re.compile(r"<script\b[^>]*>")
_SRC_RE = re.compile(r'\s(data-lazy-src|src)="([^"?]+)')
_GENERATED = ("samples/", "i18n/", "knowledge/")


def list_scripts(index_html: str) -> dict[str, bool]:
    """App-Skripte in Ladereihenfolge → True, wenn sie erst bei Bedarf geladen werden."""
    found: dict[str, bool] = {}
    for tag in _SCRIPT_TAG_RE.findall(index_html):
        m = _SRC_RE.search(tag)
        if m and m.group(2).endswith(".js") and not m.group(2).startswith(_GENERATED):
            found[m.group(2)] = m.group(1) == "data-lazy-src"
    return found


def label(unit: Unit) -> str:
    return ", ".join(unit.names) or " ".join(unit.text.split())[:60]


def compare(old: list[Unit], new: list[Unit], old_lazy: dict[str, bool], new_lazy: dict[str, bool]) -> dict:
    """Ordnet gleiche Teile einander zu, bevorzugt in derselben Datei. Übrig bleibt, was sich geändert hat."""
    pool: dict[str, list[Unit]] = defaultdict(list)
    for unit in old:
        pool[unit.text].append(unit)
    pairs: list[tuple[Unit, Unit]] = []
    rest: list[Unit] = []
    for unit in new:
        match = next((o for o in pool[unit.text] if o.file == unit.file), None)
        if match:
            pool[unit.text].remove(match)
            pairs.append((match, unit))
        else:
            rest.append(unit)
    moved: list[tuple[Unit, Unit]] = []
    added: list[Unit] = []
    for unit in rest:
        if pool[unit.text]:
            moved.append((pool[unit.text].pop(0), unit))
        else:
            added.append(unit)
    removed = [o for units in pool.values() for o in units]

    changed: list[tuple[Unit, Unit]] = []
    for unit in list(added):
        before = next((o for o in removed if unit.names and o.names == unit.names), None)
        if before:
            changed.append((before, unit))
            removed.remove(before)
            added.remove(unit)

    timing = [(a, b) for a, b in moved + changed if old_lazy.get(a.file) != new_lazy.get(b.file)]
    # Ausgeführte Anweisungen (alles außer Funktionen) hängen von der Reihenfolge ab
    order: list[str] = []
    old_pos = {f: i for i, f in enumerate(old_lazy)}
    new_pos = {f: i for i, f in enumerate(new_lazy)}
    ran_old = {id(a): i for i, a in enumerate(sorted((o for o in old if o.kind != "function"), key=lambda u: (old_pos[u.file], u.line)))}
    sequence = sorted(((a, b) for a, b in pairs + moved if b.kind != "function"), key=lambda p: (new_pos[p[1].file], p[1].line))
    moved_ids = {id(b) for _, b in moved}
    latest = -1
    for a, b in sequence:
        if id(b) in moved_ids and ran_old[id(a)] < latest:
            order.append(f"{b.file}:{b.line} {label(b)} wird später ausgeführt als bisher")
        elif id(b) not in moved_ids:
            latest = max(latest, ran_old[id(a)])
    lost = Counter(line for u in old for line in u.comment.split("\n") if line.strip())
    lost -= Counter(line for u in new for line in u.comment.split("\n") if line.strip())
    return {"moved": moved, "changed": changed, "added": added, "removed": removed, "timing": timing,
            "order": order, "lost_comments": sorted(lost)}


def _git(*args: str) -> str:
    return subprocess.run(["git", *args], cwd=ROOT, check=True, capture_output=True, text=True, encoding="utf-8").stdout


def load_old(ref: str, changed: set[str], current: dict[str, str]) -> tuple[list[Unit], dict[str, bool]]:
    lazy = list_scripts(_git("show", f"{ref}:index.html"))
    units: list[Unit] = []
    for rel in lazy:
        src = _git("show", f"{ref}:{rel}") if rel in changed or rel not in current else current[rel]
        units += split_units(rel, src)
    return units, lazy


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--base", default="origin/main", help="Vergleichsstand (Standard: origin/main)")
    parser.add_argument("--only-moves", action="store_true", help="Fehler, wenn sich mehr als der Ort geändert hat")
    args = parser.parse_args()

    ref = _git("merge-base", args.base, "HEAD").strip()
    changed = set(_git("diff", "--name-only", ref, "--").split("\n"))
    new_lazy = list_scripts((ROOT / "index.html").read_text(encoding="utf-8"))
    current = {rel: (ROOT / rel).read_text(encoding="utf-8") for rel in new_lazy}
    new = [u for rel, src in current.items() for u in split_units(rel, src)]
    old, old_lazy = load_old(ref, changed, current)
    result = compare(old, new, old_lazy, new_lazy)

    routes = Counter()
    for a, b in result["moved"]:
        routes[(a.file, b.file)] += b.lines
    print(f"Vergleich mit {args.base}: {len(result['moved'])} Teile unverändert umgezogen")
    for (src, dst), lines in sorted(routes.items()):
        print(f"  {src} → {dst}: {lines} Zeilen")
    for key, title in (("changed", "Geändert"), ("added", "Neu"), ("removed", "Entfernt")):
        if result[key]:
            print(f"{title} ({len(result[key])}):")
            for item in result[key]:
                unit = item[1] if isinstance(item, tuple) else item
                print(f"  {unit.file}:{unit.line} {label(unit)}")
    for a, b in result["timing"]:
        when = "erst bei Bedarf" if new_lazy.get(b.file) else "schon beim Start"
        print(f"⚠ {label(b)} lädt jetzt {when} ({a.file} → {b.file})")
    for note in result["order"]:
        print(f"⚠ {note}")
    if result["lost_comments"]:
        print(f"ℹ {len(result['lost_comments'])} Kommentarzeilen zwischen den Teilen fehlen, z. B.: {result['lost_comments'][0].strip()[:90]}")

    if args.only_moves and (result["changed"] or result["added"] or result["removed"] or result["timing"]):
        print("✗ Nicht nur verschoben.", file=sys.stderr)
        return 1
    if args.only_moves:
        print("✓ Nur verschoben, kein Teil geändert.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
