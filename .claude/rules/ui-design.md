---
paths:
  - "css/*.css"
  - "index.html"
  - "js/navigation.js"
  - "js/about-window.js"
  - "js/a11y-focus.js"
  - "js/glass-controls.js"
  - "js/home-staff.js"
  - "js/tempo-display.js"
  - "js/entry-editor.js"
  - "js/profile.js"
  - "js/profile-dropdowns.js"
  - "js/custom-theme-editor.js"
  - "js/profile-backup.js"
  - "js/categories.js"
  - "js/categories-progress.js"
  - "js/categories-intervals.js"
  - "js/categories-notation.js"
  - "js/categories-quickmix.js"
  - "js/learning-paths.js"
  - "js/knowledge-ui.js"
  - "js/knowledge-demos.js"
  - "js/knowledge-figures*.js"
  - "js/knowledge-bridge.js"
  - "js/why-sound.js"
  - "js/exam.js"
  - "js/exam-setup.js"
  - "js/exam-review.js"
  - "js/exercises.js"
  - "js/melody-staff.js"
  - "js/sing-along.js"
  - "js/exercise-stage.js"
  - "js/exercise-notation.js"
  - "js/warmup.js"
  - "js/onboarding.js"
  - "js/practice-insights.js"
  - "js/metronome.js"
  - "js/tuner.js"
  - "js/freeplay.js"
  - "js/fretboard.js"
  - "js/piano-guide.js"
  - "js/drone.js"
  - "js/nashville.js"
  - "js/capo.js"
  - "js/transpose.js"
  - "js/icons.js"
---

# UI-Design & Ansichten

Die Link-Reihenfolge in `index.html` bestimmt die Kaskade von `css/tokens-themes.css` bis `css/exercise-fit-touch.css`; zuletzt lädt `css/forced-colors.css` (nur Hochkontrast). Sektionen und lokale Zeilennummern stehen in [CODEBASE_MAP.md](../../CODEBASE_MAP.md). CSS-`url(...)` bezieht sich auf `css/`, etwa `url("icons/app-icon.jpg")`.

## Gemeinsame Regeln

