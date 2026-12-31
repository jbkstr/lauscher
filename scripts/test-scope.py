#!/usr/bin/env python3
"""Lauscher • Welche Prüfungen braucht diese Änderung?

Liest die geänderten Dateien (seit main inkl. nicht committeter und neuer Dateien – oder explizit übergebene Pfade)
und gibt aus:
  1. passende Test-Suiten für schnelle Läufe während der Arbeit,
  2. was vor Abschluss/Commit Pflicht ist (Builds, check-project.py, Browser-Checks),
  3. was nur vor einem Release bzw. nach großen Umbauten nötig ist.

  python3 scripts/test-scope.py                     # gegen main
  python3 scripts/test-scope.py --base v0.48.0-beta # gegen einen Tag/Branch
  python3 scripts/test-scope.py js/homework.js css/exercise-stage.css   # nur diese Pfade bewerten

Die Zuordnung Datei → Suite steht im Suite-Katalog scripts/tests/lib/suites.js (Feld files) und wird über
`node scripts/run-tests.js --list --json` gelesen – keine zweite Liste hier. Nur Python-Standardbibliothek.
"""
import argparse
import json
import os
import re
import shlex
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Dateien, die Skripte erzeugen (nie von Hand bearbeiten) → Quelle → Build-Befehl
GENERATED = [
    (re.compile(r"^sw\.js$"), "python3 scripts/build-sw.py"),
    (re.compile(r"^knowledge/dist/"), "python3 scripts/build-knowledge.py"),
    (re.compile(r"^i18n/dist/"), "python3 scripts/build-i18n.py"),
    (re.compile(r"^lauscher-mobile\.html$"), "python3 scripts/build-mobile-bundle.py"),
    (re.compile(r"^samples/.*-bundle\.js$"), "scripts/samples.sh / build-samples.py (privates Repo)"),
]
# Dateien, die online gehen bzw. im Mobile-Bundle landen (→ build-sw, build-mobile-bundle, Syncs)
KNOWLEDGE_BUILD_RE = re.compile(r"^(knowledge/(?!dist/).+\.js|scripts/(build-knowledge\.py|compile-knowledge\.js|knowledge_sources\.py))$")
WEB_RE = re.compile(
    r"^(index\.html|css/.+\.css|app\.js|audio\.js|i18n\.js|knowledge\.js|knowledge/.+\.js|legal\.js|version\.js"
    r"|manifest\.webmanifest|privacy\.html|terms\.html|licenses\.html|js/.+\.js|i18n/[^/]+\.js|css/fonts/.+|css/icons/.+|icons/.+)$"
)
JS_LOGIC_RE = re.compile(r"^(app\.js|audio\.js|i18n\.js|knowledge\.js|js/.+\.js)$")
TEXT_RE = re.compile(r"^(i18n/[^/]+\.js|knowledge\.js|knowledge/.+\.js|legal\.js)$")
CSS_RE = re.compile(r"^css/.+\.css$")
REGISTER_MODE_RE = re.compile(r"\bregisterExerciseMode\s*\(")
MODE_AUDIO_MARKER_RE = re.compile(r"\b(?:play\s*:|play\s*\(|audioEngine|ensureAudioReady|successEcho)")
REGISTRY_KEY_RE = re.compile(r'^\s*"([a-z0-9-]+)"\s*:\s*Object\.freeze\(\{', re.M)
STATIC_AUDIO_PATTERNS = (
    r"audio\.js",
    r"samples/.+",
    r"js/audio-[^/]+\.js",
    r"js/(?:playback|tap-latency|rhythm-tap|listen-only|tuner|tuner-dsp|pitch-capture|tablature|voice-dictation|drone|metronome|session-registry|warmup|welcome-music)\.js",
    r"js/(?:closing-music|listening-pause)[^/]*\.js",
)
STATIC_EXERCISE_LAYOUT_PATTERNS = (
    r"css/.+\.css",
    r"index\.html",
    r"js/(?:exercises|melody-staff|sing-along|exercise-stage|exercise-notation|playback|rhythm-tap|listen-only|notation|tutorial|tutorial-recipes|first-steps|interval-lesson|interval-help|mascot-fx|tab-input)\.js",
)


