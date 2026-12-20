"""Regressionstests für die Auswahl und Ausgabe der Prüfwerkzeuge ohne Browserstart."""
import contextlib
from importlib import import_module
import io
from pathlib import Path
import sys
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
check = import_module("browser-check")
finish = import_module("finish")
scope = import_module("test-scope")


class WorkflowTest(unittest.TestCase):
    def test_only_covered_guards_are_removed(self):
        def suite(name, *tiers):
            return {"name": name, "tests": [{"tier": t} for t in tiers]}
        catalog = [suite("guards-css", "fast"), suite("guards-i18n", "fast", "standard"),
                   suite("logic", "fast")]
        self.assertEqual(scope.extra_suites({"guards-css", "guards-i18n", "logic"}, catalog),
                         {"guards-i18n", "logic"})

    def test_distinct_warnings_remain(self):
        warnings = ['- Tabelle "x" in fr fehlen Keys (1): a',
                    '- Tabelle "x" in es fehlen Keys (1): a',
                    '- Tabelle "x" in ar fehlen Keys (1): b', '- anderer Hinweis']
        self.assertEqual(finish.extract_notable_lines("\n".join(warnings)),
                         [warnings[0].replace("fr", "fr/es"), *warnings[2:]])

    def test_text_selection(self):
        with patch.object(check.scope, "changed_files", return_value=("base", ["js/learning-paths.js"])):
            _, langs, groups, _ = check.scope.plan()
        self.assertCountEqual(langs, check.scope.STRESS_LANGS)
        self.assertEqual(set(groups), {"paths", "main", "account"})

    def test_skipped_and_incomplete(self):
        report = dict(status="done", done=1, total=1, plan={"screens": ["space"], "groups": ["main"]},
                      issues=[], summary="ok")
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(check.evaluate(report, {"screens": ["space"]}, False), 0)
            self.assertEqual(check.evaluate(report, {"screens": ["space", "missing"]}, False), 1)
            self.assertEqual(check.evaluate(report, {"groups": ["other"]}, False), 1)
            self.assertEqual(check.evaluate(dict(report, done=0, total=0), {}, False), 1)
            self.assertEqual(check.evaluate(dict(report, consoleErrors=["error"]), {}, False), 1)
            self.assertEqual(check.evaluate(dict(report, plan=[{"mode": "one"}]),
                                            {"modes": ["one", "two"]}, True), 1)

    def test_finding_shows_context(self):
        issue = dict(example="360×640 de space", type="clip-x", path="#button",
                     detail="10px", severity="error")
        report = dict(status="done", done=1, total=1, issues=[issue], summary="test")
        with contextlib.redirect_stdout(io.StringIO()) as output:
            self.assertEqual(check.evaluate(report, {}, False), 1)
        self.assertIn("360×640 de space · clip-x · #button", output.getvalue())


if __name__ == "__main__":
    unittest.main()
