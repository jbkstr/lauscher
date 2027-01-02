#!/bin/bash
# Lauscher • Klont alle benötigten Web-Dateien in das Capacitor-Projekt (/www),
# sorgt für @capacitor/app (Android Back-Button / System-Geste), synchronisiert Android
# und startet das Projekt direkt in Android Studio.
#
# Verwendung:
#   ./scripts/sync-android.sh                     # Synct nach ~/Documents/lauscher-android & öffnet Android Studio
#   ./scripts/sync-android.sh /pfad/zum/projekt   # Eigenes Zielverzeichnis verwenden
#   ./scripts/sync-android.sh --fresh             # Erstellt android/-Ordner komplett neu (Standard-Icons!)
#   ./scripts/sync-android.sh --no-open           # Nur klonen & syncen, Android Studio nicht öffnen
#   ./scripts/sync-android.sh --skip-build        # Build/Check überspringen (z. B. nach scripts/finish.py)
#   ./scripts/sync-android.sh --audit             # Führt zusätzlich npm audit im Android-Projekt aus (vor Releases)

set -euo pipefail

export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if [ -s "$HOME/.nvm/nvm.sh" ]; then
  # shellcheck disable=SC1091
  . "$HOME/.nvm/nvm.sh"
fi

# Gepinnte Capacitor-Versionen (müssen mit legal.js synchron bleiben; keine offenen ^/~-Bereiche)
CAP_CORE_VERSION="8.6.2"
CAP_CLI_VERSION="8.6.2"
CAP_ANDROID_VERSION="8.6.2"
CAP_APP_VERSION="8.1.2"
CAP_FILESYSTEM_VERSION="8.1.5"
CAP_SHARE_VERSION="8.0.3"
CAP_LOCAL_NOTIFICATIONS_VERSION="8.3.1"
CAP_HAPTICS_VERSION="8.0.2"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
TARGET_DIR="$HOME/Documents/lauscher-android"
FRESH_ANDROID=0
OPEN_STUDIO=1
SKIP_BUILD=0
RUN_AUDIT=0
TARGET_DIR_SET=0

for arg in "$@"; do
  case "$arg" in
    --fresh)
      FRESH_ANDROID=1
      ;;
    --no-open)
      OPEN_STUDIO=0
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

echo "3/4 • Prüfe Capacitor & Plugins (app, filesystem, share, local-notifications, haptics) in $TARGET_DIR …"
cd "$TARGET_DIR"

if [ ! -f "$TARGET_DIR/package.json" ]; then
  npm init -y >/dev/null
fi

NPM_INSTALL_FLAGS=(--save-exact --no-fund)
if [ "$RUN_AUDIT" -eq 0 ]; then
  NPM_INSTALL_FLAGS+=(--no-audit)
fi

if [ ! -d "$TARGET_DIR/node_modules/@capacitor/core" ] || [ ! -d "$TARGET_DIR/node_modules/@capacitor/android" ]; then
  npm install "${NPM_INSTALL_FLAGS[@]}" \
    "@capacitor/core@${CAP_CORE_VERSION}" \
    "@capacitor/cli@${CAP_CLI_VERSION}" \
    "@capacitor/android@${CAP_ANDROID_VERSION}" \
    "@capacitor/app@${CAP_APP_VERSION}" \
    "@capacitor/filesystem@${CAP_FILESYSTEM_VERSION}" \
    "@capacitor/share@${CAP_SHARE_VERSION}" \
    "@capacitor/haptics@${CAP_HAPTICS_VERSION}" \
    "@capacitor/local-notifications@${CAP_LOCAL_NOTIFICATIONS_VERSION}"
fi

