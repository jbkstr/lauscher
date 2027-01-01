# Architekturentscheidungen (DECISIONS.md)

Kompaktes Entscheidungsprotokoll für Lauscher („Warum wir X bewusst so / nicht so machen“). Diese Datei wird **nie automatisch geladen** – nur gezielt bei Architekturfragen, Refactorings oder wenn unklar ist, warum eine Einschränkung existiert.

Detailregeln stehen in `.claude/rules/*.md` (`python3 scripts/context.py --topics`).

---

## 1. Vanilla JS ohne Framework, npm, Build-Pflicht, ES-Module oder CDN
- **Warum:** Maximale Langlebigkeit, Offline-First-Betrieb (PWA, iOS/Android-WebView, lokale Einzeldatei), null Dependency-Churn und direkte Prüfbarkeit im Browser ohne Bundler-Zwang.
- **Konsequenz:** Globale Skripte mit `"use strict"` (erste 25 Z.), explizite Ladereihenfolge in `index.html`, keine `import`/`export`-Syntax, keine externen CDNs. Statisch gewächt durch `guards-architecture.test.js`.

## 2. Strenge CSP & lokal ohne Login oder Tracker
- **Warum:** Datenschutz und volle Offline-Fähigkeit sind Kernversprechen der App; `eval`, `new Function` und Blob-Worker erhöhen Angriffsfläche und brechen strenge CSPs.
- **Konsequenz:** CSP erlaubt nur `self` + `data:`/`blob:`. Kein Netzwerkzugriff zur Laufzeit, keine Telemetrie, keine Accounts. Zwei Ausnahmen beim Server-Code: der Download der Android-APK (Nr. 14) und der freiwillige, verschlüsselte Abgleich zwischen Geräten (Nr. 15).

## 3. `EXERCISE_MODE_REGISTRY` & `registerExerciseMode()` statt zentraler `if/switch`-Ketten
- **Warum:** 40+ Übungsmodi über `generators.js`, `playback.js`, `exercises.js`, `tutorial.js` & `practice-insights.js` zu verteilen, erzeugt Merge-Konflikte und vergessene Sonderfälle.
- **Konsequenz:** Metadaten stehen einmalig eingefroren in `EXERCISE_MODE_REGISTRY` (`js/catalogs.js`); Verhalten registriert jedes Modus-Modul `js/<modus>.js` selbst über `registerExerciseMode()`. Einstiegsstufen (`entryLevel`, z. B. `CHORD_ENTRY_LEVEL = 6`) behalten ihre gespeicherte ID, damit Fortschritt & Links stabil bleiben – Stufen nie mit `<`/`<=` vergleichen.

## 4. Zentrale `registerAudioSession()` (`js/session-registry.js`)
- **Warum:** Viele parallele Audio-/Mikrofon-Quellen (Übungen, Tuner, Metronom, Bordun, Warmup, Zugabe) müssen bei App-Hintergrund, Ansichts-Wechsel oder PWA-Update zuverlässig stoppen.
- **Konsequenz:** Jede Klang-/Mikrofon-Sitzung meldet sich zentral per `registerAudioSession()` an; `stopAllAudioSessionsForBackground()` und `canApplyPwaUpdateNow()` delegieren an die Registry (`guards-architecture` prüft Erreichbarkeit).

## 5. i18n-Ko-Lokalisierung: DE+EN-first → Batch-Übersetzung (19 Zielsprachen)
- **Warum:** Alle 21 Sprachen bei jedem Zwischenschritt mitzupflegen, bläht Diffs und Token-Verbrauch auf und verzögert Feature-Iterationen.
- **Konsequenz:** Während der Entwicklung nur DE + EN schreiben (`finish.py --dev`). Nach Nutzer-Freigabe (spätestens vor Release) werden die 19 Zielsprachen per `scripts/i18n-batch.py` / `scripts/knowledge-batch.py` mit eingebettetem `i18n/glossary.json` im Batch ergänzt und gebaut.

## 6. Lokale Tageswerte statt UTC-Mitternacht & Profilschema nur mit Migration
- **Warum:** Übungsserien, Tagesrunden und Kalender gehören zum lokalen Kalendertag des Nutzers – UTC-Sprünge mitten am Tag zerstören Streaks.
- **Konsequenz:** Tagesberechnungen nutzen lokale Zeit (`UTC_DAY_ALLOWLIST` erlaubt nur explizit begründete Ausnahmen wie Halbwertszeit-Gewichte). `localStorage` immer in `try/catch`; Profilschema-Änderungen nur mit sauberer Migration.

## 7. Zwei-Stufen-Löschmodell
- **Warum:** Häufige Aktionen sollen nicht durch Dialoge bremsen, echter Datenverlust darf aber nicht durch einen Fehltipp passieren.
- **Konsequenz:** Wiederherstellbares sofort löschen + `showUndoToast`; Unwiderrufliches (z. B. Profil/Fortschritt löschen) doppelt bestätigen.

## 8. Keine pauschale Zerschlagung großer JS-/CSS-Dateien
- **Warum:** Künstliche Kleinteiligkeit bringt bei globalen Skripten kaum Nutzen, erhöht aber Ladereihenfolge-Risiken und Suchaufwand über viele Dateien.
- **Konsequenz:** Dateien nur bei echtem funktionalem Schnitt teilen (wie `registerExerciseMode()`-Module). Orientierung in großen Dateien läuft gezielt über `scripts/context.py` (`--file`, `--symbol`, `--mode`, `--selector`) und `CODEBASE_MAP.md`.