def discover_exercise_mode_files(root=ROOT):
    """Ermittelt Übungsmodus-Dateien dynamisch aus registerExerciseMode() und EXERCISE_MODE_REGISTRY."""
    js_dir = os.path.join(root, "js")
    layout_files, audio_files = set(), set()
    if not os.path.isdir(js_dir):
        return [], []

    registry_ids = set()
    catalogs_path = os.path.join(js_dir, "catalogs.js")
    if os.path.isfile(catalogs_path):
        try:
            with open(catalogs_path, encoding="utf-8", errors="replace") as fh:
                text = fh.read()
        except OSError:
            text = ""
        start = text.find("const EXERCISE_MODE_REGISTRY")
        if start >= 0:
            end = text.find("});", start)
            block = text[start:end if end > start else start + 25000]
            registry_ids = set(REGISTRY_KEY_RE.findall(block))

    for name in sorted(os.listdir(js_dir)):
        if not name.endswith(".js") or name == "catalogs.js":
            continue
        rel = f"js/{name}"
        full = os.path.join(js_dir, name)
        if not os.path.isfile(full):
            continue
        try:
            with open(full, encoding="utf-8", errors="replace") as fh:
                src = fh.read()
        except OSError:
            continue
        if not (REGISTER_MODE_RE.search(src) or name[:-3] in registry_ids):
            continue
        layout_files.add(rel)
        if MODE_AUDIO_MARKER_RE.search(src):
            audio_files.add(rel)

    return sorted(layout_files), sorted(audio_files)


def build_dynamic_scope_regexes(root=ROOT):
    """Baut EXERCISE_LAYOUT_RE & AUDIO_RE dynamisch aus Kernlisten + entdeckten Modusdateien."""
    layout_files, audio_files = discover_exercise_mode_files(root)
    layout_parts = list(STATIC_EXERCISE_LAYOUT_PATTERNS) + [re.escape(p) for p in layout_files]
    audio_parts = list(STATIC_AUDIO_PATTERNS) + [re.escape(p) for p in audio_files]
    return (
        re.compile(r"^(?:" + "|".join(layout_parts) + r")$"),
        re.compile(r"^(?:" + "|".join(audio_parts) + r")$"),
    )


EXERCISE_LAYOUT_RE, AUDIO_RE = build_dynamic_scope_regexes(ROOT)
TEST_INFRA_RE = re.compile(r"^scripts/(run-tests\.js|tests/lib/.+)$")
TEST_FILE_RE = re.compile(r"^scripts/tests/[^/]+\.test\.js$")
# context.py samt Hilfsmodulen und Test. Der Test nutzt den echten Suite-Katalog, daher zählen auch Testdateien dazu.
CONTEXT_TOOL_RE = re.compile(
    r"^scripts/((context|build-map|stylesheets|test-scope|glossary|claude-guard-generated)\.py|tests/(test_context\.py|lib/.+|[^/]+\.test\.js)|run-tests\.js)$"
)
UNITS_TOOL_RE = re.compile(r"^scripts/((check_identifiers|js_units|check-moves)\.py|tests/test_js_units\.py)$")
GLOSSARY_TOOL_RE = re.compile(
    r"^(i18n/glossary\.json|scripts/(glossary|i18n-batch|knowledge-batch)\.py|scripts/tests/test_glossary\.py)$"
)
IGNORED_RE = re.compile(r"^(docs/|\.claude/|.*\.md$|LICENSE|\.gitignore$|\.github/)")
NATIVE_RE = re.compile(r"^(android/|ios/|scripts/(android|ios)/|scripts/sync-(android|ios)\.sh$|capacitor\.config)")
BUILD_SCRIPT_CHECKS = {
    "scripts/build-sw.py": "python3 scripts/build-sw.py --check",
    "scripts/build-i18n.py": "python3 scripts/build-i18n.py --check",
    "scripts/build-mobile-bundle.py": "python3 scripts/build-mobile-bundle.py --check",
    "scripts/check-project.py": "python3 scripts/check-project.py (Prüfskript selbst geändert → einmal komplett)",
    "scripts/check_identifiers.py": "python3 scripts/check-project.py --no-tests",
    "scripts/js_units.py": "python3 -m unittest scripts/tests/test_js_units.py",
    "scripts/check-moves.py": "python3 -m unittest scripts/tests/test_js_units.py",
    "scripts/text-layout-smoke.js": "runLauscherTextSmokeSelfTest() im Browser (muss ok: true liefern)",
    "scripts/browser-smoke.js": "runLauscherSmoke({ modes: […] }) mit 1–2 Modi im Browser",
    "scripts/start_check.py": "python3 scripts/browser-check.py --start",
    "scripts/local_browser.py": "python3 scripts/browser-check.py --start",
    "scripts/a11y-smoke.js": "python3 scripts/browser-check.py --a11y --self-test",
}
A11Y_HINT = (
    "Neue oder geänderte Bedienelemente: python3 scripts/browser-check.py --a11y --mode MODUS oder --screen ANSICHT,"
    " Ergebnis in den Abschlussbericht"
)


