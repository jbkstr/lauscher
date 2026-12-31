"""Regressionstests für die Auswahl und Ausgabe der Prüfwerkzeuge ohne Browserstart."""
import contextlib
from importlib import import_module
import io
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from types import SimpleNamespace
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
check = import_module("browser-check")
finish = import_module("finish")
webdriver = import_module("webdriver_browser")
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

    def test_context_tests_run_when_relevant(self):
        def labels(path, **options):
            args = dict.fromkeys(("quick", "sync", "sync_only", "strict", "dev", "all_tests", "no_bundle",
                                  "no_contrast", "force"), False)
            steps, _ = finish.build_plan(scope, [path], SimpleNamespace(**{**args, "tier": "standard", **options}))
            return [label for label, _, _ in steps]
        for path in ("scripts/context.py", "scripts/build-map.py", "scripts/tests/lib/suites.js",
                     "scripts/tests/aural.test.js", "scripts/tests/test_context.py"):
            self.assertIn("test-context", labels(path), path)
        self.assertNotIn("test-context", labels("js/aural.js"))
        self.assertIn("test-context", labels("js/aural.js", tier="deep"))
        self.assertNotIn("test-context", labels("scripts/context.py", quick=True))

    def test_a11y_hint_for_ui_changes(self):
        def hints(path):
            args = SimpleNamespace(**dict.fromkeys(("quick", "sync", "sync_only", "strict", "dev", "all_tests", "no_bundle",
                                                    "no_contrast", "force"), False), tier="standard")
            _, info = finish.build_plan(scope, [path], args)
            with contextlib.redirect_stdout(io.StringIO()) as out:
                finish.print_browser_hints(info, synced=False, base="main", explicit=True)
            return out.getvalue()
        for path in ("css/exercise-stage.css", "js/aural.js", "index.html"):
            self.assertIn("--a11y", hints(path), path)
        self.assertNotIn("--a11y", hints("CHANGELOG.md"))

    def test_text_selection(self):
        with patch.object(check.scope, "changed_files", return_value=("base", ["js/learning-paths.js"])):
            _, langs, groups, _ = check.scope.plan()
        self.assertCountEqual(langs, check.scope.STRESS_LANGS)
        self.assertEqual(set(groups), {"paths", "welcome", "main", "account"})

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

    def test_browser_choice(self):
        def parse(*args):
            with patch.object(sys, "argv", ["browser-check.py", *args]), contextlib.redirect_stderr(io.StringIO()):
                return check.parse_args()
        self.assertEqual(parse("--pwa").browser, "chrome")
        self.assertEqual(parse("--all-modes", "--browser", "webkit").browser, "webkit")
        for args in (["--a11y", "--screen", "space", "--browser", "firefox"], ["--pwa", "--lang", "de"],
                     ["--pwa", "--self-test"]):
            with self.assertRaises(SystemExit):
                parse(*args)

    def test_missing_driver_names_the_fix(self):
        with patch.object(webdriver.shutil, "which", return_value=None), patch.object(webdriver.sys, "platform", "linux"):
            for engine, hint in (("firefox", "geckodriver"), ("webkit", "webkit2gtk-driver")):
                with self.assertRaisesRegex(FileNotFoundError, hint):
                    webdriver.find_driver(engine)

    def test_missing_origin_main_is_fetched(self):
        with tempfile.TemporaryDirectory() as tmp:
            origin, clone = Path(tmp, "origin"), Path(tmp, "clone")

            def git(cwd, *args):
                return subprocess.check_output(
                    ["git", "-c", "user.name=t", "-c", "user.email=t@example.invalid", "-c", "commit.gpgsign=false",
                     *args], cwd=cwd, text=True, stderr=subprocess.DEVNULL).strip()

            origin.mkdir()
            git(origin, "init", "-q", "-b", "main")
            for name in ("a", "b"):
                Path(origin, name).write_text(name)
                git(origin, "add", ".")
                git(origin, "commit", "-qm", name)
            base = git(origin, "rev-parse", "HEAD")
            git(origin, "checkout", "-qb", "work")
            Path(origin, "c.js").write_text("c")
            git(origin, "add", ".")
            git(origin, "commit", "-qm", "c")
            # main läuft nach dem Abzweig weiter
            git(origin, "checkout", "-q", "main")
            git(origin, "commit", "-qm", "d", "--allow-empty")
            # Flacher Klon nur mit dem Arbeitsbranch, wie in einer Cloud-Sitzung
            git(tmp, "clone", "-q", "--depth=2", "--branch=work", origin.as_uri(), str(clone))
            with patch.object(scope, "ROOT", str(clone)), contextlib.redirect_stderr(io.StringIO()) as log:
                self.assertEqual(scope.changed_files("main"), (base, ["c.js"]))
                self.assertIn("nachgeladen", log.getvalue())
                # Zweiter Lauf braucht kein Netz mehr
                git(clone, "remote", "set-url", "origin", str(Path(tmp, "missing")))
                self.assertEqual(scope.changed_files("main"), (base, ["c.js"]))
                git(clone, "update-ref", "-d", "refs/remotes/origin/main")
                with self.assertRaisesRegex(SystemExit, "nicht nachgeladen"):
                    scope.changed_files("main")

    def test_parallel_runner_avoids_prefix_duplicates(self):
        node = scope.find_node()
        runner = Path(__file__).resolve().parents[1] / "run-tests.js"

        def count(jobs):
            res = subprocess.run(
                [node, str(runner), "--suite=notation", "--tier=fast", f"--jobs={jobs}", "--quiet"],
                cwd=scope.ROOT, capture_output=True, text=True, check=False,
            )
            self.assertEqual(res.returncode, 0, res.stdout + res.stderr)
            match = re.search(r"✓\s+(\d+)\s+Logik-Tests bestanden", res.stdout)
            self.assertIsNotNone(match, res.stdout)
            return int(match.group(1))

        self.assertEqual(count(1), count(2))

    def test_ci_workflows_keep_build_parity_and_required_job(self):
        root = Path(scope.ROOT)
        check_yml = (root / ".github/workflows/check.yml").read_text(encoding="utf-8")
        deploy_yml = (root / ".github/workflows/deploy.yml").read_text(encoding="utf-8")
        self.assertIn("name: Projekt-Check", check_yml)
        for script in ("scripts/build-i18n.py", "scripts/build-knowledge.py", "scripts/build-sw.py",
                       "scripts/check-project.py --no-bundle"):
            self.assertIn(script, check_yml)
            self.assertIn(script, deploy_yml)


if __name__ == "__main__":
    unittest.main()
