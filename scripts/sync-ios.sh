#!/bin/bash
# Lauscher • Klont alle benötigten Web-Dateien in das Capacitor-iOS-Projekt (/www),
# richtet Capacitor 8 (SPM), Safe-Area-/WebView-Optionen (contentInset: "never",
# scrollEnabled: false), native Plugins (scripts/ios/*.swift), Startbild und Info.plist ein,
# synchronisiert iOS und öffnet Xcode.
#
# Verwendung:
#   ./scripts/sync-ios.sh                     # Synct nach ~/Documents/lauscher-ios & öffnet Xcode
#   ./scripts/sync-ios.sh /pfad/zum/projekt   # Eigenes Zielverzeichnis verwenden
#   ./scripts/sync-ios.sh --fresh             # Erstellt ios/-Ordner komplett neu
#   ./scripts/sync-ios.sh --no-open           # Nur klonen & syncen, Xcode nicht öffnen
#   ./scripts/sync-ios.sh --skip-build        # Build/Check überspringen (z. B. nach scripts/finish.py)
#   ./scripts/sync-ios.sh --audit             # Führt zusätzlich npm audit im iOS-Projekt aus

set -euo pipefail

export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if [ -s "$HOME/.nvm/nvm.sh" ]; then
  # shellcheck disable=SC1091
  . "$HOME/.nvm/nvm.sh"
fi

# Gepinnte Capacitor-Versionen (synchron mit scripts/sync-android.sh & legal.js)
CAP_CORE_VERSION="8.6.2"
CAP_CLI_VERSION="8.6.2"
CAP_IOS_VERSION="8.6.2"
CAP_APP_VERSION="8.1.2"
CAP_FILESYSTEM_VERSION="8.1.5"
CAP_SHARE_VERSION="8.0.3"
CAP_LOCAL_NOTIFICATIONS_VERSION="8.3.1"
CAP_HAPTICS_VERSION="8.0.2"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
TARGET_DIR="$HOME/Documents/lauscher-ios"
FRESH_IOS=0
OPEN_XCODE=1
SKIP_BUILD=0
RUN_AUDIT=0
TARGET_DIR_SET=0

for arg in "$@"; do
  case "$arg" in
    --fresh)
      FRESH_IOS=1
      ;;
    --no-open)
      OPEN_XCODE=0
      ;;
    --skip-build)
      SKIP_BUILD=1
      ;;
    --audit)
      RUN_AUDIT=1
      ;;
    -h|--help)
      sed -n '2,13p' "$0"
      exit 0
      ;;
    -*)
      echo "Fehler: Unbekannte Option '$arg' (Hilfe: $0 --help)." >&2
      exit 2
      ;;
    *)
      if [ "$TARGET_DIR_SET" -eq 1 ]; then
        echo "Fehler: Mehr als ein Zielordner angegeben ('$TARGET_DIR' und '$arg')." >&2
        exit 2
      fi
      TARGET_DIR="$arg"
      TARGET_DIR_SET=1
      ;;
  esac
done

for cmd in node npm npx python3; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "Fehler: '$cmd' nicht im PATH gefunden ($PATH)." >&2
    exit 1
  fi
done

if ! xcodebuild -version >/dev/null 2>&1; then
  echo "Hinweis: Xcode scheint noch nicht aktiv zu sein (xcodebuild -version fehlgeschlagen)." >&2
  echo "         Prüfe ggf.: sudo xcode-select -s /Applications/Xcode.app/Contents/Developer" >&2
fi

mkdir -p "$TARGET_DIR"
TARGET_DIR="$(cd "$TARGET_DIR" && pwd)"
WWW_DIR="$TARGET_DIR/www"

echo "1/4 • Prüfe Projekt-Skripte & baue Mobile-Bundle …"
"$REPO_ROOT/scripts/samples.sh" pull --if-missing
if [ "$SKIP_BUILD" -eq 0 ]; then
  python3 "$REPO_ROOT/scripts/build-i18n.py" >/dev/null
  python3 "$REPO_ROOT/scripts/build-knowledge.py" >/dev/null
  python3 "$REPO_ROOT/scripts/build-sw.py" >/dev/null
  python3 "$REPO_ROOT/scripts/check-project.py" --no-bundle
  python3 "$REPO_ROOT/scripts/build-mobile-bundle.py" >/dev/null
else
  echo "      (Build & Projekt-Check per --skip-build übersprungen)"
fi

echo "2/4 • Klone Lauscher-Webdateien sauber nach $WWW_DIR …"
rm -rf "$WWW_DIR"
mkdir -p "$WWW_DIR/css/fonts" "$WWW_DIR/samples"

# Alle lokalen CSS- und JS-Dateien dynamisch aus index.html auslesen (inkl. Unterordner wie js/*.js)
python3 - "$REPO_ROOT/index.html" "$REPO_ROOT" "$WWW_DIR" <<'PYEOF'
import re, shutil, sys
from pathlib import Path

index_path = Path(sys.argv[1])
repo_root = Path(sys.argv[2])
www_dir = Path(sys.argv[3])
html = index_path.read_text(encoding="utf-8")

rels = ["index.html"]
for pattern in (
    r'<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>',
    r'<script\b[^>]*\s(?:data-lazy-)?src="([^"]+)"[^>]*></script>',
):
    for match in re.findall(pattern, html):
        if re.match(r"^(https?:|//|data:)", match, re.I):
            continue
        if match not in rels:
            rels.append(match)

for rel in rels:
    src = repo_root / rel
    if not src.is_file():
        sys.exit(f"Fehler: In index.html referenzierte Datei fehlt: {rel}")
    dst = www_dir / rel
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dst)
PYEOF

