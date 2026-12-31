/**
 * Lauscher • Kategorie-Unterseite „Intervalle“ (#viewCategory)
 *
 * Enthält den Intervall-Katalog sowie die Unterseiten für Standard-Intervalle,
 * Nachsingen, MIDI, Intonation und eigene Intervall-Auswahl.
 * Wird vor js/categories.js geladen (CATEGORY_PAGE_BUILDERS.interval).
 */

"use strict";

const INNER_HEARING_ENABLED = true; // „Stell dir die Quinte vor“ (js/inner-hearing.js)

function buildIntervalCategoryCatalog() {
  const INTERVAL_PLAY_SECTIONS = [
    {
      mode: "interval-melodic",
      title: tr("Melodische Intervalle (Aufwärts)", "Melodic Intervals (Ascending)"),
      desc: tr("Zwei Töne erklingen nacheinander vom Ausgangston nach oben", "Two notes played one after another, upward from the starting note"),
      circle: "circle-peach",
      dir: "up",
      isBeginner: true
    },
    {
      mode: "interval-melodic-down",
      title: tr("Melodische Intervalle (Abwärts)", "Melodic Intervals (Descending)"),
      desc: tr("Zwei Töne erklingen nacheinander vom Ausgangston nach unten", "Two notes played one after another, downward from the starting note"),
      circle: "circle-peach",
      dir: "down",
      isBeginner: true
    },
    {
      mode: "interval-harmonic",
      title: tr("Harmonische Intervalle", "Harmonic Intervals"),
      desc: tr("Beide Töne erklingen gleichzeitig als Zusammenklang", "Both notes sounded simultaneously in harmony"),
      circle: "circle-lilac",
      dir: null,
      isBeginner: true
    },
    {
      mode: "interval-drone",
      title: tr("Intervalle über Grundton-Fläche", "Intervals Over Root Pad"),
      desc: tr("Eine warme Streicher-Fläche hält den Grundton – nach kurzer Verzögerung erklingt der gesuchte Intervallton auf dem Klavier darüber", "A warm strings pad sustains the root pitch — after a short delay, piano plays the target interval tone above it"),
      circle: "circle-sage",
      dir: null,
      isBeginner: true
    }
  ];

  const groupListen = tr("Hören", "Listening", {
    fr: "Écoute", es: "Escucha", it: "Ascolto", nl: "Luisteren", da: "Lytning", no: "Lytting", pl: "Słuchanie", cs: "Poslech",
    tr: "Dinleme", uk: "Слухання", ur: "سننا", ar: "الاستماع", sv: "Lyssna", el: "Ακρόαση", fi: "Kuuntelu", pt: "Escuta", ja: "聴く", ko: "듣기", hu: "Hallgatás"
  });
  const groupActiveFree = tr("Aktiv & Frei", "Active & Custom", {
    fr: "Actif & libre", es: "Activo y libre", it: "Attivo e libero", nl: "Actief & Vrij", da: "Aktivt & frit", no: "Aktivt & fritt", pl: "Aktywne i własne", cs: "Aktivně a volně",
    tr: "Aktif ve serbest", uk: "Активно й вільно", ur: "فعال اور آزاد", ar: "نشط وحر", sv: "Aktivt och fritt", el: "Ενεργά και ελεύθερα", fi: "Aktiivinen ja vapaa", pt: "Ativo e livre", ja: "自分で演奏・自由設定", ko: "직접 연주와 자유 설정", hu: "Aktív és szabad"
  });

  const INTERVAL_TYPE_ITEMS = [
    ...INTERVAL_PLAY_SECTIONS.map(sec => ({
      id: sec.mode,
      group: groupListen,
      title: sec.title,
      desc: sec.desc,
      meta: tr("12 Stufen • Dur, Moll, Umfang & Chromatisch", "12 Levels • Major, Minor, Range & Chromatic"),
      isBeginner: sec.isBeginner
    })),
    {
      id: "intonation",
      group: groupListen,
      title: tr("Intonation: zu tief, sauber, zu hoch", "Intonation: Flat, In Tune, Sharp"),
      desc: tr(
        "Über einem Bordun erklingt ein zweiter Ton – ist er zu tief, sauber oder zu hoch? Schärft das Gehör für Schwebungen, wie es Streicher, Bläser und Chöre brauchen.",
        "A second tone sounds over a drone — is it flat, in tune or sharp? Trains your ear for beating, just as string, wind and choir musicians need it."
      ),
      meta: tr("5 Stufen • 35 bis 5 Cent", "5 Levels • 35 down to 5 cents"),
      isBeginner: false
    },
    ...(INNER_HEARING_ENABLED ? [{
      id: "inner-hearing",
      group: groupListen,
      title: tr("Stell dir die Quinte vor", "Imagine the fifth"),
      desc: tr(
        "Hör einen Ton, stell dir die Quinte darüber vor und vergleiche dann. Ohne Mikrofon.",
        "Hear a note, imagine the fifth above it, then compare. No microphone needed."
      ),
      meta: tr("Ohne Wertung", "Not scored"),
      isBeginner: false,
      onOpen: () => ensureLazyModuleLoaded("inner-hearing").then(ok => { if (ok) openInnerHearing(); }) // Fenster statt Unterseite
    }] : []),
    { ...getNotationIntervalMenuItem(), group: groupActiveFree },
    {
      id: "interval-custom",
      group: groupActiveFree,
      title: tr("Freie Tonart & Modi", "Custom Key & Modes"),
      desc: tr(
        "Wähle deinen festen Grundton (oder Zufall), eine Tonleiter bzw. Kirchentonart und passe die abgefragten Intervalle beliebig an.",
        "Choose a fixed root key (or random), pick any scale or church mode, and customize which intervals are tested."
      ),
      meta: tr("Frei wählbar • alle 4 Spielarten", "Custom • all 4 playback modes"),
      isBeginner: false
    },
    {
      id: "sing-interval",
      group: groupActiveFree,
      title: getSingMatchModeTitle("sing-interval"),
      desc: tr(
        "Der Ausgangston erklingt, du singst das angezeigte Intervall – Lauscher hört über das Mikrofon zu und sagt dir, ob du getroffen hast.",
        "The root note plays, you sing the interval shown — Lauscher listens through the microphone and tells you whether you hit it."
      ),
      meta: tr("9 Stufen • mit Mikrofon", "9 Levels • with microphone"),
      isBeginner: false
    },
    {
      id: "midi-interval",
      group: groupActiveFree,
      title: typeof getMidiPlayModeTitle === "function" ? getMidiPlayModeTitle("midi-interval") : tr("Intervalle spielen", "Play Intervals"),
      desc: tr(
        "Der Ausgangston erklingt, du spielst das angezeigte Intervall auf deinem Keyboard oder Digitalpiano – ohne Instrument auf der Bildschirm-Klaviatur.",
        "The root note plays and you play the shown interval on your keyboard or digital piano — or on the on-screen keyboard without one."
      ),
      meta: tr("9 Stufen • Keyboard oder Bildschirm", "9 Levels • Keyboard or screen"),
      isBeginner: false
    }
  ];

  const getSectionCardGroups = (sec) => {
    return {
      major: [
        {
          lvl: 1,
          title: tr("Stufe 1: Einsteiger", "Level 1: Beginner"),
          sub: tr("Prime, gr. Terz, Quinte, Oktave", "Unison, Maj 3rd, 5th & Octave")
        },
        {
          lvl: 2,
          title: tr("Stufe 2: Dur 1–4", "Level 2: Major 1–4"),
          sub: tr("Untere Hälfte: Prime, gr. Sek., gr. Terz, Quarte", "Lower half: Unison, Maj 2nd, Maj 3rd, 4th")
        },
        {
          lvl: 3,
          title: tr("Stufe 3: Dur 5–8", "Level 3: Major 5–8"),
          sub: tr("Obere Hälfte: Quinte, gr. Sexte, gr. Sept., Oktave", "Upper half: 5th, Maj 6th, Maj 7th, Octave")
        },
        {
          lvl: 4,
          title: tr("Stufe 4: Alle Dur-Intervalle", "Level 4: All Major Intervals"),
          sub: tr("Alle 8 diatonischen Dur-Intervalle", "All 8 diatonic major intervals")
        }
      ],
      minor: [
        {
          lvl: 6,
          title: tr("Moll 1: Einsteiger", "Minor 1: Beginner"),
          sub: tr("Prime, kl. Terz, Quinte, Oktave", "Unison, Min 3rd, 5th & Octave")
        },
        {
          lvl: 7,
          title: tr("Moll 2: Moll 1–4", "Minor 2: Minor 1–4"),
          sub: tr("Untere Hälfte: Prime, gr. Sek., kl. Terz, Quarte", "Lower half: Unison, Maj 2nd, Min 3rd, 4th")
        },
        {
          lvl: 8,
          title: tr("Moll 3: Moll 5–8", "Minor 3: Minor 5–8"),
          sub: tr("Obere Hälfte: Quinte, kl. Sexte, kl. Sept., Oktave", "Upper half: 5th, Min 6th, Min 7th, Octave")
        },
        {
          lvl: 9,
          title: tr("Moll 4: Alle Moll-Intervalle", "Minor 4: All Minor Intervals"),
          sub: tr("Alle 8 Intervalle in natürlichem Moll", "All 8 natural minor intervals")
        }
      ],
      chromatic: [
        {
          lvl: 5,
          title: tr("Stufe 5: Chromatisch", "Level 5: Chromatic"),
          sub: tr("Alle 15 Intervalle bis zur None", "All 15 intervals up to a 9th")
        }
      ],
      range: [
        {
          lvl: 11,
          tileNum: 1,
          title: tr("Umfang 1: Bis zur Quinte", "Range 1: Up to the fifth"),
          sub: tr("kl. Sekunde bis reine Quinte ohne Tritonus (6 Intervalle)", "Minor 2nd to perfect 5th without tritone (6 intervals)")
        },
        {
          lvl: 12,
          tileNum: 2,
          title: tr("Umfang 2: Bis zur Oktave", "Range 2: Up to the octave"),
          sub: tr("kl. Sekunde bis Oktave ohne Tritonus (11 Intervalle)", "Minor 2nd to octave without tritone (11 intervals)")
        },
        {
          lvl: 13,
          tileNum: 3,
          title: tr("Umfang 3: Bis zur Oktave + Tritonus", "Range 3: Up to the octave + tritone"),
          sub: tr("kl. Sekunde bis Oktave inkl. Tritonus (12 Intervalle)", "Minor 2nd to octave incl. tritone (12 intervals)")
        }
      ]
    };
  };

  return { INTERVAL_PLAY_SECTIONS, INTERVAL_TYPE_ITEMS, getSectionCardGroups };
}

