// =====================================================
// BRÜCKE WISSEN ↔ ÜBUNG (js/knowledge-bridge.js)
// =====================================================
// 1. „Warum klingt das so?“ nach einer falschen Antwort: Fenster #whySoundBackdrop stellt
//    gesuchte Antwort und eigene Wahl mit Wissenstexten & Hörbeispielen aus dem Wissens-Hub
//    gegenüber (Intervalle, Akkordtypen, Modi, Kadenz-Stufen). Die Übung bleibt dabei offen.
//    Karten für Umkehrungen, Rhythmus, Produktion und Solfège: js/why-sound.js
// 2. „Jetzt im Gehör trainieren ▶“ am Ende passender Wissensmodule & Artikel
//    (Werkzeuge nutzen die vorhandene Zeile „Direkt weiterüben“, Attribut data-train-ear-category).
"use strict";

// Wissensmodul → Übungskategorie (für „Jetzt im Gehör trainieren“)
const KNOWLEDGE_REF_TRAIN_CATEGORY = {
  intervals: "interval",
  chords: "chords",
  cadences: "cadence",
  solfege: "solfege",
  modes: "modes",
  melody: "melody",
  counterpoint: "interval",
  rhythm: "rhythm",
  "rhythm-instruments": "rhythm",
  notation: "notation",
  "notation-symbols": "notation",
  tablature: { category: "notation", sectionId: "tab-read" },
  vocals: "warmup",
  "sing-and-play": "warmup",
  intonation: { category: "interval", sectionId: "intonation" },
  production: "production",
  strings: { category: "interval", sectionId: "intonation" },
  woodwinds: "melody",
  brass: "interval",
  keyboards: "chords",
  plucked: "chords",
  electronic: "production",
  ensembles: "production"
};

// Artikel → Übungskategorie
const KNOWLEDGE_ARTICLE_TRAIN_CATEGORY = {
  "art-why-ear-training": "interval",
  "art-review-mistakes": "interval",
  "art-talking-about-music": "cadence",
  "art-music-history": "melody",
  "art-musical-genres": "melody",
  "art-mnemonics": "notation",
  "art-world-music-cultures": "modes",
  "art-earworms": "melody",
  "art-musical-form": "melody",
  "art-4chords": "cadence",
  "art-major-mood": "cadence",
  "art-piano-comping": { category: "chords", sectionId: "chord-inversions" },
  "art-jazz-voicings": { category: "chords", sectionId: "jazz-voicings" },
  "art-jazz-progressions": { category: "cadence", sectionId: "jazz-progressions" },
  "art-jazz-phrasing": { category: "melody", sectionId: "jazz-phrases" },
  "art-minor-plagal": "cadence",
  "art-enharmonics": "notation",
  "art-nashville-number-system": "cadence",
  "art-gravity": "solfege",
  "art-functional": "solfege",
  "art-kodaly-method": "solfege",
  "art-finding-key": "solfege",
  "art-matching-pitch": { category: "solfege", sectionId: "sing-degree" },
  "art-physics-waves": "interval",
  "art-missing-fundamental": { category: "production", sectionId: "prod-tone" },
  "art-shepard": { category: "production", sectionId: "prod-tone" },
  "art-song-tricks": "interval",
  "art-song-intervals": { category: "interval", sectionId: "interval-melodic" },
  "art-hearing-the-band": { category: "production", sectionId: "prod-soundstage" },
  "art-downbeat": { category: "rhythm", sectionId: "rhythm-meter" },
  "art-temperament": "interval",
  "art-modes-colors": "modes",
  "art-frequency-words": "production",
  "art-check-tabs": { category: "notation", sectionId: "tab-read" }
};

// Akkordtyp einer Kadenz-Stufe → Eintrag im Akkord-Lexikon
const WHY_SOUND_DEGREE_CHORD_TYPE = {
  maj: "maj", min: "min", dom7: "7", maj7: "maj7", sus4: "sus4", dim: "dim", m7b5: "m7b5", m7: "m7"
};

let _whySoundContext = null;

function isTrainEarTargetAvailable(categoryKey, sectionId = null) {
  if (!categoryKey) return false;
  if (typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled()) {
    if (typeof EXPLORER_MODE_POLICY !== "undefined"
      && EXPLORER_MODE_POLICY.hiddenCategories.includes(categoryKey)) {
      return false;
    }
    if (sectionId && typeof EXERCISE_MODE_REGISTRY !== "undefined"
      && Object.prototype.hasOwnProperty.call(EXERCISE_MODE_REGISTRY, sectionId)
      && EXERCISE_MODE_REGISTRY[sectionId]?.explorerMaxLevel === null) {
      return false;
    }
  }
  return true;
}

// ---------- 1. „WARUM KLINGT DAS SO?“ ----------

/** Welche Wissens-Art passt zur Übung? null = kein Vergleich auf Element-Ebene vorhanden. */
function getWhySoundKind(ex) {
  const type = ex?.type || "";
  if (type.startsWith("interval-") && type !== "interval-chords") return "interval";
  if (typeof isChordQualityMode === "function" && isChordQualityMode(type)) return "chord";
  // „Typ + Stellung“: Vergleich der Akkordtypen, bei richtigem Typ der Stellungen (getWhySoundPick)
  if (type === "chord-type-inversion" || type === "jazz-voicings") return "chord";
  if (type.startsWith("modes-")) return "mode";
  if (type === "cadence") return "cadence";
  if (type === "cadence-ending") return "cadence-ending";
  if (type === "chord-inversions") return "inversion";
  if (type === "rhythm-meter") return "meter";
  if (type === "rhythm-groove") return "groove";
  if (type === "rhythm-dictation") return "cell";
  if (type === "prod-tone" || type === "prod-eq-noise") return "frequency";
  if (type === "prod-soundstage") return "pan";
  if (type === "prod-eq-mix") return "studio-eq";
  if (type === "prod-balance") return "studio-balance";
  if (type === "prod-reverb") return "studio-reverb";
  if (type === "prod-comp") return "studio-comp";
  if (type === "solfege") return "solfege";
  return null;
}

