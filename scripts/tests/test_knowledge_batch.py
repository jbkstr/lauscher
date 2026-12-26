"""Integrationstest mit isolierter Kopie der Quellen. Aufruf: python3 scripts/tests/test_knowledge_batch.py"""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

SCRIPTS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SCRIPTS))
from knowledge_sources import LANGS  # noqa: E402


class KnowledgeBatchTest(unittest.TestCase):
    def command(self, name, *args, success=True):
        result = subprocess.run([sys.executable, str(SCRIPTS / name), "--root", self.root, *args],
                                text=True, capture_output=True)
        self.assertEqual(result.returncode == 0, success, result.stdout + result.stderr)
        return result.stdout

    def test_roundtrip(self):
        with tempfile.TemporaryDirectory() as tmp:
            self.root = Path(tmp)
            folder = self.root / "knowledge"
            shutil.copytree(SCRIPTS.parent / "knowledge", folder, ignore=shutil.ignore_patterns("dist"))
            path = folder / "guides/test.js"
            source = '''"use strict";
registerEntry("CATEGORY_HELP_GUIDES", "test", {
  title: text({de: "Probe {n}", en: "Test {n}"}),
  sections: html({de: `<button data-notes="C4">Ton</button>`, en: `<button data-notes="C4">Note</button>`})
});
'''
            path.write_text(source, encoding="utf-8")
            batch = "knowledge-batch.py"
            build = "build-knowledge.py"
            self.command(build, "--check", "--dev", success=False)
            self.assertFalse((folder / "dist").exists())
            self.command(build)
            self.command(build, "--check", success=False)
            self.command(build, "--check", "--dev")
            fr = folder / "dist/knowledge-fr.js"
            self.assertIn("Test {n}", fr.read_text(encoding="utf-8"))
            todo = self.root / "todo.json"
            self.command(batch, "extract", "--out", todo)
            payload = json.loads(todo.read_text(encoding="utf-8"))
            items = [i for i in payload["entries"] if i["key"].startswith("knowledge/guides/test.js#")]
            self.assertEqual(len(items), 2)
            payload["entries"] = items
            for item in items:
                self.assertEqual(set(item["translations"]), set(LANGS) - {"de", "en"})
                item["translations"] = dict.fromkeys(item["translations"], item["en"])

            def apply(*args, success=True):
                todo.write_text(json.dumps(payload), encoding="utf-8")
                self.command(batch, "apply", todo, *args, success=success)

            for idx, bad in [(0, "Test"), (1, '<button data-notes="D4">Note</button>'), (1, "${bad()}")]:
                items[idx]["translations"]["fr"] = bad
                apply(success=False)
                self.assertEqual(path.read_text(encoding="utf-8"), source)
                items[idx]["translations"]["fr"] = items[idx]["en"]
            items[0]["translations"]["fr"] = "Essai {n}"
            apply("--dry-run")
            self.assertEqual(path.read_text(encoding="utf-8"), source)
            apply()
            self.assertIn("Essai {n}", fr.read_text(encoding="utf-8"))
            self.assertNotIn("knowledge/guides/test.js#", self.command(batch, "status"))
            apply(success=False)  # Kein Überschreiben bereits ergänzter Texte
            self.command(build, "--check", "--dev")
            path.write_text(source.replace('en: "Test {n}"', 'fr: "Test {n}"'), encoding="utf-8")
            self.command(build, success=False)


if __name__ == "__main__":
    unittest.main()
