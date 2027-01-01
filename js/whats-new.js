/**
 * Lauscher • „Was ist neu?“ (kurze, vereinfachte Änderungsübersicht im Über-Fenster)
 *
 * Zeigt die letzten 5 Releases (LAUSCHER_WHATS_NEW_MAX_RELEASES) in schlichter, nutzerverständlicher
 * Sprache – Deutsch für „de“, Englisch für alle anderen App-Sprachen.
 *
 * Bei jedem Release pflegen (RELEASING.md):
 *  1. Neuen Eintrag ganz oben in LAUSCHER_WHATS_NEW_RELEASES ergänzen (3–5 kurze Punkte in DE & EN,
 *     verständlich für Lernende statt Entwickler-Notizen).
 *  2. version exakt wie in version.js (LAUSCHER_VERSION.name), date als JJJJ-MM-TT.
 *  3. Älteste Einträge kürzen, sodass höchstens LAUSCHER_WHATS_NEW_MAX_RELEASES (5) bleiben.
 * Der Projekt-Check prüft automatisch, dass der oberste Eintrag zu version.js passt.
 */

"use strict";

const LAUSCHER_WHATS_NEW_MAX_RELEASES = 5;

const LAUSCHER_WHATS_NEW_RELEASES = [
  {
    version: "0.74.0-beta",
    date: "2027-01-01",
    de: [
      "Theorie mit Grafiken statt langer Texte: Fast alle Wissens-Module zeigen dir jetzt interaktive Bilder zum Antippen und Anhören – von Intervallen, Akkorden und Tonleitern über Rhythmus und Notenschrift bis zu Gesang, Physik und Mixing.",
      "Neu in „Produktion & Mixing“: Mono und Stereo im Vergleich, das Stereodreieck mit Sweet Spot und Surround von 5.1 bis 7.1.4 – mit Kopfhörern aus jeder Richtung hörbar.",
      "Geräte schon beim Start verbinden: Wer Lauscher bereits auf einem anderen Gerät nutzt, kann den Code direkt nach der Sprachwahl eingeben und die Einrichtungsfragen überspringen.",
      "Lebendigere Startseite: Die Notenlinien fließen sanft mit dezentem Lichtreflex und eigenen Effekten für Konzertsaal, Analog-Studio, Mitternachts-Jazz und Klangkosmos. Nach 1, 5 und 15 Übungsminuten erscheinen neue Noten mit einem kurzen Lichtimpuls.",
      "Klarerer Einstieg bei „Tabs lesen“: Stufe 1 zeigt nur leere Saiten (immer 0), markiert die gesuchte Linie und fragt direkt nach ihrem Namen. Gegriffene Töne starten ab Stufe 2."
    ],
    en: [
      "Theory with pictures instead of long text: almost every knowledge module now explains ideas through interactive graphics you can tap and hear — from intervals, chords and scales to rhythm, notation, singing, physics and mixing.",
      "New in “Production & Mixing”: mono and stereo side by side, the stereo triangle with its sweet spot, and surround from 5.1 to 7.1.4 you can hear from every direction on headphones.",
      "Connect devices right during setup: if you already use Lauscher on another device, enter its code right after choosing your language to bring your progress along without answering the setup questions.",
      "A livelier home screen: the staff gently flows with a subtle reflection and dedicated looks for Concert Hall, Analog Studio, Midnight Jazz and Sound Cosmos. After 1, 5 and 15 minutes of practice, new notes appear with a brief pulse of light.",
      "Clearer start in “Reading tabs”: level 1 uses open strings only (every number is 0), highlights the string in question and asks directly for its name. Fretted notes begin at level 2."
    ]
  },
  {
    version: "0.73.0-beta",
    date: "2027-01-01",
    de: [
      "Verbundene Geräte gleichen sich jetzt regelmäßig ab: etwa alle fünf Minuten, solange Lauscher offen ist. Nie mitten in einer Übung oder Prüfung.",
      "Lieber selbst entscheiden? Schalte „Automatisch abgleichen“ aus: Konto → Lokal & Privat → „Geräte abgleichen“. Dann gleicht dieses Gerät nur ab, wenn du auf „Jetzt abgleichen“ tippst.",
      "Geteilte Links öffnen sich, wo du möchtest: In der Android-App wählst du unter Einstellungen → App & Daten, ob Hausaufgaben, Einstellungen und Abgleich-Links in der App oder im Browser aufgehen."
    ],
    en: [
      "Connected devices now sync regularly: about every five minutes while Lauscher is open. Never in the middle of an exercise or exam.",
      "Prefer to decide for yourself? Turn off “Sync automatically” under Account → Local & Private → “Sync devices”. This device then only syncs when you tap “Sync now”.",
      "Shared links open where you want: in the Android app, choose under Settings → App & Data whether homework, settings and sync links open in the app or in your browser."
    ]
  },
  {
    version: "0.72.0-beta",
    date: "2027-01-01",
    de: [
      "„Geräte abgleichen“ gibt es jetzt auch in der Android-App: Übe in der App und mach am Computer auf lauscher.app weiter. Du findest es unter Konto → Lokal & Privat.",
      "So verbindest du Geräte: Starte den Abgleich auf dem Gerät mit deinem bisherigen Stand und gib den Code auf den anderen ein. Der Fortschritt von beiden bleibt erhalten.",
      "Freiwillig und verschlüsselt: Die App verbindet sich nur dann mit lauscher.app, wenn du den Abgleich einschaltest. Lesen können die Daten nur deine Geräte."
    ],
    en: [
      "“Sync devices” is now in the Android app, too: practice in the app and carry on at lauscher.app on your computer. You find it under Account → Local & Private.",
      "How to connect devices: start syncing on the device that has your progress, then enter the code on the others. Progress from both is kept.",
      "Optional and encrypted: the app only connects to lauscher.app if you turn on syncing. Only your devices can read the data."
    ]
  },
  {
    version: "0.71.0-beta",
    date: "2027-01-01",
    de: [
      "Sicherungen zusammenführen: Beim Laden eines Profils kannst du zwei Geräte verbinden. Fortschritte, Prüfungen, Meilensteine und eigene Themes bleiben von beiden erhalten, ohne dass etwas doppelt zählt.",
      "Geräte abgleichen auf lauscher.app: Über Konto → Lokal & Privat → „Geräte abgleichen“ hältst du deinen Lernstand per Code oder QR-Code auf Handy, Tablet und Computer synchron – freiwillig, ohne Konto und verschlüsselt.",
      "Neue Kontaktadresse: Nachrichten an den Entwickler gehen jetzt an info@lauscher.app (auch in Impressum, Datenschutz, Nutzungsbedingungen, Seite für Lehrkräfte und Barrierefreiheit)."
    ],
    en: [
      "Merge backups: when you load a backup, you can now combine it with the profile on this device. Progress, exams, milestones, and custom themes from both are kept without counting anything twice.",
      "Sync devices on lauscher.app: under Account → Local & Private → “Sync devices”, keep your progress in sync across phone, tablet, and computer with a code or QR code — optional, account-free, and encrypted.",
      "New contact address: messages to the developer now go to info@lauscher.app (updated in the legal notice, privacy policy, terms of use, teacher page, and accessibility statement)."
    ]
  },
  {
    version: "0.70.0-beta",
    date: "2027-01-01",
    de: [
      "Diktat wie in der echten Prüfung: In den Kombi-Prüfungen „Leistungsfach“ und „Hochschule · Grundlagen“ läuft jedes Diktat erst komplett, dann jeden Takt dreimal mit Schreibpause und zum Schluss noch einmal komplett.",
      "Neue Seiten und Übersicht: „Lauscher entdecken“ (lauscher.app/entdecken) mit sechs Hörvergleichen, eine eigene Seite für Lehrkräfte (lauscher.app/lehrkraefte) sowie „Was ist neu?“ direkt unter „Über Lauscher“.",
      "Einfachere Einführung und erste Übungen mit Zeichnungen zum Anhören, schnellerer App-Start und gezielter Paar-Vergleich am Anfang von „Gerade knifflig“.",
      "Neues Pride-Theme „Tutti Frutti“ (hell und dunkel sofort wählbar) sowie bessere Bedienbarkeit bei starkem Zoom, beim Notenlesen mit Screenreader und größeren Tippflächen.",
      "Große Fach- und Fehlerprüfung: sauberere Chorstimme, genauere Texte, Liedbeispiele und Tonnamen in allen 21 Sprachen sowie zuverlässiger Offline-Start schon nach dem ersten Besuch."
    ],
    en: [
      "Dictation like a real exam: in “Advanced School” and “College Foundations”, each dictation plays through once, then each bar three times with a pause to write, then once more in full.",
      "New pages and overview: “Discover Lauscher” (lauscher.app/entdecken) with six listening comparisons, a dedicated page for teachers (lauscher.app/teachers), and “What’s New” inside “About Lauscher”.",
      "Simpler welcome steps and first exercises with illustrated listening cards, faster startup, and a focused two-answer comparison at the start of “Tricky right now”.",
      "New Pride theme “Tutti Frutti” (light and dark from day one) plus accessibility improvements for high zoom, screen-reader note descriptions, and larger touch targets.",
      "Major accuracy and offline polish: better-tuned choir voice, more precise explanations, song examples and note names in all 21 languages, and reliable offline use right from the first visit."
    ]
  }
];