def git(*args):
    res = subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, check=False)
    return res.stdout


def fetch_missing_origin_main():
    """Holt origin/main einmalig nach, wenn der Klon nur den Arbeitsbranch enthält (Cloud-Sitzungen)."""
    ref = "refs/remotes/origin/main"
    if git("rev-parse", "--verify", "--quiet", ref):
        return
    print("origin/main fehlt in diesem Klon und wird einmalig nachgeladen …", file=sys.stderr)
    try:
        # Bewusst ohne --depth: Das würde einen vollständigen Klon nachträglich kürzen.
        subprocess.run(["git", "fetch", "--quiet", "origin", f"+refs/heads/main:{ref}"], cwd=ROOT, check=True,
                       timeout=120, env={**os.environ, "GIT_TERMINAL_PROMPT": "0"})
    except (subprocess.CalledProcessError, subprocess.TimeoutExpired):
        sys.exit("origin/main konnte nicht nachgeladen werden. Netzwerk und GitHub-Zugriff prüfen "
                 "oder die geänderten Pfade direkt angeben.")


def changed_files(base):
    def checked(*args):
        return subprocess.check_output(["git", *args], cwd=ROOT, text=True)

    # Frische Klone (z. B. Cloud-Sitzungen) kennen main oft nur als origin/main.
    if base == "main" and not git("rev-parse", "--verify", "--quiet", "refs/heads/main"):
        base = "origin/main"
    if base == "origin/main":
        fetch_missing_origin_main()
    try:
        merge_base = checked("merge-base", "--", base, "HEAD").strip()
        paths = checked("diff", "--name-only", "-z", merge_base, "--")
        new = checked("ls-files", "-z", "--others", "--exclude-standard")
    except subprocess.CalledProcessError:
        sys.exit(f"Git-Änderungen gegenüber {base} konnten nicht ermittelt werden.")
    return merge_base, sorted(set((paths + new).split("\0")) - {""})


def extra_suites(suites, catalog):
    """Der schnelle Projektcheck hat reine Fast-Wächter bereits ausgeführt."""
    covered = {s["name"] for s in catalog if s["name"].startswith("guards-")
               and s.get("tests") and all(t.get("tier") == "fast" for t in s["tests"])}
    return suites - covered


def last_tag():
    return git("describe", "--tags", "--abbrev=0").strip() or None


def files_since(ref):
    files = set(git("diff", "--name-only", ref).split())
    files |= set(git("ls-files", "--others", "--exclude-standard").split())
    return files


def find_node():
    for candidate in (shutil.which("node"), "/usr/local/bin/node", "/opt/homebrew/bin/node"):
        if candidate and os.path.isfile(candidate):
            return candidate
    sys.exit("Fehler: 'node' wurde nicht gefunden.")


_SUITE_CATALOG_CACHE = {}


