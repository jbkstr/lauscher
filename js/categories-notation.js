/**
 * Lauscher • Kategorie-Seite „Notation“ (Schlüssel, Tonarten, Melodielücken, Akkorde & Symbole)
 */

"use strict";

function getNotationIntervalMenuItem() {
  return {
    id: "notation-intervals",
    title: getNotationIntervalTitle(),
    desc: tr("Lies zwei Noten nebeneinander oder übereinander und wähle das passende Intervall.",
      "Read two notes side by side or stacked and choose the matching interval."),
    meta: tf("{n} Stufen", "{n} Levels", { n: getNotationMaxLevel(NOTATION_INTERVAL_MODES[0]) }),
    isBeginner: false
  };
}

const TABLATURE_PAGE_MODES = Object.freeze(["tab-read", "tab-ear", "tab-symbols", "tab-chords", "tab-place", "tab-dictation"]);
let tablaturePageMode = "tab-read";
let tablaturePageLastMode = "";

/** Offener Teil der Tabulatur-Seite: die zuletzt gestartete Tab-Übung, bis man selbst umschaltet */
function getTablaturePageMode() {
  const mode = state.settings.mode;
  if (mode !== tablaturePageLastMode && isTabMode(mode)) tablaturePageMode = mode;
  tablaturePageLastMode = mode;
  return tablaturePageMode;
}

/** Tabulatur-Seite direkt bei einem ihrer Teile öffnen, z. B. „Griffe setzen“ vom Griffbrett aus */
function openTablaturePage(mode) {
  if (TABLATURE_PAGE_MODES.includes(mode)) {
    tablaturePageMode = mode;
    tablaturePageLastMode = state.settings.mode;
  }
  openCategoryPage("notation", { sectionId: "tab-read" });
}

function bindTablaturePageSwitch(container, render) {
  container.querySelectorAll("[data-tablature-page]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.tablaturePage === tablaturePageMode) return;
      tablaturePageMode = btn.dataset.tablaturePage;
      render();
      container.querySelector(`[data-tablature-page="${tablaturePageMode}"]`)?.focus({ preventScroll: true });
    });
  });
}

/** Auswahl „Gitarre/Bass“, gilt für „Lesen“, „Hören“, „Setzen“ und „Diktat“ gemeinsam und bleibt gespeichert (Übungsstand) */
function bindTabInstrumentSwitch(container, render) {
  container.querySelectorAll("[data-tab-instrument-choice]").forEach(btn => {
    btn.addEventListener("click", () => {
      const instrument = btn.dataset.tabInstrumentChoice;
      if (instrument === getTabInstrument()) return;
      state.settings.tabInstrument = instrument;
      rememberPracticeProgress();
      render();
      container.querySelector(`[data-tab-instrument-choice="${instrument}"]`)?.focus({ preventScroll: true });
    });
  });
}

/** Hinweise für Bass. Ohne mode (Lernpfad) gilt die Auswahl für mehrere Übungen zugleich. */
function getTabBassTips(mode = "") {
  const headphones = tr("Mit Kopfhörern hörst du die tiefen Basstöne am besten.", "You hear the low bass notes best with headphones.");
  const guitarShown = tr("Hier siehst und hörst du eine Gitarre.", "Here you see and hear a guitar.");
  return {
    "": [headphones, tf("„{a}“ und „{b}“ zeigen eine Gitarre.", "“{a}” and “{b}” show a guitar.", {
      a: tr("Spielzeichen", "Playing Symbols"), b: tr("Akkorde im Tab", "Chords in tabs")
    })],
    "tab-place": [headphones, tr("Die Stufen 3 bis 5 gibt es nur für Gitarre.", "Levels 3 to 5 are for guitar only.")],
    "tab-symbols": [guitarShown, tr("Die meisten Zeichen gelten auch für den Bass.", "Most of the symbols work for bass, too.")],
    "tab-chords": [guitarShown, tr("Auf dem Bass spielt man meist einzelne Töne.", "On bass, you mostly play single notes.")]
  }[mode] || [headphones];
}

/**
 * Zweite Zeile der Auswahlkarte: „Gitarre/Bass“, dazu Hinweise für Bass. Sie stehen hier, denn Beschreibungen blendet der
 * Schalter „Details“ aus. Übungen nur für Gitarre haben keine Auswahl, wer Bass gewählt hat, liest dort den Grund.
 */
function renderTabInstrumentSwitchHtml(mode = "") {
  const instrument = getTabInstrument();
  const hasChoice = !mode || TAB_INSTRUMENT_MODES.includes(mode);
  if (!hasChoice && instrument !== "bass") return "";
  const choices = [["guitar", tr("Gitarre", "Guitar")], ["bass", tr("Bass", "Bass", { ja: "ベース", ko: "베이스", hu: "Basszus" })]];
  return `
      <div class="notation-key-quick-group tab-instrument-group">
        ${hasChoice ? `<div class="notation-key-quick-row" role="group" aria-label="${escapeHtml(tr("Instrument wählen", "Choose an instrument"))}">
          ${choices.map(([key, label]) => `
            <button type="button" class="k-filter-pill${key === instrument ? " active" : ""}"
              data-tab-instrument-choice="${key}" aria-pressed="${key === instrument}">${escapeHtml(label)}</button>
          `).join("")}
        </div>` : ""}
        ${instrument === "bass" ? `<p class="tab-instrument-tip">${escapeHtml(getTabBassTips(mode).join(" "))}</p>` : ""}
      </div>`;
}

