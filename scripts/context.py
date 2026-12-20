#!/usr/bin/env python3
"""Kompakte Orientierung im Arbeitsbaum von Lauscher. Alle Pfade sind projektbezogen."""
from __future__ import annotations

import argparse
from importlib import import_module
from pathlib import Path
import re
import subprocess
import sys

scope = import_module("test-scope")
mapping = import_module("build-map")
ROOT = Path(scope.ROOT)


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT)


def names(*args):
    return set(git(*args).decode().split("\0")) - {""}


def generated(path):
    return path == mapping.OUT_REL or any(rx.match(path) for rx, _ in scope.GENERATED)


def selected(paths, args):
    return sorted(p for p in paths if args.include_generated or not generated(p))


def compact(line, pos=0, width=110):
    if len(line) <= width:
        return line
    start = min(max(0, pos - 45), len(line) - width)
    return ("…" if start else "") + line[start:start + width] + ("…" if start + width < len(line) else "")


def show(rows, args):
    count = 0
    for count, row in enumerate(rows, 1):
        if args.full or count <= args.limit:
            print(row)
    if not count:
        print("Keine Treffer.")
    elif not args.full and count > args.limit:
        print(f"… {count - args.limit} weitere Zeilen (--limit N oder --full)")


def suites(paths, args):
    if not paths:
        return
    catalog = scope.load_suite_catalog()
    hits = set()
    for path in paths:
        hits.update(scope.suites_for(path, catalog))
    if hits:
        print("Tests: node scripts/run-tests.js --suite=" + ",".join(sorted(hits)))
        tests = sorted({t["file"] for s in catalog if s["name"] in hits for t in s.get("tests", [])
                        if t.get("file", "").endswith(".test.js")})
        if tests:
            names = [p.removeprefix("scripts/tests/") for p in tests]
            count = len(names) if args.full else min(6, len(names))
            suffix = f" (+{len(names) - count} weitere)" if count < len(names) else ""
            print("Testdateien: " + ", ".join(names[:count]) + suffix)
    else:
        print("Keine Suite zugeordnet.")


def changes(args):
    # Keine Rename-Heuristik über die Grenze zwischen Quellen und generierten Dateien.
    revs = ["HEAD"]
    new = set()
    if args.commit:
        commit = git("rev-parse", "--verify", "--end-of-options", args.commit + "^{commit}").decode().strip()
        revs = [commit + "^", commit]
    else:
        new = names("ls-files", "-z", "--others", "--exclude-standard")
    diff = ["diff", "--no-ext-diff", "--no-color", "--no-renames", *revs]
    tracked = names(*diff, "--name-only", "-z", "--")
    files = selected(tracked, args)
    added = selected(new, args)
    if args.changed:
        show(files + ["Neu (unversioniert): " + path for path in added], args)
        suites(files + added, args)
    else:
        if files:
            patch = git(*diff, "--", *[":(literal)" + p for p in files])
            if args.full:
                sys.stdout.buffer.write(patch)
                sys.stdout.buffer.flush()
            else:
                show((compact(row) for row in patch.decode(errors="replace").splitlines()), args)
        elif not added:
            print("Keine Treffer.")
        if added:
            show(("Neu (unversioniert): " + path for path in added), args)
    hidden = len(tracked) + len(new) - len(files) - len(added)
    if hidden and not args.full:
        print(f"{hidden} erzeugte Dateien ausgeblendet (--include-generated).")


def outline(path, args):
    file = ROOT / path
    if file.suffix == ".js":
        # Anders als die Markdown-Kurzfassung alle erkannten Deklarationen berücksichtigen.
        size, entries = mapping.extract_js_entries(file, max_symbols=sys.maxsize)
    elif file.suffix == ".css":
        size, entries = mapping.extract_css_sections(file)
    elif file.suffix == ".html":
        size, marks, _, _ = mapping.extract_html_landmarks(file)
        entries = [(n, f"{tag} #{name}") for n, name, tag in marks]
    else:
        size, entries = len(file.read_bytes().splitlines()), []
    print(f"{path} ({size} Zeilen)")
    if entries:
        show((f"{n} {name}" for n, name in entries), args)
    suites([path], args)


