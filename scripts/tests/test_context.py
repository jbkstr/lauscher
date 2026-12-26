"""Regressionstests für die Kontextabfragen in einem isolierten Git-Arbeitsbaum."""
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1]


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

    def query(self, *args):
        # Nur die Git- und Quellpfade umleiten, der echte Suite-Katalog bleibt erhalten.
        code = ("import sys,pathlib; sys.path.insert(0,sys.argv.pop(1)); "
                "import context; context.ROOT=pathlib.Path.cwd(); context.main()")
        return subprocess.check_output([sys.executable, "-c", code, str(SCRIPTS), *args],
                                       cwd=self.root, text=True)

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


if __name__ == "__main__":
    unittest.main()