/** Unterseite „Tabulatur“: Umschalter „Lesen/Hören/Zeichen/Akkorde/Setzen/Diktat“ mit den Stufen, darunter Anleitung, Wissensmodul und Griffbrett */
function renderTablaturePageHtml() {
  const pageMode = getTablaturePageMode();
  // Das Griffbrett unter „Werkzeuge“ kennt nur Gitarrenstimmungen
  const showsGuitar = !TAB_INSTRUMENT_MODES.includes(pageMode) || getTabInstrument() === "guitar";
  const [listening, dictation] = [tr("Hören", "Listening"), tr("Diktat", "Dictation")];
  // Der Umschalter nennt nur ein Wort je Übung. Diese Sätze erklären sie und grenzen ähnliche voneinander ab.
  const pages = {
    "tab-read": {
      tab: tr("Lesen", "Reading"), title: tr("Tabs lesen", "Reading tabs"),
      desc: tr("Finde zu jeder Zahl die Saite und später den Ton.", "Find the string for each number, and later the note."),
      levelLabel: tabReadLevelLabel, levelDesc: tabReadLevelDesc
    },
    "tab-ear": {
      tab: listening, title: tr("Tab nach Gehör", "Tab by ear"),
      desc: tf("Höre eine kurze Phrase und wähle den Tab, der genau passt. Selbst schreiben kannst du unter „{part}“.",
        "Listen to a short phrase and choose the tab that matches exactly. To write one yourself, go to “{part}”.", { part: dictation }),
      levelLabel: tabEarLevelLabel, levelDesc: tabEarLevelDesc
    },
    "tab-symbols": {
      tab: tr("Zeichen", "Symbols"), title: tr("Spielzeichen", "Playing Symbols"),
      desc: tr("Lerne, was Bögen, Pfeile und Buchstaben im Tab bedeuten und wie sie klingen.", "Learn what arcs, arrows and letters in a tab mean and how they sound."),
      levelLabel: tabSymbolsLevelLabel, levelDesc: tabSymbolsLevelDesc
    },
    "tab-chords": {
      tab: tr("Akkorde", "Chords"), title: tr("Akkorde im Tab", "Chords in tabs"),
      desc: tr("Erkenne am Zahlenbild, welcher Akkord im Tab steht.", "Recognize the chord from its pattern of numbers."),
      levelLabel: tabChordsLevelLabel, levelDesc: tabChordsLevelDesc
    },
    "tab-place": {
      tab: tr("Setzen", "Place"), title: tr("Griffe setzen", "Find the frets"),
      desc: showsGuitar
        ? tr("Setze Töne und Akkorde selbst. Zum Nachschlagen gibt es unten das Griffbrett.", "Place notes and chords yourself. To look them up, use the fretboard below.")
        : tr("Setze Töne selbst auf dem Griffbrett.", "Place notes on the fretboard yourself."),
      levelLabel: tabPlaceLevelLabel, levelDesc: tabPlaceLevelDesc
    },
    "tab-dictation": {
      tab: dictation, title: tabDictationTitle(),
      desc: tf("Höre eine kurze Phrase und schreibe sie selbst als Tab auf. Leichter ist „{part}“, dort wählst du nur aus.",
        "Listen to a short phrase and write it down as a tab yourself. “{part}” is easier, since you only choose there.", { part: listening }),
      levelLabel: tabDictationLevelLabel, levelDesc: tabDictationLevelDesc
    }
  };
  const page = pages[pageMode];
  const footerRow = (idAttr, tone, iconPaths, title, sub = "") => `
    <button ${idAttr} class="category-footer-row category-help-btn" type="button">
      <span class="category-footer-tile ${tone}" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconPaths}</svg>
      </span>
      <span class="category-type-body">
        <span class="category-type-title">${escapeHtml(title)}</span>
        ${sub ? `<span class="category-type-desc">${escapeHtml(sub)}</span>` : ""}
      </span>
      ${CATEGORY_CHEVRON_SVG}
    </button>`;
  return `
    <div class="notation-key-toolbar category-tonality-toolbar">
      <div class="notation-key-quick-group">
        <div class="notation-key-quick-row" role="group" aria-label="${escapeHtml(tr("Teil der Tabulatur wählen", "Choose a part of tablature"))}">
          ${TABLATURE_PAGE_MODES.map(mode => `
            <button type="button" class="k-filter-pill${mode === pageMode ? " active" : ""}"
              data-tablature-page="${mode}" aria-pressed="${mode === pageMode}">${escapeHtml(pages[mode].tab)}</button>
          `).join("")}
        </div>
      </div>${renderTabInstrumentSwitchHtml(pageMode)}
    </div>
    <div class="subpage-section">
      <h3 class="subpage-section-title">${escapeHtml(page.title)}</h3>
      <p class="subpage-section-desc is-always-shown">${escapeHtml(page.desc)}</p>
      <div class="subpage-nodes-grid">
        ${getExerciseModeSpec(pageMode).levels.map(lvl => `
          <button class="subpage-node-btn" data-launch-notation="${pageMode}" data-notation-lvl="${lvl}">
            <div class="node-circle"></div>
            <span class="node-title">${escapeHtml(tf("Stufe {lvl}: {lbl}", "Level {lvl}: {lbl}", { lvl, lbl: page.levelLabel(lvl) }))}</span>
            <span class="node-sub">${escapeHtml(page.levelDesc(lvl))}</span>
          </button>
        `).join("")}
      </div>
    </div>
    <section class="cat-group cat-footer-group">
      <div class="cat-sec-head"><h3>${escapeHtml(getHelpTheoryHeading())}</h3></div>
      <div class="category-types-list category-footer-card">
        ${footerRow('id="openTablatureHelpBtn"', "t-grey",
          '<circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.2a2.8 2.8 0 0 1 5.5 1c0 1.8-2.7 2.5-2.7 2.5"/><line x1="12" y1="16.8" x2="12.01" y2="16.8"/>',
          tr("So funktioniert’s", "How It Works"))}
        ${footerRow('id="openTablatureKnowledgeRefBtn"', "t-lilac",
          '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
          getCategoryKnowledgeRefInfo("tablature").shortLabel, getTheoryExamplesLabel())}
        ${showsGuitar ? footerRow('id="openTablatureFretboardBtn"', "t-peach", LAUSCHER_ICON_PATHS["tool-fretboard"],
          tr("Griffbrett zum Nachschlagen", "Fretboard Reference"), getStaticI18nText("tools.fretboardSub")) : ""}
      </div>
    </section>`;
}

