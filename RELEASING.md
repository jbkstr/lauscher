# Release-Ablauf (für alle KI-Assistenten)

Verbindliche Schritt-für-Schritt-Anleitung, nach der Claude, Gemini & Co. ein Lauscher-Release erstellen.
Mit dem Nutzer wird **Deutsch** gesprochen. Grundregeln und Hintergründe stehen in [AGENTS.md](AGENTS.md).

**Was ein Release ist:** Die Web-App auf `https://lauscher.app` braucht keins, sie geht mit jedem Merge nach `main` live. Ein Release vergibt eine neue Versionsnummer und veröffentlicht die Android-APK. Die Downloadseite `lauscher.app/android` übernimmt sie danach von selbst. Das iOS-Projekt bekommt denselben Stand, damit beide Apps gleichwertig bleiben. Veröffentlicht wird es noch nicht, Play Store und App Store sind zurückgestellt.

## Aufgabenteilung

| Wer | Was |
|---|---|
| KI | Teil A: Release vorbereiten (Prüfen, Version hochzählen, Bundle, Android- und iOS-Sync, Release-Commit) |
| Nutzer | Teil B: signierte APK in Android Studio bauen |
| KI | Teil C: Pull Request nach `main`, Tag, GitHub-Release mit APK |

Die KI baut **nie** selbst die signierte APK und fasst den Release-Keystore nicht an.
Zwischen Teil A und Teil C **anhalten** und auf die Rückmeldung des Nutzers warten („APK ist fertig“).

## Teil A – Release vorbereiten

1. **Ausgangslage prüfen**
   - `git status` muss sauber sein, sonst nachfragen.
   - Auf einem eigenen Zweig vom neuesten `main` arbeiten, er kommt in Teil C per Pull Request nach `main`: `git fetch origin && git switch -c release-0.20.0-beta origin/main`.
   - `python3 scripts/bump-version.py --show` zeigt den aktuellen Stand.
2. **Versionsnummer festlegen**
   - Neue Funktionen (`**Added**` im Changelog) → Minor erhöhen: `0.19.0-beta` → `0.20.0-beta`.
   - Nur Korrekturen/Verbesserungen → Patch erhöhen: `0.19.0-beta` → `0.19.1-beta`.
   - Vorschlag dem Nutzer nennen und bestätigen lassen.
3. **Changelog & „Was ist neu?“ prüfen** ([CHANGELOG.md](CHANGELOG.md), [js/whats-new.js](js/whats-new.js))
   - Alle Änderungen seit dem letzten Tag gehören in `CHANGELOG.md` (**auf Englisch**) oben unter `## Unreleased`, gegliedert in `**Added**`, `**Improved**`, `**Fixed**`.
   - Fehlendes ergänzen, Übersicht: `git log --oneline $(git describe --tags --abbrev=0)..HEAD`.
   - Formulierung für Nutzer, nicht für Entwickler (siehe frühere Abschnitte als Vorbild).
   - In `js/whats-new.js` (`LAUSCHER_WHATS_NEW_RELEASES`) die neue Version mit Datum (`JJJJ-MM-TT`) und **3–5 deutlich vereinfachten, laienverständlichen Punkten auf Deutsch und Englisch** ganz oben ergänzen und die Liste bei höchstens **5 Releases** belassen (der Projekt-Check prüft, dass der oberste Eintrag zu `version.js` passt).
4. **Release-Schalter & Übersetzungen prüfen**
   - `LAUSCHER_LEGAL_DRAFT` in [legal.js](legal.js): den Nutzer je Dokument (`imprint`, `privacy`, `terms`) fragen, ob es `true` bleiben soll.
   - `python3 scripts/i18n-batch.py status` und `python3 scripts/knowledge-batch.py status` ausführen: Falls noch Übersetzungen in den 19 Zielsprachen fehlen, **den Nutzer fragen**, ob sie jetzt per `scripts/i18n-batch.py` bzw. `scripts/knowledge-batch.py` (idealerweise über ein Flash-Modell) ergänzt werden sollen. Für ein Release müssen alle 19 Sprachen komplett sein (`check-project.py --strict` blockiert Lücken).
   - **Sitemap und Link-Vorschau:** `https://lauscher.app/sitemap.xml` nie von Hand pflegen, `deploy.yml` erzeugt sie bei jedem Merge aus `_redirects` neu ([scripts/build-language-pages.py](scripts/build-language-pages.py)). Kam seit dem letzten Release etwas dazu, prüfen: Jede neue öffentliche Seite braucht eine Zeile in `.github/cloudflare/_redirects`, jede neue Sprache einen Eintrag in `i18n/start-pages.json`, jeder neue Wissensartikel einen in `knowledge-pages/pages.json`. Geänderte Titel oder Beschreibungen in allen Sprachen nachziehen.
5. **Version hochzählen** (nur per Skript, nie von Hand in `version.js`):
   ```bash
   python3 scripts/bump-version.py --name 0.20.0-beta
   ```
   Das macht aus `## Unreleased` den Abschnitt `## 0.20.0-beta (Build N) – JJJJ-MM-TT` und zählt die Build-Nummer +1.