/** Abwärts gemessen gehören viele Zieltöne nicht zur Tonleiter des Ausgangstons (C–As), die Stufen heißen nur nach der Größe. */
function renderDescendingIntervalNote() {
  return `<p class="subpage-section-desc">${tr(
    "Gemessen wird vom oberen Ton aus. Dur und Moll meinen hier die Größe der Intervalle, nicht die Tonart: Eine große Terz unter C liegt As.",
    "Measured down from the upper note. Major and minor describe the size of the intervals here, not the key: a major third below C is A♭."
  )}</p>`;
}

function renderIntervalSingSubpage(container, selectedIntItem, getSectionCardGroups) {
  state.activeCategorySectionTitle = selectedIntItem.title;
  const renderSingIntervalSubpage = () => {
    const curDir = ["up", "down", "mixed"].includes(state.settings.singIntervalDirection) ? state.settings.singIntervalDirection : "up";
    const sec = { circle: "circle-sage", dir: curDir === "mixed" ? null : curDir };
    const groups = getSectionCardGroups(sec);
    const renderSingCards = (cards) => cards.map(card => `
      <button class="subpage-node-btn" data-launch-sing-int="${card.lvl}">
        <div class="node-circle"></div>
        <span class="node-title">${card.title}</span>
        <span class="node-sub">${card.sub}</span>
      </button>
    `).join("");
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedIntItem.title)}</h3>
        <p class="subpage-section-desc">${selectedIntItem.desc}</p>
        ${curDir === "up" ? "" : renderDescendingIntervalNote()}
        <div class="notation-key-toolbar">
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("Richtung:", "Direction:")}</span>
            <div class="notation-key-quick-row">
              ${["up", "down", "mixed"].map(dir => `
                <button type="button" class="k-filter-pill${curDir === dir ? " active" : ""}" data-sing-int-dir="${dir}" aria-pressed="${curDir === dir}">
                  ${escapeHtml(getSingIntervalDirectionLabel(dir))}
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Dur-Intervalle", "Major Intervals")}</h3>
        <div class="subpage-nodes-grid">${renderSingCards(groups.major)}</div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Moll-Intervalle", "Minor Intervals")}</h3>
        <div class="subpage-nodes-grid">${renderSingCards(groups.minor)}</div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Chromatisch (Alle 15 Intervalle)", "Chromatic (All 15 Intervals)")}</h3>
        <div class="subpage-nodes-grid">${renderSingCards(groups.chromatic)}</div>
      </div>
    `;
    container.querySelectorAll("[data-sing-int-dir]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.settings.singIntervalDirection = btn.dataset.singIntDir;
        if (typeof rememberPracticeProgress === "function") rememberPracticeProgress();
        renderSingIntervalSubpage();
      });
    });
    container.querySelectorAll("[data-launch-sing-int]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode("sing-interval");
        state.setSingMatchLevel("sing-interval", btn.dataset.launchSingInt);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
    markBeginnerExerciseNodes(container);
    markExerciseNodeProgress(container);
  };
  renderSingIntervalSubpage();
}

