#!/usr/bin/env python3
"""Lauscher • Erzeugt den kompakten Zeilen-Wegweiser CODEBASE_MAP.md.

Listet automatisch:
  1. Hauptsektionen in css/*.css mit Zeilennummern
  2. Views, Modals & Haupt-Container in index.html mit Zeilennummern
  3. Alle App-Skripte (in Lade-Reihenfolge aus index.html) mit Zeilenzahl & wichtigsten Einstiegspunkten

Aufruf:
    python3 scripts/build-map.py          # CODEBASE_MAP.md neu erzeugen
    python3 scripts/build-map.py --check  # prüfen, ob CODEBASE_MAP.md aktuell ist

Nur Python-Standardbibliothek.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

from stylesheets import stylesheet_paths

ROOT = Path(__file__).resolve().parent.parent
OUT_REL = "CODEBASE_MAP.md"

CSS_BANNER_LINE_RE = re.compile(r"^/\*\s*[=─━]{8,}")
CSS_SINGLE_BANNER_RE = re.compile(r"^/\*\s*[=─━]{3,}\s*(.+?)\s*[=─━]{3,}\s*\*/\s*$")
CSS_KEY_MARKER_RE = re.compile(r"(fit-1|fit-4|44px|tap.?target|no-container-queries|@container\s+exstage)", re.I)

HTML_ID_RE = re.compile(r'<([a-z0-9]+)\b[^>]*\bid="([^"]+)"', re.I)
HTML_LANDMARK_RE = re.compile(
    r"^(view[A-Z].*|.*Backdrop|.*Modal|startupSplash|welcomeOnboarding|bottomNav|exerciseModuleCard|a11yAnnouncer)$"
)
SCRIPT_SRC_RE = re.compile(r'<script\b[^>]*\s(?:data-lazy-)?src="([^"]+)"[^>]*></script>')

JS_DECL_RE = re.compile(
    r"^(?:async\s+)?function\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\("
    r"|^class\s+([A-Za-z_$][A-Za-z0-9_$]*)\b"
    r"|^const\s+([A-Z][A-Z0-9_]{3,})\s*="
)
# Bevorzugte Einstiegspunkt-Präfixe für kompakte Auswahl in großen JS-Dateien
JS_PRIORITY_RE = re.compile(
    r"^(init|open|close|render|switch|generate|play|handle|build|start|stop|evaluate|save|load|export|import|migrate|apply|fit|sync|register|pick|note|getExerciseMode|setModal|showUndo|showAppToast|announce)"
)


def extract_css_sections(css_path: Path) -> tuple[int, list[tuple[int, str]]]:
    lines = css_path.read_text(encoding="utf-8").splitlines()
    raw: list[tuple[int, str]] = []
    n = len(lines)
    i = 0
    while i < n:
        line = lines[i]
        m_single = CSS_SINGLE_BANNER_RE.match(line)
        if m_single:
            title = re.sub(r"\s+", " ", m_single.group(1)).strip(" */=-─━")
            if title:
                raw.append((i + 1, title))
            i += 1
            continue
        if CSS_BANNER_LINE_RE.match(line):
            # Suche Titel in den nächsten 1–3 Zeilen innerhalb desselben Kommentarblocks
            title_parts: list[str] = []
            j = i + 1
            while j < min(n, i + 6):
                nxt = lines[j].strip()
                if "*/" in nxt:
                    cleaned = nxt.split("*/", 1)[0].strip(" *=-─━")
                    if cleaned and not re.match(r"^[=─━]+$", cleaned):
                        title_parts.append(cleaned)
                    j += 1
                    break
                cleaned = nxt.strip(" *=-─━")
                if cleaned and not re.match(r"^[=─━]+$", cleaned):
                    title_parts.append(cleaned)
                j += 1
            if title_parts:
                title = re.sub(r"\s+", " ", title_parts[0])
                raw.append((i + 1, title))
            i = max(i + 1, j)
            continue
        i += 1

    # Wenn zu viele Klein-Banner: kleine Unterblöcke (< 80 Zeilen) filtern, außer Schlüssel-Marker
    if len(raw) > 85:
        filtered: list[tuple[int, str]] = []
        for idx, (lineno, title) in enumerate(raw):
            next_line = raw[idx + 1][0] if idx + 1 < len(raw) else n + 1
            span = next_line - lineno
            if span >= 80 or CSS_KEY_MARKER_RE.search(title) or idx == 0 or idx == len(raw) - 1:
                filtered.append((lineno, title))
        raw = filtered

    return n, raw


def extract_html_landmarks(index_path: Path) -> tuple[int, list[tuple[int, str, str]], int | None, list[str]]:
    text = index_path.read_text(encoding="utf-8")
    lines = text.splitlines()
    landmarks: list[tuple[int, str, str]] = []
    scripts_start: int | None = None
    for idx, line in enumerate(lines, 1):
        if scripts_start is None and "<script " in line and "src=" in line:
            scripts_start = idx
        for m in HTML_ID_RE.finditer(line):
            tag, el_id = m.group(1).lower(), m.group(2)
            if HTML_LANDMARK_RE.match(el_id):
                landmarks.append((idx, el_id, tag))
    scripts = [
        s for s in SCRIPT_SRC_RE.findall(text)
        if not re.match(r"^(https?:|//|data:)", s, re.I)
    ]
    return len(lines), landmarks, scripts_start, scripts


def extract_js_entries(js_path: Path, max_symbols: int = 8) -> tuple[int, list[tuple[int, str]]]:
    lines = js_path.read_text(encoding="utf-8").splitlines()
    all_decls: list[tuple[int, str]] = []
    for idx, line in enumerate(lines, 1):
        m = JS_DECL_RE.match(line)
        if not m:
            continue
        name = m.group(1) or m.group(2) or m.group(3)
        if name:
            all_decls.append((idx, name))

    if len(all_decls) <= max_symbols:
        return len(lines), all_decls

    # Priorisiere zentrale Einstiegs-Funktionen & Klassen vor großen Katalogen/Konstanten, behalte Reihenfolge
    scored: list[tuple[int, int, str]] = []
    for idx, name in all_decls:
        is_const = name.isupper()
        is_prio = bool(JS_PRIORITY_RE.match(name))
        score = 3 if is_prio else (2 if not is_const else 1)
        scored.append((score, idx, name))
    top_indices = {idx for _score, idx, _name in sorted(scored, key=lambda x: (-x[0], x[1]))[:max_symbols]}
    picked = [(idx, name) for idx, name in all_decls if idx in top_indices]
    return len(lines), picked


def build_map_markdown(root: Path) -> str:
    html_lines, landmarks, scripts_start, scripts = extract_html_landmarks(root / "index.html")

    out: list[str] = [
        "# Lauscher • Codebase-Map (automatisch erzeugt)",
        "",
        "Kompakter Zeilen-Wegweiser für schnelle, token-sparende Orientierung. **Nicht von Hand bearbeiten** – neu erzeugen mit `python3 scripts/build-map.py` (läuft bei `scripts/finish.py` automatisch mit).",
        "",
    ]

    for path in stylesheet_paths(root):
        css_lines, css_sections = extract_css_sections(path)
        out.extend([f"## `{path.relative_to(root).as_posix()}` ({css_lines} Zeilen)", ""])
        for idx, (lineno, title) in enumerate(css_sections):
            end_line = css_sections[idx + 1][0] - 1 if idx + 1 < len(css_sections) else css_lines
            short_title = title if len(title) <= 88 else title[:85].rstrip() + "…"
            out.append(f"- `L{lineno}–{end_line}` {short_title}")
        out.append("")

    out.extend([
        f"## `index.html` ({html_lines} Zeilen) – Views, Modals & Haupt-Container",
        "",
    ])
    views = [x for x in landmarks if x[1].startswith("view")]
    modals = [x for x in landmarks if x[1].endswith(("Backdrop", "Modal"))]
    other = [x for x in landmarks if x not in views and x not in modals]

    if views:
        out.append("- **Views:** " + ", ".join(f"`#{eid}` (L{ln})" for ln, eid, _ in views))
    if modals:
        out.append("- **Modals:** " + ", ".join(f"`#{eid}` (L{ln})" for ln, eid, _ in modals))
    if other:
        out.append("- **Kern-Anker:** " + ", ".join(f"`#{eid}` (L{ln})" for ln, eid, _ in other))
    if scripts_start:
        out.append(f"- **Skript-Ladeliste:** ab `L{scripts_start}` ({len(scripts)} `<script>`-Tags)")

    out.extend([
        "",
        "## App-Skripte (Lade-Reihenfolge aus `index.html`)",
        "",
    ])

    seen: set[str] = set()
    for rel in scripts:
        if rel in seen:
            continue
        seen.add(rel)
        if rel.startswith(("samples/", "i18n/dist/")) or re.match(r"^knowledge-[a-z]{2}\.js$", rel):
            continue
        full = root / rel
        if not full.is_file():
            continue
        line_count, symbols = extract_js_entries(full, max_symbols=7)
        sym_txt = ", ".join(f"`{name}` (L{ln})" for ln, name in symbols) if symbols else "–"
        out.append(f"- **`{rel}`** ({line_count} Z.): {sym_txt}")

    out.append("")
    return "\n".join(out)


def main() -> int:
    parser = argparse.ArgumentParser(description="Erzeugt CODEBASE_MAP.md als kompakten Zeilen-Wegweiser.")
    parser.add_argument("--root", type=Path, default=ROOT, help="Projektordner")
    parser.add_argument("--check", action="store_true", help="Nur prüfen, ob CODEBASE_MAP.md aktuell ist")
    args = parser.parse_args()

    root = args.root.resolve()
    target = root / OUT_REL
    content = build_map_markdown(root)

    if args.check:
        current = target.read_text(encoding="utf-8") if target.is_file() else None
        if current != content:
            print(f"✗ {OUT_REL} ist veraltet – neu erzeugen mit: python3 scripts/build-map.py")
            return 1
        print(f"✓ {OUT_REL} ist aktuell ({content.count(chr(10))} Zeilen).")
        return 0

    target.write_text(content, encoding="utf-8")
    print(f"✓ {OUT_REL} erzeugt ({content.count(chr(10))} Zeilen, {len(content.encode('utf-8')) / 1024:.1f} KB).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