function buildNotationSectionsCatalog() {
  const NOTATION_SECTIONS = [
    {
      mode: "notation-treble",
      title: tr("Violinschlüssel (G-Schlüssel)", "Treble Clef (G Clef)"),
      desc: tr(
        "Der G-Schlüssel markiert g' (G4) auf der 2. Linie von unten – die Basis für Klavier (rechte Hand), Gesang, Violine, Flöte &amp; Gitarre.",
        "Marks G4 on the 2nd line from the bottom — essential for piano right hand, vocals, violin, flute &amp; guitar."
      )
    },
    {
      mode: "notation-bass",
      title: tr("Bassschlüssel (F-Schlüssel)", "Bass Clef (F Clef)"),
      desc: tr(
        "Der F-Schlüssel markiert f (F3) auf der 4. Linie zwischen den beiden Punkten – Standard für Bass, Cello, Posaune &amp; Klavier (linke Hand).",
        "Marks F3 on the 4th line between its two dots — standard for bass, cello, trombone &amp; piano left hand."
      )
    },
    {
      mode: "notation-alto",
      title: tr("Altschlüssel (C-Schlüssel)", "Alto Clef (C Clef)"),
      desc: tr(
        "Der C-Schlüssel legt das mittlere c' (C4) exakt auf die 3. (mittlere) Notenlinie – Pflichtschlüssel für Bratsche &amp; Partiturlesen.",
        "Places middle C4 right on the 3rd (center) line — standard clef for viola and full-score reading."
      )
    },
    {
      mode: "notation-tenor",
      title: getLocalizedNotationClefName("tenor"), desc: getLocalizedNotationClefAnchorHint("tenor")
    },
    ...NOTATION_THEORY_MODES.map(mode => ({
      mode, title: notationTheoryTitle(mode), desc: notationTheoryHint(mode),
      levels: getExerciseModeSpec(mode).levels.map(lvl => ({
        lvl, title: escapeHtml(tf("Stufe {lvl}: {lbl}", "Level {lvl}: {lbl}", { lvl, lbl: notationTheoryLevelLabel(mode, lvl) })),
        sub: ""
      }))
    })),
    {
      mode: "notation-mixed",
      title: tr("Alle Schlüssel gemischt", "Mixed Clefs"),
      desc: NOTATION_ACTIVE_CLEFS.map(getLocalizedNotationClefName).join(" · ")
    },
    {
      mode: "notation-grand",
      title: tr("Doppelsystem (Violin- &amp; Bassschlüssel)", "Grand Staff (Treble &amp; Bass)"),
      desc: tr(
        "Klaviersystem mit beiden Schlüsseln gleichzeitig: von Einzelnoten über zweihändige Zweiklänge bis zu Akkorden auf beide Hände verteilt.",
        "Piano grand staff with both clefs at once: from single notes to two-hand dyads and chords split across both hands."
      ),
      levels: [
        { lvl: 1, title: tr("Stufe 1: Einzelnoten (Stammtöne)", "Level 1: Single Notes (Naturals)"), sub: tr("Violin- & Bassschlüssel abwechselnd im 5-Linien-System", "Treble & bass clefs alternating on the 5 staff lines") },
        { lvl: 2, title: tr("Stufe 2: Einzelnoten erweitert", "Level 2: Extended Single Notes"), sub: tr("Beide Schlüssel mit ±2 Hilfslinien & Versetzungszeichen", "Both clefs with ±2 ledger lines & accidentals") },
        { lvl: 3, title: tr("Stufe 3: Zweihändige Zweiklänge", "Level 3: Two-Hand Dyads"), sub: tr("Je 1 Note links (Bass) und rechts (Violin) gleichzeitig", "1 note in bass (LH) and 1 in treble (RH) together") },
        { lvl: 4, title: tr("Stufe 4: Akkorde im Doppelsystem", "Level 4: Grand Staff Chords"), sub: tr("3–4 Töne: Basston links + Dreiklang/Voicing über beide Hände", "3–4 notes: bass note left + triad/voicing across both hands") },
        { lvl: 5, title: tr("Stufe 5: Meisterstufe Blattspiel", "Level 5: Sight-Reading Master"), sub: tr("Gemischte Zweiklänge, Dreiklänge & Septakkorde in beiden Systemen", "Mixed dyads, triads & 7th voicings across both staves") }
      ]
    },
    {
      mode: "notation-melody-entry",
      title: melodyEntryTitle(), desc: melodyEntryHint(),
      levels: getExerciseModeSpec("notation-melody-entry").levels.map(lvl => ({
        lvl,
        title: tf("Stufe {lvl}: {lbl}", "Level {lvl}: {lbl}", { lvl, lbl: melodyEntryLevelLabel(lvl) }),
        sub: lvl === 5 ? melodyEntryKeyHint() : tr("Nur leitereigene Töne", "Only notes in the key")
      }))
    },
    {
      mode: "notation-rhythm-entry",
      title: rhythmEntryTitle(), desc: rhythmEntryHint(),
      levels: getExerciseModeSpec("notation-rhythm-entry").levels.map(lvl => ({
        lvl,
        title: tf("Stufe {lvl}: {lbl}", "Level {lvl}: {lbl}", { lvl, lbl: rhythmEntryLevelLabel(lvl) }),
        sub: rhythmEntryLevelSub(lvl)
      }))
    },
    {
      mode: "sing-sight",
      title: getSingMatchModeTitle("sing-sight"), desc: singSightHint(),
      levels: getExerciseModeSpec("sing-sight").levels.map(lvl => ({
        lvl, title: getSingSightLevelLabel(lvl),
        sub: tf("{n} Töne", "{n} Notes", { n: SING_SIGHT_LEVELS[lvl].noteCount })
      }))
    },
    {
      mode: "notation-melody-dictation",
      title: melodyDictationTitle(), desc: melodyDictationHint(),
      levels: getExerciseModeSpec("notation-melody-dictation").levels.map(lvl => ({
        lvl,
        title: tf("Stufe {lvl}: {lbl}", "Level {lvl}: {lbl}", { lvl, lbl: melodyDictationLevelLabel(lvl) }),
        sub: melodyDictationLevelSub(lvl)
      }))
    },
    {
      mode: "notation-two-voice",
      title: twoVoiceDictationTitle(), desc: twoVoiceDictationHint(),
      levels: getExerciseModeSpec("notation-two-voice").levels.map(lvl => ({
        lvl,
        title: tf("Stufe {lvl}: {lbl}", "Level {lvl}: {lbl}", { lvl, lbl: twoVoiceDictationLevelLabel(lvl) }),
        sub: twoVoiceDictationLevelSub(lvl)
      }))
    },
    {
      mode: "notation-chord-build",
      title: chordEntryTitle(), desc: chordEntryHint(),
      levels: getExerciseModeSpec("notation-chord-build").levels.map(lvl => ({
        lvl,
        title: tf("Stufe {lvl}: {lbl}", "Level {lvl}: {lbl}", { lvl, lbl: chordEntryLevelLabel(lvl) }),
        sub: lvl <= 2 ? getLocalizedNotationClefName("treble") + " · " + getNotationInversionLabel(0)
          : lvl === 3 ? tr("Dreiklänge", "Triads") + " · " + tr("enge Lage", "close voicing")
          : lvl === 4 ? getNotationInversionLabel(0) : [1, 2, 3].map(getNotationInversionLabel).join(" · ")
      }))
    },
    {
      mode: "notation-scale-build",
      title: scaleEntryTitle(), desc: scaleEntryHint(),
      levels: getExerciseModeSpec("notation-scale-build").levels.map(lvl => ({
        lvl,
        title: tf("Stufe {lvl}: {lbl}", "Level {lvl}: {lbl}", { lvl, lbl: scaleEntryLevelLabel(lvl) }),
        sub: scaleEntryLevelSub(lvl)
      }))
    },
    {
      mode: "notation-chords",
      title: tr("Akkorde lesen", "Chord Reading"),
      desc: tr(
        "Mehrere Noten übereinander: Lies Grundton und Akkordaufbau im Notensystem und wähle das passende Akkordsymbol (z. B. E, Em, E7, Esus4).",
        "Stacked notes: read root and chord structure on the staff and pick the matching chord symbol (e.g. E, Em, E7, Esus4)."
      ),
      levels: [
        { lvl: 1, title: tr("Stufe 1: Dreiklänge (Violin)", "Level 1: Triads (Treble)"), sub: tr("Dur, Moll, Vermindert, Übermäßig & Sus", "Major, minor, dim, aug & sus (root pos.)") },
        { lvl: 2, title: tr("Stufe 2: Dreiklänge (Bass)", "Level 2: Triads (Bass)"),     sub: tr("Alle Grundtypen im Bassschlüssel", "Basic chord types in bass clef") },
        { lvl: 3, title: tr("Stufe 3: Umkehrungen", "Level 3: Inversions"),             sub: tr("Dreiklänge & Sus in allen Stellungen, beide Schlüssel", "Triads & sus in all inversions, both clefs") },
        { lvl: 4, title: tr("Stufe 4: Alle Typen & Septakkorde", "Level 4: All Types & 7th Chords"), sub: tr("E, Em, E7, Emaj7, Esus4 u. v. m. inkl. Umkehrungen", "E, Em, E7, Emaj7, Esus4 & more + inversions") }
      ]
    },
    {
      mode: "notation-symbols",
      title: tr("Symbole & Spielanweisungen", "Symbols & Markings"),
      desc: tr(
        "Mehr als nur Notenköpfe: Trainiere Dynamik, Tempo, Artikulation, Verzierungen, Spielweisen sowie Ablauf- & Sprungzeichen (Segno, Coda, Voltenklammern).",
        "More than noteheads: master dynamics, tempo, articulation, ornaments, performance terms and score roadmaps (Segno, Coda, volta brackets)."
      ),
      levels: [
        { lvl: 1, title: tr("Stufe 1: Dynamik & Lautstärke", "Level 1: Dynamics & Volume"), sub: tr("ppp bis fff, Crescendo/Decrescendo, sfz, fp & subito p", "ppp to fff, crescendo/decrescendo, sfz, fp & subito p") },
        { lvl: 2, title: tr("Stufe 2: Tempo, Agogik & Ausdruck", "Level 2: Tempo, Agogics & Character"), sub: tr("Largo bis Presto, rit./accel., Fermate, dolce & maestoso", "Largo to Presto, rit./accel., fermata, dolce & maestoso") },
        { lvl: 3, title: tr("Stufe 3: Artikulation & Spielweisen", "Level 3: Articulation & Playing Styles"), sub: tr("Staccato, Legato, Haltebogen, Triller, 8va, Pedal & pizz.", "Staccato, legato, ties, trills, 8va, pedal & pizz.") },
        { lvl: 4, title: tr("Stufe 4: Ablauf, Form & Coda", "Level 4: Form, Repeats & Coda"), sub: tr("Wiederholung, 1./2. Klammer, D.C., Segno, Coda & Spielreihenfolge", "Repeats, 1st/2nd endings, D.C., Segno, Coda & play order") },
        { lvl: 5, title: tr("Stufe 5: Alle Bereiche gemischt", "Level 5: All Areas Mixed"), sub: tr("Kompletter Profi-Mix aus Begriffen, Symbolen & Ablauf-Partituren", "Full pro mix of terms, symbols & score roadmap puzzles") }
      ]
    }
  ];
  return NOTATION_SECTIONS;
}