/** Letzte falsche Antwort als { kind, targetKey, chosenKey }, null ohne sinnvollen Vergleich. */
function getWhySoundPick(ex) {
  const kind = getWhySoundKind(ex);
  if (!kind) return null;
  const targetKey = ex.whySoundPick ? ex.whySoundPick.targetKey : ex.targetItem?.key;
  const chosenKey = ex.whySoundPick ? ex.whySoundPick.chosenKey : state.wrongAnswerData?.chosen?.key;
  if (!targetKey || !chosenKey || targetKey === chosenKey) return null;
  if (ex.type === "chord-type-inversion") {
    // Typ richtig, Stellung falsch: dann erklärt der Basston den Unterschied, nicht die Akkordfarbe
    const target = parseChordTypeInversionKey(targetKey);
    const chosen = parseChordTypeInversionKey(chosenKey);
    if (!target || !chosen) return null;
    if (target.chordKey === chosen.chordKey) {
      return { kind: "inversion", targetKey: target.inversionKey, chosenKey: chosen.inversionKey };
    }
  }
  return { kind, targetKey, chosenKey };
}

/** Schlüssel des Wissens-Elements zu einer Antwort (bei „Typ + Stellung“ nur der Akkordtyp). */
function getWhySoundElementKey(ex, key) {
  if (ex?.type === "chord-type-inversion" && typeof parseChordTypeInversionKey === "function") {
    return parseChordTypeInversionKey(key)?.chordKey || null;
  }
  return key || null;
}

function getWhySoundCategory(kind) {
  return {
    interval: "interval", chord: "chords", mode: "modes", cadence: "cadence", "cadence-ending": "cadence",
    inversion: "chords", meter: "rhythm", groove: "rhythm", cell: "rhythm", frequency: "production", pan: "production", "studio-eq": "production", "studio-balance": "production", "studio-reverb": "production", "studio-comp": "production", solfege: "solfege"
  }[kind] || null;
}

function getWhySoundPlayLabel() {
  return tr("▶ Anhören", "▶ Listen", {
    fr: "▶ Écouter", es: "▶ Escuchar", it: "▶ Ascolta", nl: "▶ Luisteren", da: "▶ Lyt", no: "▶ Lytt", pl: "▶ Posłuchaj", cs: "▶ Poslechnout",
    tr: "▶ Dinle", uk: "▶ Прослухати", ur: "▶ سنیں", ar: "▶ استمع", sv: "▶ Lyssna", el: "▶ Άκου", fi: "▶ Kuuntele", pt: "▶ Ouvir", ja: "▶ 聴く", ko: "▶ 듣기", hu: "▶ Meghallgatás"
  });
}

/** Eigene Sätze, wo die Beschreibung aus dem Wissen nicht passt: enge Zusammenklänge (dort geht es um Melodien) und Dezimen. */
function getWhySoundIntervalText(key, isHarm) {
  if (isHarm && key === "m2") return tr("Zwei direkt benachbarte Töne: Sie reiben sich stark und klingen rau.", "Two notes right next to each other: they rub hard and sound rough.");
  if (isHarm && key === "M2") return tr("Zwei dicht benachbarte Töne, die hörbar reiben, aber weicher als die kleine Sekunde.", "Two close neighbors that audibly rub, though more gently than a minor second.");
  if (key === "m10" || key === "M10") return tr("Eine Oktave plus eine Terz: weich wie die Terz, nur weiter.", "An octave plus a third: soft like the third, just wider.");
  return "";
}

function buildWhySoundIntervalCard(key, ex) {
  const list = typeof getLocalizedIntervalEncyclopedia === "function" ? getLocalizedIntervalEncyclopedia() : [];
  const item = list.find(it => it.key === key);
  const def = typeof getLocalizedIntervalDef === "function" ? getLocalizedIntervalDef(key) : null;
  if (!item && !def) return null;
  const semis = Number.isFinite(item?.semitones) ? item.semitones : def?.semitones;
  const isDown = ex.type === "interval-melodic-down";
  const isHarm = ex.type === "interval-harmonic" || ex.type === "interval-drone";
  const playAttr = isHarm ? "data-play-int-harm" : (isDown ? "data-play-int-desc" : "data-play-int-asc");
  const songs = isDown ? item?.songsDesc : item?.songsAsc;
  const lines = [];
  const text = getWhySoundIntervalText(key, isHarm) || item?.mood;
  if (text) lines.push(`<p class="why-sound-char">${escapeHtml(text)}</p>`);
  if (songs && !isHarm) {
    lines.push(`<p class="why-sound-meta"><strong>${tr("Eselsbrücke:", "Mnemonic:", {
      fr: "Moyen mnémotechnique :", es: "Truco para recordar:", it: "Promemoria:", nl: "Ezelsbruggetje:", da: "Huskeregel:", no: "Huskeregel:", pl: "Skojarzenie:", cs: "Pomůcka:",
      tr: "Akılda tutma ipucu:", uk: "Підказка:", ur: "یاد رکھنے کا طریقہ:", ar: "طريقة للتذكر:", sv: "Minnesregel:", el: "Μνημονικό:", fi: "Muistisääntö:", pt: "Para lembrar:", ja: "覚え方：", ko: "외우는 법:", hu: "Emlékeztető:"
    })}</strong> ${escapeHtml(songs)}</p>`);
  }
  // Zusammenklang: das Schwingungsverhältnis erklärt, warum es rein oder reibend klingt
  if (isHarm && item?.ratio) {
    lines.push(`<p class="why-sound-meta"><strong>${tr("Frequenzverhältnis:", "Frequency ratio:", {
      fr: "Rapport de fréquences :", es: "Relación de frecuencias:", it: "Rapporto di frequenza:", nl: "Frequentieverhouding:", da: "Frekvensforhold:", no: "Frekvensforhold:", pl: "Stosunek częstotliwości:", cs: "Poměr frekvencí:",
      tr: "Frekans oranı:", uk: "Співвідношення частот:", ur: "فریکوئنسی کا تناسب:", ar: "نسبة التردد:", sv: "Frekvensförhållande:", el: "Λόγος συχνοτήτων:", fi: "Taajuussuhde:", pt: "Proporção de frequências:", ja: "周波数比：", ko: "주파수 비율:", hu: "Frekvenciaarány:"
    })}</strong> <span dir="ltr">${escapeHtml(item.ratio)}</span></p>`);
  }
  return {
    title: `${escapeHtml(def?.symbol || item?.symbol || key)} · ${escapeHtml(item?.name || def?.label || key)}`,
    body: lines.join(""),
    play: Number.isFinite(semis) ? `<button type="button" class="btn-tool" ${playAttr}="${semis}">${getWhySoundPlayLabel()}</button>` : "",
    semitones: semis
  };
}