function renderIntervalMidiSubpage(container, selectedIntItem, getSectionCardGroups) {
  state.activeCategorySectionTitle = selectedIntItem.title;
  const renderMidiIntervalSubpage = () => {
    const curDir = ["up", "down", "mixed"].includes(state.settings.midiIntervalDirection) ? state.settings.midiIntervalDirection : "up";
    const sec = { circle: "circle-lilac", dir: curDir === "mixed" ? null : curDir };
    const groups = getSectionCardGroups(sec);
    const renderMidiCards = (cards) => cards.map(card => `
      <button class="subpage-node-btn" data-launch-midi-int="${card.lvl}">
        <div class="node-circle"></div>
        <span class="node-title">${card.title}</span>
        <span class="node-sub">${card.sub}</span>
      </button>
    `).join("");
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedIntItem.title)}</h3>
        <p class="subpage-section-desc">${selectedIntItem.desc}</p>
        ${curDir === "up" ? "" : renderDescendingIntervalNote()}
        <div class="notation-key-toolbar">
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("Richtung:", "Direction:")}</span>
            <div class="notation-key-quick-row">
              ${["up", "down", "mixed"].map(dir => `
                <button type="button" class="k-filter-pill${curDir === dir ? " active" : ""}" data-midi-int-dir="${dir}" aria-pressed="${curDir === dir}">
                  ${escapeHtml(getMidiIntervalDirectionLabel(dir))}
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Dur-Intervalle", "Major Intervals")}</h3>
        <div class="subpage-nodes-grid">${renderMidiCards(groups.major)}</div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Moll-Intervalle", "Minor Intervals")}</h3>
        <div class="subpage-nodes-grid">${renderMidiCards(groups.minor)}</div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Chromatisch (Alle 15 Intervalle)", "Chromatic (All 15 Intervals)")}</h3>
        <div class="subpage-nodes-grid">${renderMidiCards(groups.chromatic)}</div>
      </div>
    `;
    container.querySelectorAll("[data-midi-int-dir]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.settings.midiIntervalDirection = btn.dataset.midiIntDir;
        if (typeof rememberPracticeProgress === "function") rememberPracticeProgress();
        renderMidiIntervalSubpage();
      });
    });
    container.querySelectorAll("[data-launch-midi-int]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode("midi-interval");
        state.setMidiPlayLevel("midi-interval", btn.dataset.launchMidiInt);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
    markBeginnerExerciseNodes(container);
    markExerciseNodeProgress(container);
  };
  renderMidiIntervalSubpage();
}