def lookup(paths, args):
    term = args.symbol or args.selector or args.mode or args.search
    if args.symbol:
        pattern = rf"(?<![\w$]){re.escape(term)}(?![\w$])"
    elif args.mode:
        pattern = rf"""(?P<quote>['"`]){re.escape(term)}(?P=quote)"""
    elif args.selector:
        pattern = re.escape(term) + r"(?![\w-])"
    else:
        pattern = re.escape(term)
    rx = re.compile(pattern)
    definitions, references = [], {}
    # Erst App-Quellen, dann Tests, Dokumentation und Sprachdaten.
    def priority(path):
        if path.startswith(("i18n/", "knowledge/")):
            return 3
        if path.endswith(".md"):
            return 2
        return int(path.startswith("scripts/"))

    for path in sorted(paths, key=priority):
        file = ROOT / path
        if args.selector and file.suffix != ".css":
            continue
        if (args.symbol or args.mode) and file.suffix != ".js":
            continue
        with file.open("rb") as stream:
            head = stream.read(8192)
            if b"\0" in head:
                continue
            data = head + stream.read()
        if term.encode() not in data:
            continue
        for n, line in enumerate(data.decode(errors="replace").splitlines(), 1):
            match = rx.search(line)
            if not match:
                continue
            if args.symbol:
                decl = mapping.JS_DECL_RE.match(line)
                if decl and term in decl.groups():
                    definitions.append((path, n, line))
            references.setdefault(path, []).append((n, line, match.start()))

    if definitions:
        print("Definitionen" + (" (mehrdeutig)" if len(definitions) > 1 else ""))
        show((f"{p}:{n}: {line if args.full else compact(line)}" for p, n, line in definitions), args)
    elif args.symbol:
        print("Keine von der Map erkannte Definition.")
    if args.search and not args.full:
        # Ein Treffer je Datei vor weiteren Treffern aus derselben Datei.
        def ranked():
            for nfirst in (True, False):
                for p, hits in references.items():
                    for n, line, pos in (hits[:1] if nfirst else hits[1:]):
                        yield f"{p}:{n}: {compact(line, pos)}"
        rows = ranked()
    elif args.full or args.selector:
        rows = (f"{p}:{n}: {line if args.full else compact(line, pos)}"
                for p, hits in references.items() for n, line, pos in hits)
    else:
        rows = (f"{p}: " + ", ".join(str(n) for n, _, _ in hits[:16])
                + (f" (+{len(hits) - 16} weitere)" if len(hits) > 16 else "")
                for p, hits in references.items())
    show(rows, args)
    if args.symbol or args.mode or args.selector:
        focus = [p for p, _, _ in definitions]
        if args.mode and f"js/{term}.js" in references:
            focus = [f"js/{term}.js"]
        suites(focus or list(references), args)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    choices = parser.add_mutually_exclusive_group(required=True)
    for name, help_text in [
        ("file", "Dateiübersicht mit Testzuordnung"),
        ("symbol", "JS-Definitionen und Verweise"),
        ("mode", "Modus-ID als JS-String"),
        ("selector", "CSS-Fragment, z. B. .account-switch"),
        ("search", "Wörtliche Suche in Git- und neuen Textdateien"),
    ]:
        choices.add_argument("--" + name, help=help_text)
    choices.add_argument("--changed", action="store_true", help="Änderungen und Tests seit HEAD")
    choices.add_argument("--diff", action="store_true", help="Quelldiff seit HEAD, neue Dateien separat")
    parser.add_argument("--commit", help="Für --changed/--diff: Commit gegen ersten Elterncommit")
    parser.add_argument("--include-generated", action="store_true", help="Erzeugte Dateien einbeziehen")
    parser.add_argument("--path", action="append", help="Suche auf Datei oder Verzeichnis begrenzen (wiederholbar)")
    parser.add_argument("--limit", type=int, help="Zeilen je Block (Text 8, CSS 12, sonst 24)")
    parser.add_argument("--full", action="store_true", help="Keine Zeilen- oder Längenbegrenzung")
    args = parser.parse_args()
    if args.limit is None:
        args.limit = 8 if args.search else 12 if args.selector else 24
    if args.path and (args.file or args.changed or args.diff):
        parser.error("--path nur bei Suchabfragen verwenden")
    if args.limit < 1 or "" in vars(args).values():
        parser.error("Positive Grenze und nicht leere Suchbegriffe erforderlich.")
    if args.diff or args.changed:
        changes(args)
        return
    if args.commit:
        parser.error("--commit erfordert --diff oder --changed")
    paths = selected(names("ls-files", "-z", "--cached", "--others", "--exclude-standard"), args)
    if args.path:
        prefixes = [prefix.rstrip("/") for prefix in args.path]
        paths = [p for p in paths if any(p == prefix or p.startswith(prefix + "/") for prefix in prefixes)]
    paths = [p for p in paths if not (ROOT / p).is_symlink() and (ROOT / p).is_file()]
    if args.file:
        if args.file not in paths:
            parser.error("Datei fehlt oder ist ausgeschlossen (Projektpfad und --include-generated prüfen).")
        outline(args.file, args)
    else:
        lookup(paths, args)


if __name__ == "__main__":
    try:
        main()
    except (OSError, subprocess.CalledProcessError) as error:
        sys.exit(f"Fehler: {error}")