- `:hover` nur in `@media (hover: hover)`. Die Übung scrollt nie. Themes und Sprachen im Inline-Skript von index.html berücksichtigen.
- **Barrierefreiheit:** Modals über `setModalVisibility` (Fokus, `.app-shell` inert, Escape) und in `MODAL_BACKDROP_IDS` (`js/navigation.js`); neue Pillen-Fenster in `PILL_POPOVER_PAIRS`, im Übungsmodul in `MODULE_POPOVER_PAIRS` und per `bindPill(…)` in `initModulePopovers()` in `app.js` (`aria-expanded`, `aria-controls` an der Pille), sonstige Popovers in `hasOpenTransientPopover()`. Reiter (`role="tablist"`) nur mit `role="tabpanel"`, Filter/Segmente als `role="group"` + `aria-pressed`. Richtig/Falsch ansagen: Antwort-Kacheln übernimmt im Training ein Beobachter, alle anderen Eingaben rufen nach dem Setzen der Bühnentexte `announceStageFeedback()` auf, sonst `announceForScreenReader` (`#a11yAnnouncer`, zieht in offene Dialoge um). Zwischenstände mit `delayMs: A11Y_PROGRESS_DELAY_MS`. Antworten in Prüfungen enden mit `showExamPostAnswerNextBar()`, das Ergebnis und Lösung ansagt und den Fokus auf „Nächste Frage“ setzt (ersetzt in `#exerciseDockBar` die Transportknöpfe, nie als Zeile im Antwortbereich); neue Antwortbereiche in `EXAM_ANSWER_AREA_SELECTOR` ergänzen. Wer Bedienelemente per `innerHTML` neu baut, umschließt das mit `const restoreFocus = rememberControlFocus(container, { fallback })` … `restoreFocus()`, sonst landet der Fokus auf `BODY`. Außerhalb von Übungen erledigt das `guardViewFocus` (`js/a11y-focus.js`) für alle Knöpfe in `main` und Dialogen; dafür brauchen neu gebaute Knöpfe eine `id` oder ein `data-*`-Merkmal. Neue Seiten setzen nur ihren Titel (`updateHeaderSubtext`), Fenstertitel und Fokus folgen. Umschalter über `setToggleActive` statt `classList.toggle("active")`. Der Name beginnt mit dem sichtbaren Text (`nameWithVisibleText`), Zusatzhinweise in `title`; an gemeinsam genutzten Knöpfen wie `#tonicRefBtn` kein `aria-label` setzen, es bliebe in der nächsten Übung stehen. Aufklapplisten: Auslöser mit `aria-haspopup` + `aria-expanded`, Einträge `role="option"`/`"menuitem"` mit `tabindex="-1"`, Tasten kommen dann von selbst. Einzelne Buchstaben und Ziffern als Kürzel nur mit `areKeyShortcutsEnabled()`. SVG mit bedienbaren Teilen ist `role="group"`, nicht `img`. Richtig/falsch an Knöpfen nie nur als Farbe oder `aria-invalid`, sondern als ✓/✗ und im Namen (`getEntryStatusClass`, `formatEntryStatusLabel`). Kleine Knöpfe bekommen auf Touch-Geräten eine 44-px-Tippfläche (Liste in `css/exercise-fit-touch.css`). Kein `outline: none` ohne Ersatz-Fokusring, keine Überschriften in `<button>` (`<span>` nutzen). Statusfarben als Schrift nur über `--status-ok-text` / `--status-warn-text` / `--status-err-text` (≥ 4,5:1, aber nur auf ruhigen Flächen wie `--surface-warm`, nicht auf der kräftigen `.btn-tool`-Fläche), `--status-*` nur für Flächen und Rahmen.
- **Schrift:** Basis-UI & Fließtext nur **Lauscher Sans**, dosierte Überschriften/Marke/Bühnen-Titel über `--font-display` (**Lauscher Display**). Keine anderen `font-family`-Werte (Ausnahme SVG-`<text>`/Canvas: „Lauscher Sans“). Details & Build-Skripte: [ui-themes.md](ui-themes.md#schriften).

- **Kontrast:** Nebentexte nicht mit `opacity` abschwächen, sondern mit Farbe (auf neutraler Fläche `--text-muted`, auf farbiger `inherit`); die Abstufung tragen Größe und Schriftschnitt. Jede Deckkraft < 1 auf Schrift verlangt sonst eine Einordnung im Kontrast-Checker ([testing.md](testing.md#check-projectpy-test-scopepy--finishpy)).
- **Hochkontrast (`forced-colors`, Windows-Kontrastdesigns):** Der Browser entfernt Flächen, Schatten und Verläufe; nur [css/forced-colors.css](../../css/forced-colors.css) stellt Zustände wieder her (gewählt/richtig = gefüllt, falsch = gestrichelt, unvollständig = gepunktet). Zustände über `aria-pressed`/`-checked`/`-selected`/`-current` oder die üblichen Klassen (`.active`, `.is-active`, `.is-selected`, `.is-wrong` …) an `button` sind automatisch abgedeckt. Neue Farbvariablen, reine Farbpunkte/-balken, Überlagerungen ohne Rahmen und Zustände im SVG dort ergänzen. Canvas-Farben per `getComputedStyle(canvas)` lesen. Prüfen: Playwright-Kontext mit `forcedColors: "active"`, `colorScheme` hell und dunkel.
- **Browser-Rückfälle:** Neue `color-mix()`-Deklarationen bekommen davor eine einfache Farbe als Rückfall; Layouts, die von `@container exstage` abhängen, brauchen eine Entsprechung unter `:root.no-container-queries` (Klasse setzt app.js per `CSS.supports`). In `#viewExercise` reichen meist die `.fit-*`-Stufen (Rückfall-Regeln mit `:where(:root.no-container-queries …)`-Präfix halten die Spezifität gleich); `#viewWarmup` hat keine `.fit-Stufen` und nutzt Medienabfragen über die Fensterhöhe. Jede Bühnenart steht mit Begründung in `NO_CONTAINER_QUERY_FALLBACKS` (guards-css.test.js). Prüfen: `runLauscherSmoke({ emulateNoContainerQueries: true })` entfernt im iframe alle `@container`-Regeln wie Safari 15.4–15.x; `profilePatch` setzt Profil-Optionen für den Lauf (z. B. Abstandshilfe). Mindestversionen: Tabelle in [README.md](../../README.md#browser-support).
- **Safe-Areas:** `viewport-fit=cover` in index.html, Abstände über `env(safe-area-inset-*)` bzw. `--safe-area-inset-*` (z. B. `.app-shell`). Neue randnahe Vollbild-Elemente ebenso absichern.

## Je nach Aufgabe zusätzlich lesen

- [Übungsbühne, .fit-* und Querformat](ui-exercise.md)
- [Icons](ui-icons.md), [Themes und Schriften](ui-themes.md), [Bedienelemente und Maße](ui-components.md)
- [Navigation und Startseite](ui-navigation.md), [Konto und Einstellungen](ui-account.md)
- [Kategorien, Lernpfade, Wissen, Werkzeuge, Prüfungen](ui-views.md)
- [A11y-Prüfung](testing.md#a11y-prüfung) für jedes neue oder geänderte Bedienelement, bevor es als fertig gilt
- [Browserprüfungen](testing.md#browser-smoke-tests), [Textlayout](ui-testing.md)