function buildWhySoundChordCard(key, ex, overrides = {}) {
  const list = typeof getLocalizedChordsEncyclopedia === "function" ? getLocalizedChordsEncyclopedia() : [];
  const item = list.find(it => it.id === key);
  const def = typeof getLocalizedChordDef === "function" ? getLocalizedChordDef(key) : null;
  if (!item && !def) return null;
  const voicing = ex.type === "jazz-voicings" ? ex.voicings?.find(v => v.key === key) : null;
  const offsets = voicing ? voicing.tones.map(t => t.midi - voicing.rootMidi) : item?.offsets || def?.offsets || [];
  const lines = [];
  if (voicing) {
    const notes = voicing.tones.map(tone => jazzToneName(voicing, tone));
    const roles = voicing.tones.map(tone => jazzToneRole(tone.degree));
    lines.push(`<p class="why-sound-char" dir="ltr">${escapeHtml(notes.join(" · "))}</p>`);
    lines.push(`<p class="why-sound-meta">${escapeHtml(roles.join(" · "))}</p>`);
  } else if (overrides.text || item?.character) lines.push(`<p class="why-sound-char">${escapeHtml(overrides.text || item.character)}</p>`);
  const structure = item?.structure || "";
  const formula = item?.formula || "";
  if (!voicing && (structure || formula)) {
    lines.push(`<p class="why-sound-meta"><strong>${tr("Aufbau:", "Structure:", {
      fr: "Structure :", es: "Estructura:", it: "Struttura:", nl: "Opbouw:", da: "Opbygning:", no: "Oppbygning:", pl: "Budowa:", cs: "Stavba:",
      tr: "Yapı:", uk: "Будова:", ur: "ساخت:", ar: "البنية:", sv: "Uppbyggnad:", el: "Δομή:", fi: "Rakenne:", pt: "Estrutura:", ja: "構造：", ko: "구조:", hu: "Felépítés:"
    })}</strong> <span dir="ltr">${escapeHtml(formula)}</span>${structure ? ` · ${escapeHtml(structure)}` : ""}</p>`);
  }
  const playMode = voicing ? "exact" : ex.type === "chord-arp-up" ? "arp-up" : (ex.type === "chord-arp-down" ? "arp-down" : "block");
  const rootMidi = voicing ? voicing.rootMidi : Number.isFinite(overrides.rootMidi) ? overrides.rootMidi : 60;
  const bassAttr = voicing ? String(rootMidi) : playMode === "block" ? String(overrides.bassMidi ?? rootMidi - 12) : "none";
  return {
    title: escapeHtml(voicing ? getChordRootKeyDisplayName(voicing.rootKey) + def.symbol : overrides.title || item?.name || def?.label || key),
    body: lines.join(""),
    play: offsets.length
      ? `<button type="button" class="btn-tool" data-play-chord-offsets="${offsets.join(",")}" data-chord-root="${rootMidi}" data-chord-bass="${bassAttr}" data-chord-play-mode="${playMode}">${getWhySoundPlayLabel()}</button>`
      : ""
  };
}

function buildWhySoundModeCard(key, ex) {
  const list = typeof getLocalizedModesEncyclopedia === "function" ? getLocalizedModesEncyclopedia() : [];
  const item = list.find(it => it.id === key);
  const def = typeof getLocalizedModeDef === "function" ? getLocalizedModeDef(key) : null;
  if (!item && !def) return null;
  const lines = [];
  if (item?.brightness) lines.push(`<p class="why-sound-char">${escapeHtml(item.brightness)}</p>`);
  if (item?.charNote) {
    lines.push(`<p class="why-sound-meta"><strong>${tr("Charakterton:", "Character note:", {
      fr: "Note caractéristique :", es: "Nota característica:", it: "Nota caratteristica:", nl: "Karaktertoon:", da: "Karaktertone:", no: "Karaktertone:", pl: "Dźwięk charakterystyczny:", cs: "Charakteristický tón:",
      tr: "Karakter notası:", uk: "Характерний тон:", ur: "خاص سُر:", ar: "النغمة المميزة:", sv: "Karaktärston:", el: "Χαρακτηριστική νότα:", fi: "Tunnussävel:", pt: "Nota característica:", ja: "特性音：", ko: "특징음:", hu: "Karakterhang:"
    })}</strong> ${escapeHtml(item.charNote)}</p>`);
  }
  if (item?.formula) lines.push(`<p class="why-sound-meta" dir="ltr">${escapeHtml(item.formula)}</p>`);
  const playAttr = ex.type === "modes-char" ? "data-play-mode-turn"
    : (ex.type === "modes-cadence" && item?.vampChords?.length ? "data-play-mode-vamp" : "data-play-mode-scale");
  const canPlay = playAttr === "data-play-mode-turn" ? Boolean(typeof MODES_TRAINING_DATA !== "undefined" && MODES_TRAINING_DATA[key]) : Boolean(item);
  return {
    title: escapeHtml(item?.name || def?.label || key),
    body: lines.join(""),
    play: canPlay ? `<button type="button" class="btn-tool" ${playAttr}="${escapeHtml(key)}">${getWhySoundPlayLabel()}</button>` : ""
  };
}

