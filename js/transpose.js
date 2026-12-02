// =====================================================
// WERKZEUG: TRANSPONIERENDE INSTRUMENTE (#viewTranspose)
// Umrechner zwischen klingender Konzerttonart und notierter
// Instrumental-Tonart für B♭-, E♭-, F-, A- und G-Instrumente
// inkl. anhörbarer Stufenakkorde, Einzelton-Übersetzer & Spickzettel.
// Nutzt die gemeinsamen Tonarten-/Akkord-Helfer aus js/nashville.js.
// =====================================================
"use strict";

const TRANSPOSE_INSTRUMENTS = [
  {
    id: "bb-trumpet",
    pitchBadge: "B♭",
    writtenOffsetPc: 2,
    soundingSemitonesFromWritten: -2,
    keySigDelta: "+2♯",
    de: "Trompete in B",
    en: "B♭ Trumpet",
    fr: "Trompette en Si♭",
    es: "Trompeta en Si♭",
    it: "Tromba in Si♭",
    pl: "Trąbka B",
    tr: "Si♭ Trompet",
    uk: "Труба in B",
    ur: "بی فلیٹ ٹرمپٹ",
    ar: "ترومبيت في Si♭"
  },
  {
    id: "bb-clarinet",
    pitchBadge: "B♭",
    writtenOffsetPc: 2,
    soundingSemitonesFromWritten: -2,
    keySigDelta: "+2♯",
    de: "Klarinette in B",
    en: "B♭ Clarinet",
    fr: "Clarinette en Si♭",
    es: "Clarinete en Si♭",
    it: "Clarinetto in Si♭",
    pl: "Klarnet B",
    tr: "Si♭ Klarnet",
    uk: "Кларнет in B",
    ur: "بی فلیٹ کلارینیٹ",
    ar: "كلارينيت في Si♭"
  },
  {
    id: "bb-tenor-sax",
    pitchBadge: "B♭",
    writtenOffsetPc: 2,
    soundingSemitonesFromWritten: -14,
    keySigDelta: "+2♯",
    de: "Tenorsaxophon in B",
    en: "B♭ Tenor Sax",
    fr: "Saxophone ténor Si♭",
    es: "Saxo tenor en Si♭",
    it: "Sax tenore in Si♭",
    pl: "Saksofon tenorowy B",
    tr: "Si♭ Tenor Saksofon",
    uk: "Тенор-саксофон in B",
    ur: "بی فلیٹ ٹینر سیکسوفون",
    ar: "ساكسفون تينور في Si♭"
  },
  {
    id: "eb-alto-sax",
    pitchBadge: "E♭",
    writtenOffsetPc: 9,
    soundingSemitonesFromWritten: -9,
    keySigDelta: "+3♯",
    de: "Altsaxophon in Es",
    en: "E♭ Alto Sax",
    fr: "Saxophone alto Mi♭",
    es: "Saxo alto en Mi♭",
    it: "Sax contralto in Mi♭",
    pl: "Saksofon altowy Es",
    tr: "Mi♭ Alto Saksofon",
    uk: "Альт-саксофон in Es",
    ur: "ای فلیٹ آلٹو سیکسوفون",
    ar: "ساكسفون ألتو في Mi♭"
  },
  {
    id: "eb-bari-sax",
    pitchBadge: "E♭",
    writtenOffsetPc: 9,
    soundingSemitonesFromWritten: -21,
    keySigDelta: "+3♯",
    de: "Baritonsaxophon in Es",
    en: "E♭ Baritone Sax",
    fr: "Saxophone baryton Mi♭",
    es: "Saxo barítono en Mi♭",
    it: "Sax baritono in Mi♭",
    pl: "Saksofon barytonowy Es",
    tr: "Mi♭ Bariton Saksofon",
    uk: "Баритон-саксофон in Es",
    ur: "ای فلیٹ بیریٹون سیکسوفون",
    ar: "ساكسفون باريتون في Mi♭"
  },
  {
    id: "f-horn",
    pitchBadge: "F",
    writtenOffsetPc: 7,
    soundingSemitonesFromWritten: -7,
    keySigDelta: "+1♯",
    de: "Waldhorn in F",
    en: "French Horn in F",
    fr: "Cor en Fa",
    es: "Trompa en Fa",
    it: "Corno in Fa",
    pl: "Waltornia F",
    tr: "Fa Korno",
    uk: "Валторна in F",
    ur: "ایف فرنچ ہارن",
    ar: "بوق فرنسي في Fa"
  },
  {
    id: "f-english-horn",
    pitchBadge: "F",
    writtenOffsetPc: 7,
    soundingSemitonesFromWritten: -7,
    keySigDelta: "+1♯",
    de: "Englischhorn in F",
    en: "English Horn in F",
    fr: "Cor anglais en Fa",
    es: "Corno inglés en Fa",
    it: "Corno inglese in Fa",
    pl: "Rożek angielski F",
    tr: "Fa Korangle",
    uk: "Англійський ріжок in F",
    ur: "ایف انگلش ہارن",
    ar: "بوق إنجليزي في Fa"
  },
  {
    id: "a-clarinet",
    pitchBadge: "A",
    writtenOffsetPc: 3,
    soundingSemitonesFromWritten: -3,
    keySigDelta: "−3♯ / +3♭",
    de: "Klarinette in A",
    en: "A Clarinet",
    fr: "Clarinette en La",
    es: "Clarinete en La",
    it: "Clarinetto in La",
    pl: "Klarnet A",
    tr: "La Klarnet",
    uk: "Кларнет in A",
    ur: "اے کلارینیٹ",
    ar: "كلارينيت في La"
  },
  {
    id: "g-alto-flute",
    pitchBadge: "G",
    writtenOffsetPc: 5,
    soundingSemitonesFromWritten: -5,
    keySigDelta: "−1♯ / +1♭",
    de: "Altflöte in G",
    en: "Alto Flute in G",
    fr: "Flûte alto en Sol",
    es: "Flauta alto en Sol",
    it: "Flauto contralto in Sol",
    pl: "Flet altowy G",
    tr: "Sol Alto Flüt",
    uk: "Альт-флейта in G",
    ur: "جی آلٹو بانسری",
    ar: "فلوت ألتو في Sol"
  }
];