function renderIntervalIntonationSubpage(container, selectedIntItem) {
  state.activeCategorySectionTitle = selectedIntItem.title;
  const intonCards = Object.keys(INTONATION_LEVELS).map(Number).map(lvl => {
    const cfg = INTONATION_LEVELS[lvl];
    const refText = cfg.ref === "chord"
      ? tr("im Dur- & Moll-Akkord", "within major & minor chords")
      : tr("über dem Bordun", "over a drone");
    return `
      <button class="subpage-node-btn" data-launch-inton="${lvl}">
        <div class="node-circle circle-lilac node-circle-compact node-circle-nowrap" dir="ltr">±${cfg.cents[1]}</div>
        <span class="node-title">${tf("Stufe {lvl}: {lbl}", "Level {lvl}: {lbl}", { lvl, lbl: getIntonationLevelLabel(lvl) })}</span>
        <span class="node-sub">${getIntonationCentsRangeLabel(lvl)} • ${refText}</span>
      </button>
    `;
  }).join("");
  const intonationTheoryHeading = escapeHtml(tr("Theorie", "Theory", {
    fr: "Théorie", es: "Teoría", it: "Teoria", nl: "Theorie", da: "Teori", no: "Teori", pl: "Teoria", cs: "Teorie",
    tr: "Teori", uk: "Теорія", ur: "تھیوری", ar: "النظرية", sv: "Teori", el: "Θεωρία", fi: "Teoria", pt: "Teoria", ja: "理論", ko: "이론", hu: "Elmélet"
  }));
  const intonationTheoryTitle = escapeHtml(tr("Wissen: Intonation", "Theory: Intonation", {
    fr: "Théorie : Intonation", es: "Teoría: Entonación", it: "Teoria: Intonazione", nl: "Theorie: Intonatie", da: "Teori: Intonation", no: "Teori: Intonasjon",
    pl: "Teoria: Intonacja",
    cs: "Znalosti: Intonace", tr: "Teori: Entonasyon", uk: "Теорія: Інтонація",
    ur: "تھیوری: انٹونیشن", ar: "النظرية: التنغيم", sv: "Kunskap: Intonation", el: "Γνώσεις: Τονική ακρίβεια", fi: "Tietopankki: Intonaatio", pt: "Teoria: Afinação", ja: "理論：音の合い具合", ko: "지식: 인토네이션", hu: "Tudástár: intonáció"
  }));
  const intonationTheorySub = escapeHtml(getTheoryExamplesLabel());
  container.innerHTML = `
    <div class="subpage-section">
      <h3 class="subpage-section-title">${escapeHtml(selectedIntItem.title)}</h3>
      <p class="subpage-section-desc">${tr(
        "„Sauber“ heißt hier rein gestimmt zum Bezug (Terz 5:4, Quinte 3:2) – so intonieren Streicher, Bläser und Chöre über einem liegenden Ton. Mit Kopfhörern hörst du die Schwebung am deutlichsten.",
        "“In tune” means justly tuned to the reference (third 5:4, fifth 3:2) — the way strings, winds and choirs tune against a sustained tone. Headphones make the beating easiest to hear."
      )}</p>
      <div class="subpage-nodes-grid">${intonCards}</div>
    </div>
    <section class="cat-group cat-footer-group">
      <div class="cat-sec-head"><h3>${intonationTheoryHeading}</h3></div>
      <div class="category-types-list category-footer-card">
        <button id="openIntonationKnowledgeRefBtn" class="category-footer-row category-help-btn" type="button">
          <span class="category-footer-tile t-lilac" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </span>
          <span class="category-type-body">
            <span class="category-type-title">${intonationTheoryTitle}</span>
            <span class="category-type-desc">${intonationTheorySub}</span>
          </span>
          ${CATEGORY_CHEVRON_SVG}
        </button>
      </div>
    </section>
  `;
  container.querySelectorAll("[data-launch-inton]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.setIntonationLevel(btn.dataset.launchInton);
      state.exerciseReturnView = "category";
      switchView("exercise");
    });
  });
  document.getElementById("openIntonationKnowledgeRefBtn")?.addEventListener("click", () => {
    if (typeof openKnowledgeRef === "function") {
      openKnowledgeRef("intonation", { returnView: "category" });
    }
  });
}