# Alle Schriftordner samt Lizenz übernehmen, damit neue Schriften (z. B. LauscherSansGreek) nicht vergessen werden
for font_dir in "$REPO_ROOT"/css/fonts/*/; do
  font_name="$(basename "$font_dir")"
  mkdir -p "$WWW_DIR/css/fonts/$font_name"
  cp "$font_dir"*.woff2 "$WWW_DIR/css/fonts/$font_name/"
  if [ -f "${font_dir}OFL.txt" ]; then
    cp "${font_dir}OFL.txt" "$WWW_DIR/css/fonts/$font_name/"
  fi
done
mkdir -p "$WWW_DIR/icons" "$WWW_DIR/css/icons"
if [ -d "$REPO_ROOT/samples/splash" ]; then
  mkdir -p "$WWW_DIR/samples/splash"
  cp "$REPO_ROOT"/samples/splash/*.webp "$WWW_DIR/samples/splash/"
fi
cp "$REPO_ROOT/css/icons/app-icon.jpg" "$WWW_DIR/css/icons/"
if ls "$REPO_ROOT"/icons/*.png >/dev/null 2>&1; then
  cp "$REPO_ROOT"/icons/*.png "$WWW_DIR/icons/"
fi

echo "3/4 • Prüfe Capacitor & Plugins (ios, app, filesystem, share, local-notifications, haptics) in $TARGET_DIR …"
cd "$TARGET_DIR"

if [ ! -f "$TARGET_DIR/package.json" ]; then
  npm init -y >/dev/null
fi

NPM_INSTALL_FLAGS=(--save-exact --no-fund)
if [ "$RUN_AUDIT" -eq 0 ]; then
  NPM_INSTALL_FLAGS+=(--no-audit)
fi

if [ ! -d "$TARGET_DIR/node_modules/@capacitor/core" ] || [ ! -d "$TARGET_DIR/node_modules/@capacitor/ios" ]; then
  npm install "${NPM_INSTALL_FLAGS[@]}" \
    "@capacitor/core@${CAP_CORE_VERSION}" \
    "@capacitor/cli@${CAP_CLI_VERSION}" \
    "@capacitor/ios@${CAP_IOS_VERSION}" \
    "@capacitor/app@${CAP_APP_VERSION}" \
    "@capacitor/filesystem@${CAP_FILESYSTEM_VERSION}" \
    "@capacitor/share@${CAP_SHARE_VERSION}" \
    "@capacitor/haptics@${CAP_HAPTICS_VERSION}" \
    "@capacitor/local-notifications@${CAP_LOCAL_NOTIFICATIONS_VERSION}"
fi

MISSING_PLUGINS=()
[ ! -d "$TARGET_DIR/node_modules/@capacitor/app" ] && MISSING_PLUGINS+=("@capacitor/app@${CAP_APP_VERSION}")
[ ! -d "$TARGET_DIR/node_modules/@capacitor/filesystem" ] && MISSING_PLUGINS+=("@capacitor/filesystem@${CAP_FILESYSTEM_VERSION}")
[ ! -d "$TARGET_DIR/node_modules/@capacitor/share" ] && MISSING_PLUGINS+=("@capacitor/share@${CAP_SHARE_VERSION}")
[ ! -d "$TARGET_DIR/node_modules/@capacitor/haptics" ] && MISSING_PLUGINS+=("@capacitor/haptics@${CAP_HAPTICS_VERSION}")
[ ! -d "$TARGET_DIR/node_modules/@capacitor/local-notifications" ] && MISSING_PLUGINS+=("@capacitor/local-notifications@${CAP_LOCAL_NOTIFICATIONS_VERSION}")
if [ ${#MISSING_PLUGINS[@]} -gt 0 ]; then
  npm install "${NPM_INSTALL_FLAGS[@]}" "${MISSING_PLUGINS[@]}"
fi

# Gepinnte Versionen erzwingen: Weicht ein installiertes Paket (oder sein Eintrag in package.json,
# z. B. „^8.6.2“) vom Pin ab, wird es exakt neu installiert. npm hält den Stand in package-lock.json
# des nativen Projekts fest (liegt außerhalb des Repos).
list_capacitor_pin_mismatches() {
  node -e '
    const fs = require("fs");
    const names = ["@capacitor/core", "@capacitor/cli", "@capacitor/ios", "@capacitor/app",
      "@capacitor/filesystem", "@capacitor/share", "@capacitor/local-notifications", "@capacitor/haptics"];
    let deps = {};
    try {
      const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
      deps = Object.assign({}, pkg.devDependencies, pkg.dependencies);
    } catch (_) {}
    names.forEach((name, i) => {
      const want = process.argv[i + 1];
      let got = "";
      try {
        got = JSON.parse(fs.readFileSync(`node_modules/${name}/package.json`, "utf8")).version;
      } catch (_) {}
      if (got !== want || deps[name] !== want) console.log(`${name}@${want}`);
    });
  ' "$CAP_CORE_VERSION" "$CAP_CLI_VERSION" "$CAP_IOS_VERSION" "$CAP_APP_VERSION" "$CAP_FILESYSTEM_VERSION" "$CAP_SHARE_VERSION" "$CAP_LOCAL_NOTIFICATIONS_VERSION" "$CAP_HAPTICS_VERSION"
}

PIN_MISMATCHES=()
while IFS= read -r spec; do
  [ -n "$spec" ] && PIN_MISMATCHES+=("$spec")
done < <(list_capacitor_pin_mismatches)
if [ ${#PIN_MISMATCHES[@]} -gt 0 ]; then
  echo "  → Setze abweichende Capacitor-Pakete auf die gepinnten Versionen: ${PIN_MISMATCHES[*]}"
  npm install "${NPM_INSTALL_FLAGS[@]}" "${PIN_MISMATCHES[@]}"
  if [ -n "$(list_capacitor_pin_mismatches)" ]; then
    echo "Fehler: Capacitor-Versionen weichen weiter von den Pins ab:" >&2
    list_capacitor_pin_mismatches >&2
    exit 1
  fi
fi

if [ "$RUN_AUDIT" -eq 1 ]; then
  echo "  → Sicherheitsprüfung (npm audit --omit=dev) …"
  npm audit --omit=dev
fi

if [ ! -f "$TARGET_DIR/capacitor.config.json" ] && [ ! -f "$TARGET_DIR/capacitor.config.ts" ] && [ ! -f "$TARGET_DIR/capacitor.config.js" ]; then
  cat > "$TARGET_DIR/capacitor.config.json" <<'EOF'
{
  "appId": "de.jbkstr.lauscher",
  "appName": "Lauscher",
  "webDir": "www",
  "ios": {
    "contentInset": "never",
    "scrollEnabled": false,
    "allowsLinkPreview": false
  },
  "plugins": {
    "SystemBars": {
      "style": "LIGHT",
      "insetsHandling": "css",
      "initialViewportFitValueHint": "cover"
    }
  }
}
EOF
elif [ -f "$TARGET_DIR/capacitor.config.json" ]; then
  node -e '
    const fs = require("fs");
    const p = process.argv[1];
    const cfg = JSON.parse(fs.readFileSync(p, "utf8"));
    cfg.ios = {
      ...(cfg.ios || {}),
      contentInset: "never",
      scrollEnabled: false,
      allowsLinkPreview: false
    };
    cfg.plugins = cfg.plugins || {};
    cfg.plugins.SystemBars = {
      style: "LIGHT",
      insetsHandling: "css",
      initialViewportFitValueHint: "cover",
      ...(cfg.plugins.SystemBars || {})
    };
    fs.writeFileSync(p, JSON.stringify(cfg, null, 2) + "\n");
  ' "$TARGET_DIR/capacitor.config.json"
fi

if [ "$FRESH_IOS" -eq 1 ] && [ -d "$TARGET_DIR/ios" ]; then
  echo "  → --fresh aktiv: Erstelle ios/-Ordner neu …"
  rm -rf "$TARGET_DIR/ios"
fi

if [ ! -d "$TARGET_DIR/ios" ]; then
  npx cap add ios --packagemanager SPM
fi

# Info.plist pflegen: Statusbar-Steuerung zur Laufzeit, Mikrofon- & Bluetooth-MIDI-Erklärung,
# Hoch- & Querformat, Schnellzugriffe am App-Symbol sowie App-Export-Flag.
# Texte hier auf Englisch: Sie gelten für alle Sprachen ohne eigene InfoPlist.strings (weiter unten).
INFO_PLIST="$TARGET_DIR/ios/App/App/Info.plist"
if [ -f "$INFO_PLIST" ]; then
  python3 - "$INFO_PLIST" <<'PYEOF'
import plistlib, sys
from pathlib import Path

plist_path = Path(sys.argv[1])
with plist_path.open("rb") as f:
    data = plistlib.load(f)

changed = False
updates = {
    "UIViewControllerBasedStatusBarAppearance": True,
    "NSMicrophoneUsageDescription": "Lauscher uses the microphone only on your device, for the tuner and singing exercises. Nothing is recorded or sent.",
    "NSCameraUsageDescription": "Lauscher uses the camera only to read the QR code for syncing your devices. The images stay on your device and are not saved.",
    "NSBluetoothAlwaysUsageDescription": "Lauscher uses Bluetooth only on your device, to connect wireless Bluetooth MIDI instruments (keyboards and digital pianos). No data is sent.",
    "UISupportedInterfaceOrientations": [
        "UIInterfaceOrientationPortrait",
        "UIInterfaceOrientationLandscapeLeft",
        "UIInterfaceOrientationLandscapeRight",
    ],
    "UISupportedInterfaceOrientations~ipad": [
        "UIInterfaceOrientationPortrait",
        "UIInterfaceOrientationPortraitUpsideDown",
        "UIInterfaceOrientationLandscapeLeft",
        "UIInterfaceOrientationLandscapeRight",
    ],
    "ITSAppUsesNonExemptEncryption": False,
    # Geteilte Links aus „In der App öffnen“ (js/shared-links.js)
    "CFBundleURLTypes": [{"CFBundleURLName": "de.jbkstr.lauscher", "CFBundleURLSchemes": ["lauscher"]}],
    # Schnellzugriffe beim langen Drücken auf das App-Symbol (scripts/ios/LauscherAppSupport.swift). Ziele wie in manifest.webmanifest
    "UIApplicationShortcutItems": [
        {
            "UIApplicationShortcutItemType": f"de.jbkstr.lauscher.{key}",
            "UIApplicationShortcutItemTitle": title,
            "UIApplicationShortcutItemIconSymbolName": symbol,
            "UIApplicationShortcutItemUserInfo": {"go": target},
        }
        for key, title, symbol, target in (
            ("round", "Daily round", "calendar", "open/round"),
            ("tuner", "Tuner", "tuningfork", "tool/tuner"),
            ("metronome", "Metronome", "metronome", "tool/metronome"),
        )
    ],
}

for key, value in updates.items():
    if data.get(key) != value:
        data[key] = value
        changed = True

if changed:
    with plist_path.open("wb") as f:
        plistlib.dump(data, f, sort_keys=False)
    print("  → Info.plist aktualisiert (StatusBarAppearance, Mikrofon- & Bluetooth-MIDI-Hinweis, Hoch-/Querformat, Schnellzugriffe, lauscher://-Links)")
PYEOF
fi

# Startbild in Lauschers Grundfarbe, hell und dunkel. Capacitors Vorlage zeigt auch im Dunkelmodus ein weißes Bild mit
# dem Capacitor-Logo. Farben wie lauscher_window_background in scripts/android/res (--bg-base der Waldlichtung).
# Ein selbst gestaltetes LaunchScreen.storyboard (ohne Bild „Splash“ und ohne unsere Farbe) bleibt unangetastet.
python3 - "$TARGET_DIR/ios/App/App" <<'PYEOF'
import json, sys
from pathlib import Path

app = Path(sys.argv[1])
storyboard = app / "Base.lproj/LaunchScreen.storyboard"
if not storyboard.is_file():
    sys.exit(0)

def rgb(hex_color):
    return [int(hex_color[i:i + 2], 16) for i in (1, 3, 5)]

LIGHT, DARK = "#FAF7F2", "#191C21"

def entry(hex_color, dark=False):
    red, green, blue = (f"0x{value:02X}" for value in rgb(hex_color))
    color = {"color-space": "srgb", "components": {"alpha": "1.000", "red": red, "green": green, "blue": blue}}
    appearance = {"appearances": [{"appearance": "luminosity", "value": "dark"}]} if dark else {}
    return {"idiom": "universal", **appearance, "color": color}

colorset = app / "Assets.xcassets/LauscherBackground.colorset"
colorset.mkdir(parents=True, exist_ok=True)
contents = {"colors": [entry(LIGHT), entry(DARK, dark=True)], "info": {"author": "xcode", "version": 1}}
(colorset / "Contents.json").write_text(json.dumps(contents, indent=2) + "\n", encoding="utf-8")

current = storyboard.read_text(encoding="utf-8")
if 'image="Splash"' not in current and 'name="LauscherBackground"' not in current:
    print("  ⚠ LaunchScreen.storyboard ist selbst gestaltet und bleibt, wie es ist")
    sys.exit(0)
red, green, blue = (f"{value / 255:.6f}" for value in rgb(LIGHT))
new = f"""<?xml version="1.0" encoding="UTF-8"?>
<document type="com.apple.InterfaceBuilder3.CocoaTouch.Storyboard.XIB" version="3.0" toolsVersion="17132" targetRuntime="iOS.CocoaTouch" propertyAccessControl="none" useAutolayout="YES" launchScreen="YES" useTraitCollections="YES" useSafeAreas="YES" colorMatched="YES" initialViewController="01J-lp-oVM">
    <device id="retina4_7" orientation="portrait" appearance="light"/>
    <dependencies>
        <deployment identifier="iOS"/>
        <plugIn identifier="com.apple.InterfaceBuilder.IBCocoaTouchPlugin" version="17105"/>
        <capability name="Named colors" minToolsVersion="9.0"/>
        <capability name="documents saved in the Xcode 8 format" minToolsVersion="8.0"/>
    </dependencies>
    <scenes>
        <!--View Controller-->
        <scene sceneID="EHf-IW-A2E">
            <objects>
                <viewController id="01J-lp-oVM" sceneMemberID="viewController">
                    <view key="view" contentMode="scaleToFill" id="snD-IY-ifK">
                        <rect key="frame" x="0.0" y="0.0" width="375" height="667"/>
                        <autoresizingMask key="autoresizingMask" widthSizable="YES" heightSizable="YES"/>
                        <color key="backgroundColor" name="LauscherBackground"/>
                    </view>
                </viewController>
                <placeholder placeholderIdentifier="IBFirstResponder" id="iYj-Kq-Ea1" userLabel="First Responder" sceneMemberID="firstResponder"/>
            </objects>
            <point key="canvasLocation" x="53" y="375"/>
        </scene>
    </scenes>
    <resources>
        <namedColor name="LauscherBackground">
            <color red="{red}" green="{green}" blue="{blue}" alpha="1" colorSpace="custom" customColorSpace="sRGB"/>
        </namedColor>
    </resources>
</document>
"""
if new != current:
    storyboard.write_text(new, encoding="utf-8")
    print("  → Startbild in Lauschers Grundfarbe gesetzt (hell und dunkel)")
PYEOF

# Berechtigungstexte und Schnellzugriffe je Sprache. Die Schlüssel der Schnellzugriffe sind die englischen Titel aus Info.plist,
# ihre Übersetzungen stehen wörtlich so in i18n/static.js.
python3 - "$TARGET_DIR/ios/App" <<'PYEOF'
import re, shutil, subprocess, sys
from pathlib import Path

app_dir = Path(sys.argv[1])
pbx_path = app_dir / "App.xcodeproj/project.pbxproj"
if not pbx_path.is_file():
    sys.exit(0)

STRINGS = {
    "de": {
        "NSMicrophoneUsageDescription": "Lauscher nutzt das Mikrofon ausschließlich lokal auf dem Gerät für das Stimmgerät und Mitsing-Übungen. Es wird nichts aufgenommen oder übertragen.",
        "NSCameraUsageDescription": "Lauscher nutzt die Kamera nur, um den QR-Code für den Abgleich deiner Geräte zu lesen. Die Bilder bleiben auf dem Gerät und werden nicht gespeichert.",
        "NSBluetoothAlwaysUsageDescription": "Lauscher nutzt Bluetooth ausschließlich lokal auf dem Gerät, um kabellose Bluetooth-MIDI-Instrumente (Keyboards und Digitalpianos) zu verbinden. Es werden keine Daten übertragen.",
        "Daily round": "Tagesrunde",
        "Tuner": "Stimmgerät",
        "Metronome": "Metronom",
    },
    # Englisch steht schon in Info.plist. Die Datei braucht es trotzdem, damit iOS Englisch als Sprache der App kennt
    "en": {"Daily round": "Daily round", "Tuner": "Tuner", "Metronome": "Metronome"},
}

def quoted(text):
    return '"' + text.replace("\\", "\\\\").replace('"', '\\"') + '"'

for lang, entries in STRINGS.items():
    folder = app_dir / "App" / f"{lang}.lproj"
    folder.mkdir(exist_ok=True)
    lines = ["/* Von scripts/sync-ios.sh erzeugt */"] + [f"{quoted(key)} = {quoted(value)};" for key, value in entries.items()]
    (folder / "InfoPlist.strings").write_text("\n".join(lines) + "\n", encoding="utf-8")