function formatWhatsNewDate(isoDate, docLang) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || "").trim());
  if (!m) return String(isoDate || "");
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (docLang === "de") {
    return `${String(day).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year}`;
  }
  try {
    const dt = new Date(Date.UTC(year, month - 1, day));
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC"
    }).format(dt);
  } catch (_) {
    return `${year}-${m[2]}-${m[3]}`;
  }
}

/**
 * Liefert die aufbereiteten Änderungsnotizen in Deutsch (für „de“) oder Englisch (alle anderen Sprachen).
 */
function getWhatsNewData(lang = "de") {
  const useDe = lang === "de";
  const docLang = useDe ? "de" : "en";
  const releases = LAUSCHER_WHATS_NEW_RELEASES.slice(0, LAUSCHER_WHATS_NEW_MAX_RELEASES).map((entry) => {
    const items = useDe && Array.isArray(entry.de) && entry.de.length
      ? entry.de
      : (Array.isArray(entry.en) ? entry.en : []);
    return {
      version: String(entry.version || ""),
      date: String(entry.date || ""),
      dateLabel: formatWhatsNewDate(entry.date, docLang),
      items: items.slice()
    };
  });
  return {
    lang: docLang,
    showLangNotice: lang !== "de" && lang !== "en",
    releases
  };
}
