/**
 * Lauscher • Rechtstexte (Impressum, Datenschutzerklärung, Nutzungsbedingungen & Lizenzen)
 *
 * Einzige Textquelle für Impressum, Datenschutzerklärung, Nutzungsbedingungen und Open-Source-Lizenzen:
 * Alle vier werden in der App im Über-Fenster angezeigt (js/navigation.js → openAboutLegal) sowie auf den
 * öffentlichen Seiten imprint.html, privacy.html, terms.html und licenses.html.
 *
 * Vom Betreiber freigegeben, ohne anwaltliche Prüfung: Impressum und Datenschutz am 23.12.2026,
 * Nutzungsbedingungen am 26.12.2026. Offen und bei Änderungen zu beachten:
 *  - Bei Änderungen das Datum („Stand“) anpassen.
 *  - Ko-fi erst wieder beschreiben (DE + EN), wenn ABOUT_SUPPORT_ENABLED (js/navigation.js) an ist.
 *  - Nutzungsbedingungen: Die Haftung (§§ 521, 523, 524 BGB) passt nur, solange Lauscher nichts kostet und
 *    keine Nutzerdaten beim Betreiber landen. Vor Spenden, Käufen oder Datenübertragung neu fassen.
 *  - Lizenzen: Bei neuen Bibliotheken, Schriftarten, Plugins oder Klang-Samples nachpflegen.
 *  - Danach in LAUSCHER_LEGAL_DRAFT nur das geprüfte Dokument auf false setzen (Entwurfs-Hinweis aus).
 *  - Vor TestFlight, Play-Tests oder Store-Start: Absturzberichte beschreiben, mit Rechtsgrundlage und Frist.
 *  - Beim Verknüpfen von „App bewerten“ den jeweiligen App-Store ergänzen.
 *  - Impressumspflicht (§ 5 DDG) für App und Website mitklären lassen.
 *  - Store-Formulare (Play „Datensicherheit“, Apple „App-Datenschutz“): voraussichtlich
 *    „Keine Daten erhoben“ – gegen die aktuellen Definitionen prüfen.
 * Deutsch ist die maßgebliche Fassung; andere App-Sprachen zeigen die englische Übersetzung.
 */

"use strict";

// Entwurfs-Hinweis je Dokument: Eine Freigabe gilt nie für die anderen mit.
const LAUSCHER_LEGAL_DRAFT = { imprint: false, privacy: false, terms: false };
const LAUSCHER_IMPRINT_URL = "https://lauscher.app/imprint.html";
const LAUSCHER_PRIVACY_URL = "https://lauscher.app/privacy.html";
const LAUSCHER_TERMS_URL = "https://lauscher.app/terms.html";
const LAUSCHER_LICENSES_URL = "https://lauscher.app/licenses.html";
const LAUSCHER_LEGAL_URLS = {
  imprint: LAUSCHER_IMPRINT_URL,
  privacy: LAUSCHER_PRIVACY_URL,
  terms: LAUSCHER_TERMS_URL,
  licenses: LAUSCHER_LICENSES_URL
};

