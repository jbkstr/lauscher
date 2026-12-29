#!/usr/bin/env python3
"""Claude-Code PreToolUse-Hook: blockiert Hand-Edits an generierten Dateien.

Liest das Hook-JSON von stdin (Edit/Write/MultiEdit/NotebookEdit). Wenn der Zielpfad
auf eine generierte Datei zeigt, wird der passende Build-Befehl auf stderr ausgegeben
und mit Exit-Code 2 abgebrochen (blockiert den Tool-Aufruf in Claude Code).

Nur Python-Standardbibliothek.
"""
from __future__ import annotations

from importlib import import_module
import json
import os
from pathlib import Path
import sys

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

scope = import_module("test-scope")
mapping = import_module("build-map")
ROOT = Path(scope.ROOT).resolve()


def normalize_rel_path(raw_path: str, root: Path = ROOT) -> str | None:
    if not raw_path or not isinstance(raw_path, str):
        return None
    p = Path(raw_path)
    if p.is_absolute():
        try:
            rel = p.resolve().relative_to(root.resolve()).as_posix()
        except ValueError:
            return None
    else:
        rel = p.as_posix().lstrip("./")
    return rel


def match_generated_rule(rel_path: str | None) -> str | None:
    if not rel_path:
        return None
    if rel_path == mapping.OUT_REL:
        return "python3 scripts/build-map.py"
    for rx, cmd in scope.GENERATED:
        if rx.match(rel_path):
            return cmd
    return None


def extract_target_paths(payload: dict) -> list[str]:
    tool_input = payload.get("tool_input")
    if not isinstance(tool_input, dict):
        return []
    found: list[str] = []
    for key in ("file_path", "path", "notebook_path"):
        val = tool_input.get(key)
        if isinstance(val, str) and val:
            found.append(val)
    edits = tool_input.get("edits")
    if isinstance(edits, list):
        for item in edits:
            if isinstance(item, dict):
                val = item.get("file_path") or item.get("path")
                if isinstance(val, str) and val:
                    found.append(val)
    return found


def main() -> int:
    raw = sys.stdin.read().strip()
    if not raw:
        return 0
    try:
        payload = json.loads(raw)
    except json.JSONDecodeError:
        return 0
    if not isinstance(payload, dict):
        return 0

    project_root = Path(os.environ.get("CLAUDE_PROJECT_DIR") or ROOT).resolve()
    for target in extract_target_paths(payload):
        rel = normalize_rel_path(target, project_root)
        cmd = match_generated_rule(rel)
        if cmd:
            print(
                f"Blockiert: {rel} ist eine automatisch erzeugte Datei und darf nicht von Hand bearbeitet werden.\n"
                f"Stattdessen Quelle anpassen und neu bauen: {cmd}",
                file=sys.stderr,
            )
            return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