6. **Samples aktualisieren, bauen, prüfen, syncen**
   ```bash
   scripts/samples.sh pull
   python3 scripts/finish.py --tier=deep --force
   python3 scripts/finish.py --sync-only   # Android und iOS
   ```
   `samples.sh pull` **ohne** `--if-missing`, sonst landen veraltete Klänge in der APK.
   `finish.py --tier=deep --force` baut `i18n/dist/*`, `knowledge/dist/*`, `sw.js` und `lauscher-mobile.html` und führt `check-project.py --strict --tier=deep` aus (~20 s Tests inkl. Tiefen-Fuzzing, Suite-Unabhängigkeit, Zeitzonen-Matrix und Tuner-Sweeps).
   Schlägt der Projekt-Check fehl: anhalten, Fehler beheben oder dem Nutzer melden. Kein Release mit roten Checks.
   **Audio geändert?** `python3 scripts/test-scope.py` nennt im Abschnitt „Nur vor Release“ die seit dem letzten Tag geänderten Audio-Dateien (`audio.js`, Tuner, Mikrofon, Samples …). Dann zusätzlich `python3 scripts/audio-audit.py --check` (braucht Chrome) und Auffälligkeiten dem Nutzer melden.
7. **Release-Commit** (nur geänderte Repo-Dateien, nie Samples, APKs, `lauscher-mobile.html` oder `docs/`):
   ```bash
   git add -A
   git status            # kontrollieren!
   git commit -m "Release 0.20.0-beta (Build N)"
   ```
   Noch **nicht** pushen.
8. **An den Nutzer übergeben**, z. B.:
   > Release 0.20.0-beta (Build N) ist vorbereitet und nach `~/Documents/lauscher-android` und `~/Documents/lauscher-ios` synchronisiert.
   > Bitte jetzt in Android Studio: Build → Generate Signed App Bundle / APK → APK → release.
   > Die Datei heißt `lauscher-0.20.0-beta-buildN-release.apk`. Sag mir Bescheid, wenn sie fertig ist.

## Teil B – Nutzer baut die APK

Android Studio legt sie unter `~/Documents/lauscher-android/android/app/release/` ab.

## Teil C – Veröffentlichen

1. **APK prüfen:** Datei mit dem richtigen Namen (Version **und** Build) muss existieren:
   ```bash
   ls -l ~/Documents/lauscher-android/android/app/release/lauscher-0.20.0-beta-buildN-release.apk
   ```
   An der Downloadseite ist nichts einzutragen. Bis das GitHub-Release steht, bietet sie weiter die vorige Version an.
2. **Release-Stand per Pull Request nach `main`** (der Merge bringt die Web-App auf `lauscher.app`). `main` nimmt keine direkten Pushes an, der „Projekt-Check“ muss bestanden sein. Pull Request erst nach Ja des Nutzers öffnen und mergen:
   ```bash
   git push -u origin HEAD
   gh pr create --base main --title "Release 0.20.0-beta (Build N)"
   gh pr checks --watch
   gh pr merge --merge
   git fetch origin
   ```
   Ist `main` inzwischen weiter: nicht einfach mergen. Die APK enthält den Stand von Teil A, neue Änderungen also entweder nach dem Release mergen oder Teil A und B wiederholen. Nie `--force`.
3. **Annotierten Tag setzen und pushen:**
   ```bash
   git tag -a v0.20.0-beta origin/main -m "Lauscher 0.20.0-beta (Build N)"
   git push origin v0.20.0-beta
   ```
4. **Release-Notizen** = der Changelog-Abschnitt dieser Version **ohne** die `## …`-Überschrift:
   ```bash
   awk '/^## 0\.20\.0-beta /{f=1;next} /^## /{if(f)exit} f' CHANGELOG.md > /tmp/lauscher-release-notes.md
   cat /tmp/lauscher-release-notes.md   # kontrollieren
   ```
5. **GitHub-Release erstellen** (Vorabversion, mit APK):
   ```bash
   gh release create v0.20.0-beta \
     ~/Documents/lauscher-android/android/app/release/lauscher-0.20.0-beta-buildN-release.apk \
     --title "Lauscher 0.20.0-beta (Build N)" \
     --notes-file /tmp/lauscher-release-notes.md \
     --prerelease
   ```
6. **Kontrolle & Abschluss**
   - `gh release view v0.20.0-beta` (Asset muss gelistet sein).
   - Das Release startet `deploy.yml` neu, damit `lauscher.app/android` die neue APK bekommt: `gh run list --workflow deploy.yml --limit 1` muss grün sein (der Lauf lädt die APK zur Probe und vergleicht die Prüfsumme). Startet er nicht: `gh workflow run deploy.yml --ref main`.
   - Sitemap kontrollieren: `curl -s https://lauscher.app/sitemap.xml | grep -c '<loc>'` nennt die Zahl der Seiten (Startseite, je Sprache eine Adresse, Einzelseiten). In der Google Search Console ist sie schon eingereicht, Google ruft sie selbst wieder ab. Nur für ganz neue Seiten lohnt es sich, dass der Nutzer dort „Indexierung beantragen“ wählt.
   - Auf `https://lauscher.app/android` die Version kontrollieren und dem Nutzer diesen Link nennen.

## Nie tun

- Build-Nummer senken, `version.js` von Hand ändern oder ohne Release hochzählen.
- APKs, Samples, `lauscher-mobile.html` oder `docs/` committen.
- `git push --force`, Tags verschieben oder löschen, bestehende Releases überschreiben (vorher fragen).
- Mit fehlschlagendem `scripts/check-project.py` veröffentlichen.
