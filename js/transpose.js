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
    it: "Tromba in Si♭", nl: "Trompet in B♭",
    da: "Trompet i B",
    no: "Trompet i B",
    pl: "Trąbka B",
    cs: "Trubka in B",
    tr: "Si♭ Trompet",
    uk: "Труба in B",
    ur: "بی فلیٹ ٹرمپٹ",
    ar: "ترومبيت في Si♭",
    sv: "B♭-trumpet",
    el: "Τρομπέτα σε Σι♭",
    fi: "B-trumpetti",
    pt: "Trompete em Si♭",
    ja: "B♭トランペット",
    ko: "B♭ 트럼펫",
    hu: "B-trombita"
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
    it: "Clarinetto in Si♭", nl: "Klarinet in B♭",
    da: "Klarinet i B",
    no: "Klarinett i B",
    pl: "Klarnet B",
    cs: "Klarinet in B",
    tr: "Si♭ Klarnet",
    uk: "Кларнет in B",
    ur: "بی فلیٹ کلارینیٹ",
    ar: "كلارينيت في Si♭",
    sv: "B♭-klarinett",
    el: "Κλαρινέτο σε Σι♭",
    fi: "B-klarinetti",
    pt: "Clarinete em Si♭",
    ja: "B♭クラリネット",
    ko: "B♭ 클라리넷",
    hu: "B-klarinét"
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
    it: "Sax tenore in Si♭", nl: "Tenorsaxofoon in B♭",
    da: "Tenorsaxofon i B",
    no: "Tenorsaksofon i B",
    pl: "Saksofon tenorowy B",
    cs: "Tenorsaxofon in B",
    tr: "Si♭ Tenor Saksofon",
    uk: "Тенор-саксофон in B",
    ur: "بی فلیٹ ٹینر سیکسوفون",
    ar: "ساكسفون تينور في Si♭",
    sv: "Tenorsaxofon i B♭",
    el: "Τενόρο σαξόφωνο σε Σι♭",
    fi: "B-tenorisaksofoni",
    pt: "Sax tenor em Si♭",
    ja: "B♭テナーサックス",
    ko: "B♭ 테너 색소폰",
    hu: "B-tenorszaxofon"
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
    it: "Sax contralto in Mi♭", nl: "Altsaxofoon in E♭",
    da: "Altsaxofon i Es",
    no: "Altsaksofon i Ess",
    pl: "Saksofon altowy Es",
    cs: "Altsaxofon in Es",
    tr: "Mi♭ Alto Saksofon",
    uk: "Альт-саксофон in Es",
    ur: "ای فلیٹ آلٹو سیکسوفون",
    ar: "ساكسفون ألتو في Mi♭",
    sv: "Altsaxofon i E♭",
    el: "Άλτο σαξόφωνο σε Μι♭",
    fi: "Es-alttosaksofoni",
    pt: "Sax alto em Mi♭",
    ja: "E♭アルトサックス",
    ko: "E♭ 알토 색소폰",
    hu: "Esz-altszaxofon"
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
    it: "Sax baritono in Mi♭", nl: "Baritonsaxofoon in E♭",
    da: "Barytonsaxofon i Es",
    no: "Barytonsaksofon i Ess",
    pl: "Saksofon barytonowy Es",
    cs: "Barytonsaxofon in Es",
    tr: "Mi♭ Bariton Saksofon",
    uk: "Баритон-саксофон in Es",
    ur: "ای فلیٹ بیریٹون سیکسوفون",
    ar: "ساكسفون باريتون في Mi♭",
    sv: "Barytonsaxofon i E♭",
    el: "Βαρύτονο σαξόφωνο σε Μι♭",
    fi: "Es-baritonisaksofoni",
    pt: "Sax barítono em Mi♭",
    ja: "E♭バリトンサックス",
    ko: "E♭ 바리톤 색소폰",
    hu: "Esz-baritonszaxofon"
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
    it: "Corno in Fa", nl: "Hoorn in F",
    da: "Valthorn i F",
    no: "Valthorn i F",
    pl: "Waltornia F",
    cs: "Lesní roh in F",
    tr: "Fa Korno",
    uk: "Валторна in F",
    ur: "ایف فرنچ ہارن",
    ar: "بوق فرنسي في Fa",
    sv: "Valthorn i F",
    el: "Κόρνο σε Φα",
    fi: "F-käyrätorvi",
    pt: "Trompa em Fá",
    ja: "F管ホルン",
    ko: "F 호른",
    hu: "F-kürt"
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
    it: "Corno inglese in Fa", nl: "Althobo in F",
    da: "Engelsk horn i F",
    no: "Engelsk horn i F",
    pl: "Rożek angielski F",
    cs: "Anglický roh in F",
    tr: "Fa Korangle",
    uk: "Англійський ріжок in F",
    ur: "ایف انگلش ہارن",
    ar: "بوق إنجليزي في Fa",
    sv: "Engelskt horn i F",
    el: "Αγγλικό κόρνο σε Φα",
    fi: "Englannintorvi (F)",
    pt: "Corne inglês em Fá",
    ja: "コーラングレ（F管）",
    ko: "F 잉글리시 호른",
    hu: "Angolkürt (F)"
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
    it: "Clarinetto in La", nl: "Klarinet in A",
    da: "Klarinet i A",
    no: "Klarinett i A",
    pl: "Klarnet A",
    cs: "Klarinet in A",
    tr: "La Klarnet",
    uk: "Кларнет in A",
    ur: "اے کلارینیٹ",
    ar: "كلارينيت في La",
    sv: "A-klarinett",
    el: "Κλαρινέτο σε Λα",
    fi: "A-klarinetti",
    pt: "Clarinete em Lá",
    ja: "A管クラリネット",
    ko: "A 클라리넷",
    hu: "A-klarinét"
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
    it: "Flauto contralto in Sol", nl: "Altfluit in G",
    da: "Altfløjte i G",
    no: "Altfløyte i G",
    pl: "Flet altowy G",
    cs: "Altová flétna in G",
    tr: "Sol Alto Flüt",
    uk: "Альт-флейта in G",
    ur: "جی آلٹو بانسری",
    ar: "فلوت ألتو في Sol",
    sv: "Altflöjt i G",
    el: "Άλτο φλάουτο σε Σολ",
    fi: "G-alttohuilu",
    pt: "Flauta contralto em Sol",
    ja: "アルトフルート（G管）",
    ko: "G 알토 플루트",
    hu: "G-altfuvola"
  }
];