s = pbx_path.read_text(encoding="utf-8")
if "InfoPlist.strings" in s:
    sys.exit(0)

def insert(text, pattern, addition, before=False):
    match = re.search(pattern, text, flags=re.S)
    if not match:
        sys.exit(f"Fehler: project.pbxproj passt nicht zur Vorlage für InfoPlist.strings ({pattern})")
    at = match.start() if before else match.end()
    return text[:at] + addition + text[at:]

GROUP_ID, BUILD_ID = "4C4155534348455200030001", "4C4155534348455200030002"
refs = {lang: f"4C41555343484552000300{16 + i:02X}" for i, lang in enumerate(STRINGS)}
new = insert(s, r"/\* End PBXBuildFile section \*/", f"\t\t{BUILD_ID} /* InfoPlist.strings in Resources */ = {{isa = PBXBuildFile; fileRef = {GROUP_ID} /* InfoPlist.strings */; }};\n", before=True)
new = insert(new, r"/\* End PBXFileReference section \*/", "".join(
    f'\t\t{ref} /* {lang} */ = {{isa = PBXFileReference; lastKnownFileType = text.plist.strings; name = {lang}; path = {lang}.lproj/InfoPlist.strings; sourceTree = "<group>"; }};\n'
    for lang, ref in refs.items()), before=True)
