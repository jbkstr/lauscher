"""Integrationstests für i18n-batch.py mit isolierten JS-Quellen."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPTS = Path(__file__).resolve().parents[1]


class I18nBatchTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        (self.root / "i18n").mkdir()
        (self.root / "index.html").write_text('<script src="app.js"></script>', encoding="utf-8")

    def command(self, *args):
        result = subprocess.run([sys.executable, str(SCRIPTS / "i18n-batch.py"),
                                 "--root", self.root, *args], text=True, capture_output=True)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        return result.stdout

    def test_template_interpolations(self):
        (self.root / "app.js").write_text(r'''
const first = `${tr("A", "A")}`;
tr("B", "B");
const nested = `tr("raw", "raw") ${({
    text: `${tf("C {n}", "C {n}", {n: 1})} ${tr("D", "D")}`,
    brace: "}", /* } ` */ pattern: /[}`]/
}).text} \${tr("escaped", "escaped")} ${tr("E", "E")}`;
tr(`static`, `static`);
tr(`dynamic ${tr("F", "F")}`, "dynamic");
tr("inline", "inline", {fr: `${`${1}`} )`, es: "", it: "", pl: "",
    tr: "", uk: "", ur: "", ar: "", nl: "", da: "", no: "", sv: "", el: "", fi: "", pt: "", ja: "", cs: "", ko: "", hu: ""});
tr("G", "G");
''', encoding="utf-8")
        payload = json.loads(self.command("extract"))
        self.assertEqual([item["key"] for item in payload["phrases"]],
                         ["A", "B", "C {n}", "D", "E", "static", "F", "G"])

    def test_quote_translation_preserves_context(self):
        path = self.root / "i18n/quotes.js"
        path.write_text('''registerColocatedQuotes({
  "hero.test": {
    badge: "hero.listen",
    modes: ["interval-melodic"],
    de: "Hör mal",
    en: "Listen",
    fr: "Écoute"
  }
});''', encoding="utf-8")
        args = ("extract", "--file", "i18n/quotes.js")
        payload = json.loads(self.command(*args))
        item, = payload["static"]
        self.assertEqual(item["targetFile"], "i18n/quotes.js")
        self.assertNotIn("fr", item["missing"])
        item["translations"] = {lang: "Test" for lang in item["missing"]}
        batch = self.root / "batch.json"
        batch.write_text(json.dumps(payload), encoding="utf-8")
        self.command("apply", str(batch), "--no-build")
        self.assertIn("vollständig", self.command("status", *args[1:]))
        source = path.read_text(encoding="utf-8")
        for field in ('badge: "hero.listen"', 'modes: ["interval-melodic"]', 'fr: "Écoute"'):
            self.assertIn(field, source)

    def test_achievement_status(self):
        (self.root / "i18n/achievements.js").write_text('''
const ACHIEVEMENTS_I18N = { badge: {
    title: {de: "Titel", en: "Title", fr: "Titre"},
    desc: {de: "Beschreibung"}
}};
''', encoding="utf-8")
        status = self.command("status", "--file", "i18n/achievements.js")
        self.assertIn("i18n/achievements.js: 2", status)
        self.assertIn("badge.title: es, it, nl, da, no, pl, uk, ur, tr, ar, sv, el", status)
        self.assertIn("badge.desc: en, fr, es, it, nl, da, no, pl, uk, ur, tr, ar, sv, el", status)
        self.assertNotIn("vollständig", status)
        self.assertNotIn("badge.title", self.command("status", "--file", "app.js"))


if __name__ == "__main__":
    unittest.main()
