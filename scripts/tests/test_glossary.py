"""Regressionstests für das Musik- und UI-Glossar (i18n/glossary.json & scripts/glossary.py)."""
import contextlib
import io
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


NOTE_NAMES = {"chords": "C, Am", "keys": "C major", "singing": "Do, Re, Mi", "examples": ["C major"]}


class GlossaryUnitTest(unittest.TestCase):
    def _sample_glossary(self):
        return {
            "version": 2,
            "description": "Test-Glossar",
            "languages": {
                "de": {
                    "name": "Deutsch",
                    "htmlLang": "de",
                    "dir": "ltr",
                    "defaultNotation": "de",
                    "noteNames": NOTE_NAMES,
                    "tone": "du, klar",
                    "brand": "Lauscher",
                    "notes": "Übung statt Modul.",
                },
                "en": {
                    "name": "English",
                    "htmlLang": "en",
                    "dir": "ltr",
                    "defaultNotation": "intl",
                    "noteNames": NOTE_NAMES,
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
                    "noteNames": NOTE_NAMES,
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
                    "avoid": {"en": ["half step"], "ja": ["半ステップ", "ハーフステップ"]},
                    "allow": {"en": [r"\bhalf[- ]step\s+down\b", r"\bwhole\s+and\s+half\s+steps?\b", r"\bhalf[- ]step\s+bends?\b"]},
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
        self.assertGreaterEqual(stats["languages"], 14)
        self.assertGreaterEqual(stats["terms"], 120)

    def test_repo_app_texts_match_glossary(self):
        self.assertEqual(glossary.audit_app_texts(REPO_ROOT), [])

    def test_repo_glossary_catches_known_mistakes(self):
        """Fehler, die bei Schwedisch, Norwegisch und Urdu wirklich passiert sind."""
        data = glossary.load_glossary(REPO_ROOT)
        for lang, text in (
            ("no", "Leietonen går opp til grunntonen."),
            ("no", "Alle moduser"),
            ("el", "Άκουσε τη σκάλα."),
            ("el", "Διαλέξτε το κλειδί της συγχορδίας, αν θέλετε."),
            ("ur", "تین سُری کارڈ"),
            ("ur", "کارڈز سنیں"),
            ("uk", "без вступного тону"),
            ("fr", "Écoutez bien"),
            ("fr", "Alors, qu’avez-vous entendu ?"),
            ("fr", "Ton oreille et votre voix"),
            ("en", "Imperfect cadence: the phrase ends open."),
        ):
            self.assertTrue(glossary.find_avoid_warnings(data, lang, text), f"{lang}: {text}")
        for lang, text in (
            ("no", "Ledetonen går opp til grunntonen."),
            ("ur", "کورڈز سنیں"),
            ("ur", "کارڈز اور خانے"),
            ("ur", "ریکارڈ میں محفوظ"),
            ("fr", "Rentre chez toi, c’est assez."),
            ("fr", "Ah ! vous dirai-je, maman"),
            ("en", "Perfect 5th, half cadence"),
        ):
            self.assertEqual(glossary.find_avoid_warnings(data, lang, text), [], f"{lang}: {text}")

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

    def test_avoid_works_without_word_boundaries(self):
        """Japanisch, Chinesisch und Koreanisch schreiben Wörter ohne Leerzeichen bzw. mit angehängten Partikeln."""
        data = self._sample_glossary()
        data["languages"]["zh-Hans"] = dict(data["languages"]["ja"], htmlLang="zh-Hans")
        data["languages"]["ko"] = dict(data["languages"]["ja"], htmlLang="ko")
        data["terms"]["music.semitone"]["avoid"].update({"zh-Hans": ["半步"], "ko": ["반스텝"]})
        self.assertEqual(len(glossary.find_avoid_warnings(data, "ja", "これは半ステップです。")), 1)
        self.assertEqual(len(glossary.find_avoid_warnings(data, "ja", "ﾊｰﾌｽﾃｯﾌﾟ上がる")), 1, "Halbbreite Zeichen")
        self.assertEqual(glossary.find_avoid_warnings(data, "ja", "これは半音です。"), [])
        self.assertEqual(len(glossary.find_avoid_warnings(data, "zh-Hans", "上行半步。")), 1)
        self.assertEqual(len(glossary.find_avoid_warnings(data, "ko", "반스텝은 위로")), 1)

    def test_avoid_wildcard_diacritics_and_case(self):
        data = self._sample_glossary()
        term = data["terms"]["music.semitone"]
        term["avoid"] = {"de": ["halbschritt*"], "en": ["half* tone*"], "ja": ["نصف بعد"]}
        self.assertEqual(len(glossary.find_avoid_warnings(data, "de", "Zwei HALBSCHRITTE höher")), 1)
        self.assertEqual(glossary.find_avoid_warnings(data, "de", "Der Tonhalbschritt"), [])
        self.assertEqual(len(glossary.find_avoid_warnings(data, "en", "two halfish tones")), 1)
        self.assertEqual(len(glossary.find_avoid_warnings(data, "ja", "أعلى بـ نصف بُعد")), 1, "Vokalzeichen")

    def test_language_codes_ignore_case_and_missing_profiles_are_reported(self):
        data = self._sample_glossary()
        data["languages"]["zh-Hans"] = dict(data["languages"]["ja"], htmlLang="zh-Hans")
        data["terms"]["music.semitone"]["translations"]["zh-Hans"] = "半音"
        for code in ("zh-Hans", "zh-hans", "ZH_HANS"):
            sub = glossary.subset_for_languages(data, [code])
            self.assertIn("zh-Hans", sub["languages"], code)
            self.assertEqual(sub["terms"]["music.semitone"]["translations"]["zh-Hans"], "半音")
            self.assertIn('zh-Hans="半音"', glossary.format_glossary_text(data, langs=[code]))
        self.assertEqual(glossary.missing_profiles(data, ["ja", "zh-hans", "ko"]), ["ko"])
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            self._write_fixture(root, data)
            with contextlib.redirect_stderr(io.StringIO()) as stderr:
                excerpt = glossary.glossary_for_batch(root, ["ja", "ko"], [])
            self.assertEqual(excerpt["missingProfiles"], ["ko"])
            self.assertIn("ko", stderr.getvalue())

    def test_draft_language_may_have_gaps_until_it_is_active(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            data = self._sample_glossary()
            data["languages"]["ja"]["status"] = "draft"
            del data["terms"]["ui.exercise"]["translations"]["ja"]
            self._write_fixture(root, data, active_langs=("de", "en"))
            errors, warnings, _ = glossary.validate_glossary(root)
            self.assertEqual(errors, [])
            self.assertTrue(any("ui.exercise" in w for w in warnings), warnings)

            self._write_fixture(root, data, active_langs=("de", "en", "ja"))
            errors, _, _ = glossary.validate_glossary(root)
            self.assertTrue(any("Entwurf" in e for e in errors), errors)

    def test_validate_catches_ambiguous_and_forbidden_terms(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            data = self._sample_glossary()
            tone = {"category": "music", "note": "Klang", "translations": {"de": "Ton", "en": "semitone", "ja": "半ステップ音"}}
            data["terms"]["music.tone"] = tone
            self._write_fixture(root, data)
            errors, _, _ = glossary.validate_glossary(root)
            self.assertTrue(any("'semitone' steht in 'en'" in e for e in errors), errors)
            self.assertTrue(any("music.tone.translations.ja" in e for e in errors), errors)

            tone["sharedWith"] = {"en": ["music.semitone"]}
            tone["translations"]["ja"] = "音"
            self._write_fixture(root, data)
            self.assertEqual(glossary.validate_glossary(root)[0], [])

    def test_validate_requires_note_names_and_matches_app_settings(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            data = self._sample_glossary()
            data["languages"]["ja"]["noteNames"] = {"chords": "C, Am"}
            self._write_fixture(root, data)
            (root / "i18n.js").write_text(
                'const APP_LANGUAGES = {\n  en: {\n    code: "en",\n    defaultNotation: "de",\n    htmlLang: "en"\n  }\n};\n', encoding="utf-8")
            errors, _, _ = glossary.validate_glossary(root)
            for field in ("keys", "singing", "examples"):
                self.assertTrue(any(f"noteNames.{field}" in e for e in errors), (field, errors))
            self.assertTrue(any("languages.en.defaultNotation" in e for e in errors), errors)

    def test_audit_and_labels_use_compiled_app_texts(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            self._write_fixture(root, self._sample_glossary())
            dist = root / "i18n" / "dist"
            dist.mkdir()

            def pack(lang, content):
                body = json.dumps(content, ensure_ascii=False)
                (dist / f"lang-{lang}.js").write_text(f'registerCompiledLanguagePack("{lang}",{body});\n', encoding="utf-8")

            pack("de", {"staticStrings": {"a": "Übung", "b": "Halbton", "c": "Kadenzen"}})
            pack("en", {"staticStrings": {"a": "Exercise", "b": "Semitone", "c": "Cadences"}})
            pack("ja", {"staticStrings": {"a": "モード", "b": "半音", "c": "カデンツ"}, "phrases": {"Einen Halbton höher": "半ステップ上"}})
            findings = glossary.audit_app_texts(root)
            self.assertEqual(len(findings), 2, findings)
            self.assertTrue(any("半ステップ" in f for f in findings), findings)
            self.assertTrue(any("モード" in f for f in findings), findings)
            self.assertEqual(glossary.audit_app_texts(root, ["en"]), [])

            labels = glossary.official_labels(root, ["Öffne die Übung „Kadenzen“."], ["ja"])
            self.assertEqual(labels, {"Kadenzen": {"ja": "カデンツ"}})

    def test_greek_capitals_match_without_accents(self):
        self.assertTrue(glossary._same_word("Ελάσσονα", glossary._label("ΕΛΑΣΣΟΝΑ")))
        self.assertTrue(glossary._same_word("Όχι ακριβώς", glossary._label("ΟΧΙ ΑΚΡΙΒΩΣ!")))
        self.assertFalse(glossary._same_word("Μείζονα", glossary._label("ΕΛΑΣΣΟΝΑ")))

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
                "noteNames": NOTE_NAMES,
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
                "noteNames": NOTE_NAMES,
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
