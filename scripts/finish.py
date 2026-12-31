#!/usr/bin/env python3
"""Lauscher • Gebündelter Nachlauf nach Änderungen (Builds, Projekt-Check, optionaler Sync).

Ermittelt geänderte Dateien (gleiche Klassifizierung wie scripts/test-scope.py) und führt
in einem einzigen Aufruf genau die nötigen Schritte aus – mit kompakter Ausgabe im Erfolgsfall
und vollständiger Fehlerausgabe bei Abbruch.

Verwendung:
    python3 scripts/finish.py                # Nötige Builds + passender check-project.py
    python3 scripts/finish.py --quick        # Schnelllauf während der Arbeit (betroffene Suiten, ohne Bundle/Kontrast)
    python3 scripts/finish.py --dev          # DE+EN-first: fehlende 19 Zielsprachen vorläufig nur als Hinweis werten
    python3 scripts/finish.py --sync         # Zusätzlich Android- & iOS-Sync (--no-open --skip-build)
    python3 scripts/finish.py --sync-only    # Nur Android- & iOS-Sync (--no-open --skip-build, nach vorherigem finish.py)
    python3 scripts/finish.py --strict       # --strict bei check-project.py erzwingen (bei Textänderungen automatisch)
    python3 scripts/finish.py --tier=deep    # Vollständiger Release-Check (Tier deep + --strict)
    python3 scripts/finish.py --dry-run      # Nur geplante Schritte anzeigen, nichts ausführen
    python3 scripts/finish.py --verbose      # Vollständige Ausgaben aller Schritte anzeigen
    python3 scripts/finish.py --base REF     # Vergleichsbasis (Standard: main)
    python3 scripts/finish.py [PFADE...]     # Nur diese Pfade statt git-Diff bewerten

Nur Python-Standardbibliothek.
"""

import argparse
import importlib.util
import os
import re
import shlex
import shutil
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = ROOT / "scripts"
CONTRAST_EXTRA_FILES = {
    "index.html",
    "scripts/check-css-contrast.py",
    "scripts/stylesheets.py",
    "scripts/css-contrast-baseline.json",
}
# Kontrast-Checker samt Hilfsmodul und Test (wie bei context.py bewusst nicht in check-project.py, damit kein Deploy hängt)
CONTRAST_TOOL_FILES = {
    "scripts/check-css-contrast.py",
    "scripts/stylesheets.py",
    "scripts/tests/test_check_css_contrast.py",
}


def load_test_scope():
    """Lädt scripts/test-scope.py als Modul (einzige Quelle für Dateiklassifizierung)."""
    scope_path = SCRIPTS_DIR / "test-scope.py"
    spec = importlib.util.spec_from_file_location("lauscher_test_scope", scope_path)
    if spec is None or spec.loader is None:
        sys.exit(f"Fehler: {scope_path} konnte nicht geladen werden.")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def find_node() -> str:
    for candidate in (shutil.which("node"), "/usr/local/bin/node", "/opt/homebrew/bin/node"):
        if candidate and Path(candidate).is_file():
            return candidate
    sys.exit("Fehler: 'node' wurde nicht gefunden.")


def format_cmd(cmd: list[str]) -> str:
    shown = []
    for part in cmd:
        if part == sys.executable:
            shown.append("python3")
        elif part.startswith(str(ROOT) + os.sep):
            shown.append(os.path.relpath(part, ROOT))
        else:
            shown.append(part)
    return " ".join(shlex.quote(p) for p in shown)


def extract_notable_lines(text: str) -> list[str]:
    """Behält Zusammenfassungen, Hinweise und Warnungen; unterdrückt Routine-Rauschen."""
    lines = []
    grouped = {}
    for raw in text.splitlines():
        line = raw.strip()
        if not line:
            continue
        # Nur gleichartige Übersetzungshinweise zusammenfassen. Fehler bleiben vollständig.
        match = re.match(r'^- (?:Tabelle ".+?" in ([a-z]{2}) fehlen Keys|tr\(\)/tf\(\)-Strings ohne Eintrag in TR_([A-Z]{2})) ', line)
        if match:
            start, end = match.span(1 if match[1] else 2)
            key = line[:start], line[end:]
            if key not in grouped:
                grouped[key] = (len(lines), [])
                lines.append("")
            index, langs = grouped[key]
            langs.append(line[start:end])
            lines[index] = key[0] + "/".join(langs) + key[1]
            continue
        if line.startswith(("✓", "⚠", "ℹ", "✗", "- ")):
            lines.append(line)
    return lines


