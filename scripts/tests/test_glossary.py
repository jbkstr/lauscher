"""Regressionstests für das Musik- und UI-Glossar (i18n/glossary.json & scripts/glossary.py)."""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1]
REPO_ROOT = SCRIPTS.parent
sys.path.insert(0, str(SCRIPTS))

import glossary  # noqa: E402


class GlossaryUnitTest(unittest.TestCase):
    def _sample_glossary(self):
        return {
            "version": 1,
            "description": "Test-Glossar",
            "languages": {
                "de": {
                    "name": "Deutsch",
                    "htmlLang": "de",
                    "dir": "ltr",
                    "defaultNotation": "de",
                    "tone": "du, klar",
                    "brand": "Lauscher",
                    "notes": "Übung statt Modul.",
                },
                "en": {
                    "name": "English",
                    "htmlLang": "en",
                    "dir": "ltr",
                    "defaultNotation": "intl",
                    "tone": "informal you",
                    "brand": "Lauscher",
                    "notes": "American English.",
                    "avoid": ["colour", "recognise"],
                },
                "ja": {
                    "name": "日本語",
                    "htmlLang": "ja",
                    "dir": "ltr",
                    "defaultNotation": "intl",
                    "tone": "です・ます体",
                    "brand": "Lauscher",
                    "notes": "Vollbreiten-Interpunktion.",
                },
            },
            "terms": {
                "ui.exercise": {
                    "category": "ui",
                    "note": "Übungskachel",
                    "translations": {"de": "Übung", "en": "Exercise", "ja": "練習"},
                    "avoid": {"de": ["Modul"], "en": ["module"]},
                },
                "music.semitone": {
                    "category": "music",
                    "note": "Halbtonabstand",
                    "translations": {"de": "Halbton", "en": "semitone", "ja": "半音"},
                    "avoid": {"en": ["half step"]},
                    "exceptions": {"en": "Stehende Wendungen: 'Half step down', 'whole and half steps'."},
                },
            },
        }

    def _write_fixture(self, root: Path, data: dict, active_langs=("de", "en", "ja")):
        (root / "i18n").mkdir(parents=True, exist_ok=True)
        (root / "scripts").mkdir(parents=True, exist_ok=True)
        (root / "i18n" / "glossary.json").write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        langs_literal = ", ".join(f'"{l}"' for l in active_langs)
        (root / "scripts" / "build-i18n.py").write_text(f"LANGUAGES = ({langs_literal})\n", encoding="utf-8")

    def test_repo_glossary_is_valid(self):
        errors, warnings, stats = glossary.validate_glossary(REPO_ROOT)
        self.assertEqual(errors, [])
        self.assertEqual(warnings, [])
        self.assertGreaterEqual(stats["languages"], 13)
        self.assertGreaterEqual(stats["terms"], 50)

    def test_validate_catches_missing_language_and_dev_mode(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            data = self._sample_glossary()
            del data["languages"]["ja"]
            self._write_fixture(root, data, active_langs=("de", "en", "ja"))

            errors, warnings, _ = glossary.validate_glossary(root)
            self.assertTrue(any("'ja'" in e for e in errors), errors)
            self.assertEqual(warnings, [])

            # Im Dev-Modus wird eine fehlende Zielsprache nur als Warnung gemeldet
            dev_errors, dev_warnings, _ = glossary.validate_glossary(root, allow_missing_targets=True)
            self.assertEqual(dev_errors, [])
            self.assertTrue(any("'ja'" in w for w in dev_warnings), dev_warnings)

    def test_validate_catches_avoid_contradiction(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            data = self._sample_glossary()
            data["terms"]["ui.exercise"]["avoid"]["de"] = ["Übung"]
            self._write_fixture(root, data)

            errors, _, _ = glossary.validate_glossary(root)
            self.assertTrue(any("widerspricht sich" in e for e in errors), errors)

    def test_subset_and_formatting_filter_languages_and_categories(self):
        data = self._sample_glossary()
        sub = glossary.subset_for_languages(data, ["ja"], categories=["music"])
        self.assertEqual(set(sub["languages"].keys()), {"de", "en", "ja"})
        self.assertEqual(list(sub["terms"].keys()), ["music.semitone"])
        self.assertEqual(set(sub["terms"]["music.semitone"]["translations"].keys()), {"de", "en", "ja"})

        text = glossary.format_glossary_text(data, langs=["ja"])
        self.assertIn("ja (日本語", text)
        self.assertIn('ja="半音"', text)
        self.assertNotIn("en (English", text)

        unknown_text = glossary.format_glossary_text(data, langs=["ko"])
        self.assertIn("Noch nicht im Glossar angelegt: ko", unknown_text)

    def test_find_avoid_warnings_and_allowed_exceptions(self):
        data = self._sample_glossary()
        # Britische Schreibweise und vermiedener Begriff werden gemeldet
        en_hits = glossary.find_avoid_warnings(data, "en", "Recognise the colour of this module.")
        self.assertEqual(len(en_hits), 3, en_hits)

        de_hits = glossary.find_avoid_warnings(data, "de", "Starte dieses Modul jetzt.")
        self.assertEqual(len(de_hits), 1, de_hits)
        self.assertIn("Übung", de_hits[0])

        # Kein falscher Treffer bei Teilwörtern (z. B. "Modulation" darf nicht "Modul" auslösen)
        self.assertEqual(glossary.find_avoid_warnings(data, "de", "Modulation in eine neue Tonart"), [])

        # Bekannte Ausnahmen für 'half step' im Englischen werden toleriert
        self.assertEqual(glossary.find_avoid_warnings(data, "en", "Tuning: Half step down"), [])
        self.assertEqual(glossary.find_avoid_warnings(data, "en", "Major scale: whole and half steps"), [])
        self.assertEqual(glossary.find_avoid_warnings(data, "en", "Play a half-step bend"), [])
        # Außerhalb stehender Wendungen wird 'half step' gemeldet
        semi_hits = glossary.find_avoid_warnings(data, "en", "Move up by one half step.")
        self.assertEqual(len(semi_hits), 1, semi_hits)
        self.assertIn("semitone", semi_hits[0])

    def test_cli_check_and_json_output(self):
        res = subprocess.run([sys.executable, str(SCRIPTS / "glossary.py"), "--check"],
                             capture_output=True, text=True, check=False)
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertIn("Glossar gültig", res.stdout)

        res_json = subprocess.run(
            [sys.executable, str(SCRIPTS / "glossary.py"), "--lang", "no", "--category", "ui", "--json"],
            capture_output=True, text=True, check=False,
        )
        self.assertEqual(res_json.returncode, 0, res_json.stderr)
        parsed = json.loads(res_json.stdout)
        self.assertEqual(set(parsed["languages"].keys()), {"de", "en", "no"})
        self.assertTrue(all(t["category"] == "ui" for t in parsed["terms"].values()))

    def test_knowledge_batch_embeds_glossary_and_warns_without_blocking(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            data = self._sample_glossary()
            # Aktive Sprache fr im Fixture für knowledge_sources.LANGS-Kompatibilität ergänzen
            data["languages"]["fr"] = {
                "name": "Français",
                "htmlLang": "fr",
                "dir": "ltr",
                "defaultNotation": "intl",
                "tone": "tu",
                "brand": "Lauscher",
                "notes": "Espaces.",
                "avoid": ["module"],
            }
            data["terms"]["ui.exercise"]["translations"]["fr"] = "Exercice"
            data["terms"]["music.semitone"]["translations"]["fr"] = "demi-ton"
            self._write_fixture(root, data, active_langs=("de", "en", "fr"))

            (root / "knowledge").mkdir(parents=True, exist_ok=True)
            (root / "knowledge" / "sample.js").write_text(
                'registerData("sample", {\n'
                '  title: text({de: "Übung", en: "Exercise"}),\n'
                '});\n',
                encoding="utf-8",
            )

            res_ext = subprocess.run(
                [sys.executable, str(SCRIPTS / "knowledge-batch.py"), "--root", str(root), "extract"],
                capture_output=True, text=True, check=False,
            )
            self.assertEqual(res_ext.returncode, 0, res_ext.stderr)
            exported = json.loads(res_ext.stdout)
            self.assertIn("glossary", exported)
            self.assertIn("fr", exported["glossary"]["languages"])
            self.assertIn("ui.exercise", exported["glossary"]["terms"])

            # apply --dry-run --partial mit 'avoid'-Begriff: meldet Hinweis, bricht aber nicht ab
            exported["entries"][0]["translations"] = {"fr": "Ce module d'écoute"}
            todo_path = root / "todo.json"
            todo_path.write_text(json.dumps(exported, ensure_ascii=False), encoding="utf-8")
            res_apply = subprocess.run(
                [sys.executable, str(SCRIPTS / "knowledge-batch.py"), "--root", str(root),
                 "apply", str(todo_path), "--dry-run", "--partial"],
                capture_output=True, text=True, check=False,
            )
            self.assertEqual(res_apply.returncode, 0, res_apply.stderr)
            self.assertIn("Glossar-Hinweis", res_apply.stdout)
            self.assertIn("module", res_apply.stdout)

    def test_i18n_batch_embeds_glossary_and_warns_without_blocking(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            data = self._sample_glossary()
            data["languages"]["fr"] = {
                "name": "Français",
                "htmlLang": "fr",
                "dir": "ltr",
                "defaultNotation": "intl",
                "tone": "tu",
                "brand": "Lauscher",
                "notes": "Espaces.",
                "avoid": ["module"],
            }
            data["terms"]["ui.exercise"]["translations"]["fr"] = "Exercice"
            data["terms"]["music.semitone"]["translations"]["fr"] = "demi-ton"
            self._write_fixture(root, data, active_langs=("de", "en", "fr"))

            (root / "index.html").write_text('<button data-i18n="demo.btn">Übung</button>\n', encoding="utf-8")
            (root / "i18n" / "static.js").write_text(
                'registerColocatedStatic({\n'
                '  "demo.btn": { de: "Übung", en: "Exercise" }\n'
                '});\n',
                encoding="utf-8",
            )
            (root / "i18n" / "achievements.js").write_text("const ACHIEVEMENTS_I18N = {};\n", encoding="utf-8")

            res_ext = subprocess.run(
                [sys.executable, str(SCRIPTS / "i18n-batch.py"), "--root", str(root), "extract"],
                capture_output=True, text=True, check=False,
            )
            self.assertEqual(res_ext.returncode, 0, res_ext.stderr)
            exported = json.loads(res_ext.stdout)
            self.assertIn("glossary", exported)
            self.assertIn("fr", exported["glossary"]["languages"])
            self.assertIn("ui.exercise", exported["glossary"]["terms"])

            # apply --dry-run --partial mit 'avoid'-Begriff in fr: sanfter Hinweis, Exit 0
            exported["static"][0]["translations"] = {"fr": "Module"}
            todo_path = root / "i18n-todo.json"
            todo_path.write_text(json.dumps(exported, ensure_ascii=False), encoding="utf-8")
            res_apply = subprocess.run(
                [sys.executable, str(SCRIPTS / "i18n-batch.py"), "--root", str(root),
                 "apply", str(todo_path), "--dry-run", "--partial"],
                capture_output=True, text=True, check=False,
            )
            self.assertEqual(res_apply.returncode, 0, res_apply.stderr)
            self.assertIn("Glossar-Hinweis", res_apply.stdout)
            self.assertIn("module", res_apply.stdout)


if __name__ == "__main__":
    unittest.main()
