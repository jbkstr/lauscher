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


if __name__ == "__main__":
    unittest.main()