let _transposeBound = false;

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
      concertKeyIdx: 0, // Index in NNS_KEYS (C)
      mode: "major",
      keyInputSide: "concert", // Tonart-Raster wählt "concert" (klingend) oder "written" (notiert)
      selectedNotePc: 0,
      noteDirection: "concert-to-written" // "concert-to-written" | "written-to-concert"
    };
  }
  const ts = state.transposeState;
  if (!TRANSPOSE_INSTRUMENTS.some(i => i.id === ts.instrumentId)) ts.instrumentId = "bb-trumpet";
  if (typeof ts.concertKeyIdx !== "number" || Number.isNaN(ts.concertKeyIdx)) ts.concertKeyIdx = 0;
  if (ts.mode !== "major" && ts.mode !== "minor") ts.mode = "major";
  if (ts.keyInputSide !== "concert" && ts.keyInputSide !== "written") ts.keyInputSide = "concert";
  ts.selectedNotePc = ((parseInt(ts.selectedNotePc, 10) || 0) % 12 + 12) % 12;
  if (ts.noteDirection !== "concert-to-written" && ts.noteDirection !== "written-to-concert") {
    ts.noteDirection = "concert-to-written";
  }
  return ts;
}

function formatTransposeBadgePitch(badge) {
  if (typeof formatNnsPitch === "function") return formatNnsPitch(badge);
  return badge;
}

// Einzeltöne wie im Bordun: Es/As/B mit ♭, sonst ♯ (Notations-Einstellung über js/freeplay.js)
function formatTransposePcLabel(pc) {
  const norm = ((pc % 12) + 12) % 12;
  const preferFlat = [3, 8, 10].includes(norm);
  if (typeof formatFreeplayPitchClass === "function") return formatFreeplayPitchClass(norm, preferFlat);
  return ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"][norm];
}

// Tonartname nach Tonart-Vorzeichen (Des-Dur, Fis-Dur …) statt NNS-Rohnamen
function getTransposeKeyRootLabel(keyEntry, mode) {
  const raw = mode === "minor" ? keyEntry.minorScale[0] : keyEntry.majorScale[0];
  if (typeof formatFreeplayPitchClass === "function") {
    return formatFreeplayPitchClass(keyEntry.pc, raw.includes("♭"));
  }
  return formatTransposeBadgePitch(raw);
}

function formatTransposeKeyTitle(keyEntry, mode) {
  const root = getTransposeKeyRootLabel(keyEntry, mode);
  return mode === "minor"
    ? tf("{root}-Moll", "{root} Minor", { root })
    : tf("{root}-Dur", "{root} Major", { root });
}

function formatTransposeSig(sig) {
  if (sig === "0") {
    return tr("ohne Vorzeichen", "no sharps or flats", {
      fr: "sans altération", es: "sin alteraciones", it: "senza alterazioni", nl: "zonder voortekens", da: "uden fortegn", no: "uten fortegn", pl: "bez znaków", cs: "bez předznamenání",
      tr: "donanımsız", uk: "без знаків", ur: "بغیر علامات", ar: "بلا علامات تحويل", sv: "utan förtecken", el: "χωρίς διέσεις ή υφέσεις", fi: "ei etumerkkejä", pt: "sem sustenidos nem bemóis", ja: "♯も♭もなし", ko: "조표 없음", hu: "előjegyzés nélkül"
    });
  }
  return sig;
}

function getTransposeOctaveHint(inst) {
  if (inst.soundingSemitonesFromWritten === -14) {
    return tr("klingt 1 Oktave + gr. Sekunde tiefer", "sounds 1 octave + M2 lower", {
      fr: "sonne 1 octave + 2de maj. plus bas", es: "suena 1 octava + 2.ª M más grave",
      it: "suona 1 ottava + 2ª magg. sotto", nl: "klinkt 1 octaaf + gr. secunde lager", da: "klinger 1 oktav + stor sekund dybere", no: "klinger 1 oktav + stor sekund dypere", pl: "brzmi o oktawę + sekundę wielką niżej", cs: "zní o oktávu + v. sekundu níž",
      tr: "1 oktav + büyük ikili pes tınlar", uk: "звучить на октаву + велику секунду нижче",
      ur: "1 آکٹیو + میجر سیکنڈ نیچے بجتا ہے", ar: "يصدر أخفض بأوكتاف وثانية كبرى", sv: "klingar 1 oktav + stor sekund lägre", el: "ηχεί 1 οκτάβα + μεγάλη δευτέρα χαμηλότερα", fi: "soi oktaavin ja suuren sekunnin alempaa", pt: "soa 1 oitava + 2ª maior abaixo", ja: "実音は1オクターブ＋長2度下", ko: "1옥타브 + 장2도 낮게 울려요", hu: "1 oktávval + nagy szekunddal mélyebben szól"
    });
  }
  if (inst.soundingSemitonesFromWritten === -21) {
    return tr("klingt 1 Oktave + gr. Sexte tiefer", "sounds 1 octave + M6 lower", {
      fr: "sonne 1 octave + 6te maj. plus bas", es: "suena 1 octava + 6.ª M más grave",
      it: "suona 1 ottava + 6ª magg. sotto", nl: "klinkt 1 octaaf + gr. sext lager", da: "klinger 1 oktav + stor sekst dybere", no: "klinger 1 oktav + stor sekst dypere", pl: "brzmi o oktawę + sekstę wielką niżej", cs: "zní o oktávu + v. sextu níž",
      tr: "1 oktav + büyük altılı pes tınlar", uk: "звучить на октаву + велику сексту нижче",
      ur: "1 آکٹیو + میجر سکستھ نیچے بجتا ہے", ar: "يصدر أخفض بأوكتاف وسادسة كبرى", sv: "klingar 1 oktav + stor sext lägre", el: "ηχεί 1 οκτάβα + μεγάλη έκτη χαμηλότερα", fi: "soi oktaavin ja suuren sekstin alempaa", pt: "soa 1 oitava + 6ª maior abaixo", ja: "実音は1オクターブ＋長6度下", ko: "1옥타브 + 장6도 낮게 울려요", hu: "1 oktávval + nagy szexttel mélyebben szól"
    });
  }
  return tf("notiertes C klingt wie {pitch}", "written C sounds as {pitch}", { pitch: formatTransposePcLabel(writtenToConcertPc(0, inst)) }, {
    fr: "un Do écrit sonne {pitch}", es: "un Do escrito suena como {pitch}",
    it: "un Do scritto suona {pitch}", nl: "genoteerde C klinkt als {pitch}", da: "noteret C klinger som {pitch}", no: "notert C klinger som {pitch}", pl: "zapisane C brzmi jak {pitch}", cs: "psané C zní jako {pitch}",
    tr: "yazılan Do, {pitch} olarak tınlar", uk: "написане C звучить як {pitch}",
    ur: "لکھا ہوا C سنائی دیتا ہے {pitch}", ar: "النغمة المكتوبة C تصدر كـ {pitch}", sv: "noterat C klingar som {pitch}", el: "το γραμμένο Ντο ηχεί ως {pitch}", fi: "kirjoitettu C soi sävelenä {pitch}", pt: "o C escrito soa como {pitch}", ja: "記譜のCは、実音{pitch}", ko: "적힌 C는 {pitch}(으)로 울려요", hu: "az írott C hangzása: {pitch}"
  });
}

