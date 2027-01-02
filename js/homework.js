// =====================================================
// HAUSAUFGABEN-LINKS & OFFLINE-QR-CODE (js/homework.js)
// =====================================================
// Erzeugt kompakte, serverlose Hash-Links (#hw=… / #mix=…)
// samt rein lokal gerendertem SVG-QR-Code (ISO/IEC 18004,
// ECC Level M, Version 1–10) und freundlicher Schüler-Startkarte.
// Freiwillig dabei: Umfang (n=/min=) und ein kurzer Hinweis (h=).
"use strict";

// ---------- 1. OFFLINE QR-CODE GENERATOR (ISO/IEC 18004, ECC M, V1–V10) ----------

const QR_VERSION_SPECS_M = [
  null,
  // [ecPerBlock, g1Blocks, g1DataCw, g2Blocks, g2DataCw, alignCoords]
  [10, 1, 16, 0, 0, []],
  [16, 1, 28, 0, 0, [6, 18]],
  [26, 1, 44, 0, 0, [6, 22]],
  [18, 2, 32, 0, 0, [6, 26]],
  [24, 2, 43, 0, 0, [6, 30]],
  [16, 4, 27, 0, 0, [6, 34]],
  [18, 4, 31, 0, 0, [6, 22, 38]],
  [22, 2, 38, 2, 39, [6, 24, 42]],
  [22, 3, 36, 2, 37, [6, 26, 46]],
  [26, 4, 43, 1, 44, [6, 28, 50]]
];

function qrUtf8Bytes(text) {
  const str = String(text || "");
  if (typeof TextEncoder === "function") {
    return Array.from(new TextEncoder().encode(str));
  }
  const bytes = [];
  for (let i = 0; i < str.length; i++) {
    let code = str.charCodeAt(i);
    if (code < 0x80) {
      bytes.push(code);
    } else if (code < 0x800) {
      bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
    } else if (code >= 0xd800 && code <= 0xdbff && i + 1 < str.length) {
      const next = str.charCodeAt(++i);
      const cp = 0x10000 + (((code & 0x3ff) << 10) | (next & 0x3ff));
      bytes.push(
        0xf0 | (cp >> 18),
        0x80 | ((cp >> 12) & 0x3f),
        0x80 | ((cp >> 6) & 0x3f),
        0x80 | (cp & 0x3f)
      );
    } else {
      bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
    }
  }
  return bytes;
}

function qrGfMul(x, y) {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >> 7) * 0x11d);
    z ^= ((y >> i) & 1) * x;
  }
  return z;
}

function qrReedSolomonDivisor(degree) {
  const result = new Array(degree).fill(0);
  result[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < degree; j++) {
      result[j] = qrGfMul(result[j], root);
      if (j + 1 < degree) result[j] ^= result[j + 1];
    }
    root = qrGfMul(root, 0x02);
  }
  return result;
}

function qrReedSolomonRemainder(data, divisor) {
  const result = new Array(divisor.length).fill(0);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ result.shift();
    result.push(0);
    for (let j = 0; j < divisor.length; j++) {
      result[j] ^= qrGfMul(divisor[j], factor);
    }
  }
  return result;
}

function qrSelectVersionM(byteCount) {
  for (let v = 1; v < QR_VERSION_SPECS_M.length; v++) {
    const spec = QR_VERSION_SPECS_M[v];
    const totalDataCw = spec[1] * spec[2] + spec[3] * spec[4];
    const countBits = v <= 9 ? 8 : 16;
    const totalDataBits = totalDataCw * 8;
    const neededBits = 4 + countBits + byteCount * 8;
    if (neededBits <= totalDataBits) return v;
  }
  return -1;
}

function qrBuildCodewordsM(bytes, version) {
  const [ecPerBlock, g1Blocks, g1DataCw, g2Blocks, g2DataCw] = QR_VERSION_SPECS_M[version];
  const totalDataCw = g1Blocks * g1DataCw + g2Blocks * g2DataCw;
  const countBits = version <= 9 ? 8 : 16;

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };

  pushBits(0x4, 4); // Byte-Modus
  pushBits(bytes.length, countBits);
  for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

  const maxBits = totalDataCw * 8;
  const termLen = Math.min(4, maxBits - bits.length);
  for (let i = 0; i < termLen; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCw = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    dataCw.push(b);
  }
  let padToggle = 0;
  while (dataCw.length < totalDataCw) {
    dataCw.push(padToggle === 0 ? 0xec : 0x11);
    padToggle ^= 1;
  }

  // Blöcke aufteilen & Reed-Solomon-Korrektur berechnen
  const divisor = qrReedSolomonDivisor(ecPerBlock);
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  const totalBlocks = g1Blocks + g2Blocks;
  for (let b = 0; b < totalBlocks; b++) {
    const len = b < g1Blocks ? g1DataCw : g2DataCw;
    const block = dataCw.slice(offset, offset + len);
    offset += len;
    dataBlocks.push(block);
    ecBlocks.push(qrReedSolomonRemainder(block, divisor));
  }

  // Interleaving: zuerst Daten-Codewörter, dann EC-Codewörter
  const interleaved = [];
  const maxDataLen = Math.max(g1DataCw, g2DataCw);
  for (let i = 0; i < maxDataLen; i++) {
    for (let b = 0; b < totalBlocks; b++) {
      if (i < dataBlocks[b].length) interleaved.push(dataBlocks[b][i]);
    }
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (let b = 0; b < totalBlocks; b++) {
      interleaved.push(ecBlocks[b][i]);
    }
  }
  return interleaved;
}

function qrApplyFormatBits(modules, size, mask) {
  // ECC Level M = 0b00
  const data = (0 << 3) | mask;
  let rem = data;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
  const bits = ((data << 10) | rem) ^ 0x5412;

  for (let i = 0; i <= 5; i++) modules[i][8] = (bits >> i) & 1;
  modules[7][8] = (bits >> 6) & 1;
  modules[8][8] = (bits >> 7) & 1;
  modules[8][7] = (bits >> 8) & 1;
  for (let i = 9; i < 15; i++) modules[8][14 - i] = (bits >> i) & 1;

  for (let i = 0; i < 8; i++) modules[8][size - 1 - i] = (bits >> i) & 1;
  for (let i = 8; i < 15; i++) modules[size - 15 + i][8] = (bits >> i) & 1;
  modules[size - 8][8] = 1; // Fester dunkler Punkt
}

function qrApplyVersionBits(modules, isFunction, size, version) {
  if (version < 7) return;
  let rem = version;
  for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
  const bits = (version << 12) | rem;
  for (let i = 0; i < 18; i++) {
    const bit = (bits >> i) & 1;
    const a = size - 11 + (i % 3);
    const b = Math.floor(i / 3);
    modules[b][a] = bit;
    isFunction[b][a] = true;
    modules[a][b] = bit;
    isFunction[a][b] = true;
  }
}

function qrMaskBit(mask, r, c) {
  switch (mask) {
    case 0: return ((r + c) % 2) === 0;
    case 1: return (r % 2) === 0;
    case 2: return (c % 3) === 0;
    case 3: return ((r + c) % 3) === 0;
    case 4: return ((Math.floor(r / 2) + Math.floor(c / 3)) % 2) === 0;
    case 5: return ((r * c) % 2 + (r * c) % 3) === 0;
    case 6: return ((((r * c) % 2) + ((r * c) % 3)) % 2) === 0;
    case 7: return ((((r + c) % 2) + ((r * c) % 3)) % 2) === 0;
    default: return false;
  }
}