// Gliederung der Notationsseite. Jede Übung aus buildNotationTypeMenuItems() steht in genau einer Gruppe
const NOTATION_MENU_GROUPS = Object.freeze([
  {
    id: "read", label: () => tr("Noten lesen", "Reading Music"),
    items: ["notation-treble", "notation-bass", "notation-alto", "notation-tenor", "notation-mixed", "notation-grand",
      "notation-keys", "notation-intervals", "notation-chords", "sing-sight"]
  },
  { id: "write", label: () => tr("Selbst bilden", "Writing Notes"), items: ["notation-build", "notation-chord-build", "notation-scale-build"] },
  {
    id: "dictation", label: () => tr("Diktate", "Dictation"),
    items: ["notation-melody-entry", "notation-rhythm-entry", "notation-melody-dictation", "notation-two-voice"]
  },
  { id: "theory", label: () => tr("Musiklehre", "Music theory"), items: ["notation-key-id", "notation-scales", "notation-meter", "notation-symbols"] },
  { id: "tabs", label: () => tr("Gitarre & Bass", "Guitar & Bass"), items: ["tab-read"] }
]);

// Diktate mit anderem Schwerpunkt stehen in ihrer eigenen Kategorie. Wer sie hier sucht, soll sie trotzdem finden
const NOTATION_DICTATION_LINKS = Object.freeze([
  { category: "rhythm", id: "rhythm-dictation", label: () => tr("Rhythmus-Diktat", "Rhythm Dictation") },
  { category: "melody", id: "dictation", label: () => tr("Kombi-Diktat", "Full Dictation") },
  { category: "melody", id: "jazz-phrases", label: () => jazzPhrasesLevelLabel(4) },
  { category: "cadence", id: "cadence-dictation", label: () => cadenceDictationTitle() }
]);

function renderNotationDictationLinksHtml() {
  return `
    <div class="cat-cross-links" role="group" aria-labelledby="notationDictationLinksLabel">
      <span id="notationDictationLinksLabel" class="cat-cross-links-label">${escapeHtml(tr("Diktate in anderen Kategorien", "Dictation in other categories"))}</span>
      ${NOTATION_DICTATION_LINKS.map(link => `<button type="button" class="k-filter-pill" data-notation-dictation-link="${link.id}">${escapeHtml(link.label())}${CATEGORY_CHEVRON_SVG}</button>`).join("")}
    </div>`;
}

function renderNotationTypeMenu(container, categoryKey, items) {
  const groups = NOTATION_MENU_GROUPS.map(group => ({ ...group, label: group.label() }));
  const sorted = groups.flatMap(group => group.items.map(id => ({ ...items.find(item => item.id === id), group: group.label })));
  renderCategoryTypeMenu(container, categoryKey, sorted, {
    groupEndHtml: { [groups.find(group => group.id === "dictation").label]: renderNotationDictationLinksHtml() }
  });
  container.querySelectorAll("[data-notation-dictation-link]").forEach(btn => {
    btn.addEventListener("click", () => {
      const link = NOTATION_DICTATION_LINKS.find(entry => entry.id === btn.dataset.notationDictationLink);
      openCategoryPage(link.category, { sectionId: link.id });
    });
  });
}

