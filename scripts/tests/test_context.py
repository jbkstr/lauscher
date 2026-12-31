"""Regressionstests für die Kontextabfragen in einem isolierten Git-Arbeitsbaum."""
import contextlib
import importlib
import io
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

SCRIPTS = Path(__file__).resolve().parents[1]
REPO_ROOT = SCRIPTS.parent
if str(SCRIPTS) not in sys.path:
    sys.path.insert(0, str(SCRIPTS))
import context  # noqa: E402
guard_generated = importlib.import_module("claude-guard-generated")


class ContextTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.git("init", "-q")
        self.put("js/learning-paths.js", "function common() {}\n")
        self.put("js/second.js", "function common() {}\n")
        self.put("index.html", '<main id="viewSpace">\n')
        self.put("ui.css", ".account-switch:hover {}\n.account-switch-extra {}\n")
        self.put("sw.js", "original\n")
        self.git("add", ".")
        self.commit()

    def put(self, path, text):
        dest = self.root / path
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(text, encoding="utf-8")

    def git(self, *args):
        return subprocess.check_output(["git", *args], cwd=self.root)

    def commit(self):
        self.git("-c", "user.name=Test", "-c", "user.email=test@example.invalid",
                 "-c", "commit.gpgSign=false", "-c", "core.hooksPath=/dev/null",
                 "commit", "-qm", "fixture")

    def query(self, *args, root=None):
        # Nur die Git- und Quellpfade umleiten, der echte Suite-Katalog bleibt erhalten.
        target_root = root or self.root
        buf = io.BytesIO()
        stream = io.TextIOWrapper(buf, encoding="utf-8", write_through=True)
        with patch.object(context, "ROOT", target_root), \
             patch.object(sys, "argv", ["context.py", *args]), \
             patch.object(sys, "stdout", stream):
            context.main()
        stream.flush()
        return buf.getvalue().decode("utf-8")

    def test_cli_subprocess_entrypoint(self):
        # Einmaliger echter Prozessaufruf prüft Einstieg und Importpfad von scripts/context.py
        out = subprocess.check_output([sys.executable, str(SCRIPTS / "context.py"), "--topics"],
                                      cwd=REPO_ROOT, text=True)
        self.assertIn("testing", out)

    def test_definitions_and_suite(self):
        self.assertIn("mehrdeutig", self.query("--symbol", "common"))
        self.put("js/learning-paths.js", "".join(f"function fn{i}() {{}}\n" for i in range(12)))
        self.assertIn("js/learning-paths.js:12:", self.query("--symbol", "fn11"))
        self.assertIn("learning-paths.test.js", self.query("--file", "js/learning-paths.js"))
        # Passende Testdatei zuerst, danach ihre Ableger, höchstens sechs insgesamt
        files = self.query("--file", "js/learning-paths.js").split("Testdateien: ")[1].splitlines()[0]
        self.assertTrue(files.startswith("learning-paths.test.js, "), files)
        self.assertLessEqual(files.count(".test.js"), 6)
        self.put("js/hearing-comparison.js", "function other() {}\n")
        self.assertIn("Testdateien: hearing-comparison.test.js, hearing-comparison-",
                      self.query("--file", "js/hearing-comparison.js"))
        self.assertIn("main #viewSpace", self.query("--file", "index.html"))

    def test_limits_and_empty(self):
        self.put("test.txt", "a" * 500 + "needle\nneedle\nneedle\n")
        result = self.query("--search", "needle", "--limit", "1")
        self.assertIn("test.txt:1:", result)
        self.assertIn("needle", result)
        self.assertIn("2 weitere", result)
        self.assertLess(len(result), 250)
        self.assertIn("Keine Treffer", self.query("--search", "absent"))

    def test_focused_search(self):
        self.put("js/first.js", "needle\n" * 20)
        self.put("js/second.js", "needle\n")
        self.put("notes.md", "needle\n")
        hits = self.query("--search", "needle", "--path", "js")
        self.assertIn("js/second.js:1:", hits)
        self.assertNotIn("notes.md", hits)
        self.assertIn("13 weitere", hits)
        self.assertEqual(self.query("--search", "needle", "--full").count("needle"), 22)

    def test_mode_and_selector(self):
        self.put("js/mode.js", 'const x = "test-mode";\nconst y = "test-mode-2";\n')
        self.assertIn("js/mode.js: 1\n", self.query("--mode", "test-mode"))
        self.assertNotIn("-extra", self.query("--selector", ".account-switch"))

    def test_filters_and_new_files(self):
        for path in ["sw.js", "CODEBASE_MAP.md", "knowledge/dist/x.js", "i18n/dist/lang-de.js",
                     "samples/x-bundle.js", "lauscher-mobile.html"]:
            self.put(path, "hidden\n")
        self.put("new file.js", "new source\n")
        self.assertIn("Keine Treffer", self.query("--search", "hidden"))
        self.assertEqual(self.query("--search", "hidden", "--include-generated").count(":1:"), 6)
        for option in ("--changed", "--diff"):
            output = self.query(option)
            self.assertIn("Neu (unversioniert): new file.js", output)
            self.assertNotIn("sw.js", output)
        self.assertIn("+hidden", self.query("--diff", "--include-generated"))

    def test_historical_diff(self):
        self.put("sw.js", "generated\n")
        self.put("js/second.js", "replacement\n")
        self.git("add", ".")
        self.commit()
        self.put("js/second.js", "later change\n")
        args = ("--diff", "--commit", "HEAD", "--full")
        self.assertEqual(self.query(*args), self.git("diff", "HEAD^", "HEAD", "--", "js/second.js").decode())
        self.assertEqual(self.query(*args, "--include-generated"), self.git("diff", "HEAD^", "HEAD").decode())

    def test_rules_topics_and_hints(self):
        self.put(".claude/rules/ui-small.md", "---\npaths:\n  - \"css/*.css\"\n---\n\n# Klein\n\n- Kurze Regel.\n")
        self.put(".claude/rules/big-guide.md",
                 "---\npaths:\n  - \"css/*.css\"\n  - \"js/**\"\n---\n\n# Groß\n\n"
                 "## Prüfungen\n\n" + ("Detailtext.\n" * 420) + "\n## Themes\n\n- Theme-Regel.\n")
        self.put("css/main.css", ".demo {}\n")
        self.put("js/catalogs.js",
                 'const EXERCISE_MODE_REGISTRY = Object.freeze({\n'
                 '  "notation-melody-entry": Object.freeze({\n'
                 '    label: "Notation • Melodielücken"\n'
                 '  })\n'
                 '});\n')
        self.git("add", ".")
        self.commit()

        # Großer Gesamttreffer → kompaktes Abschnittsverzeichnis ohne Frontmatter
        rules_out = self.query("--rules", "css/main.css")
        self.assertIn("ui-small", rules_out)
        self.assertIn("big-guide#pruefungen", rules_out)
        self.assertIn("big-guide#themes", rules_out)
        self.assertNotIn("Detailtext.", rules_out)

        # Großes --topic ohne #abschnitt gibt standardmäßig das Abschnittsverzeichnis aus
        big_topic = self.query("--topic", "big-guide")
        self.assertIn("big-guide#pruefungen", big_topic)
        self.assertNotIn("Detailtext.", big_topic)
        self.assertIn("Detailtext.", self.query("--topic", "big-guide", "--full"))

        # --rules --full liefert Volltext ohne YAML-Frontmatter
        full_out = self.query("--rules", "css/main.css", "--full")
        self.assertIn("Kurze Regel.", full_out)
        self.assertIn("Theme-Regel.", full_out)
        self.assertNotIn("paths:", full_out)

        # --topic zieht gezielten Abschnitt (inkl. Umlaut-Normalisierung) und vermeidet Duplikate
        sec_out = self.query("--topic", "big-guide#themes", "ui-small", "big-guide#themes")
        self.assertEqual(sec_out.count("Theme-Regel."), 1)
        self.assertIn("Kurze Regel.", sec_out)
        self.assertNotIn("Detailtext.", sec_out)
        self.assertIn("Detailtext.", self.query("--topic", "big-guide#prüfungen"))

        # --topics listet alle Dateien & Abschnitte
        topics_out = self.query("--topics")
        self.assertIn("big-guide#pruefungen", topics_out)
        self.assertIn("ui-small", topics_out)

        # Automatische Regel-Hinweise bei --file und --selector
        self.assertIn("Regeln: big-guide, ui-small", self.query("--file", "css/main.css"))
        self.assertIn("Regeln: big-guide, ui-small", self.query("--selector", ".demo"))

        # Hinweis bei fehlendem --path und Vorschlag bei unbekanntem --mode (auch nach Label)
        self.assertIn("Kein Pfad im Arbeitsbaum", self.query("--search", "demo", "--path", "nonexistent"))
        self.assertIn("Ähnliche Modi: notation-melody-entry", self.query("--mode", "melody_entry"))
        self.assertIn("notation-melody-entry", self.query("--mode", "Melodie-Lücken"))
        self.assertIn("notation-melody-entry: Notation • Melodielücken", self.query("--mode", "list"))

        # --search sucht standardmäßig wörtlich (Hinweis bei |) und unterstützt --regex
        hint_out = self.query("--search", "demo|common")
        self.assertIn("--regex", hint_out)
        rx_out = self.query("--search", "demo|common", "--regex")
        self.assertIn("css/main.css:1:", rx_out)
        self.assertIn("js/learning-paths.js:1:", rx_out)

    def test_glossary_query(self):
        self.put(
            "i18n/glossary.json",
            '{\n'
            '  "version": 1,\n'
            '  "languages": {\n'
            '    "de": {"name": "Deutsch", "htmlLang": "de", "dir": "ltr", "defaultNotation": "de", "tone": "du", "brand": "Lauscher", "notes": "Klar."},\n'
            '    "en": {"name": "English", "htmlLang": "en", "dir": "ltr", "defaultNotation": "intl", "tone": "you", "brand": "Lauscher", "notes": "US."},\n'
            '    "no": {"name": "Norsk", "htmlLang": "nb", "dir": "ltr", "defaultNotation": "de", "tone": "du", "brand": "Lauscher", "notes": "Bokmål."}\n'
            '  },\n'
            '  "terms": {\n'
            '    "ui.exercise": {"category": "ui", "note": "Übung", "translations": {"de": "Übung", "en": "Exercise", "no": "Øvelse"}}\n'
            '  }\n'
            '}\n',
        )
        default_out = self.query("--glossary")
        self.assertIn('de="Übung"', default_out)
        self.assertIn('en="Exercise"', default_out)
        self.assertNotIn('no="Øvelse"', default_out)

        no_out = self.query("--glossary", "no")
        self.assertIn('no="Øvelse"', no_out)
        self.assertIn("Norsk", no_out)

    def test_worktree_filesystem_fallback(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            root = Path(tmpdir)
            # Simuliert einen sandboxed Git-Worktree, dessen .git außerhalb der Sandbox liegt
            (root / ".git").write_text("gitdir: /nonexistent/sandbox-blocked/worktree\n", encoding="utf-8")
            (root / ".gitignore").write_text(
                "docs/\nsamples/*\n!samples/mascot-bundle.js\n*.apk\n",
                encoding="utf-8",
            )
            for rel, content in [
                ("js/demo.js", "function demoEntry() { return 'worktree-ok'; }\n"),
                ("css/demo.css", ".demo-pill { color: red; }\n"),
                ("docs/secret.md", "worktree-ok\n"),
                ("samples/piano.bin", "worktree-ok\n"),
                ("samples/mascot-bundle.js", "worktree-ok\n"),
                ("build.apk", "worktree-ok\n"),
            ]:
                dest = root / rel
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_text(content, encoding="utf-8")

            def run_in_broken_wt(*args):
                return self.query(*args, root=root)

            search_out = run_in_broken_wt("--search", "worktree-ok")
            self.assertIn("js/demo.js:1:", search_out)
            self.assertNotIn("docs/secret.md", search_out)
            self.assertNotIn("samples/piano.bin", search_out)
            self.assertNotIn("samples/mascot-bundle.js", search_out)
            self.assertNotIn("build.apk", search_out)
            # Mit --include-generated wird die per ! negierte Datei gefunden, ignorierte bleiben draußen
            gen_out = run_in_broken_wt("--search", "worktree-ok", "--include-generated")
            self.assertIn("samples/mascot-bundle.js:1:", gen_out)
            self.assertNotIn("samples/piano.bin", gen_out)
            self.assertNotIn("docs/secret.md", gen_out)

            self.assertIn("demoEntry", run_in_broken_wt("--file", "js/demo.js"))
            self.assertIn("js/demo.js:1:", run_in_broken_wt("--symbol", "demoEntry"))
            self.assertIn("css/demo.css:1:", run_in_broken_wt("--selector", ".demo-pill"))

    def test_search_content_focus_and_include_content(self):
        self.put("js/feature.js", "const token = 'uniqueNeedle';\n")
        self.put("i18n/static.js", "const T = { k: 'uniqueNeedle' };\n")
        self.put("knowledge/chords.js", "const K = 'uniqueNeedle';\n")

        # Standard: i18n/ und knowledge/ werden bei --search übersprungen
        default_out = self.query("--search", "uniqueNeedle")
        self.assertIn("js/feature.js:1:", default_out)
        self.assertNotIn("i18n/static.js", default_out)
        self.assertNotIn("knowledge/chords.js", default_out)
        self.assertIn("--include-content", default_out)

        # Mit --include-content werden Sprach- und Wissensquellen einbezogen
        with_content = self.query("--search", "uniqueNeedle", "--include-content")
        self.assertIn("js/feature.js:1:", with_content)
        self.assertIn("i18n/static.js:1:", with_content)
        self.assertIn("knowledge/chords.js:1:", with_content)

        # Explizites --path auf i18n/ oder knowledge/ funktioniert auch ohne --include-content
        explicit_path = self.query("--search", "uniqueNeedle", "--path", "i18n")
        self.assertIn("i18n/static.js:1:", explicit_path)
        self.assertNotIn("js/feature.js", explicit_path)

    def test_build_map_modal_subsections_and_camel_const(self):
        self.put(
            "js/camel.js",
            '"use strict";\n'
            "const _internalCache = new Map();\n"
            "const performDemoMusic = (() => {\n  return 1;\n})();\n"
            "const formatHelper = (x) => x + 1;\n"
            "const audioHub = new AudioHub();\n"
            "const PUBLIC_CONST = 42;\n",
        )
        # Symbolsuche erkennt camelCase-const-Funktionen & -Objekte als Definitionen
        for sym in ("performDemoMusic", "formatHelper", "audioHub"):
            out = self.query("--symbol", sym)
            self.assertIn("Definitionen", out)
            self.assertIn(f"js/camel.js:", out)
        file_out = self.query("--file", "js/camel.js")
        for sym in ("performDemoMusic", "formatHelper", "audioHub", "_internalCache", "PUBLIC_CONST"):
            self.assertIn(sym, file_out)

        # Große Modals in index.html erhalten Unter-Sektionen
        filler = "\n".join(f"<!-- filler {i} -->" for i in range(210))
        self.put(
            "index.html",
            '<div id="settingsBackdrop" class="modal-backdrop">\n'
            '  <div class="settings-block">\n'
            '    <h4>Lautstärke &amp; Klang</h4>\n'
            '  </div>\n'
            f"{filler}\n"
            '  <div class="settings-sub-panel hidden" data-settings-sub="midi"></div>\n'
            '</div>\n'
            '<main id="viewSpace"></main>\n',
        )
        html_out = self.query("--file", "index.html", "--full")
        self.assertIn("div #settingsBackdrop", html_out)
        self.assertIn("↳ Lautstärke & Klang", html_out)
        self.assertIn("↳ sub:midi", html_out)

    def test_dynamic_test_scope_discovery(self):
        if str(SCRIPTS) not in sys.path:
            sys.path.insert(0, str(SCRIPTS))
        scope = importlib.import_module("test-scope")

        # Echte Modusdateien, die früher in handgepflegten Listen fehlten, werden dynamisch erkannt
        for rel in ("js/studio-eq.js", "js/musical-moments.js", "js/modulation.js", "js/notation-melody-dictation.js"):
            self.assertIsNotNone(scope.EXERCISE_LAYOUT_RE.match(rel), f"EXERCISE_LAYOUT_RE fehlt: {rel}")
            self.assertIsNotNone(scope.AUDIO_RE.match(rel), f"AUDIO_RE fehlt: {rel}")

        # Neue Modusdatei in isoliertem Verzeichnis wird ohne Handpflege erkannt
        with tempfile.TemporaryDirectory() as tmpdir:
            root = Path(tmpdir)
            (root / "js").mkdir()
            (root / "js" / "fresh-mode.js").write_text(
                '"use strict";\nregisterExerciseMode("fresh-mode", { play: () => {} });\n',
                encoding="utf-8",
            )
            (root / "js" / "visual-only-mode.js").write_text(
                '"use strict";\nregisterExerciseMode("visual-only", { render: () => {} });\n',
                encoding="utf-8",
            )
            layout_re, audio_re = scope.build_dynamic_scope_regexes(str(root))
            self.assertIsNotNone(layout_re.match("js/fresh-mode.js"))
            self.assertIsNotNone(audio_re.match("js/fresh-mode.js"))
            self.assertIsNotNone(layout_re.match("js/visual-only-mode.js"))
            self.assertIsNone(audio_re.match("js/visual-only-mode.js"))

    def test_claude_generated_file_hook(self):
        hook = SCRIPTS / "claude-guard-generated.py"
        settings_path = REPO_ROOT / ".claude" / "settings.json"
        settings = json.loads(settings_path.read_text(encoding="utf-8"))
        self.assertIn("PreToolUse", settings.get("hooks", {}))

        def run_hook_inproc(file_path):
            payload = json.dumps({"tool_name": "Edit", "tool_input": {"file_path": file_path}})
            err = io.StringIO()
            with patch.object(sys, "stdin", io.StringIO(payload)), contextlib.redirect_stderr(err):
                rc = guard_generated.main()
            return rc, err.getvalue()

        # Einmal echter Subprozess für Blockieren & Erlauben (stdin/stderr/Exit-Code)
        sub_blocked = subprocess.run(
            [sys.executable, str(hook)],
            input=json.dumps({"tool_name": "Edit", "tool_input": {"file_path": "sw.js"}}),
            text=True, capture_output=True, cwd=REPO_ROOT, check=False,
        )
        self.assertEqual(sub_blocked.returncode, 2)
        self.assertIn("build-sw.py", sub_blocked.stderr)
        sub_allowed = subprocess.run(
            [sys.executable, str(hook)],
            input=json.dumps({"tool_name": "Edit", "tool_input": {"file_path": "js/catalogs.js"}}),
            text=True, capture_output=True, cwd=REPO_ROOT, check=False,
        )
        self.assertEqual(sub_allowed.returncode, 0, sub_allowed.stderr)

        blocked = [
            ("sw.js", "build-sw.py"),
            ("i18n/dist/lang-de.js", "build-i18n.py"),
            ("knowledge/dist/knowledge-de.js", "build-knowledge.py"),
            ("lauscher-mobile.html", "build-mobile-bundle.py"),
            ("samples/piano-bundle.js", "samples.sh"),
            ("CODEBASE_MAP.md", "build-map.py"),
            (str(REPO_ROOT / "sw.js"), "build-sw.py"),
        ]
        for rel, expected_cmd in blocked:
            rc, stderr = run_hook_inproc(rel)
            self.assertEqual(rc, 2, f"{rel} sollte blockiert werden (Exit 2)")
            self.assertIn(expected_cmd, stderr)

        for allowed in ("js/catalogs.js", "app.js", "STATUS.md", str(REPO_ROOT / "js" / "playback.js")):
            rc, stderr = run_hook_inproc(allowed)
            self.assertEqual(rc, 0, f"{allowed} sollte erlaubt sein: {stderr}")


if __name__ == "__main__":
    unittest.main()