/** Was der Akkord in der Tonart tut. Umkehrungen haben nur dann einen eigenen Satz, wenn der Basston daran etwas ändert. */
function getCadenceDegreeWhyText(key) {
  switch (key) {
    case "I": case "i":
      return tr("Das Zuhause der Tonart: Hier kommt die Spannung zur Ruhe.",
        "The home of the key: this is where tension comes to rest.");
    case "I6": case "i6":
      return tr("Klingt nach Tonika, aber leichter als in der Grundstellung, und will eher weiter.",
        "Sounds like the tonic, but lighter than in root position and more eager to move on.");
    case "I64": case "i64":
      return tr("Enthält die Töne der Tonika, ruht aber nicht: Er löst sich erst in der Dominante.",
        "Contains the notes of the tonic but does not rest: it only resolves into the dominant.");
    case "ii": case "ii6": case "ii65": case "iio": case "iio6": case "ii7b5": case "ii7b5_65":
      return tr("Vertritt die Subdominante und bereitet die Dominante vor.",
        "Stands in for the subdominant and prepares the dominant.");
    case "iii":
      return tr("Teilt zwei Töne mit der Tonika und zwei mit der Dominante: kein richtiges Ankommen, aber auch kaum Zug.",
        "Shares two notes with the tonic and two with the dominant: not a full arrival, but hardly any pull either.");
    case "III":
      return tr("Die Tonika der parallelen Durtonart: ein heller Ruhepunkt in Moll.",
        "The tonic of the relative major: a bright resting point within minor.");
    case "IV": case "iv":
      return tr("Führt von der Tonika weg: weiter zur Dominante oder sanft zurück nach Hause.",
        "Leads away from the tonic: on to the dominant or gently back home.");
    case "V":
      return tr("Drängt zur Tonika: Die Terz des Akkords ist der Leitton, einen Halbton unter dem Grundton der Tonart.",
        "Pushes toward the tonic: the third of the chord is the leading tone, a semitone below the root of the key.");
    case "V7":
      return tr("Drängt besonders stark zur Tonika: Terz und Septime bilden einen Tritonus, der sich auflösen will.",
        "Pushes especially hard toward the tonic: its third and seventh form a tritone that wants to resolve.");
    case "V6": case "V65":
      return tr("Der Basston zieht einen Halbton aufwärts in die Tonika.",
        "The bass note pulls up a semitone into the tonic.");
    case "v":
      return tr("Eine Dominante ohne Leitton. Sie zieht deshalb nur schwach zur Tonika.",
        "A dominant without a leading tone, so it pulls only weakly toward the tonic.");
    case "vi": case "VI":
      return tr("Teilt zwei Töne mit der Tonika und vertritt sie oft, zum Beispiel im Trugschluss.",
        "Shares two notes with the tonic and often takes its place, for example in a deceptive cadence.");
    case "VII":
      return tr("Die Dominante der parallelen Durtonart. Ohne Leitton führt sie nur weich zur Moll-Tonika.",
        "The dominant of the relative major. Without a leading tone, it leads only gently to the minor tonic.");
    case "V/V":
      return tr("Die Dominante der Dominante: Sie drängt zur Dominante wie diese zur Tonika.",
        "The dominant of the dominant: it pushes toward the dominant the way the dominant pushes toward the tonic.");
    case "bII7":
      return tr("Teilt mit dem Dominantseptakkord den Tritonus und rutscht einen Halbton abwärts in die Tonika.",
        "Shares its tritone with the dominant seventh chord and slides down a semitone into the tonic.");
    case "N6":
      return tr("Dunkel und gespannt: Der Neapolitaner vertritt die Subdominante und drängt zur Dominante.",
        "Dark and tense: the Neapolitan stands in for the subdominant and pushes toward the dominant.");
    default:
      return "";
  }
}

function buildWhySoundCadenceCard(key, ex) {
  const def = typeof getLocalizedDegreeDef === "function" ? getLocalizedDegreeDef(key) : null;
  if (!def) return null;
  const tonicMidi = HARMONIC_DATA?.roots?.[state.currentKey]?.midi ?? 60;
  // Akkord in der aktuellen Tonart, mittlere Lage, mit dem Basston der Stufe (Neapolitaner: Terz im Bass)
  let rootMidi = tonicMidi + (def.semitones || 0);
  while (rootMidi > 67) rootMidi -= 12;
  while (rootMidi < 55) rootMidi += 12;
  const bassMidi = rootMidi - 12 + normalizePitchClass(def.bassOffset - def.semitones);
  const chordKey = WHY_SOUND_DEGREE_CHORD_TYPE[def.type] || "maj";
  // Funktionssymbol-Anzeige: Stufe in Klammern dazu, damit beide Schreibweisen verbunden bleiben
  const symbol = def.romanNumeral && def.romanNumeral !== def.roman ? `${def.roman} (${def.romanNumeral})` : (def.roman || key);
  const title = `${symbol} · ${def.label || ""}`;
  const card = buildWhySoundChordCard(chordKey, { type: "interval-chords" }, { rootMidi, bassMidi, title, text: getCadenceDegreeWhyText(key) });
  if (!card) return null;
  // Umkehrungen (B6): welcher Akkordton im Bass liegt, entscheidet über den Klang („Terz im Bass“)
  if (Array.isArray(HARMONIC_DATA.degrees[key]?.upper)) {
    card.body = `<p class="why-sound-meta"><strong>${escapeHtml(def.short || "")}</strong></p>${card.body}`;
    if (ex?.voiceLed && Number.isInteger(ex.targetIndex) && Array.isArray(ex.bars)) {
      // Hörbeispiel im Satz der Aufgabe (geführter Bass) statt Grundstellung
      card.play = `<button type="button" class="btn-tool" data-play-cadence-degree="${escapeHtml(key)}">${getWhySoundPlayLabel()}</button>`;
    }
  }
  return card;
}

