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
    version: "0.75.0-beta",
    date: "2027-01-02",
    de: [
      "QR-Code direkt scannen: In „Geräte abgleichen“ kannst du die Kamera jetzt direkt in Lauscher öffnen – auch schon bei der Einrichtung. Das Bild wird nur auf deinem Gerät gelesen und nie gespeichert oder gesendet. Die Code-Eingabe klappt weiterhin.",
      "Zum Aktualisieren nach unten ziehen: Auf den Übersichtsseiten (Start, Kategorie, Lernpfade, Werkzeuge, Wissen, Konto) zieht ein Wisch nach unten den Geräte-Abgleich sofort an und prüft auf Updates – im Browser direkt, in der Android-App mit Hinweis auf eine neue APK.",
      "Sparsamerer Hintergrund-Abgleich: Ist Lauscher offen, gleichen sich verbundene Geräte nun alle zehn statt alle fünf Minuten automatisch ab – jederzeit sofort per Ziehen nach unten.",
      "Kleine Verbesserungen & Stabilität: zentrierte Noten in der Einführung, bessere Sicherheit und Auffindbarkeit im Netz sowie zuverlässiges Öffnen und Schließen von Fenstern direkt nach dem Start."
    ],
    en: [
      "Scan QR codes directly: in “Sync devices”, you can now open the camera right inside Lauscher — also during setup. The image is read only on your device and never stored or sent. Entering the code still works.",
      "Pull to refresh: on overview screens (Home, Category, Learning Paths, Tools, Knowledge, Account), pulling down syncs connected devices right away and checks for updates — installing directly in the browser, or offering a link to a newer APK in the Android app.",
      "Lighter background sync: while Lauscher stays open, connected devices now sync every ten minutes instead of every five — and anytime on demand with pull to refresh.",
      "Polish & stability: centered notes in the setup icons, improved web security and discoverability, and windows opening and closing reliably right after startup."
    ]
  },
  {
    version: "0.74.1-beta",
    date: "2027-01-02",
    de: [
      "Anleitungen „So funktioniert’s“ zum Ausprobieren: Fast alle Übungs-Anleitungen zeigen jetzt kleine Probe-Aufgaben und Grafiken zum Antippen und Anhören statt langer Texte – inklusive Aufwärmphasen, Stimmumfängen und Tab-Symbolen.",
      "„Feedback geben“ in „Über Lauscher“ und in den Einstellungen: Schick Fehler, Ideen oder anderes direkt per E-Mail an feedback@lauscher.app. Lauscher zeigt vorher, welche Infos mitgehen, und du kannst sie vor dem Senden löschen.",
      "Wissen & Seiten im Netz: Alle 34 Wissensartikel gibt es jetzt als eigene Seiten in allen 21 Sprachen, dazu neue Seiten für Nachschlagewerk, Werkzeuge und Übe-Ziele auf Deutsch und Englisch.",
      "Schnellerer Start: Lauscher lädt im Browser spürbar zügiger – besonders beim ersten Besuch und auf langsamen Verbindungen.",
      "Griffbrett klarer beim Abspielen: Läuft eine Tonleiter, bleiben nur die gespielten Töne farbig und alle anderen treten kurz zurück."
    ],
    en: [
      "Interactive “How it works” guides: almost every exercise guide now lets you try small sample tasks and tap graphics to listen instead of reading long texts — including warm-up phases, vocal ranges and tab symbols.",
      "“Give Feedback” in “About Lauscher” and Settings: send bugs, ideas or other notes straight by email to feedback@lauscher.app. Lauscher shows which details go along, and you can delete them before sending.",
      "Knowledge & pages on the web: all 34 knowledge articles now have their own pages in all 21 languages, alongside new German and English pages for reference guides, music tools and practice goals.",
      "Faster startup: Lauscher loads noticeably quicker in the browser — especially on your first visit and on slower connections.",
      "Clearer fretboard playback: while a scale plays, only the notes of the run stay highlighted and all others step back."
    ]
  },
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