# Native Plugins: App (Zurück-Taste), Filesystem + Share (Profil-Sicherung), LocalNotifications (lokale Übe-Erinnerungen).
# Exakt gepinnte Versionen nachinstallieren, falls ein Plugin fehlt.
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
    const names = ["@capacitor/core", "@capacitor/cli", "@capacitor/android", "@capacitor/app",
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
  ' "$CAP_CORE_VERSION" "$CAP_CLI_VERSION" "$CAP_ANDROID_VERSION" "$CAP_APP_VERSION" "$CAP_FILESYSTEM_VERSION" "$CAP_SHARE_VERSION" "$CAP_LOCAL_NOTIFICATIONS_VERSION" "$CAP_HAPTICS_VERSION"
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

if [ "$FRESH_ANDROID" -eq 1 ] && [ -d "$TARGET_DIR/android" ]; then
  echo "  → --fresh aktiv: Erstelle android/-Ordner neu …"
  rm -rf "$TARGET_DIR/android"
fi

if [ ! -d "$TARGET_DIR/android" ]; then
  npx cap add android
fi

# Mikrofon für den Tuner: Capacitor fragt die Laufzeit-Berechtigung automatisch ab,
# sobald die WebView getUserMedia nutzt – dafür muss sie im Manifest stehen.
MANIFEST="$TARGET_DIR/android/app/src/main/AndroidManifest.xml"
if [ -f "$MANIFEST" ]; then
  for perm in CAMERA RECORD_AUDIO MODIFY_AUDIO_SETTINGS POST_NOTIFICATIONS; do
    if ! grep -q "android.permission.$perm" "$MANIFEST"; then
      python3 - "$MANIFEST" "$perm" <<'PYEOF'
import sys
path, perm = sys.argv[1], sys.argv[2]
s = open(path, encoding="utf-8").read()
line = f'    <uses-permission android:name="android.permission.{perm}" />\n'
s = s.replace("</manifest>", line + "</manifest>", 1)
open(path, "w", encoding="utf-8").write(s)
PYEOF
      echo "  → Berechtigung $perm im AndroidManifest ergänzt"
    fi
  done

  # Kamera nur für „QR-Code scannen“ (js/qr-scanner.js). Geräte ohne Kamera dürfen die App trotzdem installieren.
  if ! grep -q "android.hardware.camera" "$MANIFEST"; then
    python3 - "$MANIFEST" <<'PYEOF'
import sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
lines = "".join(f'    <uses-feature android:name="{name}" android:required="false" />\n'
                for name in ("android.hardware.camera", "android.hardware.camera.autofocus"))
s = s.replace("</manifest>", lines + "</manifest>", 1)
open(path, "w", encoding="utf-8").write(s)
PYEOF
    echo "  → Kamera im AndroidManifest als freiwillig eingetragen"
  fi

  # Für Android <= 10 (API 29): Schreiben lokaler Sicherungen in Dokumente/Lauscher/
  if ! grep -q "android.permission.WRITE_EXTERNAL_STORAGE" "$MANIFEST"; then
    python3 - "$MANIFEST" <<'PYEOF'
import sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
line = '    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" />\n'
s = s.replace("</manifest>", line + "</manifest>", 1)
open(path, "w", encoding="utf-8").write(s)
PYEOF
    echo "  → Berechtigung WRITE_EXTERNAL_STORAGE (maxSdkVersion=29) im AndroidManifest ergänzt"
  fi

  # Bluetooth-LE-MIDI (In-App-BLE-Suche erst ab Android 12 / API 31 mit BLUETOOTH_SCAN neverForLocation
  # + BLUETOOTH_CONNECT, ohne ACCESS_FINE_LOCATION; USB-MIDI und über Android-Systemeinstellungen
  # gekoppelte BLE-Geräte laufen auf Android <= 11 weiter)
  python3 - "$MANIFEST" <<'PYEOF'
import re, sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
changed = False

if "xmlns:tools=" not in s:
    s = s.replace("<manifest ", '<manifest xmlns:tools="http://schemas.android.com/tools" ', 1)
    changed = True

# Eventuelle Alt-Einträge aus früheren Syncs entfernen (Google-Play-Konformität, keine Standortberechtigung)
for legacy_perm in ("ACCESS_FINE_LOCATION", "BLUETOOTH_ADMIN"):
    cleaned = re.sub(
        rf'^[ \t]*<uses-permission\b[^>]*android:name="android\.permission\.{legacy_perm}"[^>]*/>\r?\n?',
        "",
        s,
        flags=re.MULTILINE,
    )
    if cleaned != s:
        s = cleaned
        changed = True

# Bestehenden BLUETOOTH_SCAN-Eintrag ohne tools:targetApi="s" auf das Zielformat heben
scan_line = '    <uses-permission android:name="android.permission.BLUETOOTH_SCAN" android:usesPermissionFlags="neverForLocation" tools:targetApi="s" />\n'
if 'android.permission.BLUETOOTH_SCAN"' in s and 'tools:targetApi="s"' not in s:
    s = re.sub(
        r'^[ \t]*<uses-permission\b[^>]*android:name="android\.permission\.BLUETOOTH_SCAN"[^>]*/>\r?\n?',
        scan_line,
        s,
        count=1,
        flags=re.MULTILINE,
    )
    changed = True

additions = [
    ('android.permission.BLUETOOTH"', '    <uses-permission android:name="android.permission.BLUETOOTH" android:maxSdkVersion="30" />\n'),
    ('android.permission.BLUETOOTH_SCAN"', scan_line),
    ('android.permission.BLUETOOTH_CONNECT"', '    <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />\n'),
    ('android.software.midi"', '    <uses-feature android:name="android.software.midi" android:required="false" />\n'),
    ('android.hardware.bluetooth_le"', '    <uses-feature android:name="android.hardware.bluetooth_le" android:required="false" />\n'),
]
for needle, line in additions:
    if needle not in s:
        s = s.replace("</manifest>", line + "</manifest>", 1)
        changed = True
if changed:
    open(path, "w", encoding="utf-8").write(s)
    print("  → MIDI- & Bluetooth-LE-Berechtigungen im AndroidManifest aktualisiert")
PYEOF

  # @capacitor/local-notifications bringt SCHEDULE_EXACT_ALARM mit. Die Übe-Erinnerungen kommen mit
  # ungefähren Alarmen aus (js/reminders.js, isExactNotification: false) – Berechtigung beim Zusammenführen entfernen.
  python3 - "$MANIFEST" <<'PYEOF'
import sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
if "android.permission.SCHEDULE_EXACT_ALARM" not in s:
    if "xmlns:tools=" not in s:
        s = s.replace("<manifest ", '<manifest xmlns:tools="http://schemas.android.com/tools" ', 1)
    line = '    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" tools:node="remove" />\n'
    s = s.replace("</manifest>", line + "</manifest>", 1)
    open(path, "w", encoding="utf-8").write(s)
    print("  → Berechtigung SCHEDULE_EXACT_ALARM im AndroidManifest entfernt")
PYEOF

  # Keine automatische Android-Sicherung ins Google-Konto: Profil & Einstellungen bleiben auf dem Gerät
  # (Datenschutzversprechen; Umzug aufs neue Handy über „Profil sichern“)
  python3 - "$MANIFEST" <<'PYEOF'
import sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
if 'android:allowBackup="true"' in s:
    open(path, "w", encoding="utf-8").write(s.replace('android:allowBackup="true"', 'android:allowBackup="false"', 1))
    print('  → android:allowBackup="false" im AndroidManifest gesetzt')
PYEOF

  # allowBackup="false" sperrt ab Android 12 nur die Cloud-Sicherung. Geräte-Übertragung (D2D) und
  # Hersteller-Wiederherstellungen spielten alte Daten sonst nach einer Neuinstallation zurück
  # (Onboarding wurde übersprungen). Deshalb alle Bereiche ausdrücklich ausschließen.
  RULES_DIR="$TARGET_DIR/android/app/src/main/res/xml"
  mkdir -p "$RULES_DIR"
  cat > "$RULES_DIR/lauscher_data_extraction_rules.xml" <<'XMLEOF'
<?xml version="1.0" encoding="utf-8"?>
<!-- Von scripts/sync-android.sh erzeugt: Lauscher-Daten bleiben auf dem Gerät -->
<data-extraction-rules>
    <cloud-backup>
        <exclude domain="root" path="." />
        <exclude domain="file" path="." />
        <exclude domain="database" path="." />
        <exclude domain="sharedpref" path="." />
        <exclude domain="external" path="." />
    </cloud-backup>
    <device-transfer>
        <exclude domain="root" path="." />
        <exclude domain="file" path="." />
        <exclude domain="database" path="." />
        <exclude domain="sharedpref" path="." />
        <exclude domain="external" path="." />
    </device-transfer>
</data-extraction-rules>
XMLEOF
  python3 - "$MANIFEST" <<'PYEOF'
import sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
s_new = s
if 'android:dataExtractionRules=' not in s_new:
    s_new = s_new.replace('android:allowBackup="false"', 'android:allowBackup="false"\n        android:dataExtractionRules="@xml/lauscher_data_extraction_rules"', 1)
if 'android:fullBackupContent=' not in s_new:
    s_new = s_new.replace('android:allowBackup="false"', 'android:allowBackup="false"\n        android:fullBackupContent="false"', 1)
if s_new != s:
    open(path, "w", encoding="utf-8").write(s_new)
    print("  → Geräte-Übertragung & Hersteller-Sicherung im AndroidManifest ausgeschlossen")
PYEOF

  # Hoch- und Querformat (Klavierpult / Tablet / Smartphone) erlauben
  python3 - "$MANIFEST" <<'PYEOF'
import re, sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
if 'android:screenOrientation=' in s:
    s_new = re.sub(r'android:screenOrientation="[^"]*"', 'android:screenOrientation="unspecified"', s)
else:
    s_new = s
if s_new != s:
    open(path, "w", encoding="utf-8").write(s_new)
    print("  → android:screenOrientation=\"unspecified\" im AndroidManifest gesetzt (Hoch- & Querformat)")
PYEOF

  # MainActivity auf singleTask absichern, damit Widget-Warmstarts zuverlässig über onNewIntent laufen
  python3 - "$MANIFEST" <<'PYEOF'
import re, sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
activity_re = re.compile(r'(<activity\b[^>]*android:name="[^"]*MainActivity"[^>]*)(>)', re.DOTALL)
def ensure_single_task(match):
    head, end = match.group(1), match.group(2)
    if 'android:launchMode=' in head:
        head_new = re.sub(r'android:launchMode="[^"]*"', 'android:launchMode="singleTask"', head, count=1)
        return head_new + end
    return head + '\n            android:launchMode="singleTask"' + end
s_new = activity_re.sub(ensure_single_task, s, count=1)
if s_new != s:
    open(path, "w", encoding="utf-8").write(s_new)
    print('  → android:launchMode="singleTask" für MainActivity im AndroidManifest abgesichert')
PYEOF

  # Schnellzugriffe beim langen Drücken auf das App-Symbol (scripts/android/res/xml/lauscher_shortcuts.xml).
  # Der Eintrag muss in der Activity mit dem LAUNCHER-Filter stehen.
  python3 - "$MANIFEST" <<'PYEOF'
import re, sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
if "android.app.shortcuts" not in s:
    entry = """
            <meta-data
                android:name="android.app.shortcuts"
                android:resource="@xml/lauscher_shortcuts" />
        """
    s_new = re.sub(r'(<activity\b[^>]*android:name="[^"]*MainActivity"[^>]*>.*?)\s*(</activity>)', lambda m: m.group(1) + "\n" + entry + m.group(2), s, count=1, flags=re.DOTALL)
    if s_new != s:
        open(path, "w", encoding="utf-8").write(s_new)
        print("  → Schnellzugriffe im AndroidManifest eingetragen")
PYEOF

  # Android-Homescreen-Widgets im Manifest registrieren (Marker LAUSCHER_WIDGET_RECEIVERS: bei neuen Providern oder Activities hochzählen)
  python3 - "$MANIFEST" <<'PYEOF'
import re, sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
marker_begin = "<!-- LAUSCHER_WIDGET_RECEIVERS v3 -->"
marker_end = "<!-- LAUSCHER_WIDGET_RECEIVERS_END -->"
block = f"""        {marker_begin}
        <receiver
            android:name=".LauscherHomeWidgetProvider"
            android:exported="true"
            android:label="@string/lauscher_widget_home_label">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
                <action android:name="android.intent.action.DATE_CHANGED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/widget_info_home" />
        </receiver>
        <receiver
            android:name=".LauscherOverviewWidgetProvider"
            android:exported="true"
            android:label="@string/lauscher_widget_overview_label">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
                <action android:name="android.intent.action.DATE_CHANGED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/widget_info_overview" />
        </receiver>
        <receiver
            android:name=".LauscherContinueWidgetProvider"
            android:exported="true"
            android:label="@string/lauscher_widget_continue_label">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
                <action android:name="android.intent.action.DATE_CHANGED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/widget_info_continue" />
        </receiver>
        <receiver
            android:name=".LauscherDailyRoundWidgetProvider"
            android:exported="true"
            android:label="@string/lauscher_widget_daily_round_label">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
                <action android:name="android.intent.action.DATE_CHANGED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/widget_info_daily_round" />
        </receiver>
        <receiver
            android:name=".LauscherPathWidgetProvider"
            android:exported="true"
            android:label="@string/lauscher_widget_path_label">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
                <action android:name="android.intent.action.DATE_CHANGED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/widget_info_path" />
        </receiver>
        <activity
            android:name=".WidgetConfigActivity"
            android:excludeFromRecents="true"
            android:exported="true"
            android:label="@string/lauscher_widget_look_heading"
            android:taskAffinity=""
            android:theme="@style/LauscherWidgetConfig">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_CONFIGURE" />
            </intent-filter>
        </activity>
        {marker_end}"""

pattern = re.compile(r'[ \t]*<!-- LAUSCHER_WIDGET_RECEIVERS v\d+ -->.*?<!-- LAUSCHER_WIDGET_RECEIVERS_END -->', re.DOTALL)
if pattern.search(s):
    s_new = pattern.sub(block, s, count=1)
elif "</application>" in s:
    s_new = s.replace("</application>", block + "\n    </application>", 1)
else:
    s_new = s

if s_new != s:
    open(path, "w", encoding="utf-8").write(s_new)
    print("  → Android-Widget-Receiver im AndroidManifest aktualisiert")
PYEOF

  # Geteilte Links (js/shared-links.js). Eigene Aliase, damit SharedLinksPlugin nur die Web-Links abschalten kann.
  # Nur die Startadressen, also „/“ und je Sprache zwei Buchstaben (/en, /fr …): /android, /entdecken, /lehrkraefte und /index.html bleiben immer im Browser
  python3 - "$MANIFEST" <<'PYEOF'
import re, sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
block = """        <!-- LAUSCHER_SHARED_LINKS v1 -->
        <activity-alias
            android:name="de.jbkstr.lauscher.WebLinkActivity"
            android:enabled="true"
            android:exported="true"
            android:targetActivity=".MainActivity">
            <intent-filter android:autoVerify="true">
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="https" android:host="lauscher.app" android:path="/" />
                <data android:pathPattern="/.." />
            </intent-filter>
        </activity-alias>
        <activity-alias
            android:name="de.jbkstr.lauscher.AppLinkActivity"
            android:exported="true"
            android:targetActivity=".MainActivity">
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="lauscher" android:host="open" />
            </intent-filter>
        </activity-alias>
        <!-- LAUSCHER_SHARED_LINKS_END -->"""
pattern = re.compile(r'[ \t]*<!-- LAUSCHER_SHARED_LINKS v\d+ -->.*?<!-- LAUSCHER_SHARED_LINKS_END -->', re.DOTALL)
if pattern.search(s):
    s_new = pattern.sub(lambda _m: block, s, count=1)
else:
    s_new = re.sub(r"[ \t]*</application>", lambda _m: block + "\n    </application>", s, count=1)
if s_new != s:
    open(path, "w", encoding="utf-8").write(s_new)
    print("  → Empfang geteilter Links im AndroidManifest eingetragen")
PYEOF
fi

# Version aus version.js → versionName / versionCode in android/app/build.gradle
GRADLE_FILE="$TARGET_DIR/android/app/build.gradle"
if [ -f "$GRADLE_FILE" ]; then
  python3 - "$REPO_ROOT/version.js" "$GRADLE_FILE" <<'PYEOF'
import re, sys
version_js, gradle = sys.argv[1], sys.argv[2]
v = open(version_js, encoding="utf-8").read()
name = re.search(r'name:\s*"([^"]+)"', v).group(1)
build = int(re.search(r'build:\s*(\d+)', v).group(1))
s = open(gradle, encoding="utf-8").read()
s_new = re.sub(r'versionCode\s+\d+', f'versionCode {build}', s, count=1)
s_new = re.sub(r'versionName\s+"[^"]*"', f'versionName "{name}"', s_new, count=1)
if s_new != s:
    open(gradle, "w", encoding="utf-8").write(s_new)
print(f"  → Version {name} (Build {build}) in build.gradle")
PYEOF

  # APK-Dateiname nach Version/Build, z. B. lauscher-0.9.0-beta-build1-release.apk
  if ! grep -q "LAUSCHER_APK_NAMING" "$GRADLE_FILE"; then
    python3 - "$GRADLE_FILE" <<'PYEOF'
import sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
block = """
    // LAUSCHER_APK_NAMING: APK nach Version & Build benennen (gesetzt von scripts/sync-android.sh)
    applicationVariants.all { variant ->
        variant.outputs.all {
            outputFileName = "lauscher-${variant.versionName}-build${variant.versionCode}-${variant.buildType.name}.apk"
        }
    }
"""
marker = "\n    buildTypes {"
idx = s.find(marker)
if idx == -1:
    print("  ⚠ buildTypes-Block nicht gefunden – APK-Benennung nicht eingetragen")
else:
    s = s[:idx] + "\n" + block.rstrip("\n") + s[idx:]
    open(path, "w", encoding="utf-8").write(s)
    print("  → APK-Benennung (lauscher-<version>-build<nr>-<typ>.apk) in build.gradle eingetragen")
PYEOF
  fi
fi

# Native Plugins (Rohmikrofon für Tuner, USB/Bluetooth-MIDI, geteilte Links, Bildschirm anlassen, Android-Widgets) kopieren & in MainActivity registrieren
ANDROID_JAVA_DIR="$TARGET_DIR/android/app/src/main/java/de/jbkstr/lauscher"
RAW_PLUGIN_SRC="$REPO_ROOT/scripts/android/RawAudioTunerPlugin.java"
MIDI_PLUGIN_SRC="$REPO_ROOT/scripts/android/MidiInputPlugin.java"
WAKE_GUARD_SRC="$REPO_ROOT/scripts/android/WebViewWakeGuard.java"
SHARED_LINKS_SRC="$REPO_ROOT/scripts/android/SharedLinksPlugin.java"
SCREEN_WAKE_SRC="$REPO_ROOT/scripts/android/ScreenWakePlugin.java"
WIDGETS_JAVA_DIR="$REPO_ROOT/scripts/android/widgets"
WIDGETS_RES_DIR="$REPO_ROOT/scripts/android/res"
if [ -d "$ANDROID_JAVA_DIR" ]; then
  if [ -f "$RAW_PLUGIN_SRC" ]; then
    cp "$RAW_PLUGIN_SRC" "$ANDROID_JAVA_DIR/RawAudioTunerPlugin.java"
  fi
  if [ -f "$MIDI_PLUGIN_SRC" ]; then
    cp "$MIDI_PLUGIN_SRC" "$ANDROID_JAVA_DIR/MidiInputPlugin.java"
  fi
  cp "$WAKE_GUARD_SRC" "$ANDROID_JAVA_DIR/WebViewWakeGuard.java"
  cp "$SHARED_LINKS_SRC" "$ANDROID_JAVA_DIR/SharedLinksPlugin.java"
  cp "$SCREEN_WAKE_SRC" "$ANDROID_JAVA_DIR/ScreenWakePlugin.java"
  if [ -d "$WIDGETS_JAVA_DIR" ]; then
    for JAVA_FILE in "$WIDGETS_JAVA_DIR"/*.java; do
      [ -f "$JAVA_FILE" ] || continue
      cp "$JAVA_FILE" "$ANDROID_JAVA_DIR/$(basename "$JAVA_FILE")"
    done
  fi
  MAIN_ACTIVITY="$ANDROID_JAVA_DIR/MainActivity.java"
  # Marker LAUSCHER_MAIN_ACTIVITY: bei Änderungen an der Vorlage hochzählen, damit bestehende Projekte neu geschrieben werden
  if [ -f "$MAIN_ACTIVITY" ] && ! grep -q "LAUSCHER_MAIN_ACTIVITY v5" "$MAIN_ACTIVITY"; then
    cat > "$MAIN_ACTIVITY" <<'EOF'
package de.jbkstr.lauscher;

import android.content.Intent;
import android.os.Bundle;
import android.webkit.WebView;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;

// LAUSCHER_MAIN_ACTIVITY v5: von scripts/sync-android.sh geschrieben
public class MainActivity extends BridgeActivity {
    private WebViewWakeGuard wakeGuard;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(RawAudioTunerPlugin.class);
        registerPlugin(MidiInputPlugin.class);
        registerPlugin(LauscherWidgetsPlugin.class);
        registerPlugin(SharedLinksPlugin.class);
        registerPlugin(ScreenWakePlugin.class);
        SharedLinksPlugin.dropStaleLink(getIntent(), savedInstanceState);
        super.onCreate(savedInstanceState);
        lockWebViewTextZoom();
        LauscherWidgetsPlugin.dispatchFromIntent(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        LauscherWidgetsPlugin.dispatchFromIntent(intent);
    }

    @Override
    public void onResume() {
        super.onResume();
        lockWebViewTextZoom();
        WebView webView = findWebView();
        if (webView == null) return;
        if (wakeGuard == null) wakeGuard = new WebViewWakeGuard(webView);
        wakeGuard.onResume();
    }

    @Override
    public void onPause() {
        if (wakeGuard != null) wakeGuard.onPause();
        super.onPause();
    }

    private WebView findWebView() {
        Bridge activeBridge = getBridge();
        return activeBridge == null ? null : activeBridge.getWebView();
    }

    // Die Android-WebView skaliert Texte sonst mit der Systemschriftgröße,
    // feste Pixelmaße (Kacheln, Schalter, Leisten) aber nicht – das Layout weicht dann von iOS ab
    // (WKWebView übernimmt die Systemschrift ebenfalls nicht). So zeigen beide Apps dasselbe Layout.
    private void lockWebViewTextZoom() {
        WebView webView = findWebView();
        if (webView != null) webView.getSettings().setTextZoom(100);
    }
}
EOF
    echo "  → MainActivity geschrieben (Plugins & Widget-Intents registriert, Text-Zoom wie unter iOS fixiert, Neuzeichnen nach Rückkehr)"
  fi
fi

# Widget-Ressourcen (Layouts, XML, Drawables, Schriften, Strings) ins Android-Projekt übernehmen, falls vorhanden
if [ -d "$WIDGETS_RES_DIR" ] && [ -d "$TARGET_DIR/android/app/src/main/res" ]; then
  # Umbenannte oder gelöschte Widget-Dateien nicht im Android-Projekt zurücklassen (alte Layouts verweisen auf entfernte Farben)
  ANDROID_RES_DIR="$TARGET_DIR/android/app/src/main/res"
  rm -f "$ANDROID_RES_DIR"/layout/widget_*.xml "$ANDROID_RES_DIR"/drawable/widget_*.xml "$ANDROID_RES_DIR"/drawable/ic_widget_*.xml "$ANDROID_RES_DIR"/xml/widget_info_*.xml
  for RES_SUB in "$WIDGETS_RES_DIR"/*; do
    [ -d "$RES_SUB" ] || continue
    DEST_SUB="$TARGET_DIR/android/app/src/main/res/$(basename "$RES_SUB")"
    mkdir -p "$DEST_SUB"
    cp "$RES_SUB"/* "$DEST_SUB/"
  done
  echo "  → Android-Widget-Ressourcen übernommen"
fi

# Fensterhintergrund der App: Capacitors Vorlage nimmt das AppCompat-Grau (#FAFAFA / #303030). Es ist zu sehen, solange
# die WebView noch nichts gezeichnet hat. SystemBars setzt den Hintergrund immer wieder aus dem Theme, deshalb hier im Theme.
STYLES_XML="$TARGET_DIR/android/app/src/main/res/values/styles.xml"
if [ -f "$STYLES_XML" ]; then
  python3 - "$STYLES_XML" <<'PYEOF'
import re, sys
path = sys.argv[1]
s = open(path, encoding="utf-8").read()
item = '<item name="android:windowBackground">@color/lauscher_window_background</item>'
match = re.search(r'(<style\b[^>]*\bname="AppTheme\.NoActionBar"[^>]*>)(.*?)([ \t]*</style>)', s, re.DOTALL)
if not match:
    print("  ⚠ Style AppTheme.NoActionBar nicht gefunden – Fensterhintergrund nicht gesetzt")
elif item not in match.group(2):
    body = re.sub(r'[ \t]*<item name="android:windowBackground">.*?</item>\r?\n?', "", match.group(2), flags=re.DOTALL)
    s = s[:match.start()] + match.group(1) + body + f"        {item}\n" + match.group(3) + s[match.end():]
    open(path, "w", encoding="utf-8").write(s)
    print("  → Fensterhintergrund der App in styles.xml gesetzt")
PYEOF
fi

# App-Icon (adaptiv + Legacy, erzeugt von scripts/build-app-icons.py) ins Android-Projekt übernehmen.
# Gleichnamige Icons in anderem Format (z. B. .png aus Android Studio) vorher entfernen, sonst meldet Gradle doppelte Ressourcen.
LAUNCHER_SRC="$REPO_ROOT/design/android-launcher"
ANDROID_MAIN_DIR="$TARGET_DIR/android/app/src/main"
if [ -d "$LAUNCHER_SRC/res" ] && [ -d "$ANDROID_MAIN_DIR/res" ]; then
  for SRC_DIR in "$LAUNCHER_SRC"/res/mipmap-*; do
    DEST_DIR="$ANDROID_MAIN_DIR/res/$(basename "$SRC_DIR")"
    mkdir -p "$DEST_DIR"
    rm -f "$DEST_DIR"/ic_launcher*.png "$DEST_DIR"/ic_launcher*.webp "$DEST_DIR"/ic_launcher*.xml
    cp "$SRC_DIR"/* "$DEST_DIR/"
  done
  cp "$LAUNCHER_SRC/ic_launcher-playstore.png" "$ANDROID_MAIN_DIR/ic_launcher-playstore.png"
  echo "  → App-Icon (adaptiv, Legacy, Play Store) übernommen"
fi

echo "4/4 • Synchronisiere Capacitor → Android …"
npx cap sync android

echo "✓ Sync abgeschlossen: $TARGET_DIR"

if [ "$OPEN_STUDIO" -eq 1 ]; then
  echo "  → Starte Android Studio …"
  if ! npx cap open android >/dev/null 2>&1; then
    open -a "Android Studio" "$TARGET_DIR/android"
  fi
fi