/** Warum klingt dieser Schluss so? Merkmal des letzten Akkordpaars (B6, Schlussarten) */
function getCadenceEndingWhyText(endingKey) {
  switch (endingKey) {
    case "authentic":
      return tr("Die Dominante (V, oft mit Septime) löst sich in die Tonika auf: Der Leitton steigt zum Grundton, der Bass springt vom fünften zum ersten Ton der Tonart. Die Phrase ist angekommen – wie ein Punkt am Satzende.",
        "The dominant (V, often with a seventh) resolves to the tonic: the leading tone rises to the root and the bass leaps from the fifth to the first note of the key. The phrase has arrived – like a period.");
    case "half":
      return tr("Die Phrase bleibt auf der Dominante (V) stehen. Das klingt offen und fragend – wie ein Komma oder Doppelpunkt: Da kommt noch etwas.",
        "The phrase stops on the dominant (V). It sounds open and questioning – like a comma or colon: more is coming.");
    case "deceptive":
      return tr("Die Dominante weckt die Erwartung der Tonika, biegt aber auf die sechste Stufe ab (vi in Dur, VI in Moll). Der Bass steigt nur einen Schritt – die Musik geht überraschend weiter.",
        "The dominant sets up the tonic but swerves to the sixth degree (vi in major, VI in minor). The bass only rises a step – the music surprisingly carries on.");
    case "plagal":
      return tr("Die Subdominante (IV bzw. iv) geht direkt zur Tonika – ohne Leitton. Das klingt weich und ruhig, wie das „Amen“ am Ende eines Chorals.",
        "The subdominant (IV or iv) moves straight to the tonic – without a leading tone. It sounds soft and calm, like the “Amen” at the end of a hymn.");
    default:
      return "";
  }
}

function buildWhySoundCadenceEndingCard(key, ex) {
  const def = typeof getLocalizedCadenceEndingDef === "function" ? getLocalizedCadenceEndingDef(key, ex?.tonality) : null;
  if (!def) return null;
  const text = getCadenceEndingWhyText(key);
  // Trenner und Formel per geschütztem Leerzeichen an das letzte Wort der Bezeichnung binden: Die kurze Formel
  // („… → V“) rutscht so nur als Ganzes mit diesem Wort in die nächste Zeile und keine Zeile beginnt mit „…“.
  const formula = String(def.formula || "").replace(/ /g, "\u00a0");
  return {
    title: `${escapeHtml(def.label)}\u00a0·\u00a0<span dir="ltr">${escapeHtml(formula)}</span>`,
    body: text ? `<p class="why-sound-char">${escapeHtml(text)}</p>` : "",
    play: `<button type="button" class="btn-tool" data-play-cadence-ending="${escapeHtml(key)}">${getWhySoundPlayLabel()}</button>`
  };
}

/** Hörbeispiele der „Warum?“-Karten für Kadenz-Umkehrungen und Schlussarten (im Satz der Aufgabe) */
function bindWhySoundCadenceButtons(rootEl, ex) {
  if (!rootEl || !ex) return;
  rootEl.querySelectorAll("[data-play-cadence-ending]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      audioEngine.stopPlayback();
      const bars = typeof buildCadenceEndingCompareBars === "function"
        ? buildCadenceEndingCompareBars(ex, btn.dataset.playCadenceEnding)
        : null;
      if (bars) playCadenceBarsOnce(bars, { playbackId: audioEngine.playbackId });
    });
  });
  rootEl.querySelectorAll("[data-play-cadence-degree]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      audioEngine.stopPlayback();
      const keys = ex.bars.map(b => b.key);
      keys[ex.targetIndex] = btn.dataset.playCadenceDegree;
      const rootMidi = ex.rootMidi || HARMONIC_DATA.roots[state.currentKey]?.midi || 60;
      const voiced = voiceCadenceProgression(keys, rootMidi)[ex.targetIndex];
      if (voiced) audioEngine.playStep(voiced.notes, 1.2, voiced.bass, "cadence");
    });
  });
}

function buildWhySoundCard(kind, rawKey, ex) {
  const key = kind === "chord" ? getWhySoundElementKey(ex, rawKey) : rawKey;
  if (!key) return null;
  if (kind === "interval") return buildWhySoundIntervalCard(key, ex);
  if (kind === "chord") {
    const card = buildWhySoundChordCard(key, ex);
    const combo = card && ex.type === "chord-type-inversion" ? getChordTypeInversionChoiceItem(rawKey) : null;
    // „Typ + Stellung“: Stellung nennen und den Akkord genau so spielen
    return combo
      ? { ...card, body: `${card.body}<p class="why-sound-meta">${escapeHtml(combo.inversionLabel)}</p>`, play: "", hasExample: true }
      : card;
  }
  if (kind === "mode") return buildWhySoundModeCard(key, ex);
  if (kind === "cadence") return buildWhySoundCadenceCard(key, ex);
  if (kind === "cadence-ending") return buildWhySoundCadenceEndingCard(key, ex);
  if (kind === "inversion") return buildWhySoundInversionCard(key, ex);
  if (kind === "meter") return buildWhySoundMeterCard(key);
  if (kind === "groove") return buildWhySoundGrooveCard(key, ex);
  if (kind === "cell") return buildWhySoundCellCard(key, ex);
  if (kind === "frequency") return buildWhySoundFrequencyCard(key);
  if (kind === "pan") return buildWhySoundPanCard(key, ex);
  if (kind === "studio-eq") return buildWhySoundStudioEqCard(key, ex);
  if (kind === "studio-balance") return buildWhySoundStudioBalanceCard(key, ex);
  if (kind === "studio-reverb") return buildWhySoundStudioReverbCard(key, ex);
  if (kind === "studio-comp") return buildWhySoundStudioCompCard(key, ex);
  if (kind === "solfege") return buildWhySoundSolfegeCard(key, ex);
  return null;
}

/** Gibt es zur aktuellen falschen Antwort einen Vergleich? (Knopf „Warum?“ nur dann zeigen) */
function canShowWhySound(ex) {
  if (!ex || state?.exam?.active || isPathCheckActive() || state?.listenOnly?.active) return false;
  return Boolean(getWhySoundPick(ex));
}

function syncWhySoundButton(ex) {
  const canShow = canShowWhySound(ex);
  document.getElementById("btnWhySound")?.classList.toggle("hidden", !canShow);
  // Übungen ohne Hörpaar-Karte: derselbe Knopf in der Referenz-Zeile
  document.getElementById("whySoundRefBtn")?.classList.toggle("hidden", !canShow || !ex.whySoundPick);
}

