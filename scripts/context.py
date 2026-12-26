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
glossary = import_module("glossary")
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
    items = list(rows)
    count = len(items)
    if not count:
        print("Keine Treffer.")
        return
    # Beim Standardlimit nicht wegen 1–2 Restzeilen abschneiden (vermeidet --full-Zweitaufrufe).
    grace = 0 if getattr(args, "explicit_limit", False) else 2
    limit = count if args.full or count <= args.limit + grace else args.limit
    for row in items[:limit]:
        print(row)
    if count > limit:
        print(f"… {count - limit} weitere Zeilen (--limit N oder --full)")


RULES_INLINE_BUDGET = 3200
TOPIC_FILE_BUDGET = 4500
TOPIC_ALIASES = {
    "exercise-layout": "ui-exercise",
    "profile-storage": "data-storage",
    "storage": "data-storage",
    "checks": "testing#pruefungen-je-aenderung",
    "smoke": "testing#browser-smoke-tests",
    "browser-smoke": "testing#browser-smoke-tests",
    "text-smoke": "ui-testing",
    "themes": "ui-themes#themes",
    "bonus-themes": "ui-themes#themes",
    "fonts": "ui-themes#schriften",
    "touch": "ui-design#gemeinsame-regeln",
    "a11y": "ui-design#gemeinsame-regeln",
    "registry": "exercise-modes#exercise-mode-registry",
    "homework": "exercise-modes#hausaufgaben-links",
    "explorer": "exercise-modes#entdecker-modus",
    "daily-round": "learning-paths#tagesrunde",
    "glossary": "i18n#feste-begriffe-glossar",
    "glossar": "i18n#feste-begriffe-glossar",
}
_UMLAUTS = str.maketrans({"ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss", "Ä": "ae", "Ö": "oe", "Ü": "ue"})


def slugify(text):
    clean = re.sub(r"`[^`]*`|\([^)]*\)|\[([^\]]+)\]\([^)]*\)", lambda m: m.group(1) or "", text)
    clean = clean.translate(_UMLAUTS).lower()
    return re.sub(r"[^a-z0-9]+", "-", clean).strip("-")


def format_size(chars):
    return f"{chars / 1000:.1f}k" if chars >= 1000 else f"{chars}c"


def rule_glob_match(path, pattern):
    parts = pattern.split("**")
    rx = ".*".join("[^/]*".join(re.escape(seg) for seg in part.split("*")) for part in parts)
    return re.match("^" + rx + "$", path) is not None


def load_rules():
    rules_dir = ROOT / ".claude" / "rules"
    if not rules_dir.is_dir():
        return []
    result = []
    for file in sorted(rules_dir.glob("*.md")):
        raw = file.read_text(encoding="utf-8")
        paths, body = [], raw
        fm = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n?", raw, re.S)
        if fm:
            body = raw[fm.end():]
            for line in fm.group(1).splitlines():
                m = re.match(r"^\s*-\s*[\"']?(.+?)[\"']?\s*$", line)
                if m:
                    paths.append(m.group(1))
        body = body.strip()
        sections = []
        matches = list(re.finditer(r"^##\s+(.+?)\s*$", body, re.M))
        for idx, m in enumerate(matches):
            start = m.start()
            end = matches[idx + 1].start() if idx + 1 < len(matches) else len(body)
            title = m.group(1).strip()
            sec_text = body[start:end].strip()
            sections.append({"slug": slugify(title), "title": title, "text": sec_text})
        result.append({
            "stem": file.stem,
            "file": file.name,
            "paths": paths,
            "body": body,
            "sections": sections,
        })
    return result


def matching_rules(paths, rules=None):
    rules = load_rules() if rules is None else rules
    norm = [p.lstrip("./") for p in paths]
    return [r for r in rules if any(rule_glob_match(p, pat) for p in norm for pat in r["paths"])]


def rule_hints(paths):
    if not paths:
        return
    hits = matching_rules(paths)
    if hits:
        print("Regeln: " + ", ".join(r["stem"] for r in hits) + " (--topic NAME…)")


def format_rule_index_line(rule):
    head = f"{rule['stem']} ({format_size(len(rule['body']))})"
    if not rule["sections"]:
        return head
    secs = ", ".join(f"{rule['stem']}#{s['slug']} ({format_size(len(s['text']))})" for s in rule["sections"])
    return f"{head}: {secs}"


def show_rules_for_paths(paths, args):
    rules = load_rules()
    hits = matching_rules(paths, rules)
    if not hits:
        print("Keine direkt zugeordneten Regeln.")
        if any(p.lstrip("./") in ("app.js", "js/navigation.js") for p in paths):
            print("Hinweis: Bereichsübergreifende Themen per --topic prüfen (ui-design, audio, native-apps, data-storage, pwa-deploy).")
        return
    total = sum(len(r["body"]) for r in hits)
    if args.full or total <= RULES_INLINE_BUDGET:
        for i, rule in enumerate(hits):
            if i:
                print()
            print(f"[{rule['file']}]")
            print(rule["body"])
    else:
        for rule in hits:
            print(format_rule_index_line(rule))
        print("Abruf: python3 scripts/context.py --topic <name> … (oder --rules … --full)")


