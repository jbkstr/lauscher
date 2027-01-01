# Lauscher (Projekt Lauschebär)

Mit dem Nutzer Deutsch sprechen. Gehörbildung & Musiktheorie mit Waschbär „Lauschebär“, lokal ohne Login oder Tracker. Einziger Server-Code: APK-Download und der freiwillige, verschlüsselte Geräte-Abgleich ([DECISIONS.md](DECISIONS.md) Nr. 14, 15).

## Gleichwertig: Web-App, Android-App und iOS-App

- **Alle Funktionen sollen überall laufen** (Vorgabe des Nutzers): im Browser, vom Home-Bildschirm und in den installierten Apps für Android und iOS. Bei Neuem die Apps gleich mitdenken (CSP, Server-Herkunft, Berechtigungen, native Plugins), nichts ohne technischen Grund per `isRunningInNativeApp()` ausblenden. Geht etwas irgendwo nicht, im Bericht nennen und in `--topic native-apps#unterschiede-zwischen-den-plattformen` eintragen.
- **`https://lauscher.app`** ist am schnellsten aktuell. Dort zuerst prüfen: Handy (Safari auf dem iPhone, Chrome auf Android), dann Tablet und Computer. Jeder Merge nach `main` geht dort sofort live.
- **Nur die Store-Veröffentlichung ist zurückgestellt** (Play Store, App Store): keine Store-Vorbereitung ohne Auftrag. Nativer Code wird gepflegt und mit ausgebaut.
- **Android-APK** gibt es zusätzlich unter `lauscher.app/android`, neu nur per Release ([RELEASING.md](RELEASING.md)). Die Seite holt sich die neueste APK selbst.
- `jbkstr.github.io/lauscher` ist die alte Adresse, nur noch für den Umzug: nirgends neu verlinken.
- Das Repo kann privat werden: Nutzer nie auf GitHub verweisen, Workflows ohne GitHub Pages lauffähig halten (`--topic pwa-deploy`).

## Gezielt arbeiten

- Zuerst `main` holen, [STATUS.md](STATUS.md) lesen, offene PRs/Zweige prüfen. `STATUS.md` im PR mitpflegen (nie eigener PR), Erledigtes streichen, ≤ 80 Z., nichts Privates (Repo öffentlich).
- Übergabefähig: Teilschritte auf demselben Zweig committen & pushen (`finish.py --quick`), in `STATUS.md` („Gerade in Arbeit“) Aufgabe, Zweig, Fertiges & Fehlendes notieren. PR/Merge nur nach Ja; fremde Zweige nur auf Anweisung.
- Frischer Checkout/Worktree: `scripts/samples.sh pull`. `docs/` nur lokal, Ideen in `docs/ideas.md`.
- Gezielt suchen: `python3 scripts/context.py` (`--file`, `--symbol`, `--mode`, `--selector`, `--search [--path]`, `--changed`, `--diff`, `--glossary [LANG…]`). Nur passende Abschnitte lesen, Großdateien nie ganz ausgeben, Logs kürzen, Gelesenes wiederverwenden; am Ende `git status --short`.
- **2-Versuche-Regel & Kompakt-Bericht:** Nach 2 Fehlversuchen innehalten, Ursache prüfen oder rückfragen. Abschlussberichte knapp halten, ohne Datei-/Artifact-Inhalte zu wiederholen.
- Architekturgründe (nur bei Bedarf): [DECISIONS.md](DECISIONS.md). Projekt-Skills (on-demand, `.agents/skills/` / `.claude/skills/`): `new-exercise-mode`, `batch-translate`, `a11y-acceptance`, `release-lauscher`.
- Regeln per `python3 scripts/context.py --rules PFAD…` / `--topic NAME…` (`--topics`). In `app.js`/`js/navigation.js` ggf. `ui-design`, `audio`, `native-apps`, `data-storage`, `pwa-deploy` prüfen:
  - `architecture` (Dateikarte); `exercise-modes` + `exercise-{moments,tablature,sing-audio,rhythm-dictation}` (Übungen/Hausaufgaben; neue Modi + `architecture`); `learning-paths` (Tagesrunde/Lernpfade).
  - `ui-design` (A11y/Wegweiser): `#viewExercise` scrollt nie; `:hover` nur `@media (hover: hover)`.
  - `audio`: iPhone-Audio beim Tipp mit `prepareAudioNonBlocking()`; neue Sitzungen per `registerAudioSession()` (`js/session-registry.js`).
  - `data-storage`: `localStorage` in `try/catch`; Profilschema nur mit Migration; Tageswerte lokal; Wiederherstellbares sofort löschen + `showUndoToast`, Unwiderrufliches doppelt bestätigen.
  - `i18n` (Glossar `i18n/glossary.json` via `--glossary`), `testing`, `native-apps`, `pwa-deploy`, `samples-mascot`.

## Technik

- Vanilla JS, keine Frameworks/npm/Build-Pflicht/ES-Module/CDNs/Netzwerk. CSP nur `self` + `data:`/`blob:`, kein `eval`, `new Function` oder Blob-Worker.
- Globale Skripte mit `"use strict"` (erste 25 Z.), englische Dateinamen. JS/CSS in Ladereihenfolge in `index.html`, sonstige Webdateien in `collect_assets()` (`scripts/build-sw.py`). Features per Schalter-Konstante deaktivieren.
- Nie von Hand ändern: `sw.js`, `i18n/dist/*`, `knowledge/dist/*`, `lauscher-mobile.html`, `samples/*-bundle.js`, `CODEBASE_MAP.md`.
- `legal.js` (DE+EN) bei neuen Funktionen, Daten, Bibliotheken, Fonts oder Samples pflegen.

## Nach Änderungen

1. DE+EN zuerst. Zwischendurch `finish.py --quick`, vor Abschluss `finish.py` (`--dev` bei offenen Zielsprachen). Bei neuen/geänderten Texten ausdrücklich fragen, ob fehlende Übersetzungen im Batch ergänzt werden oder DE+EN vorerst genügt; danach gemäß `i18n.md` übersetzen & bauen.
2. Browser prüfen (`python3 -m http.server 8000`, `http://localhost:8000`, nie `file://`), Konsole fehlerfrei; Layout/Text per Smoke-Tests (`testing.md`).
3. Neue/geänderte Bedienelemente & Ansichten: `browser-check.py --a11y` fehlerfrei + Hand-Checkliste (`--topic testing#a11y-pruefung`); Ergebnis im Bericht.
4. Native-Sync von Android **und** iOS bei jedem Release oder auf Auftrag, nur am Mac ([RELEASING.md](RELEASING.md)). Betrifft eine Änderung die Apps, im Bericht sagen, dass sie dort erst mit dem nächsten Release ankommt. IDEs öffnet der Nutzer.

`CHANGELOG.md` englisch unter `Unreleased`. Version nur bei Releases per `scripts/bump-version.py` (`version.js`, Build nie senken, [RELEASING.md](RELEASING.md)). Release-Pflicht: Rückfragen zu Version & `LAUSCHER_LEGAL_DRAFT`, alle aktiven Sprachen, Deep-Check, ggf. Audio-Audit.