function buildNotationTypeMenuItems() {
  const KEY_POOL_CHIPS = [
    { id: "none",   label: tr("Ohne (C-Dur)", "None (C Major)") },
    { id: "easy",   label: tr("Leicht (1–2 ♯/♭)", "Easy (1–2 ♯/♭)") },
    { id: "medium", label: tr("Mittel (3–4 ♯/♭)", "Medium (3–4 ♯/♭)") },
    { id: "hard",   label: tr("Schwer (5–6 ♯/♭)", "Hard (5–6 ♯/♭)") },
    { id: "all",    label: tr("Alle (1–6 ♯/♭)", "All (1–6 ♯/♭)") }
  ];

  const TRAINER_CLEFS = [
    { mode: "notation-treble", label: tr("Violinschlüssel", "Treble") },
    { mode: "notation-bass",   label: tr("Bassschlüssel", "Bass") },
    { mode: "notation-alto",   label: tr("Altschlüssel", "Alto") },
    { mode: "notation-tenor", label: getLocalizedNotationClefName("tenor") },
    { mode: "notation-mixed",  label: tr("Schlüssel-Mix", "Mixed") },
    { mode: "notation-grand",  label: tr("Doppelsystem", "Grand Staff") }
  ];

  const TRAINER_RANGES = [
    { lvl: 1, label: tr("5 Linien", "5 Lines") },
    { lvl: 2, label: tr("±2 Hilfslinien", "±2 Ledgers") },
    { lvl: 3, label: tr("±3 Hilfslinien", "±3 Ledgers") }
  ];

  const NOTATION_TYPE_ITEMS = [
    {
      id: "notation-treble",
      title: tr("Violinschlüssel (G-Schlüssel)", "Treble Clef (G Clef)"),
      desc: tr(
        "Der G-Schlüssel markiert g' (G4) auf der 2. Linie von unten – die Basis für Klavier (rechte Hand), Gesang, Violine, Flöte &amp; Gitarre.",
        "Marks G4 on the 2nd line from the bottom — essential for piano right hand, vocals, violin, flute &amp; guitar."
      ),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: true
    },
    {
      id: "notation-bass",
      title: tr("Bassschlüssel (F-Schlüssel)", "Bass Clef (F Clef)"),
      desc: tr(
        "Der F-Schlüssel markiert f (F3) auf der 4. Linie zwischen den beiden Punkten – Standard für Bass, Cello, Posaune &amp; Klavier (linke Hand).",
        "Marks F3 on the 4th line between its two dots — standard for bass, cello, trombone &amp; piano left hand."
      ),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false
    },
    {
      id: "notation-alto",
      title: tr("Altschlüssel (C-Schlüssel)", "Alto Clef (C Clef)"),
      desc: tr(
        "Der C-Schlüssel legt das mittlere c' (C4) exakt auf die 3. (mittlere) Notenlinie – Pflichtschlüssel für Bratsche &amp; Partiturlesen.",
        "Places middle C4 right on the 3rd (center) line — standard clef for viola and full-score reading."
      ),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false
    },
    {
      id: "notation-tenor", title: getLocalizedNotationClefName("tenor"),
      desc: getLocalizedNotationClefAnchorHint("tenor"), meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("notation-tenor").levels.length })
    },
    {
      id: "notation-mixed",
      title: tr("Alle Schlüssel gemischt", "Mixed Clefs"),
      desc: NOTATION_ACTIVE_CLEFS.map(getLocalizedNotationClefName).join(" · "),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false
    },
    {
      id: "notation-grand",
      title: tr("Doppelsystem (Violin- &amp; Bassschlüssel)", "Grand Staff (Treble &amp; Bass)"),
      desc: tr(
        "Klaviersystem mit beiden Schlüsseln gleichzeitig: von Einzelnoten über zweihändige Zweiklänge bis zu Akkorden auf beide Hände verteilt.",
        "Piano grand staff with both clefs at once: from single notes to two-hand dyads and chords split across both hands."
      ),
      meta: tf("{n} Stufen", "{n} Levels", { n: 5 }),
      isBeginner: false
    },
    getNotationIntervalMenuItem(),
    { ...getNotationIntervalMenuItem(), id: "notation-build", title: notationBuildTitle(), desc: notationBuildHint() },
    {
      id: "notation-chords",
      title: tr("Akkorde lesen", "Chord Reading"),
      desc: tr(
        "Mehrere Noten übereinander: Lies Grundton und Akkordaufbau im Notensystem und wähle das passende Akkordsymbol (z. B. E, Em, E7, Esus4).",
        "Stacked notes: read root and chord structure on the staff and pick the matching chord symbol (e.g. E, Em, E7, Esus4)."
      ),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false
    },
    {
      id: "notation-chord-build", title: chordEntryTitle(), desc: chordEntryHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("notation-chord-build").levels.length }),
      isBeginner: false
    },
    {
      id: "notation-scale-build", title: scaleEntryTitle(), desc: scaleEntryHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("notation-scale-build").levels.length }),
      isBeginner: false
    },
    {
      id: "notation-melody-entry", title: melodyEntryTitle(), desc: melodyEntryHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("notation-melody-entry").levels.length }),
      isBeginner: false
    },
    {
      id: "notation-rhythm-entry", title: rhythmEntryTitle(), desc: rhythmEntryHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("notation-rhythm-entry").levels.length }),
      isBeginner: false
    },
    {
      id: "sing-sight", title: getSingMatchModeTitle("sing-sight"), desc: singSightHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("sing-sight").levels.length }),
      isBeginner: false
    },
    {
      id: "notation-melody-dictation", title: melodyDictationTitle(), desc: melodyDictationHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("notation-melody-dictation").levels.length }),
      isBeginner: false
    },
    {
      id: "notation-two-voice", title: twoVoiceDictationTitle(), desc: twoVoiceDictationHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("notation-two-voice").levels.length }),
      isBeginner: false
    },
    {
      id: "notation-keys",
      title: tr("Tonarten-Blattspiel (Generalvorzeichen)", "Key-Signature Sight-Reading"),
      desc: tr(
        "Lies ganze 8-Noten-Phrasen mit vorgegebener Tonart im Notensystem und beachte die Vorzeichen vom Blatt!",
        "Read 8-note phrases with an active key signature on the staff and remember the sharps &amp; flats while playing!"
      ),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false
    },
    ...NOTATION_THEORY_MODES.map(id => ({
      id, title: notationTheoryTitle(id), desc: notationTheoryHint(id),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec(id).levels.length })
    })),
    {
      id: "notation-symbols",
      title: tr("Symbole & Spielanweisungen", "Symbols & Markings"),
      desc: tr(
        "Dynamik (pp–ff, sfz), Tempo & Ausdruck, Artikulation & Verzierungen sowie Ablauf- und Sprungzeichen (Wiederholung, Volten, Segno, Coda).",
        "Dynamics (pp–ff, sfz), tempo &amp; character, articulation &amp; ornaments, plus repeats, voltas, Segno &amp; Coda."
      ),
      meta: tf("{n} Stufen", "{n} Levels", { n: 5 }),
      isBeginner: true
    },
    {
      id: "tab-read",
      title: tr("Tabulatur", "Tablature"),
      desc: tr("Lies Zahlen und Akkorde, lerne die Spielzeichen, setze Griffe und schreibe Phrasen nach Gehör auf.", "Read numbers and chords, learn the playing symbols, place notes yourself and write down phrases by ear."),
      meta: tf("{n} Stufen", "{n} Levels", { n: TABLATURE_PAGE_MODES.reduce((sum, mode) => sum + getExerciseModeSpec(mode).levels.length, 0) })
    }
  ].map(item => ({ ...item, titleHtml: formatStackedParenTitle(item.title) }));
  return { KEY_POOL_CHIPS, TRAINER_CLEFS, TRAINER_RANGES, NOTATION_TYPE_ITEMS };
}