function qrScorePenalty(modules, size) {
  let penalty = 0;

  // Regel 1: Läufe gleicher Farbe >= 5 in Zeilen und Spalten
  for (let r = 0; r < size; r++) {
    let runColor = modules[r][0];
    let runLen = 1;
    for (let c = 1; c < size; c++) {
      if (modules[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = modules[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }
  for (let c = 0; c < size; c++) {
    let runColor = modules[0][c];
    let runLen = 1;
    for (let r = 1; r < size; r++) {
      if (modules[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = modules[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }

  // Regel 2: 2×2-Blöcke gleicher Farbe
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const col = modules[r][c];
      if (col === modules[r][c + 1] && col === modules[r + 1][c] && col === modules[r + 1][c + 1]) {
        penalty += 3;
      }
    }
  }

  // Regel 3: Finder-ähnliche Muster (1011101 + 4×0)
  const checkLine = (getVal) => {
    for (let i = 0; i <= size - 11; i++) {
      const a =
        getVal(i) === 1 && getVal(i + 1) === 0 && getVal(i + 2) === 1 && getVal(i + 3) === 1 &&
        getVal(i + 4) === 1 && getVal(i + 5) === 0 && getVal(i + 6) === 1 &&
        getVal(i + 7) === 0 && getVal(i + 8) === 0 && getVal(i + 9) === 0 && getVal(i + 10) === 0;
      const b =
        getVal(i) === 0 && getVal(i + 1) === 0 && getVal(i + 2) === 0 && getVal(i + 3) === 0 &&
        getVal(i + 4) === 1 && getVal(i + 5) === 0 && getVal(i + 6) === 1 && getVal(i + 7) === 1 &&
        getVal(i + 8) === 1 && getVal(i + 9) === 0 && getVal(i + 10) === 1;
      if (a || b) penalty += 40;
    }
  };
  for (let r = 0; r < size; r++) checkLine(i => modules[r][i]);
  for (let c = 0; c < size; c++) checkLine(i => modules[i][c]);

  // Regel 4: Verhältnis dunkler Module zu 50 %
  let dark = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) dark += modules[r][c];
  }
  const total = size * size;
  const k = Math.floor(Math.abs(dark * 20 - total * 10) / total);
  penalty += k * 10;

  return penalty;
}

function generateQrMatrix(text) {
  const bytes = qrUtf8Bytes(text);
  const version = qrSelectVersionM(bytes.length);
  if (version < 1) return null;

  const size = 17 + 4 * version;
  const modules = Array.from({ length: size }, () => new Array(size).fill(0));
  const isFunction = Array.from({ length: size }, () => new Array(size).fill(false));

  const setFunc = (r, c, val) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    modules[r][c] = val ? 1 : 0;
    isFunction[r][c] = true;
  };

  // Timing-Muster
  for (let i = 0; i < size; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  // Finder-Muster inkl. Separator
  const drawFinder = (cr, cc) => {
    for (let dr = -4; dr <= 4; dr++) {
      for (let dc = -4; dc <= 4; dc++) {
        const dist = Math.max(Math.abs(dr), Math.abs(dc));
        setFunc(cr + dr, cc + dc, dist !== 2 && dist !== 4);
      }
    }
  };
  drawFinder(3, 3);
  drawFinder(3, size - 4);
  drawFinder(size - 4, 3);

  // Alignment-Muster
  const alignCoords = QR_VERSION_SPECS_M[version][5];
  const lastAlignIdx = alignCoords.length - 1;
  for (let i = 0; i < alignCoords.length; i++) {
    for (let j = 0; j < alignCoords.length; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === lastAlignIdx) || (i === lastAlignIdx && j === 0)) {
        continue;
      }
      const cr = alignCoords[i];
      const cc = alignCoords[j];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc));
          setFunc(cr + dr, cc + dc, dist !== 1);
        }
      }
    }
  }

  // Format- und Versions-Plätze als Funktionsmodule reservieren
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      isFunction[i][8] = true;
      isFunction[8][i] = true;
    }
  }
  for (let i = 0; i < 8; i++) isFunction[8][size - 1 - i] = true;
  for (let i = 0; i < 8; i++) isFunction[size - 1 - i][8] = true;
  qrApplyVersionBits(modules, isFunction, size, version);

  // Codewörter im Zickzack platzieren
  const codewords = qrBuildCodewordsM(bytes, version);
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    const upward = ((right + 1) & 2) === 0;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (isFunction[r][c]) continue;
        let bit = 0;
        if (bitIdx < totalBits) {
          bit = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
          bitIdx++;
        }
        modules[r][c] = bit;
      }
    }
  }

  // Beste Maske (0–7) nach ISO-Penalty wählen
  let bestMask = 0;
  let bestPenalty = Infinity;
  let bestModules = null;

  for (let mask = 0; mask < 8; mask++) {
    const candidate = modules.map((row, r) =>
      row.map((val, c) => (!isFunction[r][c] && qrMaskBit(mask, r, c) ? val ^ 1 : val))
    );
    qrApplyFormatBits(candidate, size, mask);
    const penalty = qrScorePenalty(candidate, size);
    if (penalty < bestPenalty) {
      bestPenalty = penalty;
      bestMask = mask;
      bestModules = candidate;
    }
  }

  return { version, size, mask: bestMask, modules: bestModules };
}

function renderQrCodeSvg(text, options = {}) {
  const qr = generateQrMatrix(text);
  if (!qr) return "";
  const quiet = Number.isInteger(options.quietZone) ? options.quietZone : 4;
  const full = qr.size + quiet * 2;
  const paths = [];
  for (let r = 0; r < qr.size; r++) {
    let runStart = -1;
    for (let c = 0; c <= qr.size; c++) {
      const dark = c < qr.size && qr.modules[r][c] === 1;
      if (dark && runStart === -1) {
        runStart = c;
      } else if (!dark && runStart !== -1) {
        const x = runStart + quiet;
        const y = r + quiet;
        const w = c - runStart;
        paths.push(`M${x},${y}h${w}v1h-${w}z`);
        runStart = -1;
      }
    }
  }
  const ariaLabel = typeof options.ariaLabel === "string" && options.ariaLabel
    ? options.ariaLabel
    : "QR-Code";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" width="216" height="216" shape-rendering="crispEdges" role="img" aria-label="${escapeHtml(ariaLabel)}" class="homework-qr-svg"><rect width="${full}" height="${full}" fill="#ffffff"/><path d="${paths.join("")}" fill="#1a1a1a"/></svg>`;
}

// ---------- 2. HAUSAUFGABEN-DATENFORMAT & URL-ENCODING ----------

// Vorschläge für „Wie viel?“ beim Teilen. Im Link stehen Art und Zahl, Werte bis MIX_STEP_MAX_LIMIT gelten auch
const HOMEWORK_LIMIT_CHOICES = [
  { limitType: "tasks", limitValue: 5 },
  { limitType: "tasks", limitValue: 10 },
  { limitType: "tasks", limitValue: 20 },
  { limitType: "minutes", limitValue: 5 },
  { limitType: "minutes", limitValue: 10 }
];
const HOMEWORK_NOTE_MAX = 60;
const HOMEWORK_NOTE_TOAST_MS = 7000;
// Ein Hinweis in Schriften wie Japanisch braucht 9 Zeichen je Buchstabe, doppelt kodiert noch mehr
const HOMEWORK_QUERY_MAX = 2048;

let _pendingHomeworkFromUrl = null;
let _activeHomeworkShareData = null;
let _activeHomeworkStartData = null;

function getHomeworkValidLevelsForMode(mode) {
  return getExerciseModeSpec(mode)?.levels || [];
}

function getCurrentExerciseLevelForMode(mode) {
  return getExerciseModeCurrentLevel(mode, state?.settings);
}

function homeworkModeSupportsBpm(mode) {
  return doesExerciseModeSupportBpm(mode);
}

function isHomeworkPathPayload(hw) {
  return hw?.kind === "path";
}

function sanitizeHomeworkTitle(raw) {
  return String(raw.title || "").trim().slice(0, 32).replace(/[\uD800-\uDBFF]$/, "").trim();
}

/** Hinweis der Lehrkraft: eine Zeile reiner Text, ohne Steuerzeichen und ohne Zeichen, die die Leserichtung umdrehen. */
function sanitizeHomeworkNote(raw) {
  if (typeof raw !== "string") return "";
  const line = raw
    .replace(/[\s\u0000-\u001f\u007f-\u009f]+/g, " ")
    .replace(/[\u202a-\u202e\u2066-\u2069]/g, "");
  return truncateUserText(line, HOMEWORK_NOTE_MAX);
}

/** Umfang („10 Aufgaben“, „5 Minuten“) oder null. Unbrauchbare Angaben fallen weg, zu große gelten als Höchstwert. */
function sanitizeHomeworkLimit(raw) {
  if (raw.limitType !== "tasks" && raw.limitType !== "minutes") return null;
  const value = typeof raw.limitValue === "string" && /^\d{1,4}$/.test(raw.limitValue) ? Number(raw.limitValue) : raw.limitValue;
  if (!Number.isInteger(value) || value < MIX_STEP_MIN_LIMIT) return null;
  return { limitType: raw.limitType, limitValue: Math.min(MIX_STEP_MAX_LIMIT, value) };
}

/** Der Link selbst sagt, dass er eine Hausaufgabe ist: von einer Lehrkraft geteilt oder mit Umfang oder Hinweis. */
function isHomeworkAssignment(hw) {
  return Boolean(hw && !isSharedSettingsPayload(hw) && (hw.homework || hw.limitValue || hw.note));
}