function renderWhySoundCardHtml(card, role) {
  const isTarget = role === "target";
  const tag = isTarget
    ? tr("Gesucht", "Target", { fr: "Recherché", es: "Buscado", it: "Cercato", nl: "Gezocht", da: "Facit", no: "Fasit", pl: "Szukane", cs: "Hledá se", tr: "Aranan", uk: "Шукане", ur: "مطلوب", ar: "المطلوب", sv: "Rätt svar", el: "Ζητείται", fi: "Haettu", pt: "Pergunta", ja: "正解", ko: "문제", hu: "Keresett" })
    : tr("Deine Wahl", "Your pick", { fr: "Ton choix", es: "Tu elección", it: "La tua scelta", nl: "Jouw keuze", da: "Dit valg", no: "Ditt valg", pl: "Twój wybór", cs: "Tvoje volba", tr: "Senin seçimin", uk: "Твій вибір", ur: "آپ کا انتخاب", ar: "اختيارك", sv: "Ditt val", el: "Η επιλογή σου", fi: "Valintasi", pt: "Sua escolha", ja: "選んだ答え", ko: "고른 답", hu: "A te választásod" });
  const play = card.hasExample
    ? `<button type="button" class="btn-tool" data-why-sound-play="${role}">${getWhySoundPlayLabel()}</button>`
    : card.play;
  return `
    <article class="why-sound-card ${isTarget ? "is-target" : "is-chosen"}">
      <span class="why-sound-tag">${tag}</span>
      <h4 class="why-sound-title">${card.title}</h4>
      ${card.body}
      ${play ? `<div class="why-sound-play">${play}</div>` : ""}
    </article>`;
}

function formatWhySoundSemitoneDiff(n) {
  return n === 1
    ? tr("Unterschied: nur 1 Halbton – genau hinhören lohnt sich.", "Difference: just 1 semitone – worth a careful listen.", {
        fr: "Différence : seulement 1 demi-ton – écoute attentivement.", es: "Diferencia: solo 1 semitono; escucha con atención.",
        it: "Differenza: solo 1 semitono – ascolta con attenzione.", nl: "Verschil: maar 1 halve toon – goed luisteren loont.", da: "Forskel: kun 1 halvtone – det lønner sig at lytte nøje.", no: "Forskjell: bare 1 halvtone – det lønner seg å lytte nøye.", pl: "Różnica: tylko 1 półton – warto wsłuchać się uważnie.", cs: "Rozdíl: jen 1 půltón – vyplatí se poslouchat pozorně.",
        tr: "Fark: yalnızca 1 yarım ses – dikkatle dinlemeye değer.", uk: "Різниця: лише 1 півтон – варто уважно прислухатися.",
        ur: "فرق: صرف 1 نیم سُر – غور سے سننا فائدہ مند ہے۔", ar: "الفرق: نصف نغمة واحدة فقط – يستحق الإصغاء بعناية.", sv: "Skillnad: bara 1 halvton – lyssna extra noga.", el: "Διαφορά: μόνο 1 ημιτόνιο, αξίζει μια προσεκτική ακρόαση.", fi: "Ero: vain 1 puolisävelaskel – kannattaa kuunnella tarkasti.", pt: "Diferença: só 1 semitom. Vale a pena ouvir com atenção.", ja: "違いは半音1つだけ。よく聴き比べてみましょう。", ko: "차이는 반음 하나뿐이에요. 귀 기울여 들을 만해요.", hu: "Különbség: csak 1 félhang – érdemes nagyon figyelni."
      })
    : tf("Unterschied: {n} Halbtöne.", "Difference: {n} semitones.", { n }, {
        fr: "Différence : {n} demi-tons.", es: "Diferencia: {n} semitonos.", it: "Differenza: {n} semitoni.", nl: "Verschil: {n} halve tonen.", da: "Forskel: {n} halvtoner.", no: "Forskjell: {n} halvtoner.",
        pl: "Różnica: {n} {n|półton|półtony|półtonów}.",
        cs: "Rozdíl v půltónech: {n}.", tr: "Fark: {n} yarım ses.", uk: "Різниця: {n} {n|півтон|півтони|півтонів}.",
        ur: "فرق: {n} نیم سُر۔", ar: "الفرق: {n|نصف نغمة|نصفا نغمة|# أنصاف نغمات|# نصف نغمة}.", sv: "Skillnad: {n} halvtoner.", el: "Διαφορά: {n} ημιτόνια.", fi: "Ero: {n} puolisävelaskelta.", pt: "Diferença: {n} semitons.", ja: "違いは半音{n}つ。", ko: "차이: 반음 {n}개.", hu: "Különbség: {n} félhang."
      });
}

