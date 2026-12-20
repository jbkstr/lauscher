---
paths:
  - "js/navigation.js"
  - "css/base-nav-views.css"
---

# Navigation und Startseite

- Untere Leiste `#bottomNav` mit 4 Reitern: Übungen (`home`) | Werkzeuge (`tools`) | Wissen (`knowledge`, erster Reiter heißt „Theorie“) | Konto (`space`).
- **Werkzeuge** (`#viewTools`) mit 10 Unteransichten: Metronom `#viewMetronome`, Tuner `#viewTuner`, Freies Spiel/Klang-Labor `#viewFreeplay`, Griffbrett `#viewFretboard`, Klaviatur `#viewPianoGuide`, Bordun `#viewDrone`, Quintenzirkel `#viewCircle`, Nashville `#viewNashville`, Kapodaster `#viewCapo`, Transponierende Instrumente `#viewTranspose`.
- **Startseite:** Lauschebär steht frei (ohne Rahmen) neben dem Zitat, das als Sprechblase mit Zipfel zu ihm zeigt (`.hero-mascot-btn`, `.hero-bubble::before`, RTL gespiegelt). „Weiterüben“ ist ein schwebender Knopf (`#quickStartBtn.home-continue-fab`). Ist im Profil ein Name gesetzt, sprechen Startseiten-Zitate und Übungs-Bühne den Nutzer persönlich an (`getProfileUserName`, `getPersonalized…StageSubtext`).