function sanitizeHomeworkPayload(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  // Geteilte Einstellungen (#set=…, js/settings-share.js) nutzen Teilen-Fenster, QR-Code und Link-Erkennung mit
  if (isSharedSettingsPayload(raw)) return sanitizeSharedSettingsPayload(raw);
  if (isHomeworkPathPayload(raw)) {
    const path = getLearningPathById(raw.path);
    if (!path) return null;
    const out = { kind: "path", path: path.id };
    if (raw.stage !== undefined) {
      const stage = typeof raw.stage === "string" && /^-?\d+$/.test(raw.stage) ? Number(raw.stage) : raw.stage;
      if (!Number.isSafeInteger(stage)) return null;
      out.stage = Math.max(1, Math.min(path.stages.length, stage));
    }
    const title = sanitizeHomeworkTitle(raw);
    if (title) out.title = title;
    const pathNote = sanitizeHomeworkNote(raw.note);
    if (pathNote) out.note = pathNote;
    if (raw.homework === true) out.homework = true;
    return out;
  }
  // Gemeinsame Prüfung aller Übungsoptionen in js/profile-schema.js (einzige Quelle für Hausaufgaben, Mixe & gemerkte Übungen)
  const clean = sanitizeExerciseConfig(raw);
  if (!clean) return null;
  if (!clean.bpm) delete clean.bpm;
  const title = sanitizeHomeworkTitle(raw);
  if (title) clean.title = title;
  Object.assign(clean, sanitizeHomeworkLimit(raw));
  const note = sanitizeHomeworkNote(raw.note);
  if (note) clean.note = note;
  if (raw.homework === true) clean.homework = true;
  return clean;
}

function buildHomeworkPayloadFromCurrentExercise() {
  const s = state?.settings;
  if (!s) return null;
  const mode = s.mode;
  const level = getCurrentExerciseLevelForMode(mode);
  const raw = {
    mode,
    level,
    bpm: homeworkModeSupportsBpm(mode) && state.hasManualExerciseBpm ? state.activeBpm : 0,
    cadencePos: s.cadencePos,
    keyMode: s.keyMode,
    timeSignature: s.timeSig,
    intervalCustomRoot: s.intervalCustomRoot,
    intervalCustomScale: s.intervalCustomScale,
    intervalCustomScope: s.intervalCustomScope,
    intervalCustomPool: Array.isArray(s.intervalCustomPool) ? [...s.intervalCustomPool] : null,
    intervalMelodicThenHarmonic: Boolean(s.intervalMelodicThenHarmonic),
    solfegeCustomKey: s.solfegeCustomKey,
    solfegeCustomTonality: s.solfegeCustomTonality,
    solfegeCustomRange: s.solfegeCustomRange,
    solfegeCustomOctave: s.solfegeCustomOctave,
    melodyRange: s.melodyRange,
    melodyKeyMode: s.melodyKeyMode,
    melodyOctaveMode: s.melodyOctaveMode,
    melodyStyle: s.melodyStyle,
    melodyPulse: s.melodyPulse,
    rhythmTapReadMode: s.rhythmTapReadMode,
    rhythmTapClick: s.rhythmTapClick,
    rhythmDictationGuided: Boolean(s.rhythmDictationGuided),
    modesRoot: s.modesRoot,
    modesRootPad: s.modesRootPad,
    chordRoot: s.chordRoot,
    notationKeyMode: isNotationStaffMode(mode) ? s.notationKeyMode : "none",
    singIntervalDirection: s.singIntervalDirection,
    midiIntervalDirection: s.midiIntervalDirection,
    tabInstrument: getTabInstrument()
  };
  return sanitizeHomeworkPayload(raw);
}

function buildHomeworkPayloadFromMix(mix) {
  if (!mix || typeof mix !== "object") return null;
  const source = Array.isArray(mix.steps) && mix.steps.length > 0 ? mix.steps[0] : mix;
  const localizedTitle = typeof getLocalizedMixTitle === "function" ? getLocalizedMixTitle(mix) : (mix.title || "");
  const defaultModeLabel = typeof getLocalizedMixModeLabel === "function" ? getLocalizedMixModeLabel(source.mode) : "";
  // Gespeicherte Titel haben vor dem Pfeil noch ein normales Leerzeichen
  const title = localizedTitle.replace(/ (?=[↗↘])/g, "\u00a0") !== defaultModeLabel ? localizedTitle : "";
  // Der Umfang des Mix-Schritts gilt nicht automatisch als Hausaufgabe, er wird beim Teilen gewählt
  return sanitizeHomeworkPayload({
    ...source,
    limitType: undefined,
    limitValue: undefined,
    title
  });
}

function buildHomeworkPayloadFromSavedExercise(entry) {
  if (!entry || typeof entry !== "object") return null;
  const localizedTitle = typeof getSavedExerciseDisplayTitle === "function" ? getSavedExerciseDisplayTitle(entry) : (entry.title || "");
  const defaultModeLabel = typeof getHomeworkModeDisplayName === "function" ? getHomeworkModeDisplayName(entry.mode) : "";
  const title = localizedTitle && localizedTitle !== defaultModeLabel ? localizedTitle : "";
  return sanitizeHomeworkPayload({
    ...entry,
    title
  });
}

function appendHomeworkAssignmentParams(params, clean) {
  if (clean.limitValue) params.set(clean.limitType === "minutes" ? "min" : "n", String(clean.limitValue));
  if (clean.note) params.set("h", clean.note);
  // Mit Umfang oder Hinweis ist die Hausaufgabe schon erkennbar, das hält den QR-Code klein
  if (clean.homework && !clean.limitValue && !clean.note) params.set("a", "1");
}

function readHomeworkAssignmentParams(params) {
  return {
    limitType: params.has("n") ? "tasks" : params.has("min") ? "minutes" : undefined,
    limitValue: params.get("n") ?? params.get("min") ?? undefined,
    note: params.get("h") || undefined,
    homework: params.get("a") === "1"
  };
}

function encodeHomeworkHash(payload) {
  const clean = sanitizeHomeworkPayload(payload);
  if (!clean) return "";
  if (isSharedSettingsPayload(clean)) return encodeSharedSettingsHash(clean);
  const params = new URLSearchParams();
  if (isHomeworkPathPayload(clean)) {
    params.set("path", clean.path);
    if (clean.stage !== undefined) params.set("stage", String(clean.stage));
    if (clean.title) params.set("t", clean.title);
    appendHomeworkAssignmentParams(params, clean);
    return `#hw=${params.toString()}`;
  }
  params.set("m", clean.mode);
  if (clean.mode !== "interval-custom") {
    params.set("l", String(clean.level));
  }
  if (clean.bpm) params.set("bpm", String(clean.bpm));
  if (clean.cadencePos) params.set("cp", clean.cadencePos);
  if (clean.keyMode) params.set("km", clean.keyMode);
  if (clean.timeSignature) params.set("ts", clean.timeSignature);
  if (clean.intervalCustomRoot && clean.intervalCustomRoot !== "random") params.set("icr", clean.intervalCustomRoot);
  if (clean.intervalCustomScale && clean.intervalCustomScale !== "ionian") params.set("ics", clean.intervalCustomScale);
  if (clean.intervalCustomScope && clean.intervalCustomScope !== "full") params.set("ico", clean.intervalCustomScope);
  if (Array.isArray(clean.intervalCustomPool) && clean.intervalCustomPool.length >= 2) {
    params.set("icp", clean.intervalCustomPool.join(","));
  }
  if (clean.intervalMelodicThenHarmonic) params.set("imh", "1");
  if (clean.solfegeCustomKey && clean.solfegeCustomKey !== "C") params.set("sck", clean.solfegeCustomKey);
  if (clean.solfegeCustomTonality && clean.solfegeCustomTonality !== "major") params.set("sct", clean.solfegeCustomTonality);
  if (clean.solfegeCustomRange && clean.solfegeCustomRange !== "full") params.set("scr", clean.solfegeCustomRange);
  if (clean.solfegeCustomOctave && clean.solfegeCustomOctave !== "single") params.set("sco", clean.solfegeCustomOctave);
  if (clean.melodyKeyMode) params.set("mkm", clean.melodyKeyMode);
  if (clean.melodyOctaveMode) params.set("mom", clean.melodyOctaveMode);
  if (clean.melodyStyle) params.set("ms", clean.melodyStyle);
  if (clean.melodyPulse === false) params.set("mp", "0");
  if (clean.rhythmTapReadMode) params.set("rtr", "1");
  if (clean.rhythmTapClick === false) params.set("rtc", "0");
  if (clean.rhythmDictationGuided) params.set("rdg", "1");
  if (clean.modesRoot) params.set("mr", clean.modesRoot);
  if (clean.modesRootPad) params.set("mpd", "1");
  if (clean.chordRoot) params.set("cr", clean.chordRoot);
  if (clean.notationKeyMode) params.set("nkm", clean.notationKeyMode);
  if (clean.singIntervalDirection) params.set("sdr", clean.singIntervalDirection);
  if (clean.midiIntervalDirection) params.set("mdr", clean.midiIntervalDirection);
  if (clean.tabInstrument) params.set("ti", clean.tabInstrument);
  if (clean.title) params.set("t", clean.title);
  appendHomeworkAssignmentParams(params, clean);
  return `#hw=${params.toString()}`;
}