def load_suite_catalog():
    cached = _SUITE_CATALOG_CACHE.get(ROOT)
    if cached is not None:
        return cached
    node = find_node()
    res = subprocess.run([node, os.path.join(ROOT, "scripts", "run-tests.js"), "--list", "--json"],
                         cwd=ROOT, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        sys.exit(f"Fehler: Suite-Katalog nicht lesbar (node scripts/run-tests.js --list --json):\n{res.stderr or res.stdout}")
    suites = json.loads(res.stdout)["suites"]
    _SUITE_CATALOG_CACHE[ROOT] = suites
    return suites


def glob_match(path, pattern):
    # Gleiche Regel wie der Runner: * passt auf alles außer „/“
    regex = "^" + "[^/]*".join(re.escape(part) for part in pattern.split("*")) + "$"
    return re.match(regex, path) is not None


def suites_for(path, catalog):
    if TEST_FILE_RE.match(path):
        return {s["name"] for s in catalog if any(t.get("file") == path for t in s.get("tests", []))}
    return {s["name"] for s in catalog if any(glob_match(path, g) for g in s.get("files", []))}


def classify(path):
    kinds = []
    if any(regex.match(path) for regex, _cmd in GENERATED):
        return ["erzeugt"]
    if IGNORED_RE.match(path):
        return ["Doku/lokal"]
    if CSS_RE.match(path):
        kinds.append("CSS")
    if TEXT_RE.match(path):
        kinds.append("Text/i18n")
    if JS_LOGIC_RE.match(path):
        kinds.append("JS-Logik")
    if path == "index.html":
        kinds.append("Markup")
    if AUDIO_RE.match(path):
        kinds.append("Audio")
    if TEST_INFRA_RE.match(path) or TEST_FILE_RE.match(path):
        kinds.append("Tests")
    if NATIVE_RE.match(path):
        kinds.append("Native")
    if path == "i18n/glossary.json":
        return ["Glossar"]
    if path.startswith("scripts/") and not kinds:
        kinds.append("Skript")
    if path.startswith(("css/fonts/", "css/icons/", "icons/")):
        kinds.append("Asset")
    return kinds or ["sonstiges"]


def main():
    parser = argparse.ArgumentParser(description="Zeigt, welche Tests & Prüfungen eine Änderung braucht.")
    parser.add_argument("paths", nargs="*", help="Nur diese Pfade bewerten (relativ zum Projektordner)")
    parser.add_argument("--base", default="main", help="Vergleichsbasis (Standard: main)")
    args = parser.parse_args()

    if args.paths:
        files = sorted({os.path.relpath(os.path.abspath(p), ROOT) if os.path.exists(p) else p for p in args.paths})
        basis = "übergebene Pfade"
    else:
        merge_base, files = changed_files(args.base)
        basis = f"gegen {args.base} @ {merge_base[:7]}" if merge_base else f"gegen {args.base}"

    catalog = load_suite_catalog()
    print(f"Lauscher • Test-Umfang für {len(files)} Datei(en) ({basis})\n")
    if not files:
        print("Keine Änderungen gefunden.")

    suites, generated_hits, unknown_js = set(), [], []
    kinds_all = set()
    width = min(48, max((len(f) for f in files), default=10))
    for f in files:
        kinds = classify(f)
        kinds_all.update(kinds)
        hit = suites_for(f, catalog)
        suites |= hit
        if "erzeugt" in kinds:
            generated_hits.append(f)
        elif f.endswith(".js") and WEB_RE.match(f) and not hit:
            unknown_js.append(f)
        label = ", ".join(kinds)
        suite_txt = f"  → {', '.join(sorted(hit))}" if hit else ""
        print(f"  {f:<{width}}  {label}{suite_txt}")

    knowledge_src = any(KNOWLEDGE_BUILD_RE.match(f) for f in files)
    web_changed = knowledge_src or any(WEB_RE.match(f) for f in files)
    js_logic = any(JS_LOGIC_RE.match(f) or f == "index.html" for f in files)
    text_changed = knowledge_src or any(TEXT_RE.match(f) for f in files)
    css_changed = any(CSS_RE.match(f) for f in files)
    test_infra = any(TEST_INFRA_RE.match(f) for f in files)
    layout_changed = any(EXERCISE_LAYOUT_RE.match(f) for f in files)
    native_changed = any(NATIVE_RE.match(f) for f in files)
    only_docs = files and all(classify(f) == ["Doku/lokal"] for f in files)

    if generated_hits:
        sources_changed = knowledge_src or any(WEB_RE.match(f) and f not in generated_hits for f in files)
        if sources_changed:
            print("\nℹ Erzeugte Dateien geändert – in Ordnung, solange sie nur per Skript neu gebaut wurden:")
        else:
            print("\n⚠ Erzeugte Dateien geändert, aber keine Quelldatei – von Hand bearbeitet? Stattdessen neu bauen:")
        for f in generated_hits:
            cmd = next(c for r, c in GENERATED if r.match(f))
            print(f"    {f}  ←  {cmd}")
    if unknown_js:
        print("\n⚠ Ohne zugeordnete Suite (in scripts/tests/lib/suites.js eintragen): " + ", ".join(unknown_js))

    # ---------- 1. Während der Arbeit ----------
    print("\n▶ Während der Arbeit (schnell, gezielt):")
    if only_docs or not files:
        print("    – nichts nötig")
    else:
        extra = extra_suites(suites, catalog)
        print("    python3 scripts/finish.py --quick  # inklusive Fast-Wächter")
        if test_infra:
            print("    Zusätzliche Tests: alle")
        elif extra:
            print("    Zusätzliche Suiten: " + ", ".join(sorted(extra)))

    # ---------- 2. Pflicht vor Abschluss/Commit ----------
    print("\n✔ Pflicht vor Abschluss/Commit:")
    steps = []
    if only_docs or not files:
        steps.append("– nichts (nur Doku/lokale Dateien)")
    else:
        steps.append("python3 scripts/finish.py  # nötige Builds und Checks, --dev bei offenen Sprachen")
        for f in files:
            extra = BUILD_SCRIPT_CHECKS.get(f)
            if extra and not extra.startswith("python3 scripts/check-project.py"):
                steps.append(extra)
        if layout_changed:
            steps.append("Browser: python3 scripts/browser-check.py --mode MODUS (betroffene Modi, Touch separat)")
        if css_changed or text_changed or "Markup" in kinds_all:
            target = "--screen ANSICHT" if args.paths else "--changed --base " + shlex.quote(args.base)
            steps.append("Browser: python3 scripts/browser-check.py " + target)
        elif js_logic:
            steps.append("Browser: betroffene Ansicht öffnen, Konsole fehlerfrei (Mobilbreite, dunkles Theme, RTL je nach Änderung)")
        if css_changed or js_logic:
            steps.append(A11Y_HINT)

    for s in dict.fromkeys(steps):
        print(f"    {s}")

    if web_changed or native_changed:
        print("    Paketende, vor Gerätetest/Release: python3 scripts/finish.py --sync-only (nach erfolgreichem Build)")

    # ---------- 3. Vor Release / große Umbauten ----------
    print("\n⏭ Nur vor Release bzw. nach großen Umbauten:")
    print("    python3 scripts/finish.py --tier=deep --force   # inkl. Builds, Tiefen-Fuzzing, Zeitzonen-Matrix, Tuner-Sweeps")
    tag = last_tag()
    if tag:
        audio_files = sorted(f for f in files_since(tag) if AUDIO_RE.match(f))
        if audio_files:
            shown = ", ".join(audio_files[:4]) + (" …" if len(audio_files) > 4 else "")
            print(f"    python3 scripts/audio-audit.py --check                  # Audio seit {tag} geändert ({shown}); braucht Chrome")
        else:
            print(f"    (Audio-Audit nicht nötig: keine Audio-Dateien seit {tag} geändert)")
    print("    Browser: runLauscherSmoke() komplett (alle Modi, 3 Viewports) & runLauscherTextSmoke() laut text-smoke-scope.py")
    print("    Ablauf: RELEASING.md (Teil A → Nutzer baut APK → Teil C)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