function buildNotationKeyToolbarContext({ selectedNotType, KEY_POOL_CHIPS, TRAINER_CLEFS }) {
  const selectedKeyMode = normalizeNotationKeyMode(state.settings.notationKeyMode);
  const hasSelectedKey = selectedKeyMode !== "none";
  const trainerClefMode = TRAINER_CLEFS.some(item => item.mode === state.settings.notationKeyTrainerClef)
    ? state.settings.notationKeyTrainerClef
    : "notation-treble";
  const trainerRangeLvl = Math.max(1, Math.min(3, parseInt(state.settings.notationKeyTrainerLevel, 10) || 2));
  const effectiveClefForPreview = selectedNotType.id === "notation-keys" ? trainerClefMode : selectedNotType.id;
  const previewClefId = (effectiveClefForPreview === "notation-mixed" || effectiveClefForPreview === "notation-grand" || effectiveClefForPreview === "notation-chords")
    ? "treble"
    : getNotationClefFromMode(effectiveClefForPreview);

  const previewKeySigId = isNotationKeyPoolMode(selectedKeyMode)
    ? (selectedKeyMode === "easy" ? "D" : selectedKeyMode === "medium" ? "Eb" : selectedKeyMode === "hard" ? "B" : "A")
    : selectedKeyMode;
  // Breite passend zur Zahl der Vorzeichen, damit kein leerer Linienrest übrig bleibt
  const previewSigCount = getNotationKeySignatureSteps(previewClefId, normalizeNotationKeySigId(previewKeySigId)).length;
  const previewSvg = buildNotationStaffSVG([], {
    clefId: previewClefId,
    keySignatureId: previewKeySigId,
    width: Math.max(140, 118 + previewSigCount * 10),
    compact: true
  });
  // Bei Tonart-Gruppen: Schwierigkeitsgrad in der ersten Zeile, das Beispiel immer in einer eigenen Zeile darunter
  const previewExample = isNotationKeyPoolMode(selectedKeyMode)
    ? tf("Beispiel: {ex}", "Example: {ex}", {
        ex: `${getLocalizedNotationKeySigName(previewKeySigId)} (${getLocalizedNotationKeySigBadge(previewKeySigId, true)})`
      })
    : "";
  const previewTitle = isNotationKeyPoolMode(selectedKeyMode)
    ? getLocalizedNotationKeyModeLabel(selectedKeyMode, false)
    : (selectedKeyMode === "none"
        ? tr("Keine Generalvorzeichen (C-Dur)", "No key signature (C Major)")
        : `${getLocalizedNotationKeySigName(selectedKeyMode)} • ${getLocalizedNotationKeySigBadge(selectedKeyMode, true)}`);
  const previewDesc = (selectedNotType.id === "notation-melody-entry" || selectedNotType.id === "notation-melody-dictation") ? melodyEntryKeyHint()
    : selectedNotType.id === "notation-chord-build"
    ? (isNotationKeyPoolMode(selectedKeyMode)
        ? tr("Im Zufallsmodus wechselt die Tonart nach acht Akkorden.", "In random mode the key changes after eight chords.")
        : tr("Prüfe das Vorzeichen.", "Check the accidental."))
    : ["notation-intervals", "notation-build"].includes(selectedNotType.id)
    ? (isNotationKeyPoolMode(selectedKeyMode)
        ? tr("Im Zufallsmodus wechselt die Tonart nach acht Notenpaaren.", "In random mode the key changes after eight pairs of notes.")
        : tr("Ab Stufe 4 kommen zusätzliche Versetzungszeichen hinzu.", "From level 4, individual notes can also have accidentals."))
    : selectedKeyMode === "none"
    ? tr(
        "Alle Noten gelten zunächst als Stammtöne (bei Stufe 4 mit ♯/♭ direkt vor einzelnen Noten).",
        "All notes read as naturals unless Level 4 places an accidental right before the note."
      )
    : tr(
        "Das Generalvorzeichen gilt für das ganze System: Achte bei betroffenen Stammlinien &amp; Räumen automatisch auf die schwarzen Tasten!",
        "This key signature applies across the whole staff: play sharps/flats automatically on altered letters!"
      );

  const renderSigChip = (sigId) => {
    const badge = getLocalizedNotationKeySigBadge(sigId, false);
    const shortName = getLocalizedNotationKeySigName(sigId, true).replace(/-Dur$| Major$| majeur$| мажор$/i, "");
    const activeCls = selectedKeyMode === sigId ? " active" : "";
    return `
      <button type="button" class="notation-key-sig-btn${activeCls}" aria-pressed="${selectedKeyMode === sigId}" data-notation-keymode="${sigId}">
        <span class="notation-key-sig-name">${escapeHtml(shortName)}</span>
        <span class="notation-key-sig-badge">${escapeHtml(badge)}</span>
      </button>
    `;
  };

  const NOTATION_DIFFICULTY_CARDS = [
    {
      lvl: 1,
      title: tr("Stufe 1: Im System", "Level 1: On Staff"),
      sub: hasSelectedKey
        ? tf("5 Linien • {key}", "5 lines • {key}", { key: getLocalizedNotationKeyModeLabel(selectedKeyMode, true) })
        : tr("5 Linien &amp; 4 Räume (Stammtöne)", "5 lines &amp; 4 spaces (naturals)")
    },
    {
      lvl: 2,
      title: tr("Stufe 2: ±1–2 Hilfslinien", "Level 2: ±1–2 Ledgers"),
      sub: hasSelectedKey
        ? tf("±2 Hilfslinien • {key}", "±2 ledgers • {key}", { key: getLocalizedNotationKeyModeLabel(selectedKeyMode, true) })
        : tr("Erweiterter Umfang ohne Vorzeichen", "Extended range without accidentals")
    },
    {
      lvl: 3,
      title: tr("Stufe 3: Bis 3 Hilfslinien", "Level 3: Up to 3 Ledgers"),
      sub: hasSelectedKey
        ? tf("±3 Hilfslinien • {key}", "±3 ledgers • {key}", { key: getLocalizedNotationKeyModeLabel(selectedKeyMode, true) })
        : tr("Voller Bereich nach oben &amp; unten", "Up to 3 ledger lines above &amp; below")
    },
    {
      lvl: 4,
      title: hasSelectedKey
        ? tr("Stufe 4: + Auflösungszeichen (♮)", "Level 4: + Naturals (♮)")
        : tr("Stufe 4: 3 Hilfsl. + Vorzeichen", "Level 4: 3 Ledgers + ♯/♭"),
      sub: hasSelectedKey
        ? tr("Tonart inkl. ♮ &amp; extra Vorzeichen", "Key sig. plus ♮ &amp; accidentals")
        : tr("Voller Umfang mit ♯ und ♭", "Full 3-ledger range with sharps &amp; flats")
    }
  ];

  const KEY_SIGNATURE_CARDS = [
    {
      id: "key_easy",
      keyMode: "easy",
      lvl: trainerRangeLvl,
      title: tr("Leichte Tonarten (1–2 ♯/♭)", "Easy Keys (1–2 ♯/♭)"),
      sub: tr("G-, D-, F- &amp; B-Dur am Systemanfang", "G, D, F &amp; Bb Major key signatures")
    },
    {
      id: "key_medium",
      keyMode: "medium",
      lvl: trainerRangeLvl,
      title: tr("Mittlere Tonarten (3–4 ♯/♭)", "Medium Keys (3–4 ♯/♭)"),
      sub: tr("A-, E-, Es- &amp; As-Dur im Wechsel", "A, E, Eb &amp; Ab Major rotating")
    },
    {
      id: "key_all",
      keyMode: "all",
      lvl: trainerRangeLvl,
      title: tr("Alle 12 Tonarten (1–6 ♯/♭)", "All 12 Keys (1–6 ♯/♭)"),
      sub: tr("Kompletter Quintenzirkel bis Fis/Ges", "Full circle of fifths up to F♯ / G♭")
    },
    {
      id: "key_nat",
      keyMode: "all",
      lvl: 4,
      title: tr("Tonarten + Auflösungszeichen", "Key Signatures + Naturals (♮)"),
      sub: tr("Blattspiel-Profi mit ♮ &amp; Wechselvorzeichen", "Pro sight-reading with ♮ &amp; accidentals")
    }
  ];

  const keyToolbarHtml = `
    <div class="notation-key-toolbar">
      <div class="notation-key-pool-row">
        ${KEY_POOL_CHIPS.map(ch => `
          <button type="button" class="k-filter-pill${selectedKeyMode === ch.id ? " active" : ""}" aria-pressed="${selectedKeyMode === ch.id}" data-notation-keymode="${ch.id}">
            ${escapeHtml(ch.label)}
          </button>
        `).join("")}
      </div>
      <div class="notation-key-groups">
        <div class="notation-key-group-row">
          ${NOTATION_SHARP_KEY_ORDER.map(renderSigChip).join("")}
        </div>
        <div class="notation-key-group-row">
          ${NOTATION_FLAT_KEY_ORDER.map(renderSigChip).join("")}
        </div>
      </div>
      <div class="notation-key-preview-box">
        <div class="notation-key-preview-svg">${previewSvg}</div>
        <div class="notation-key-preview-copy">
          <span class="notation-key-preview-title">${escapeHtml(previewTitle)}</span>
          ${previewExample ? `<span class="notation-key-preview-example">${escapeHtml(previewExample)}</span>` : ""}
          <span class="notation-key-preview-desc">${previewDesc}</span>
        </div>
      </div>
    </div>
  `;
  return { selectedKeyMode, trainerClefMode, trainerRangeLvl, NOTATION_DIFFICULTY_CARDS, KEY_SIGNATURE_CARDS, keyToolbarHtml };
}