def run_step(label: str, cmd: list[str], *, verbose: bool = False, show_summary: bool = False) -> int:
    start = time.monotonic()
    res = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=False)
    elapsed = time.monotonic() - start
    combined = "\n".join(part for part in (res.stdout.strip(), res.stderr.strip()) if part)

    if res.returncode != 0:
        print(f"  ✗ {label} (Exit {res.returncode}, {elapsed:.1f} s)", file=sys.stderr)
        if combined:
            print(combined, file=sys.stderr)
        return res.returncode

    print(f"  ✓ {label} ({elapsed:.1f} s)")
    if verbose and combined:
        for line in combined.splitlines():
            print(f"      {line}")
    elif show_summary and combined:
        for line in extract_notable_lines(combined):
            print(f"      {line}")
    return 0


def build_plan(scope, files: list[str], args) -> tuple[list[tuple[str, list[str], bool]], dict]:
    """Erstellt die geordnete Schrittliste (label, cmd, show_summary) sowie Metadaten."""
    knowledge_src = any(scope.KNOWLEDGE_BUILD_RE.match(f) for f in files)
    web_changed = knowledge_src or any(scope.WEB_RE.match(f) for f in files)
    js_logic = any(scope.JS_LOGIC_RE.match(f) or f == "index.html" for f in files)
    text_changed = knowledge_src or any(scope.TEXT_RE.match(f) for f in files)
    i18n_src = any(re.match(r"^i18n/[^/]+\.js$", f) for f in files)
    css_changed = any(scope.CSS_RE.match(f) for f in files)
    test_infra = any(scope.TEST_INFRA_RE.match(f) for f in files)
    test_files = any(scope.TEST_FILE_RE.match(f) for f in files)
    layout_changed = any(scope.EXERCISE_LAYOUT_RE.match(f) for f in files)
    native_changed = any(scope.NATIVE_RE.match(f) for f in files)
    only_docs = bool(files) and all(scope.classify(f) == ["Doku/lokal"] for f in files)
    contrast_relevant = (
        css_changed
        or js_logic
        or any(f in CONTRAST_EXTRA_FILES for f in files)
        or args.tier == "deep"
        or args.force
    )

    info = {
        "web_changed": web_changed,
        "js_logic": js_logic,
        "text_changed": text_changed,
        "css_changed": css_changed,
        "layout_changed": layout_changed,
        "native_changed": native_changed,
        "only_docs": only_docs,
        "markup_changed": "index.html" in files,
        "a11y_hint": scope.A11Y_HINT if css_changed or js_logic else "",
    }

    steps: list[tuple[str, list[str], bool]] = []
    py = sys.executable

    if args.sync_only:
        steps.append(("sync-android", [str(SCRIPTS_DIR / "sync-android.sh"), "--no-open", "--skip-build"], False))
        steps.append(("sync-ios", [str(SCRIPTS_DIR / "sync-ios.sh"), "--no-open", "--skip-build"], False))
        return steps, info

    if (not files or only_docs) and not (args.force or args.tier == "deep" or args.sync):
        return steps, info

    # 1. Erforderliche Builds (nur wenn relevante Quellen geändert oder --force)
    if i18n_src or "scripts/build-i18n.py" in files or args.force:
        steps.append(("build-i18n", [py, str(SCRIPTS_DIR / "build-i18n.py")], False))

    if knowledge_src or args.force:
        steps.append(("build-knowledge", [py, str(SCRIPTS_DIR / "build-knowledge.py")], False))

    if web_changed or "scripts/build-sw.py" in files or args.force:
        steps.append(("build-sw", [py, str(SCRIPTS_DIR / "build-sw.py")], False))

    map_relevant = (
        css_changed
        or js_logic
        or "index.html" in files
        or "scripts/build-map.py" in files
        or "scripts/stylesheets.py" in files
        or args.force
    )
    if map_relevant and not args.quick:
        steps.append(("build-map", [py, str(SCRIPTS_DIR / "build-map.py")], False))

    need_bundle = (web_changed or "scripts/build-mobile-bundle.py" in files or args.force)
    if need_bundle and not args.quick and not args.no_bundle:
        steps.append(("build-mobile-bundle", [py, str(SCRIPTS_DIR / "build-mobile-bundle.py")], False))

    # 2. Prüfungen
    if args.quick:
        # Schneller Zwischencheck: gezielte Suiten + Syntax/Wächter ohne Bundle & Kontrast
        catalog = scope.load_suite_catalog()
        suites: set[str] = set()
        for f in files:
            suites |= scope.suites_for(f, catalog)

        suites = scope.extra_suites(suites, catalog)
        check_cmd = [py, str(SCRIPTS_DIR / "check-project.py"), "--no-tests", "--no-bundle", "--no-contrast"]
        if args.dev:
            check_cmd.append("--dev")
        elif args.strict:
            check_cmd.append("--strict")
        steps.append(("check-project (quick)", check_cmd, True))

        if test_infra:
            steps.append(("run-tests (alle)", [find_node(), str(SCRIPTS_DIR / "run-tests.js"), "--quiet"], True))
        elif suites:
            suite_arg = ",".join(sorted(suites))
            steps.append((
                f"run-tests ({suite_arg})",
                [find_node(), str(SCRIPTS_DIR / "run-tests.js"), f"--suite={suite_arg}", "--quiet"],
                True,
            ))
        if any(scope.GLOSSARY_TOOL_RE.match(f) for f in files):
            steps.append(("test-glossary", [py, "-m", "unittest", "scripts/tests/test_glossary.py"], False))
    else:
        check_cmd = [py, str(SCRIPTS_DIR / "check-project.py")]
        if args.dev:
            check_cmd.append("--dev")
        elif text_changed or args.strict or args.tier == "deep":
            check_cmd.append("--strict")
        need_tests = (
            js_logic
            or test_infra
            or test_files
            or "scripts/check-project.py" in files
            or args.tier == "deep"
            or args.all_tests
            or args.force
        )
        if not need_tests:
            check_cmd.append("--no-tests")
        if args.no_bundle:
            check_cmd.append("--no-bundle")
        if args.no_contrast or not contrast_relevant:
            check_cmd.append("--no-contrast")
        if args.tier != "standard":
            check_cmd.append(f"--tier={args.tier}")
        steps.append(("check-project", check_cmd, True))

        # Bewusst nicht in check-project.py: Das sperrt auch den Deploy, und dieser Test betrifft nur ein Werkzeug
        if any(scope.CONTEXT_TOOL_RE.match(f) for f in files) or args.tier == "deep" or args.force:
            steps.append(("test-context", [py, "-m", "unittest", "scripts/tests/test_context.py"], False))
        if any(scope.GLOSSARY_TOOL_RE.match(f) for f in files) or args.tier == "deep" or args.force:
            steps.append(("test-glossary", [py, "-m", "unittest", "scripts/tests/test_glossary.py"], False))
        if any(scope.UNITS_TOOL_RE.match(f) for f in files) or args.tier == "deep" or args.force:
            steps.append(("test-js-units", [py, "-m", "unittest", "scripts/tests/test_js_units.py"], False))
        if CONTRAST_TOOL_FILES.intersection(files) or args.tier == "deep" or args.force:
            steps.append(("test-contrast", [py, "-m", "unittest", "scripts/tests/test_check_css_contrast.py"], False))

    # 3. Optionaler Native-Sync (überspringt bereits erledigte Builds/Checks)
    if args.sync and (web_changed or native_changed or args.force):
        steps.append(("sync-android", [str(SCRIPTS_DIR / "sync-android.sh"), "--no-open", "--skip-build"], False))
        steps.append(("sync-ios", [str(SCRIPTS_DIR / "sync-ios.sh"), "--no-open", "--skip-build"], False))

    return steps, info


