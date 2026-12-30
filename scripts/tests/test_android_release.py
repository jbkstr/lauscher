"""android-release.py: trägt genau die passende APK in die Downloadseite ein."""
import hashlib
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


class AndroidReleaseTest(unittest.TestCase):
    def setUp(self):
        self.dir = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.dir)
        (self.dir / "android-page").mkdir()
        shutil.copy(ROOT / "android-page/release.js", self.dir / "android-page/release.js")
        (self.dir / "version.js").write_text('window.X = { name: "0.99.0-beta", build: 123 };\n', encoding="utf-8")

    def run_script(self, name):
        apk = self.dir / name
        apk.write_bytes(b"apk-inhalt")
        return subprocess.run([sys.executable, str(ROOT / "scripts/android-release.py"), str(apk), "--root", str(self.dir)],
                              capture_output=True, text=True)

    def test_writes_matching_release(self):
        result = self.run_script("lauscher-0.99.0-beta-build123-release.apk")
        self.assertEqual(result.returncode, 0, result.stderr)
        text = (self.dir / "android-page/release.js").read_text(encoding="utf-8")
        self.assertIn('version: "0.99.0-beta",\n  build: 123,\n', text)
        self.assertIn("bytes: 10,", text)
        self.assertIn(hashlib.sha256(b"apk-inhalt").hexdigest(), text)
        self.assertIn('/download/v0.99.0-beta/lauscher-0.99.0-beta-build123-release.apk"\n};', text)
        self.assertIn('minAndroid: "7.0",', text)

    def test_rejects_other_version(self):
        before = (self.dir / "android-page/release.js").read_text(encoding="utf-8")
        result = self.run_script("lauscher-0.98.0-beta-build122-release.apk")
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual((self.dir / "android-page/release.js").read_text(encoding="utf-8"), before)


if __name__ == "__main__":
    unittest.main()