function parseHomeworkHash(hashStr) {
  const raw = String(hashStr || "").trim();
  if (!raw) return null;
  const stripped = raw.startsWith("#") ? raw.slice(1) : raw;

  // Kurzform #mix=interval-melodic:2 (auch manuell leicht tippbar)
  if (stripped.startsWith("mix=")) {
    let body;
    try {
      body = decodeURIComponent(stripped.slice(4)).trim();
    } catch (_) {
      return null;
    }
    const parts = body.split(":");
    const mode = parts[0] || "";
    const level = parts[1] || "";
    const bpm = parts[2] || "";
    return sanitizeHomeworkPayload({ mode, level, bpm });
  }

  const isSettings = stripped.startsWith("set=");
  if (!isSettings && !stripped.startsWith("hw=")) return null;
  let query = stripped.slice(isSettings ? 4 : 3);
  if (!query || query.length > HOMEWORK_QUERY_MAX) return null;
  // Manche Messenger encodieren das gesamte Fragment nach #hw= bzw. #set= einmal zusätzlich
  if (!query.includes("=") && /%3d/i.test(query)) {
    try { query = decodeURIComponent(query); } catch (_) { return null; }
  }
  if (isSettings) return parseSharedSettingsQuery(query);

  let params;
  try {
    params = new URLSearchParams(query);
  } catch (_) {
    return null;
  }

  if (params.has("path")) {
    return sanitizeHomeworkPayload({
      kind: "path", path: params.get("path"),
      stage: params.has("stage") ? params.get("stage") : undefined,
      title: params.get("t"),
      ...readHomeworkAssignmentParams(params)
    });
  }
  const mode = params.get("m") || "";
  const icpRaw = params.get("icp");
  const candidate = {
    mode,
    level: params.get("l"),
    title: params.get("t") || "",
    bpm: params.get("bpm"),
    cadencePos: params.get("cp"),
    keyMode: params.get("km"),
    timeSignature: params.get("ts"),
    intervalCustomRoot: params.get("icr") || undefined,
    intervalCustomScale: params.get("ics") || undefined,
    intervalCustomScope: params.get("ico") || undefined,
    intervalCustomPool: icpRaw ? icpRaw.split(",").map(s => s.trim()).filter(Boolean) : undefined,
    intervalMelodicThenHarmonic: params.get("imh") === "1" ? true : undefined,
    solfegeCustomKey: params.get("sck") || undefined,
    solfegeCustomTonality: params.get("sct") || undefined,
    solfegeCustomRange: params.get("scr") || undefined,
    solfegeCustomOctave: params.get("sco") || undefined,
    melodyRange: mode === "melody" ? params.get("l") : undefined,
    melodyKeyMode: params.get("mkm") || undefined,
    melodyOctaveMode: params.get("mom") || undefined,
    melodyStyle: params.get("ms") || undefined,
    melodyPulse: params.has("mp") ? params.get("mp") !== "0" : undefined,
    rhythmTapReadMode: params.get("rtr") === "1" ? true : undefined,
    rhythmTapClick: params.has("rtc") ? params.get("rtc") !== "0" : undefined,
    rhythmDictationGuided: params.get("rdg") === "1" ? true : undefined,
    modesRoot: params.get("mr") || undefined,
    modesRootPad: params.get("mpd") === "1" ? true : undefined,
    chordRoot: params.get("cr") || undefined,
    notationKeyMode: params.get("nkm") || undefined,
    singIntervalDirection: params.get("sdr") || undefined,
    midiIntervalDirection: params.get("mdr") || undefined,
    tabInstrument: params.get("ti") || undefined,
    ...readHomeworkAssignmentParams(params)
  };
  return sanitizeHomeworkPayload(candidate);
}

function getHomeworkShareBaseUrl() {
  const fallback = typeof getLauscherShareUrl === "function" ? getLauscherShareUrl() : "https://lauscher.app/";
  if (typeof window === "undefined" || !window.location) return fallback;
  const proto = window.location.protocol;
  const host = window.location.hostname || "";
  const isLocal = host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "";
  const isNative = typeof isRunningInNativeApp === "function" && isRunningInNativeApp();
  // Auch auf der alten Web-Adresse geteilte Links führen schon zur neuen
  if (isNative || (proto !== "https:" && proto !== "http:") || isLocal || host === "lauscher.app" || getWebMoveRole() === "old") {
    return fallback;
  }
  // Ohne „index.html“: Nur die reine Startadresse kann Android in der App öffnen (js/shared-links.js)
  return `${window.location.origin}${window.location.pathname.replace(/index\.html$/, "")}`;
}

function buildHomeworkShareUrl(payload) {
  const hash = encodeHomeworkHash(payload);
  if (!hash) return "";
  return `${getHomeworkShareBaseUrl()}${hash}`;
}

function getHomeworkModeDisplayName(mode) {
  if (mode === "interval-custom") return tr("Freie Tonart & Modi", "Custom Key & Modes");
  if (MIX_MODE_CATALOG[mode] && typeof getLocalizedMixModeLabel === "function") return getLocalizedMixModeLabel(mode);
  if (SING_MATCH_MODE_CATALOG[mode]) return getSingMatchModeTitle(mode);
  if (MIDI_PLAY_MODE_CATALOG[mode]) return getMidiPlayModeTitle(mode);
  return mode;
}

function getHomeworkLevelDisplay(hw) {
  if (!hw) return "";
  if (hw.mode === "interval-custom") {
    if (Array.isArray(hw.intervalCustomPool) && hw.intervalCustomPool.length >= 2) {
      return tf("{n} Intervalle", "{n} intervals", { n: hw.intervalCustomPool.length });
    }
    return tr("Eigene Auswahl", "Custom selection");
  }
  if (typeof getLevelDisplayForMix === "function") {
    return getLevelDisplayForMix(hw.mode, hw.level);
  }
  return tf("Stufe {n}", "Level {n}", { n: hw.level });
}

function getHomeworkSummaryTitle(hw) {
  if (isSharedSettingsPayload(hw)) return tr("Einstellungen für Lauscher", "Settings for Lauscher");
  return isHomeworkPathPayload(hw) ? getLearningPathById(hw.path).title() : getHomeworkModeDisplayName(hw.mode);
}

function formatHomeworkSummaryChips(hw) {
  if (isSharedSettingsPayload(hw)) return formatSharedSettingsChips(hw);
  if (!hw) return [];
  if (isHomeworkPathPayload(hw)) {
    const path = getLearningPathById(hw.path);
    const stage = hw.stage === undefined ? null : path.stages[hw.stage - 1];
    const chips = stage ? [tf("Etappe {n} · {title}", "Stage {n} · {title}", { n: hw.stage, title: stage.title() })] : [];
    const count = stage ? stage.steps.length : getLearningPathSteps(path).length;
    chips.push(tf("{n} Schritte", "{n} steps", { n: count }));
    return chips;
  }
  const chips = [];
  const lvlText = getHomeworkLevelDisplay(hw);
  if (lvlText) chips.push(lvlText);

  if (hw.bpm) {
    chips.push(formatTempoChipLabel(hw.bpm));
  }
  if (hw.cadencePos === "random") {
    chips.push(tr("Zufälliger Takt", "Random bar"));
  }
  if (hw.keyMode === "easy") {
    chips.push(tr("Tonart: Leichte", "Key: Easy"));
  } else if (hw.keyMode === "all") {
    chips.push(tr("Tonart: Alle 12", "Key: All 12"));
  }
  if (hw.timeSignature) {
    chips.push(hw.timeSignature === "odd" ? "5/4" : hw.timeSignature === "random" ? tr("Taktart: Zufall", "Meter: Random") : hw.timeSignature);
  }
  if (hw.notationKeyMode && hw.notationKeyMode !== "none") {
    const label = typeof getLocalizedExerciseNotationKeyLabel === "function"
      ? getLocalizedExerciseNotationKeyLabel(hw.mode, hw.level, hw.notationKeyMode, true)
      : hw.notationKeyMode;
    chips.push(label);
  }
  if (hw.mode === "melody") {
    if (hw.melodyKeyMode === "random") chips.push(tr("Zufällige Tonart", "Random key"));
    if (hw.melodyOctaveMode === "multi") chips.push(tr("Mehrere Oktaven", "Multiple octaves"));
    if (hw.melodyStyle === "rhythmic") chips.push(tr("Rhythmisch", "Rhythmic"));
    else if (hw.melodyStyle === "dictation") chips.push(tr("Kombi-Diktat", "Combined dictation"));
    if (hw.melodyPulse === false) chips.push(tr("Puls: Aus", "Pulse: Off"));
  }
  if (hw.mode === "rhythm-tap") {
    if (hw.rhythmTapReadMode) chips.push(tr("Vom Blatt", "Sight-tap"));
    if (hw.rhythmTapClick === false) chips.push(tr("Klick: Aus", "Click: Off"));
  }
  if (hw.mode.startsWith("modes-")) {
    if (hw.modesRoot && hw.modesRoot !== "auto") {
      chips.push(hw.modesRoot === "random" ? tr("Grundton: Zufall", "Root: Random") : tf("Grundton: {n}", "Root: {n}", { n: getHomeworkPitchClassName(hw.modesRoot) }));
    }
    if (hw.modesRootPad) chips.push(tr("Grundton-Fläche", "Root drone"));
  }
  if (CHORD_ROOT_MODES.includes(hw.mode) && hw.chordRoot && hw.chordRoot !== "0") {
    chips.push(hw.chordRoot === "random"
      ? tr("Grundton: Zufall", "Root: Random", { fi: "Pohjasävel: satunnainen", pt: "Fundamental: aleatória", ja: "根音：ランダム", ko: "근음: 무작위", hu: "Alaphang: véletlen" })
      : tf("Grundton: {n}", "Root: {n}", { n: getHomeworkPitchClassName(hw.chordRoot) }, { fi: "Pohjasävel: {n}", pt: "Fundamental: {n}", ja: "根音：{n}", ko: "근음: {n}", hu: "Alaphang: {n}" }));
  }
  if (hw.tabInstrument === "bass") chips.push(tr("Bass", "Bass", { ja: "ベース", ko: "베이스", hu: "Basszus" }));
  if (hw.intervalMelodicThenHarmonic) {
    chips.push(tr("Nacheinander + zusammen", "Melodic + harmonic"));
  }
  if (hw.singIntervalDirection === "down" || hw.midiIntervalDirection === "down") {
    chips.push(tr("Abwärts", "Descending"));
  } else if (hw.singIntervalDirection === "mixed" || hw.midiIntervalDirection === "mixed") {
    chips.push(tr("Gemischt (↗/↘)", "Mixed (↗/↘)"));
  }
  if (hw.mode === "solfege" && hw.level === 17) {
    if (hw.solfegeCustomKey) {
      chips.push(hw.solfegeCustomKey === "random" ? tr("Tonart: Zufall", "Key: Random") : hw.solfegeCustomKey);
    }
    if (hw.solfegeCustomTonality === "minor") chips.push(tr("Moll", "Minor"));
  }
  return chips;
}