new = insert(new, r"[ \t]*[0-9A-F]{24} /\* Info\.plist \*/,\n", f"\t\t\t\t{GROUP_ID} /* InfoPlist.strings */,\n")
new = insert(new, r"/\* Begin PBXResourcesBuildPhase section \*/.*?files = \(\n", f"\t\t\t\t{BUILD_ID} /* InfoPlist.strings in Resources */,\n")
children = "".join(f"\t\t\t\t{ref} /* {lang} */,\n" for lang, ref in refs.items())
new = insert(new, r"/\* End PBXVariantGroup section \*/", f"\t\t{GROUP_ID} /* InfoPlist.strings */ = {{\n\t\t\tisa = PBXVariantGroup;\n\t\t\tchildren = (\n{children}\t\t\t);\n\t\t\tname = InfoPlist.strings;\n\t\t\tsourceTree = \"<group>\";\n\t\t}};\n", before=True)
regions = re.search(r"knownRegions = \((.*?)\);", new, flags=re.S)
if not regions:
    sys.exit("Fehler: knownRegions in project.pbxproj nicht gefunden")
known = re.findall(r'[\w-]+', regions.group(1))
missing = "".join(f"\t\t\t\t{lang},\n" for lang in STRINGS if lang not in known)
new = insert(new, r"knownRegions = \(\n", missing)

