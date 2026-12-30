---
paths:
  - "sw.js"
  - "app.js"
  - "js/session-registry.js"
  - "manifest.webmanifest"
  - "icons/**"
  - "scripts/build-sw.py"
  - "scripts/build-mobile-bundle.py"
  - ".github/workflows/**"
---

# PWA, Mobile-Bundle & Deployment

Die Pflicht-Build-Schritte stehen in [AGENTS.md](../../AGENTS.md); hier die Hintergründe.

## PWA & Service Worker

- [manifest.webmanifest](../../manifest.webmanifest), Icons in `icons/` (`icon-192.png`, `icon-512.png`, `icon-maskable-*.png`, `favicon-*-v3.png`, `apple-touch-icon-v3.png`; ändert sich das Motiv, `WEB_ICON_REV` hochzählen, weil Browser Lesezeichen-Icons unter ihrer Adresse merken) (alle Icons erzeugt von [scripts/build-app-icons.py](../../scripts/build-app-icons.py), nie von Hand bearbeiten) und [sw.js](../../sw.js) machen die Web-Version installierbar und offline nutzbar. `initPwaServiceWorker` (app.js) registriert `sw.js` nur im Web (`https:` / `localhost`), nicht bei `file://` und nicht in der nativen Capacitor-App.
- **`sw.js` nie von Hand bearbeiten**, sondern per `python3 scripts/build-sw.py` erzeugen (`--check` läuft im Projekt-Check; `sync-android.sh` und der Pages-Workflow bauen ohnehin neu).
- **Updates:** Ein neuer Service Worker aktiviert sich beim Install nur sofort, wenn kein Fenster offen ist (kein Versions-Mix aus altem Code und neuen Lazy-Dateien). Sonst wartet er, bis app.js ihn in einer ruhigen Situation per `SKIP_WAITING` aktiviert und neu lädt (`tryActivatePendingPwaUpdate`, Bedingungen in `canApplyPwaUpdateNow`: keine aktive Sitzung laut `hasActiveRegisteredSession({ forPwaUpdate: true })`, Startseite, keine Prüfung/Tagesrunde/Übe-Mix, kein offenes Menü/Modal/Onboarding/Action-Toast). **Neue Klang- oder Mikrofon-Sitzungen per `registerAudioSession()` (js/session-registry.js) registrieren**, dann sperren sie Updates automatisch. Danach erscheint kurz der Toast „Auf Version … aktualisiert.“ (abschaltbar über `PWA_UPDATE_TOAST_ENABLED`). Hinweis & Neulade-Schutz über `sessionStorage` (`lauscher_pwa_updated_v1` / `lauscher_pwa_reload_at_v1`).
- **Zwei Caches:** App-Hülle (`CACHE_NAME` mit Version + Inhalts-Hash, beim Install vorab geladen: Core-Code, Styles, aktive Fonts, Standard-Maskottchen, Icons, DE/EN) und Runtime-Cache `lauscher-runtime` (Cache-First beim ersten Bedarf, Schlüssel mit Inhalts-Hash pro Datei: Audio-Samples, HD-/Metal-Maskottchen, weitere Sprachen & Wissens-Bundles). Code-Updates laden große unveränderte Dateien nicht neu; ein einzelner fehlgeschlagener Download bricht die Installation nicht ab.

## Mobile-Bundle (`lauscher-mobile.html`)

- ~30 MB, **nur lokal, nicht im Repo** (enthält alle Samples). Komplett eigenständige Einzeldatei mit allen CSS-, JS-, Font- und Sample-Inhalten inline. Nie direkt bearbeiten und nicht lesen (zu groß).
- Erzeugt von [scripts/build-mobile-bundle.py](../../scripts/build-mobile-bundle.py) aus index.html: `css/*.css` und alle `<script src>` werden inline eingesetzt, lokale Dateien aus CSS-`url(...)` (Fonts, Icons) als Base64 eingebettet, alle Sprach- und Sample-Platzhalter mit eingebettet. Neue Skript-/CSS-Dateien übernimmt es automatisch, sobald sie in index.html stehen.
- `--check` prüft, ob es aktuell ist (Exit-Code 1 = veraltet); der Projekt-Check prüft den lokalen Stand (`--no-bundle` überspringt das).