/** Merkmale samt Umfang für die Karten beim Teilen und Empfangen (gemerkte Übungen und Mixe zeigen den Umfang selbst). */
function renderHomeworkCardChips(el, hw) {
  if (!el) return;
  const chips = formatHomeworkSummaryChips(hw);
  if (hw.limitValue) chips.push(formatMixStepLimit(hw));
  el.innerHTML = chips.map(c => `<span class="homework-chip">${escapeHtml(c)}</span>`).join("");
}

/** Der Hinweis kommt aus einem fremden Link und wird nur als reiner Text gezeigt. */
function renderHomeworkNote(boxId, textId, hw) {
  const text = document.getElementById(textId);
  if (text) text.textContent = hw.note || "";
  document.getElementById(boxId)?.classList.toggle("hidden", !hw.note);
}

function getHomeworkCardHeading(hw) {
  if (isHomeworkPathPayload(hw) && !isHomeworkAssignment(hw)) {
    return hw.stage ? tr("Geteilte Etappe", "Shared stage") : tr("Geteilter Lernpfad", "Shared learning path");
  }
  return getStaticI18nText(isHomeworkAssignment(hw) || isHomeworkReceiveRole() ? "homework.startHeading" : "homework.exerciseStartHeading");
}

function getHomeworkPitchClassName(pcStr) {
  const pc = parseInt(pcStr, 10);
  if (!Number.isInteger(pc) || pc < 0 || pc >= 12) return String(pcStr || "");
  if (typeof formatDronePitchClass === "function") return formatDronePitchClass(pc);
  const useGerman = typeof state !== "undefined" && state?.profile?.notation
    ? state.profile.notation !== "intl"
    : (typeof getAppLanguage === "function" && getAppLanguage() === "de");
  const names = useGerman
    ? ["C", "Cis", "D", "Es", "E", "F", "Fis", "G", "As", "A", "B", "H"]
    : ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];
  return localizeGermanNoteName(names[pc]);
}

// Entdecker-Modus (inkl. Eltern-PIN): Hausaufgaben-Links dürfen nur Modi & Stufen starten, die dort freigegeben sind –
// gleiche Prüfung wie bei gemerkten Übungen, Mixen und Lernpfaden (isStepAllowedInExplorer, js/practice-mix.js).
function isHomeworkAllowedInExplorer(clean) {
  if (!clean) return false;
  if (isHomeworkPathPayload(clean)) return isLearningPathAvailable(getLearningPathById(clean.path));
  return typeof isStepAllowedInExplorer === "function" ? isStepAllowedInExplorer(clean) : true;
}

function getHomeworkExplorerBlockedText(hw) {
  if (isHomeworkPathPayload(hw)) return tr("Dieser Lernpfad ist im Entdecker-Modus ausgeblendet.", "This learning path is hidden in Explorer Mode.");
  return tr("Diese Übung ist im Entdecker-Modus ausgeblendet.", "This exercise is hidden in Explorer Mode.");
}

function applyHomeworkConfigAndLaunch(hw, { activatePath = true } = {}) {
  const clean = sanitizeHomeworkPayload(hw);
  if (!clean) return false;
  if (!isHomeworkAllowedInExplorer(clean)) {
    if (typeof showAppToast === "function") showAppToast(getHomeworkExplorerBlockedText(clean), "error");
    return false;
  }

  if (isHomeworkPathPayload(clean)) {
    clearHomeworkUrlHash();
    setModalVisibility(null);
    if (activatePath) chooseLearningPath(clean.path);
    openLearningPathDetail(clean.path, { focusStageIdx: clean.stage === undefined ? undefined : clean.stage - 1 });
    return true;
  }

  if (typeof state.exam !== "undefined" && state.exam?.active && typeof cleanupActiveExamState === "function") {
    cleanupActiveExamState({ restoreSettings: true });
  }

  // Mit Umfang läuft die Hausaufgabe als Übe-Mix mit einem Schritt: Er zählt mit, endet von selbst und stellt danach
  // die eigenen Einstellungen wieder her
  if (clean.limitValue) {
    clearHomeworkUrlHash();
    setModalVisibility(null);
    replaceAppHistory(null); // sonst öffnet „Zurück“ die erledigte Karte wieder
    return startPracticeMix({
      title: clean.title || tr("Hausaufgabe", "Homework"),
      steps: [sanitizeMixStep(clean)],
      homework: clean
    }, "home");
  }

  // Derselbe Weg wie bei gemerkten Übungen, Mixen und Lernpfaden – so kommt jede Option aus dem Link an
  const { applied, hasCustomBpm } = applyFullExerciseConfigToState(clean);
  if (!applied) return false;

  if (typeof markSessionActivity === "function") markSessionActivity();
  state.exerciseReturnView = "home";
  clearHomeworkUrlHash();
  setModalVisibility(null);
  replaceAppHistory(null); // wie oben
  switchView("exercise", { preserveBpm: hasCustomBpm });
  if (clean.note) showAppToast(clean.note, "success", HOMEWORK_NOTE_TOAST_MS);
  return true;
}

function saveHomeworkAsProfileMix(hw) {
  const clean = sanitizeHomeworkPayload(hw);
  if (!clean || isHomeworkPathPayload(clean)) return null;
  if (typeof saveExerciseToProfile === "function") {
    const res = saveExerciseToProfile(clean, { title: clean.title || "" });
    return res?.entry || null;
  }
  return null;
}