pbx_path.write_text(new, encoding="utf-8")
if shutil.which("plutil"):
    res = subprocess.run(["plutil", "-lint", str(pbx_path)], capture_output=True, text=True)
    if res.returncode != 0:
        pbx_path.write_text(s, encoding="utf-8")
        sys.exit(f"Fehler: project.pbxproj nach InfoPlist.strings-Eintrag ungültig: {res.stderr or res.stdout}")
print("  → InfoPlist.strings (Deutsch, Englisch) in project.pbxproj eingetragen")
PYEOF

# Native Audio-Kategorie: Ohne navigator.audioSession (WebKit erst ab iOS 17, Mindestziel ist iOS 15)
# folgt Web Audio im WKWebView dem Stummschalter – die App bliebe auf lautlos gestellten iPhones still.
# AVAudioSession „.playback“ beim Start beheben das; ab iOS 17 setzt audio.js die Kategorie zusätzlich
# per navigator.audioSession (inkl. „play-and-record“ fürs Mikrofon).
# Dazu der Backup-Ausschluss und die Schnellzugriffe (scripts/ios/LauscherAppSupport.swift). Die Methode für Schnellzugriffe
# im AppDelegate gilt nur für ältere Projekte ohne SceneDelegate.swift.
# Marker LAUSCHER_AUDIO_SESSION: bei Änderungen an der Vorlage hochzählen, damit bestehende Projekte neu geschrieben werden.
APP_DELEGATE="$TARGET_DIR/ios/App/App/AppDelegate.swift"
if [ -f "$APP_DELEGATE" ]; then
  python3 - "$APP_DELEGATE" <<'PYEOF'
import re, sys
from pathlib import Path

path = Path(sys.argv[1])
s = path.read_text(encoding="utf-8")
marker = "LAUSCHER_AUDIO_SESSION v2"
if marker in s:
    sys.exit(0)

# Ältere Fassung des Blocks entfernen
s = re.sub(r"\n[ \t]*// LAUSCHER_AUDIO_SESSION v\d+.*?// LAUSCHER_AUDIO_SESSION_END[^\n]*", "", s, flags=re.S)
s = re.sub(r"\n*[ \t]*// LAUSCHER_SHORTCUTS v\d+.*?// LAUSCHER_SHORTCUTS_END[^\n]*", "", s, flags=re.S)

