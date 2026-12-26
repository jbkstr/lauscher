# Lauscher (Projekt Lauschebär)

Mit dem Nutzer Deutsch sprechen. Gehörbildung und Musiktheorie mit Waschbär „Lauschebär“, rein lokal ohne Backend, Login oder Tracker.

## Gezielt arbeiten

- Zuerst den aktuellen Stand von `main` holen, [STATUS.md](STATUS.md) lesen und offene Pull Requests und neue Zweige prüfen. STATUS.md in jedem Pull Request oder direkten Push auf `main` gleich mit aktualisieren, nie in einem eigenen Pull Request. Dabei Erledigtes entfernen und die Datei unter 80 Zeilen halten. Nichts Privates eintragen, das Repository ist öffentlich.
- Arbeit so ablegen, dass jemand anderes sie jederzeit fortsetzen kann: nach jedem fertigen Teilschritt auf demselben Arbeitszweig committen und pushen, vorher genügt `finish.py --quick`. Dabei in STATUS.md auf dem Zweig unter „Gerade in Arbeit“ Aufgabe, Zweig, Fertiges und Fehlendes in wenigen Zeilen festhalten. Pull Request erst am Ende und nur nach Ja des Nutzers, Merge ebenso. Fremde Zweige nur auf Anweisung übernehmen, dann auf demselben Zweig weiterarbeiten.
- Frischer Checkout/Worktree zuerst `scripts/samples.sh pull`. `docs/` nur lokal, nie committen. Wünsche für später in `docs/ideas.md` nachsehen und eintragen.
- Zuerst gezielt suchen: `python3 scripts/context.py` mit `--file`, `--symbol`, `--mode`, `--selector`, `--search [--path]`, `--changed`, `--diff` oder `--glossary [LANG…]`. Nur passende Abschnitte lesen, große Dateien nie ganz ausgeben, Logs kürzen, Gelesenes wiederverwenden, Generiertes nur bei Bedarf. Abschließend `git status --short` prüfen.
- Regeln sparsam per `python3 scripts/context.py --rules PFAD…` oder `--topic NAME…` (`--topics` für Übersicht) statt ganzer `.claude/rules/*.md`-Dateien abrufen. In app.js und js/navigation.js ggf. auch ui-design, audio, native-apps, data-storage oder pwa-deploy prüfen.
  - Dateikarte → architecture. Übungen, Hausaufgaben → exercise-modes. Neue Modi → beide. Tagesrunde und Lernpfade → learning-paths.
  - UI → ui-design (A11y und Wegweiser zu Detailregeln). `#viewExercise` scrollt nie. `:hover` nur unter `@media (hover: hover)`.
  - Klang/Mikrofon → audio. iPhone-Audio direkt beim Tipp mit `prepareAudioNonBlocking()`. Neue Sitzungen in `stopAllAudioSessionsForBackground()` und `canApplyPwaUpdateNow`.
  - Speicher → data-storage. `localStorage` in try/catch, Profilstruktur nur mit Schemaerhöhung und Migration, Tageswerte lokal. Wiederherstellbares sofort löschen + `showUndoToast`, Unwiderrufliches doppelt bestätigen.
  - Texte/Wissen → i18n (verbindliches Glossar: `i18n/glossary.json` via `--glossary`). Tests → testing. Native Apps → native-apps. PWA/Deployment → pwa-deploy. Samples/Maskottchen → samples-mascot.

## Technik

- Vanilla JS, keine Frameworks, npm, Build-Pflicht, ES-Module, externen Bibliotheken/CDNs oder Netzwerkaufrufe. CSP nur self + data:/blob:, kein eval, new Function oder Blob-Worker.
- Klassische globale Skripte mit `"use strict"` direkt nach Kopfkommentar (erste 25 Zeilen). Dateinamen englisch. Neue JS/CSS nur in Ladereihenfolge in index.html einbinden, sonstige Webdateien in collect_assets() in scripts/build-sw.py. Features per Schalter-Konstante deaktivieren.
- Nie von Hand ändern: sw.js, `i18n/dist/*`, `knowledge/dist/*`, lauscher-mobile.html, `samples/*-bundle.js`, CODEBASE_MAP.md.
- Bei neuen Funktionen, Datenverarbeitungen, Bibliotheken, Fonts oder Samples legal.js (DE+EN) pflegen.

## Nach Änderungen

1. App-Texte und Wissen zuerst DE+EN. Während der Arbeit `python3 scripts/finish.py --quick`, vor Abschluss/Commit `python3 scripts/finish.py`. Jeweils `--dev` bei offenen Zielsprachen. Dann bei neuen/geänderten Texten am Ende ausdrücklich fragen, ob fehlende Übersetzungen jetzt im Batch ergänzt werden sollen oder DE+EN vorerst genügt. Nach Zustimmung gemäß i18n.md übersetzen und Pakete bauen.
2. App im Browser prüfen (`python3 -m http.server 8000`, http://localhost:8000, nie file://), Konsole fehlerfrei. Layout/Text zusätzlich Smoke-Tests gemäß testing.md.
3. Neue oder geänderte Bedienelemente und Ansichten sind erst fertig, wenn `python3 scripts/browser-check.py --a11y` für sie ohne Fehler läuft und die Hand-Checkliste (`--topic testing#a11y-pruefung`) durch ist. Ergebnis in den Abschlussbericht.
4. Web/Native gebündelt am Paketende und vor Gerätetests oder Releases synchronisieren: `python3 scripts/finish.py --sync-only` nach Build. IDEs öffnet der Nutzer.

CHANGELOG.md englisch unter Unreleased. Version nur bei Releases per scripts/bump-version.py (version.js, Build nie senken) gemäß [RELEASING.md](RELEASING.md) erhöhen. Rückfragen zu Version und LAUSCHER_LEGAL_DRAFT, alle aktiven Sprachen, Deep-Check und ggf. Audio-Audit sind Pflicht.