function clearHomeworkUrlHash() {
  if (typeof window === "undefined" || !window.location) return;
  const h = window.location.hash || "";
  if (!/^#(?:hw|mix|set)=/.test(h)) return;
  try {
    if (typeof window.history?.replaceState === "function") {
      const cleanUrl = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(window.history.state, "", cleanUrl);
    } else {
      window.location.hash = "";
    }
  } catch (_) {}
}

// ---------- 3. UI: TEILEN-MODAL (#homeworkShareBackdrop) & STARTKARTE (#homeworkStartBackdrop) ----------

function getActiveProfileRole() {
  const role = state?.profile?.role;
  if (typeof PROFILE_ROLE_OPTIONS === "object" && role && Object.prototype.hasOwnProperty.call(PROFILE_ROLE_OPTIONS, role)) {
    return role;
  }
  return typeof PROFILE_ROLE_DEFAULT === "string" ? PROFILE_ROLE_DEFAULT : "self";
}

function isTeacherShareRole() {
  return getActiveProfileRole() === "teacher";
}

function isHomeworkReceiveRole() {
  const role = getActiveProfileRole();
  return role === "student" || role === "teacher";
}

function getHomeworkShareActionLabel() {
  return isTeacherShareRole()
    ? tr("Als Hausaufgabe teilen", "Share as homework")
    : tr("Übung teilen", "Share exercise");
}

function syncHomeworkRoleCopy() {
  if (typeof document === "undefined") return;
  const asTeacher = isTeacherShareRole();
  const receiveAsHomework = isHomeworkReceiveRole();
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const getText = (key, fallback) =>
    (typeof getStaticI18nText === "function" ? getStaticI18nText(key, lang) : "") || fallback;

  const headerBtn = document.getElementById("shareHomeworkHeaderBtn");
  if (headerBtn) {
    const titleKey = asTeacher ? "homework.headerBtnTitle" : "homework.exerciseHeaderBtnTitle";
    const ariaKey = asTeacher ? "homework.headerBtnAria" : "homework.exerciseHeaderBtnAria";
    headerBtn.setAttribute("data-i18n-title", titleKey);
    headerBtn.setAttribute("data-i18n-aria", ariaKey);
    headerBtn.setAttribute("title", getText(titleKey, asTeacher ? "Als Hausaufgabe teilen (Link & QR-Code)" : "Übung teilen (Link & QR-Code)"));
    headerBtn.setAttribute("aria-label", getText(ariaKey, asTeacher ? "Als Hausaufgabe teilen" : "Übung teilen"));
  }

  const shareTitleEl = document.getElementById("homeworkShareTitle");
  if (shareTitleEl) {
    const key = asTeacher ? "homework.shareTitle" : "homework.exerciseShareTitle";
    shareTitleEl.setAttribute("data-i18n", key);
    const txt = getText(key, asTeacher ? "Hausaufgabe teilen" : "Übung teilen");
    if (typeof setElementLocalizedText === "function") setElementLocalizedText(shareTitleEl, txt);
    else shareTitleEl.textContent = txt;
  }

  const shareIntroEl = document.getElementById("homeworkShareIntro");
  if (shareIntroEl) {
    const key = asTeacher ? "homework.shareIntro" : "homework.exerciseShareIntro";
    shareIntroEl.setAttribute("data-i18n", key);
    const txt = getText(
      key,
      asTeacher
        ? "Teilen (Link & QR-Code): Lass deine Schülerin oder deinen Schüler den QR-Code scannen oder schicke den Link – er öffnet genau diese Übung mit den aktuellen Einstellungen, ganz ohne Konto oder Server."
        : "Teilen (Link & QR-Code): Andere können den QR-Code scannen oder deinen Direktlink öffnen – die Übung startet dann exakt mit diesen Einstellungen, ganz ohne Konto oder Server."
    );
    if (typeof setElementLocalizedText === "function") setElementLocalizedText(shareIntroEl, txt);
    else shareIntroEl.textContent = txt;
  }

  const saveIntroEl = document.getElementById("homeworkShareSaveIntro");
  if (saveIntroEl) {
    const txt = getText(
      "homework.saveIntro",
      "Übung merken (lokal speichern): Sichert genau diese Übung auf deinem Gerät. Unter Konto → Schnellstart & Mixe kannst du sie jederzeit einzeln starten oder mit anderen Übungen zu einer eigenen Übungsreihe verbinden."
    );
    if (typeof setElementLocalizedText === "function") setElementLocalizedText(saveIntroEl, txt);
    else saveIntroEl.textContent = txt;
  }

  const startHeadingEl = document.getElementById("homeworkStartHeading");
  if (startHeadingEl) {
    const key = receiveAsHomework ? "homework.startHeading" : "homework.exerciseStartHeading";
    startHeadingEl.setAttribute("data-i18n", key);
    const txt = getText(key, receiveAsHomework ? "Deine Hausaufgabe" : "Geteilte Übung");
    if (typeof setElementLocalizedText === "function") setElementLocalizedText(startHeadingEl, txt);
    else startHeadingEl.textContent = txt;
  }
}

function syncExerciseHomeworkButtonVisibility() {
  const btn = document.getElementById("shareHomeworkHeaderBtn");
  if (!btn) return;
  const visible = state?.currentView === "exercise" && !state?.exam?.active;
  btn.classList.toggle("hidden", !visible);
}

function setHomeworkShareInfoExpanded(expanded) {
  const btn = document.getElementById("homeworkShareInfoBtn");
  const panel = document.getElementById("homeworkShareInfoPanel");
  const isOpen = Boolean(expanded);
  if (btn) {
    btn.setAttribute("aria-expanded", String(isOpen));
    btn.classList.toggle("is-active", isOpen);
  }
  if (panel) {
    panel.classList.toggle("hidden", !isOpen);
  }
}

function syncHomeworkShareSaveButton(hw) {
  const btn = document.getElementById("homeworkShareSaveBtn");
  const labelEl = document.getElementById("homeworkShareSaveBtnLabel");
  if (!btn) return;
  const canSave = !isHomeworkPathPayload(hw) && !isSharedSettingsPayload(hw);
  btn.classList.toggle("hidden", !canSave);
  const alreadySaved = Boolean(canSave && hw && typeof isExerciseAlreadySaved === "function" && isExerciseAlreadySaved(hw));
  btn.disabled = alreadySaved;
  btn.classList.toggle("is-saved", alreadySaved);
  const text = alreadySaved
    ? `✓ ${tr("Bereits gemerkt", "Already saved")}`
    : ((typeof getStaticI18nText === "function" ? getStaticI18nText("homework.saveExerciseBtn") : "") || tr("Übung merken", "Save exercise"));
  if (labelEl) labelEl.textContent = text;
  else btn.textContent = text;
}

function isSameHomeworkLimit(a, b) {
  return (a?.limitValue || 0) === (b?.limitValue || 0) && (!a?.limitValue || a.limitType === b.limitType);
}

/** „Wie viel?“ und Hinweis im Teilen-Fenster. Lernpfade haben ihren Umfang schon, geteilte Einstellungen brauchen beides nicht. */
function renderHomeworkAssignmentFields(hw) {
  const isSettings = isSharedSettingsPayload(hw);
  document.getElementById("homeworkShareAssignment")?.classList.toggle("hidden", isSettings);
  document.getElementById("homeworkShareLimitBlock")?.classList.toggle("hidden", isSettings || isHomeworkPathPayload(hw));
  const noteInput = document.getElementById("homeworkShareNoteInput");
  if (noteInput) noteInput.value = hw.note || "";
  const group = document.getElementById("homeworkShareLimitGroup");
  if (!group) return;
  group.innerHTML = [null, ...HOMEWORK_LIMIT_CHOICES].map((choice, idx) => {
    const active = isSameHomeworkLimit(choice, hw);
    const label = choice ? formatMixStepLimit(choice) : tr("Ohne Vorgabe", "No target");
    return `<button type="button" class="k-filter-pill${active ? " active" : ""}" data-homework-limit="${idx}" aria-pressed="${active}">${escapeHtml(label)}</button>`;
  }).join("");
}

function setHomeworkShareLimit(choice) {
  if (!_activeHomeworkShareData) return;
  updateHomeworkShareData({ limitType: choice?.limitType, limitValue: choice?.limitValue });
  document.querySelectorAll("#homeworkShareLimitGroup [data-homework-limit]").forEach(btn => {
    setToggleActive(btn, isSameHomeworkLimit([null, ...HOMEWORK_LIMIT_CHOICES][Number(btn.dataset.homeworkLimit)], _activeHomeworkShareData));
  });
}

/** Umfang oder Hinweis geändert: Karte, QR-Code und Link ziehen sofort nach. */
function updateHomeworkShareData(changes) {
  const hw = sanitizeHomeworkPayload({ ..._activeHomeworkShareData, ...changes });
  if (!hw) return;
  _activeHomeworkShareData = hw;
  renderHomeworkShareResult(hw);
}

function renderHomeworkShareResult(hw) {
  const isPath = isHomeworkPathPayload(hw);
  const isSettings = isSharedSettingsPayload(hw);
  const url = buildHomeworkShareUrl(hw);
  renderHomeworkCardChips(document.getElementById("homeworkShareSummaryChips"), hw);
  const qrWrap = document.getElementById("homeworkShareQrWrap");
  if (qrWrap) {
    const qrSvg = renderQrCodeSvg(url, {
      ariaLabel: isSettings ? tr("QR-Code für diese Einstellungen", "QR code for these settings") : isPath ? tr("QR-Code für den Lernpfad", "QR code for the learning path") : isHomeworkAssignment(hw)
        ? tr("QR-Code für diese Hausaufgabe", "QR code for this homework")
        : tr("QR-Code für diese Übung", "QR code for this exercise")
    });
    const tooLong = hw.note
      ? tr("Für den QR-Code ist der Hinweis zu lang. Kürze ihn oder kopiere den Link.", "The note is too long for the QR code. Shorten it or copy the link.")
      : tr("Link ist für einen QR-Code zu lang – bitte kopieren.", "Link is too long for a QR code — please copy it.");
    // Nur beim Wechsel ansagen, nicht bei jedem Buchstaben
    if (!qrSvg && !qrWrap.querySelector(".homework-qr-fallback")) announceForScreenReader(tooLong);
    qrWrap.innerHTML = qrSvg || `<p class="homework-qr-fallback">${escapeHtml(tooLong)}</p>`;
  }
  const linkInput = document.getElementById("homeworkShareUrlInput");
  if (linkInput) linkInput.value = url;
}

function openHomeworkShareModal(payload = null) {
  const shared = sanitizeHomeworkPayload(payload || buildHomeworkPayloadFromCurrentExercise());
  if (!shared) return;
  const hw = isTeacherShareRole() && !isSharedSettingsPayload(shared) ? { ...shared, homework: true } : shared;
  _activeHomeworkShareData = hw;
  syncHomeworkRoleCopy();
  setHomeworkShareInfoExpanded(false);
  syncHomeworkShareSaveButton(hw);
  const isPath = isHomeworkPathPayload(hw);
  const isSettings = isSharedSettingsPayload(hw);
  const saveIntro = document.getElementById("homeworkShareSaveIntro");
  if (saveIntro) saveIntro.classList.toggle("hidden", isPath || isSettings);
  if (isSettings) {
    const heading = document.getElementById("homeworkShareTitle");
    const intro = document.getElementById("homeworkShareIntro");
    if (heading) heading.textContent = getStaticI18nText("settings.shareTitle");
    if (intro) intro.textContent = tr("Wer den QR-Code scannt oder den Link öffnet, sieht zuerst, was sich ändert, und entscheidet dann selbst. Name, Übungsstand und Ergebnisse stecken nicht im Link. Ist Lauscher als App installiert, lässt sich der Link dort unter Einstellungen → „Link einfügen“ einsetzen.", "Anyone who scans the QR code or opens the link first sees what will change and then decides. The link does not contain names, progress or results. If Lauscher is installed as an app, the link can be used there under Settings → “Paste link”.");
  }
  if (isPath) {
    const heading = document.getElementById("homeworkShareTitle");
    const intro = document.getElementById("homeworkShareIntro");
    if (heading) heading.textContent = tr("Lernpfad teilen", "Share learning path");
    if (intro) intro.textContent = tr("Teile den Link oder QR-Code zum Lernpfad oder zur Etappe, ganz ohne Konto oder Server.", "Share the link or QR code for the learning path or stage, without an account or server.");
  }

  const titleEl = document.getElementById("homeworkShareSummaryTitle");
  const shareBtn = document.getElementById("homeworkShareNativeBtn");

  if (titleEl) {
    const modeLabel = getHomeworkSummaryTitle(hw);
    titleEl.textContent = hw.title ? `${hw.title} — ${modeLabel}` : modeLabel;
  }
  renderHomeworkAssignmentFields(hw);
  renderHomeworkShareResult(hw);
  if (shareBtn) {
    const canNativeShare = Boolean(
      (typeof getCapacitorNativePlugin === "function" && getCapacitorNativePlugin("Share")) ||
      (typeof navigator !== "undefined" && typeof navigator.share === "function")
    );
    shareBtn.classList.toggle("hidden", !canNativeShare);
  }

  const prevModal = getOpenModalName();
  setModalVisibility("homeworkShare");
  if (prevModal) replaceAppHistory("homeworkShare");
  else pushAppHistory("homeworkShare");
}

function openHomeworkShareForLearningPath(pathId, stageNumber) {
  openHomeworkShareModal({ kind: "path", path: pathId, stage: stageNumber });
}

function openHomeworkShareForMix(mixId) {
  const mix = (state.profile?.mixes || []).find(m => m.id === mixId);
  if (!mix) return;
  const payload = buildHomeworkPayloadFromMix(mix);
  if (payload) openHomeworkShareModal(payload);
}

function openHomeworkShareForSavedExercise(savedId) {
  const entry = (state.profile?.savedExercises || []).find(e => e.id === savedId);
  if (!entry) return;
  const payload = buildHomeworkPayloadFromSavedExercise(entry);
  if (payload) openHomeworkShareModal(payload);
}

async function copyHomeworkShareLink() {
  const input = document.getElementById("homeworkShareUrlInput");
  const url = input?.value || (_activeHomeworkShareData ? buildHomeworkShareUrl(_activeHomeworkShareData) : "");
  if (!url) return;
  const copied = typeof copyTextToClipboard === "function" ? await copyTextToClipboard(url) : false;
  if (copied) {
    const toastMsg = isSharedSettingsPayload(_activeHomeworkShareData) ? tr("Link kopiert", "Link copied") : isHomeworkPathPayload(_activeHomeworkShareData) ? tr("Lernpfad-Link kopiert", "Learning path link copied") : isHomeworkAssignment(_activeHomeworkShareData)
      ? tr("Hausaufgaben-Link kopiert", "Homework link copied")
      : tr("Übungs-Link kopiert", "Exercise link copied");
    showAppToast(`✓ ${toastMsg}`, "success");
  } else if (input) {
    input.focus();
    input.select();
    showAppToast(tr("Bitte Link manuell kopieren", "Please copy the link manually"), "error");
  }
}

async function triggerHomeworkNativeShare() {
  if (!_activeHomeworkShareData) return;
  const url = buildHomeworkShareUrl(_activeHomeworkShareData);
  const hw = _activeHomeworkShareData;
  const isPath = isHomeworkPathPayload(hw);
  const modeLabel = getHomeworkSummaryTitle(hw);
  const isSettings = isSharedSettingsPayload(hw);
  const title = isSettings ? modeLabel : isPath ? tr("Lauscher Lernpfad", "Lauscher Learning Path") : isHomeworkAssignment(hw)
    ? tr("Lauscher Hausaufgabe", "Lauscher Homework")
    : tr("Lauscher Übung", "Lauscher Exercise");
  const text = isSettings ? [hw.title, modeLabel].filter(Boolean).join(" · ")
    : isPath ? [hw.title, modeLabel, ...formatHomeworkSummaryChips(hw), hw.note].filter(Boolean).join(" · ")
    : [`${modeLabel} (${getHomeworkLevelDisplay(hw)})`, hw.limitValue ? formatMixStepLimit(hw) : "", hw.note].filter(Boolean).join(" · ");

  const sharePlugin = typeof getCapacitorNativePlugin === "function" ? getCapacitorNativePlugin("Share") : null;
  try {
    if (sharePlugin) {
      await sharePlugin.share({ title, text, url, dialogTitle: title });
      return;
    }
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      await navigator.share({ title, text, url });
      return;
    }
  } catch (err) {
    if (typeof isShareCancelError === "function" && isShareCancelError(err)) return;
  }
  await copyHomeworkShareLink();
}

