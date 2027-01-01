---
name: release-lauscher
description: >-
  End-to-end release workflow for Lauscher following RELEASING.md (Part A
  preparation, Part B user APK build, Part C PR/tag/GitHub release). Use when
  preparing, cutting, or publishing a new Lauscher beta or stable release.
---

# Release-Ablauf (Lauscher)

Verbindliche Referenz ist [RELEASING.md](../../../RELEASING.md) – vor dem Start kurz gegenlesen. Ein Release bringt eine neue Android-APK, die Web-App auf `lauscher.app` geht ohnehin mit jedem Merge live. Das iOS-Projekt wird mit synchronisiert, die Stores sind zurückgestellt. Die KI baut **nie** selbst die signierte APK und fasst den Release-Keystore nicht an.

## Teil A – Release vorbereiten (KI)

1. **Ausgangslage & Zweig**
   - `git status` sauber prüfen; eigenen Zweig ab `origin/main` anlegen (`release-<version>`).
   - Aktuelle Version anzeigen: `python3 scripts/bump-version.py --show`.

2. **Pflicht-Rückfragen an den Nutzer**
   - **Versionsnummer** vorschlagen & bestätigen lassen (`**Added**` → Minor, sonst Patch).
   - **`LAUSCHER_LEGAL_DRAFT`** in `legal.js` je Dokument (`imprint`, `privacy`, `terms`) abfragen, ob `true` bleiben soll.
   - **Übersetzungen prüfen:** `python3 scripts/i18n-batch.py status` & `python3 scripts/knowledge-batch.py status`. Für ein Release müssen alle **21 Sprachen** komplett sein (Lücken nach Rückfrage per Skill `batch-translate` schließen).

3. **Changelog, „Was ist neu?“ & Versionssprung**
   - `CHANGELOG.md` (englisch, nutzerverständlich) unter `## Unreleased` vervollständigen (`git log --oneline $(git describe --tags --abbrev=0)..HEAD`).
   - `js/whats-new.js` (`LAUSCHER_WHATS_NEW_RELEASES`) oben um das neue Release mit **3–5 stark vereinfachten Punkten (DE + EN)** ergänzen und auf höchstens **5 Releases** kürzen (Projekt-Check prüft Übereinstimmung mit `version.js`).
   - Version nur per Skript hochzählen (nie `version.js` von Hand, Build nie senken):
     ```bash
     python3 scripts/bump-version.py --name <version>
     ```

4. **Samples, Deep-Check, Audio-Audit & Native-Sync**
   ```bash
   scripts/samples.sh pull
   python3 scripts/finish.py --tier=deep --force
   ```
   - `samples.sh pull` **ohne** `--if-missing` (sonst veraltete Klänge in der APK).
   - Bei rotem `check-project.py`: stoppen & klären (kein Release mit roten Checks).
   - `python3 scripts/test-scope.py` prüfen: Wurden seit dem letzten Tag Audio-Dateien geändert, zusätzlich `python3 scripts/audio-audit.py --check` (Chrome) ausführen und Auffälligkeiten melden.
   - Danach Android- und iOS-Sync: `python3 scripts/finish.py --sync-only`.

5. **Release-Commit & Übergabe (Stopp vor Teil B)**
   - Nur Repo-Dateien committen (nie APKs, Samples, `lauscher-mobile.html` oder `docs/`): `Release <version> (Build N)`. Noch **nicht** pushen.
   - Nutzer um Teil B bitten (Android Studio → `lauscher-<version>-buildN-release.apk`) und **anhalten**, bis die Rückmeldung kommt.

## Teil B – Signierte APK (Nutzer)

Nutzer baut die APK in Android Studio (`~/Documents/lauscher-android/android/app/release/`).

## Teil C – Veröffentlichen (KI, nach Nutzer-Freigabe)

1. APK-Existenz mit exakter Version **und** Build-Nummer prüfen (`ls -l …`). An der Downloadseite ist nichts einzutragen.
2. Nach Ja des Nutzers: Push, PR nach `main`, Checks abwarten, Merge (`--merge`, nie `--force`). Ist `main` inzwischen weiter, nicht blind mergen (siehe `RELEASING.md`).
3. Annotierten Tag auf `origin/main` setzen & pushen (`v<version>`).
4. Release-Notizen aus `CHANGELOG.md` extrahieren und GitHub-Release mit APK (`--prerelease`) erstellen.
5. `gh release view v<version>` & `gh run list --workflow deploy.yml --limit 1` prüfen: Das Release startet die Veröffentlichung neu, `lauscher.app/android` übernimmt die APK selbst. Dem Nutzer `https://lauscher.app/android` nennen.
