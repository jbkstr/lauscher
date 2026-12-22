---
paths:
  - "js/navigation.js"
  - "css/base-nav-views.css"
---

# Navigation und Startseite

- Untere Leiste `#bottomNav` mit 4 Reitern: Übungen (`home`) | Werkzeuge (`tools`) | Wissen (`knowledge`, erster Reiter heißt „Theorie“) | Konto (`space`).
- **Werkzeuge** (`#viewTools`) mit 10 Unteransichten: Metronom `#viewMetronome`, Tuner `#viewTuner`, Freies Spiel/Klang-Labor `#viewFreeplay`, Griffbrett `#viewFretboard`, Klaviatur `#viewPianoGuide`, Bordun `#viewDrone`, Quintenzirkel `#viewCircle`, Nashville `#viewNashville`, Kapodaster `#viewCapo`, Transponierende Instrumente `#viewTranspose`.
- **Startseite:** Lauschebär steht frei (ohne Rahmen) neben dem Zitat, das als Sprechblase mit Zipfel zu ihm zeigt (`.hero-mascot-btn`, `.hero-bubble::before`, RTL gespiegelt). „Weiterüben“ ist ein schwebender Knopf (`#quickStartBtn.home-continue-fab`). Ist im Profil ein Name gesetzt, sprechen Startseiten-Zitate und Übungs-Bühne den Nutzer persönlich an (`getProfileUserName`, `getPersonalized…StageSubtext`).
- **Ansichtswechsel** (`switchView`, `triggerViewLeaveAnimation`, `triggerTabEnterAnimation`; CSS `.view-leaving`, `.view-enter-*`): Die alte Ansicht blendet kurz aus, dann gleitet die neue ein. Animierte Ansichten bekommen nie eine Hintergrundfläche: Der Seitengrund der Themes liegt auf dem `body`, eine Fläche darüber wirkt als Kasten, der am Ende schlagartig verschwindet. Aufgeräumt wird über `animationend`; `VIEW_ANIM_FALLBACK_MS` ist nur Rückfall und deutlich länger als die Animation, sonst schneidet er sie auf langsamen Geräten ab (Wächter in guards-css.test.js).