## Prüfung von Pull Requests

- GitHub Action [.github/workflows/check.yml](../../.github/workflows/check.yml) bei jedem Pull Request und jedem weiteren Push darauf: baut die Pakete wie `pages.yml`, führt `check-project.py --no-bundle` und `scripts/tests/test_*.py` aus und veröffentlicht nichts. Geprüft wird der Stand nach dem Merge. Browser- und Smoke-Tests laufen dort nicht.
- Statt der privaten Samples legt sie Platzhalter an. So braucht sie kein Secret und läuft auch bei Forks. Prüfungen, die echte Klänge lesen, gehören deshalb nicht in `check-project.py`.
- Bewusst ohne Pfadfilter: Als Pflicht-Check bliebe ein übersprungener Lauf ewig „ausstehend“. Der Job-Name „Projekt-Check“ ist der Name, den die Regel für `main` verlangt.
- Ändern sich die Build-Schritte in `pages.yml`, hier mitziehen (und umgekehrt).

## Deployment (GitHub Pages und lauscher.app)

- GitHub Action [.github/workflows/pages.yml](../../.github/workflows/pages.yml) bei jedem Push auf `main`: holt die Samples per Deploy-Key (Secret `SAMPLES_DEPLOY_KEY`, nur Lesezugriff auf `jbkstr/lauscher-samples`), baut `i18n/dist/`, `knowledge/dist/` und `sw.js`, führt den Projekt-Check aus (`--no-bundle`; schlägt er fehl, geht nichts live) und veröffentlicht **nur eine Allowlist**: genau die Dateien, die `collect_assets()` in [scripts/build-sw.py](../../scripts/build-sw.py) findet (alles aus index.html inkl. `data-lazy-src`, Rechtstext-Seiten, Manifest, Fonts, Icons) plus `sw.js`.
- `scripts/`, `design/`, `docs/`, `.claude/`, `*.md` usw. gehen nie online (der Workflow bricht sonst ab). Neue Web-Dateien, die nicht über index.html geladen werden, in `collect_assets()` aufnehmen, sonst fehlen sie online.
- **lauscher.app (Cloudflare):** Der Job `cloudflare` in `pages.yml` lädt dieselben geprüften Dateien mit `wrangler` hoch ([.github/cloudflare/](../../.github/cloudflare/), reine Dateien ohne Server-Code). Er läuft nur, wenn die Secrets `CLOUDFLARE_API_TOKEN` und `CLOUDFLARE_ACCOUNT_ID` hinterlegt sind, und prüft danach, ob `lauscher.app` den neuen Stand zeigt und Cloudflare nichts in die Seiten einfügt (Web Analytics, Bot Fight Mode und Network Error Logging müssen im Dashboard aus bleiben). `_headers` setzt für HTML `no-transform`: Das untersagt solche Einfügungen, schaltet dort aber auch die Komprimierung ab, deshalb nie für Skripte oder Klänge. `html_handling` bleibt `none`: Sonst leitet Cloudflare `/index.html` und `/privacy.html` um, und umgeleitete Antworten darf der Service Worker nicht als Seite ausgeben.
- **Seitenaufrufe ohne Eintrag im Precache** beantwortet der Service Worker mit der App. Neue Einzelseiten deshalb unter ihrer sichtbaren Adresse in `ONLINE_PAGES` (`scripts/build-sw.py`) aufnehmen.
- **Android-Downloadseite** (`android.html`, `android-page/`): online unter `lauscher.app/android` (`_redirects`, eigener Eintrag in `_headers`), nie im Cache, damit Version und Prüfsumme stimmen. Texte DE + EN direkt im HTML. `android-page/release.js` schreibt beim Release `scripts/android-release.py`.
- **Neue Adresse = leerer Speicher:** Profil und Fortschritt liegen je Webadresse im Browser. Die Übernahme steckt in `js/web-move.js` (`--topic data-storage#profil-import-sicherung`). Erst danach die alte Adresse umleiten.
- Status: `gh run list --workflow pages.yml`. Repo `github.com/jbkstr/lauscher`, Web-App `https://lauscher.app/`, bis zum Ende des Umzugs auch `https://jbkstr.github.io/lauscher/` (plus `privacy.html`, `terms.html`, `licenses.html`).