def resolve_topic(query, rules):
    raw = query.strip()
    norm = raw.translate(_UMLAUTS).lower().removesuffix(".md")
    if norm in TOPIC_ALIASES:
        norm = TOPIC_ALIASES[norm]
    if "#" in norm:
        f_part, s_part = norm.split("#", 1)
        f_part = f_part.removesuffix(".md")
        f_hits = [r for r in rules if r["stem"].lower() == f_part]
        if not f_hits:
            f_hits = [r for r in rules if r["stem"].lower().startswith(f_part) or f_part in r["stem"].lower()]
        matches = []
        for r in f_hits:
            exact = [s for s in r["sections"] if s["slug"] == s_part]
            if exact:
                matches.extend((r, s) for s in exact)
                continue
            pref = [s for s in r["sections"] if s["slug"].startswith(s_part)]
            if pref:
                matches.extend((r, s) for s in pref)
                continue
            sub = [s for s in r["sections"] if s_part in s["slug"] or s_part in slugify(s["title"])]
            matches.extend((r, s) for s in sub)
        return matches

    exact_file = [r for r in rules if r["stem"].lower() == norm]
    if exact_file:
        return [(exact_file[0], None)]
    exact_sec = [(r, s) for r in rules for s in r["sections"] if s["slug"] == norm]
    if exact_sec:
        return exact_sec
    pref = [(r, None) for r in rules if r["stem"].lower().startswith(norm)]
    pref += [(r, s) for r in rules for s in r["sections"] if s["slug"].startswith(norm)]
    if pref:
        return pref
    sub = [(r, None) for r in rules if norm in r["stem"].lower()]
    sub += [(r, s) for r in rules for s in r["sections"] if norm in s["slug"]]
    return sub


def show_topics(names, full=False):
    rules = load_rules()
    if not names:
        for rule in rules:
            print(format_rule_index_line(rule))
        return
    emitted = set()
    first = True
    for query in names:
        matches = resolve_topic(query, rules)
        if not matches:
            print(f'Kein Thema für "{query}". Übersicht: --topics')
            first = False
            continue
        if len(matches) > 1:
            labels = [f"{r['stem']}#{s['slug']}" if s else r["stem"] for r, s in matches]
            print(f'Mehrdeutig für "{query}": ' + ", ".join(labels))
            first = False
            continue
        rule, sec = matches[0]
        key = (rule["stem"], sec["slug"] if sec else None)
        if key in emitted:
            continue
        emitted.add(key)
        if not first:
            print()
        first = False
        if sec:
            print(f"[{rule['file']} · ## {sec['title']}]")
            print(sec["text"])
        elif not full and rule["sections"] and len(rule["body"]) > TOPIC_FILE_BUDGET:
            print(format_rule_index_line(rule))
            print(f"Abschnitt mit --topic {rule['stem']}#<slug> oder --full abrufen.")
        else:
            print(f"[{rule['file']}]")
            print(rule["body"])


def list_registry_modes():
    catalogs = ROOT / "js" / "catalogs.js"
    if not catalogs.is_file():
        return []
    text = catalogs.read_text(encoding="utf-8", errors="replace")
    start = text.find("const EXERCISE_MODE_REGISTRY")
    if start < 0:
        return []
    end = text.find("});", start)
    block = text[start:end if end > start else start + 25000]
    return re.findall(r'^\s*"([a-z0-9-]+)"\s*:\s*Object\.freeze\(\{\s*\n?\s*label:\s*"([^"]*)"', block, re.M)


def suggest_modes(term):
    entries = list_registry_modes()
    norm_term = term.translate(_UMLAUTS).lower()
    tokens = [t for t in re.split(r"[-_\s•]+", norm_term) if len(t) >= 2]
    if not tokens:
        return []
    scored = []
    for mid, label in entries:
        hay = (mid + " " + label.translate(_UMLAUTS).lower()).replace("-", " ")
        compact_hay = re.sub(r"[^a-z0-9]+", "", hay)
        compact_term = re.sub(r"[^a-z0-9]+", "", norm_term)
        score = sum(1 for tok in tokens if tok in hay)
        if compact_term and compact_term in compact_hay:
            score += 3
        if score:
            scored.append((-score, len(mid), mid, label))
    scored.sort()
    return [f"{mid} ({label})" if label else mid for _, _, mid, label in scored[:6]]


def test_rank(name, topics):
    """Sortierschlüssel: gleichnamige Testdatei, dann deren Ableger (<name>-….test.js), dann der Rest alphabetisch."""
    topic = name.removesuffix(".test.js")
    if topic in topics:
        return 0, name
    return (1 if any(topic.startswith(t + "-") for t in topics) else 2), name


