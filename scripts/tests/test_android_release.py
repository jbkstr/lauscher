"""android-release.py: lauscher.app/android zeigt immer die neueste veröffentlichte APK."""
import contextlib
import hashlib
import importlib.util
import io
import json
import shutil
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("android_release", ROOT / "scripts/android-release.py")
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def release(version, build, *, draft=False, names=None, data=b"apk-inhalt", published="2026-12-30T23:30:00Z"):
    names = [f"lauscher-{version}-build{build}-release.apk"] if names is None else names
    return {"draft": draft, "published_at": published, "assets": [
        {"name": name, "size": len(data), "digest": f"sha256:{hashlib.sha256(data).hexdigest()}", "url": "https://api.github.com/x"}
        for name in names]}


class PickReleaseTest(unittest.TestCase):
    def test_takes_highest_published_build(self):
        apk = mod.pick_release([
            release("0.99.0-beta", 99), release("1.0.0", 100),
            release("1.1.0", 101, draft=True), release("1.2.0", 102, names=["notizen.txt"]), release("1.3.0", 103, names=[]),
        ])
        self.assertEqual((apk["version"], apk["build"], apk["file"]), ("1.0.0", 100, "lauscher-1.0.0-build100-release.apk"))

    def test_stops_without_apk(self):
        with self.assertRaises(SystemExit):
            mod.pick_release([release("1.0.0", 100, names=[])])

    def test_parts_fit_cloudflare_limit(self):
        self.doCleanups()
        self.assertLessEqual(mod.PART_BYTES, 25 * 1024 * 1024)


class PublishTest(unittest.TestCase):
    def setUp(self):
        self.dir = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.dir)
        self.site, self.out = self.dir / "site", self.dir / "apk"
        (self.site / "android-page").mkdir(parents=True)
        shutil.copy(ROOT / "android-page/release.js", self.site / "android-page/release.js")
        self.addCleanup(setattr, mod, "PART_BYTES", mod.PART_BYTES)
        mod.PART_BYTES = 4

    def page(self):
        return (self.site / "android-page/release.js").read_text(encoding="utf-8")

    def test_writes_page_and_parts(self):
        data = b"apk-inhalt"
        mod.publish(mod.pick_release([release("0.99.0-beta", 123, data=data)]), data, self.site, self.out)
        text = self.page()
        self.assertIn('version: "0.99.0-beta",\n  build: 123,\n', text)
        self.assertIn('date: "2026-12-31",', text, "Datum nach deutscher Zeit")
        self.assertIn("bytes: 10,", text)
        self.assertIn(hashlib.sha256(data).hexdigest(), text)
        self.assertIn('url: "https://lauscher.app/android/lauscher-0.99.0-beta-build123-release.apk"\n};', text)
        info = json.loads((self.out / "android/apk.json").read_text(encoding="utf-8"))
        self.assertEqual((info["version"], info["build"], info["bytes"], len(info["parts"])), ("0.99.0-beta", 123, 10, 3))
        self.assertEqual(b"".join((self.out / "android" / part).read_bytes() for part in info["parts"]), data)

    def test_rejects_damaged_download(self):
        before = self.page()
        apk = mod.pick_release([release("0.99.0-beta", 123)])
        for data in (b"apk-inhalX", b"kurz"):
            with self.assertRaises(SystemExit), contextlib.redirect_stderr(io.StringIO()):
                mod.publish(apk, data, self.site, self.out)
        self.assertEqual(self.page(), before)


if __name__ == "__main__":
    unittest.main()
