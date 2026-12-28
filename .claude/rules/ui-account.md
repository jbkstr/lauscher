---
paths:
  - "css/account-categories-hubs.css"
  - "js/profile.js"
  - "js/profile-dropdowns.js"
  - "js/custom-theme-editor.js"
  - "js/profile-backup.js"
---

# Konto und Einstellungen

- **Konto (`#viewSpace`):** Abschnitte als `.account-section` mit Titel über der Karte (`.account-sec-head`), Listen als `.account-card-group` mit `.account-row`-Zeilen (Kachel, Text, Chevron). Kopf (`.account-hero-head`) gespiegelt zur Startseite: Profil-Begrüßung als Sprechblase links (`.account-hero-copy::before`, oben „Kein Punktestand“, unten Titel `#spaceProfileTitleBadge` und Link „Profil bearbeiten“), Lauschebär frei rechts (`.account-hero-mascot`). Details öffnen im Konto-Blatt `#accountSheetBackdrop` (ein Modal mit Panels `profile`/`achievements`/`day`/`exams`/`mix`/`theme`, `openAccountSheet(kind)` bzw. `data-account-sheet-open`); im Übe-Kalender öffnet ein Tipp auf einen Tag das `day`-Panel (`openPracticeDaySheet`, Tages-Protokoll `achievements.stats.practiceDayLog`, `‹`/`›`-Blättern). „Konto zurücksetzen“ nutzt dieselbe doppeltipp-sichere, abgesetzte Bestätigung mit 2-s-Sperre wie „App zurücksetzen“ (`#profileResetConfirmPanel`). Vor einem Ansichtswechsel aus dem Blatt `dismissAccountSheetForNavigation()` aufrufen.
- **App-Einstellungen (`#settingsBackdrop`):** gruppierte weiße Karten (`.settings-card`) mit Titel darüber (`.settings-sec-head`), `.account-switch`-Schalter, Segment-Leisten (`.settings-seg`), 2-Spalten-Theme-Kacheln (`.settings-theme-grid`) und In-Modal-Unter-Ansichten (`#settingsSubPane`, `openSettingsSubView(subKey)` / `closeSettingsSubView()`, `data-settings-sub-open`) für `explorer-pin`, `distance-help`, `local-reminder`, `tap-latency`, `midi`, `language` und `color-vision` (Zeile `#settingsColorVisionRow` direkt unter den Bonus-Themes, nennt das aktive Theme über `syncColorVisionSettingsRow`). Escape & Android-„Zurück“ schließen zuerst die Unter-Ansicht.