function playTransposeReferencePitch(concertPc, inst) {
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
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
  if (typeof markSessionActivity === "function") markSessionActivity();
}

function renderTransposeModePills(mode) {
  const items = [
    ["major", tr("Dur", "Major", { fr: "Majeur", es: "Mayor", it: "Maggiore", nl: "Majeur", da: "Dur", no: "Dur", pl: "Dur", cs: "dur", tr: "Majör", uk: "Мажор", ur: "میجر", ar: "كبير", sv: "Dur", el: "Μείζονα", fi: "Duuri", pt: "Maior", ja: "メジャー", ko: "장조", hu: "Dúr" })],
    ["minor", tr("Moll", "Minor", { fr: "Mineur", es: "Menor", it: "Minore", nl: "Mineur", da: "Mol", no: "Moll", pl: "Moll", cs: "moll", tr: "Minör", uk: "Мінор", ur: "مائنر", ar: "صغير", sv: "Moll", el: "Ελάσσονα", fi: "Molli", pt: "Menor", ja: "短調", ko: "단조", hu: "Moll" })]
  ];
  return items.map(([id, label]) => `
    <button type="button" class="k-filter-pill${mode === id ? " active" : ""}" data-tr-mode="${id}" aria-pressed="${mode === id}">${escapeHtml(label)}</button>`).join("");
}