def suites(paths, args):
    if not paths:
        return
    catalog = scope.load_suite_catalog()
    hits = set()
    for path in paths:
        hits.update(scope.suites_for(path, catalog))
    if hits:
        print("Tests: node scripts/run-tests.js --suite=" + ",".join(sorted(hits)))
        tests = {t["file"] for s in catalog if s["name"] in hits for t in s.get("tests", [])
                 if t.get("file", "").endswith(".test.js")}
        if tests:
            # Vor dem Kürzen die namentlich passenden Testdateien nach vorn holen
            topics = {Path(p).name.split(".")[0] for p in paths}
            names = sorted((p.removeprefix("scripts/tests/") for p in tests), key=lambda n: test_rank(n, topics))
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
        rule_hints(files + added)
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
    rule_hints([path])


def lookup(paths, args):
    term = args.symbol or args.selector or args.mode or args.search
    if args.symbol:
        pattern = rf"(?<![\w$]){re.escape(term)}(?![\w$])"
    elif args.mode:
        pattern = rf"""(?P<quote>['"`]){re.escape(term)}(?P=quote)"""
    elif args.selector:
        pattern = re.escape(term) + r"(?![\w-])"
    elif args.regex:
        pattern = term
    else:
        pattern = re.escape(term)
    try:
        rx = re.compile(pattern)
    except re.error as err:
        sys.exit(f"Ungültiges Regex-Muster: {err}")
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
        if not args.regex and term.encode() not in data:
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
    if args.search and not args.regex and not references and ("|" in term or ".*" in term):
        print("Hinweis: --search sucht wörtlich (kein Regex). Für Muster/Alternativen --regex ergänzen.")
    if args.mode and not references:
        similar = suggest_modes(term)
        if similar:
            print("Ähnliche Modi: " + ", ".join(similar))
    if args.symbol or args.mode or args.selector:
        focus = [p for p, _, _ in definitions]
        if args.mode and f"js/{term}.js" in references:
            focus = [f"js/{term}.js"]
        suites(focus or list(references), args)
        rule_hints(focus or list(references))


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
    choices.add_argument("--rules", nargs="+", metavar="PFAD", help="Passende Regeln zu Projektpfaden abrufen")
    choices.add_argument("--topic", nargs="+", metavar="NAME", help="Regeldatei oder Abschnitt abrufen (z. B. ui-themes#themes)")
    choices.add_argument("--topics", action="store_true", help="Übersicht aller Regelthemen und Abschnitte")
    choices.add_argument("--glossary", nargs="*", default=None, metavar="LANG",
                         help="Verbindliches Musik- und UI-Glossar abrufen (optional Sprachcodes, z. B. de en no)")
    parser.add_argument("--commit", help="Für --changed/--diff: Commit gegen ersten Elterncommit")
    parser.add_argument("--include-generated", action="store_true", help="Erzeugte Dateien einbeziehen")
    parser.add_argument("--path", action="append", help="Suche auf Datei oder Verzeichnis begrenzen (wiederholbar)")
    parser.add_argument("--regex", action="store_true", help="Für --search: Suchbegriff als regulären Ausdruck auswerten")
    parser.add_argument("--limit", type=int, help="Zeilen je Block (Text 8, CSS 12, sonst 24)")
    parser.add_argument("--full", action="store_true", help="Keine Zeilen- oder Längenbegrenzung")
    args = parser.parse_args()
    args.explicit_limit = args.limit is not None
    if args.limit is None:
        args.limit = 8 if args.search else 12 if args.selector else 24
    if args.path and (args.file or args.changed or args.diff or args.rules or args.topic or args.topics or args.glossary is not None):
        parser.error("--path nur bei Suchabfragen verwenden")
    if args.regex and not args.search:
        parser.error("--regex erfordert --search")
    if args.limit < 1 or "" in vars(args).values() or any(not v.strip() for v in (args.rules or args.topic or args.glossary or [])):
        parser.error("Positive Grenze und nicht leere Suchbegriffe erforderlich.")
    if args.commit and not (args.diff or args.changed):
        parser.error("--commit erfordert --diff oder --changed")
    if args.rules:
        show_rules_for_paths(args.rules, args)
        return
    if args.topic:
        show_topics(args.topic, full=args.full)
        return
    if args.topics:
        show_topics([])
        return
    if args.glossary is not None:
        try:
            data = glossary.load_glossary(ROOT)
        except (OSError, ValueError) as error:
            sys.exit(f"Fehler: {error}")
        print(glossary.format_glossary_text(data, langs=args.glossary or None))
        return
    if args.mode == "list":
        for mid, label in list_registry_modes():
            print(f"{mid}: {label}")
        return
    if args.diff or args.changed:
        changes(args)
        return
    paths = selected(names("ls-files", "-z", "--cached", "--others", "--exclude-standard"), args)
    if args.path:
        prefixes = [prefix.rstrip("/") for prefix in args.path]
        paths = [p for p in paths if any(p == prefix or p.startswith(prefix + "/") for prefix in prefixes)]
        if not paths:
            print("Hinweis: Kein Pfad im Arbeitsbaum unter: " + ", ".join(args.path))
            return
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
