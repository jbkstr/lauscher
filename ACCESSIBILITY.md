# Accessibility · Barrierefreiheit

*[English](#english) · [Deutsch](#deutsch)*

## English

*Last reviewed: 28 December 2026*

Lauscher trains your ears, so sound is at the heart of it. Everything around the sound should work for as many people as possible: with a keyboard, with a screen reader, with low vision or color blindness, and without time pressure. If something gets in your way, I treat it as a bug.

I use the [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/), level AA, as a guide. This is a goal, not a claim of conformance: nobody has formally audited Lauscher, and the known limitations are listed below.

### What Lauscher offers

- **Keyboard:** Exercises, dictation editors, tools and settings work without a mouse. Focus stays visible and moves to the start of each new page. Single-letter and number shortcuts can be turned off under "Keyboard shortcuts" in the app settings, for example if they interfere with voice control.
- **Screen readers:** Controls have names and states. Page changes, results and progress within an exercise are announced in the language of the app.
- **Color and contrast:** Right and wrong are marked by symbols, shapes or text as well as color. There are four color vision themes ("Red-weak", "Green-weak", "Blue-weak" and "No color"), light and dark modes, and support for Windows contrast themes. Lauscher also adjusts text colors in custom themes so they stay readable.
- **Motion:** Lauscher follows your device's "reduce motion" setting.
- **Pace:** You can replay sounds in practice and slow down many exercises. Explorer Mode simplifies the app for children and beginners.
- **Input:** The play-along exercises work with the on-screen piano, so you don't need a MIDI keyboard. Only singing exercises and the tuner need a microphone.

### Supported environments

Lauscher runs in current versions of Safari, Chrome, Edge and Firefox, and as an app on Android and iOS. The minimum versions are in the [README](README.md#browser-support).

| What | How it is checked |
|---|---|
| Names, states, keyboard access, focus, announcements, tap areas, contrast in every built-in theme, reduced motion | Automatically in Chrome for new and changed screens. The full run on 28 December 2026, in German and at phone sizes, found no errors apart from one false alarm about contrast. |
| Windows contrast themes | Emulated in Chrome, not on a Windows computer |
| VoiceOver (iPhone) and TalkBack (Android) | A full check on real devices is still to be done |
| NVDA, JAWS, VoiceOver on the Mac, switch and voice control | Not tested systematically |

Automated checks only find some barriers, so reports from everyday use help a lot.

### Known limitations

- **Hearing:** Most exercises can't be solved without hearing the sounds, and there is no equivalent text version. Reading notation and tablature, the Knowledge articles and several tools also work without sound.
- **Hearing in one ear or mono sound:** "Soundstage & Panorama" needs stereo sound and can't be solved in mono. You can skip it, though it is part of the Production category.
- **Reading notes with a screen reader:** In the exercises for reading standard notation, the staff is only announced as "Musical staff". Describing the notes would give away the answer, and there is no equivalent alternative yet. The dictation editors do read out the notes you enter, and "Reading tabs" describes the position on the tab.
- **Tuner:** The needle, strobe and spectrum are visual only. The note name and deviation are available as text but aren't announced automatically.
- **Rhythm:** Tapping exercises need well-timed taps. There is no alternative input for them, but rhythm dictation and meter exercises work without tapping.
- **Large zoom:** Exercises fit on one screen without scrolling. At 200% zoom on a laptop screen this works. At around 400%, or in very small windows, parts of an exercise overlap.
- **Text size:** Lauscher has no text size setting of its own, and the Android and iOS apps don't follow the text size set on the device. In the browser you can zoom instead.
- **Small controls:** Some buttons and sliders are smaller than the 44 × 44 pixels I aim for, mostly in the tools and in exercises on small phones.

### Reporting a barrier

- **By email:** [lauscher-app@proton.me](mailto:lauscher-app@proton.me). In the app, go to "About Lauscher" → "Message the Developer / Contact".
- **On GitHub:** [open an issue](https://github.com/jbkstr/lauscher/issues/new). Issues are public, so please use email for anything personal.

It helps to know what you wanted to do, what happened instead, and which device, browser or assistive technology you use. All of this is optional. You don't need to share screenshots or say anything about your health or a disability.

I maintain Lauscher on my own, so I can't promise a fixed response time. Barriers that stop someone from using an exercise or a page come first. If a fix takes longer, I add the barrier to the list above. Suggestions for this page are welcome in the same places.

## Deutsch

*Zuletzt geprüft: 28. Dezember 2026*

Lauscher trainiert das Gehör, deshalb steht der Klang im Mittelpunkt. Alles rundherum soll für möglichst viele Menschen funktionieren: mit Tastatur, mit Bildschirmleser, mit Sehschwäche oder Farbsehschwäche und ohne Zeitdruck. Wenn dich etwas behindert, behandle ich das als Fehler.

Ich orientiere mich an den [Richtlinien für barrierefreie Webinhalte (WCAG) 2.2](https://www.w3.org/TR/WCAG22/), Stufe AA. Das ist ein Ziel und keine Konformitätserklärung: Niemand hat Lauscher förmlich geprüft, und die bekannten Einschränkungen stehen weiter unten.

### Was Lauscher bietet

- **Tastatur:** Übungen, Diktat-Editoren, Werkzeuge und Einstellungen lassen sich ohne Maus bedienen. Der Fokus bleibt sichtbar und springt auf jeder neuen Seite an den Anfang. Kürzel aus einzelnen Buchstaben und Ziffern lassen sich in den App-Einstellungen unter „Tastenkürzel“ abschalten, zum Beispiel wenn sie die Sprachsteuerung stören.
- **Bildschirmleser:** Bedienelemente haben Namen und Zustände. Seitenwechsel, Ergebnisse und Zwischenstände in einer Übung werden in der Sprache der App angesagt.
- **Farben und Kontrast:** Richtig und falsch erkennst du nicht nur an der Farbe, sondern auch an Zeichen, Formen oder Text. Es gibt vier Themes für Farbsehschwächen („Rotsehschwäche“, „Grünsehschwäche“, „Blausehschwäche“ und „Ohne Farben“), helle und dunkle Darstellung und Unterstützung für die Kontrastdesigns von Windows. Auch in selbst gestalteten Themes passt Lauscher die Schriftfarben an, damit sie lesbar bleiben.
- **Bewegung:** Lauscher beachtet die Geräteeinstellung „Bewegung reduzieren“.
- **Tempo:** Beim Üben kannst du Klänge wiederholen und viele Übungen verlangsamen. Der Entdecker-Modus vereinfacht die App für Kinder und Einsteiger.
- **Eingabe:** Die Übungen zum Mitspielen funktionieren auch mit der Klaviatur auf dem Bildschirm, ein MIDI-Keyboard ist nicht nötig. Ein Mikrofon brauchen nur die Singübungen und das Stimmgerät.

### Unterstützte Umgebungen

Lauscher läuft in aktuellen Versionen von Safari, Chrome, Edge und Firefox und als App auf Android und iOS. Die Mindestversionen stehen in der [README](README.md#browser-support).

| Was | Wie es geprüft wird |
|---|---|
| Namen, Zustände, Tastaturbedienung, Fokus, Ansagen, Tippflächen, Kontrast in allen eingebauten Themes, reduzierte Bewegung | Automatisch in Chrome für neue und geänderte Ansichten. Der vollständige Lauf vom 28. Dezember 2026, auf Deutsch und in Handygrößen, fand bis auf einen Fehlalarm beim Kontrast keine Fehler. |
| Kontrastdesigns von Windows | In Chrome nachgestellt, nicht an einem Windows-Rechner |
| VoiceOver (iPhone) und TalkBack (Android) | Eine vollständige Prüfung auf echten Geräten steht noch aus |
| NVDA, JAWS, VoiceOver am Mac, Schalter- und Sprachsteuerung | Nicht systematisch getestet |

Automatische Prüfungen finden nur einen Teil der Barrieren. Rückmeldungen aus dem Alltag helfen deshalb sehr.

### Bekannte Einschränkungen

- **Hören:** Die meisten Übungen lassen sich nicht lösen, ohne die Klänge zu hören. Eine gleichwertige Textfassung gibt es nicht. Noten und Tabulaturen lesen, die Artikel unter „Wissen“ und mehrere Werkzeuge funktionieren auch ohne Ton.
- **Hören auf einem Ohr oder Mono-Ton:** „Stereobild & Panorama“ braucht Stereo und ist in Mono nicht lösbar. Du kannst die Übung auslassen, sie gehört aber zur Kategorie Produktion.
- **Notenlesen mit Bildschirmleser:** In den Übungen zum Notenlesen wird das Notenbild nur als „Notensystem“ angesagt. Eine Beschreibung der Noten würde die Lösung verraten, und eine gleichwertige Alternative gibt es noch nicht. Die Diktat-Editoren lesen eingegebene Noten vor, und „Tabs lesen“ beschreibt die Stelle auf der Tabulatur.
- **Stimmgerät:** Zeiger, Strobe und Spektrum gibt es nur als Bild. Notenname und Abweichung stehen als Text da, werden aber nicht von selbst angesagt.
- **Rhythmus:** Die Klopfübungen verlangen Tippen im richtigen Moment, eine andere Eingabe gibt es dafür nicht. Rhythmusdiktat und Taktarten funktionieren ohne Klopfen.
- **Starker Zoom:** Übungen passen ohne Scrollen auf eine Bildschirmseite. Bei 200 % Zoom auf einem Laptop klappt das. Bei etwa 400 % oder in sehr kleinen Fenstern überlappen sich Teile der Übung.
- **Schriftgröße:** Lauscher hat keine eigene Einstellung für die Schriftgröße, und die Apps für Android und iOS übernehmen die Schriftgröße des Geräts nicht. Im Browser kannst du stattdessen zoomen.
- **Kleine Bedienelemente:** Einige Knöpfe und Regler sind kleiner als die angestrebten 44 × 44 Pixel, vor allem in den Werkzeugen und in Übungen auf kleinen Handys.

### Barrieren melden

- **Per E-Mail:** [lauscher-app@proton.me](mailto:lauscher-app@proton.me). In der App geht das über „Über Lauscher“ → „Nachricht an den Entwickler / Kontakt“.
- **Auf GitHub:** [eine Meldung schreiben](https://github.com/jbkstr/lauscher/issues/new). Meldungen sind öffentlich, nimm für Persönliches bitte die E-Mail.

Hilfreich ist, was du tun wolltest, was stattdessen passiert ist und welches Gerät, welchen Browser oder welches Hilfsmittel du benutzt. Alles davon ist freiwillig. Du musst weder Bildschirmfotos schicken noch etwas über deine Gesundheit oder eine Behinderung sagen.

Ich betreue Lauscher allein und kann deshalb keine feste Antwortzeit versprechen. Barrieren, die eine Übung oder Seite unbenutzbar machen, kommen zuerst dran. Dauert eine Lösung länger, nehme ich die Barriere in die Liste oben auf. Vorschläge für diese Seite sind auf denselben Wegen willkommen.