function openHomeworkStartModal(hw, { fromUrl = false } = {}) {
  if (isSharedSettingsPayload(hw)) return openSettingsReceiveModal(hw, { fromUrl });
  // Schon beim Öffnen leeren: Beim Schließen führt „Zurück“ sonst auf die Adresse mit dem Link, und die Karte ginge wieder auf
  if (fromUrl) clearHomeworkUrlHash();
  const clean = sanitizeHomeworkPayload(hw);
  if (!clean) return false;
  _activeHomeworkStartData = clean;
  syncHomeworkRoleCopy();

  const mascotEl = document.getElementById("homeworkStartMascot");
  const titleEl = document.getElementById("homeworkStartModeTitle");
  const customTitleEl = document.getElementById("homeworkStartCustomTitle");
  const saveMixBtn = document.getElementById("homeworkStartSaveMixBtn");
  const launchBtn = document.getElementById("homeworkStartLaunchBtn");
  const explorerHintEl = document.getElementById("homeworkStartExplorerHint");
  const allowed = isHomeworkAllowedInExplorer(clean);
  const isPath = isHomeworkPathPayload(clean);
  const active = isPath && state.profile?.learningPath?.activeId === clean.path;
  const heading = document.getElementById("homeworkStartHeading");
  if (heading) heading.textContent = getHomeworkCardHeading(clean);

  if (mascotEl && typeof getMascotSVG === "function") {
    mascotEl.innerHTML = getMascotSVG("happy", { slot: "homework" });
  }
  if (titleEl) {
    titleEl.textContent = getHomeworkSummaryTitle(clean);
  }
  if (customTitleEl) {
    customTitleEl.textContent = clean.title || "";
    customTitleEl.classList.toggle("hidden", !clean.title);
  }
  renderHomeworkCardChips(document.getElementById("homeworkStartChips"), clean);
  renderHomeworkNote("homeworkStartNote", "homeworkStartNoteText", clean);
  // Im Entdecker-Modus gesperrte Hausaufgabe: Start aus, Hinweis an (Merken bleibt möglich – die gemerkte Übung
  // erscheint erst wieder, wenn sie freigegeben ist)
  if (launchBtn) {
    launchBtn.disabled = !allowed;
    launchBtn.textContent = isPath
      ? (active ? (clean.stage ? tr("Etappe öffnen", "Open stage") : tr("Pfad öffnen", "Open path")) : tr("Pfad aktivieren & öffnen", "Activate & open path"))
      : ((typeof getStaticI18nText === "function" ? getStaticI18nText("homework.startLaunchBtn") : "") || tr("▶ Loslegen", "▶ Get started"));
  }
  if (explorerHintEl) {
    explorerHintEl.textContent = allowed ? "" : getHomeworkExplorerBlockedText(clean);
    explorerHintEl.classList.toggle("hidden", allowed);
  }
  if (saveMixBtn) {
    const alreadySaved = !isPath && typeof isExerciseAlreadySaved === "function" && isExerciseAlreadySaved(clean);
    saveMixBtn.classList.toggle("hidden", isPath && (active || !allowed));
    saveMixBtn.disabled = alreadySaved;
    saveMixBtn.textContent = isPath ? tr("Nur ansehen", "View only") : alreadySaved
      ? `✓ ${tr("Bereits gemerkt", "Already saved")}`
      : ((typeof getStaticI18nText === "function" ? getStaticI18nText("homework.saveExerciseBtn") : "") || tr("Übung merken", "Save exercise"));
  }

  renderSharedLinkAppHint("homeworkStartAppHint", { show: fromUrl, hash: encodeHomeworkHash(clean) });

  const prevModal = getOpenModalName();
  setModalVisibility("homeworkStart");
  if (prevModal) replaceAppHistory("homeworkStart");
  else pushAppHistory("homeworkStart");
  return true;
}