function openWhySoundModal() {
  const ex = state.currentExercise;
  if (!canShowWhySound(ex)) return;
  if (typeof isKnowledgeBaseLoaded === "function" && !isKnowledgeBaseLoaded() && typeof ensureKnowledgeLanguageLoaded === "function") {
    const reqEx = ex;
    ensureKnowledgeLanguageLoaded(state?.settings?.language || "de", () => {
      if (state.currentView === "exercise" && state.currentExercise === reqEx) {
        openWhySoundModal();
      }
    });
    return;
  }
  const { kind, targetKey, chosenKey } = getWhySoundPick(ex);
  const pairBtn = document.getElementById("whySoundPairBtn");
  if (pairBtn) {
    pairBtn.textContent = tr("Nur diese beiden üben", "Practice just these two");
    pairBtn.classList.toggle("hidden", !canPracticeAnswerPair(ex, [targetKey, chosenKey]));
  }
  const targetCard = buildWhySoundCard(kind, targetKey, ex);
  const chosenCard = buildWhySoundCard(kind, chosenKey, ex);
  if (!targetCard || !chosenCard) return;

  // Läuft die Aufgabe noch in Schleife, überlagert sie sonst die Hörbeispiele
  if (state.isPlaying) stopPlayback(WRONG_COMPARE_STOP_OPTIONS);
  _whySoundContext = { kind, category: getWhySoundCategory(kind), article: ex.type === "jazz-voicings" ? "art-jazz-voicings" : null };

  const cardsEl = document.getElementById("whySoundCards");
  if (cardsEl) {
    cardsEl.innerHTML = renderWhySoundCardHtml(targetCard, "target") + renderWhySoundCardHtml(chosenCard, "chosen");
    if (typeof bindKnowledgeAudioButtons === "function") {
      bindKnowledgeAudioButtons(cardsEl);
    } else if (cardsEl.querySelector("[data-k-audio]") && typeof ensureLazyModuleLoaded === "function") {
      ensureLazyModuleLoaded("knowledge-ui").then((ok) => {
        if (ok && cardsEl.isConnected && typeof bindKnowledgeAudioButtons === "function") {
          bindKnowledgeAudioButtons(cardsEl);
        }
      });
    }
    bindWhySoundCadenceButtons(cardsEl, ex);
    cardsEl.querySelectorAll("[data-why-sound-play]").forEach(btn => {
      btn.addEventListener("click", () => playWhySoundExample(kind, ex, btn.dataset.whySoundPlay === "target" ? targetKey : chosenKey));
    });
  }

  const diffEl = document.getElementById("whySoundDiff");
  if (diffEl) {
    const diffText = Number.isFinite(targetCard.semitones) && Number.isFinite(chosenCard.semitones)
      ? formatWhySoundSemitoneDiff(Math.abs(targetCard.semitones - chosenCard.semitones))
      : getWhySoundDiffText(kind, ex, targetKey, chosenKey);
    diffEl.textContent = diffText;
    diffEl.classList.toggle("hidden", !diffText);
  }

  // Kapitel-Link: nicht in der Tagesrunde (Verlassen der Übung würde sie beenden)
  const chapterBtn = document.getElementById("whySoundChapterBtn");
  const refInfo = typeof getCategoryKnowledgeRefInfo === "function" ? getCategoryKnowledgeRefInfo(_whySoundContext.category) : null;
  if (chapterBtn) {
    const showChapter = Boolean(refInfo) && !state.dailyRound?.active && !state.practiceMix?.active;
    chapterBtn.classList.toggle("hidden", !showChapter);
    // Lange Beschriftungen brechen um, der Pfeil am Ende bleibt dabei beim letzten Wort
    if (refInfo) chapterBtn.textContent = (_whySoundContext.article ? tr("Jazz-Voicings verstehen", "Explore jazz voicings") : refInfo.openLabel).replace(/ ([→←])$/, "\u00a0$1");
  }

  if (typeof setModalVisibility === "function") setModalVisibility("whySound");
}

function closeWhySoundModal() {
  if (typeof getOpenModalName === "function" && getOpenModalName() === "whySound") {
    audioEngine?.stopPlayback?.();
    setModalVisibility(null);
  }
}

function openWhySoundChapter() {
  const category = _whySoundContext?.category;
  const refInfo = typeof getCategoryKnowledgeRefInfo === "function" ? getCategoryKnowledgeRefInfo(category) : null;
  closeWhySoundModal();
  if (_whySoundContext?.article) return openKnowledgeArticle(_whySoundContext.article, { returnView: "exercise" });
  if (!refInfo || typeof openKnowledgeRef !== "function") return;
  const detailEl = document.getElementById("viewKnowledgeDetail");
  if (detailEl && typeof detailEl.scrollTop === "number") detailEl.scrollTop = 0;
  openKnowledgeRef(refInfo.refKey, { returnView: "exercise" });
}

// ---------- 2. „JETZT IM GEHÖR TRAINIEREN“ ----------

function resolveTrainEarTarget(target) {
  if (!target) return null;
  if (typeof target === "string") return { category: target, sectionId: null };
  if (typeof target === "object" && target.category) {
    return { category: target.category, sectionId: target.sectionId || null };
  }
  return null;
}

function getTrainEarTargetLabel(categoryKey, sectionId = null) {
  if (sectionId === "sing-degree") return getSingMatchModeTitle(sectionId);
  if (sectionId === "jazz-voicings" || sectionId === "jazz-progressions" || sectionId === "jazz-phrases") return getLocalizedMixModeLabel(sectionId);
  if (sectionId === "tab-read") return tr("Tabulatur", "Tablature");
  if (sectionId === "intonation") {
    return tr("Intonations-Trainer (zu hoch / zu tief)", "Intonation Trainer (too high / too low)", {
      fr: "Entraîneur d’intonation (trop haut / trop bas)",
      es: "Entrenador de entonación (alto / bajo)",
      it: "Allenamento intonazione (calante / crescente)", nl: "Intonatietrainer (te hoog / te laag)",
      da: "Intonationstræner (for højt / for lavt)",
      no: "Intonasjonstrener (for høyt / for lavt)",
      pl: "Trener intonacji (za wysoko / za nisko)",
      cs: "Trénink intonace (moc vysoko / moc nízko)",
      tr: "Entonasyon Çalıştırıcısı (tiz / pes)",
      uk: "Тренажер інтонації (вище / нижче)",
      ur: "انٹونیشن ٹرینر (اونچا / نیچا)",
      ar: "مدرّب التنغيم (مرتفع / منخفض)",
      sv: "Intonationsträning (för hög / för låg)",
      el: "Προπόνηση τονικής ακρίβειας (πολύ ψηλά / πολύ χαμηλά)",
      fi: "Intonaatioharjoitus (ylävireinen / alavireinen)",
      pt: "Treino de afinação (alto / baixo)",
      ja: "音の合い具合の練習（高すぎる／低すぎる）",
      ko: "인토네이션 연습 (높음 / 낮음)",
      hu: "Intonációs gyakorlat (magas / alacsony)"
    });
  }
  return typeof getCategoryTitle === "function" ? getCategoryTitle(categoryKey) : categoryKey;
}

