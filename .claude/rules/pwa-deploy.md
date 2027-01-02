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
  - ".github/cloudflare/**"
  - "scripts/android-release.py"
  - "android.html"
  - "android-page/**"
---

# PWA, Mobile-Bundle & Deployment

Die Pflicht-Build-Schritte stehen in [AGENTS.md](../../AGENTS.md); hier die Hintergründe.

## PWA & Service Worker

- [manifest.webmanifest](../../manifest.webmanifest), Icons in `icons/` (`icon-192.png`, `icon-512.png`, `icon-maskable-*.png`, `favicon-*-v3.png`, `apple-touch-icon-v3.png`; ändert sich das Motiv, `WEB_ICON_REV` hochzählen, weil Browser Lesezeichen-Icons unter ihrer Adresse merken) (alle Icons erzeugt von [scripts/build-app-icons.py](../../scripts/build-app-icons.py), nie von Hand bearbeiten) und [sw.js](../../sw.js) machen die Web-Version installierbar und offline nutzbar. `initPwaServiceWorker` (app.js) registriert `sw.js` nur im Web (`https:` / `localhost`), nicht bei `file://` und nicht in der nativen Capacitor-App.
- **Systemleisten und Icon in Firefox auf Android:** Firefox färbt sie bei installierten Web-Apps nur nach dem Manifest (`theme_color` oben, unten je nach `background_color` schwarz oder weiß), nicht nach `<meta name="theme-color">`. Deshalb setzt `applyFirefoxThemeManifest` (js/app-install.js) dort vor `DOMContentLoaded` ein `data:`-Manifest in der Theme-Farbe. Änderungen an `manifest.webmanifest` in `buildThemedManifest` nachziehen (ein Test vergleicht beide). `start_url` nicht ändern, sonst übernimmt Firefox neue Farben bei installierten Apps nicht. Der Zusatz `?i=…` an den Icon-Adressen umgeht einen [Firefox-Fehler](https://bugzilla.mozilla.org/show_bug.cgi?id=2106885) (Android-Platzhalter beim zweiten Hinzufügen). In der installierten App wechselt er nur mit der Farbe (`lauschebaer_firefox_manifest_v1`), und offline bleibt das bisherige Manifest, weil Firefox bei jeder Änderung das Icon neu lädt. War es dabei nicht erreichbar (`confirmFirefoxIcon`), folgt beim nächsten Öffnen ein neuer Versuch. Andere Browser behalten die Datei. Dort fehlt `theme_color` mit Absicht: Chrome färbt die Statusleiste nach `<meta name="theme-color">`, und die Navigationsleiste soll dem Hell- oder Dunkelmodus des Handys folgen (auf einem echten Gerät noch zu bestätigen).
- **Erster Besuch schnell halten:** Die CSP setzt das erste Inline-Skript in index.html, nie ein festes `<meta>`: Sonst lädt Chrome die Seite ohne Vorausladen, also alle Skripte einzeln nacheinander (ein Test wacht darüber). Die Sprachliste der Einführung steht fest in index.html und nimmt Tipps schon an, bevor die App geladen ist (`bindWelcomeLanguageList`, js/onboarding.js). Neue Sprachen dort ergänzen. Beim Messen die Verzögerung mit drosseln (z. B. 9 Mbit/s, 85 ms), lokal ohne Verzögerung fällt so etwas nicht auf.
- **Start schnell halten:** Der Startbildschirm geht weg, sobald die App bereit ist, frühestens `SPLASH_MIN_VISIBLE_MS` nach dem Seitenaufruf (js/onboarding.js). Keine feste Wartezeit danach einbauen. Was erst später gebraucht wird, als `data-lazy-…` nachladen. Soll es trotzdem sofort offline da sein, in `PRECACHED_LAZY_SCRIPTS` (`scripts/build-sw.py`) eintragen.
- **`sw.js` nie von Hand bearbeiten**, sondern per `python3 scripts/build-sw.py` erzeugen (`--check` läuft im Projekt-Check; `sync-android.sh` und `deploy.yml` bauen ohnehin neu).
- **Updates:** Ein neuer Service Worker aktiviert sich beim Install nur sofort, wenn kein Fenster offen ist (kein Versions-Mix aus altem Code und neuen Lazy-Dateien). Sonst wartet er, und die Seite lädt nie vor den Augen neu. Zwei Wege übernehmen ihn: (1) Die App geht in den Hintergrund und ist gerade in Ruhe: `tryActivatePendingPwaUpdate` schickt `SKIP_WAITING` mit `onlyIfHidden` und lädt neu (Bedingungen in `canApplyPwaUpdateNow`: keine aktive Sitzung laut `hasActiveRegisteredSession({ forPwaUpdate: true })`, Startseite, keine Prüfung/Tagesrunde/Übe-Mix, kein offenes Menü/Modal/Onboarding/Action-Toast). (2) Beim Öffnen oder Neuladen liefert der bisherige Worker eine kurze Zwischenseite (`takeHandover` in `scripts/build-sw.py`), bis der neue übernommen hat. Ohne sie löst Chrome ihn mitten im Laden ab, und offline bleibt die App leer. **Neue Klang- oder Mikrofon-Sitzungen per `registerAudioSession()` (js/session-registry.js) registrieren**, dann sperren sie Updates automatisch. Nach Weg 1 erscheint bei der Rückkehr kurz der Toast „Auf Version … aktualisiert.“ (abschaltbar über `PWA_UPDATE_TOAST_ENABLED`). Hinweis & Neulade-Schutz über `sessionStorage` (`lauscher_pwa_updated_v1` / `lauscher_pwa_reload_at_v1`).
- **Nie `reg.update()` während einer Installation:** Lädt jemand die Seite dann neu, bleibt in Safari die Warteschlange des Service Workers stehen, `register()` und `update()` hängen und neue Versionen kommen nicht mehr an. Deshalb nur über `checkForUpdate` (app.js) suchen und eine laufende Installation weiterverwenden.
- **Erster Besuch:** Die Seite lädt Klänge, Sprachen und Schriften, bevor der Service Worker sie steuert. `warmPwaRuntimeCache` meldet ihm diese Dateien (`WARM_RUNTIME` mit `loaded: true`), er holt sie aus dem HTTP-Cache und prüft den Inhalts-Hash. WebKit teilt diesen Cache nicht und lädt sie einmal neu. Wo Instrumente erst bei Bedarf laden (`shouldDeferInactiveStemDecode`, z. B. iPhone), kommen die übrigen Klangpakete zuletzt dazu, außer im Datensparmodus. Prüfen mit `browser-check.py --pwa`.
- **Zwei Caches:** App-Hülle (`CACHE_NAME` mit Version + Inhalts-Hash, beim Install vorab geladen: Core-Code, Styles, aktive Fonts, Standard-Maskottchen, Icons, DE/EN) und Runtime-Cache `lauscher-runtime` (Cache-First beim ersten Bedarf, Schlüssel mit Inhalts-Hash pro Datei: Audio-Samples, HD-/Metal-Maskottchen, weitere Sprachen & Wissens-Bundles). Code-Updates laden große unveränderte Dateien nicht neu; ein einzelner fehlgeschlagener Download bricht die Installation nicht ab.

## Mobile-Bundle (`lauscher-mobile.html`)

- ~30 MB, **nur lokal, nicht im Repo** (enthält alle Samples). Komplett eigenständige Einzeldatei mit allen CSS-, JS-, Font- und Sample-Inhalten inline. Nie direkt bearbeiten und nicht lesen (zu groß).
- Erzeugt von [scripts/build-mobile-bundle.py](../../scripts/build-mobile-bundle.py) aus index.html: `css/*.css` und alle `<script src>` werden inline eingesetzt, lokale Dateien aus CSS-`url(...)` (Fonts, Icons) als Base64 eingebettet, alle Sprach- und Sample-Platzhalter mit eingebettet. Neue Skript-/CSS-Dateien übernimmt es automatisch, sobald sie in index.html stehen.
- `--check` prüft, ob es aktuell ist (Exit-Code 1 = veraltet); der Projekt-Check prüft den lokalen Stand (`--no-bundle` überspringt das).

## Prüfung von Pull Requests

- GitHub Action [.github/workflows/check.yml](../../.github/workflows/check.yml) bei jedem Pull Request und jedem weiteren Push darauf: baut die Pakete wie `deploy.yml`, führt `check-project.py --no-bundle` und `scripts/tests/test_*.py` aus und veröffentlicht nichts. Geprüft wird der Stand nach dem Merge. Browser- und Smoke-Tests laufen dort nicht.
- Statt der privaten Samples legt sie Platzhalter an. So braucht sie kein Secret und läuft auch bei Forks. Prüfungen, die echte Klänge lesen, gehören deshalb nicht in `check-project.py`.
- Bewusst ohne Pfadfilter: Als Pflicht-Check bliebe ein übersprungener Lauf ewig „ausstehend“. Der Job-Name „Projekt-Check“ ist der Name, den die Regel für `main` verlangt.
- Ändern sich die Build-Schritte in `deploy.yml`, hier mitziehen (und umgekehrt).

## Deployment auf lauscher.app

- GitHub Action [.github/workflows/deploy.yml](../../.github/workflows/deploy.yml) bei jedem Push auf `main`: holt die Samples per Deploy-Key (Secret `SAMPLES_DEPLOY_KEY`, nur Lesezugriff auf `jbkstr/lauscher-samples`), baut `i18n/dist/`, `knowledge/dist/` und `sw.js`, führt den Projekt-Check aus (`--no-bundle`; schlägt er fehl, geht nichts live) und veröffentlicht **nur eine Allowlist**: genau die Dateien, die `collect_assets()` in [scripts/build-sw.py](../../scripts/build-sw.py) findet (alles aus index.html inkl. `data-lazy-src`, Rechtstext-Seiten, Manifest, Fonts, Icons) plus `sw.js`. Status: `gh run list --workflow deploy.yml`.
- `scripts/`, `design/`, `docs/`, `.claude/`, `*.md` usw. gehen nie online (der Workflow bricht sonst ab). Neue Web-Dateien, die nicht über index.html geladen werden, in `collect_assets()` aufnehmen, sonst fehlen sie online.
- **Cloudflare:** `wrangler` lädt die geprüften Dateien hoch ([.github/cloudflare/](../../.github/cloudflare/), Secrets `CLOUDFLARE_API_TOKEN` und `CLOUDFLARE_ACCOUNT_ID`). Danach prüft der Workflow, ob `lauscher.app` den neuen Stand zeigt, die APK sich laden lässt und Cloudflare nichts in die Seiten einfügt (Web Analytics, Bot Fight Mode und Network Error Logging müssen im Dashboard aus bleiben). `_headers` setzt für HTML `no-transform`: Das untersagt solche Einfügungen, schaltet dort aber auch die Komprimierung ab, deshalb nie für Skripte oder Klänge. Für die App-Seite nicht weglassen, um sie zu komprimieren: Cloudflare fügte dann sofort das Skript „JavaScript Detections“ samt Cookie ein (auch bei ausgeschaltetem Bot Fight Mode), und der Service Worker speichert die veränderte Seite, bis sich `index.html` ändert. `html_handling` bleibt `none`: Sonst leitet Cloudflare `/index.html` und `/privacy.html` um, und umgeleitete Antworten darf der Service Worker nicht als Seite ausgeben.
- **Server-Code:** [worker.js](../../.github/cloudflare/worker.js) verteilt auf `apk-download.js` (`/android/*.apk`) und `device-sync.js` (`/sync/…`, Abgleich zwischen Geräten, `--topic data-storage#abgleich-zwischen-geraeten`). Mehr Adressen nicht, Wächter in `guards-architecture`. Der Eintrag `migrations` in `wrangler.jsonc` ist endgültig: nur anhängen, nie ändern, sonst sind alle Blöcke weg. Nach dem Hochladen legt `deploy.yml` einen Probe-Block an und löscht ihn wieder. Lokal testen mit `wrangler dev`, dort fehlt `jurisdiction("eu")` (in einer Kopie entfernen).
- **Seitenaufrufe ohne Eintrag im Precache** beantwortet der Service Worker mit der App. Neue Einzelseiten deshalb unter ihrer sichtbaren Adresse in `ONLINE_PAGES` (`scripts/build-sw.py`) aufnehmen.
- **Suche und Teilen:** `robots.txt`, `404.html` (`not_found_handling: "404-page"`, `noindex`) und das Vorschaubild `share-preview.jpg` liegen in `.github/cloudflare/` und gehen nur auf `lauscher.app` online, nicht in Precache oder Apps. Das Bild entsteht aus `design/share-preview.html`. Neue öffentliche Seiten brauchen Beschreibung, `canonical` und `og:`-Angaben (Wächter in `guards-architecture`). In die Sitemap kommen sie über `_redirects` von selbst; abschließende Schrägstriche leitet `build-language-pages.py` automatisch per `301` um.
- **Startadressen je Sprache** (`/en`, `/fr` …) & **englische Unterseiten** (`/en/android`, `/en/teachers`, `/en/discover`): Messenger und Suchmaschinen lesen nur Adresse und Kopf der Seite. `deploy.yml` erzeugt deshalb mit [scripts/build-language-pages.py](../../scripts/build-language-pages.py) je Sprache eine Fassung von `index.html` mit übersetztem Kopf, `hreflang`-Links, `WebApplication`-JSON-LD und lokalisiertem Kurz-Einstieg in `#welcomeStepLang`, dazu `/en/teachers`, `/en/android`, `/en/discover`, `301`-Regeln und `sitemap.xml`. Im Repo liegen sie nicht. Texte in `i18n/start-pages.json` (Deutsch direkt im HTML), der Titel gleicht `app.title` und dem Kopf von index.html. Beim ersten Besuch startet die App in der Sprache der Adresse (`getFirstVisitLanguage`), sonst gilt die gespeicherte. Geteilte Links nutzen die Adresse der eigenen Sprache (`getLauscherShareUrl`), Abgleich-Codes immer `/`. Der Android-Link-Filter in `sync-android.sh` nimmt `/` und genau zwei Buchstaben an, andere Seiten deshalb nie mit zwei Buchstaben benennen (`/en/…` bleibt im Browser).
- **Alte Adresse** `https://jbkstr.github.io/lauscher/`: Der Job `github-pages` liefert dort denselben Stand aus, solange GitHub Pages eingeschaltet ist, und entfällt sonst von selbst. Profil und Fortschritt liegen je Webadresse im Browser. Die Übernahme steckt in `js/web-move.js` (`--topic data-storage#profil-import-sicherung`). Erst danach die alte Adresse umleiten.

## Android-Downloadseite (lauscher.app/android, /en/android)

- `android.html` und `android-page/`, online unter `/android` (DE) und `/en/android` (EN, erzeugt von `build-language-pages.py`), nie im Cache. Texte DE + EN direkt im HTML; im Deploy bleibt je Seite nur das sichtbare Hero-Bild. Ohne `?lang=` entscheidet die Adresse über die Sprache.
- **Hält sich selbst aktuell, nie von Hand ändern:** Bei jedem Lauf nimmt [scripts/android-release.py](../../scripts/android-release.py) die veröffentlichte APK mit der höchsten Build-Nummer aus den GitHub-Releases, prüft ihre Prüfsumme und schreibt Version, Datum, Größe und Adresse in die ausgelieferte `release.js`. Die Fassung im Repo dient nur der lokalen Vorschau. Ein neues oder gelöschtes Release startet `deploy.yml` über [android-release.yml](../../.github/workflows/android-release.yml) neu.
- **Download:** `/android/lauscher-VERSION-buildN-release.apk`, immer die neueste unter `/android/lauscher.apk`. Cloudflare nimmt höchstens 25 MiB je Datei an, deshalb liegt die APK in Teilen dort und [apk-download.js](../../.github/cloudflare/apk-download.js) setzt sie zusammen. Der Service Worker lässt `/android/…` durch, das Attribut `download` am Knopf hilft Browsern mit einem älteren Service Worker.

## Seite für Lehrkräfte (lauscher.app/lehrkraefte, /en/teachers)

- `teachers.html` und `teachers-page/`, aufgebaut wie die Android-Seite: DE + EN direkt im HTML, online unter `/lehrkraefte` und `/en/teachers` (`/teachers` leitet per `301` weiter), nie im Cache. Ohne `?lang=` entscheidet die Adresse über die Sprache.
- Die drei fertigen Hausaufgaben sind gewöhnliche `#hw=`-Links (`<a class="… try" data-task="…">`, auf Englisch mit `/en#hw=…`). Der Hinweis steht im Link und im Text. Nach einer Änderung `node scripts/build-teachers-page.js` (QR-Codes), die Suite `teachers-page` prüft beides.
- Ändern sich Teilen-Fenster, Karte „Für deine Stunde“, Entdecker-Stufen oder Datenschutz (`legal.js`), Bilder und Sätze dort mitziehen.

## Wissensseiten (lauscher.app/wissen, /en/knowledge)

- Jeder Wissensartikel hat eine deutsche (`/wissen/…`) und eine englische Seite (`/en/knowledge/…`, altes `/knowledge/…` leitet per `301` weiter), dazu zwei Übersichten. `deploy.yml` erzeugt sie mit [scripts/build-knowledge-pages.js](../../scripts/build-knowledge-pages.js) aus `knowledge/articles`, im Repo liegen sie nicht. Textänderungen an Artikeln gelten so für App und Seite. Aussehen in `knowledge-pages/page.css`: Braucht ein Artikel eine neue Klasse oder Abbildung, dort ergänzen.
- `knowledge-pages/pages.json` legt je Artikel Adresse, wahlweise einen kurzen Titel für Suchmaschinen (≤ 60 Zeichen inkl. „ • Lauscher“) sowie `published`/`modified` fest. Veröffentlichte Adressen nicht mehr ändern, sonst laufen Links und Suchtreffer ins Leere. Neuer Artikel ohne Eintrag: Der Bau und die Suite `knowledge-pages` schlagen fehl.
- Die Seiten haben kein JavaScript und spielen keine Klänge. Hörknöpfe werden zu `#go=`-Links (`captureGoTarget` in `js/onboarding.js`), die die App beim selben Beispiel öffnen. Beim ersten Besuch ohne Assistenten, er kommt beim nächsten Start. Nur feste Ziele: `article`, `practice` (Übung aus `KNOWLEDGE_ARTICLE_TRAIN_CATEGORY`), `ref`, `tool`.
- Service Worker: `KNOWLEDGE_PAGES` in `build-sw.py`, immer aus dem Netz, offline erscheint die App. `_headers` nutzt Muster (`/wissen/:page`, `/en/:page`, `/en/knowledge/:page`), weil Cloudflare dort höchstens 100 Regeln erlaubt.
- Vorschau: `_redirects` und `_headers` in einen leeren Ordner kopieren und `node scripts/build-knowledge-pages.js --site ORDNER`, für Schriften und Bilder die Dateien aus `collect_assets()` dazulegen.

## Repository auf privat stellen

Die Workflows laufen ohne Änderung weiter. Vorher erledigen und wissen:

- **Alte Adresse:** Bei GitHub Free schaltet GitHub Pages dann ab, mit GitHub Pro bleibt es möglich. Vorher die Umleitung klären, sonst enden alte Links, QR-Codes und Hausaufgaben auf einer Fehlerseite.
- **Ältere Android-Apps** (bis 0.68) verlinken auf GitHub-Releases. Vorher ein Release mit den neuen Links veröffentlichen.
- **Pflicht-Check:** Die Regel für `main` (kein direkter Push, „Projekt-Check“) gilt in privaten Repos erst ab GitHub Pro. `deploy.yml` prüft trotzdem vor jedem Veröffentlichen.
- **Actions-Kontingent:** Privat zählen Minuten, auf volle Minuten je Job gerundet. Ein Prüflauf dauert 2 bis 3 Minuten, eine Veröffentlichung etwa 3 bis 4. Ist das Kontingent leer und kein Budget hinterlegt, geht nichts mehr live. Änderungen dann bündeln und seltener pushen.
- **Öffentliche Texte:** README, CHANGELOG und die Erklärung zur Barrierefreiheit ([ACCESSIBILITY.md](../../ACCESSIBILITY.md)) sind nur auf GitHub zu lesen. Was öffentlich bleiben soll, vorher auf `lauscher.app` bringen.
- **Zugänge:** Alle Assistenten brauchen weiter Lesezugriff auf das private Repo (Claude GitHub App, Gemini).