function renderIntervalCustomSubpage(container, selectedIntItem) {
  state.activeCategorySectionTitle = selectedIntItem.title;
  const renderCustomIntervalSubpage = () => {
    const curRoot = String(state.settings.intervalCustomRoot ?? "random");
    const curScale = String(state.settings.intervalCustomScale || "ionian");
    const curScope = getEffectiveIntervalCustomScope(curScale, String(state.settings.intervalCustomScope || "full"));
    const activePool = getActiveIntervalCustomPool();
    const hasManualPool = Boolean(getManualIntervalCustomPool());
    const poolIsFull = activePool.length >= INTERVAL_CUSTOM_MAX_POOL;
    const rootOptions = ["random", ...Array.from({ length: 12 }, (_, pc) => String(pc))];
    const scaleIds = Object.keys(INTERVAL_SCALE_PRESETS);
    const scopeIds = getIntervalCustomScopeIds(curScale);
    const allIntervals = Object.keys(HARMONIC_DATA.intervals);
    const summaryBadge = getIntervalCustomBadgeLabel();
    const downHint = getIntervalCustomDownHint();

    container.innerHTML = `
      <div class="subpage-section">
        <div class="subpage-section-head-row">
          <h3 class="subpage-section-title">${tr("Freie Tonart & Modi (Eigenes Intervall-Training)", "Custom Key & Modes (Custom Interval Trainer)")}</h3>
          <div class="subpage-section-head-trail">
            <span class="subpage-section-key-pill">${escapeHtml(summaryBadge)}</span>
          </div>
        </div>
        <p class="subpage-section-desc">${tr(
          "Wähle deinen festen Grundton (oder Zufall), eine Tonleiter bzw. Kirchentonart und passe die abgefragten Intervalle beliebig an.",
          "Choose a fixed root key (or random), pick any scale or church mode, and customize which intervals are tested."
        )}</p>
        <div class="notation-key-toolbar">
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("1. Grundton / Tonart:", "1. Root / Key:")}</span>
            <div class="notation-key-quick-row">
              ${rootOptions.map(opt => `
                <button type="button" class="k-filter-pill${curRoot === opt ? " active" : ""}" aria-pressed="${curRoot === opt}" data-int-custom-root="${opt}">
                  ${escapeHtml(getIntervalCustomRootLabel(opt))}
                </button>
              `).join("")}
            </div>
          </div>
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("2. Tonleiter / Modus:", "2. Scale / Mode:")}</span>
            <div class="notation-key-quick-row">
              ${scaleIds.map(sid => `
                <button type="button" class="k-filter-pill${curScale === sid ? " active" : ""}" aria-pressed="${curScale === sid}" data-int-custom-scale="${sid}">
                  ${escapeHtml(getLocalizedIntervalCustomScaleLabel(sid))}
                </button>
              `).join("")}
            </div>
          </div>
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("3. Umfang / Ausschnitt:", "3. Scale Range:")}</span>
            <div class="notation-key-quick-row">
              ${scopeIds.map(sc => `
                <button type="button" class="k-filter-pill${curScope === sc && !hasManualPool ? " active" : ""}" aria-pressed="${curScope === sc && !hasManualPool}" data-int-custom-scope="${sc}">
                  ${escapeHtml(getLocalizedIntervalCustomScopeLabel(sc))}
                </button>
              `).join("")}
            </div>
          </div>
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("4. Aktive Intervalle (antippen zum An-/Abwählen, 2 bis 8):", "4. Active Intervals (tap to toggle, 2 to 8):")} <span class="int-custom-pool-count">${activePool.length}/${INTERVAL_CUSTOM_MAX_POOL}</span></span>
            <div class="notation-key-quick-row">
              ${allIntervals.map(intKey => {
                const def = getLocalizedIntervalDef(intKey);
                const isOn = activePool.includes(intKey);
                const isCapped = !isOn && poolIsFull;
                return `
                  <button type="button" class="k-filter-pill${isOn ? " active" : ""}${isCapped ? " is-capped" : ""}" data-int-custom-toggle="${intKey}" aria-pressed="${isOn}"${isCapped ? ' aria-disabled="true"' : ""}>
                    ${escapeHtml(def.short)}
                  </button>
                `;
              }).join("")}
            </div>
            ${downHint ? `<p class="subpage-section-desc is-always-shown">${escapeHtml(downHint)}</p>` : ""}
          </div>
        </div>

        ${renderCategorySwitchCard({
          id: "intCustomPlayCombo",
          title: tr("Nacheinander + zusammen", "Melodic + harmonic"),
          sub: tr("Aufwärts & abwärts: erst nacheinander, dann zusammen vorspielen", "Ascending & descending: play melodically first, then together"),
          checked: Boolean(state.settings.intervalMelodicThenHarmonic),
          dataAttr: "data-int-play-combo"
        })}

        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-int="interval-melodic" data-int-lvl="10">
            ${renderCategoryTypeTile("interval", "interval-melodic")}
            <span class="node-title">${tr("Aufwärts (Eigene Auswahl)", "Ascending (Custom)")}</span>
            <span class="node-sub">${escapeHtml(summaryBadge)} • ${activePool.length} ${tr("Intervalle", "Intervals")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-int="interval-melodic-down" data-int-lvl="10">
            ${renderCategoryTypeTile("interval", "interval-melodic-down")}
            <span class="node-title">${tr("Abwärts (Eigene Auswahl)", "Descending (Custom)")}</span>
            <span class="node-sub">${escapeHtml(getIntervalCustomBadgeLabel("interval-melodic-down"))} • ${activePool.length} ${tr("Intervalle", "Intervals")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-int="interval-harmonic" data-int-lvl="10">
            ${renderCategoryTypeTile("interval", "interval-harmonic")}
            <span class="node-title">${tr("Harmonisch (Eigene Auswahl)", "Harmonic (Custom)")}</span>
            <span class="node-sub">${escapeHtml(summaryBadge)} • ${activePool.length} ${tr("Intervalle", "Intervals")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-int="interval-drone" data-int-lvl="10">
            ${renderCategoryTypeTile("interval", "interval-drone")}
            <span class="node-title">${tr("Grundton-Fläche (Eigene Auswahl)", "Root Pad (Custom)")}</span>
            <span class="node-sub">${escapeHtml(summaryBadge)} • ${activePool.length} ${tr("Intervalle", "Intervals")}</span>
          </button>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-int-custom-root]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.settings.intervalCustomRoot = btn.dataset.intCustomRoot;
        renderCustomIntervalSubpage();
      });
    });

    container.querySelectorAll("[data-int-custom-scale]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.settings.intervalCustomScale = btn.dataset.intCustomScale;
        state.settings.intervalCustomScope = getEffectiveIntervalCustomScope(btn.dataset.intCustomScale, state.settings.intervalCustomScope);
        state.settings.intervalCustomPool = null;
        renderCustomIntervalSubpage();
      });
    });

    container.querySelectorAll("[data-int-custom-scope]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.settings.intervalCustomScope = btn.dataset.intCustomScope;
        state.settings.intervalCustomPool = null;
        renderCustomIntervalSubpage();
      });
    });

    container.querySelectorAll("[data-int-custom-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.intCustomToggle;
        const cur = getActiveIntervalCustomPool();
        let next;
        if (cur.includes(key)) {
          if (cur.length <= INTERVAL_CUSTOM_MIN_POOL) return;
          next = cur.filter(k => k !== key);
        } else {
          if (cur.length >= INTERVAL_CUSTOM_MAX_POOL) {
            showAppToast(tf(
              "Höchstens {n} Intervalle gleichzeitig – wähle erst eines ab.",
              "At most {n} intervals at once – deselect one first.",
              { n: INTERVAL_CUSTOM_MAX_POOL }
            ), "error");
            return;
          }
          next = Object.keys(HARMONIC_DATA.intervals).filter(k => cur.includes(k) || k === key);
        }
        state.settings.intervalCustomPool = next;
        renderCustomIntervalSubpage();
      });
    });

    bindCategorySwitchCard(container, "[data-int-play-combo]", next => {
      state.settings.intervalMelodicThenHarmonic = next;
      if (typeof rememberPracticeProgress === "function") rememberPracticeProgress();
    });

    container.querySelectorAll("[data-launch-int]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode(btn.dataset.launchInt);
        state.setIntervalDifficulty(btn.dataset.intLvl);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
    markBeginnerExerciseNodes(container);
  };
  renderCustomIntervalSubpage();
}

function renderIntervalStandardSubpage(container, selectedIntItem, INTERVAL_PLAY_SECTIONS, getSectionCardGroups) {
  const sec = INTERVAL_PLAY_SECTIONS.find(s => s.mode === selectedIntItem.id);
  state.activeCategorySectionTitle = sec.title;
  const isMelodicSec = sec.mode === "interval-melodic" || sec.mode === "interval-melodic-down";
  const showComboOption = isMelodicSec && !(typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled());
  const groups = getSectionCardGroups(sec);
  const renderIntCards = (cards) => cards.map(card => `
    <button class="subpage-node-btn" data-launch-int="${sec.mode}" data-int-lvl="${card.lvl}"${card.tileNum ? ` data-level-num="${card.tileNum}"` : ""}>
      <div class="node-circle"></div>
      <span class="node-title">${card.title}</span>
      <span class="node-sub">${card.sub}</span>
    </button>
  `).join("");

  container.innerHTML = `
    ${showComboOption ? renderCategorySwitchCard({
      id: "intMelodicPlayCombo",
      title: tr("Nacheinander + zusammen", "Melodic + harmonic"),
      sub: tr("Erst nacheinander, dann zusammen vorspielen", "Play melodically first, then together"),
      checked: Boolean(state.settings.intervalMelodicThenHarmonic),
      dataAttr: "data-int-play-combo"
    }) : ""}
    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("Dur-Intervalle", "Major Intervals")}</h3>
      <p class="subpage-section-desc">${sec.desc}</p>
      ${sec.dir === "down" ? renderDescendingIntervalNote() : ""}
      <div class="subpage-nodes-grid">${renderIntCards(groups.major)}</div>
    </div>
    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("Moll-Intervalle", "Minor Intervals")}</h3>
      <p class="subpage-section-desc">${tr("Derselbe Aufbau in Natürlich Moll (mit kl. Terz, kl. Sexte & kl. Septime)", "The same progression in Natural Minor (with min 3rd, min 6th & min 7th)")}</p>
      <div class="subpage-nodes-grid">${renderIntCards(groups.minor)}</div>
    </div>
    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("Nach Umfang (prüfungsnah)", "By range (exam-style)")}</h3>
      <p class="subpage-section-desc">${tr("Feste Intervallmengen ohne Prime – genau wie in den Umfangs-Prüfungen", "Fixed interval sets without unison — matching the range-based exams")}</p>
      <div class="subpage-nodes-grid">${renderIntCards(groups.range)}</div>
    </div>
    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("Chromatisch (Alle 15 Intervalle)", "Chromatic (All 15 Intervals)")}</h3>
      <p class="subpage-section-desc">${tr("Volles Spektrum inkl. kl. Sekunde, Tritonus, kl./gr. Intervalle & Nonen", "Full spectrum incl. min 2nd, tritone, minor/major intervals & ninths")}</p>
      <div class="subpage-nodes-grid">${renderIntCards(groups.chromatic)}</div>
    </div>
  `;

  bindCategorySwitchCard(container, "[data-int-play-combo]", next => {
    state.settings.intervalMelodicThenHarmonic = next;
    if (typeof rememberPracticeProgress === "function") rememberPracticeProgress();
  });

  container.querySelectorAll("[data-launch-int]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.setMode(btn.dataset.launchInt);
      state.setIntervalDifficulty(btn.dataset.intLvl);
      state.exerciseReturnView = "category";
      switchView("exercise");
    });
  });
}

function renderIntervalCategoryPage(container, activeSection, categoryKey) {
  const { INTERVAL_PLAY_SECTIONS, INTERVAL_TYPE_ITEMS, getSectionCardGroups } = buildIntervalCategoryCatalog();
  const selectedIntItem = activeSection ? INTERVAL_TYPE_ITEMS.find(t => t.id === activeSection && !t.onOpen) : null;
  if (!selectedIntItem) {
    state.activeCategorySection = null;
    renderCategoryTypeMenu(container, categoryKey, INTERVAL_TYPE_ITEMS);
  } else if (selectedIntItem.id === "sing-interval") {
    renderIntervalSingSubpage(container, selectedIntItem, getSectionCardGroups);
  } else if (selectedIntItem.id === "midi-interval") {
    renderIntervalMidiSubpage(container, selectedIntItem, getSectionCardGroups);
  } else if (selectedIntItem.id === "intonation") {
    renderIntervalIntonationSubpage(container, selectedIntItem);
  } else if (selectedIntItem.id === "interval-custom") {
    renderIntervalCustomSubpage(container, selectedIntItem);
  } else {
    renderIntervalStandardSubpage(container, selectedIntItem, INTERVAL_PLAY_SECTIONS, getSectionCardGroups);
  }
}