function renderTransposeView() {
  const container = document.getElementById("transposeToolContent");
  if (!container || typeof NNS_KEYS === "undefined") return;
  initTransposeEventListeners(container);

  const ts = getTransposeState();
  const safeConcertIdx = ((ts.concertKeyIdx % NNS_KEYS.length) + NNS_KEYS.length) % NNS_KEYS.length;
  ts.concertKeyIdx = safeConcertIdx;
  const inst = getTransposeInstrumentById(ts.instrumentId);
  const instName = getTransposeInstrumentName(inst);
  const mode = ts.mode === "minor" ? "minor" : "major";

  const concertKey = NNS_KEYS[safeConcertIdx];
  const writtenKey = getNnsKeyByPc(concertToWrittenPc(concertKey.pc, inst));
  const concertSig = mode === "minor" ? concertKey.minorSig : concertKey.sig;
  const writtenSig = mode === "minor" ? writtenKey.minorSig : writtenKey.sig;

  const degrees = mode === "minor" ? NNS_MINOR_DEGREES : NNS_MAJOR_DEGREES;
  const concertResolved = degrees.map(d => resolveNnsToken(d.token, concertKey, mode));
  const writtenResolved = degrees.map(d => resolveNnsToken(d.token, writtenKey, mode));

  const lblConcert = tr("Klingend", "Concert", {
    fr: "Son réel", es: "Real", it: "Reale", nl: "Klinkend", da: "Klingende", no: "Klingende", pl: "Brzmi", cs: "Znějící", tr: "Gerçek", uk: "Звучить", ur: "اصل آواز", ar: "فعلي", sv: "Klingande", el: "Πραγματική", fi: "Soiva", pt: "Som real", ja: "実音", ko: "실음", hu: "Hangzó"
  });
  const lblWritten = tr("Notiert", "Written", {
    fr: "Écrit", es: "Escrito", it: "Scritto", nl: "Genoteerd", da: "Noteret", no: "Notert", pl: "Zapis", cs: "Psaná", tr: "Yazılı", uk: "В нотах", ur: "لکھا ہوا", ar: "مكتوب", sv: "Noterat", el: "Γραμμένη", fi: "Kirjoitettu", pt: "Escrito", ja: "記譜", ko: "기보음", hu: "Írott"
  });

  // Tonart-Raster: chromatisch sortiert, wählt je nach Umschalter klingende oder notierte Tonart
  const keySide = ts.keyInputSide;
  const activeKeyPc = keySide === "written" ? writtenKey.pc : concertKey.pc;
  const keysByPc = Array.from({ length: 12 }, (_, pc) => getNnsKeyByPc(pc));

  // Einzelton-Übersetzer
  const selPc = ts.selectedNotePc;
  const isC2W = ts.noteDirection === "concert-to-written";
  const noteConcertPc = isC2W ? selPc : writtenToConcertPc(selPc, inst);
  const noteWrittenPc = isC2W ? concertToWrittenPc(selPc, inst) : selPc;
  const dirArrow = document.documentElement.getAttribute("dir") === "rtl" ? "←" : "→";
  const hearLabel = tr("Klingend hören", "Hear concert pitch", {
    fr: "Écouter le son réel", es: "Oír el sonido real", it: "Ascolta il suono reale", nl: "Klinkend horen", da: "Hør klingende tone", no: "Hør klingende tone", pl: "Posłuchaj brzmienia", cs: "Poslechnout znějící tóninu",
    tr: "Gerçek sesi dinle", uk: "Послухати звучання", ur: "اصل سُر سنیں", ar: "استمع للنغمة الفعلية", sv: "Lyssna klingande", el: "Άκου πώς ηχεί στην πραγματικότητα", fi: "Kuuntele soivana", pt: "Ouvir o som real", ja: "実音を聴く", ko: "실음으로 듣기", hu: "Hangzó hang lejátszása"
  });

  const concertBox = `
    <div class="transpose-key-box">
      <span class="transpose-key-lbl">${escapeHtml(lblConcert)}</span>
      <strong class="transpose-key-val">${escapeHtml(formatTransposeKeyTitle(concertKey, mode))}</strong>
      <span class="transpose-key-sig" dir="ltr">${escapeHtml(formatTransposeSig(concertSig))}</span>
    </div>`;
  const writtenBox = `
    <div class="transpose-key-box is-written">
      <span class="transpose-key-lbl">${escapeHtml(lblWritten)}</span>
      <strong class="transpose-key-val">${escapeHtml(formatTransposeKeyTitle(writtenKey, mode))}</strong>
      <span class="transpose-key-sig" dir="ltr">${escapeHtml(formatTransposeSig(writtenSig))}</span>
    </div>`;

  const lblInstrument = tr("Instrument", "Instrument", {
    fr: "Instrument", es: "Instrumento", it: "Strumento", nl: "Instrument", da: "Instrument", no: "Instrument", pl: "Instrument", cs: "Nástroj",
    tr: "Enstrüman", uk: "Інструмент", ur: "ساز", ar: "الآلة", sv: "Instrument", el: "Όργανο", fi: "Soitin", pt: "Instrumento", ja: "楽器", ko: "악기", hu: "Hangszer"
  });
  const lblKey = tr("Tonart", "Key", {
    fr: "Tonalité", es: "Tonalidad", it: "Tonalità", nl: "Toonsoort", da: "Toneart", no: "Toneart", pl: "Tonacja", cs: "Tónina",
    tr: "Ton", uk: "Тональність", ur: "اسکیل", ar: "المقام", sv: "Tonart", el: "Τονικότητα", fi: "Sävellaji", pt: "Tonalidade", ja: "調", ko: "조", hu: "Hangnem"
  });
  const lblSingleNote = tr("Einzelton umrechnen", "Convert a single note", {
    fr: "Convertir une note", es: "Convertir una nota", it: "Converti una nota", nl: "Enkele noot omrekenen", da: "Regn om enkeltone", no: "Regn om enkeltone", pl: "Przelicz pojedynczy dźwięk", cs: "Přepočítat jednotlivý tón",
    tr: "Tek nota çevir", uk: "Перерахувати окрему ноту", ur: "ایک سُر بدلیں", ar: "حوّل نغمة واحدة", sv: "Räkna om en enskild ton", el: "Μετατροπή μεμονωμένης νότας", fi: "Muunna yksittäinen sävel", pt: "Converter uma nota", ja: "1つの音を移調する", ko: "음 하나 바꿔 보기", hu: "Egyes hang átszámítása"
  });

  container.innerHTML = `
    <!-- 1. Bühne: klingende ↔ notierte Tonart & Stufenakkorde -->
    <section class="module-card transpose-hero-card">
      <div class="transpose-hero-head">
        <span class="k-card-tag tag-lilac">${escapeHtml(instName)}</span>
        <div class="fb-label-mode-group" role="group">${renderTransposeModePills(mode)}</div>
      </div>

      <div class="transpose-key-flow">
        ${concertBox}
        <span class="transpose-key-arrow" aria-hidden="true">
          <span class="transpose-key-arrow-icon">→</span>
          <span class="transpose-key-arrow-delta" dir="ltr">${escapeHtml(inst.keySigDelta)}</span>
        </span>
        ${writtenBox}
      </div>

      <p class="transpose-rule-line">${escapeHtml(getTransposeOctaveHint(inst))}</p>

      <div class="transpose-chords-block">
        <span class="fb-param-label">${escapeHtml(tr("Stufenakkorde: groß notiert, klein klingend", "Scale chords: large = written, small = concert", {
          fr: "Accords de la gamme : grand = écrit, petit = réel", es: "Acordes de la escala: grande = escrito, pequeño = real",
          it: "Accordi della scala: grande = scritto, piccolo = reale", nl: "Toonladderakkoorden: groot = genoteerd, klein = klinkend", da: "Trinakkorder: stor = noteret, lille = klingende", no: "Trinnakkorder: stor = notert, liten = klingende", pl: "Akordy skali: duże = zapis, małe = brzmienie", cs: "Akordy na stupních: velkým písmem psané, malým znějící",
          tr: "Dizi akorları: büyük = yazılı, küçük = gerçek", uk: "Акорди ступенів: великі – в нотах, малі – звучання",
          ur: "اسکیل کورڈز: بڑا = لکھا ہوا، چھوٹا = اصل", ar: "تآلفات السلم: الكبير = المكتوب، الصغير = الفعلي", sv: "Stegackord: stort = noterat, litet = klingande", el: "Συγχορδίες της κλίμακας: μεγάλα = γραμμένες, μικρά = πραγματικές", fi: "Asteikon soinnut: isolla = kirjoitettu, pienellä = soiva", pt: "Campo harmônico: grande = escrito, pequeno = som real", ja: "音階のコード：大きい字＝記譜、小さい字＝実音", ko: "음계의 화음: 큰 글자는 기보음, 작은 글자는 실음", hu: "Fokakkordok: nagyban az írott, kicsiben a hangzó"
        }))}</span>
        <div class="nns-capo-grid transpose-chord-grid">
          ${writtenResolved.map((writtenItem, idx) => {
            const concertItem = concertResolved[idx];
            return `
              <button type="button" class="nns-capo-tile nns-fn-${writtenItem.fnKey}"
                      data-tr-play="${escapeHtml(concertItem.token)}"
                      data-tr-flash="${escapeHtml(concertItem.token)}">
                <span class="nns-capo-num">${escapeHtml(writtenItem.roman)}</span>
                <span class="nns-capo-shape-chord">${escapeHtml(writtenItem.chordName)}</span>
                <span class="nns-capo-sound-chord">= ${escapeHtml(concertItem.chordName)}</span>
              </button>`;
          }).join("")}
        </div>
      </div>
    </section>

    <!-- 2. Instrument & Tonart -->
    <section class="module-card fb-params-card transpose-params-card">
      <div class="fb-param-block">
        <span class="fb-param-label">${escapeHtml(lblInstrument)}</span>
        <div class="transpose-inst-grid" role="group" aria-label="${escapeHtml(lblInstrument)}">
          ${TRANSPOSE_INSTRUMENTS.map(item => {
            const active = item.id === inst.id;
            return `
              <button type="button" class="opt-btn opt-btn-stacked drone-opt-btn transpose-inst-btn${active ? " active" : ""}" aria-pressed="${active}" data-tr-inst="${item.id}">
                <span class="opt-btn-line-main">${escapeHtml(getTransposeInstrumentName(item))}</span>
                <span class="opt-btn-line-sub" dir="ltr">${escapeHtml(formatTransposePcLabel(writtenToConcertPc(0, item)))} · ${escapeHtml(item.keySigDelta)}</span>
              </button>`;
          }).join("")}
        </div>
      </div>

      <div class="fb-param-block">
        <div class="fb-param-head">
          <span class="fb-param-label">${escapeHtml(lblKey)}</span>
          <div class="fb-label-mode-group" role="group">
            <button type="button" class="k-filter-pill${keySide === "concert" ? " active" : ""}" data-tr-key-side="concert" aria-pressed="${keySide === "concert"}">${escapeHtml(lblConcert)}</button>
            <button type="button" class="k-filter-pill${keySide === "written" ? " active" : ""}" data-tr-key-side="written" aria-pressed="${keySide === "written"}">${escapeHtml(lblWritten)}</button>
          </div>
        </div>
        <div class="fb-root-grid" role="group" aria-label="${escapeHtml(lblKey)}" dir="ltr">
          ${keysByPc.map(k => {
            const active = k.pc === activeKeyPc;
            return `<button type="button" class="fb-root-btn${active ? " active" : ""}" aria-pressed="${active}" data-tr-key-pc="${k.pc}">${escapeHtml(getTransposeKeyRootLabel(k, mode))}</button>`;
          }).join("")}
        </div>
      </div>
    </section>

    <!-- 3. Einzelton-Übersetzer -->
    <section class="module-card transpose-note-card">
      <div class="freeplay-section-head">
        <div>
          <h3 class="freeplay-section-title">${escapeHtml(lblSingleNote)}</h3>
          <p class="freeplay-section-sub">${escapeHtml(tr("Tippe einen Ton – du hörst ihn so, wie er klingt.", "Tap a note – you'll hear how it actually sounds.", {
            fr: "Touche une note – tu l’entends telle qu’elle sonne.", es: "Toca una nota: la oirás tal como suena.",
            it: "Tocca una nota: la senti come suona davvero.", nl: "Tik op een noot – je hoort hem zoals hij klinkt.", da: "Tryk på en tone – du hører den sådan den faktisk klinger.", no: "Trykk på en tone – du hører den slik den faktisk klinger.", pl: "Dotknij dźwięku – usłyszysz, jak naprawdę brzmi.", cs: "Klepni na tón – uslyšíš ho tak, jak zní.",
            tr: "Bir notaya dokun – gerçekte nasıl tınladığını duyarsın.", uk: "Торкніться ноти – почуєте, як вона звучить насправді.",
            ur: "کوئی سُر دبائیں – آپ سنیں گے کہ وہ اصل میں کیسا لگتا ہے۔", ar: "اضغط على نغمة – ستسمعها كما تبدو فعلاً.", sv: "Tryck på en ton – du hör hur den faktiskt klingar.", el: "Πάτησε μια νότα και θα ακούσεις πώς ηχεί στην πραγματικότητα.", fi: "Napauta nuottia – kuulet, miltä se todella kuulostaa.", pt: "Toque em uma nota: você ouve como ela realmente soa.", ja: "音をタップすると、実際の響きを聴けます。", ko: "음을 누르면 실제로 울리는 높이로 들려요.", hu: "Koppints egy hangra – úgy hallod, ahogyan valóban szól."
          }))}</p>
        </div>
      </div>

      <div class="transpose-dir-group" role="group">
        <button type="button" class="k-filter-pill${isC2W ? " active" : ""}" data-tr-dir="concert-to-written" aria-pressed="${isC2W}">${escapeHtml(lblConcert)} ${dirArrow} ${escapeHtml(lblWritten)}</button>
        <button type="button" class="k-filter-pill${!isC2W ? " active" : ""}" data-tr-dir="written-to-concert" aria-pressed="${!isC2W}">${escapeHtml(lblWritten)} ${dirArrow} ${escapeHtml(lblConcert)}</button>
      </div>

      <div class="transpose-note-result">
        <div class="transpose-note-box">
          <span class="transpose-key-lbl">${escapeHtml(lblConcert)}</span>
          <strong class="transpose-note-val" dir="ltr">${escapeHtml(formatTransposePcLabel(noteConcertPc))}</strong>
        </div>
        <span class="transpose-note-arrow" aria-hidden="true">⇄</span>
        <div class="transpose-note-box is-written">
          <span class="transpose-key-lbl">${escapeHtml(lblWritten)}</span>
          <strong class="transpose-note-val" dir="ltr">${escapeHtml(formatTransposePcLabel(noteWrittenPc))}</strong>
        </div>
        <button type="button" class="transpose-hear-btn" data-tr-hear="1" aria-label="${escapeHtml(hearLabel)}" title="${escapeHtml(hearLabel)}">${getLauscherIconSVG("play", { size: 18 })}</button>
      </div>

      <div class="fb-root-grid" role="group" aria-label="${escapeHtml(lblSingleNote)}" dir="ltr">
        ${Array.from({ length: 12 }, (_, pc) => {
          const active = pc === selPc;
          return `<button type="button" class="fb-root-btn${active ? " active" : ""}" aria-pressed="${active}" data-tr-note-pc="${pc}">${escapeHtml(formatTransposePcLabel(pc))}</button>`;
        }).join("")}
      </div>
    </section>

    <!-- 4. Kurz erklärt -->
    <section class="module-card transpose-guide-card">
      <h3 class="freeplay-section-title">${escapeHtml(tr("Warum transponieren Instrumente überhaupt?", "Why do instruments transpose at all?", {
        fr: "Pourquoi certains instruments transposent-ils ?", es: "¿Por qué transponen algunos instrumentos?",
        it: "Perché alcuni strumenti sono traspositori?", nl: "Waarom transponeren instrumenten eigenlijk?", da: "Hvorfor transponerer instrumenter egentlig?", no: "Hvorfor transponerer instrumenter egentlig?", pl: "Dlaczego instrumenty w ogóle transponują?", cs: "Proč nástroje vlastně transponují?",
        tr: "Enstrümanlar neden transpoze edilir?", uk: "Навіщо інструменти взагалі транспонують?",
        ur: "ساز آخر ٹرانسپوز کیوں کرتے ہیں؟", ar: "لماذا تحوّل بعض الآلات المقام أصلاً؟", sv: "Varför transponerar instrument egentligen?", el: "Γιατί υπάρχουν μεταφερόμενα όργανα;", fi: "Miksi soittimet ylipäätään transponoivat?", pt: "Por que existem instrumentos transpositores?", ja: "移調楽器はなぜあるの？", ko: "왜 악기는 이조해서 적을까요?", hu: "Miért transzponálnak egyáltalán a hangszerek?"
      }))}</h3>
      <ul class="transpose-guide-list">
        <li>${tr(
          "<strong>Goldene Merkregel:</strong> Spielt ein Instrument ein notiertes <code>C</code>, erklingt immer sein Namens-Ton – auf der B-Trompete ein klingendes <code>B</code> (<code>B♭</code>), auf dem Es-Altsaxophon ein <code>Es</code> (<code>E♭</code>), auf dem F-Horn ein <code>F</code>.",
          "<strong>Golden Rule:</strong> When an instrument plays a written <code>C</code>, it always sounds its own name — a B♭ trumpet sounds concert <code>B♭</code>, an E♭ alto sax sounds concert <code>E♭</code>, and an F horn sounds concert <code>F</code>.",
          {
            fr: "<strong>Règle d’or :</strong> Lorsqu’un instrument joue un <code>Do</code> écrit, il fait toujours entendre sa tonalité nominale : <code>Si♭</code> pour la trompette en Si♭, <code>Mi♭</code> pour le saxo alto, <code>Fa</code> pour le cor.",
            es: "<strong>Regla de oro:</strong> Cuando un instrumento toca un <code>Do</code> escrito, siempre suena su nombre: la trompeta en Si♭ suena <code>Si♭</code>, el saxo alto suena <code>Mi♭</code> y la trompa en Fa suena <code>Fa</code>.",
            it: "<strong>Regola d’oro:</strong> Quando uno strumento suona un <code>Do</code> scritto, emette sempre la propria tonalità: la tromba in Si♭ suona <code>Si♭</code>, il sax contralto <code>Mi♭</code> e il corno in Fa suona <code>Fa</code>.", nl: "<strong>Gouden regel:</strong> Als een instrument een genoteerde <code>C</code> speelt, klinkt altijd de toon uit zijn naam: <code>B♭</code> bij de trompet in B♭, <code>E♭</code> bij de altsaxofoon, <code>F</code> bij de hoorn.",
            da: "<strong>Gylden regel:</strong> Når et instrument spiller en noteret <code>C</code>, klinger altid tonen i navnet: <code>B</code> (<code>B♭</code>) for trompet i B, <code>Es</code> (<code>E♭</code>) for altsaxofon og <code>F</code> for valthorn.",
            no: "<strong>Gullregel:</strong> Når et instrument spiller en notert <code>C</code>, klinger alltid tonen i navnet: <code>B</code> (<code>B♭</code>) for trompet i B, <code>Ess</code> (<code>E♭</code>) for altsaksofon og <code>F</code> for valthorn.",
            pl: "<strong>Złota zasada:</strong> Gdy instrument gra zapisane <code>C</code>, zawsze brzmi jego dźwięk tytułowy – trąbka B brzmi <code>B</code> (<code>B♭</code>), saksofon altowy <code>Es</code> (<code>E♭</code>), a waltornia F brzmi <code>F</code>.",
            cs: "<strong>Zlaté pravidlo:</strong> Když nástroj zahraje psané <code>C</code>, zazní vždy tón, podle kterého se ladění jmenuje – na trubce in B znějící <code>B</code> (<code>B♭</code>), na altsaxofonu in Es <code>Es</code> (<code>E♭</code>), na lesním rohu in F <code>F</code>.",
            tr: "<strong>Altın kural:</strong> Bir enstrüman yazılı <code>Do</code> çaldığında daima kendi adını tınlatır: Si♭ trompet <code>Si♭</code>, Mi♭ alto saksofon <code>Mi♭</code>, Fa korno <code>Fa</code> verir.",
            uk: "<strong>Золоте правило:</strong> Коли інструмент грає написане <code>C</code>, завжди звучить його власна назва: труба in B дає <code>B♭</code>, альт-саксофон — <code>E♭</code>, а валторна in F — <code>F</code>.",
            ur: "<strong>سنہری اصول:</strong> جب ساز لکھا ہوا <code>C</code> بجاتا ہے تو ہمیشہ اپنے نام کا سُر نکالتا ہے — B♭ ٹرمپٹ <code>B♭</code>، E♭ آلٹو سیکس <code>E♭</code> اور F ہارن <code>F</code> بجاتا ہے۔",
            ar: "<strong>القاعدة الذهبية:</strong> عندما تعزف الآلة نغمة <code>C</code> المكتوبة، فإنها تُصدر دائماً نغمة اسمها — الترومبيت في <code dir=\"ltr\">B♭</code> تصدر <code dir=\"ltr\">B♭</code>، والألتو ساكس يصدر <code dir=\"ltr\">E♭</code>، والبوق في <code>F</code> يصدر <code>F</code>.",
            sv: "<strong>Gyllene regel:</strong> När ett instrument spelar ett noterat <code>C</code> klingar alltid tonen i instrumentets namn – en B♭-trumpet klingar som <code>B♭</code>, en E♭-altsax som <code>E♭</code> och ett F-horn som <code>F</code>.",
            el: "<strong>Χρυσός κανόνας:</strong> όταν ένα όργανο παίζει το γραμμένο <code>Ντο</code>, ηχεί πάντα η νότα του ονόματός του: η τρομπέτα σε Σι♭ ηχεί <code>Σι♭</code>, το άλτο σαξόφωνο σε Μι♭ ηχεί <code>Μι♭</code> και το κόρνο σε Φα ηχεί <code>Φα</code>.",
            fi: "<strong>Kultainen sääntö:</strong> Kun soitin soittaa kirjoitetun <code>C</code>:n, se soi aina oman nimensä mukaisena – B-trumpetista kuuluu <code>B</code>, Es-alttosaksofonista <code>Es</code> ja F-käyrätorvesta <code>F</code>.",
            pt: "<strong>Regra de ouro:</strong> quando um instrumento toca o <code>Dó</code> escrito, sempre soa a nota do seu nome: no trompete em Si♭ soa <code>Si♭</code>, no sax alto em Mi♭ soa <code>Mi♭</code> e na trompa em Fá soa <code>Fá</code>.",
            ja: "<strong>基本の決まり：</strong>楽譜の<code>C</code>を吹くと、その楽器の名前の音が鳴ります。B♭管トランペットなら実音<code>B♭</code>、E♭管アルトサックスなら実音<code>E♭</code>、F管ホルンなら実音<code>F</code>です。",
            ko: "<strong>꼭 기억할 규칙:</strong> 악기가 악보의 <code>C</code>를 연주하면 언제나 악기 이름에 붙은 음이 울려요. B♭ 트럼펫에서는 <code>B♭</code>, E♭ 알토 색소폰에서는 <code>E♭</code>, F 호른에서는 <code>F</code>가 울려요.",
            hu: "<strong>Aranyszabály:</strong> Ha egy hangszer írott <code>C</code>-t játszik, mindig a nevében szereplő hang szólal meg – a B-trombitán hangzó <code>B</code> (<code>B♭</code>), az Esz-altszaxofonon <code>Esz</code> (<code>E♭</code>), az F-kürtön pedig <code>F</code>."
          }
        )}</li>
        <li>${tr(
          "<strong>Gleiche Griffe für die ganze Familie:</strong> Dank Transposition greifen Sopran-, Alt-, Tenor- und Baritonsaxophon alle exakt gleich – egal wie groß das Instrument ist.",
          "<strong>One fingering for the whole family:</strong> Thanks to transposition, soprano, alto, tenor, and baritone saxophones all use the exact same fingerings regardless of instrument size.",
          {
            fr: "<strong>Mêmes doigtés pour toute la famille :</strong> Grâce à la transposition, les saxophones soprano, alto, ténor et baryton utilisent exactement les mêmes doigtés quelle que soit leur taille.",
            es: "<strong>Mismas digitaciones en toda la familia:</strong> Gracias a la transposición, los saxos soprano, alto, tenor y barítono usan exactamente las mismas digitaciones sin importar su tamaño.",
            it: "<strong>Stesse diteggiature per tutta la famiglia:</strong> Grazie alla trasposizione, i sax soprano, contralto, tenore e baritono usano le stesse identiche diteggiature indipendentemente dalla taglia.", nl: "<strong>Dezelfde vingerzettingen voor de hele familie:</strong> Dankzij het transponeren gebruiken sopraan-, alt-, tenor- en baritonsaxofoon precies dezelfde vingerzettingen, ongeacht hun grootte.",
            da: "<strong>Samme greb i hele familien:</strong> Takket være transponering bruger sopran-, alt-, tenor- og barytonsaxofon præcis de samme greb uanset størrelse.",
            no: "<strong>Samme grep i hele familien:</strong> Takket være transponering bruker sopran-, alt-, tenor- og barytonsaksofon nøyaktig de samme grepene uansett størrelse.",
            pl: "<strong>Te same chwyty w całej rodzinie:</strong> Dzięki transpozycji saksofony sopranowy, altowy, tenorowy i barytonowy mają identyczne palcowanie niezależnie od wielkości.",
            cs: "<strong>Stejné hmaty pro celou rodinu:</strong> Díky transpozici mají sopránsaxofon, altsaxofon, tenorsaxofon i barytonsaxofon přesně stejné hmaty – bez ohledu na velikost nástroje.",
            tr: "<strong>Tüm aile için aynı parmak düzeni:</strong> Transpozisyon sayesinde soprano, alto, tenor ve bariton saksofonlar boyutları farklı olsa da birebir aynı parmak pozisyonlarını kullanır.",
            uk: "<strong>Однакова аплікатура для всієї родини:</strong> Завдяки транспозиції сопрано-, альт-, тенор- і баритон-саксофон мають однакову аплікатуру незалежно від розміру.",
            ur: "<strong>پورے خاندان کے لیے ایک جیسی فنگرنگ:</strong> ٹرانسپوزیشن کی وجہ سے سوپرانو، آلٹو، ٹینر اور بیریٹون سیکسوفون پر انگلیوں کی پوزیشن بالکل ایک جیسی رہتی ہے۔",
            ar: "<strong>الأصابع نفسها للعائلة كلها:</strong> بفضل التحويل تستخدم آلات الساكسفون (سوبرانو وألتو وتينور وباريتون) مواضع الأصابع نفسها تماماً مهما اختلف حجم الآلة.",
            sv: "<strong>Samma grepp för hela familjen:</strong> Tack vare transponeringen använder sopran-, alt-, tenor- och barytonsaxofon exakt samma grepp oavsett instrumentets storlek.",
            el: "<strong>Μία δακτυλοθεσία για όλη την οικογένεια:</strong> χάρη σε αυτή τη γραφή, το σοπράνο, το άλτο, το τενόρο και το βαρύτονο σαξόφωνο έχουν ακριβώς τις ίδιες δακτυλοθεσίες, ανεξάρτητα από το μέγεθος.",
            fi: "<strong>Yhdet sormitukset koko perheelle:</strong> Transponoinnin ansiosta sopraano-, altto-, tenori- ja baritonisaksofonilla on samat sormitukset soittimen koosta riippumatta.",
            pt: "<strong>Uma digitação para a família toda:</strong> graças à transposição, os saxofones soprano, alto, tenor e barítono usam a mesma digitação, qualquer que seja o tamanho do instrumento.",
            ja: "<strong>仲間の楽器は同じ指使い：</strong>移調のおかげで、ソプラノ、アルト、テナー、バリトンのサックスは、大きさが違ってもまったく同じ指使いで吹けます。",
            ko: "<strong>악기군 전체가 같은 운지:</strong> 이조 덕분에 소프라노, 알토, 테너, 바리톤 색소폰은 크기가 달라도 모두 똑같이 짚어요.",
            hu: "<strong>Azonos fogások az egész családnak:</strong> A transzponálásnak köszönhetően a szoprán-, alt-, tenor- és baritonszaxofon fogásai pontosan megegyeznek – bármekkora is a hangszer."
          }
        )}</li>
        <li>${tr(
          "<strong>Schnelle Vorzeichen-Faustregel:</strong> Für <code>B♭</code>-Instrumente <strong>+2 Kreuze</strong> (bzw. 2 ♭ weniger), für <code>E♭</code>-Instrumente <strong>+3 Kreuze</strong>, für <code>F</code>-Instrumente <strong>+1 Kreuz</strong> zur Konzerttonart addieren.",
          "<strong>Quick key-signature shortcut:</strong> Add <strong>+2 sharps</strong> (or remove 2 flats) for <code>B♭</code> instruments, <strong>+3 sharps</strong> for <code>E♭</code> instruments, and <strong>+1 sharp</strong> for <code>F</code> instruments.",
          {
            fr: "<strong>Raccourci d’armure :</strong> Ajoute <strong>+2 dièses</strong> (ou retire 2 bémols) pour les instruments en <code>Si♭</code>, <strong>+3 dièses</strong> pour <code>Mi♭</code> et <strong>+1 dièse</strong> pour <code>Fa</code>.",
            es: "<strong>Atajo de armadura:</strong> Suma <strong>+2 sostenidos</strong> (o quita 2 bemoles) para instrumentos en <code>Si♭</code>, <strong>+3 sostenidos</strong> para <code>Mi♭</code> y <strong>+1 sostenido</strong> para <code>Fa</code>.",
            it: "<strong>Scorciatoia di armatura:</strong> Aggiungi <strong>+2 diesis</strong> (o togli 2 bemolli) per strumenti in <code>Si♭</code>, <strong>+3 diesis</strong> per <code>Mi♭</code> e <strong>+1 diesis</strong> per <code>Fa</code>.", nl: "<strong>Snelregel voor voortekens:</strong> Voeg <strong>+2 kruisen</strong> toe (of haal 2 mollen weg) voor instrumenten in <code>B♭</code>, <strong>+3 kruisen</strong> voor <code>E♭</code> en <strong>+1 kruis</strong> voor <code>F</code>.",
            da: "<strong>Genvej for fortegn:</strong> Tilføj <strong>+2 kryds</strong> (eller fjern 2 b-er) for instrumenter i <code>B</code>, <strong>+3 kryds</strong> for <code>Es</code> og <strong>+1 kryds</strong> for <code>F</code>.",
            no: "<strong>Snarvei for fortegn:</strong> Legg til <strong>+2 kryss</strong> (eller fjern 2 b-er) for instrumenter i <code>B</code>, <strong>+3 kryss</strong> for <code>Ess</code> og <strong>+1 kryss</strong> for <code>F</code>.",
            pl: "<strong>Szybka reguła znaków:</strong> Dodaj <strong>+2 krzyżyki</strong> (lub odejmij 2 bemole) dla instrumentów <code>B♭</code>, <strong>+3 krzyżyki</strong> dla <code>E♭</code> i <strong>+1 krzyżyk</strong> dla <code>F</code>.",
            cs: "<strong>Rychlé pravidlo pro předznamenání:</strong> Ke znějící tónině přičti u nástrojů in <code>B♭</code> <strong>+2 křížky</strong> (nebo o 2 ♭ méně), u nástrojů in <code>E♭</code> <strong>+3 křížky</strong> a u nástrojů in <code>F</code> <strong>+1 křížek</strong>.",
            tr: "<strong>Hızlı donanım kuralı:</strong> <code>Si♭</code> enstrümanlar için <strong>+2 diyez</strong> (veya 2 bemol çıkar), <code>Mi♭</code> için <strong>+3 diyez</strong>, <code>Fa</code> için <strong>+1 diyez</strong> ekle.",
            uk: "<strong>Швидке правило знаків:</strong> Для інструментів <code>B♭</code> додайте <strong>+2 дієзи</strong> (або приберіть 2 бемолі), для <code>E♭</code> — <strong>+3 дієзи</strong>, для <code>F</code> — <strong>+1 дієз</strong>.",
            ur: "<strong>تیز فارمولا:</strong> کنسرٹ کی میں <code dir=\"ltr\">B♭</code> سازوں کے لیے <strong>+2 شارپس</strong>، <code dir=\"ltr\">E♭</code> کے لیے <strong>+3 شارپس</strong> اور <code>F</code> کے لیے <strong>+1 شارپ</strong> جوڑیں۔",
            ar: "<strong>اختصار سريع لعلامات التحويل:</strong> أضف <strong>+2 دييز</strong> (أو انقص 2 بيمول) لآلات <code dir=\"ltr\">B♭</code>، و<strong>+3 دييز</strong> لآلات <code dir=\"ltr\">E♭</code>، و<strong>+1 دييز</strong> لآلات <code>F</code>.",
            sv: "<strong>Snabbknep för förtecken:</strong> Lägg till <strong>+2 kors</strong> (eller ta bort 2 b) för <code>B♭</code>-instrument, <strong>+3 kors</strong> för <code>E♭</code>-instrument och <strong>+1 kors</strong> för <code>F</code>-instrument.",
            el: "<strong>Γρήγορος κανόνας για τον οπλισμό:</strong> πρόσθεσε <strong>+2 διέσεις</strong> (ή αφαίρεσε 2 υφέσεις) για όργανα σε <code>Σι♭</code>, <strong>+3 διέσεις</strong> για όργανα σε <code>Μι♭</code> και <strong>+1 δίεση</strong> για όργανα σε <code>Φα</code>.",
            fi: "<strong>Pikasääntö etumerkintään:</strong> <code>B</code>-soittimille lisätään <strong>+2 ylennysmerkkiä</strong> (tai poistetaan 2 alennusmerkkiä), <code>Es</code>-soittimille <strong>+3 ylennysmerkkiä</strong> ja <code>F</code>-soittimille <strong>+1 ylennysmerkki</strong>.",
            pt: "<strong>Atalho para a armadura de clave:</strong> some <strong>+2 sustenidos</strong> (ou tire 2 bemóis) para instrumentos em <code>Si♭</code>, <strong>+3 sustenidos</strong> para instrumentos em <code>Mi♭</code> e <strong>+1 sustenido</strong> para instrumentos em <code>Fá</code>.",
            ja: "<strong>調号の早見：</strong><code>B♭</code>管は<strong>♯を2つ増やす</strong>（または♭を2つ減らす）、<code>E♭</code>管は<strong>♯を3つ増やす</strong>、<code>F</code>管は<strong>♯を1つ増やす</strong>。",
            ko: "<strong>조표를 빨리 구하는 법:</strong> 실음 조성에 <code>B♭</code> 악기는 <strong>올림표 2개</strong>를 더하고(또는 ♭ 2개를 빼고), <code>E♭</code> 악기는 <strong>올림표 3개</strong>, <code>F</code> 악기는 <strong>올림표 1개</strong>를 더하세요.",
            hu: "<strong>Gyors ökölszabály az előjegyzéshez:</strong> A hangzó hangnemhez <code>B</code>-hangszernél <strong>+2 keresztet</strong> (illetve 2 bével kevesebbet), <code>Esz</code>-hangszernél <strong>+3 keresztet</strong>, <code>F</code>-hangszernél <strong>+1 keresztet</strong> adj hozzá."
          }
        )}</li>
      </ul>
    </section>
  `;
}

