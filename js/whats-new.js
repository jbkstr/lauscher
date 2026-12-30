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
    version: "0.69.0-beta",
    date: "2026-12-30",
    de: [
      "Lauscher als App unter lauscher.app: Schritt-für-Schritt-Anleitung für den Home-Bildschirm (mit Fortschritt-Übernahme) und neue Android-Downloadseite unter lauscher.app/android.",
      "Hausaufgaben mit Umfang („10 Aufgaben“ oder „5 Min.“), eigenem Hinweis und der neuen Karte „Für deine Stunde“ als kurze Übersicht für den Unterricht.",
      "Neue Pille „Auswahl“ in vielen Hörübungen: gezielt nur ausgewählte Antworten oder deine letzten Verwechslungen üben – auch direkt nach einem Fehler.",
      "„Noch nachhören“ nach dem ersten Übetag im Lernpfad, sanfterer Einstieg bei melodischen Intervallen und neue Schritte für eigene Songs und Notenlesen in Lernpfaden.",
      "Neues App-Icon sowie überarbeitete Bonus-Themes („Konzertsaal“ in Samt und Gold, „Analog-Studio“ in gebürstetem Metall)."
    ],
    en: [
      "Lauscher as an app at lauscher.app: browser-specific guide for adding it to your home screen (including bringing your progress along) and a new Android download page at lauscher.app/android.",
      "Homework now supports an amount (“10 tasks” or “5 min”), a short note, and the new “For your lesson” summary card.",
      "New “Answers” chip across many listening exercises: practice only the answers you choose or your recent mix-ups — also offered right after a mistake.",
      "“Listen a little longer” after your first day in a learning path, gentler starts for melodic intervals, and new own-song and reading-music steps in learning paths.",
      "Refreshed app icon and redesigned bonus themes (“Concert Hall” in velvet and gold, “Analog Studio” in brushed metal)."
    ]
  },
  {
    version: "0.68.0-beta",
    date: "2026-12-30",
    de: [
      "Neue Übungen: „Welcher Akkord passt?“ (Kadenzen), „Tonleitern bilden“ (Noten) und „Stell dir die Quinte vor“ fürs innere Hören ohne Mikrofon.",
      "Sanfter Einstieg und Wiedereinstieg: Beim ersten Start beginnt alles mit einem Klang; nach einer längeren Pause begrüßt dich Lauschebär mit drei leichten Aufgaben ohne Druck.",
      "Freiwillige Hörhilfen für Dur/Moll und Quarte/Quinte sowie eine neue Hörlektion für deine ersten vier Intervalle.",
      "„Nur hören“ klappt jetzt komplett ohne Hinsehen (mit klingender Lösung und aktivem Bildschirm), und der automatische Hörvergleich nach Fehlern ist standardmäßig an.",
      "Lernpfade zeigen jetzt anschaulich, wie Häkchen entstehen, und machen beim Weiterüben genau dort weiter, wo du aufgehört hast."
    ],
    en: [
      "New exercises: “Which chord fits?” (Cadences), “Writing scales” (Notation), and “Imagine the fifth” for inner hearing without a microphone.",
      "Gentle start and return: first launch begins with a sound right away, and after a longer break Lauschebär welcomes you back with three easy, no-pressure tasks.",
      "Voluntary listening comparisons for major/minor and fourths/fifths, plus a new listening lesson for your first four intervals.",
      "“Listen Only” now works without looking at the screen (with audible answers and screen wake lock), and automatic comparison after mistakes is on by default.",
      "Learning paths now explain visually how checkmarks work and pick up right where you left off."
    ]
  },
  {
    version: "0.67.0-beta",
    date: "2026-12-28",
    de: [
      "„Wechselndes Instrument“ unter Lautstärke spielt jede Aufgabe abwechselnd mit Klavier, Gitarre, Streichern, Blechbläsern oder Stimme; deine Instrumentenwahl bleibt beim Neustart erhalten.",
      "Schnelltests in Lernpfaden lassen dich bekannte Übungen einer Stufe abkürzen; bereits gemeisterte höhere Stufen zählen nun automatisch für leichtere mit.",
      "Neuer Wissensartikel zur Kodály-Methode mit Hörbeispielen, Handzeichen und Rhythmussilben.",
      "Neuer Hörvergleich nach Fehlern in den Einstellungen sowie eine größere Anzeige im Modus „Heute nur hören“.",
      "Einheitliche Übungsnamen in der gesamten App und eine übersichtlichere Tagesübersicht im Übe-Kalender."
    ],
    en: [
      "“Rotating Instrument” under Volume alternates each task across piano, guitar, strings, brass, and voice; your instrument selection is now saved across restarts.",
      "Quick tests in learning paths let you check off exercises you already know, and mastering a higher level now counts toward lower levels too.",
      "New Knowledge article on the Kodály Method with audio examples, hand signs, and rhythm syllables.",
      "New “Play comparison after mistakes” setting and larger sound labels in “Just listening today”.",
      "Consistent exercise names throughout the app and a cleaner day overview in the practice calendar."
    ]
  },
  {
    version: "0.66.0-beta",
    date: "2026-12-28",
    de: [
      "Sieben neue Sprachen: Dänisch, Finnisch, Brasilianisches Portugiesisch, Tschechisch, Ungarisch, Japanisch und Koreanisch – samt Musikbegriffen, Eselsbrücken und eigenen Schriften.",
      "Größere Tippflächen in kompakten Übungsansichten und übersichtlichere Lautstärkeregler beim Bordun.",
      "Korrekturen bei Akkordnamen (Niederländisch), Hörbeispielen im Tonarten-Atlas und beim Wechsel zurück zur Android-App."
    ],
    en: [
      "Seven new languages: Danish, Finnish, Brazilian Portuguese, Czech, Hungarian, Japanese, and Korean — complete with local music terms, mnemonics, and dedicated typefaces.",
      "Larger touch targets in compact exercise layouts and cleaner interval volume controls in the Drone tool.",
      "Fixes for chord names in Dutch, audio examples in the key atlas, and returning cleanly to the Android app."
    ]
  },
  {
    version: "0.65.0-beta",
    date: "2026-12-27",
    de: [
      "Vier neue Studio-Übungen im Band-Mix: EQ, Lautstärke-Balance, Hall & Raumtiefe sowie Kompression & Dynamik – plus zwei neue Studio-Prüfungen.",
      "Sieben neue interaktive Hör-Artikel im Wissensbereich, z. B. zu Shepard-Skala, Grundton-Wahrnehmung, Takteins und warum Dur auch traurig klingen kann.",
      "Neue Android-Widgets im Lauscher-Design für Startseite, Übe-Kalender, Weiterüben, Tagesrunde und Lernpfad.",
      "Melodiediktat mit größerer, klarerer Notenschrift und übergebundenen Noten über den Taktstrich; Spielzeichen-Stufe 3 jetzt auch abwärts."
    ],
    en: [
      "Four new studio ear-training exercises on band mixes: EQ, Volume Balance, Reverb Depth & Space, and Compression & Dynamics — plus two new studio exams.",
      "Seven new interactive listening articles in Knowledge, covering the Shepard scale, missing fundamental, finding beat one, and why major can sound sad.",
      "New Android home screen widgets matching your theme for Home Hub, Practice Overview, Continue Practicing, Daily Round, and Learning Path.",
      "Larger, clearer notation in Melody Dictation with ties across the bar line, and descending pairs in “Playing Symbols” level 3."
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