function renderNotationKeyTrainerSubpage(container, { TRAINER_CLEFS, TRAINER_RANGES, trainerClefMode, trainerRangeLvl, KEY_SIGNATURE_CARDS, keyToolbarHtml }) {
  container.innerHTML = `
    <div class="subpage-section">
      <h3 class="subpage-section-title">${formatStackedParenTitle(tr("Tonarten-Blattspiel (Generalvorzeichen)", "Key-Signature Sight-Reading"))}</h3>
      <p class="subpage-section-desc">${tr(
        "Lies ganze 8-Noten-Phrasen mit vorgegebener Tonart im Notensystem und beachte die Vorzeichen vom Blatt!",
        "Read 8-note phrases with an active key signature on the staff and remember the sharps &amp; flats while playing!"
      )}</p>
      <div class="notation-key-quick-group">
        <span class="notation-key-quick-label">${tr("Schlüssel &amp; Umfang für diesen Direktstart:", "Clef &amp; range for quick-start cards:")}</span>
        <div class="notation-key-quick-row" role="group" aria-label="${escapeHtml(tr("Schlüssel-Mix", "Mixed Clefs"))}">
          ${TRAINER_CLEFS.map(tc => `
            <button type="button" class="k-filter-pill${trainerClefMode === tc.mode ? " active" : ""}" data-notation-trainer-clef="${tc.mode}" aria-pressed="${trainerClefMode === tc.mode}">
              ${escapeHtml(tc.label)}
            </button>
          `).join("")}
        </div>
        <div class="notation-range-row" role="group" aria-label="${escapeHtml(tr("Notensystem", "Musical staff"))}">
          ${TRAINER_RANGES.map(trng => `
            <button type="button" class="k-filter-pill${trainerRangeLvl === trng.lvl ? " active" : ""}" data-notation-trainer-lvl="${trng.lvl}" aria-pressed="${trainerRangeLvl === trng.lvl}">
              ${escapeHtml(trng.label)}
            </button>
          `).join("")}
        </div>
      </div>
      <div class="subpage-nodes-grid">
        ${KEY_SIGNATURE_CARDS.map(kc => `
          <button class="subpage-node-btn" data-launch-notation-key="${kc.id}" data-notation-keymode-launch="${kc.keyMode}" data-notation-mode="${trainerClefMode}" data-notation-lvl="${kc.lvl}">
            <div class="node-circle"></div>
            <span class="node-title">${kc.title}</span>
            <span class="node-sub">${kc.sub}</span>
          </button>
        `).join("")}
      </div>
    </div>

    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("Tonart / Generalvorzeichen wählen", "Choose Key Signature")}</h3>
      <p class="subpage-section-desc">${tr(
        "Lege fest, ob Tonarten mit Vorzeichen am Notenanfang stehen sollen – gilt auch für alle Schlüssel-Übungen.",
        "Set a key signature at the start of the staff — also applies to all clef exercises."
      )}</p>
      ${keyToolbarHtml}
    </div>
  `;
}

function renderNotationDetailSubpage(container, ctx) {
  const { selectedNotType, variants, NOTATION_SECTIONS, NOTATION_DIFFICULTY_CARDS, selectedKeyMode, keyToolbarHtml, getIntervalMode, setIntervalMode, getKeyDrawerOpen, setKeyDrawerOpen, rerender } = ctx;
  const intervalMode = getIntervalMode();
  const notationKeyDrawerOpen = getKeyDrawerOpen();
  const intervalSection = ["notation-intervals", "notation-build"].includes(selectedNotType.id);
  const sec = intervalSection ? {
    ...selectedNotType, mode: intervalMode,
    levels: getExerciseModeSpec(intervalMode).levels.map(lvl => ({
      lvl,
      title: tf("Stufe {lvl}: {lbl}", "Level {lvl}: {lbl}", { lvl, lbl: getNotationIntervalLevelLabel(lvl) }),
      sub: lvl <= 2 && !isNotationBuildMode(intervalMode) ? tr("Nur die Intervallzahl", "Interval number only")
        : lvl <= 3 ? tr("Nur leitereigene Töne", "Only notes in the key")
        : lvl <= 5 ? getLocalizedNotationClefName(lvl === 5 ? "bass" : "treble") + " • ♯ ♭ ♮"
        : tr("Violin-, Bass- und Altschlüssel", "Treble, bass and alto clefs")
    }))
  } : NOTATION_SECTIONS.find(s => s.mode === selectedNotType.id);
  const isSymbolsSec = sec.mode === "notation-symbols";
  // Marker der Stufen zeigen den Stand der gerade gewählten Tonart-Gruppe
  const progressKeyGroup = !isNotationStaffMode(sec.mode) ? "none" : getNotationKeyProgressGroup(selectedKeyMode);
  const keyGroupAttr = progressKeyGroup === "none" ? "" : ` data-notation-keygroup="${progressKeyGroup}"`;
  // Einzeltonart gewählt: kurz sagen, zu welcher Gruppe ihr Fortschritt zählt
  const progressGroupNoteHtml = (progressKeyGroup !== "none" && !isNotationKeyPoolMode(selectedKeyMode))
    ? `<p class="subpage-section-desc notation-progress-group-note">${escapeHtml(tf(
        "Fortschritt zählt für: {group}",
        "Progress counts toward: {group}",
        { group: getLocalizedNotationKeyModeLabel(progressKeyGroup, false) }
      ))}</p>`
    : "";
  const sectionHeadHtml = !isNotationStaffMode(sec.mode)
    ? `<h3 class="subpage-section-title">${formatStackedParenTitle(sec.title)}</h3>`
    : `<div class="subpage-section-head-row">
        <h3 class="subpage-section-title">${formatStackedParenTitle(sec.title)}</h3>
        <div class="subpage-section-head-trail">
          <span class="subpage-section-key-pill">${escapeHtml(getLocalizedNotationKeyModeLabel(selectedKeyMode, true))}</span>
        </div>
      </div>`;
  // Melodisch/Harmonisch/Gemischt wie die Dur/Moll-Leiste (renderCategoryTonalitySegment) oben als Segment-Karte
  const intervalVariantSegmentHtml = intervalSection ? `
    <div class="notation-key-toolbar category-tonality-toolbar">
      <div class="notation-key-quick-group">
        <div class="notation-key-quick-row" role="group" aria-label="${escapeHtml(tr("Anordnung der Noten", "Note arrangement"))}">
          ${variants.map(mode => `
            <button type="button" class="k-filter-pill${intervalMode === mode ? " active" : ""}"
              data-read-interval="${mode}" aria-pressed="${intervalMode === mode}">${escapeHtml(getNotationIntervalVariant(mode))}</button>
          `).join("")}
        </div>
      </div>
    </div>` : "";
  container.innerHTML = `
    ${intervalVariantSegmentHtml}
    <div class="subpage-section">
      ${sectionHeadHtml}
      <p class="subpage-section-desc">${sec.desc}</p>
      ${progressGroupNoteHtml}
      ${(sec.mode === "notation-rhythm-entry" || sec.mode === "notation-melody-dictation") && !isExplorerModeEnabled() ? renderCategorySwitchCard({
        id: sec.mode === "notation-rhythm-entry" ? "notationRhythmGuidedDictation" : "notationMelodyGuidedDictation",
        title: tr("Geführtes Vorspielen", "Guided playback"),
        sub: tr("Erst alles, dann Takt für Takt, dann wieder alles abspielen", "Play the whole phrase, then each bar, then the whole phrase again"),
        checked: Boolean(state.settings.rhythmDictationGuided),
        dataAttr: "data-guided-dictation"
      }) : ""}
      <div class="subpage-nodes-grid">
        ${(sec.levels || NOTATION_DIFFICULTY_CARDS).map(lv => `
          <button class="subpage-node-btn" data-launch-notation="${sec.mode}" data-notation-lvl="${lv.lvl}"${keyGroupAttr}>
            <div class="node-circle"></div>
            <span class="node-title">${lv.title}</span>
            <span class="node-sub">${lv.sub}</span>
          </button>
        `).join("")}
      </div>
      ${isSymbolsSec ? `
        <div class="nts-category-ref-row">
          <button type="button" class="btn-tool nts-category-ref-btn" data-open-nts-ref="1">
            ${escapeHtml(tr("Im Wissens-Hub nachschlagen: Vortragszeichen & Symbole →", "Look up in Knowledge Hub: Expression Marks & Symbols →"))}
          </button>
        </div>
      ` : ""}
    </div>

    ${!isNotationStaffMode(sec.mode) ? "" : `
      <details class="notation-key-collapse"${notationKeyDrawerOpen ? " open" : ""}>
        <summary class="notation-key-collapse-summary">
          <span>${escapeHtml(tr("Tonart / Generalvorzeichen anpassen", "Customize Key Signature"))}</span>
          <span class="subpage-section-key-pill">${escapeHtml(getLocalizedNotationKeyModeLabel(selectedKeyMode, true))}</span>
        </summary>
        <div class="notation-key-collapse-body">${keyToolbarHtml}</div>
      </details>
    `}
  `;

  container.querySelectorAll("[data-read-interval]").forEach(btn => {
    btn.addEventListener("click", () => {
      setIntervalMode(btn.dataset.readInterval);
      rerender();
      container.querySelector(`[data-read-interval="${getIntervalMode()}"]`)?.focus({ preventScroll: true });
    });
  });
  const detailsEl = container.querySelector(".notation-key-collapse");
  detailsEl?.addEventListener("toggle", () => {
    setKeyDrawerOpen(Boolean(detailsEl.open));
  });
  container.querySelectorAll("[data-open-nts-ref]").forEach(btn => {
    btn.addEventListener("click", () => openKnowledgeRef("notation-symbols", { returnView: "category" }));
  });
  bindCategorySwitchCard(container, "[data-guided-dictation]", next => {
    state.settings.rhythmDictationGuided = next;
    rememberPracticeProgress();
  });
}

