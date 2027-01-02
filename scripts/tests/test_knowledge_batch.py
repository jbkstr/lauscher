"""Integrationstest mit isoliertem Minimal-Fixture. Aufruf: python3 scripts/tests/test_knowledge_batch.py"""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPTS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SCRIPTS))
from knowledge_sources import LANGS  # noqa: E402


def _minimal_knowledge_fixture() -> str:
    """Deckt alle Pflicht-Tabellen und Renderer von compile-knowledge.js minimal ab, ohne die 94 Produktivdateien zu kopieren."""
    data_keys = [
        "INTERVAL_ENCYCLOPEDIA", "CADENCE_ENCYCLOPEDIA", "CADENCES_REFERENCE_COPY", "CHORDS_ENCYCLOPEDIA",
        "CHORDS_REFERENCE_COPY", "KEYS_REFERENCE_COPY", "CIRCLE_REFERENCE_COPY", "RHYTHM_REFERENCE_COPY",
        "NOTATION_REFERENCE_COPY", "PRODUCTION_REFERENCE_COPY", "MELODY_REFERENCE_COPY",
        "PHYSICS_REFERENCE_COPY",
        "COUNTERPOINT_REFERENCE_COPY", "INTONATION_REFERENCE_COPY", "TABLATURE_REFERENCE_COPY",
        "VOCALS_REFERENCE_COPY", "SING_AND_PLAY_REFERENCE_COPY", "ARRANGING_REFERENCE_COPY",
        "SOLFEGE_STEPS", "SOLFEGE_STEPS_MINOR", "PHYSICS_WAVE_EXPLANATIONS",
        "PHYSICS_OVERTONES", "RHYTHM_INSTRUMENTS_DATA", "INSTRUMENT_MODULES_DATA",
        "MODES_ENCYCLOPEDIA", "KEYS_CIRCLE_DATA",
        "INTERVALS_REFERENCE_COPY", "SOLFEGE_REFERENCE_COPY", "MODES_REFERENCE_COPY", "GUIDE_COPY",
    ]
    lines = ['"use strict";']
    for name in data_keys:
        lines.append(f'registerData("{name}", {{}});')
    lines.append('registerArticle({ id: "stub", render: articleBody("<p>ok</p>") });')
    extra_langs = [l for l in LANGS if l not in ("de", "en", "fr")]
    circle_map = "{" + ", ".join(f'"{l}": {{}}' for l in extra_langs) + "}"
    lines.append(f'registerCircle({circle_map}, "circleData");')
    lines.append(f'registerCircle({circle_map}, "circleRoles");')
    renderer_map = "{" + ", ".join(f'"{l}": function stubRenderer_{l}() {{ return ""; }}' for l in LANGS) + "}"
    lines.append(f'registerRenderers("stub", {renderer_map});')
    return "\n".join(lines) + "\n"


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
            (folder / "guides").mkdir(parents=True)
            (folder / "base.js").write_text(_minimal_knowledge_fixture(), encoding="utf-8")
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