launch = re.search(r"func application\(\s*_ application: UIApplication,\s*didFinishLaunchingWithOptions[^{]*\{[^\n]*\n", s)
if not launch or "import UIKit\n" not in s:
    print("  ⚠ AppDelegate.swift: didFinishLaunchingWithOptions nicht gefunden – Audio-Kategorie nicht gesetzt", file=sys.stderr)
    sys.exit(0)

block = r'''        // LAUSCHER_AUDIO_SESSION v2 (gesetzt von scripts/sync-ios.sh): Wiedergabe auch bei Stummschalter, kein iCloud-Backup
        do {
            try AVAudioSession.sharedInstance().setCategory(.playback, mode: .default)
        } catch {
            print("Lauscher: AVAudioSession-Kategorie konnte nicht gesetzt werden: \(error)")
        }
        LauscherBackupExclusion.install()
        // LAUSCHER_AUDIO_SESSION_END
'''
shortcuts = r'''
    // LAUSCHER_SHORTCUTS v1 (gesetzt von scripts/sync-ios.sh)
    func application(_ application: UIApplication, performActionFor shortcutItem: UIApplicationShortcutItem, completionHandler: @escaping (Bool) -> Void) {
        completionHandler(LauscherShortcuts.open(shortcutItem))
    }
    // LAUSCHER_SHORTCUTS_END
'''
s = s[:launch.end()] + block + s[launch.end():]
s = s.rstrip()
if s.endswith("}"):
    s = s[:-1].rstrip() + "\n" + shortcuts + "}\n"
if "import AVFoundation" not in s:
    s = s.replace("import UIKit\n", "import UIKit\nimport AVFoundation\n", 1)
path.write_text(s, encoding="utf-8")
print("  → AppDelegate.swift: AVAudioSession-Kategorie .playback (Stummschalter), Backup-Ausschluss und Schnellzugriffe gesetzt")
PYEOF
fi

# App Privacy Manifest (PrivacyInfo.xcprivacy) anlegen & in project.pbxproj als Resource einbinden,
# falls es noch nicht existiert (App-Store-/TestFlight-Konformität, ITMS-91053).
IOS_APP_DIR="$TARGET_DIR/ios/App/App"
PBXPROJ_APP="$TARGET_DIR/ios/App/App.xcodeproj/project.pbxproj"
PRIVACY_MANIFEST="$IOS_APP_DIR/PrivacyInfo.xcprivacy"
if [ -d "$IOS_APP_DIR" ]; then
  if [ ! -f "$PRIVACY_MANIFEST" ]; then
    cat > "$PRIVACY_MANIFEST" <<'PLISTEOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>NSPrivacyTracking</key>
	<false/>
	<key>NSPrivacyTrackingDomains</key>
	<array/>
	<key>NSPrivacyCollectedDataTypes</key>
	<array/>
	<key>NSPrivacyAccessedAPITypes</key>
	<array/>
</dict>
</plist>
PLISTEOF
    if command -v plutil >/dev/null 2>&1; then
      plutil -lint "$PRIVACY_MANIFEST" >/dev/null || { echo "Fehler: PrivacyInfo.xcprivacy ungültig" >&2; rm -f "$PRIVACY_MANIFEST"; exit 1; }
    fi
    echo "  → PrivacyInfo.xcprivacy neu angelegt"
  fi

  if [ -f "$PRIVACY_MANIFEST" ] && [ -f "$PBXPROJ_APP" ]; then
    python3 - "$PBXPROJ_APP" <<'PYEOF'
import re, shutil, subprocess, sys
from pathlib import Path

pbx_path = Path(sys.argv[1])
s = pbx_path.read_text(encoding="utf-8")
if "PrivacyInfo.xcprivacy" in s:
    sys.exit(0)

FILE_REF_ID = "4C4155534348455200020001"
BUILD_FILE_ID = "4C4155534348455200020002"

s_new = s

# PBXBuildFile
build_line = f'\t\t{BUILD_FILE_ID} /* PrivacyInfo.xcprivacy in Resources */ = {{isa = PBXBuildFile; fileRef = {FILE_REF_ID} /* PrivacyInfo.xcprivacy */; }};\n'
if "/* End PBXBuildFile section */" not in s_new:
    sys.exit("Fehler: PBXBuildFile-Abschnitt in project.pbxproj nicht gefunden")
s_new = s_new.replace("/* End PBXBuildFile section */", build_line + "/* End PBXBuildFile section */", 1)

# PBXFileReference
ref_line = f'\t\t{FILE_REF_ID} /* PrivacyInfo.xcprivacy */ = {{isa = PBXFileReference; lastKnownFileType = text.xml; path = PrivacyInfo.xcprivacy; sourceTree = "<group>"; }};\n'
if "/* End PBXFileReference section */" not in s_new:
    sys.exit("Fehler: PBXFileReference-Abschnitt in project.pbxproj nicht gefunden")
s_new = s_new.replace("/* End PBXFileReference section */", ref_line + "/* End PBXFileReference section */", 1)

# App-PBXGroup (direkt nach Info.plist oder AppDelegate.swift)
group_pat = re.compile(r'([ \t]*[0-9A-F]{24} /\* Info\.plist \*/,\n)')
if not group_pat.search(s_new):
    group_pat = re.compile(r'([ \t]*[0-9A-F]{24} /\* AppDelegate\.swift \*/,\n)')
if not group_pat.search(s_new):
    sys.exit("Fehler: Info.plist/AppDelegate.swift in PBXGroup nicht gefunden")