let _transposeOpenDropdown = null; // "concert" | "instrument" | "written" | null
let _transposeOutsideClickBound = false;

function getTransposeInstrumentById(id) {
  return TRANSPOSE_INSTRUMENTS.find(item => item.id === id) || TRANSPOSE_INSTRUMENTS[0];
}

function getTransposeInstrumentName(inst) {
  if (!inst) return "";
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  return inst[lang] || inst.en || inst.de;
}

function concertToWrittenPc(concertPc, inst) {
  const offset = inst ? inst.writtenOffsetPc : 0;
  return (((concertPc + offset) % 12) + 12) % 12;
}

function writtenToConcertPc(writtenPc, inst) {
  const offset = inst ? inst.writtenOffsetPc : 0;
  return (((writtenPc - offset) % 12) + 12) % 12;
}

function getTransposeState() {
  if (!state.transposeState) {
    state.transposeState = {
      instrumentId: "bb-trumpet",
      concertKeyIdx: 0, // C
      mode: "major",
      selectedNotePc: 0,
      noteDirection: "concert-to-written" // "concert-to-written" | "written-to-concert"
    };
  }
  const ts = state.transposeState;
  if (!TRANSPOSE_INSTRUMENTS.some(i => i.id === ts.instrumentId)) {
    ts.instrumentId = "bb-trumpet";
  }
  if (typeof ts.concertKeyIdx !== "number" || Number.isNaN(ts.concertKeyIdx)) {
    ts.concertKeyIdx = 0;
  }
  if (ts.mode !== "major" && ts.mode !== "minor") {
    ts.mode = "major";
  }
  ts.selectedNotePc = ((parseInt(ts.selectedNotePc, 10) || 0) % 12 + 12) % 12;
  if (ts.noteDirection !== "concert-to-written" && ts.noteDirection !== "written-to-concert") {
    ts.noteDirection = "concert-to-written";
  }
  return ts;
}

function bindTransposeOutsideClickCloser() {
  if (_transposeOutsideClickBound || typeof document === "undefined") return;
  _transposeOutsideClickBound = true;
  document.addEventListener("click", (ev) => {
    if (!_transposeOpenDropdown) return;
    if (ev.target?.closest?.(".nns-capo-dropdown-anchor")) return;
    closeTransposeDropdowns();
  });
}

function closeTransposeDropdowns() {
  if (!_transposeOpenDropdown) return false;
  _transposeOpenDropdown = null;
  const root = document.getElementById("transposeToolContent");
  if (root) {
    root.querySelectorAll("[data-nns-dropdown-menu]").forEach(m => m.classList.add("hidden"));
    root.querySelectorAll("[data-nns-dropdown-trigger]").forEach(btn => {
      btn.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    });
  }
  return true;
}

function formatTransposeBadgePitch(badge) {
  if (typeof formatNnsPitch === "function") return formatNnsPitch(badge);
  return badge;
}