## 9. Bewusst nicht geändert: A12 (Intervallkürzel)
- **Warum:** Die etablierten musikalischen Intervallkürzel (z. B. `k2`, `g3`, `r5`) sind im Fachunterricht Standard und in der Übungs-UI platzsparend.
- **Konsequenz:** Audit-Punkt A12 bleibt bewusst unverändert – nicht bei künftigen Aufräum- oder A11y-Läufen „versehentlich“ umbauen.

## 10. Feste Übungsbühne (`#viewExercise`) & `:hover` nur bei echtem Pointer
- **Warum:** Auf Smartphones darf die Übungsansicht beim schnellen Antworten nie springen oder scrollen; klebende `:hover`-Zustände auf Touch-Geräten verwirren.
- **Konsequenz:** `#viewExercise` scrollt nie (`scrollHeight <= clientHeight`, geprüft im Browser-Smoke); `:hover` nur innerhalb `@media (hover: hover)`.

## 11. Generierte Dateien nie von Hand editieren
- **Warum:** Hand-Edits werden beim nächsten Build still überschrieben oder erzeugen schwer auffindbare Drift zwischen Quelle und Artefakt.
- **Konsequenz:** `sw.js`, `i18n/dist/*`, `knowledge/dist/*`, `lauscher-mobile.html`, `samples/*-bundle.js` und `CODEBASE_MAP.md` nur über die Build-Skripte (`finish.py`) erzeugen. Claude Code blockiert Hand-Edits zusätzlich per `PreToolUse`-Hook (`.claude/settings.json`).

## 12. Native-Sync bei jedem Release & Release-APK baut immer der Nutzer
- **Warum:** Zwischen zwei Releases bringt ein Sync niemandem etwas; Release-Keystore und APK-Signierung gehören strikt in Nutzerhand.
- **Konsequenz:** Sync in Teil A eines Releases oder auf Auftrag, immer für Android und iOS, damit beide Projekte denselben Stand haben. Im Release-Prozess ([RELEASING.md](RELEASING.md)) stoppt die KI nach Teil A; der Nutzer baut die signierte APK (Teil B), danach folgt Teil C.

## 13. Web-App, Android-App und iOS-App sind gleichwertig
- **Warum:** Seit dem Umzug auf `lauscher.app` (Dezember 2026) erreicht die Web-App alle Geräte ohne Store und ist mit jedem Merge aktuell. Play Store und App Store sind deshalb zurückgestellt. Daraus war zuerst abgeleitet worden, die Apps nicht mehr auszubauen. Der Nutzer hat das am 01.01.2027 richtiggestellt: Alle Funktionen sollen überall laufen.
- **Konsequenz:** Zurückgestellt ist nur die Veröffentlichung in den Stores. Neues entsteht für alle Plattformen zugleich. Was technisch nur auf einer geht, steht in [native-apps.md](.claude/rules/native-apps.md) unter „Unterschiede zwischen den Plattformen“.

## 14. Die Android-APK kommt von lauscher.app, zusammengesetzt aus Teilen
- **Warum:** GitHub-Releases sind bei einem privaten Repo für Besucher nicht erreichbar, und Cloudflare nimmt je Datei höchstens 25 MiB an (APK: rund 29 MB).
- **Konsequenz:** `deploy.yml` holt bei jedem Lauf die neueste APK aus den GitHub-Releases, `scripts/android-release.py` teilt sie, `.github/cloudflare/apk-download.js` setzt sie beim Download zusammen. Dieser Server-Code bleibt auf `/android/*.apk` beschränkt, speichert und protokolliert nichts (`guards-architecture`).

## 15. Abgleich zwischen Geräten: verschlüsselt, freiwillig, ohne Konto
- **Warum:** Wer am Handy und am Computer übt, will einen gemeinsamen Stand. Ein Konto oder lesbare Daten auf einem Server hätten das Datenschutz-Versprechen gebrochen, und eine direkte Verbindung der Geräte klappt nur, wenn beide gleichzeitig offen sind.
- **Konsequenz:** Ein Zufallscode (120 Bit) ersetzt das Konto. Die Geräte verschlüsseln selbst, der Server (`.github/cloudflare/device-sync.js`) kennt nur Blöcke. Durable Objects statt KV oder D1: Sie schreiben sofort sichtbar und geprüft nach Fassung, entstehen beim Hochladen ohne Handarbeit und lassen sich auf die EU festlegen. Zusammengeführt wird auf den Geräten gegen Prüfsummen des letzten gemeinsamen Stands, damit Gelöschtes weg bleibt, ohne das Profilschema um Löschvermerke zu erweitern. Verlorener Code heißt: Daten auf dem Server sind für niemanden lesbar, die Geräte behalten ihren Stand. Läuft auf lauscher.app und in den installierten Apps. Diese haben eine eigene Herkunft, deshalb erlaubt ihnen allein die CSP zusätzlich lauscher.app, und der Server antwortet nur ihnen über CORS. Die alte Adresse bleibt außen vor.