s_new = group_pat.sub(rf'\1\t\t\t\t{FILE_REF_ID} /* PrivacyInfo.xcprivacy */,\n', s_new, count=1)

# PBXResourcesBuildPhase (in die erste files = (...) Liste innerhalb des Resources-Abschnitts)
res_sec = re.search(
    r'(/\* Begin PBXResourcesBuildPhase section \*/.*?files = \(\n)',
    s_new,
    flags=re.S,
)
if not res_sec:
    sys.exit("Fehler: PBXResourcesBuildPhase in project.pbxproj nicht gefunden")
insert_pos = res_sec.end()
s_new = s_new[:insert_pos] + f'\t\t\t\t{BUILD_FILE_ID} /* PrivacyInfo.xcprivacy in Resources */,\n' + s_new[insert_pos:]

pbx_path.write_text(s_new, encoding="utf-8")
if shutil.which("plutil"):
    res = subprocess.run(["plutil", "-lint", str(pbx_path)], capture_output=True, text=True)
    if res.returncode != 0:
        pbx_path.write_text(s, encoding="utf-8")
        sys.exit(f"Fehler: project.pbxproj nach PrivacyInfo.xcprivacy-Eintrag ungültig: {res.stderr or res.stdout}")
print("  → PrivacyInfo.xcprivacy in project.pbxproj eingetragen")
PYEOF
  fi
fi

# Native Plugins und Bausteine (scripts/ios/*.swift) kopieren & im Xcode-Projekt sowie BridgeViewController registrieren
if [ -d "$IOS_APP_DIR" ]; then
  cp "$REPO_ROOT"/scripts/ios/*.swift "$IOS_APP_DIR/"

  # 1) Swift-Dateien idempotent in project.pbxproj eintragen. Kennungen nie ändern, sie stehen schon in bestehenden Projekten
  PBXPROJ_SWIFT="$TARGET_DIR/ios/App/App.xcodeproj/project.pbxproj"
  if [ -f "$PBXPROJ_SWIFT" ]; then
    python3 - "$PBXPROJ_SWIFT" "$REPO_ROOT"/scripts/ios/*.swift <<'PYEOF'
import re, shutil, subprocess, sys
from pathlib import Path

IDS = {
    "MidiInputPlugin.swift": ("4C4155534348455200010001", "4C4155534348455200010002"),
    "RawAudioTunerPlugin.swift": ("4C4155534348455200010003", "4C4155534348455200010004"),
    "ScreenWakePlugin.swift": ("4C4155534348455200010005", "4C4155534348455200010006"),
    "LauscherAppSupport.swift": ("4C4155534348455200010007", "4C4155534348455200010008"),
}

pbx_path = Path(sys.argv[1])
s = pbx_path.read_text(encoding="utf-8")
s_new = s

def insert(text, pattern, addition, before=False):
    match = re.search(pattern, text)
    if not match:
        sys.exit(f"Fehler: {pattern} in project.pbxproj nicht gefunden")
    at = match.start() if before else match.end()
    return text[:at] + addition + text[at:]

added = []
for name in (Path(arg).name for arg in sys.argv[2:]):
    if name in s_new:
        continue
    if name not in IDS:
        sys.exit(f"Fehler: {name} braucht eigene Kennungen in scripts/sync-ios.sh (IDS)")
    ref_id, build_id = IDS[name]
    s_new = insert(s_new, r"/\* End PBXBuildFile section \*/", f"\t\t{build_id} /* {name} in Sources */ = {{isa = PBXBuildFile; fileRef = {ref_id} /* {name} */; }};\n", before=True)
    s_new = insert(s_new, r"/\* End PBXFileReference section \*/", f'\t\t{ref_id} /* {name} */ = {{isa = PBXFileReference; lastKnownFileType = sourcecode.swift; path = {name}; sourceTree = "<group>"; }};\n', before=True)
    s_new = insert(s_new, r"[ \t]*[0-9A-F]{24} /\* AppDelegate\.swift \*/,\n", f"\t\t\t\t{ref_id} /* {name} */,\n")
    s_new = insert(s_new, r"[ \t]*[0-9A-F]{24} /\* AppDelegate\.swift in Sources \*/,\n", f"\t\t\t\t{build_id} /* {name} in Sources */,\n")
    added.append(name)
if not added:
    sys.exit(0)

pbx_path.write_text(s_new, encoding="utf-8")
if shutil.which("plutil"):
    res = subprocess.run(["plutil", "-lint", str(pbx_path)], capture_output=True, text=True)
    if res.returncode != 0:
        pbx_path.write_text(s, encoding="utf-8")
        sys.exit(f"Fehler: project.pbxproj nach den Swift-Einträgen ungültig: {res.stderr or res.stdout}")
print(f"  → {', '.join(added)} in project.pbxproj eingetragen")
PYEOF
  fi

  # 2) SceneDelegate.swift: CAPBridgeViewController() auf LauscherBridgeViewController() umstellen.
  # Die Klasse LauscherBridgeViewController lebt direkt in MidiInputPlugin.swift (funktioniert damit auch
  # in älteren Projekten ohne SceneDelegate.swift). Eventuelle Alt-Definitionen (v1) hier entfernen.
  SCENE_DELEGATE="$IOS_APP_DIR/SceneDelegate.swift"
  if [ -f "$SCENE_DELEGATE" ]; then
    python3 - "$SCENE_DELEGATE" <<'PYEOF'
import re, sys
from pathlib import Path

path = Path(sys.argv[1])
s = path.read_text(encoding="utf-8")
s_orig = s

