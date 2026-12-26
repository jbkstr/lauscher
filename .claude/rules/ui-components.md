---
paths:
  - "css/modals-onboarding.css"
  - "js/onboarding.js"
---

# Bedienelemente

- **Wiederkehrende Maße:** 8-px-Parameter-Chips, 12/8-px-Segment-Leisten, 16-px-Karten, 40-px-Listen-Kacheln (Radius 12), Pastell-Kacheln (Salbei, Pfirsich, Flieder), rahmenlose weiße Karten ohne 3D-Kanten oder Diagonal-Verläufe, Überschriften über den Karten statt Karte-in-Karte.

- **Dropdowns:** eigene Dropdowns statt `<select>`: `renderProfileSingleDropdown({containerEl, key, options, selectedKey, onSelect})` für Einfachauswahl, Mehrfachauswahl im gleichen Stil (`multi-dropdown-*`). Das offene Dropdown steht in `_openProfileDropdownKey`; Außenklick und Android-„Zurück“ schließen es automatisch.
  - **Außerhalb des Kontos** (Griffbrett, Prüfungen, Farbdesigner): `renderFieldDropdown({containerEl, key: "field-…", ariaLabelledBy, options, selectedKey, onSelect})` in einem `.field-dropdown-host`. Die Liste schwebt über dem Inhalt und klappt je nach Platz nach unten oder oben. Neuzeichnen und Schließen laufen von selbst, `onSelect` nur bei geänderter Auswahl.
- **Toasts:** `showAppToast(msg, "success"|"error")` (`#appToast`), Rückgängig über `showUndoToast(msg, onUndo)`. Beide sagen sich über `#a11yToastAnnouncer` selbst an, nicht zusätzlich ansagen.
- **Ein/Aus:** `.account-switch` (`role="switch"`, `aria-checked`).