function formatTransposePcLabel(pc) {
  const keyObj = typeof getNnsKeyByPc === "function" ? getNnsKeyByPc(pc) : null;
  const raw = keyObj?.majorScale?.[0] || ["C", "D♭", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"][((pc % 12) + 12) % 12];
  return typeof formatNnsPitch === "function" ? formatNnsPitch(raw) : raw;
}

function playTransposeReferencePitch(concertPc, inst) {
  if (typeof prepareAudioNonBlocking === "function") {
    prepareAudioNonBlocking();
  }
  const chromaticAscii = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
  const noteBase = chromaticAscii[((concertPc % 12) + 12) % 12];
  const oct = inst && inst.soundingSemitonesFromWritten <= -14 ? 3 : 4;
  const noteName = `${noteBase}${oct}`;
  if (typeof audioEngine !== "undefined") {
    if (typeof audioEngine.playInstrumentSample === "function") {
      audioEngine.playInstrumentSample("brass", [noteName], 1.1, 0, 0.85);
    } else if (typeof audioEngine.playStep === "function") {
      audioEngine.playStep([noteName], 1.0, null, "melody");
    }
  }
}

function renderTransposeView() {
  const container = document.getElementById("transposeToolContent");
  if (!container || typeof NNS_KEYS === "undefined") return;
  bindTransposeOutsideClickCloser();

  const ts = getTransposeState();
  const safeConcertIdx = ((ts.concertKeyIdx % NNS_KEYS.length) + NNS_KEYS.length) % NNS_KEYS.length;
  ts.concertKeyIdx = safeConcertIdx;
  const inst = getTransposeInstrumentById(ts.instrumentId);
  const mode = ts.mode === "minor" ? "minor" : "major";

  const concertKey = NNS_KEYS[safeConcertIdx];
  const writtenPc = concertToWrittenPc(concertKey.pc, inst);
  const writtenKey = getNnsKeyByPc(writtenPc);

  const concertTitle = formatNnsKeyTitle(concertKey, mode);
  const concertSig = mode === "minor" ? concertKey.minorSig : concertKey.sig;
  const writtenTitle = formatNnsKeyTitle(writtenKey, mode);
  const writtenSig = mode === "minor" ? writtenKey.minorSig : writtenKey.sig;

  const degrees = mode === "minor" ? NNS_MINOR_DEGREES : NNS_MAJOR_DEGREES;
  const concertResolved = degrees.map(d => resolveNnsToken(d.token, concertKey, mode));
  const writtenResolved = degrees.map(d => resolveNnsToken(d.token, writtenKey, mode));

  const isConcertOpen = _transposeOpenDropdown === "concert";
  const isInstOpen = _transposeOpenDropdown === "instrument";
  const isWrittenOpen = _transposeOpenDropdown === "written";

  // Einzelton-Übersetzer
  const selPc = ts.selectedNotePc;
  const noteConcertPc = ts.noteDirection === "concert-to-written" ? selPc : writtenToConcertPc(selPc, inst);
  const noteWrittenPc = ts.noteDirection === "concert-to-written" ? concertToWrittenPc(selPc, inst) : selPc;
  const noteConcertLabel = formatTransposePcLabel(noteConcertPc);
  const noteWrittenLabel = formatTransposePcLabel(noteWrittenPc);
  const octaveHint = inst.soundingSemitonesFromWritten === -14
    ? tr("klingt 1 Oktave + gr. Sekunde tiefer", "sounds 1 octave + M2 lower", {
      fr: "sonne 1 octave + 2de maj. plus bas", es: "suena 1 octava + 2.ª M más grave",
      it: "suona 1 ottava + 2ª magg. sotto", pl: "brzmi o oktawę + sekundę wielką niżej",
      tr: "1 oktav + büyük ikili pes tınlar", uk: "звучить на октаву + велику секунду нижче",
      ur: "1 آکٹیو + میجر سیکنڈ نیچے بجتا ہے", ar: "يصدر أخفض بأوكتاف وثانية كبرى"
    })
    : inst.soundingSemitonesFromWritten === -21
      ? tr("klingt 1 Oktave + gr. Sexte tiefer", "sounds 1 octave + M6 lower", {
        fr: "sonne 1 octave + 6te maj. plus bas", es: "suena 1 octava + 6.ª M más grave",
        it: "suona 1 ottava + 6ª magg. sotto", pl: "brzmi o oktawę + sekstę wielką niżej",
        tr: "1 oktav + büyük altılı pes tınlar", uk: "звучить на октаву + велику сексту нижче",
        ur: "1 آکٹیو + میجر سکستھ نیچے بجتا ہے", ar: "يصدر أخفض بأوكتاف وسادسة كبرى"
      })
      : tf("notiertes C klingt wie {pitch}", "written C sounds as {pitch}", { pitch: formatTransposeBadgePitch(inst.pitchBadge) }, {
        fr: "un Do écrit sonne {pitch}", es: "un Do escrito suena como {pitch}",
        it: "un Do scritto suona {pitch}", pl: "zapisane C brzmi jak {pitch}",
        tr: "yazılan Do, {pitch} olarak tınlar", uk: "написане C звучить як {pitch}",
        ur: "لکھا ہوا C سنائی دیتا ہے {pitch}", ar: "النغمة المكتوبة C تصدر كـ {pitch}"
      });

  container.innerHTML = `
    <section class="k-card nns-card nns-capo-card">
      <div class="nns-card-head">
        <div>
          <span class="k-card-tag tag-lilac">${tr("Bläser & Ensemble", "Winds & Ensemble", {
            fr: "Vents & Ensemble", es: "Vientos y Ensamble", it: "Fiati ed Ensemble",
            pl: "Dęte i Zespół", tr: "Üflemeliler & Topluluk", uk: "Духові й Ансамбль",
            ur: "ہوا کے ساز اور بینڈ", ar: "آلات النفخ والفرقة"
          })}</span>
          <h3 class="nns-section-title">${tr("Transponierende Instrumente", "Transposing Instruments", {
            fr: "Instruments transpositeurs", es: "Instrumentos transpositores", it: "Strumenti traspositori",
            pl: "Instrumenty transponujące", tr: "Transpoze Enstrümanlar", uk: "Транспонуючі інструменти",
            ur: "ٹرانسپوزنگ ساز", ar: "الآلات المحوِّلة للمقام"
          })}</h3>
        </div>
        <div class="nns-mode-toggle" role="tablist" aria-label="${escapeHtml(tr("Tongeschlecht", "Key Mode"))}">
          <button type="button" class="nns-mode-btn${mode === "major" ? " active" : ""}" data-tr-mode="major" role="tab" aria-selected="${mode === "major"}">${tr("Dur (Standard)", "Major (Standard)")}</button>
          <button type="button" class="nns-mode-btn${mode === "minor" ? " active" : ""}" data-tr-mode="minor" role="tab" aria-selected="${mode === "minor"}">${tr("Moll (1-)", "Minor (1-)")}</button>
        </div>
      </div>

      <div class="nns-capo-summary">
        <!-- 1. Klingende Tonart (Konzerttonart) -->
        <div class="nns-capo-dropdown-anchor">
          <button type="button"
                  class="nns-capo-stat is-interactive${isConcertOpen ? " is-open" : ""}"
                  data-nns-dropdown-trigger="concert"
                  aria-haspopup="listbox"
                  aria-expanded="${isConcertOpen}">
            <span class="nns-capo-stat-lbl">${tr("Klingend (Konzert)", "Concert Pitch", {
              fr: "Son réel (Ut)", es: "Tono real (Concierto)", it: "Suono reale (Concerto)",
              pl: "Brzmienie (Koncert)", tr: "Konser Tonu (Gerçek)", uk: "Звучить (Концерт)",
              ur: "اصل آواز (کنسرٹ)", ar: "المقام الفعلي (كونسرت)"
            })} ${buildNnsChevronSvg()}</span>
            <strong class="nns-capo-stat-val">${escapeHtml(concertTitle)}</strong>
            <small class="transpose-sig-sub">${escapeHtml(concertSig)}</small>
          </button>
          <div class="nns-capo-dropdown-menu${isConcertOpen ? "" : " hidden"}" data-nns-dropdown-menu="concert" role="listbox">
            ${NNS_KEYS.map((k, idx) => {
              const title = formatNnsKeyTitle(k, mode);
              const sig = mode === "minor" ? k.minorSig : k.sig;
              const isSel = idx === safeConcertIdx;
              return `
                <button type="button" class="nns-capo-dropdown-opt${isSel ? " is-selected" : ""}" data-tr-concert="${idx}" role="option" aria-selected="${isSel}">
                  <span>${escapeHtml(title)}</span>
                  <small>${escapeHtml(sig)}</small>
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <span class="nns-capo-arrow" aria-hidden="true">→</span>

        <!-- 2. Instrument -->
        <div class="nns-capo-dropdown-anchor">
          <button type="button"
                  class="nns-capo-stat is-capo is-interactive${isInstOpen ? " is-open" : ""}"
                  data-nns-dropdown-trigger="instrument"
                  aria-haspopup="listbox"
                  aria-expanded="${isInstOpen}">
            <span class="nns-capo-stat-lbl">${tr("Instrument", "Instrument", {
              fr: "Instrument", es: "Instrumento", it: "Strumento", pl: "Instrument",
              tr: "Enstrüman", uk: "Інструмент", ur: "ساز", ar: "الآلة"
            })} ${buildNnsChevronSvg()}</span>
            <strong class="nns-capo-stat-val">${escapeHtml(getTransposeInstrumentName(inst))}</strong>
            <small class="transpose-sig-sub" dir="ltr">+${inst.writtenOffsetPc} ST · ${escapeHtml(inst.keySigDelta)}</small>
          </button>
          <div class="nns-capo-dropdown-menu${isInstOpen ? "" : " hidden"}" data-nns-dropdown-menu="instrument" role="listbox">
            ${TRANSPOSE_INSTRUMENTS.map(item => {
              const isSel = item.id === inst.id;
              return `
                <button type="button" class="nns-capo-dropdown-opt${isSel ? " is-selected" : ""}" data-tr-inst="${item.id}" role="option" aria-selected="${isSel}">
                  <span>${escapeHtml(getTransposeInstrumentName(item))}</span>
                  <small dir="ltr">${escapeHtml(formatTransposeBadgePitch(item.pitchBadge))} (${escapeHtml(item.keySigDelta)})</small>
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <span class="nns-capo-arrow" aria-hidden="true">→</span>

        <!-- 3. Notierte Tonart (Instrument) -->
        <div class="nns-capo-dropdown-anchor">
          <button type="button"
                  class="nns-capo-stat is-shape is-interactive${isWrittenOpen ? " is-open" : ""}"
                  data-nns-dropdown-trigger="written"
                  aria-haspopup="listbox"
                  aria-expanded="${isWrittenOpen}">
            <span class="nns-capo-stat-lbl">${tr("Notiert / Spielen", "Written / Play", {
              fr: "Écrit / Jouer", es: "Escrito / Tocar", it: "Scritto / Suona",
              pl: "Zapisane / Graj", tr: "Yazılı / Çal", uk: "В нотах / Грати",
              ur: "لکھا ہوا / بجائیں", ar: "المكتوب / للعزف"
            })} ${buildNnsChevronSvg()}</span>
            <strong class="nns-capo-stat-val">${escapeHtml(writtenTitle)}</strong>
            <small class="transpose-sig-sub">${escapeHtml(writtenSig)}</small>
          </button>
          <div class="nns-capo-dropdown-menu${isWrittenOpen ? "" : " hidden"}" data-nns-dropdown-menu="written" role="listbox">
            ${NNS_KEYS.map(k => {
              const title = formatNnsKeyTitle(k, mode);
              const sig = mode === "minor" ? k.minorSig : k.sig;
              const isSel = k.pc === writtenKey.pc;
              return `
                <button type="button" class="nns-capo-dropdown-opt${isSel ? " is-selected" : ""}" data-tr-written-pc="${k.pc}" role="option" aria-selected="${isSel}">
                  <span>${escapeHtml(title)}</span>
                  <small>${escapeHtml(sig)}</small>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>

      <p class="transpose-rule-banner">
        <strong>${escapeHtml(getTransposeInstrumentName(inst))}:</strong> ${escapeHtml(octaveHint)}
      </p>

      <!-- 7 Stufenakkorde: groß = notiert, klein = klingend (Klick spielt klingenden Akkord) -->
      <div class="nns-capo-grid">
        ${writtenResolved.map((writtenItem, idx) => {
          const concertItem = concertResolved[idx];
          return `
            <button type="button" class="nns-capo-tile nns-fn-${writtenItem.fnKey}"
                    data-tr-play="${escapeHtml(concertItem.token)}"
                    data-tr-flash="${escapeHtml(concertItem.token)}">
              <span class="nns-capo-num">${escapeHtml(writtenItem.roman)}</span>
              <span class="nns-capo-shape-chord">${escapeHtml(writtenItem.chordName)}</span>
              <span class="nns-capo-sound-chord">${tf("= {chord}", "= {chord}", { chord: concertItem.chordName })}</span>
            </button>
          `;
        }).join("")}
      </div>
    </section>

    <!-- Einzelton-Übersetzer -->
    <section class="k-card transpose-note-card">
      <div class="nns-card-head">
        <div>
          <span class="k-card-tag tag-sage">${tr("Einzelton-Übersetzer", "Single-Note Converter", {
            fr: "Convertisseur de note", es: "Conversor de nota", it: "Convertitore di nota",
            pl: "Przelicznik dźwięków", tr: "Tek Nota Çevirici", uk: "Перекладач окремих нот",
            ur: "انفرادی سُر مترجم", ar: "محوّل النغمة الواحدة"
          })}</span>
          <h3 class="nns-section-title">${tr("Ton für Ton umrechnen & hören", "Convert & hear note by note", {
            fr: "Convertir et écouter note par note", es: "Convertir y escuchar nota por nota",
            it: "Converti e ascolta nota per nota", pl: "Przelicz i posłuchaj dźwięk po dźwięku",
            tr: "Nota nota çevir ve dinle", uk: "Переводьте та слухайте ноту за нотою",
            ur: "ہر سُر کو بدلیں اور سنیں", ar: "حوّل واستمع نغمةً بنغمة"
          })}</h3>
        </div>
        <div class="nns-mode-toggle" role="tablist">
          <button type="button" class="nns-mode-btn${ts.noteDirection === "concert-to-written" ? " active" : ""}" data-tr-dir="concert-to-written" role="tab" aria-selected="${ts.noteDirection === "concert-to-written"}">${tr("Klingend → Notiert", "Concert → Written", {
            fr: "Réel → Écrit", es: "Real → Escrito", it: "Reale → Scritto", pl: "Brzmi → Zapis",
            tr: "Gerçek → Yazılı", uk: "Звучить → В нотах", ur: "اصل → لکھا ہوا", ar: "فعلي ← مكتوب"
          })}</button>
          <button type="button" class="nns-mode-btn${ts.noteDirection === "written-to-concert" ? " active" : ""}" data-tr-dir="written-to-concert" role="tab" aria-selected="${ts.noteDirection === "written-to-concert"}">${tr("Notiert → Klingend", "Written → Concert", {
            fr: "Écrit → Réel", es: "Escrito → Real", it: "Scritto → Reale", pl: "Zapis → Brzmi",
            tr: "Yazılı → Gerçek", uk: "В нотах → Звучить", ur: "لکھا ہوا → اصل", ar: "مكتوب ← فعلي"
          })}</button>
        </div>
      </div>

      <div class="transpose-note-result">
        <div class="transpose-note-box">
          <span class="transpose-note-lbl">${tr("Klingt als (Konzert)", "Sounds as (Concert)", {
            fr: "Son réel (Ut)", es: "Suena como (Real)", it: "Suona come (Reale)",
            pl: "Brzmi jak (Koncert)", tr: "Duyulan (Konser)", uk: "Звучить як (Концерт)",
            ur: "سنائی دیتا ہے (کنسرٹ)", ar: "يصدر كـ (كونسرت)"
          })}</span>
          <strong class="transpose-note-val" dir="ltr">${escapeHtml(noteConcertLabel)}</strong>
        </div>
        <span class="nns-capo-arrow" aria-hidden="true">↔</span>
        <div class="transpose-note-box is-written">
          <span class="transpose-note-lbl">${tr("Steht in den Noten", "Written on Staff", {
            fr: "Écrit sur la partition", es: "Escrito en partitura", it: "Scritto sullo spartito",
            pl: "Zapisane w nutach", tr: "Notada yazılı", uk: "Написано в нотах",
            ur: "نوٹس میں لکھا ہوا", ar: "مكتوب في النوتة"
          })}</span>
          <strong class="transpose-note-val" dir="ltr">${escapeHtml(noteWrittenLabel)}</strong>
        </div>
        <button type="button" class="btn-tool transpose-hear-btn" id="transposeHearNoteBtn">${tr("▶ Klingend hören", "▶ Hear Concert", {
          fr: "▶ Écouter (réel)", es: "▶ Oír (real)", it: "▶ Ascolta (reale)",
          pl: "▶ Posłuchaj", tr: "▶ Duyulanı dinle", uk: "▶ Послухати",
          ur: "▶ اصل سُر سنیں", ar: "▶ استمع للنغمة"
        })}</button>
      </div>

      <div class="drone-note-grid" role="radiogroup">
        ${Array.from({ length: 12 }, (_, pc) => {
          const active = pc === selPc;
          return `
            <button type="button"
                    class="drone-note-btn${active ? " active" : ""}"
                    data-tr-note-pc="${pc}"
                    role="radio"
                    aria-checked="${active}"
                    dir="ltr">${escapeHtml(formatTransposePcLabel(pc))}</button>
          `;
        }).join("")}
      </div>
    </section>

    <!-- Kompakter Spickzettel: Warum transponieren Instrumente? -->
    <section class="k-card transpose-guide-card">
      <span class="k-card-tag tag-peach">${tr("Kurz erklärt", "Quick Guide", {
        fr: "En bref", es: "Guía rápida", it: "In breve", pl: "W skrócie",
        tr: "Kısa Rehber", uk: "Коротко про головне", ur: "مختصر رہنمائی", ar: "دليل سريع"
      })}</span>
      <h3 class="nns-section-title">${tr("Warum transponieren Instrumente überhaupt?", "Why do instruments transpose at all?", {
        fr: "Pourquoi certains instruments transposent-ils ?", es: "¿Por qué transponen algunos instrumentos?",
        it: "Perché alcuni strumenti sono traspositori?", pl: "Dlaczego instrumenty w ogóle transponują?",
        tr: "Enstrümanlar neden transpoze edilir?", uk: "Навіщо інструменти взагалі транспонують?",
        ur: "ساز آخر ٹرانسپوز کیوں کرتے ہیں؟", ar: "لماذا تحوّل بعض الآلات المقام أصلاً؟"
      })}</h3>
      <ul class="k-bullet-list">
        <li>${tr(
          "<strong>Goldene Merkregel:</strong> Spielt ein Instrument ein notiertes <code>C</code>, erklingt immer sein Namens-Ton – auf der B-Trompete ein klingendes <code>B</code> (<code>B♭</code>), auf dem Es-Altsaxophon ein <code>Es</code> (<code>E♭</code>), auf dem F-Horn ein <code>F</code>.",
          "<strong>Golden Rule:</strong> When an instrument plays a written <code>C</code>, it always sounds its own name — a B♭ trumpet sounds concert <code>B♭</code>, an E♭ alto sax sounds concert <code>E♭</code>, and an F horn sounds concert <code>F</code>.",
          {
            fr: "<strong>Règle d’or :</strong> Lorsqu’un instrument joue un <code>Do</code> écrit, il fait toujours entendre sa tonalité nominale : <code>Si♭</code> pour la trompette en Si♭, <code>Mi♭</code> pour le saxo alto, <code>Fa</code> pour le cor.",
            es: "<strong>Regla de oro:</strong> Cuando un instrumento toca un <code>Do</code> escrito, siempre suena su nombre: la trompeta en Si♭ suena <code>Si♭</code>, el saxo alto suena <code>Mi♭</code> y la trompa en Fa suena <code>Fa</code>.",
            it: "<strong>Regola d’oro:</strong> Quando uno strumento suona un <code>Do</code> scritto, emette sempre la propria tonalità: la tromba in Si♭ suona <code>Si♭</code>, il sax contralto <code>Mi♭</code> e il corno in Fa suona <code>Fa</code>.",
            pl: "<strong>Złota zasada:</strong> Gdy instrument gra zapisane <code>C</code>, zawsze brzmi jego dźwięk tytułowy – trąbka B brzmi <code>B</code> (<code>B♭</code>), saksofon altowy <code>Es</code> (<code>E♭</code>), a waltornia F brzmi <code>F</code>.",
            tr: "<strong>Altın kural:</strong> Bir enstrüman yazılı <code>Do</code> çaldığında daima kendi adını tınlatır: Si♭ trompet <code>Si♭</code>, Mi♭ alto saksofon <code>Mi♭</code>, Fa korno <code>Fa</code> verir.",
            uk: "<strong>Золоте правило:</strong> Коли інструмент грає написане <code>C</code>, завжди звучить його власна назва: труба in B дає <code>B♭</code>, альт-саксофон — <code>E♭</code>, а валторна in F — <code>F</code>.",
            ur: "<strong>سنہری اصول:</strong> جب ساز لکھا ہوا <code>C</code> بجاتا ہے تو ہمیشہ اپنے نام کا سُر نکالتا ہے — B♭ ٹرمپٹ <code>B♭</code>، E♭ آلٹو سیکس <code>E♭</code> اور F ہارن <code>F</code> بجاتا ہے۔",
            ar: "<strong>القاعدة الذهبية:</strong> عندما تعزف الآلة نغمة <code>C</code> المكتوبة، فإنها تُصدر دائماً نغمة اسمها — الترومبيت في <code dir=\"ltr\">B♭</code> تصدر <code dir=\"ltr\">B♭</code>، والألتو ساكس يصدر <code dir=\"ltr\">E♭</code>، والبوق في <code>F</code> يصدر <code>F</code>."
          }
        )}</li>
        <li>${tr(
          "<strong>Gleiche Griffe für die ganze Familie:</strong> Dank Transposition greifen Sopran-, Alt-, Tenor- und Baritonsaxophon alle exakt gleich – egal wie groß das Instrument ist.",
          "<strong>One fingering for the whole family:</strong> Thanks to transposition, soprano, alto, tenor, and baritone saxophones all use the exact same fingerings regardless of instrument size.",
          {
            fr: "<strong>Mêmes doigtés pour toute la famille :</strong> Grâce à la transposition, les saxophones soprano, alto, ténor et baryton utilisent exactement les mêmes doigtés quelle que soit leur taille.",
            es: "<strong>Mismas digitaciones en toda la familia:</strong> Gracias a la transposición, los saxos soprano, alto, tenor y barítono usan exactamente las mismas digitaciones sin importar su tamaño.",
            it: "<strong>Stesse diteggiature per tutta la famiglia:</strong> Grazie alla trasposizione, i sax soprano, contralto, tenore e baritono usano le stesse identiche diteggiature indipendentemente dalla taglia.",
            pl: "<strong>Te same chwyty w całej rodzinie:</strong> Dzięki transpozycji saksofony sopranowy, altowy, tenorowy i barytonowy mają identyczne palcowanie niezależnie od wielkości.",
            tr: "<strong>Tüm aile için aynı parmak düzeni:</strong> Transpozisyon sayesinde soprano, alto, tenor ve bariton saksofonlar boyutları farklı olsa da birebir aynı parmak pozisyonlarını kullanır.",
            uk: "<strong>Однакова аплікатура для всієї родини:</strong> Завдяки транспозиції сопрано-, альт-, тенор- і баритон-саксофон мають однакову аплікатуру незалежно від розміру.",
            ur: "<strong>پورے خاندان کے لیے ایک جیسی فنگرنگ:</strong> ٹرانسپوزیشن کی وجہ سے سوپرانو، آلٹو، ٹینر اور بیریٹون سیکسوفون پر انگلیوں کی پوزیشن بالکل ایک جیسی رہتی ہے۔",
            ar: "<strong>الأصابع نفسها للعائلة كلها:</strong> بفضل التحويل تستخدم آلات الساكسفون (سوبرانو وألتو وتينور وباريتون) مواضع الأصابع نفسها تماماً مهما اختلف حجم الآلة."
          }
        )}</li>
        <li>${tr(
          "<strong>Schnelle Vorzeichen-Faustregel:</strong> Für <code>B♭</code>-Instrumente <strong>+2 Kreuze</strong> (bzw. 2 ♭ weniger), für <code>E♭</code>-Instrumente <strong>+3 Kreuze</strong>, für <code>F</code>-Instrumente <strong>+1 Kreuz</strong> zur Konzerttonart addieren.",
          "<strong>Quick key-signature shortcut:</strong> Add <strong>+2 sharps</strong> (or remove 2 flats) for <code>B♭</code> instruments, <strong>+3 sharps</strong> for <code>E♭</code> instruments, and <strong>+1 sharp</strong> for <code>F</code> instruments.",
          {
            fr: "<strong>Raccourci d’armure :</strong> Ajoutez <strong>+2 dièses</strong> (ou retirez 2 bémols) pour les instruments en <code>Si♭</code>, <strong>+3 dièses</strong> pour <code>Mi♭</code> et <strong>+1 dièse</strong> pour <code>Fa</code>.",
            es: "<strong>Atajo de armadura:</strong> Suma <strong>+2 sostenidos</strong> (o quita 2 bemoles) para instrumentos en <code>Si♭</code>, <strong>+3 sostenidos</strong> para <code>Mi♭</code> y <strong>+1 sostenido</strong> para <code>Fa</code>.",
            it: "<strong>Scorciatoia di armatura:</strong> Aggiungi <strong>+2 diesis</strong> (o togli 2 bemolli) per strumenti in <code>Si♭</code>, <strong>+3 diesis</strong> per <code>Mi♭</code> e <strong>+1 diesis</strong> per <code>Fa</code>.",
            pl: "<strong>Szybka reguła znaków:</strong> Dodaj <strong>+2 krzyżyki</strong> (lub odejmij 2 bemole) dla instrumentów <code>B♭</code>, <strong>+3 krzyżyki</strong> dla <code>E♭</code> i <strong>+1 krzyżyk</strong> dla <code>F</code>.",
            tr: "<strong>Hızlı donanım kuralı:</strong> <code>Si♭</code> enstrümanlar için <strong>+2 diyez</strong> (veya 2 bemol çıkar), <code>Mi♭</code> için <strong>+3 diyez</strong>, <code>Fa</code> için <strong>+1 diyez</strong> ekle.",
            uk: "<strong>Швидке правило знаків:</strong> Для інструментів <code>B♭</code> додайте <strong>+2 дієзи</strong> (або приберіть 2 бемолі), для <code>E♭</code> — <strong>+3 дієзи</strong>, для <code>F</code> — <strong>+1 дієз</strong>.",
            ur: "<strong>تیز فارمولا:</strong> کنسرٹ کی میں <code dir=\"ltr\">B♭</code> سازوں کے لیے <strong>+2 شارپس</strong>، <code dir=\"ltr\">E♭</code> کے لیے <strong>+3 شارپس</strong> اور <code>F</code> کے لیے <strong>+1 شارپ</strong> جوڑیں۔",
            ar: "<strong>اختصار سريع لعلامات التحويل:</strong> أضف <strong>+2 دييز</strong> (أو انقص 2 بيمول) لآلات <code dir=\"ltr\">B♭</code>، و<strong>+3 دييز</strong> لآلات <code dir=\"ltr\">E♭</code>، و<strong>+1 دييز</strong> لآلات <code>F</code>."
          }
        )}</li>
      </ul>
    </section>
  `;

  bindTransposeViewEvents(container);
}

function bindTransposeViewEvents(container) {
  const ts = getTransposeState();
  const inst = getTransposeInstrumentById(ts.instrumentId);

  container.querySelectorAll("[data-tr-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof stopNashvillePlayback === "function") stopNashvillePlayback();
      _transposeOpenDropdown = null;
      const nextMode = btn.dataset.trMode === "minor" ? "minor" : "major";
      if (ts.mode !== nextMode) {
        ts.mode = nextMode;
        renderTransposeView();
      }
    });
  });

  container.querySelectorAll("[data-nns-dropdown-trigger]").forEach(btn => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const targetKey = btn.dataset.nnsDropdownTrigger;
      _transposeOpenDropdown = (_transposeOpenDropdown === targetKey) ? null : targetKey;
      renderTransposeView();
      if (_transposeOpenDropdown) {
        const opened = document.querySelector(`#transposeToolContent [data-nns-dropdown-menu="${_transposeOpenDropdown}"]`);
        opened?.querySelector(".is-selected")?.scrollIntoView?.({ block: "nearest" });
      }
    });
  });

  container.querySelectorAll("[data-tr-concert]").forEach(btn => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (typeof stopNashvillePlayback === "function") stopNashvillePlayback();
      _transposeOpenDropdown = null;
      ts.concertKeyIdx = parseInt(btn.dataset.trConcert || "0", 10);
      renderTransposeView();
    });
  });

  container.querySelectorAll("[data-tr-inst]").forEach(btn => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (typeof stopNashvillePlayback === "function") stopNashvillePlayback();
      _transposeOpenDropdown = null;
      ts.instrumentId = btn.dataset.trInst || "bb-trumpet";
      renderTransposeView();
    });
  });

  container.querySelectorAll("[data-tr-written-pc]").forEach(btn => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (typeof stopNashvillePlayback === "function") stopNashvillePlayback();
      _transposeOpenDropdown = null;
      const wPc = parseInt(btn.dataset.trWrittenPc || "0", 10);
      const cPc = writtenToConcertPc(wPc, inst);
      const idx = NNS_KEYS.findIndex(k => k.pc === cPc);
      if (idx >= 0) ts.concertKeyIdx = idx;
      renderTransposeView();
    });
  });

  container.querySelectorAll("[data-tr-play]").forEach(btn => {
    btn.addEventListener("click", () => {
      const tok = btn.dataset.trPlay;
      if (typeof playNnsSingleToken === "function") {
        playNnsSingleToken(tok, ts.concertKeyIdx, ts.mode, "data-tr-flash", tok, false, "transposeToolContent");
      }
    });
  });

  container.querySelectorAll("[data-tr-dir]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextDir = btn.dataset.trDir === "written-to-concert" ? "written-to-concert" : "concert-to-written";
      if (ts.noteDirection !== nextDir) {
        ts.noteDirection = nextDir;
        renderTransposeView();
      }
    });
  });

  container.querySelectorAll("[data-tr-note-pc]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextPc = parseInt(btn.dataset.trNotePc || "0", 10);
      ts.selectedNotePc = nextPc;
      const concertPc = ts.noteDirection === "concert-to-written" ? nextPc : writtenToConcertPc(nextPc, inst);
      playTransposeReferencePitch(concertPc, inst);
      renderTransposeView();
    });
  });

  container.querySelector("#transposeHearNoteBtn")?.addEventListener("click", () => {
    const concertPc = ts.noteDirection === "concert-to-written"
      ? ts.selectedNotePc
      : writtenToConcertPc(ts.selectedNotePc, inst);
    playTransposeReferencePitch(concertPc, inst);
  });
}

function openTransposeView(returnView = "tools") {
  _transposeOpenDropdown = null;
  state.transposeReturnView = returnView;
  switchView("transpose");
}