# Eventuelle frühere Klassendefinition aus v1 entfernen (lebt jetzt in MidiInputPlugin.swift)
s = re.sub(r"\n?// LAUSCHER_MIDI_BRIDGE v\d+.*?// LAUSCHER_MIDI_BRIDGE_END[^\n]*\n?", "\n", s, flags=re.S)

if "CAPBridgeViewController()" in s:
    s = s.replace("CAPBridgeViewController()", "LauscherBridgeViewController()", 1)
elif "LauscherBridgeViewController()" not in s:
    print("  ⚠ SceneDelegate.swift: CAPBridgeViewController() nicht gefunden – MidiInputPlugin nicht automatisch registriert", file=sys.stderr)
    if s != s_orig:
        path.write_text(s.rstrip() + "\n", encoding="utf-8")
    sys.exit(0)

# Schnellzugriffe am App-Symbol: beim Kaltstart in connectionOptions, sonst über performActionFor
connect = re.search(r"SceneDelegateProxy\.shared\.scene\(scene, willConnectTo: session, options: connectionOptions\)\n", s)
if "LAUSCHER_SHORTCUTS v1" not in s and connect and s.rstrip().endswith("}"):
    s = s[:connect.end()] + """        // LAUSCHER_SHORTCUTS v1 (gesetzt von scripts/sync-ios.sh)
        if let shortcutItem = connectionOptions.shortcutItem {
            LauscherShortcuts.open(shortcutItem)
        }
""" + s[connect.end():]
    s = s.rstrip()[:-1].rstrip() + """

    func windowScene(_ windowScene: UIWindowScene, performActionFor shortcutItem: UIApplicationShortcutItem, completionHandler: @escaping (Bool) -> Void) {
        completionHandler(LauscherShortcuts.open(shortcutItem))
    }
}
"""
elif "LAUSCHER_SHORTCUTS v1" not in s:
    print("  ⚠ SceneDelegate.swift weicht von der Vorlage ab – Schnellzugriffe nicht eingetragen", file=sys.stderr)

s = s.rstrip() + "\n"
if s != s_orig:
    path.write_text(s, encoding="utf-8")
    print("  → SceneDelegate.swift: nutzt LauscherBridgeViewController aus MidiInputPlugin.swift, Schnellzugriffe eingetragen")
PYEOF
  fi

  # 3) Main.storyboard konsistent auf LauscherBridgeViewController umstellen (Fallback ohne SceneDelegate)
  MAIN_STORYBOARD="$IOS_APP_DIR/Base.lproj/Main.storyboard"
  if [ -f "$MAIN_STORYBOARD" ]; then
    python3 - "$MAIN_STORYBOARD" <<'PYEOF'
import sys
from pathlib import Path

path = Path(sys.argv[1])
s = path.read_text(encoding="utf-8")
old = 'customClass="CAPBridgeViewController" customModule="Capacitor"'
new = 'customClass="LauscherBridgeViewController" customModule="App"'
if old in s:
    path.write_text(s.replace(old, new, 1), encoding="utf-8")
    print("  → Main.storyboard: BridgeViewController auf LauscherBridgeViewController umgestellt")
PYEOF
  fi
fi

# Version aus version.js → MARKETING_VERSION (ohne -beta) & CURRENT_PROJECT_VERSION in project.pbxproj
PBXPROJ="$TARGET_DIR/ios/App/App.xcodeproj/project.pbxproj"
if [ -f "$PBXPROJ" ]; then
  python3 - "$REPO_ROOT/version.js" "$PBXPROJ" <<'PYEOF'
import re, sys
from pathlib import Path

version_js = Path(sys.argv[1]).read_text(encoding="utf-8")
pbx_path = Path(sys.argv[2])
raw_name = re.search(r'name:\s*"([^"]+)"', version_js).group(1)
marketing = raw_name.split("-", 1)[0]
build = int(re.search(r'build:\s*(\d+)', version_js).group(1))

s = pbx_path.read_text(encoding="utf-8")
s_new = re.sub(r'MARKETING_VERSION = [^;]+;', f'MARKETING_VERSION = {marketing};', s)
s_new = re.sub(r'CURRENT_PROJECT_VERSION = [^;]+;', f'CURRENT_PROJECT_VERSION = {build};', s_new)
if s_new != s:
    pbx_path.write_text(s_new, encoding="utf-8")
print(f"  → Version {marketing} (Build {build}) in project.pbxproj")
PYEOF
fi

# App-Icon (1024×1024, RGB ohne Alpha) in den iOS-Asset-Katalog übernehmen
APPICON_SRC="$REPO_ROOT/design/app-icon-ios-1024.png"
APPICON_SET="$TARGET_DIR/ios/App/App/Assets.xcassets/AppIcon.appiconset"
if [ -f "$APPICON_SRC" ] && [ -d "$APPICON_SET" ]; then
  cp "$APPICON_SRC" "$APPICON_SET/AppIcon-512@2x.png"
  cat > "$APPICON_SET/Contents.json" <<'EOF'
{
  "images" : [
    {
      "filename" : "AppIcon-512@2x.png",
      "idiom" : "universal",
      "platform" : "ios",
      "size" : "1024x1024"
    }
  ],
  "info" : {
    "author" : "xcode",
    "version" : 1
  }
}
EOF
  echo "  → App-Icon (1024×1024) in AppIcon.appiconset übernommen"
fi

echo "4/4 • Synchronisiere Capacitor → iOS …"
npx cap sync ios

echo "✓ Sync abgeschlossen: $TARGET_DIR"

if [ "$OPEN_XCODE" -eq 1 ]; then
  echo "  → Starte Xcode …"
  npx cap open ios
fi