def print_browser_hints(info: dict, *, synced: bool, base: str, explicit: bool) -> None:
    hints = []
    if info["layout_changed"]:
        hints.append("Übungslayout: python3 scripts/browser-check.py --mode MODUS (Touch separat)")
    if info["css_changed"] or info["text_changed"] or info["markup_changed"]:
        if explicit:
            hints.append("Textlayout: python3 scripts/browser-check.py --screen ANSICHT (passende Sprachen wählen)")
        else:
            hints.append("Textlayout: python3 scripts/browser-check.py --changed --base " + shlex.quote(base))
    elif info["js_logic"] and not info["layout_changed"]:
        hints.append("Betroffene Ansicht im Browser öffnen (Konsole fehlerfrei)")
    if info["a11y_hint"]:
        hints.append(info["a11y_hint"])
    if not synced and info["native_changed"]:
        hints.append("Nativer Code geändert: wirkt erst mit dem nächsten Android-Release (RELEASING.md), jetzt kein Sync nötig")
    for h in hints:
        print(f"ℹ {h}")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Führt nach Änderungen gezielt alle nötigen Builds, Prüfungen und optional Native-Syncs aus."
    )
    parser.add_argument("paths", nargs="*", help="Nur diese Pfade bewerten (Standard: git-Diff gegen --base)")
    parser.add_argument("--base", default="main", help="Vergleichsbasis für git-Diff (Standard: main)")
    parser.add_argument("--quick", action="store_true", help="Schnelllauf während der Arbeit (ohne Bundle/Kontrast, nur betroffene Suiten)")
    parser.add_argument("--sync", action="store_true", help="Zusätzlich sync-android.sh & sync-ios.sh (--no-open --skip-build) ausführen")
    parser.add_argument("--sync-only", action="store_true", help="Nur sync-android.sh & sync-ios.sh (--no-open --skip-build) ausführen")
    parser.add_argument("--strict", action="store_true", help="--strict bei check-project.py erzwingen")
    parser.add_argument("--dev", action="store_true", help="DE+EN-first: fehlende 19 Zielsprachen (fr…ar) nur als Hinweis werten")
    parser.add_argument("--all-tests", action="store_true", help="Alle Logik-Tests erzwingen (auch ohne JS-Änderungen)")
    parser.add_argument("--no-bundle", action="store_true", help="Mobile-Bundle weder neu bauen noch prüfen")
    parser.add_argument("--no-contrast", action="store_true", help="WCAG-Kontrastprüfung überspringen")
    parser.add_argument("--tier", choices=("fast", "standard", "deep"), default="standard", help="Test-Tier für check-project.py")
    parser.add_argument("--force", action="store_true", help="Alle Builds und Prüfungen auch ohne erkannten Diff ausführen")
    parser.add_argument("--dry-run", action="store_true", help="Geplante Schritte nur anzeigen, nicht ausführen")
    parser.add_argument("--verbose", action="store_true", help="Vollständige Ausgaben aller Schritte anzeigen")
    args = parser.parse_args()

    if args.sync and args.sync_only:
        parser.error("--sync und --sync-only schließen sich aus.")
    if args.quick and args.sync_only:
        parser.error("--quick und --sync-only schließen sich aus.")
    if args.dev and (args.strict or args.tier == "deep"):
        parser.error("--dev schließt --strict und --tier=deep aus.")

    scope = load_test_scope()
    if args.paths:
        files = sorted({os.path.relpath(os.path.abspath(p), ROOT) if os.path.exists(p) else p for p in args.paths})
        basis = "übergebene Pfade"
    else:
        merge_base, files = scope.changed_files(args.base)
        basis = f"gegen {args.base} @ {merge_base[:7]}" if merge_base else f"gegen {args.base}"

    steps, info = build_plan(scope, files, args)

    mode_tag = "sync-only" if args.sync_only else ("quick" if args.quick else (f"tier={args.tier}" if args.tier != "standard" else "standard"))
    print(f"Lauscher • Finish [{mode_tag}] – {len(files)} geänderte Datei(en) ({basis})")

    if not steps:
        reason = "nur Doku/lokale Dateien geändert" if info["only_docs"] else "keine Änderungen erkannt"
        print(f"✓ Nichts zu bauen oder prüfen ({reason}).")
        return 0

    if args.dry_run:
        for label, cmd, _ in steps:
            print(f"  [dry-run] {label}: {format_cmd(cmd)}")
        print_browser_hints(info, synced=args.sync or args.sync_only, base=args.base, explicit=bool(args.paths))
        return 0

    total_start = time.monotonic()
    for label, cmd, show_summary in steps:
        rc = run_step(label, cmd, verbose=args.verbose, show_summary=show_summary)
        if rc != 0:
            return rc

    total_elapsed = time.monotonic() - total_start
    print(f"✓ Fertig in {total_elapsed:.1f} s.")
    if not args.sync_only:
        print_browser_hints(info, synced=args.sync, base=args.base, explicit=bool(args.paths))
    return 0


if __name__ == "__main__":
    sys.exit(main())