const LAUSCHER_MIT_BODY = `Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

const LAUSCHER_OFL_DISPLAY_HEADER = `Lauscher Display — Customized heading derivative for Lauscher (2026)
Based on Ysabeau by Christian Thalmann / Catharsis Fonts (https://github.com/CatharsisFonts/Ysabeau),
licensed under the SIL Open Font License, Version 1.1.
Musical accidentals (sharp, flat, natural) derived from Lauscher Sans (Andika 7.000, SIL OFL 1.1).

Original copyright notice & full license text:

Copyright 2023 The Ysabeau Project Authors (https://github.com/CatharsisFonts/Ysabeau)`;

const LAUSCHER_OFL_GREEK_HEADER = `Lauscher Sans Greek — Customized derivative for Lauscher (2026)
Based on Commissioner by Kostas Bartsokas (https://github.com/kosbarts/Commissioner),
licensed under the SIL Open Font License, Version 1.1.
Full license text: see SIL Open Font License Version 1.1 below / in Lauscher Sans.

Copyright 2019 The Commissioner Project Authors (https://github.com/kosbarts/Commissioner)`;

const LAUSCHER_OFL_JAPANESE_HEADER = `Lauscher Sans JP — Customized derivative for Lauscher (2026)
Based on Zen Maru Gothic by Yoshimichi Ohira (https://github.com/googlefonts/zen-marugothic),
licensed under the SIL Open Font License, Version 1.1.
Full license text: see SIL Open Font License Version 1.1 below / in Lauscher Sans.

Copyright 2021 The Zen Maru Gothic Project Authors (https://github.com/googlefonts/zen-marugothic)`;

const LAUSCHER_OFL_KOREAN_HEADER = `Lauscher Sans KR — Customized derivative for Lauscher (2026)
Based on NanumSquareRound by NAVER Corporation and Sandoll Communications (https://hangeul.naver.com/font),
licensed under the SIL Open Font License, Version 1.1.
Reserved Font Names of the original typeface are not used in this modified version.
Full license text: see SIL Open Font License Version 1.1 below / in Lauscher Sans.

Copyright (c) 2010, NAVER Corporation (https://www.navercorp.com/) with Reserved Font Name Nanum, Naver Nanum, NanumGothic, Naver NanumGothic, NanumMyeongjo, Naver NanumMyeongjo, NanumBrush, Naver NanumBrush, NanumPen, Naver NanumPen, Naver NanumGothicEco, NanumGothicEco, Naver NanumMyeongjoEco, NanumMyeongjoEco, Naver NanumGothicLight, NanumGothicLight, NanumBarunGothic, Naver NanumBarunGothic, NanumSquareRound, NanumBarunPen, MaruBuri, NanumSquareNeo
Copyright (c) 2017 NAVER Corporation. All rights reserved. Font designed by Sandoll Communications Inc.`;

const LAUSCHER_OFL_1_1_TEXT = `Lauscher Sans — Customized derivative for Lauscher (2026)
Based on Andika 7.000 by SIL International (https://software.sil.org/andika/),
licensed under the SIL Open Font License, Version 1.1.
Reserved Font Names of the original typeface are not used in this modified version.

Original copyright notice & full license text:

Copyright (c) 2004-2025 SIL International (https://software.sil.org/andika/)
with Reserved Font Names "Andika" and "SIL".

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://openfontlicense.org

-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide development of collaborative font projects, to support the font creation efforts of academic and linguistic communities, and to provide a free and open framework in which fonts may be shared and improved in partnership with others.

The OFL allows the licensed fonts to be used, studied, modified and redistributed freely as long as they are not sold by themselves. The fonts, including any derivative works, can be bundled, embedded, redistributed and/or sold with any software provided that any reserved names are not used by derivative works. The fonts and derivatives, however, cannot be released under any other type of license. The requirement for fonts to remain under this license does not apply to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright Holder(s) under this license and clearly marked as such. This may include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the copyright statement(s).

"Original Version" refers to the collection of Font Software components as distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting, or substituting -- in part or in whole -- any of the components of the Original Version, by changing formats or by porting the Font Software to a new environment.

"Author" refers to any designer, engineer, programmer, technical writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining a copy of the Font Software, to use, study, copy, merge, embed, modify, redistribute, and sell modified and unmodified copies of the Font Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components, in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled, redistributed and/or sold with any software, provided that each copy contains the above copyright notice and this license. These can be included either as stand-alone text files, human-readable headers or in the appropriate machine-readable metadata fields within text or binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font Name(s) unless explicit written permission is granted by the corresponding Copyright Holder. This restriction only applies to the primary font name as presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font Software shall not be used to promote, endorse or advertise any Modified Version, except to acknowledge the contribution(s) of the Copyright Holder(s) and the Author(s) or with their explicit written permission.

5) The Font Software, modified or unmodified, in part or in whole, must be distributed entirely under this license, and must not be distributed under any other license. The requirement for fonts to remain under this license does not apply to any document created using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE FONT SOFTWARE.`;

const LAUSCHER_APACHE_2_0_NOTICE = `Licensed under the Apache License, Version 2.0 (the "License"); you may not use these libraries except in compliance with the License. You may obtain a copy of the License at:

https://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.`;

const LAUSCHER_LEGAL_DOCS = {
  imprint: {
    de: {
      title: "Impressum",
      updated: "Stand: 01.01.2027",
      draftNotice: "Entwurf – noch nicht rechtlich geprüft.",
      html: `
<p>Dieses Impressum gilt für <strong>Lauscher</strong> (Web-Version unter <a href="https://lauscher.app/" target="_blank" rel="noopener">lauscher.app</a> und <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>, Android-App und, sobald verfügbar, iOS-App).</p>

<h3>Anbieter und Verantwortlicher für die Inhalte</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Deutschland</p>
<p>Ich entwickle Lauscher als privates, nicht kommerzielles Hobbyprojekt. Die App ist kostenlos und werbefrei.</p>

<h3>Kontakt</h3>
<p>E-Mail: <a href="mailto:info@lauscher.app">info@lauscher.app</a></p>

<h3>Urheberrecht &amp; Lizenzen</h3>
<p>Inhalte, Texte, Grafiken, Gestaltung und Programmcode dieser App unterliegen dem Urheberrecht. Hinweise zu verwendeten Open-Source-Komponenten, Schriften und Klang-Samples findest du unter <a href="https://lauscher.app/licenses.html" data-legal-nav="licenses">Lizenzen</a>.</p>

<h3>Weitere rechtliche Hinweise</h3>
<ul>
  <li><a href="https://lauscher.app/privacy.html" data-legal-nav="privacy">Datenschutzerklärung</a></li>
  <li><a href="https://lauscher.app/terms.html" data-legal-nav="terms">Nutzungsbedingungen</a></li>
</ul>
`
    },
    en: {
      title: "Legal Notice (Imprint)",
      updated: "Last updated: 1 Jan 2027",
      draftNotice: "Draft – not yet legally reviewed.",
      langNotice: "The German version is legally binding; this English version is provided for convenience.",
      html: `
<p>This legal notice applies to the <strong>Lauscher</strong> app (web version at <a href="https://lauscher.app/" target="_blank" rel="noopener">lauscher.app</a> and <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>, the Android app and, once available, the iOS app).</p>

<h3>Provider and person responsible for content</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Germany</p>
<p>I develop Lauscher as a personal, non-commercial hobby project. The app is free to use and has no ads.</p>

<h3>Contact</h3>
<p>Email: <a href="mailto:info@lauscher.app">info@lauscher.app</a></p>

<h3>Copyright &amp; Licenses</h3>
<p>Content, texts, artwork, design and source code of this app are protected by copyright. Information on open-source components, fonts and audio samples used can be found under <a href="https://lauscher.app/licenses.html?lang=en" data-legal-nav="licenses">Licenses</a>.</p>

<h3>Further legal information</h3>
<ul>
  <li><a href="https://lauscher.app/privacy.html?lang=en" data-legal-nav="privacy">Privacy Policy</a></li>
  <li><a href="https://lauscher.app/terms.html?lang=en" data-legal-nav="terms">Terms of Use</a></li>
</ul>
`
    }
  },

  privacy: {
    de: {
      title: "Datenschutzerklärung",
      updated: "Stand: 02.01.2027",
      draftNotice: "Entwurf – noch nicht rechtlich geprüft.",
      html: `
<p>Diese Datenschutzerklärung gilt für die App <strong>Lauscher</strong>. Das umfasst die Web-Version unter <a href="https://lauscher.app/" target="_blank" rel="noopener">lauscher.app</a> und <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>, die Android-App und, sobald sie verfügbar ist, die iOS-App. Sie erklärt, welche Daten anfallen, wo sie bleiben und welche Rechte du hast.</p>

<h3>Kurz gesagt</h3>
<ul>
  <li>Lauscher hat <strong>kein Benutzerkonto, keine Werbung, kein Tracking und keine Analyse-Werkzeuge</strong>.</li>
  <li>Lauscher wertet deinen Lernstand auf deinem Gerät aus und wählt passende Aufgaben aus. Beim Üben erhalte ich dein Profil und deine Ergebnisse nicht. Nutzt du die Web-Version auf iPhone oder iPad, können ihre Daten im Geräte-Backup enthalten sein.</li>
  <li>Der <strong>Abgleich zwischen deinen Geräten</strong> ist freiwillig und zunächst ausgeschaltet. Dafür liegt dein Stand verschlüsselt auf einem Server. Lesen können ihn nur Geräte mit deinem Code (Abschnitt 4).</li>
  <li>Die <strong>Übungsstatistik</strong> ist freiwillig und zunächst ausgeschaltet. Erst wenn du sie einschaltest, erfasst Lauscher deine Übungstage und Übezeit auf deinem Gerät. Vorhandene Statistikdaten können in Profil- und Geräte-Backups enthalten sein.</li>
  <li>Das <strong>Mikrofon</strong> wird nur im Stimmgerät und in den Singübungen („Intervalle treffen“, „Stufen treffen“, „Melodien treffen“, „Vom Blatt singen“, „Eine Stimme nachsingen“) genutzt, und nur, wenn du es startest. Lauscher erkennt die Tonhöhe auf deinem Gerät. Es entsteht <strong>keine Tondatei</strong> und kein Ton wird verschickt.</li>
  <li>Die <strong>Kamera</strong> wird nur genutzt, wenn du beim Abgleich auf „QR-Code scannen“ tippst. Lauscher liest den Code auf deinem Gerät, speichert keine Bilder und verschickt keine (Abschnitt 4).</li>
  <li>Beim Laden und Aktualisieren der Web-Version verarbeitet Cloudflare Verbindungsdaten, auf der früheren Adresse sind es GitHub und Fastly. Weitere Empfänger können Daten erhalten, wenn du eine Sicherung, eine Hausaufgabe, Einstellungen oder die App teilst, einen Link öffnest oder mir schreibst.</li>
</ul>

<h3>1. Verantwortlicher</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Deutschland</p>
<p>E-Mail: <a href="mailto:info@lauscher.app">info@lauscher.app</a></p>

<h3>2. Lokale Daten auf deinem Gerät</h3>
<p><strong>Überblick</strong></p>
<ul>
  <li>Lauscher merkt sich Einstellungen, Profil und Lernstand auf deinem Gerät. Ich erhalte sie nicht. Nur wenn du deine Geräte abgleichst, liegt ein verschlüsselter Stand auf einem Server (Abschnitt 4).</li>
  <li>Einen Namen musst du nicht eingeben.</li>
  <li>Übungstage und Übezeit speichert Lauscher nur, wenn du die Übungsstatistik einschaltest.</li>
  <li>Du kannst deine Daten jederzeit löschen. Wie das geht, steht am Ende dieses Abschnitts.</li>
</ul>
<p><strong>Im Einzelnen</strong></p>
<p>Damit Lauscher deine Einstellungen behält, speichert die App Folgendes im lokalen Speicher deines Geräts (Web-Speicher „localStorage“ des Browsers bzw. der App). Die Android- und die iOS-App legen davon zusätzlich eine Kopie als Datei im geschützten Speicher der App ab (Darstellung und Sprache, Master-Lautstärke, Entdecker-Modus mit dem Prüfwert der PIN, Profil, eigene Farbschemata, Übe-Erinnerung und gegebenenfalls, dass du die Übungsstatistik ausgeschaltet hast), um deinen Stand wiederherzustellen, falls der Web-Speicher verloren geht. Lässt sich ein gespeichertes Profil nicht mehr vollständig lesen, behält die App eine Kopie davon, bis du sie löschst oder wiederherstellst. Die Web-Version bittet den Browser außerdem, diese Daten nicht von selbst zu löschen. Gespeichert werden:</p>
<ul>
  <li><strong>Darstellung und Sprache:</strong> gewähltes Farbschema, hell/dunkel, App-Sprache, ob die nächste Aufgabe automatisch startet, ob richtige Antworten nachklingen und ob du den Willkommens-Assistenten abgeschlossen hast.</li>
  <li><strong>Profil:</strong> optional ein Name oder Spitzname, mit dem dich die App anspricht; gewählte Instrumente bzw. Rollen und Trainingsschwerpunkte; Notations- und Anzeigeoptionen; Übungsdauer und Pausen-Erinnerung; Klavierklang, Raumklang und Mixer-Einstellungen; Metronom-Profile, gemerkte Übungen, eigene Übe-Mixe sowie Stimmgerät- und Griffbrett-Einstellungen; eigene Farbschemata; die letzten Prüfungsergebnisse mit Zeitpunkt (höchstens 25 Einträge) sowie je bestandener Prüfungsstufe, wann sie bestanden wurde und wann eine freiwillige Wiederholung ansteht. Kombi-Prüfungen verwenden denselben lokal gespeicherten Prüfungsverlauf wie die Einzelprüfungen.</li>
  <li><strong>Hörvergleiche (Dur und Moll, kleine und große Terz):</strong> Lauscher speichert im Profil je Thema höchstens zwei vollständige Durchgänge. Für jeden Durchgang merkt sich die App den lokalen Kalendertag, die Version und Variante des Aufgabenplans, die Reihenfolge der Aufgaben und deine Antworten. Daraus berechnet sie das Ergebnis auf deinem Gerät. Es hat keinen Einfluss auf deine Übungsstatistik oder deinen Lernpfad. Das freiwillige Nachhören und der direkte Klangvergleich nach dem zweiten Durchgang werden nicht gespeichert und verändern weder den Vergleich noch deinen Übungsstand. Die App speichert dafür keine Tonaufnahmen. Ein neuer Vergleich ersetzt den bisherigen erst nach dem ersten vollständigen Durchgang. Beim Zurücksetzen des Profils werden die Vergleiche gelöscht.</li>
  <li>Der persönliche Tagesrückblick nutzt die Ergebnisse der Runde. Die musikalische Zugabe ist freiwillig. Deine Klangwahl und deine Antworten darin werden nicht gespeichert.</li>
  <li><strong>Gedanken auf der Startseite:</strong> Lauscher wählt die kurzen Tipps auf deinem Gerät passend zur angezeigten Übung aus. Welche Tipps du schon gesehen hast, merkt sich die App nur im Arbeitsspeicher, bis du sie neu startest.</li>
  <li><strong>Übungsstand:</strong> die zuletzt gewählte Übung sowie die gewählte Stufe und Optionen je Übung, damit du nach einem Neustart dort weitermachen kannst. Außerdem merkt sich Lauscher, welche Antworten dir zuletzt schwerfielen und womit du sie verwechselt hast (z. B. kleine mit großer Sexte), damit sie beim Üben etwas häufiger drankommen. Diese Angaben verblassen nach einigen Tagen von selbst. Je Übungsstufe zählt Lauscher außerdem die gelösten Aufgaben (höchstens bis 75) und die Tage, an denen du sie geübt hast (höchstens bis 2). Lauscher merkt sich den letzten dieser Tage, wie viele der letzten 20 Aufgaben auf Anhieb richtig waren, ob die Stufe als sicher gilt und wann sie wieder zum Auffrischen dran ist. Diese Angaben braucht die App, um deinen Lernfortschritt zu zeigen und passende Aufgaben auszuwählen. Sie werden unabhängig von der Übungsstatistik gespeichert. In Profilen aus älteren Versionen können höhere Zahlen stehen, bis du die bisherige Statistik löschst.</li>
  <li><strong>Meilensteine und Tagesrunde:</strong> freigeschaltete Meilensteine mit dem Zeitpunkt der Freischaltung und die Angaben, die sie auslösen: welche Übungsbereiche, Werkzeuge und Wissensartikel du schon genutzt hast, welche Prüfungsbereiche du bestanden hast und Zähler für einzelne Fähigkeiten, zum Beispiel deine längste Serie richtiger Antworten. Diese Zähler enden, sobald das höchste Ziel erreicht ist, spätestens bei 20. Dazu kommen der Tag der letzten Tagesrunde und der letzten Runde mit Auffrischung, nach einer Begrüßung zurück aus einer längeren Pause der letzte Übungstag davor, damit dich Lauscher nur einmal begrüßt, die gewählte Rundenlänge, die neue Stufe, bei der die Tagesrunde gerade bleibt, ein optionales Wochenziel sowie der gewählte Lernpfad und der Tag, an dem du ihn begonnen hast. Den Fortschritt im Lernpfad berechnet Lauscher aus deinem Übungsstand, deinen Prüfungen, gelesenen Artikeln und Kurztests. Machst du in einem Lernpfad einen Kurztest, merkt sich die App je getesteter Übungsstufe den Tag, ob du bestanden hast und bei bestandenen Tests, nach wie vielen weiteren Aufgaben wieder das Üben zählt. Die Tagesrunde nutzt den aktiven Lernpfad und den Übungsstand zur Auswahl passender Übungen. Wenn für das Häkchen nur ein weiterer Übungstag fehlt, kann Lauscher im Lernpfad darauf hinweisen. Ob der Hinweis schon erschienen ist, merkt sich die App nur bis zum nächsten Start. Verwechselst du im Lernpfad mehrmals Dur und Moll oder Quarte und Quinte, kann Lauscher dir einen Hörvergleich anbieten. Die dafür gezählten Fehler und deine Antworten in diesem Vergleich bleiben im Arbeitsspeicher und zählen nicht zum Übungsstand.</li>
  <li><strong>Übungsstatistik (freiwillig):</strong> nur wenn du sie einschaltest. Welche Daten das sind, steht im nächsten Absatz.</li>
  <li><strong>Entdecker-Modus:</strong> ob der vereinfachte Modus für Kinder und Einsteiger aktiv ist und – falls du eine einrichtest – die 4-stellige Eltern-/Lehrkraft-PIN. Die PIN wird nicht im Klartext gespeichert, sondern nur als Prüfwert (Hash), mit dem die App die Eingabe vergleicht.</li>
  <li><strong>Gerätespezifisch:</strong> die eingestellte Master-Lautstärke, eine selbst eingemessene Tap-Latenz für Rhythmus-Übungen mit dem Zeitpunkt der Messung, die MIDI-Einstellungen einschließlich Kennung und Name des gewählten Instruments, die Vibrationseinstellung in der Android- und iOS-App und in Browsern auf Android, ob Tastenkürzel ausgeschaltet sind und ob du die Übungsstatistik ein- oder ausgeschaltet hast. Die Web-Version merkt sich außerdem, wie oft und an welchem Tag sie dir zuletzt vorgeschlagen hat, Lauscher als App zu nutzen, und ob das für dich erledigt ist. Aus Firefox auf Android installiert, merkt sie sich auch die Farbe der Systemleisten. Diese Angaben gehören nicht zur Profil-Sicherung.</li>
  <li><strong>Karte „Für deine Stunde“:</strong> nur wenn du nach einer Hausaufgabe „Für die Stunde merken“ antippst. Die Karte enthält die Hausaufgabe mit Umfang, Titel und Hinweis, wie viele Aufgaben du gelöst hast und wie viele davon auf Anhieb richtig waren, sowie höchstens drei Stellen, die noch schwerfielen. Wann und wie lange du geübt hast, steht nicht darin. Lauscher behält nur eine Karte und verschickt sie nicht. Sie gehört nicht zur Profil-Sicherung und bleibt, bis du sie löschst, durch eine neue ersetzt oder das Profil zurücksetzt.</li>
  <li><strong>Übe-Erinnerung (Android- und iOS-App):</strong> ob sie eingeschaltet ist, die gewählten Wochentage und die Uhrzeit. Ist sie eingeschaltet, plant die App die nächsten Erinnerungen im Voraus auf deinem Gerät. Deren Texte können deinen Profilnamen und Angaben zu deinem Übungsstand enthalten (z. B. geübte Themen, sichere Stufen, leicht verwechselte Klänge oder eine gestern bestandene Prüfung, bei eingeschalteter Übungsstatistik auch dein Wochenziel) und erscheinen als Benachrichtigung, je nach Geräteeinstellung auch auf dem Sperrbildschirm.</li>
  <li><strong>Startbildschirm-Widgets (Android-App):</strong> Eine kompakte Übersicht deines aktuellen Übungsstands (nächste Übung, aktiver Lernpfad, Tagesrunde, verwechselte Klänge, bei eingeschalteter Übungsstatistik auch dein Wochenziel und deine Übungstage der letzten zwei Monate sowie die Farben deines gewählten Themes und das für jedes Widget eingestellte Erscheinungsbild) wird lokal im geschützten Speicher der App („SharedPreferences“) abgelegt, damit Startbildschirm-Widgets sie anzeigen können. Diese Angaben verlassen dein Gerät nicht, sind von der Android-Datensicherung ausgeschlossen und werden beim Zurücksetzen der App gelöscht.</li>
  <li><strong>Laufende Prüfung:</strong> Lauscher speichert Aufgaben und bisherige Antworten im Sitzungsspeicher („sessionStorage“), damit du nach einem Neuladen weitermachen kannst. Beim Abschluss oder Abbruch wird der Zwischenstand gelöscht. Ist er älter als zwölf Stunden, lässt sich die Prüfung damit nicht mehr fortsetzen. Die Web-Version merkt sich hier auch kurz den letzten Aktualisierungsvorgang, um wiederholtes Neuladen zu verhindern.</li>
</ul>
<p><strong>Freiwillige Übungsstatistik.</strong> Lauscher kann festhalten, an welchen Tagen und wie lange du geübt hast. Damit zeigt dir die App deinen Übungskalender mit Tagesrückblick, dein Wochenziel und die Meilensteine für Übungstage, Übezeit und Aufgabenzahl. Sind auch die Fortschrittshinweise eingeschaltet, zeigt die Startseite nach 1, 5 und 15 Minuten aktiver Übezeit am selben Tag je eine weitere Note. Dafür speichert Lauscher keine zusätzlichen Daten. Diese Statistik ist zu Beginn ausgeschaltet. Du kannst sie im Willkommens-Assistenten oder jederzeit in den App-Einstellungen über „Übungsstatistik speichern“ einschalten. Ist im Entdecker-Modus eine Eltern-PIN eingerichtet, fragt die App vor dem Einschalten nach dieser PIN; ausschalten lässt sich die Statistik jederzeit ohne PIN. Ohne sie kannst du alle Übungen, Prüfungen, Tagesrunden und Lernpfade nutzen, und dein Lernfortschritt bleibt erhalten. Bei eingeschalteter Statistik zeichnet Lauscher Folgendes auf:</p>
<ul>
  <li>deine Übungstage (höchstens 400) und deine längste Übezeit an einem Tag;</li>
  <li>für jeden der letzten 120 Übungstage die Zahl der gelösten Aufgaben, die aktive Übezeit, je Übung die Zahl der gelösten und der auf Anhieb richtigen Aufgaben, die Zahl der Einsingprogramme und ob du die Tagesrunde abgeschlossen hast;</li>
  <li>die Gesamtzahl gelöster Aufgaben und abgeschlossener Tagesrunden.</li>
</ul>
<p>Schaltest du die Statistik aus, endet die Aufzeichnung sofort. Bereits gespeicherte Daten bleiben, bis du sie in den App-Einstellungen über „Bisherige Statistik löschen“ entfernst. Direkt danach kannst du das Löschen kurz rückgängig machen. Lernfortschritt, Prüfungsergebnisse und freigeschaltete Meilensteine bleiben dabei erhalten. Schaltest du die Statistik später wieder ein, zählt sie ab diesem Zeitpunkt. Die Zeit dazwischen trägt Lauscher nicht nach.</p>
<p>Hast du Lauscher schon vor dieser Wahlmöglichkeit genutzt, ist die Aufzeichnung ebenfalls ausgeschaltet, bis du sie einschaltest. Deine bisherige Statistik löscht die App nicht von selbst. Die Übungsstatistik wird nicht an mich übermittelt. Gleichst du deine Geräte ab, gehört sie zum verschlüsselten Stand, den nur deine Geräte lesen können (Abschnitt 4). Löschst du sie, gilt das beim nächsten Abgleich auch für die anderen Geräte.</p>
<p>Damit sich die Musik abwechselt, merkt sich Lauscher die zuletzt gespielten Schlussstücke und Hörpausen nur während der laufenden Sitzung im Arbeitsspeicher. Beim Neuladen oder Neustart beginnt die Auswahl ohne diesen Verlauf.</p>
<p>Darüber hinaus speichert Lauscher <strong>keinen</strong> Verlauf deiner einzelnen Antworten aus regulären Übungen und keine Protokolle einzelner Sitzungen. Bei Notendiktaten bleiben deine Entwürfe und die Schritte zum Rückgängigmachen nur im Arbeitsspeicher deines Geräts. Welche Aufgabe nach einem Fehler in derselben Sitzung noch einmal drankommt, merkt sich die App nur, solange sie geöffnet ist; die oben unter „Übungsstand“ genannten Verwechslungen bleiben dagegen gespeichert, bis sie verblassen.</p>
<p><strong>Links und QR-Codes für Hausaufgaben und Einstellungen</strong> erstellt Lauscher auf deinem Gerät. Bei Hausaufgaben enthalten sie die Übung, Stufe und Optionen, den Übe-Mix oder den Lernpfad mit der gewählten Etappe, dazu auf Wunsch den Umfang (zum Beispiel „10 Aufgaben“) und deinen kurzen Hinweis. Bei geteilten Einstellungen enthalten sie die Auswahl, die du dafür zusammenstellst: Entdecker-Modus, Instrumente und Schwerpunkt, Lernpfad, Länge der Tagesrunde, Lernhilfen, Noten- und Akkordnamen sowie die Pausen-Erinnerung. Die Auswahl ist zunächst mit deinen eigenen Einstellungen ausgefüllt. Hinzu kommt gegebenenfalls dein eigener Titel. Deinen Namen, deine Eltern-PIN, deinen Übungsstand, deine Ergebnisse und deine Übungsstatistik fügt Lauscher nicht hinzu. Schreibe keine persönlichen Angaben in Titel oder Hinweis. Beim normalen Seitenaufruf sendet der Browser den Teil nach dem „#“ nicht an den Webserver. Wer den ganzen Link oder QR-Code erhält, kann diese Angaben lesen. Öffnest du einen Link mit Einstellungen, zeigt dir Lauscher zuerst, was sich ändert, und speichert die Einstellungen erst auf deinem Gerät, wenn du sie übernimmst.</p>
<p><strong>Externe Links und „Lauscher teilen“</strong> öffnen die gewählte Seite oder App erst, wenn du darauf tippst. Schon beim Öffnen können Anbieter wie WhatsApp und Telegram deine IP-Adresse und Angaben aus dem Link erhalten, etwa den Empfehlungstext und die Adresse von Lauscher. Ob du die Nachricht anschließend verschickst, entscheidest du selbst.</p>
<p><strong>Speichern und Auslesen auf deinem Gerät.</strong> Wenn du eine Sprache auswählst, eine Prüfung beginnst, deinen Lernstand behältst oder eine Übe-Erinnerung einrichtest, speichert Lauscher die dafür nötigen Angaben auf deinem Gerät. Soweit das Speichern oder Auslesen für eine von dir ausdrücklich gewünschte Funktion unbedingt erforderlich ist, gilt § 25 Abs. 2 Nr. 2 TDDDG. Das gilt auch für die Übungsstatistik: Lauscher zeichnet sie erst auf, wenn du sie einschaltest. Ohne diese Daten kann die App Übungskalender und Wochenziel nicht anzeigen. Du kannst sie jederzeit wieder ausschalten. Die Web-Version speichert außerdem Dateien für den Offline-Betrieb (Abschnitt 6).</p>
<p><strong>Profil und Backups.</strong> Ohne Abgleich überträgt Lauscher dein Profil nicht. Den verschlüsselten Abgleich zwischen Geräten schaltest du selbst ein, und Sicherungen kannst du selbst weitergeben (Abschnitt 4). Die automatische Android-Datensicherung in dein Google-Konto ist für die Android-App abgeschaltet. Die iOS-App nimmt ihre Daten von iCloud-Backups und Sicherungen auf deinem Computer aus. Für den Umzug auf ein neues Gerät kannst du den Abgleich oder die Profil-Sicherung nutzen. Daten der Web-Version auf iPhone und iPad können Teil eines iCloud-Backups oder einer Sicherung auf deinem Computer sein. Das steuerst du in den Geräteeinstellungen. Auf diese Backups habe ich keinen Zugriff.</p>
<p><strong>Speicherdauer und Löschung.</strong> Einstellungen und Lernstand bleiben grundsätzlich gespeichert, bis du sie änderst, zurücksetzt oder die App- bzw. Website-Daten löschst. Für einzelne Daten gelten die oben genannten Grenzen. Du kannst deine Daten selbst löschen:</p>
<ul>
  <li>für einzelne Übungsstufen oder eine gesamte Übung direkt über das Menü („Fortschritt verwalten“) in der jeweiligen Stufenauswahl (Übezeit, Kalender und Meilensteine bleiben erhalten);</li>
  <li>nur die Übungsstatistik in den <strong>App-Einstellungen über „Bisherige Statistik löschen“</strong>;</li>
  <li>in der App unter <strong>Konto → Lokal &amp; Privat → „Profil zurücksetzen“</strong> (schaltet auch die Übungsstatistik aus);</li>
  <li>in den <strong>App-Einstellungen über „App zurücksetzen“</strong> (löscht Profil, Übungsstand und alle Einstellungen der App; nicht gelöscht werden Sicherungsdateien, die du auf dem Gerät gespeichert oder geteilt hast, und die Programmdateien, die die Web-Version für die Offline-Nutzung ablegt);</li>
  <li>durch Deinstallieren der App bzw. Löschen der Website-Daten im Browser.</li>
</ul>

<h3>3. Mikrofon (Stimmgerät und Singübungen)</h3>
<p>Wenn du im Werkzeug „Stimmgerät“ auf Start tippst oder in einer Singübung („Intervalle treffen“, „Stufen treffen“, „Melodien treffen“, „Vom Blatt singen“, „Eine Stimme nachsingen“) die Aufgabe startest bzw. aufs Mikrofon-Feld tippst, fragt dein Gerät bei Bedarf nach der Mikrofonfreigabe. Sobald die Gerätefreigabe erteilt ist, wertet Lauscher das Mikrofonsignal <strong>in Echtzeit auf deinem Gerät</strong> aus, um die Tonhöhe anzuzeigen bzw. zu prüfen, ob du die gesuchten Töne getroffen hast.</p>
<ul>
  <li>Lauscher verarbeitet kurze Tonabschnitte im Arbeitsspeicher und überschreibt sie laufend. Es entsteht <strong>keine Tondatei</strong>. Dein Ton wird nicht verschickt. Ob du eine Aufgabe gelöst hast, kann in deinem Übungsstand stehen.</li>
  <li>Das Mikrofon schaltet sich aus, wenn du das Stimmgerät stoppst oder verlässt, die Singübung verlässt oder die App in den Hintergrund wechselst. In den Singübungen bleibt es zwischen zwei Aufgaben eingeschaltet, auch wenn du eine Runde stoppst oder zur nächsten Aufgabe gehst. Beginnst du keine neue Runde, schaltet es sich spätestens nach 45 Sekunden aus. Das Stimmgerät läuft bei Stille weiter.</li>
  <li>Für eine genauere Erkennung bevorzugt Lauscher das eingebaute Mikrofon. Dafür liest die App die Liste der verfügbaren Mikrofone. Sie speichert diese Liste nicht.</li>
  <li>Ohne Gerätefreigabe funktioniert die übrige App unverändert.</li>
  <li>Du kannst die Mikrofonfreigabe jederzeit in den Geräte- oder Browsereinstellungen entziehen.</li>
</ul>

<h3>4. Profil-Sicherung und Abgleich zwischen Geräten</h3>
<p>Unter <strong>Konto → Lokal &amp; Privat → „Profil sichern“</strong> kannst du dein Profil als Datei („lauscher-profil-JJJJ-MM-TT.json“) sichern und später wieder laden. Die Datei enthält die in Abschnitt 2 genannten Daten (Darstellung und Sprache, Profil, Prüfungsergebnisse, Hörvergleiche, Übungsstand, Meilensteine, eine gespeicherte Übungsstatistik und Übe-Erinnerung sowie ob der Entdecker-Modus aktiv ist) und den Zeitpunkt der Sicherung mit der App-Version, damit du sie z. B. auf ein neues Gerät mitnehmen kannst. Gibt es eine Übungsstatistik, steht auch eine zufällige Kennung in der Datei. An ihr erkennt Lauscher, welcher Teil der Statistik von welchem deiner Geräte stammt, damit beim Zusammenführen nichts doppelt zählt. Die Eltern-/Lehrkraft-PIN und gerätespezifische Werte wie die Tap-Latenz oder deine Entscheidung zur Übungsstatistik sind nicht enthalten.</p>
<ul>
  <li><strong>Auf Gerät speichern (Android-App und Browser):</strong> Die Datei wird auf deinem Gerät abgelegt – in der Android-App im Ordner „Dokumente/Lauscher“, im Browser im Download-Ordner. Auf älteren Android-Versionen (bis Android 10) fragt die App dafür nach der Speicher-Berechtigung. In der iOS-App gibt es diese Option nicht; dort speicherst du über das Teilen-Menü (z. B. „In Dateien sichern“), damit die Sicherung nicht beim Deinstallieren im privaten App-Ordner verloren geht.</li>
  <li><strong>Teilen:</strong> Wenn du „Teilen“ wählst – in der iOS-App öffnet „Profil sichern“ dieses Menü direkt –, öffnet sich das Teilen-Menü deines Geräts. Du entscheidest selbst, wohin die Datei geht, z. B. in „Dateien“, in einen Cloud-Speicher, per Messenger oder per E-Mail. Für diese Weitergabe gelten die Datenschutzbestimmungen des jeweils gewählten Dienstes. Lauscher selbst überträgt dabei nichts an mich. Die Android- und die iOS-App legen die Datei dafür vorübergehend im Zwischenspeicher der App ab und löschen sie, sobald du die App nach mehr als einer Stunde wieder öffnest.</li>
  <li><strong>Laden:</strong> Beim Import liest die App nur die von dir ausgewählte Datei. Du entscheidest, ob sie dein Profil ersetzt oder mit ihm zusammengeführt wird. Beides geschieht auf deinem Gerät. Das Laden schaltet die Übungsstatistik nicht ein. Ist sie auf deinem Gerät ausgeschaltet, übernimmt die App eine Statistik aus der Sicherung nur, wenn du das beim Laden auswählst.</li>
</ul>
<p>Die Sicherungsdatei ist <strong>nicht verschlüsselt</strong>. Bewahre sie deshalb so auf, wie du es für deinen Namen und deine Einstellungen für angemessen hältst.</p>
<p id="device-sync"><strong>Abgleich zwischen deinen Geräten (freiwillig, auf lauscher.app und in den Apps für Android und iOS).</strong> Unter <strong>Konto → Lokal &amp; Privat → „Geräte abgleichen“</strong> kannst du deinen Stand auf mehreren Geräten gleich halten. Der Abgleich ist ausgeschaltet, bis du ihn startest oder ein Gerät mit einem Code verbindest. Ist im Entdecker-Modus eine Eltern-PIN eingerichtet, fragt die App vorher danach.</p>
<ul>
  <li><strong>Was abgeglichen wird:</strong> Name, Rolle, Instrumente, Schwerpunkte, Ziele, Lernpfad, Übungsstand, Prüfungsergebnisse, Hörvergleiche, Meilensteine, gesehene Hinweise, Übe-Mixe, gemerkte Übungen, Metronom-Profile und eigene Farbschemata. Die Übungsstatistik gibt nur ein Gerät ab, auf dem sie eingeschaltet ist. Nicht dabei sind Darstellung, Sprache, Klang- und App-Einstellungen, Übe-Erinnerungen und die Eltern-PIN.</li>
  <li><strong>Verschlüsselung:</strong> Dein Gerät erzeugt einen zufälligen Code und daraus einen Schlüssel. Es verschlüsselt den Stand, bevor es ihn überträgt. Code und Schlüssel schickt Lauscher nicht an den Server. Ich und der Hosting-Anbieter können den Inhalt deshalb nicht lesen. Wer deinen Code kennt, kann den Stand lesen, ändern und löschen. Gib ihn nur auf deinen eigenen Geräten ein.</li>
  <li><strong>Kamera:</strong> Tippst du auf „QR-Code scannen“, fragt dein Gerät bei Bedarf nach der Kamerafreigabe. Lauscher wertet das Kamerabild im Arbeitsspeicher deines Geräts aus und sucht darin nur den QR-Code. Bilder werden weder gespeichert noch verschickt. Die Kamera schaltet sich aus, sobald der Code erkannt ist, du das Scannen beendest oder die App in den Hintergrund wechselt. Ohne Kamera gibst du den Code von Hand ein. Die Freigabe kannst du jederzeit in den Geräte- oder Browsereinstellungen entziehen.</li>
  <li><strong>Was auf dem Server liegt:</strong> der verschlüsselte Stand, seine Größe, eine laufende Nummer der Fassung, der Tag, an dem er gelöscht wird, und eine aus dem Code errechnete Kennung, unter der deine Geräte ihn finden. Beim Übertragen fallen wie bei jedem Seitenaufruf Verbindungsdaten an, darunter deine IP-Adresse (Abschnitt 6). Lauscher speichert sie nicht zusammen mit deinem Stand.</li>
  <li><strong>Wo:</strong> bei <strong>Cloudflare</strong> (Abschnitt 6), das den Stand in meinem Auftrag speichert. Als Speicherort ist die Europäische Union festgelegt. Es gilt die <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" target="_blank" rel="noopener">Vereinbarung zur Datenverarbeitung von Cloudflare</a>.</li>
  <li><strong>Wann:</strong> beim Öffnen und Verlassen der App, nach Änderungen höchstens etwa einmal pro Minute, sonst etwa alle zehn Minuten, solange die App offen ist, sowie wenn du auf „Jetzt abgleichen“ tippst oder in einer Übersicht am oberen Rand herunterziehst. Schaltest du „Automatisch abgleichen“ aus, überträgt dieses Gerät nur noch auf deinen Wunsch („Jetzt abgleichen“ oder Herunterziehen).</li>
  <li><strong>Rechtsgrundlage:</strong> Ich verarbeite diese Daten, um die von dir gewünschte Funktion bereitzustellen (Art. 6 Abs. 1 lit. b DSGVO). Damit dein Gerät verbunden bleibt, merkt es sich den Code, Prüfsummen des letzten gemeinsamen Stands, den Zeitpunkt des letzten Abgleichs und ob es automatisch abgleicht (§ 25 Abs. 2 Nr. 2 TDDDG). Diese Angaben stehen in keiner Profil-Sicherung.</li>
  <li><strong>Löschung:</strong> „Überall beenden“ löscht den Stand auf dem Server sofort. Gleicht zwölf Monate lang kein Gerät ab, wird er von selbst gelöscht. Cloudflare kann gelöschte Daten technisch noch bis zu 30 Tage lang wiederherstellen, auch dann nur verschlüsselt. „Nur dieses Gerät trennen“, „Profil zurücksetzen“, „App zurücksetzen“ und das Ersetzen deines Profils durch eine Sicherung trennen nur das jeweilige Gerät. Der Stand auf dem Server bleibt dann für deine anderen Geräte bestehen. Ohne deinen Code kann ich ihn dir nicht zuordnen. Lösche ihn deshalb am besten selbst, solange noch ein Gerät verbunden ist.</li>
</ul>

<h3>5. Kontakt per E-Mail</h3>
<p>Über <strong>Info („Über Lauscher“) → „Nachricht an den Entwickler / Kontakt“</strong> öffnet sich dein E-Mail-Programm mit einer vorbereiteten Nachricht. Die Nachricht enthält eine Infozeile mit App-Version, Plattform (Android-App, iOS-App oder Browser) und App-Sprache. Du kannst sie vor dem Senden löschen. Erst wenn du die Nachricht abschickst, erhalte ich sie. Die Kontaktaufnahme ist freiwillig. Für eine Antwort brauche ich eine erreichbare E-Mail-Adresse.</p>
<p>Über <strong>„Feedback geben“</strong> (in „Über Lauscher“ und in den Einstellungen) öffnet sich ebenso eine vorbereitete Nachricht, hier an <a href="mailto:feedback@lauscher.app">feedback@lauscher.app</a>. Damit ich Fehler nachstellen kann, enthält ihre Infozeile zusätzlich dein Gerät mit Betriebssystem und deinen Browser, soweit dein Browser diese Angaben nennt. Lauscher stellt sie erst zusammen, wenn du „Feedback geben“ öffnest, zeigt sie dir dort an und speichert sie nicht. Auch diese Zeile kannst du vor dem Senden löschen.</p>
<ul>
  <li><strong>Verarbeitete Daten:</strong> deine E-Mail-Adresse, ggf. dein Name, der Inhalt deiner Nachricht und die Infozeile, falls du sie mitsendest.</li>
  <li><strong>Zweck und Rechtsgrundlage.</strong> Ich nutze deine Nachricht, um dir zu antworten, gemeldete Fehler zu untersuchen und die App anhand deiner Rückmeldung zu verbessern. Darin liegt mein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO.</li>
  <li><strong>E-Mail-Anbieter:</strong> Ich lese und beantworte deine Nachrichten direkt bei <strong>Proton Mail</strong> (Proton AG, Route de la Galaise 32, 1228 Plan-les-Ouates, Genf, Schweiz). Für die Schweiz liegt ein Angemessenheitsbeschluss der Europäischen Kommission nach Art. 45 DSGVO vor. Proton nennt Serverstandorte in der Schweiz, Deutschland und Norwegen und bewahrt Sicherungskopien nach eigenen Angaben bis zu 30 Tage auf. Weitere Informationen findest du in der <a href="https://proton.me/de/mail/privacy-policy" target="_blank" rel="noopener">Datenschutzerklärung von Proton</a>.</li>
  <li>Soweit Proton personenbezogene Daten in meinem Auftrag nach der DSGVO verarbeitet, gilt die <a href="https://proton.me/de/legal/dpa" target="_blank" rel="noopener">Vereinbarung zur Datenverarbeitung von Proton</a>.</li>
  <li><strong>Speicherdauer.</strong> Ich lösche den E-Mail-Verlauf, sobald ich ihn nicht mehr benötige, spätestens jedoch zwölf Monate nach Abschluss der jeweiligen Anfrage. Gelten gesetzliche Aufbewahrungspflichten, bewahre ich die davon betroffenen Unterlagen bis zum Ablauf der jeweiligen Frist auf.</li>
</ul>
<p><strong>Öffentliche Meldungen auf GitHub.</strong> Solange die Projektseite von Lauscher auf GitHub öffentlich ist, kannst du dort mit einem eigenen GitHub-Konto auch eine Meldung („Issue“) schreiben. Alle können deinen GitHub-Namen und den Inhalt lesen. Schreibe dort deshalb nichts Persönliches und nutze dafür lieber die E-Mail. Ich verwende Meldungen, um Fehler zu untersuchen und die App zu verbessern (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Sie bleiben öffentlich, bis sie gelöscht werden. Du kannst mich jederzeit darum bitten. GitHub verarbeitet dabei Daten nach seiner eigenen Datenschutzerklärung (Abschnitt 6).</p>

<h3>6. Web-Version (Hosting über Cloudflare und GitHub Pages)</h3>
<p>Die Web-Version läuft unter <a href="https://lauscher.app/" target="_blank" rel="noopener">lauscher.app</a>. Ihre frühere Adresse <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a> bleibt noch einige Zeit erreichbar, damit du deinen Fortschritt mitnehmen kannst. Welche Anbieter deine Verbindungsdaten verarbeiten, hängt davon ab, welche Adresse du öffnest. Zu diesen Daten gehören deine IP-Adresse, der Zeitpunkt des Abrufs, die angeforderte Datei sowie Browser- und Systeminformationen. Sie fallen beim Laden der Website und bei Aktualisierungen an. Ohne die nötigen Verbindungsdaten kann dein Browser die Dateien nicht abrufen.</p>
<p><strong>Fortschritt mitnehmen:</strong> Wenn du auf der alten Adresse „Fortschritt mitnehmen“ wählst, übergibt dein Browser dein Profil von einem Tab an den anderen. Es verlässt dabei dein Gerät nicht. Gespeichert wird es auf der neuen Adresse erst, wenn du es dort bestätigst.</p>
<p><strong>lauscher.app:</strong> Diese Adresse liefert <strong>Cloudflare</strong> (Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA) über sein weltweites Verteilnetz aus. Soweit Cloudflare dabei personenbezogene Daten in meinem Auftrag verarbeitet, gilt die <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" target="_blank" rel="noopener">Vereinbarung zur Datenverarbeitung von Cloudflare</a>.</p>
<p><strong>jbkstr.github.io/<wbr>lauscher:</strong> Diese Adresse veröffentliche ich über <strong>GitHub Pages</strong>. GitHub nennt in seinen Datenschutzhinweisen GitHub B.V. (Niederlande) und GitHub, Inc. (USA).</p>
<p>Ausgeliefert wird die Website dort über das Verteilnetz (Content Delivery Network) von <strong>Fastly</strong> (Fastly, Inc., USA), das GitHub in seiner <a href="https://docs.github.com/en/site-policy/privacy-policies/github-subprocessors" target="_blank" rel="noopener">Liste der Unterauftragsverarbeiter</a> nennt. Fastly verarbeitet dabei die für die Auslieferung nötigen Verbindungsdaten, darunter deine IP-Adresse.</p>
<ul>
  <li><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist die zuverlässige und sichere Bereitstellung der Web-Version.</li>
  <li><strong>Serverprotokolle.</strong> GitHub <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages" target="_blank" rel="noopener">protokolliert IP-Adressen zu Sicherheitszwecken</a>. Das gilt auch, wenn du nicht bei GitHub angemeldet bist. Die öffentliche Dokumentation zu GitHub Pages nennt dafür keine feste Löschfrist. Auch Cloudflare verarbeitet IP-Adressen, um die Website auszuliefern und vor Angriffen zu schützen, und nennt in seiner Datenschutzerklärung für Besucher von Kundenseiten keine feste Löschfrist.</li>
  <li><strong>Übermittlung in die USA.</strong> Verbindungsdaten können in den USA verarbeitet werden. Cloudflare, Inc., GitHub, Inc. und <a href="https://www.fastly.com/data-privacy-framework" target="_blank" rel="noopener">Fastly, Inc.</a> geben an, am EU-US Data Privacy Framework teilzunehmen. Der Angemessenheitsbeschluss der EU-Kommission nach Art. 45 DSGVO gilt für Übermittlungen, die von einer aktiven Zertifizierung des jeweiligen Empfängers erfasst sind.</li>
  <li><strong>Weitere Informationen:</strong> in der <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Datenschutzerklärung von Cloudflare</a>, der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">Datenschutzerklärung von GitHub</a> und der <a href="https://www.fastly.com/privacy" target="_blank" rel="noopener">Datenschutzerklärung von Fastly</a>.</li>
</ul>
<p>Die Web-Version lädt Schriften, Klänge und Programmteile von derselben Webadresse. Die installierten Apps enthalten diese Dateien bereits. Lauscher bindet weder Werbung noch Analysedienste ein.</p>
<p><strong>Hörbeispiele auf /entdecken.</strong> Wenn du ein Beispiel abspielst, lädt dein Browser den kurzen Ausschnitt von lauscher.app. Die Seite legt kein Profil an und speichert deine Auswahl nicht als Übung. Die Übungslinks öffnen die Web-App.</p>
<p><strong>Offline-Nutzung und Updates.</strong> Damit du offline üben kannst, speichert die Web-Version bereits beim ersten Öffnen über einen Service Worker Programmdateien, Schriftarten und Klänge im Browser („Cache Storage“). Das geschieht automatisch und auch ohne Installation auf dem Startbildschirm. Lauscher ist als Web-App gebaut, die auch ohne Verbindung funktioniert, und braucht dafür diese Dateien. Soweit das Speichern dafür unbedingt erforderlich ist, gilt § 25 Abs. 2 Nr. 2 TDDDG. Dein Lernprofil gehört nicht zu diesen Dateien. Wenn du online bist, kann der Browser beim Öffnen und bei der Rückkehr zur App im Hintergrund unter der geöffneten Webadresse nach Updates suchen. Die App übernimmt ein geladenes Update, wenn auf der Startseite nichts läuft, oder beim nächsten Öffnen. Ziehst du in einer Übersicht am oberen Rand herunter, prüft Lauscher sofort auf eine neue Version und lädt sie direkt. Den Cache kannst du über die Website-Daten deines Browsers löschen.</p>

<h3>7. Android- und iOS-App</h3>
<p>Wenn du die Android-App als Installationsdatei (APK) unter <a href="https://lauscher.app/android" target="_blank" rel="noopener">lauscher.app/<wbr>android</a> herunterlädst, verarbeitet <strong>Cloudflare</strong> die für den Download nötigen Verbindungsdaten, darunter deine IP-Adresse (Abschnitt 6). Ohne diese Angaben ist der Download nicht möglich. Mein berechtigtes Interesse ist die sichere Bereitstellung der Datei (Art. 6 Abs. 1 lit. f DSGVO). Eine so installierte App aktualisiert sich nicht automatisch. Ziehst du in der Android-App in einer Übersicht am oberen Rand herunter, fragt sie auf deinen Wunsch hin nur die öffentliche Versionsangabe unter lauscher.app/android/apk.json ab (ohne Profil- oder Nutzungsdaten) und zeigt dir bei einer neueren Fassung einen Link zur Downloadseite.</p>
<p>Lauscher gibt es derzeit nicht in App-Stores. Sobald du die App über <strong>Google Play</strong> (Google Ireland Limited, Irland) oder den <strong>App Store</strong> (Apple Distribution International Limited, Irland) beziehen kannst, verarbeitet der jeweilige Betreiber die für Download, Installation und Updates benötigten Daten nach seinen Datenschutzbestimmungen.</p>
<p>Die Android-App fordert folgende Berechtigungen an:</p>
<div class="legal-table-wrap"><table>
  <thead><tr><th>Berechtigung</th><th>Wofür</th><th>Wann</th></tr></thead>
  <tbody>
    <tr><td>Mikrofon</td><td>Tonhöhenerkennung im Stimmgerät und in den Singübungen</td><td>nur bei freigegebenem Mikrofon, wenn du die Funktion startest</td></tr>
    <tr><td>Kamera</td><td>QR-Code für den Abgleich zwischen deinen Geräten lesen (Abschnitt 4)</td><td>nur bei freigegebener Kamera, wenn du auf „QR-Code scannen“ tippst</td></tr>
    <tr><td>MIDI &amp;&nbsp;Bluetooth (Geräte in der Nähe, Suche ab Android&nbsp;12)</td><td>Verbindung mit einem USB- oder Bluetooth-MIDI-Instrument (Digitalpiano/Keyboard) für lokale Eingaben (ohne Standortzugriff)</td><td>nur wenn du MIDI in den Einstellungen einschaltest bzw. ab Android&nbsp;12 nach Bluetooth-MIDI-Instrumenten suchst; Spielsignale werden nicht aufgezeichnet oder übertragen</td></tr>
    <tr><td>Vibration</td><td>Kurze Impulse als Rückmeldung auf Antworten</td><td>nur bei eingeschalteter Vibration in den Einstellungen, ohne zusätzliche Abfrage</td></tr>
    <tr><td>Benachrichtigungen (ab Android 13)</td><td>Freundliche Übe-Erinnerungen an deinen gewählten Tagen und Uhrzeiten – rein lokal auf dem Gerät geplant, ohne Server oder Push-Dienst</td><td>nur nach deiner Zustimmung, wenn du die Übe-Erinnerung in den Einstellungen einschaltest</td></tr>
    <tr><td>Start nach dem Einschalten des Geräts, Gerät kurz aktiv halten</td><td>Geplante Übe-Erinnerungen nach einem Neustart des Geräts wieder einrichten und anzeigen</td><td>wird nicht abgefragt; nur für die Übe-Erinnerung</td></tr>
    <tr><td>Speicher (nur bis Android 10)</td><td>Profil-Sicherung im Ordner „Dokumente/Lauscher“</td><td>nur beim lokalen Speichern einer Sicherung</td></tr>
    <tr><td>Audio-Einstellungen</td><td>Klangausgabe und Mikrofon-Betrieb für Stimmgerät und Singübungen einrichten</td><td>wird nicht abgefragt</td></tr>
    <tr><td>Internet</td><td>Freiwilliger Abgleich zwischen deinen Geräten (Abschnitt 4) und manuelle Versionsprüfung beim Herunterziehen am oberen Rand über lauscher.app; Inhalte lädt die App nicht nach</td><td>nur wenn du den Abgleich nutzt oder am oberen Rand herunterziehst, ohne zusätzliche Abfrage</td></tr>
  </tbody>
</table></div>
<p>Die iOS-App (auch auf iPad und Apple-Silicon-Macs) fragt bei Bedarf nach der Mikrofonfreigabe, wenn du das Stimmgerät oder eine Singübung startest, nach der Kamerafreigabe, wenn du auf „QR-Code scannen“ tippst, nach der Erlaubnis für Benachrichtigungen, wenn du die Übe-Erinnerung einschaltest, sowie nach der Bluetooth-Freigabe, wenn du in den MIDI-Einstellungen nach einem kabellosen Bluetooth-MIDI-Instrument suchst (gespielte Töne werden nicht aufgezeichnet oder übertragen; USB-MIDI funktioniert ohne zusätzliche Abfrage). Den Standort nutzt sie nicht.</p>
<p>Beim Üben senden die installierten Apps weder Ton noch Lernprofil an mich. Eine Verbindung zu lauscher.app bauen sie nur auf, wenn du den Abgleich zwischen deinen Geräten nutzt oder in der Android-App durch Herunterziehen am oberen Rand nach einer neueren Version prüfst. Dabei verarbeitet Cloudflare deine Verbindungsdaten (Abschnitte 4 und 6).</p>
<p><strong>Geteilte Links in der Android-App.</strong> Damit geteilte Links direkt in der App öffnen können, prüft Android selbst, etwa bei der Installation, ob App und Website zusammengehören. Dafür wird eine öffentliche Datei auf lauscher.app abgerufen, möglicherweise über Dienste von Google. Dein Lernprofil und die Inhalte deiner Links gehören nicht dazu. In den Einstellungen wählst du, ob Links in der App oder im Browser öffnen.</p>

<h3>8. Wie Lauscher Aufgaben auswählt</h3>
<p>Lauscher wertet deinen Lernstand auf deinem Gerät aus und lässt dich zum Beispiel schwierige Aufgaben häufiger üben. Diese Auswahl hat keine rechtlichen oder ähnlich erheblichen Folgen für dich (Art. 22 DSGVO). Ich verkaufe keine Daten und erstelle keine Werbeprofile. Die App enthält keine Werbe-, Analyse- oder Tracking-Bibliotheken.</p>

<h3>9. Kinder</h3>
<p>Lauscher richtet sich gleichermaßen an Kinder, Jugendliche und Erwachsene.</p>
<p><strong>Für Kinder</strong></p>
<p>Du musst deinen echten Namen nicht eingeben. Du kannst auch ohne Übungsstatistik üben. Frag deine Eltern, bevor du sie einschaltest. Wenn du eine Sicherung verschickst, können andere deinen Namen und deine Ergebnisse lesen. Frag vorher deine Eltern. Schickt dir jemand einen Link mit Einstellungen, schau ihn dir mit deinen Eltern an, bevor du ihn übernimmst. Frag sie bitte auch, bevor du mir schreibst.</p>
<p>Im Entdecker-Modus können Eltern eine PIN einrichten. Solange sie aktiv ist, fragt die App auch vor dem Einschalten der Übungsstatistik nach der PIN; ausschalten lässt sich die Statistik jederzeit ohne PIN. Auch geteilte Einstellungen lassen sich dann nur mit der PIN übernehmen. Eltern können das Profil, den Übungsstand und die Einstellungen über „App zurücksetzen“ löschen. Bereits gespeicherte oder geteilte Sicherungen bleiben davon unberührt.</p>

<h3>10. Datensicherheit</h3>
<p>Eine Bildschirmsperre hilft, die Daten auf deinem Gerät zu schützen. Die Web-Version wird ausschließlich über eine verschlüsselte HTTPS-Verbindung ausgeliefert. Beim freiwilligen Abgleich verschlüsselt dein Gerät den Stand zusätzlich, bevor es ihn überträgt (Abschnitt 4).</p>

<h3>11. Deine Rechte</h3>
<p>Wenn ich personenbezogene Daten von dir verarbeite, hast du unter den gesetzlichen Voraussetzungen folgende Rechte. Du kannst dich dafür an <a href="mailto:info@lauscher.app">info@lauscher.app</a> wenden.</p>
<ul>
  <li>Auskunft (Art. 15 DSGVO)</li>
  <li>Berichtigung (Art. 16 DSGVO)</li>
  <li>Löschung (Art. 17 DSGVO)</li>
  <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
  <li>Datenübertragbarkeit (Art. 20 DSGVO). Daten, die du mir bereitgestellt hast und die ich automatisiert aufgrund einer Einwilligung oder eines Vertrags verarbeite, kannst du in einem strukturierten, gängigen und maschinenlesbaren Format erhalten oder, soweit technisch möglich, direkt an einen anderen Verantwortlichen übertragen lassen.</li>
</ul>
<p>Du kannst eine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO). Die Rechtmäßigkeit der Verarbeitung bis zum Widerruf bleibt unberührt.</p>
<p>Auf Daten, die nur auf deinem Gerät liegen, habe ich keinen Zugriff. Wie du sie selbst verwaltest und löschst, steht in Abschnitt 2.</p>
<p>Du hast außerdem das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO), z. B. bei der für mich zuständigen Behörde: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf.</p>

<h3>Dein Widerspruchsrecht nach Art. 21 DSGVO</h3>
<p>Wenn ich Daten aufgrund berechtigter Interessen verarbeite, etwa zur sicheren Bereitstellung der Website oder zur Bearbeitung allgemeiner Anfragen, kannst du aus Gründen deiner besonderen Situation jederzeit widersprechen. Schreibe dazu zum Beispiel an <a href="mailto:info@lauscher.app">info@lauscher.app</a>.</p>
<p>Ich beende dann diese Verarbeitung, es sei denn, ich kann zwingende schutzwürdige Gründe nachweisen, die deine Interessen, Rechte und Freiheiten überwiegen, oder ich benötige die Daten, um Rechtsansprüche geltend zu machen, auszuüben oder zu verteidigen.</p>

<h3>12. Änderungen dieser Datenschutzerklärung</h3>
<p>Ich passe diese Erklärung an, wenn sich die App oder die Rechtslage ändert. Eine bereits installierte App kann noch eine ältere Fassung enthalten. Die aktuelle Erklärung findest du unter <a href="https://lauscher.app/privacy.html" target="_blank" rel="noopener">lauscher.app/<wbr>privacy.html</a>.</p>
`
    },
    en: {
      title: "Privacy Policy",
      updated: "Last updated: 2 January 2027",
      draftNotice: "Draft – not yet legally reviewed.",
      langNotice: "This is a translation. The German version is the legally binding one.",
      html: `
<p>This privacy policy applies to the app <strong>Lauscher</strong>. It covers the web version at <a href="https://lauscher.app/" target="_blank" rel="noopener">lauscher.app</a> and <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>, the Android app and, once available, the iOS app. It explains what data is involved, where it stays and what rights you have.</p>

<h3>In short</h3>
<ul>
  <li>Lauscher has <strong>no user account, no ads, no tracking and no analytics tools</strong>.</li>
  <li>Lauscher uses your progress to select tasks on your device. I do not receive your profile or results when you practice. If you use the web version on iPhone or iPad, device backups may include its data.</li>
  <li><strong>Syncing between your devices</strong> is optional and off by default. Your progress is then stored encrypted on a server. Only devices with your code can read it (section 4).</li>
  <li><strong>Practice statistics</strong> are optional and off by default. Lauscher only starts recording your practice days and practice time on your device when you turn them on. Profile and device backups may include existing statistics.</li>
  <li>The <strong>microphone</strong> is used only by the tuner and the singing exercises (“Sing Intervals”, “Sing Degrees”, “Sing Melodies”, “Sight-Singing”, “Sing a voice back”), and only when you start them. Lauscher detects pitch on your device. It creates <strong>no audio file</strong> and sends no audio off your device.</li>
  <li>The <strong>camera</strong> is used only when you tap “Scan QR code” while setting up syncing. Lauscher reads the code on your device and neither stores nor sends any images (section 4).</li>
  <li>Cloudflare processes connection data when the web version loads or updates. At the previous address, GitHub and Fastly do. Others may receive data when you share a backup, homework, settings or the app, open a link or email me.</li>
</ul>

<h3>1. Controller</h3>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Germany</p>
<p>Email: <a href="mailto:info@lauscher.app">info@lauscher.app</a></p>

<h3>2. Local data on your device</h3>
<p><strong>Overview</strong></p>
<ul>
  <li>Lauscher keeps your settings, profile and learning progress on your device. I do not receive them. Only if you sync your devices is an encrypted copy stored on a server (section 4).</li>
  <li>You do not have to enter a name.</li>
  <li>Lauscher only saves practice days and practice time if you turn on the practice statistics.</li>
  <li>You can delete your data at any time. The end of this section explains how.</li>
</ul>
<p><strong>In detail</strong></p>
<p>So that Lauscher remembers your settings, the app stores the following in your device's local storage (the browser's or app's “localStorage”). The Android and iOS apps also keep a copy of it as a file in the app's protected storage (appearance and language, master volume, Explorer Mode with the check value of the PIN, profile, custom color themes, practice reminder and, if applicable, that you turned the practice statistics off) so that your data can be restored if the web storage is lost. If a stored profile can no longer be read completely, the app keeps a copy of it until you delete or restore it. The web version also asks the browser not to delete this data by itself. The following is stored:</p>
<ul>
  <li><strong>Appearance and language:</strong> chosen color theme, light/dark mode, app language, whether the next task starts automatically, whether correct answers play a sound and whether you have finished the welcome assistant.</li>
  <li><strong>Profile:</strong> optionally a name or nickname the app uses to address you; selected instruments or roles and training focuses; notation and display options; practice duration and break reminder; piano tone, room sound and mixer settings; metronome profiles, saved exercises, your own practice mixes, and tuner and fretboard settings; custom color themes; your most recent exam results with the time of each exam (at most 25 entries), and for each exam level you passed, when you passed it and when an optional repeat is due. Combined exams use the same locally stored exam history as individual exams.</li>
  <li><strong>Listening comparisons (major and minor, minor and major third):</strong> Lauscher saves up to two complete rounds per topic in your profile. For each round it keeps the local calendar date, task plan version and variant, task order and your answers. It calculates the score on your device. The score does not affect your practice statistics or learning path. Optional re-listening and side-by-side comparison after the second round are not stored and leave both the comparison and your practice progress unchanged. No audio recordings are saved for this comparison. A new comparison replaces the previous one only after you complete the first round. Resetting your profile deletes the comparisons.</li>
  <li>The personal daily recap uses the results of the round. The musical encore is optional. Your choice of ending and your answers in it are not stored.</li>
  <li><strong>Home screen thoughts:</strong> Lauscher picks short tips on your device to match the exercise shown. It keeps track of which tips you’ve seen only in memory until you restart the app.</li>
  <li><strong>Practice progress:</strong> the exercise you last chose, plus the level and options you chose for each exercise, so you can pick up where you left off after a restart. Lauscher also remembers which answers you recently found difficult and what you mixed them up with (e.g. a minor sixth with a major sixth), so they come up a little more often when you practice. This information fades by itself after a few days. For each exercise level, Lauscher also counts the tasks you solved (up to 75 at most) and the days on which you practiced it (up to 2 at most). Lauscher remembers the last of these days, how many of the last 20 tasks you got right on the first try, whether the level counts as mastered and when it is due for a refresher. The app needs this information to show your learning progress and select suitable tasks. It is stored regardless of the practice statistics. Profiles from older versions may contain higher numbers until you delete the saved statistics.</li>
  <li><strong>Milestones and daily round:</strong> unlocked milestones with the time you unlocked them and the information that triggers them: which exercise areas, tools and knowledge articles you have already used, which exam areas you passed and counters for individual skills, for example your longest run of correct answers. These counters stop once the highest goal is reached, at 20 at the latest. In addition, the day of the last daily round and of the last round with a refresher, after a greeting on your return from a longer break the last practice day before it, so that Lauscher only greets you once, the chosen round length, the new level the daily round is currently staying with, an optional weekly goal, and the learning path you chose along with the day you started it. Lauscher calculates your progress along the learning path from your practice progress, your exams, the articles you’ve read and quick tests. If you take a quick test in a learning path, the app stores, for each exercise level tested, the day, whether you passed and, for tests you passed, after how many more tasks practice counts again. The daily round uses the active learning path and practice progress to select suitable exercises. When you only need another day of practice to earn a checkmark, Lauscher can let you know in the learning path. The app only remembers showing this hint until the next launch. If you mix up major and minor or fourths and fifths several times in a learning path, Lauscher can offer you a listening comparison. The mistakes counted for this and your answers in the comparison stay in memory only and don’t count toward your practice progress.</li>
  <li><strong>Practice statistics (optional):</strong> only if you turn them on. The next paragraph lists the data involved.</li>
  <li><strong>Explorer Mode:</strong> whether the simplified mode for kids and beginners is on and – if you set one up – the 4-digit parent/teacher PIN. The PIN is not stored in plain text, only as a check value (hash) the app compares your input against.</li>
  <li><strong>Device-specific:</strong> the master volume you set, a tap latency you calibrated yourself for rhythm exercises with the time of the measurement, your MIDI settings, including the selected instrument’s ID and name, the vibration preference in the Android and iOS apps and in browsers on Android, whether keyboard shortcuts are turned off and whether you turned the practice statistics on or off. The web version also remembers how often and on which day it last suggested using Lauscher as an app, and whether that is settled for you. When installed from Firefox on Android, it also remembers the color of the system bars. These settings are excluded from the profile backup.</li>
  <li><strong>“For your lesson” card:</strong> only if you tap “Save for my lesson” after a piece of homework. The card contains the homework with its amount, title and note, how many tasks you did and how many of them were right on the first try, and up to three spots that were still tricky. It does not say when or for how long you practiced. Lauscher keeps only one card and does not send it anywhere. It is not part of the profile backup and stays until you delete it, replace it with a new one or reset your profile.</li>
  <li><strong>Practice reminder (Android and iOS apps):</strong> whether it is turned on, the chosen weekdays and the time. When it is on, the app schedules the next reminders on your device in advance. Their texts may contain your profile name and details of your practice progress (e.g. topics you practiced, mastered levels, sounds you mix up or an exam you passed the day before and, with practice statistics turned on, your weekly goal) and appear as notifications, depending on your device settings also on the lock screen.</li>
  <li><strong>Home screen widgets (Android app):</strong> A compact summary of your current practice status (next exercise, active learning path, daily round, tricky sound pairs, and—with practice statistics turned on—your weekly goal and your practice days from the last two months, plus the colors of your chosen theme and the appearance set for each widget) is kept locally in the app’s protected storage (“SharedPreferences”) so home screen widgets can display it. This data never leaves your device, is excluded from Android backups and is cleared when you reset the app.</li>
  <li><strong>Exam in progress:</strong> Lauscher keeps the questions and your answers in session storage (“sessionStorage”) so you can continue after reloading. Finishing or canceling the exam deletes this record. You cannot resume an exam from a record more than twelve hours old. The web version also briefly stores update information here to prevent repeated reloads.</li>
</ul>
<p><strong>Optional practice statistics.</strong> Lauscher can keep track of the days on which you practiced and for how long. The app uses this to show your practice calendar with a review of each day, your weekly goal and the milestones for practice days, practice time and number of tasks. If progress hints are also on, the home screen adds a note after 1, 5 and 15 minutes of active practice each day. Lauscher stores no additional data for this. These statistics are turned off at first. You can turn them on in the welcome assistant or at any time in the app settings via “Save practice statistics”. If a parent PIN is set in Explorer Mode, the app asks for this PIN before turning them on; you can turn the statistics off at any time without a PIN. Without them you can use all exercises, exams, daily rounds and learning paths, and your learning progress is kept. When turned on, this feature records the following:</p>
<ul>
  <li>your practice days (at most 400) and your longest practice time in a single day;</li>
  <li>for each of the last 120 practice days the number of tasks solved, the active practice time, the number of tasks solved and solved on the first try for each exercise, the number of warm-up programs and whether you completed the daily round;</li>
  <li>the total number of solved tasks and completed daily rounds.</li>
</ul>
<p>When you turn the statistics off, recording stops immediately. Data already saved stays until you remove it in the app settings via “Delete saved statistics”. You can undo the deletion for a short time right afterwards. Your learning progress, exam results and unlocked milestones are kept. If you turn the statistics on again later, they count from that point on. Lauscher does not fill in the time in between.</p>
<p>If you already used Lauscher before this choice existed, recording is also turned off until you turn it on. The app does not delete your earlier statistics by itself. The practice statistics are not sent to me. If you sync your devices, they are part of the encrypted data that only your devices can read (section 4). If you delete them, this also applies to your other devices at the next sync.</p>
<p>To vary the music, Lauscher remembers recently played closing music and listening breaks only in memory during the current session. Reloading or restarting the app clears this history.</p>
<p>Beyond that, Lauscher keeps <strong>no</strong> history of your individual answers from regular exercises and no logs of individual sessions. During music dictation, your drafts and undo history stay only in your device’s working memory. Which task comes up again in the same session after a mistake is only remembered while the app is open; the mix-ups listed above under “Practice progress”, however, stay stored until they fade.</p>
<p>Lauscher creates <strong>links and QR codes for homework and settings</strong> on your device. For homework, they contain the exercise, level and options, the practice mix or the learning path and selected stage, plus, if you wish, an amount (for example “10 tasks”) and your short note. For shared settings, they contain the selection you put together: Explorer Mode, instruments and focus, learning path, daily round length, learning aids, note and chord names, and the break reminder. This selection is initially filled in with your own settings. Any title you enter is added as well. Lauscher does not add your name, parent PIN, practice progress, results or practice statistics. Keep personal details out of the title and the note. In a normal page request, the browser does not send the part after “#” to the web server. Anyone with the full link or QR code can read those details. If you open a link with settings, Lauscher first shows you what will change and only saves the settings on your device once you apply them.</p>
<p><strong>External links and “Share Lauscher”</strong> open the selected site or app only when you tap them. As soon as you open a link, providers such as WhatsApp and Telegram may receive your IP address and details from the link, such as the recommendation text and Lauscher’s address. You decide whether to send the message afterwards.</p>
<p><strong>Storing and reading information on your device.</strong> When you select a language, start an exam, keep your learning progress or set a practice reminder, Lauscher stores the details needed for that feature on your device. Section 25(2) no. 2 of Germany’s TDDDG applies where storing or reading information is strictly necessary to provide a feature you expressly request. This also covers the practice statistics: Lauscher only records them once you turn them on. Without this data the app cannot show your practice calendar and weekly goal. You can turn them off again at any time. The web version also stores files for offline use (section 6).</p>
<p><strong>Profile and backups.</strong> Without syncing, Lauscher does not transfer your profile. You turn on encrypted syncing between devices yourself, and you can share backups yourself (section 4). Automatic Android backups to your Google account are disabled for the Android app. The iOS app excludes its data from iCloud backups and backups on your computer. You can use syncing or a profile backup to move to a new device. Data from the web version on iPhone and iPad may be included in an iCloud backup or a backup on your computer. You control this in your device settings. I have no access to those backups.</p>
<p><strong>Retention and deletion.</strong> Your settings and progress generally remain stored until you change or reset them or clear the app or website data. The limits described above apply to individual records. You can delete data yourself:</p>
<ul>
  <li>for individual levels or an entire exercise directly via the “Manage progress” menu in the respective level picker (practice time, calendar and milestones remain unchanged);</li>
  <li>only the practice statistics in the <strong>app settings via “Delete saved statistics”</strong>;</li>
  <li>in the app under <strong>Account → Local &amp; Private → “Reset Profile”</strong> (also turns the practice statistics off);</li>
  <li>in the <strong>app settings via “Reset App”</strong> (deletes your profile, practice progress and all app settings; it does not delete backup files you saved on the device or shared, or the app files the web version stores for offline use);</li>
  <li>by uninstalling the app or clearing the website data in your browser.</li>
</ul>

<h3>3. Microphone (tuner and singing exercises)</h3>
<p>When you tap Start in the “Tuner” tool, or start a task or tap the microphone pad in a singing exercise (“Sing Intervals”, “Sing Degrees”, “Sing Melodies”, “Sight-Singing”, “Sing a voice back”), your device asks for microphone permission if needed. Once device permission is granted, Lauscher analyzes the microphone signal <strong>in real time on your device</strong> to display the pitch or to check whether you hit the target notes.</p>
<ul>
  <li>Lauscher processes short segments of sound in memory and continuously overwrites them. It creates <strong>no audio file</strong> and sends no audio off your device. Your practice progress may include whether you solved a task.</li>
  <li>The microphone turns off when you stop or leave the tuner, leave a singing exercise or put the app in the background. In the singing exercises it stays on between tasks, even if you stop a round or move on to the next task. If you do not start a new round, it turns off after 45 seconds at the latest. The tuner keeps running during silence.</li>
  <li>Lauscher prefers the built-in microphone because it is more accurate. To find it, the app reads the list of available microphones. It does not store this list.</li>
  <li>Without device permission, the rest of the app works as usual.</li>
  <li>You can turn off microphone access at any time in your device or browser settings.</li>
</ul>

<h3>4. Profile backup and syncing between devices</h3>
<p>Under <strong>Account → Local &amp; Private → “Back Up Profile”</strong> you can save your profile as a file (“lauscher-profil-YYYY-MM-DD.json”) and load it again later. The file contains the data listed in section 2 (appearance and language, profile, exam results, listening comparisons, practice progress, milestones, any saved practice statistics and practice reminder, as well as whether Explorer Mode is on) and the time of the backup with the app version, so you can take it to a new device, for example. If there are practice statistics, the file also contains a random ID. It tells Lauscher which part of the statistics comes from which of your devices, so nothing is counted twice when merging. The parent/teacher PIN and device-specific values such as the tap latency or your decision on practice statistics are not included.</p>
<ul>
  <li><strong>Save to Device (Android app and browser):</strong> The file is stored on your device – in the Android app in the folder “Documents/Lauscher”, and in the browser in your downloads folder. On older Android versions (up to Android 10) the app asks for storage permission for this. In the iOS app this option is not shown; instead you save via the share menu (e.g. “Save to Files”) so the backup is not lost in the app's private storage area when uninstalling.</li>
  <li><strong>Share:</strong> If you choose “Share” – in the iOS app “Back Up Profile” opens this menu directly –, your device's share menu opens. You decide where the file goes, e.g. to “Files”, a cloud storage service, a messenger or email. The privacy terms of the service you choose apply to this. Lauscher itself does not send anything to me in the process. For this, the Android and iOS apps place the file temporarily in the app's cache and delete it as soon as you open the app again after more than an hour.</li>
  <li><strong>Load:</strong> When importing, the app only reads the file you select. You decide whether it replaces your profile or is merged with it. Both happen on your device. Loading a backup does not turn on the practice statistics. If they are turned off on your device, the app adopts statistics from the backup only if you choose this when loading.</li>
</ul>
<p>The backup file is <strong>not encrypted</strong>, so keep it in a place you consider appropriate for your name and settings.</p>
<p id="device-sync"><strong>Syncing between your devices (optional, at lauscher.app and in the Android and iOS apps).</strong> Under <strong>Account → Local &amp; Private → “Sync devices”</strong> you can keep your progress the same on several devices. Syncing is off until you start it or connect a device with a code. If a parent PIN is set up in Explorer Mode, the app asks for it first.</p>
<ul>
  <li><strong>What is synced:</strong> name, role, instruments, focus areas, goals, learning path, practice progress, exam results, listening comparisons, milestones, hints already seen, practice mixes, saved exercises, metronome profiles and custom color themes. A device only contributes practice statistics if they are turned on there. Appearance, language, sound and app settings, practice reminders and the parent PIN are not included.</li>
  <li><strong>Encryption:</strong> Your device creates a random code and derives a key from it. It encrypts your progress before sending it. Lauscher does not send the code or the key to the server. This means that neither I nor the hosting provider can read the content. Anyone who knows your code can read, change and delete it. Only enter it on your own devices.</li>
  <li><strong>Camera:</strong> When you tap “Scan QR code”, your device asks for camera permission if needed. Lauscher analyzes the camera image in your device’s memory and only looks for the QR code. Images are neither stored nor sent. The camera switches off as soon as the code is recognized, you stop scanning or the app moves to the background. Without a camera, you can type in the code. You can withdraw the permission at any time in your device or browser settings.</li>
  <li><strong>What is stored on the server:</strong> the encrypted data, its size, a version number, the day on which it will be deleted and an identifier derived from the code that your devices use to find it. As with any page view, connection data including your IP address is processed during the transfer (section 6). Lauscher does not store it together with your data.</li>
  <li><strong>Where:</strong> at <strong>Cloudflare</strong> (section 6), which stores the data on my behalf. The storage location is set to the European Union. <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" target="_blank" rel="noopener">Cloudflare’s data processing addendum</a> applies.</li>
  <li><strong>When:</strong> when you open and leave the app, about once a minute at most after changes, otherwise about every ten minutes while the app is open, and whenever you tap “Sync now” or pull down from the top of an overview screen. If you switch off “Sync automatically”, this device only transfers data on your request (“Sync now” or pull to refresh).</li>
  <li><strong>Legal basis:</strong> I process this data to provide the feature you have asked for (Art. 6(1)&#8288;(b) GDPR). To stay connected, your device remembers the code, checksums of the last shared state, the time of the last sync and whether it syncs automatically (Section 25(2) no. 2 TDDDG). These details are not part of any profile backup.</li>
  <li><strong>Deletion:</strong> “End everywhere” deletes the data on the server immediately. If no device syncs for twelve months, it is deleted automatically. For technical reasons, Cloudflare can restore deleted data for up to 30 days, and then only in encrypted form. “Disconnect this device only”, “Reset Profile”, “Reset App” and replacing your profile with a backup only disconnect the device in question. The data on the server then remains for your other devices. Without your code, I cannot tell which data is yours. It is therefore best to delete it yourself while a device is still connected.</li>
</ul>

<h3>5. Contact by email</h3>
<p>Via <strong>Info (“About Lauscher”) → “Message the Developer / Contact”</strong>, your email app opens with a prepared message. It contains an info line with the app version, platform (Android app, iOS app or browser) and app language, which you can delete before sending. I receive the message only when you send it. Contacting me is optional. I need a working email address to reply.</p>
<p><strong>“Give Feedback”</strong> (in “About Lauscher” and in the settings) also opens a prepared message, in this case to <a href="mailto:feedback@lauscher.app">feedback@lauscher.app</a>. To help me reproduce bugs, its info line also contains your device with its operating system and your browser, as far as your browser provides these details. Lauscher puts them together only when you open “Give Feedback”, shows them to you there and does not store them. You can delete this line before sending, too.</p>
<ul>
  <li><strong>Data processed:</strong> your email address, possibly your name, the content of your message and the info line if you include it.</li>
  <li><strong>Purpose and legal basis.</strong> I use your message to respond to you, investigate reported issues and improve the app based on your feedback. These are my legitimate interests under Art. 6(1)&#8288;(f) GDPR.</li>
  <li><strong>Email provider:</strong> I read and reply to your messages directly in <strong>Proton Mail</strong> (Proton AG, Route de la Galaise 32, 1228 Plan-les-Ouates, Geneva, Switzerland). Switzerland is covered by an adequacy decision of the European Commission under Art. 45 GDPR. Proton says it uses servers in Switzerland, Germany and Norway and keeps backups for up to 30 days. More information is available in <a href="https://proton.me/mail/privacy-policy" target="_blank" rel="noopener">Proton's privacy policy</a>.</li>
  <li>Where Proton processes personal data on my behalf under the GDPR, Proton’s <a href="https://proton.me/legal/dpa" target="_blank" rel="noopener">Data Processing Agreement</a> applies.</li>
  <li><strong>Retention.</strong> I delete the email correspondence as soon as I no longer need it and no later than twelve months after the individual inquiry is resolved. If the law requires me to keep particular records, I retain those records until the applicable period expires.</li>
</ul>
<p><strong>Public reports on GitHub.</strong> As long as the Lauscher project page on GitHub is public, you can also write a report (“issue”) there with your own GitHub account. Everyone can read your GitHub name and what you write, so leave out anything personal and use email for that instead. I use reports to investigate bugs and improve the app (legitimate interest, Art. 6(1)&#8288;(f) GDPR). They stay public until they are deleted. You can ask me to do that at any time. GitHub processes data under its own privacy statement (section 6).</p>

<h3>6. Web version (hosting via Cloudflare and GitHub Pages)</h3>
<p>The web version runs at <a href="https://lauscher.app/" target="_blank" rel="noopener">lauscher.app</a>. Its previous address, <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a>, stays available for a while so you can take your progress with you. Which providers process your connection data depends on the address you open. This data includes your IP address, the time of the request, the file requested and browser and system information. It is processed when the website loads or checks for updates. Your browser needs to send connection data to retrieve the files.</p>
<p><strong>Taking your progress with you:</strong> If you choose “Take progress with me” at the old address, your browser hands your profile from one tab to the other. It does not leave your device. It is only stored at the new address once you confirm it there.</p>
<p><strong>lauscher.app:</strong> This address is delivered by <strong>Cloudflare</strong> (Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA) through its global content delivery network. Where Cloudflare processes personal data on my behalf, <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" target="_blank" rel="noopener">Cloudflare’s data processing addendum</a> applies.</p>
<p><strong>jbkstr.github.io/<wbr>lauscher:</strong> I publish this address on <strong>GitHub Pages</strong>. GitHub’s privacy statement lists GitHub B.V. (Netherlands) and GitHub, Inc. (USA).</p>
<p>There, the website is delivered via the content delivery network of <strong>Fastly</strong> (Fastly, Inc., USA), which GitHub names in its <a href="https://docs.github.com/en/site-policy/privacy-policies/github-subprocessors" target="_blank" rel="noopener">list of subprocessors</a>. Fastly processes the connection data needed to deliver the files, including your IP address.</p>
<ul>
  <li><strong>Legal basis:</strong> Art. 6(1)&#8288;(f) GDPR; my legitimate interest is providing the web version reliably and securely.</li>
  <li><strong>Server logs.</strong> GitHub <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages" target="_blank" rel="noopener">logs IP addresses for security purposes</a>, even if you are not signed in to GitHub. The public documentation for GitHub Pages does not specify a fixed retention period for these logs. Cloudflare also processes IP addresses to deliver the website and protect it from attacks. Its privacy policy does not specify a fixed retention period for visitors to customer websites.</li>
  <li><strong>Transfers to the US.</strong> Connection data may be processed in the US. Cloudflare, Inc., GitHub, Inc. and <a href="https://www.fastly.com/data-privacy-framework" target="_blank" rel="noopener">Fastly, Inc.</a> state that they participate in the EU-US Data Privacy Framework. The European Commission’s adequacy decision under Art. 45 GDPR applies to transfers covered by the recipient’s active certification.</li>
  <li><strong>More information:</strong> in <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare’s privacy policy</a>, <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub's privacy statement</a> and <a href="https://www.fastly.com/privacy" target="_blank" rel="noopener">Fastly's privacy policy</a>.</li>
</ul>
<p>The web version loads fonts, sounds and code from the same website. The installed apps already include these files. Lauscher does not embed ads or analytics services.</p>
<p><strong>Listening examples on /entdecken.</strong> When you play an example, your browser loads the short clip from lauscher.app. This page does not create a profile or record your choices as practice. The practice links open the web app.</p>
<p><strong>Offline use and updates.</strong> So you can practice offline, the web version uses a service worker as soon as you first open it to store app files, fonts and sounds in your browser (“Cache Storage”). This happens automatically and even if you have not installed the app on your home screen. Lauscher is built as a web app that also works without a connection and needs these files to do so. Section 25(2) no. 2 TDDDG applies where storing them is strictly necessary for this. These files do not include your learning profile. When you are online, your browser may check the web address you opened for updates in the background when you open or return to the app. A downloaded update takes effect when the home screen is idle or the next time you open the app. Pulling down from the top of an overview screen checks for a new version right away and installs it directly. You can clear the cache by deleting the website data in your browser.</p>

<h3>7. Android and iOS apps</h3>
<p>When you download the Android installation file (APK) from <a href="https://lauscher.app/android" target="_blank" rel="noopener">lauscher.app/<wbr>android</a>, <strong>Cloudflare</strong> processes the connection data needed for the download, including your IP address (section 6). The download cannot proceed without this data. My legitimate interest is to make the file available securely (Art. 6(1)&#8288;(f) GDPR). An app installed this way does not update automatically. When you pull down from the top of an overview screen in the Android app, it checks only the public version metadata at lauscher.app/android/apk.json on your request (with no profile or usage data) and offers a link to the download page if a newer version is available.</p>
<p>Lauscher is not available in app stores at the moment. Once you can get the app from <strong>Google Play</strong> (Google Ireland Limited, Ireland) or the <strong>App Store</strong> (Apple Distribution International Limited, Ireland), the store operator processes the data needed for download, installation and updates under its own privacy policy.</p>
<p>The Android app requests the following permissions:</p>
<div class="legal-table-wrap"><table>
  <thead><tr><th>Permission</th><th>Purpose</th><th>When</th></tr></thead>
  <tbody>
    <tr><td>Microphone</td><td>Pitch detection in the tuner and singing exercises</td><td>only when you start the feature and microphone access is enabled</td></tr>
    <tr><td>Camera</td><td>Reading the QR code for syncing between your devices (section 4)</td><td>only when you tap “Scan QR code” and camera access is enabled</td></tr>
    <tr><td>MIDI &amp;&nbsp;Bluetooth (Nearby devices, scan from Android&nbsp;12)</td><td>Connecting a USB or Bluetooth MIDI instrument (digital piano/keyboard) for local input (without location access)</td><td>only when you enable MIDI in settings or scan for Bluetooth MIDI instruments on Android&nbsp;12 and later; played notes are never recorded or transmitted</td></tr>
    <tr><td>Vibration</td><td>Short pulses to give feedback on answers</td><td>only when you enable vibration in the settings, without a separate prompt</td></tr>
    <tr><td>Notifications (Android 13+)</td><td>Gentle practice reminders on your chosen weekdays and time — scheduled locally on your device only, with no server or push service</td><td>only after your consent when you turn on practice reminders in settings</td></tr>
    <tr><td>Run at startup, keep device awake briefly</td><td>Setting up scheduled practice reminders again after the device restarts, and showing them</td><td>not requested; only for the practice reminder</td></tr>
    <tr><td>Storage (up to Android 10 only)</td><td>Saving a profile backup to “Documents/Lauscher”</td><td>only when you save a backup locally</td></tr>
    <tr><td>Audio settings</td><td>Setting up sound output and microphone operation for the tuner and the singing exercises</td><td>not requested</td></tr>
    <tr><td>Internet</td><td>Optional syncing between your devices (section 4) and manual version checks when pulling down from the top via lauscher.app; the app does not load content from the internet</td><td>only when you use syncing or pull down to refresh, without a separate prompt</td></tr>
  </tbody>
</table></div>
<p>The iOS app (including on iPad and Apple Silicon Macs) requests microphone access if needed when you start the tuner or a singing exercise, camera access when you tap “Scan QR code”, permission for notifications when you turn on practice reminders, and Bluetooth access only when you search for a wireless Bluetooth MIDI instrument in MIDI settings (played notes are never recorded or transmitted; USB MIDI works without an extra prompt). It does not use location.</p>
<p>When you practice, the installed apps send me neither audio nor your learning profile. They only connect to lauscher.app if you use syncing between your devices or check for a newer version by pulling down from the top in the Android app. Cloudflare then processes your connection data (sections 4 and 6).</p>
<p><strong>Shared links in the Android app.</strong> So that shared links can open directly in the app, Android itself checks, for example during installation, whether the app and the website belong together. For this, a public file on lauscher.app is requested, possibly through Google services. Your learning profile and the contents of your links are not part of this. In the settings you choose whether links open in the app or in the browser.</p>

<h3>8. How Lauscher selects tasks</h3>
<p>Lauscher uses your progress on your device to give you more practice with tasks you find difficult. This selection has no legal or similarly significant effects on you (Art. 22 GDPR). I do not sell data or create advertising profiles. The app contains no advertising, analytics or tracking libraries.</p>

<h3>9. Children</h3>
<p>Lauscher is designed equally for children, teenagers and adults.</p>
<p><strong>For children</strong></p>
<p>You do not need to enter your real name. You can practice without keeping statistics. Ask your parents before turning them on. If you send someone a backup, they can read your name and results. Ask your parents first. If someone sends you a link with settings, look at it with your parents before you apply it. Please also ask them before emailing me.</p>
<p>In Explorer Mode, parents can set a PIN. While it is active, the app also asks for the PIN before turning on practice statistics; they can be turned off at any time without a PIN. Shared settings can also only be applied with the PIN then. Parents can delete the profile, practice progress and settings via “Reset App”. This does not remove backups already saved or shared.</p>

<h3>10. Data security</h3>
<p>A screen lock helps protect the data on your device. The web version is served exclusively over an encrypted HTTPS connection. With optional syncing, your device also encrypts your progress before sending it (section 4).</p>

<h3>11. Your rights</h3>
<p>When I process your personal data, you have the following rights subject to the applicable legal conditions. You can contact me at <a href="mailto:info@lauscher.app">info@lauscher.app</a> to exercise them.</p>
<ul>
  <li>Access (Art. 15 GDPR)</li>
  <li>Rectification (Art. 16 GDPR)</li>
  <li>Erasure (Art. 17 GDPR)</li>
  <li>Restriction of processing (Art. 18 GDPR)</li>
  <li>Data portability (Art. 20 GDPR). If I process data you provided to me by automated means on the basis of consent or a contract, you can receive that data in a structured, commonly used, machine-readable format or have it transferred directly to another controller where technically feasible.</li>
</ul>
<p>You can withdraw consent at any time (Art. 7(3) GDPR). Withdrawal does not affect the lawfulness of processing based on your consent before you withdrew it.</p>
<p>I cannot access data stored only on your device. Section 2 explains how to manage and delete it yourself.</p>
<p>You also have the right to lodge a complaint with a data protection supervisory authority (Art. 77 GDPR), for example the authority responsible for me: the State Commissioner for Data Protection and Freedom of Information of North Rhine-Westphalia (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf, Germany.</p>

<h3>Your right to object under Art. 21 GDPR</h3>
<p>When I process data based on legitimate interests, for example to provide the website securely or handle general inquiries, you can object at any time on grounds relating to your particular situation. You can do this by emailing <a href="mailto:info@lauscher.app">info@lauscher.app</a>.</p>
<p>I will stop that processing unless I can demonstrate compelling legitimate grounds that override your interests, rights and freedoms or I need the data to establish, exercise or defend legal claims.</p>

<h3>12. Changes to this privacy policy</h3>
<p>I update this policy when the app or the law changes. An app you have already installed may still contain an older version. The current policy is available at <a href="https://lauscher.app/privacy.html?lang=en" target="_blank" rel="noopener">lauscher.app/<wbr>privacy.html</a>.</p>
`
    }
  },
  terms: {
    de: {
      title: "Nutzungsbedingungen",
      updated: "Stand: 01.01.2027",
      draftNotice: "Entwurf – noch nicht rechtlich geprüft.",
      html: `
<p>Hier steht, wie du die App <strong>Lauscher</strong> nutzen darfst und was du von ihr erwarten kannst. Diese Nutzungsbedingungen gelten für die Web-Version unter <a href="https://lauscher.app/" target="_blank" rel="noopener">lauscher.app</a> und <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a> (auch als Einzeldatei „lauscher-mobile.html“), die Android-App und, sobald verfügbar, die iOS-App.</p>

<h3>Kurz gesagt</h3>
<ul>
  <li>Lauscher ist <strong>kostenlos, werbefrei und ohne Benutzerkonto</strong> nutzbar.</li>
  <li>Du darfst Lauscher zum Üben und Lernen sowie im <strong>Musikunterricht</strong> verwenden, auch wenn der Unterricht bezahlt wird.</li>
  <li>Lauscher ist ein privates Hobbyprojekt und derzeit eine <strong>Beta-Version</strong>. Fehler sind möglich, Funktionen und Inhalte können sich ändern.</li>
  <li>Schütze dein <strong>Gehör und deine Stimme</strong>: Beginne mit moderater Lautstärke und singe ohne Anstrengung.</li>
  <li>Deine Daten liegen auf deinem Gerät. <strong>Sichere dein Profil</strong> regelmäßig (Abschnitt 6).</li>
</ul>

<h3>1. Anbieter und Bezug</h3>
<p>Anbieter von Lauscher ist:</p>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Deutschland</p>
<p>E-Mail: <a href="mailto:info@lauscher.app">info@lauscher.app</a></p>
<p>Lauscher läuft als Web-App im Browser. Die Android-App gibt es zusätzlich als APK-Datei (Abschnitt 7). In App-Stores gibt es Lauscher derzeit nicht.</p>

<h3>2. Was Lauscher bietet</h3>
<p>Lauscher bietet Übungen zu Gehörbildung, Musiktheorie, Notenlesen, Tabulatur, Rhythmus, Singen und Studio-Hören. Dazu kommen Lernpfade, Prüfungen, Wissensartikel mit interaktiven Hörbeispielen und akustischen Täuschungen und Werkzeuge wie Metronom, Stimmgerät und Griffbrett. In der Tabulatur lassen sich Spielweisen wie Pull-off und Slide nach Gehör unterscheiden. Beim Notenlesen können Bildschirmleser die Positionen und sichtbaren Vorzeichen vorlesen. Die Nutzung ist kostenlos und erfordert keine Registrierung.</p>
<p>Lauscher ist eine <strong>Beta-Version</strong>. Übungen, Bewertungen und Texte können Fehler enthalten. Ich entwickle die App in meiner Freizeit weiter und kann dabei Funktionen, Inhalte und Klänge ändern oder entfernen. Ich kann auch das ganze Angebot einstellen. Updates, bestimmte künftige Funktionen und eine ständige Verfügbarkeit der Web-Version sage ich nicht zu. Deine gesetzlichen Rechte bleiben davon unberührt.</p>

<h3>3. Erlaubte Nutzung</h3>
<p>Du darfst Lauscher kostenlos nutzen:</p>
<ul>
  <li>zum eigenen Üben und Lernen, allein oder mit anderen;</li>
  <li>im Musikunterricht und in Proben, zum Beispiel in Schulen, Musikschulen, Hochschulen, Chören und Ensembles oder im Einzelunterricht. Das gilt auch für bezahlten Unterricht.</li>
</ul>
<p>Dieses Nutzungsrecht ist nicht ausschließlich und zeitlich nicht befristet. Verstößt du erheblich gegen diese Bedingungen, kann ich es beenden.</p>
<p>Folgendes ist nur erlaubt, wenn ich vorher zugestimmt habe. Eine Zustimmung per E-Mail genügt:</p>
<ul>
  <li>die App oder Teile davon verkaufen, vermieten oder als eigenes oder kommerzielles Produkt anbieten;</li>
  <li>Urheber-, Namens- oder Lizenzhinweise entfernen oder verändern;</li>
  <li>veränderte Fassungen, zum Beispiel veränderte APK-Dateien, verbreiten, auch unter einem anderen Namen.</li>
</ul>
<p>Rechte, die dir das Gesetz auch ohne meine Zustimmung gibt, bleiben bestehen (zum Beispiel nach §§ 69d und 69e UrhG). Der Quellcode steht insgesamt nicht unter einer Open-Source-Lizenz, auch soweit er auf GitHub öffentlich einsehbar ist. Was du dort mit öffentlichen Repositories tun darfst, etwa sie ansehen und auf GitHub kopieren („Fork“), regeln zusätzlich die Nutzungsbedingungen von GitHub.</p>
<p>Einige Bestandteile stehen unter freien Lizenzen, zum Beispiel die Schriftarten, die verwendeten Bibliotheken sowie die Klavier- und Gitarrenklänge. Für sie gelten die jeweiligen Lizenzbedingungen. Diese gehen den Nutzungsbedingungen vor. Du findest sie unter <a href="https://lauscher.app/licenses.html" data-legal-nav="licenses">Lizenzen</a>.</p>

<h3>4. Rechte an Inhalten</h3>
<p>Soweit Quellcode, Texte, Gestaltung, Klänge, Grafiken und das Maskottchen („Lauschebär“) rechtlich geschützt sind und nicht unter einer freien Lizenz stehen, bleiben die Rechte daran bei mir oder den jeweiligen Rechteinhabern.</p>
<p>An deinen eigenen Eingaben, zum Beispiel deinem Profilnamen, deinen Übe-Mixen und Farbschemata, erhalte ich keine Rechte.</p>

<h3>5. Hinweise zu Gehör, Stimme, Werkzeugen und Prüfungen</h3>
<ul>
  <li><strong>Gehör:</strong> Lauscher erzeugt Klänge, Akkorde, reine Sinustöne und rosa Rauschen (vor allem im Bereich Studio-Hören). Ein Limiter in der App dämpft Pegelspitzen. Wie laut es wirklich wird, hängt aber von deinem Gerät und deinen Kopfhörern oder Lautsprechern ab. Prüfe die Lautstärke vor dem Abspielen, besonders bei Kopfhörern, und beginne moderat.</li>
  <li><strong>Stimme:</strong> Die Einsing- und Singübungen dienen der musikalischen Vorbereitung. Sie ersetzen keinen Gesangsunterricht, keine Logopädie und keine medizinische Behandlung. Singe entspannt, mach Pausen und hör auf, wenn sich deine Stimme angestrengt anfühlt oder schmerzt.</li>
  <li><strong>Stimmgerät und Metronom:</strong> Beide sind Übungshilfen und keine geeichten Messgeräte. Mikrofon, Raum, Nebengeräusche und die Verzögerung deines Geräts können die Genauigkeit beeinflussen.</li>
  <li><strong>Lernpfade zur Prüfungsvorbereitung:</strong> Einige Lernpfade orientieren sich an verbreiteten Musikprüfungen, zum Beispiel an den Leistungsabzeichen der Musikverbände, dem Musik-Abitur oder Aufnahmeprüfungen an Musikhochschulen. Lauscher ist davon unabhängig. Verbände, Behörden und Hochschulen haben die Lernpfade weder geprüft noch empfohlen. Maßgeblich ist allein die jeweils gültige Prüfungsordnung. Einen Prüfungserfolg kann ich nicht zusagen.</li>
</ul>

<h3>6. Deine Daten und Sicherungen</h3>
<p>Lauscher speichert Einstellungen, Übungsstand, Übe-Mixe, eigene Farbschemata und Prüfungsergebnisse auf deinem Gerät. Nur wenn du „Geräte abgleichen“ einschaltest, liegt zusätzlich ein verschlüsselter Stand auf einem Server. Er ersetzt keine Sicherung: Was du auf einem Gerät löschst, verschwindet auch auf den anderen, und ich kann den Abgleich ändern oder einstellen. In den Apps für Android und iOS sind diese Daten nicht im Geräte-Backup enthalten. Sichere dein Profil deshalb selbst, zum Beispiel vor einem Gerätewechsel. Nutzt du die Web-Version auf iPhone oder iPad, können sie Teil des Geräte-Backups von Apple sein, wenn du es eingeschaltet hast.</p>
<p>Diese Daten können verloren gehen, zum Beispiel wenn du Browser-Daten löschst, die App deinstallierst, „App zurücksetzen“ oder „Profil zurücksetzen“ verwendest oder dein Gerät kaputtgeht. Ich habe keinen Zugriff darauf und kann sie nicht wiederherstellen. Sichere dein Profil deshalb regelmäßig unter <strong>Konto → Lokal &amp; Privat → „Profil sichern“</strong>.</p>

<h3>7. Download und Updates</h3>
<p>Die offizielle Android-App bekommst du unter <a href="https://lauscher.app/android" target="_blank" rel="noopener">lauscher.app/<wbr>android</a>. Installiere zu deiner Sicherheit keine APK-Dateien aus anderen Quellen. Die direkt installierte App aktualisiert sich nicht selbst. Neue Versionen lädst du dort herunter.</p>
<p>Sollte es Lauscher später in einem App-Store geben, gelten für Download, Installation und Aktualisierung zusätzlich die Bedingungen des Store-Betreibers.</p>

<h3>8. Haftung</h3>
<p>Ich stelle Lauscher unentgeltlich bereit. Deshalb gilt die gesetzliche Haftung für unentgeltliche Leistungen (insbesondere §§ 521, 523 und 524 BGB). Das bedeutet:</p>
<ul>
  <li>Ich hafte für Vorsatz und grobe Fahrlässigkeit.</li>
  <li>Für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit hafte ich auch bei einfacher Fahrlässigkeit.</li>
  <li>Verschweige ich einen Mangel arglistig, hafte ich für den Schaden, der daraus entsteht.</li>
  <li>Ansprüche nach dem Produkthaftungsgesetz und anderen zwingenden Vorschriften bleiben bestehen.</li>
  <li>Für andere Schäden, die ich durch einfache Fahrlässigkeit verursache, hafte ich nicht.</li>
</ul>
<p>Lauscher verlinkt auf externe Websites, zum Beispiel GitHub. Für deren Inhalte sind die jeweiligen Betreiber verantwortlich.</p>

<h3>9. Datenschutz</h3>
<p>Welche Daten anfallen und wie sie verarbeitet werden, steht in der <a href="https://lauscher.app/privacy.html" data-legal-nav="privacy">Datenschutzerklärung</a>.</p>

<h3>10. Änderungen dieser Bedingungen</h3>
<p>Ich kann diese Nutzungsbedingungen für die Zukunft ändern, zum Beispiel wenn neue Funktionen hinzukommen oder sich die Rechtslage ändert. Für die Web-Version gilt die Fassung, die bei deiner Nutzung unter <a href="https://lauscher.app/terms.html" target="_blank" rel="noopener">lauscher.app/<wbr>terms.html</a> steht. Für eine installierte App gilt die Fassung, die in ihr enthalten ist. Eine neue Fassung gilt dort erst, wenn du eine neuere Version installierst. Bereits entstandene Ansprüche bleiben unberührt.</p>
<p>Die Erlaubnis für bezahlten Musikunterricht aus Abschnitt 3 gilt auch für ältere Versionen von Lauscher.</p>

<h3>11. Anwendbares Recht</h3>
<p>Es gilt deutsches Recht. Wenn du Lauscher als Verbraucher nutzt und deinen gewöhnlichen Aufenthalt in einem anderen Staat hast, behältst du außerdem den Schutz der zwingenden Vorschriften dieses Staates.</p>
`
    },
    en: {
      title: "Terms of Use",
      updated: "Last updated: 1 January 2027",
      draftNotice: "Draft – not yet legally reviewed.",
      langNotice: "This is a translation. The German version is the legally binding one.",
      html: `
<p>These terms explain how you may use the app <strong>Lauscher</strong> and what you can expect from it. They apply to the web version at <a href="https://lauscher.app/" target="_blank" rel="noopener">lauscher.app</a> and <a href="https://jbkstr.github.io/lauscher/" target="_blank" rel="noopener">jbkstr.github.io/<wbr>lauscher</a> (including the single-file version “lauscher-mobile.html”), the Android app and, once available, the iOS app.</p>

<h3>In short</h3>
<ul>
  <li>Lauscher is <strong>free, ad-free and requires no user account</strong>.</li>
  <li>You may use Lauscher for practice and learning and in <strong>music lessons</strong>, including paid lessons.</li>
  <li>Lauscher is a personal hobby project and currently a <strong>beta version</strong>. It may contain errors, and features and content may change.</li>
  <li>Protect your <strong>hearing and voice</strong>: start at a moderate volume and sing without strain.</li>
  <li>Your data is stored on your device. <strong>Back up your profile</strong> regularly (section 6).</li>
</ul>

<h3>1. Provider and availability</h3>
<p>Lauscher is provided by:</p>
<p>Jens Strauch<br>Merveldtstraße 255<br>45663 Recklinghausen<br>Germany</p>
<p>Email: <a href="mailto:info@lauscher.app">info@lauscher.app</a></p>
<p>Lauscher runs as a web app in your browser. The Android app is also available as an APK file (section 7). Lauscher is currently not available in app stores.</p>

<h3>2. What Lauscher offers</h3>
<p>Lauscher offers exercises for ear training, music theory, sight-reading, tablature, rhythm, singing and studio listening. It also includes learning paths, exams, knowledge articles with interactive listening examples and auditory illusions and tools such as a metronome, a tuner and a fretboard. The tablature exercises include identifying techniques such as pull-offs and slides by ear. In sight-reading exercises, screen readers can describe staff positions and visible accidentals. The app is free to use and requires no registration.</p>
<p>Lauscher is a <strong>beta version</strong>. Exercises, scoring and texts may contain errors. I develop the app in my spare time and may change or remove features, content and sounds. I may also discontinue Lauscher altogether. I do not promise updates, specific future features or constant availability of the web version. This does not affect your statutory rights.</p>

<h3>3. Permitted use</h3>
<p>You may use Lauscher free of charge:</p>
<ul>
  <li>for your own practice and learning, alone or with others;</li>
  <li>in music lessons and rehearsals, for example in schools, music schools, universities, choirs and ensembles or in private lessons. This includes paid lessons.</li>
</ul>
<p>This right of use is non-exclusive and has no time limit. I may end it if you seriously breach these terms.</p>
<p>The following is only allowed with my prior consent. Consent by email is sufficient:</p>
<ul>
  <li>selling or renting out the app or parts of it, or offering them as your own or a commercial product;</li>
  <li>removing or changing copyright, name or license notices;</li>
  <li>distributing modified versions, such as modified APK files, even under a different name.</li>
</ul>
<p>Rights that the law gives you without my consent remain in place (for example under Sections 69d and 69e of the German Copyright Act, UrhG). As a whole, the source code is not under an open-source license, even where it is publicly visible on GitHub. What you may do there with public repositories, such as viewing and forking them on GitHub, is also governed by GitHub’s terms of service.</p>
<p>Some components are under free licenses, for example the fonts, the libraries used, and the piano and guitar sounds. Their own license terms apply and take precedence over these terms. You can find them under <a href="https://lauscher.app/licenses.html?lang=en" data-legal-nav="licenses">Licenses</a>.</p>

<h3>4. Rights to content</h3>
<p>Where source code, texts, design, sounds, artwork and the mascot (“Lauschebär”) are legally protected and not under a free license, the rights remain with me or the respective rights holders.</p>
<p>I do not acquire any rights to what you enter yourself, such as your profile name, practice mixes and color themes.</p>

<h3>5. Hearing, voice, tools and exams</h3>
<ul>
  <li><strong>Hearing:</strong> Lauscher generates tones, chords, pure sine waves and pink noise (mainly in the studio listening section). A limiter in the app reduces output peaks. How loud it actually gets depends on your device and your headphones or speakers. Check the volume before playback, especially with headphones, and start at a moderate level.</li>
  <li><strong>Voice:</strong> The warmup and singing exercises are for musical preparation. They do not replace singing lessons, speech therapy or medical treatment. Sing in a relaxed way, take breaks and stop if your voice feels strained or hurts.</li>
  <li><strong>Tuner and metronome:</strong> Both are practice aids, not calibrated measuring instruments. Your microphone, the room, background noise and device latency can affect their accuracy.</li>
  <li><strong>Exam-preparation learning paths:</strong> Some learning paths are modeled on common music exams, for example the proficiency badges of German music associations, upper secondary music exams or music college entrance exams. Lauscher is independent of these. Associations, authorities and universities have neither reviewed nor endorsed the learning paths. Only the official exam regulations currently in force are authoritative. I cannot promise that you will pass an exam.</li>
</ul>

<h3>6. Your data and backups</h3>
<p>Lauscher stores settings, practice progress, practice mixes, custom color themes and exam results on your device. Only if you turn on “Sync devices” is an encrypted copy also stored on a server. It does not replace a backup: what you delete on one device also disappears on the others, and I may change or discontinue syncing. In the Android and iOS apps, this data is not included in device backups, so back up your profile yourself, for example before you switch devices. If you use the web version on iPhone or iPad, it may be part of Apple’s device backup if you have turned it on.</p>
<p>This data can be lost, for example if you clear browser data, uninstall the app, use “Reset App” or “Reset Profile”, or if your device breaks. I have no access to it and cannot restore it. Please back up your profile regularly via <strong>Account → Local &amp; Private → “Back Up Profile”</strong>.</p>

<h3>7. Download and updates</h3>
<p>You can get the official Android app at <a href="https://lauscher.app/android" target="_blank" rel="noopener">lauscher.app/<wbr>android</a>. For your own safety, do not install APK files from other sources. An app installed this way does not update itself. You can download new versions from the same page.</p>
<p>If Lauscher becomes available in an app store later, the store operator’s terms will also apply to downloading, installing and updating it.</p>

<h3>8. Liability</h3>
<p>I provide Lauscher free of charge. The statutory liability rules for gratuitous services therefore apply (in particular Sections 521, 523 and 524 of the German Civil Code, BGB). This means:</p>
<ul>
  <li>I am liable for intent and gross negligence.</li>
  <li>For injury to life, body or health, I am also liable for ordinary negligence.</li>
  <li>If I fraudulently conceal a defect, I am liable for the resulting damage.</li>
  <li>Claims under the German Product Liability Act and other mandatory provisions remain in place.</li>
  <li>I am not liable for other damage that I cause through ordinary negligence.</li>
</ul>
<p>Lauscher links to external websites such as GitHub. Their operators are responsible for the content of those sites.</p>

<h3>9. Privacy</h3>
<p>The <a href="https://lauscher.app/privacy.html?lang=en" data-legal-nav="privacy">Privacy Policy</a> explains what data is involved and how it is processed.</p>

<h3>10. Changes to these terms</h3>
<p>I may change these terms for the future, for example when new features are added or the law changes. For the web version, the version published at <a href="https://lauscher.app/terms.html?lang=en" target="_blank" rel="noopener">lauscher.app/<wbr>terms.html</a> at the time you use it applies. For an installed app, the version included in that app applies. New terms only apply there once you install a newer version. Claims that have already arisen are not affected.</p>
<p>The permission for paid music lessons in section 3 also applies to older versions of Lauscher.</p>

<h3>11. Governing law</h3>
<p>German law applies. If you use Lauscher as a consumer and have your habitual residence in another country, you also keep the protection of that country’s mandatory provisions.</p>
`
    }
  },
  licenses: {
    de: {
      title: "Lizenzen",
      updated: "Stand: 02.01.2027",
      html: `
<p>Alle von <strong>Lauscher</strong> verwendeten Open-Source-Komponenten gehören zum App-Paket. Die Web-Version lädt sie von derselben Adresse wie die App. Hier findest du die Komponenten mit ihren Lizenzhinweisen.</p>

<h3>Drittanbieter-Komponenten</h3>
<div class="legal-license-list">
  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Sans (Schriftart, abgeleitet von Andika 7.000)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">App-Schriftart (Regular, Medium, SemiBold, Bold + Kursiv, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Abgeleitet von Andika 7.000, Copyright © 2004–2025 SIL International (<a href="https://software.sil.org/andika/" target="_blank" rel="noopener">software.sil.org/<wbr>andika</a>), mit geschützten Schriftartnamen „Andika“ und „SIL“ (in dieser angepassten Fassung nicht verwendet). <strong>Bearbeitet:</strong> Für Lauscher wurden ausgewählte Zeichenvarianten fest aktiviert, das Auflösungszeichen ♮ ergänzt, die Zeilenmetriken optisch zentriert und die Schnitte als WOFF2 komprimiert.</p>
    <details class="legal-license-details">
      <summary>Vollständigen Lizenztext anzeigen (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_1_1_TEXT}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Display (Überschriften-Schriftart, abgeleitet von Ysabeau)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">Überschriften-Schriftart (Bold, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Abgeleitet von Ysabeau, Copyright © 2023 The Ysabeau Project Authors / Christian Thalmann (<a href="https://github.com/CatharsisFonts/Ysabeau" target="_blank" rel="noopener">github.com/<wbr>CatharsisFonts/<wbr>Ysabeau</a>), lizenziert unter der SIL Open Font License 1.1. <strong>Bearbeitet:</strong> Für Lauscher wurden der Schnitt bei Stärke 700 erzeugt, Versalziffern (<code>lnum</code>) fest aktiviert, Skalierung und Laufweite auf Lauscher Sans abgestimmt, die Musikvorzeichen ♯/♭/♮ ergänzt, die Zeilenmetriken zentriert und die Schrift als WOFF2 komprimiert.</p>
    <details class="legal-license-details">
      <summary>Lizenzhinweis anzeigen (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_DISPLAY_HEADER}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Sans Greek (griechische Zeichen, abgeleitet von Commissioner)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">Griechische Zeichen der App-Schriftart (aufrecht + kursiv, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Abgeleitet von Commissioner, Copyright © 2019 The Commissioner Project Authors / Kostas Bartsokas (<a href="https://github.com/kosbarts/Commissioner" target="_blank" rel="noopener">github.com/<wbr>kosbarts/<wbr>Commissioner</a>), lizenziert unter der SIL Open Font License 1.1. <strong>Bearbeitet:</strong> Für Lauscher wurden nur die griechischen Zeichen übernommen, die Strichstärken auf 400 bis 700 begrenzt, die Zeilenmetriken an Lauscher Sans angeglichen und die Schrift als WOFF2 komprimiert.</p>
    <details class="legal-license-details">
      <summary>Lizenzhinweis anzeigen (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_GREEK_HEADER}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Sans JP (japanische Zeichen, abgeleitet von Zen Maru Gothic)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">Japanische Zeichen der App-Schriftart (Medium + Bold, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Abgeleitet von Zen Maru Gothic, Copyright © 2021 The Zen Maru Gothic Project Authors / Yoshimichi Ohira (<a href="https://github.com/googlefonts/zen-marugothic" target="_blank" rel="noopener">github.com/<wbr>googlefonts/<wbr>zen-marugothic</a>), lizenziert unter der SIL Open Font License 1.1. <strong>Bearbeitet:</strong> Für Lauscher wurden nur die japanischen Zeichen der App-Texte und die gebräuchlichsten Kanji übernommen, die Zeilenmetriken an Lauscher Sans angeglichen und die Schrift als WOFF2 komprimiert.</p>
    <details class="legal-license-details">
      <summary>Lizenzhinweis anzeigen (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_JAPANESE_HEADER}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Sans KR (koreanische Zeichen, abgeleitet von NanumSquareRound)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">Koreanische Zeichen der App-Schriftart (Regular + Bold, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Abgeleitet von NanumSquareRound, Copyright © 2010, 2017 NAVER Corporation, gestaltet von Sandoll Communications (<a href="https://hangeul.naver.com/font" target="_blank" rel="noopener">hangeul.<wbr>naver.com/<wbr>font</a>), lizenziert unter der SIL Open Font License 1.1. <strong>Bearbeitet:</strong> Für Lauscher wurden nur die koreanischen Zeichen übernommen, die Zeilenmetriken an Lauscher Sans angeglichen und die Schrift als WOFF2 komprimiert.</p>
    <details class="legal-license-details">
      <summary>Lizenzhinweis anzeigen (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_KOREAN_HEADER}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Accurate-Salamander Grand Piano (Klavier-Samples)</strong>
      <span class="legal-license-badge">CC BY 3.0</span>
    </div>
    <p class="legal-license-meta">Klang des Klaviers · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">„Accurate-Salamander Grand Piano“ von Chisato Yamauchi (<a href="https://www.ir.isas.jaxa.jp/~cyamauch/AccurateSalamander/" target="_blank" rel="noopener">Accurate-Salamander Project</a>), auf Grundlage von „Salamander Grand Piano“ von Alexander Holm, lizenziert unter <a href="https://creativecommons.org/licenses/by/3.0/deed.de" target="_blank" rel="noopener">Creative Commons Namensnennung 3.0 (CC BY 3.0)</a>. <strong>Bearbeitet:</strong> Für Lauscher wurden einzelne Töne in drei Anschlagstärken aufgenommen, gekürzt, ausgeblendet, in der Lautstärke angeglichen und als AAC kodiert.</p>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Meta Steel Guitar (Gitarren-Samples)</strong>
      <span class="legal-license-badge">CC0 1.0</span>
    </div>
    <p class="legal-license-meta">Klang der Gitarre · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">„Meta Steel Guitar“ aus <a href="https://github.com/facebookincubator/Meta-open-sound" target="_blank" rel="noopener">Meta Open Sound</a> vom Creative Audio Team von Meta Platforms, Inc., gemeinfrei gestellt unter <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.de" target="_blank" rel="noopener">CC0 1.0 Universal</a>. Eine Namensnennung ist nicht erforderlich; sie erfolgt hier als Dank. <strong>Bearbeitet:</strong> Für Lauscher wurden einzelne Töne in drei Anschlagstärken ausgewählt, gekürzt, ausgeblendet, zu Mono zusammengeführt, in der Lautstärke angeglichen und als AAC kodiert.</p>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Capacitor &amp; Plugins</strong>
      <span class="legal-license-badge">MIT</span>
    </div>
    <p class="legal-license-meta">App-Rahmen &amp; native Schnittstellen · Android- und iOS-App</p>
    <p class="legal-license-copy">Verwendete Pakete: <em>@capacitor/core</em> 8.6.2, <em>@capacitor/android</em> 8.6.2, <em>@capacitor/ios</em> 8.6.2 (Copyright © 2017–heute Drifty Co.), <em>@capacitor/app</em> 8.1.2, <em>@capacitor/haptics</em> 8.0.2, <em>@capacitor/local-notifications</em> 8.3.1, <em>@capacitor/share</em> 8.0.3 (Copyright © 2020–heute Ionic) und <em>@capacitor/filesystem</em> 8.1.5 (Copyright © 2025 Ionic) – <a href="https://capacitorjs.com/" target="_blank" rel="noopener">capacitorjs.com</a>.</p>
    <details class="legal-license-details">
      <summary>Vollständigen Lizenztext anzeigen (MIT)</summary>
      <div class="legal-license-text">MIT License

Copyright (c) 2017-present Drifty Co. (@capacitor/core, @capacitor/android, @capacitor/ios)
Copyright 2020-present Ionic (@capacitor/app, @capacitor/haptics, @capacitor/local-notifications, @capacitor/share)
Copyright (c) 2025 Ionic (@capacitor/filesystem)

${LAUSCHER_MIT_BODY}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">AndroidX / Android Jetpack</strong>
      <span class="legal-license-badge">Apache 2.0</span>
    </div>
    <p class="legal-license-meta">Android-Systembibliotheken (AppCompat, CoordinatorLayout, Core SplashScreen) · Android-App</p>
    <p class="legal-license-copy">Copyright © The Android Open Source Project (<a href="https://developer.android.com/jetpack/androidx" target="_blank" rel="noopener">developer.android.com/<wbr>jetpack/<wbr>androidx</a>).</p>
    <details class="legal-license-details">
      <summary>Lizenzhinweis anzeigen (Apache 2.0)</summary>
      <div class="legal-license-text">Copyright (c) The Android Open Source Project

${LAUSCHER_APACHE_2_0_NOTICE}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">jsQR 1.4.0</strong>
      <span class="legal-license-badge">Apache 2.0</span>
    </div>
    <p class="legal-license-meta">Liest den QR-Code aus dem Kamerabild · Web, Android- und iOS-App</p>
    <p class="legal-license-copy">Cosmo Wolfe, Jefff Nelson (<a href="https://github.com/cozmo/jsQR" target="_blank" rel="noopener">github.com/<wbr>cozmo/<wbr>jsQR</a>). Von Lauscher geändert: Kopfkommentar und „use strict“ ergänzt, Modul-Hülle ersetzt.</p>
    <details class="legal-license-details">
      <summary>Lizenzhinweis anzeigen (Apache 2.0)</summary>
      <div class="legal-license-text">jsQR 1.4.0 – Cosmo Wolfe, Jefff Nelson

${LAUSCHER_APACHE_2_0_NOTICE}</div>
    </details>
  </article>
</div>

<h3>Lauscher – Eigene Inhalte &amp; Klang-Samples</h3>
<p>Quellcode, Übungslogik, musikalische Phrasierung, Texte, Übersetzungen, Gestaltung, Grafiken und das Maskottchen („Lauschebär“) stammen aus dem Projekt Lauscher (© 2026 Jens Strauch). Rechte vorbehalten, soweit diese Inhalte geschützt sind und nichts anderes angegeben ist; die oben genannten Klavier-Samples stehen unter CC BY 3.0, die Gitarren-Samples unter CC0 1.0. Einzelheiten zur erlaubten Nutzung findest du in den <a href="https://lauscher.app/terms.html" data-legal-nav="terms">Nutzungsbedingungen</a>.</p>
<p>Vielen Dank an alle Entwicklerinnen, Entwickler und Gemeinschaften hinter den oben genannten freien Projekten.</p>
`
    },
    en: {
      title: "Licenses",
      updated: "Last updated: 2 January 2027",
      langNotice: "Original license texts of third-party components are binding in their English wording.",
      html: `
<p>All open-source components used by <strong>Lauscher</strong> are bundled with the app. The web version loads them from the same website as the app. They are listed below with their license notices.</p>

<h3>Third-party components</h3>
<div class="legal-license-list">
  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Sans (Font, derived from Andika 7.000)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">App typeface (Regular, Medium, SemiBold, Bold + Italic, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Derived from Andika 7.000, Copyright © 2004–2025 SIL International (<a href="https://software.sil.org/andika/" target="_blank" rel="noopener">software.sil.org/<wbr>andika</a>), with Reserved Font Names “Andika” and “SIL” (not used in this modified version). <strong>Modified:</strong> for Lauscher, selected stylistic alternates were baked in as defaults, the musical natural sign ♮ was added, vertical metrics were optically centered and weights were subsetted and compressed as WOFF2.</p>
    <details class="legal-license-details">
      <summary>Show full license text (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_1_1_TEXT}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Display (Heading Font, derived from Ysabeau)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">Heading typeface (Bold, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Derived from Ysabeau, Copyright © 2023 The Ysabeau Project Authors / Christian Thalmann (<a href="https://github.com/CatharsisFonts/Ysabeau" target="_blank" rel="noopener">github.com/<wbr>CatharsisFonts/<wbr>Ysabeau</a>), licensed under the SIL Open Font License 1.1. <strong>Modified:</strong> for Lauscher, a static weight-700 cut was instantiated with lining numerals (<code>lnum</code>) baked in, optical scale and tracking matched to Lauscher Sans, musical accidentals ♯/♭/♮ added, vertical metrics centered and the subset compressed as WOFF2.</p>
    <details class="legal-license-details">
      <summary>Show license notice (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_DISPLAY_HEADER}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Sans Greek (Greek characters, derived from Commissioner)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">Greek characters of the app typeface (upright + italic, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Derived from Commissioner, Copyright © 2019 The Commissioner Project Authors / Kostas Bartsokas (<a href="https://github.com/kosbarts/Commissioner" target="_blank" rel="noopener">github.com/<wbr>kosbarts/<wbr>Commissioner</a>), licensed under the SIL Open Font License 1.1. <strong>Modified:</strong> for Lauscher, only the Greek characters were kept, weights were limited to 400–700, vertical metrics were matched to Lauscher Sans and the font was compressed as WOFF2.</p>
    <details class="legal-license-details">
      <summary>Show license notice (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_GREEK_HEADER}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Sans JP (Japanese characters, derived from Zen Maru Gothic)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">Japanese characters of the app typeface (Medium + Bold, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Derived from Zen Maru Gothic, Copyright © 2021 The Zen Maru Gothic Project Authors / Yoshimichi Ohira (<a href="https://github.com/googlefonts/zen-marugothic" target="_blank" rel="noopener">github.com/<wbr>googlefonts/<wbr>zen-marugothic</a>), licensed under the SIL Open Font License 1.1. <strong>Modified:</strong> for Lauscher, only the Japanese characters used in the app and the most common kanji were kept, vertical metrics were matched to Lauscher Sans and the font was compressed as WOFF2.</p>
    <details class="legal-license-details">
      <summary>Show license notice (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_JAPANESE_HEADER}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Lauscher Sans KR (Korean characters, derived from NanumSquareRound)</strong>
      <span class="legal-license-badge">SIL OFL 1.1</span>
    </div>
    <p class="legal-license-meta">Korean characters of the app typeface (Regular + Bold, WOFF2) · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">Derived from NanumSquareRound, Copyright © 2010, 2017 NAVER Corporation, designed by Sandoll Communications (<a href="https://hangeul.naver.com/font" target="_blank" rel="noopener">hangeul.<wbr>naver.com/<wbr>font</a>), licensed under the SIL Open Font License 1.1. <strong>Modified:</strong> for Lauscher, only the Korean characters were kept, vertical metrics were matched to Lauscher Sans and the font was compressed as WOFF2.</p>
    <details class="legal-license-details">
      <summary>Show license notice (SIL OFL 1.1)</summary>
      <div class="legal-license-text">${LAUSCHER_OFL_KOREAN_HEADER}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Accurate-Salamander Grand Piano (piano samples)</strong>
      <span class="legal-license-badge">CC BY 3.0</span>
    </div>
    <p class="legal-license-meta">Piano sound · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">“Accurate-Salamander Grand Piano” by Chisato Yamauchi (<a href="https://www.ir.isas.jaxa.jp/~cyamauch/AccurateSalamander/" target="_blank" rel="noopener">Accurate-Salamander Project</a>), based on “Salamander Grand Piano” by Alexander Holm, licensed under <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">Creative Commons Attribution 3.0 (CC BY 3.0)</a>. <strong>Modified:</strong> for Lauscher, single notes were rendered at three velocities, trimmed, faded out, level-matched and encoded as AAC.</p>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Meta Steel Guitar (guitar samples)</strong>
      <span class="legal-license-badge">CC0 1.0</span>
    </div>
    <p class="legal-license-meta">Guitar sound · Web, Android &amp; iOS</p>
    <p class="legal-license-copy">“Meta Steel Guitar” from <a href="https://github.com/facebookincubator/Meta-open-sound" target="_blank" rel="noopener">Meta Open Sound</a> by the Creative Audio team at Meta Platforms, Inc., dedicated to the public domain under <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0 1.0 Universal</a>. Attribution is not required; it is given here as a thank-you. <strong>Modified:</strong> for Lauscher, single notes were selected at three velocities, trimmed, faded out, mixed down to mono, level-matched and encoded as AAC.</p>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">Capacitor &amp; Plugins</strong>
      <span class="legal-license-badge">MIT</span>
    </div>
    <p class="legal-license-meta">Native app container &amp; plugins · Android and iOS apps</p>
    <p class="legal-license-copy">Packages used: <em>@capacitor/core</em> 8.6.2, <em>@capacitor/android</em> 8.6.2, <em>@capacitor/ios</em> 8.6.2 (Copyright © 2017–present Drifty Co.), <em>@capacitor/app</em> 8.1.2, <em>@capacitor/haptics</em> 8.0.2, <em>@capacitor/local-notifications</em> 8.3.1, <em>@capacitor/share</em> 8.0.3 (Copyright © 2020–present Ionic) and <em>@capacitor/filesystem</em> 8.1.5 (Copyright © 2025 Ionic) – <a href="https://capacitorjs.com/" target="_blank" rel="noopener">capacitorjs.com</a>.</p>
    <details class="legal-license-details">
      <summary>Show full license text (MIT)</summary>
      <div class="legal-license-text">MIT License

Copyright (c) 2017-present Drifty Co. (@capacitor/core, @capacitor/android, @capacitor/ios)
Copyright 2020-present Ionic (@capacitor/app, @capacitor/haptics, @capacitor/local-notifications, @capacitor/share)
Copyright (c) 2025 Ionic (@capacitor/filesystem)

${LAUSCHER_MIT_BODY}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">AndroidX / Android Jetpack</strong>
      <span class="legal-license-badge">Apache 2.0</span>
    </div>
    <p class="legal-license-meta">Android support libraries (AppCompat, CoordinatorLayout, Core SplashScreen) · Android app</p>
    <p class="legal-license-copy">Copyright © The Android Open Source Project (<a href="https://developer.android.com/jetpack/androidx" target="_blank" rel="noopener">developer.android.com/<wbr>jetpack/<wbr>androidx</a>).</p>
    <details class="legal-license-details">
      <summary>Show license notice (Apache 2.0)</summary>
      <div class="legal-license-text">Copyright (c) The Android Open Source Project

${LAUSCHER_APACHE_2_0_NOTICE}</div>
    </details>
  </article>

  <article class="legal-license-card">
    <div class="legal-license-head">
      <strong class="legal-license-name">jsQR 1.4.0</strong>
      <span class="legal-license-badge">Apache 2.0</span>
    </div>
    <p class="legal-license-meta">Reads the QR code from the camera image · web, Android and iOS app</p>
    <p class="legal-license-copy">Cosmo Wolfe, Jefff Nelson (<a href="https://github.com/cozmo/jsQR" target="_blank" rel="noopener">github.com/<wbr>cozmo/<wbr>jsQR</a>). Changed by Lauscher: header comment and “use strict” added, module wrapper replaced.</p>
    <details class="legal-license-details">
      <summary>Show license notice (Apache 2.0)</summary>
      <div class="legal-license-text">jsQR 1.4.0 – Cosmo Wolfe, Jefff Nelson

${LAUSCHER_APACHE_2_0_NOTICE}</div>
    </details>
  </article>
</div>

<h3>Lauscher – Original content &amp; audio samples</h3>
<p>Source code, exercise logic, musical phrasing, texts, translations, visual design, artwork and the mascot (“Lauschebär”) are part of the Lauscher project (© 2026 Jens Strauch). Rights reserved where this content is protected and nothing else is stated; the piano samples listed above are licensed under CC BY 3.0 and the guitar samples under CC0 1.0. For permitted uses, see the <a href="https://lauscher.app/terms.html?lang=en" data-legal-nav="terms">Terms of Use</a>.</p>
<p>Many thanks to all developers and communities behind the free and open-source projects listed above.</p>
`
    }
  }
};

/**
 * Liefert ein Rechtsdokument in der passenden Sprache.
 * Deutsch für „de“, sonst Englisch (inkl. Hinweis, dass Deutsch maßgeblich ist).
 */
function getLegalDocument(kind = "privacy", lang = "de") {
  const doc = LAUSCHER_LEGAL_DOCS[kind];
  if (!doc) return null;
  const useDe = lang === "de" || !doc.en;
  const entry = useDe ? doc.de : doc.en;
  const onlineUrl = (typeof LAUSCHER_LEGAL_URLS === "object" && LAUSCHER_LEGAL_URLS[kind]) || "";
  return {
    ...entry,
    kind,
    lang: useDe ? "de" : "en",
    isDraft: Boolean(LAUSCHER_LEGAL_DRAFT[kind] && entry.draftNotice),
    onlineUrl
  };
}