// Eine Klick-Delegation für die ganze Ansicht (das Markup wird bei jeder Änderung neu gezeichnet)
function initTransposeEventListeners(container) {
  if (_transposeBound || !container) return;
  _transposeBound = true;

  container.addEventListener("click", (ev) => {
    const target = ev.target?.closest?.("button");
    if (!target || !container.contains(target)) return;
    const ts = getTransposeState();
    const inst = getTransposeInstrumentById(ts.instrumentId);
    const stopChords = () => { if (typeof stopNashvillePlayback === "function") stopNashvillePlayback(); };

    if (target.dataset.trMode) {
      const nextMode = target.dataset.trMode === "minor" ? "minor" : "major";
      if (ts.mode !== nextMode) {
        stopChords();
        ts.mode = nextMode;
        renderTransposeView();
      }
      return;
    }

    if (target.dataset.trInst) {
      if (ts.instrumentId !== target.dataset.trInst) {
        stopChords();
        ts.instrumentId = target.dataset.trInst;
        renderTransposeView();
      }
      return;
    }

    if (target.dataset.trKeySide) {
      const nextSide = target.dataset.trKeySide === "written" ? "written" : "concert";
      if (ts.keyInputSide !== nextSide) {
        ts.keyInputSide = nextSide;
        renderTransposeView();
      }
      return;
    }

    if (target.dataset.trKeyPc !== undefined) {
      const pickedPc = parseInt(target.dataset.trKeyPc, 10) || 0;
      const concertPc = ts.keyInputSide === "written" ? writtenToConcertPc(pickedPc, inst) : pickedPc;
      const idx = NNS_KEYS.findIndex(k => k.pc === concertPc);
      if (idx >= 0 && idx !== ts.concertKeyIdx) {
        stopChords();
        ts.concertKeyIdx = idx;
        renderTransposeView();
      }
      return;
    }

    if (target.dataset.trPlay) {
      const tok = target.dataset.trPlay;
      if (typeof playNnsSingleToken === "function") {
        playNnsSingleToken(tok, ts.concertKeyIdx, ts.mode, "data-tr-flash", tok, false, "transposeToolContent");
      }
      return;
    }

    if (target.dataset.trDir) {
      const nextDir = target.dataset.trDir === "written-to-concert" ? "written-to-concert" : "concert-to-written";
      if (ts.noteDirection !== nextDir) {
        ts.noteDirection = nextDir;
        renderTransposeView();
      }
      return;
    }

    if (target.dataset.trNotePc !== undefined) {
      const nextPc = parseInt(target.dataset.trNotePc, 10) || 0;
      ts.selectedNotePc = nextPc;
      const concertPc = ts.noteDirection === "concert-to-written" ? nextPc : writtenToConcertPc(nextPc, inst);
      playTransposeReferencePitch(concertPc, inst);
      renderTransposeView();
      return;
    }

    if (target.dataset.trHear) {
      const concertPc = ts.noteDirection === "concert-to-written"
        ? ts.selectedNotePc
        : writtenToConcertPc(ts.selectedNotePc, inst);
      playTransposeReferencePitch(concertPc, inst);
    }
  });
}

function openTransposeView(returnView = "tools") {
  state.transposeReturnView = returnView;
  if (typeof audioEngine !== "undefined" && typeof audioEngine.prefetchStem === "function") {
    audioEngine.prefetchStem("brass");
  }
  switchView("transpose");
}