function bindNotationCategoryCommonEvents(container, { TRAINER_CLEFS, rerender }) {
  container.querySelectorAll("[data-notation-keymode]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.setNotationKeyMode(btn.dataset.notationKeymode);
      rerender();
    });
  });

  container.querySelectorAll("[data-notation-trainer-clef]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.settings.notationKeyTrainerClef = TRAINER_CLEFS.some(item => item.mode === btn.dataset.notationTrainerClef)
        ? btn.dataset.notationTrainerClef
        : "notation-treble";
      rerender();
    });
  });

  container.querySelectorAll("[data-notation-trainer-lvl]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.settings.notationKeyTrainerLevel = Math.max(1, Math.min(3, parseInt(btn.dataset.notationTrainerLvl, 10) || 2));
      rerender();
    });
  });

  container.querySelectorAll("[data-launch-notation-key]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.setNotationLevel(btn.dataset.notationMode, btn.dataset.notationLvl, btn.dataset.notationKeymodeLaunch);
      state.exerciseReturnView = "category";
      switchView("exercise");
    });
  });

  container.querySelectorAll("[data-launch-notation]").forEach(btn => {
    btn.addEventListener("click", () => {
      const { launchNotation, notationLvl } = btn.dataset;
      if (isSingMatchMode(launchNotation)) {
        state.setMode(launchNotation);
        state.setSingMatchLevel(launchNotation, notationLvl);
      } else if (isTabMode(launchNotation)) applyModeAndLevelFromConfig({ mode: launchNotation, level: notationLvl });
      else state.setNotationLevel(launchNotation, notationLvl);
      state.exerciseReturnView = "category";
      switchView("exercise");
    });
  });

  markBeginnerExerciseNodes(container);
}

function renderNotationCategoryPage(container, activeSection, categoryKey) {
  const variants = activeSection === "notation-build" ? NOTATION_BUILD_MODES : NOTATION_INTERVAL_MODES;
  let intervalMode = variants.includes(state.settings.mode) ? state.settings.mode : variants[0];
  const NOTATION_SECTIONS = buildNotationSectionsCatalog();
  const { KEY_POOL_CHIPS, TRAINER_CLEFS, TRAINER_RANGES, NOTATION_TYPE_ITEMS } = buildNotationTypeMenuItems();

  const selectedNotType = activeSection ? NOTATION_TYPE_ITEMS.find(t => t.id === activeSection) : null;
  let notationKeyDrawerOpen = false;

  const renderNotationCategoryBody = () => {
    if (!selectedNotType) {
      state.activeCategorySection = null;
      renderNotationTypeMenu(container, categoryKey, NOTATION_TYPE_ITEMS);
      return;
    }

    state.activeCategorySectionTitle = selectedNotType.title.replace(/&amp;/g, "&");
    const toolbarCtx = buildNotationKeyToolbarContext({ selectedNotType, KEY_POOL_CHIPS, TRAINER_CLEFS });

    if (selectedNotType.id === "tab-read") {
      container.innerHTML = renderTablaturePageHtml();
      bindTablaturePageSwitch(container, renderNotationCategoryBody);
      bindTabInstrumentSwitch(container, renderNotationCategoryBody);
      document.getElementById("openTablatureHelpBtn")?.addEventListener("click", () => openCategoryHelpPage(categoryKey));
      document.getElementById("openTablatureKnowledgeRefBtn")?.addEventListener("click", () => openKnowledgeRef("tablature", { returnView: "category" }));
      document.getElementById("openTablatureFretboardBtn")?.addEventListener("click", () => openFretboardView("category"));
    } else if (selectedNotType.id === "notation-keys") {
      renderNotationKeyTrainerSubpage(container, { ...toolbarCtx, TRAINER_CLEFS, TRAINER_RANGES });
    } else {
      renderNotationDetailSubpage(container, {
        ...toolbarCtx,
        selectedNotType,
        variants,
        NOTATION_SECTIONS,
        getIntervalMode: () => intervalMode,
        setIntervalMode: (next) => { intervalMode = next; },
        getKeyDrawerOpen: () => notationKeyDrawerOpen,
        setKeyDrawerOpen: (next) => { notationKeyDrawerOpen = next; },
        rerender: renderNotationCategoryBody
      });
    }

    bindNotationCategoryCommonEvents(container, { TRAINER_CLEFS, rerender: renderNotationCategoryBody });
  };

  renderNotationCategoryBody();
}