function getTrainEarCtaHtml(target, { isOptional = false } = {}) {
  const resolved = resolveTrainEarTarget(target);
  if (!resolved) return "";
  const { category: categoryKey, sectionId } = resolved;
  if (!isTrainEarTargetAvailable(categoryKey, sectionId) || typeof getCategoryTitle !== "function") return "";
  const heading = tr("Jetzt im Gehör trainieren", "Now train your ear", {
    fr: "Entraîne maintenant ton oreille", es: "Ahora entrena tu oído", it: "Ora allena l’orecchio", nl: "Train nu je gehoor", da: "Træn gehøret nu", no: "Tren gehøret nå",
    pl: "Teraz trenuj słuch",
    cs: "Teď procvičit sluchem", tr: "Şimdi kulağını çalıştır", uk: "Тепер потренуй слух",
    ur: "اب اپنے کان کی تربیت کریں", ar: "درّب أذنك الآن", sv: "Träna nu på gehör", el: "Εξάσκησέ το τώρα με το αυτί", fi: "Harjoittele nyt korvakuulolta", pt: "Agora treine seu ouvido", ja: "では、耳で確かめましょう", ko: "이제 귀로 연습하기", hu: "Most gyakorold hallás után"
  });
  const btnLabel = tr("▶ Üben", "▶ Practice", {
    fr: "▶ S’exercer", es: "▶ Practicar", it: "▶ Esercitati", nl: "▶ Oefenen", da: "▶ Øv", no: "▶ Øv", pl: "▶ Ćwicz", cs: "▶ Cvičit",
    tr: "▶ Çalış", uk: "▶ Вправлятися", ur: "▶ مشق کریں", ar: "▶ تمرّن", sv: "▶ Öva", el: "▶ Εξάσκηση", fi: "▶ Harjoittele", pt: "▶ Praticar", ja: "▶ 練習する", ko: "▶ 연습", hu: "▶ Gyakorlás"
  });
  const sectionAttr = sectionId ? ` data-train-ear-section="${escapeHtml(sectionId)}"` : "";
  return `
    <aside class="knowledge-card train-ear-cta">
      <div class="train-ear-cta-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 18V5l12-2v13"/>
          <circle cx="6" cy="18" r="3"/>
          <circle cx="18" cy="16" r="3"/>
        </svg>
      </div>
      <div class="train-ear-cta-text">
        <strong>${heading}${isOptional ? ` <span class="lp-optional-badge">${escapeHtml(tr("Optional", "Optional"))}</span>` : ""}</strong>
        <span>${escapeHtml(getTrainEarTargetLabel(categoryKey, sectionId))}</span>
      </div>
      <button type="button" class="${isOptional ? "btn-secondary-action" : "btn-primary-action"} train-ear-cta-btn" data-train-ear-category="${escapeHtml(categoryKey)}"${sectionAttr}>${btnLabel}</button>
    </aside>`;
}

/** Artikel aus einem Lernpfad: Der nächste Pflichtschritt steht vor der freiwilligen Übung zum Artikel. */
function getPathNextCtaHtml(next) {
  return `
    <aside class="knowledge-card train-ear-cta">
      <div class="train-ear-cta-icon" aria-hidden="true">${LEARNING_PATH_ICONS.route}</div>
      <div class="train-ear-cta-text">
        <strong>${escapeHtml(tr("Als Nächstes", "Up next"))}</strong>
        <span>${escapeHtml(next.title)}</span>
      </div>
      <button type="button" class="btn-primary-action train-ear-cta-btn" data-path-next="1">${escapeHtml(tr("Weiter", "Next"))}</button>
    </aside>`;
}

/** Hängt die Übungs-Karte an ein geöffnetes Wissensmodul bzw. einen Artikel an. */
function appendKnowledgeTrainEarCta(container, detail) {
  if (!container || !detail) return;
  // Aus einer laufenden Übung („Warum klingt das so?“) geöffnet: zurück geht es über den Pfeil
  if (state?.knowledgeReturnView === "exercise") return;
  const target = detail.kind === "article"
    ? KNOWLEDGE_ARTICLE_TRAIN_CATEGORY[detail.id]
    : KNOWLEDGE_REF_TRAIN_CATEGORY[detail.key];
  const next = detail.kind === "article" ? getArticleNextPathStep(detail.pathId, detail.id) : null;
  const html = (next ? getPathNextCtaHtml(next) : "") + getTrainEarCtaHtml(target, { isOptional: Boolean(next) });
  if (html) container.insertAdjacentHTML("beforeend", html);
  if (next) {
    container.querySelector("[data-path-next]")?.addEventListener("click", () => {
      if (typeof stopPlayback === "function") stopPlayback();
      launchLearningPathStep(next.pathId, next.stepKey);
      // Folgt ein weiterer Artikel, bleibt die Ansicht dieselbe
      document.getElementById("viewKnowledgeDetail").scrollTop = 0;
    });
  }
}

function openTrainEarCategory(categoryKey, sectionId = null) {
  if (!isTrainEarTargetAvailable(categoryKey, sectionId) || typeof openCategoryPage !== "function") return;
  if (typeof stopPlayback === "function") stopPlayback();
  openCategoryPage(categoryKey, sectionId ? { sectionId } : {});
}

function initKnowledgeBridge() {
  ["btnWhySound", "whySoundRefBtn"].forEach(id => {
    document.getElementById(id)?.addEventListener("click", openWhySoundModal);
  });
  document.getElementById("closeWhySoundBtn")?.addEventListener("click", closeWhySoundModal);
  document.getElementById("whySoundBackBtn")?.addEventListener("click", closeWhySoundModal);
  document.getElementById("whySoundChapterBtn")?.addEventListener("click", openWhySoundChapter);
  document.getElementById("whySoundPairBtn")?.addEventListener("click", () => {
    const pick = getWhySoundPick(state.currentExercise);
    closeWhySoundModal();
    if (pick) practiceAnswerPair([pick.targetKey, pick.chosenKey]);
  });
  document.getElementById("whySoundBackdrop")?.addEventListener("click", (e) => {
    if (e.target?.id === "whySoundBackdrop") closeWhySoundModal();
  });
  // Ein Handler für alle „Jetzt im Gehör trainieren“- & „Direkt weiterüben“-Knöpfe mit data-train-ear-category
  document.addEventListener("click", (e) => {
    const btn = e.target?.closest?.("[data-train-ear-category]");
    if (!btn) return;
    openTrainEarCategory(btn.dataset.trainEarCategory, btn.dataset.trainEarSection || null);
  });
}