function capturePendingHomeworkFromLocation() {
  if (typeof window === "undefined" || !window.location) return null;
  try {
    const parsed = parseHomeworkHash(window.location.hash);
    if (parsed) _pendingHomeworkFromUrl = parsed;
    return parsed;
  } catch (_) {
    return null;
  }
}

function consumePendingHomeworkIfAny() {
  if (!_pendingHomeworkFromUrl) return false;
  const hw = _pendingHomeworkFromUrl;
  _pendingHomeworkFromUrl = null;
  return openHomeworkStartModal(hw, { fromUrl: true });
}

/** Übungs-Link im offenen Willkommens-Assistenten: siehe offerHomeworkInWelcome (js/onboarding.js). */
function keepHomeworkForLater(hw) {
  _pendingHomeworkFromUrl = hw;
}

/** Wartende Hausaufgabe für den Willkommens-Assistenten. Sie bleibt liegen, bis sie dort startet oder danach als Karte kommt. */
function getPendingHomework() {
  return _pendingHomeworkFromUrl && !isSharedSettingsPayload(_pendingHomeworkFromUrl) ? _pendingHomeworkFromUrl : null;
}

function clearPendingHomework() {
  _pendingHomeworkFromUrl = null;
}

/** Geteilte Einstellungen aus dem Link für den Willkommens-Assistenten (Übungen: siehe getPendingHomework). */
function takePendingSharedSettings() {
  if (!isSharedSettingsPayload(_pendingHomeworkFromUrl)) return null;
  const payload = _pendingHomeworkFromUrl;
  _pendingHomeworkFromUrl = null;
  return payload;
}

function hasPendingHomeworkFromUrl() {
  return Boolean(_pendingHomeworkFromUrl);
}

function initHomeworkControls() {
  syncHomeworkRoleCopy();
  initSettingsShareControls();
  document.getElementById("shareHomeworkHeaderBtn")?.addEventListener("click", () => {
    openHomeworkShareModal();
  });

  document.getElementById("closeHomeworkShareBtn")?.addEventListener("click", () => {
    closeActiveModal();
  });
  document.getElementById("homeworkShareInfoBtn")?.addEventListener("click", () => {
    const panel = document.getElementById("homeworkShareInfoPanel");
    const isCurrentlyOpen = Boolean(panel && !panel.classList.contains("hidden"));
    setHomeworkShareInfoExpanded(!isCurrentlyOpen);
  });
  document.getElementById("homeworkShareSaveBtn")?.addEventListener("click", () => {
    if (!_activeHomeworkShareData || isHomeworkPathPayload(_activeHomeworkShareData) || typeof saveExerciseToProfile !== "function") return;
    const { entry, alreadyExists } = saveExerciseToProfile(_activeHomeworkShareData, {
      title: _activeHomeworkShareData.title || ""
    });
    if (entry) {
      const btn = document.getElementById("homeworkShareSaveBtn");
      const labelEl = document.getElementById("homeworkShareSaveBtnLabel");
      if (btn) {
        btn.disabled = true;
        btn.classList.add("is-saved");
      }
      if (labelEl) {
        labelEl.textContent = alreadyExists
          ? `✓ ${tr("Bereits gemerkt", "Already saved")}`
          : `✓ ${tr("Übung gemerkt", "Exercise saved")}`;
      }
      showAppToast(
        alreadyExists
          ? tr("Diese Übung ist bereits gemerkt.", "This exercise is already saved.")
          : `✓ ${tr("Übung gemerkt – unter Konto → Schnellstart & Mixe verfügbar", "Exercise saved — available in Account → Quick Start & Mixes")}`,
        "success"
      );
    }
  });
  document.getElementById("homeworkShareLimitGroup")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-homework-limit]");
    if (btn) setHomeworkShareLimit([null, ...HOMEWORK_LIMIT_CHOICES][Number(btn.dataset.homeworkLimit)]);
  });
  document.getElementById("homeworkShareNoteInput")?.addEventListener("input", (e) => {
    updateHomeworkShareData({ note: e.target.value });
  });
  document.getElementById("homeworkShareCopyBtn")?.addEventListener("click", () => {
    copyHomeworkShareLink();
  });
  document.getElementById("homeworkShareNativeBtn")?.addEventListener("click", () => {
    triggerHomeworkNativeShare();
  });
  document.getElementById("homeworkShareUrlInput")?.addEventListener("click", (e) => {
    e.target.select?.();
  });

  document.getElementById("closeHomeworkStartBtn")?.addEventListener("click", () => {
    clearHomeworkUrlHash();
    closeActiveModal();
  });
  document.getElementById("homeworkStartLaterBtn")?.addEventListener("click", () => {
    clearHomeworkUrlHash();
    closeActiveModal();
  });
  document.getElementById("homeworkStartLaunchBtn")?.addEventListener("click", () => {
    if (!isHomeworkPathPayload(_activeHomeworkStartData) && typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
    if (_activeHomeworkStartData) {
      // Gesperrt (Entdecker-Modus): Karte bleibt offen, damit der Hinweis sichtbar bleibt
      if (applyHomeworkConfigAndLaunch(_activeHomeworkStartData)) _activeHomeworkStartData = null;
    } else {
      closeActiveModal();
    }
  });
  document.getElementById("homeworkStartCopyBtn")?.addEventListener("click", () => copyReceivedSettingsLink(_activeHomeworkStartData));
  document.getElementById("homeworkStartSaveMixBtn")?.addEventListener("click", (e) => {
    if (!_activeHomeworkStartData) return;
    if (isHomeworkPathPayload(_activeHomeworkStartData)) {
      if (applyHomeworkConfigAndLaunch(_activeHomeworkStartData, { activatePath: false })) _activeHomeworkStartData = null;
      return;
    }
    const saved = saveHomeworkAsProfileMix(_activeHomeworkStartData);
    if (saved) {
      const btn = e.currentTarget;
      if (btn) {
        btn.disabled = true;
        btn.textContent = `✓ ${tr("Übung gemerkt", "Exercise saved")}`;
      }
      const savedMsg = isHomeworkReceiveRole()
        ? tr("Hausaufgabe lokal gemerkt", "Homework saved locally")
        : tr("Übung lokal gemerkt", "Exercise saved locally");
      showAppToast(`✓ ${savedMsg}`, "success");
    }
  });

  // Laufende App reagiert auch auf nachträgliche Hash-Änderungen (z. B. neuer Link im selben Tab)
  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("hashchange", () => {
      const hw = parseHomeworkHash(window.location.hash);
      if (!hw) return;
      if (isWelcomeOnboardingOpen() && !isSharedSettingsPayload(hw)) offerHomeworkInWelcome(hw);
      else openHomeworkStartModal(hw, { fromUrl: true });
    });
  }
}
