# Nova QP02 · D-06 G03 · unabhängige Teilprüfung

**Auftrag:** PI 07, E01, #456 Kommentar 7864842975; #499, übergebener Stand `2b9339de696fd1146d98d5885503a94bad5e61d5`. Standprüfung 19.12.2026 09:48 UTC. `G03.html` SHA-256 `b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d`, `b.css` SHA-256 `3efdec7043b6cb63ebe1bcb6d81dfc81a859bb92bcb921a5784a63384a3a64c6`; Commit-Zuordnung durch auftraggebende Instanz bestätigt, kein eigener Checkout. R06 `ea193865`, Leitbild `793b95c5`, Guide R07.30 wie übergeben; Nova-Basis vom 16./21.10., bq-nova R01 und BQ-QP02 R01 geladen. R03 ist ältere Registerfassung; R06 nennt QP02 R01 und persönliche Ergänzung R01. Ergänzung: Das später bereitgestellte vollständige Testprofil `QP.md` R01 wurde gelesen; sein Entwurfsvermerk ist laut Register R06 durch P02/A01 fachlich überholt. Keine Produktänderung, kein CI oder GitHub-Schreiben.

**Vorbefassung:** Diese Instanz war an Erstellung und bisherigen G01/G02/A01/R02-Läufen nicht beteiligt. Angaben zu früheren Ergebnissen aus `Rollen.md`, `A01.md`, `Konturen.md` sind Fremdberichte, keine eigenen Prüfungen. Die dortige frühere Instanz mit gleichem Rollennamen ist nicht diese Instanz. Übernahme im Ticket war durch Auftraggeber ausdrücklich untersagt; auftraggebende Koordination hatte laut #456 Kommentar 7864868995 Übernahme dokumentiert. Doppelarbeit kann ich nicht vollständig ausschließen.

## BQ-BUG-005 · nächster Tab nach BQ-2004

**Soll:** sichtbarer vollständiger Fokusrahmen bei Tastaturbedienung. **Eigene Beobachtung:** US, zwei synthetische Alternativen, `#eltern?kind=missing` → Tab auf Hilfe → Enter → Tab auf „Report by email“: bei 320×650 CSS-Pixeln, 100 %, auf 24 px vergrößertem `summary` ist der 5-px-Rahmen hell und dunkel um 4,44 px unten abgeschnitten. Bei 320×594, Standardgröße, ist er US hell um 2,00, dunkel um 2,39 px abgeschnitten; DE hell/dunkel jeweils um 4,77 px. Keine E-Mail ausgelöst. Als Wiederauftreten des bestehenden BUG-005 melden, kein neuer Fehler. P2/mittel entspricht bestehendem Register; keine eigenständige Priorisierungsentscheidung.

**Gegenprobe:** 320×650 Standardgröße: DE/US, hell/dunkel 4/4 nächster Fokus innerhalb Viewport; 960×650 bei Standard und 24 px je DE/US und hell/dunkel 8/8. 320×594 und 24 px: DE/US hell/dunkel 4/4 innerhalb Viewport. Änderung allein des Viewports beziehungsweise der Schriftgröße kann den Ausschnitt beseitigen; das belegt keine allgemeine Behebung. Manuelles Scrollen als Ausweichweg nicht geprüft.

## Öffnung und Rückweg · getrennt vom nächsten Tab

320 und 960 × 650, DE/US, hell/dunkel, 16 px beziehungsweise 24 px am `summary`: BQ-2002–2007 je Kombination. 96/96 Katalogziele nach Öffnen fokussiert, `:focus-visible` und Messrechteck einschließlich 5 px Kontur im Viewport. Vorher über Hilfe-Link 80/80 Konturen innerhalb Viewport; BQ-2005 direkt angesprungen. Für BQ-2004 16/16 Rückfokus am Meldungstext nach Enter auf vorher per Locator fokussiertem Zurück. 320×594: weitere 48/48 Öffnungsziele, 40/40 Links und 8/8 Rückfokus mit derselben Messmethode innerhalb Viewport. Dies ist ein Geometrie- und Interaktionsnachweis für diese isolierte Fixture, kein vollständiger Nachweis gegen Überlagerung durch andere Elemente. Rückweg wurde nicht durch vollständige Tabfolge erreicht.

**Zahlen:** 650er Satz: Öffnung 96/96, Links 80/80, Rückfokus 16/16; nächster Tab 14/16 bestanden, 2/16 fehlgeschlagen. 594er Satz: Öffnung 48/48, Links 40/40, Rückfokus 8/8; nächster Tab 4/8 bestanden, 4/8 fehlgeschlagen. Diese Zählungen überlappen konzeptionell und sind keine Projekt-Gesamtquote.

**Methode und Belege:** Python Playwright mit Chromium 153.0.8010.0, simulierte Tastatur, 100 %; synthetische Modulattrappen und vorzeitiger Startausstieg nach dem in A01 wiedergegebenen G02-Skript, `parentHomeHTML` ersetzt, keine echten Konten oder Synchronisierung. Original-HTML als Eingang, CSS per Fixture ausgeliefert; zwei Schriftdateien sind als Daten-URLs im übergebenen CSS eingebettet; `document.fonts.ready` vor Messung. Ausgeführt `BQ_CHROMIUM=/tmp/chromium python nova/nv3.py G03.html nova/g03` und analog `nova/nv594.py ... nova/x594`. Logs `nova/nv3.log`, `nova/nv594.log`; Bildschirmfotos in `nova/`. Skripte wurden aus A01 extrahiert, im zweiten Lauf nur Höhe, Breite und Ausgabepfade angepasst. Die 24-px-Probe ändert ausschließlich `summary`, keine globale Schriftvergrößerung.

**Grenzen / ungeprüft:** Keine eigenständige Vorherprobe mit G02-HTML; Vergleich mit früherem G02 ist ein Fremdbericht. Nachbarflächen und vollständiger Pisolala-Symboltest, Leseposition während realem Abgleich, echtes Gerät, Safari, VoiceOver und tatsächliche Konten sowie gesamter D-06-Ablauf nicht geprüft. Keine appweite Prüfung oder Freigabe. Screenshot und Messwerte belegen nicht allein echte Nutzbarkeit. Weiter an Atlas/Testkoordination: BUG-005 offen halten, reale Integration und manuelles Scrollen nachprüfen; beim Korrigieren alle DE/US-Größen und Rückwege erneut unabhängig prüfen.

## Ergänzung · Touch, Maus und iPad-Viewports

Chromium 153, simulierte Touch- und Mausereignisse, jeweils 100 %, synthetischer Zustand BQ-2004. Getestet 320×650, 768×1024 und 1024×768 CSS-Pixel, DE/US, hell/dunkel: je neun Punkte im größten sichtbaren Link-Rechteck, jeweils 2 px innerhalb der Ecken und Kanten sowie Mitte. 108/108 Touch und 108/108 Mausklicks trafen `pRouteHelp` und öffneten den BQ-2004-Eintrag. Logs `nova/taps.log`, Skript `nova/taps.py`. Die Gegenprobe ist der Wechsel zwischen Mitte, Kanten und Ecken; ein Außentreffer und die Nachbaraktionen wurden nicht geprüft. Das ist keine Prüfung einer 44×44-Fläche oder des Pisolala-Symbols.

In denselben beiden Tablet-Viewportgrößen ergänzend per Tastatur, DE/US, hell/dunkel, normal und 24 px summary: Katalogfokus 96/96, Hilfe-Link 80/80, nächster Tab und Rückfokus je 16/16 mit 5 px Kontur geometrisch im Viewport (`nova/ipad.log`, `nova/ipad.py`). 768×1024 und 1024×768 sind iPad-große Viewports, keine Simulation von iPadOS/Safari und keine echten Geräte. Inhalt und Methode entsprechen obiger Fixture. Der fehlschlagende schmale BUG-005-Fall bleibt offen.


## Prüfsätze und Rohbelege

### nova/ipad.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
LINK de-768-light-False-4 ['pRouteHelp', True, 5, 878.5625, 113.4375, 131, 431, '16px', 768]
RING de-768-light-False-4 ['BQ-2004', True, 5, 311.1875, 658.8125, 136, 136, '16px', 768]
NEXT de-768-light-False-4 [None, True, 5, 721.046875, 248.953125, 136, 136, '14px', 768]
ACT ✉️ Per E-Mail melden
BACK de-768-light-False-4 ['pRouteNoContent', True, 5, 825.796875, 102.640625, 117, 117, '16px', 768]
LINK de-768-light-False-2 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-light-False-2 ['BQ-2002', True, 5, 336.796875, 633.203125, 136, 136, '16px', 768]
LINK de-768-light-False-3 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-light-False-3 ['BQ-2003', True, 5, 358.796875, 611.203125, 136, 136, '16px', 768]
RING de-768-light-False-5 ['BQ-2005', True, 5, 0.140625, 969.859375, 136, 136, '16px', 768]
LINK de-768-light-False-6 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-light-False-6 ['BQ-2006', True, 5, 493.796875, 476.203125, 136, 136, '16px', 768]
LINK de-768-light-False-7 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-light-False-7 ['BQ-2007', True, 5, 515.796875, 454.203125, 136, 136, '16px', 768]
LINK de-768-light-True-4 ['pRouteHelp', True, 5, 878.5625, 113.4375, 131, 431, '16px', 768]
RING de-768-light-True-4 ['BQ-2004', True, 5, 222.578125, 707.828125, 136, 136, '24px', 768]
NEXT de-768-light-True-4 [None, True, 5, 671.421875, 298.578125, 136, 136, '14px', 768]
ACT ✉️ Per E-Mail melden
BACK de-768-light-True-4 ['pRouteNoContent', True, 5, 825.796875, 102.640625, 117, 117, '16px', 768]
LINK de-768-light-True-2 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-light-True-2 ['BQ-2002', True, 5, 203.796875, 761.40625, 136, 136, '24px', 768]
LINK de-768-light-True-3 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-light-True-3 ['BQ-2003', True, 5, 230.59375, 699.8125, 136, 136, '24px', 768]
RING de-768-light-True-5 ['BQ-2005', True, 5, 0.5625, 964.640625, 136, 136, '24px', 768]
LINK de-768-light-True-6 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-light-True-6 ['BQ-2006', True, 5, 449.578125, 480.828125, 136, 136, '24px', 768]
LINK de-768-light-True-7 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-light-True-7 ['BQ-2007', True, 5, 511.171875, 454.03125, 136, 136, '24px', 768]
LINK de-768-dark-False-4 ['pRouteHelp', True, 5, 878.5625, 113.4375, 131, 431, '16px', 768]
RING de-768-dark-False-4 ['BQ-2004', True, 5, 311.1875, 658.8125, 136, 136, '16px', 768]
NEXT de-768-dark-False-4 [None, True, 5, 720.4375, 249.5625, 136, 136, '14px', 768]
ACT ✉️ Per E-Mail melden
BACK de-768-dark-False-4 ['pRouteNoContent', True, 5, 825.796875, 102.640625, 117, 117, '16px', 768]
LINK de-768-dark-False-2 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-dark-False-2 ['BQ-2002', True, 5, 336.796875, 633.203125, 136, 136, '16px', 768]
LINK de-768-dark-False-3 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-dark-False-3 ['BQ-2003', True, 5, 358.796875, 611.203125, 136, 136, '16px', 768]
RING de-768-dark-False-5 ['BQ-2005', True, 5, 0.140625, 969.859375, 136, 136, '16px', 768]
LINK de-768-dark-False-6 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-dark-False-6 ['BQ-2006', True, 5, 493.796875, 476.203125, 136, 136, '16px', 768]
LINK de-768-dark-False-7 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-dark-False-7 ['BQ-2007', True, 5, 515.796875, 454.203125, 136, 136, '16px', 768]
LINK de-768-dark-True-4 ['pRouteHelp', True, 5, 878.5625, 113.4375, 131, 431, '16px', 768]
RING de-768-dark-True-4 ['BQ-2004', True, 5, 222.578125, 707.828125, 136, 136, '24px', 768]
NEXT de-768-dark-True-4 [None, True, 5, 671.421875, 298.578125, 136, 136, '14px', 768]
ACT ✉️ Per E-Mail melden
BACK de-768-dark-True-4 ['pRouteNoContent', True, 5, 825.796875, 102.640625, 117, 117, '16px', 768]
LINK de-768-dark-True-2 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-dark-True-2 ['BQ-2002', True, 5, 203.796875, 761.40625, 136, 136, '24px', 768]
LINK de-768-dark-True-3 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-dark-True-3 ['BQ-2003', True, 5, 230.59375, 699.8125, 136, 136, '24px', 768]
RING de-768-dark-True-5 ['BQ-2005', True, 5, 0.5625, 964.640625, 136, 136, '24px', 768]
LINK de-768-dark-True-6 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-dark-True-6 ['BQ-2006', True, 5, 449.578125, 480.828125, 136, 136, '24px', 768]
LINK de-768-dark-True-7 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 431, '16px', 768]
RING de-768-dark-True-7 ['BQ-2007', True, 5, 511.171875, 454.03125, 136, 136, '24px', 768]
LINK de-1024-light-False-4 ['pRouteHelp', True, 5, 587.375, 148.625, 566, 252, '16px', 1024]
RING de-1024-light-False-4 ['BQ-2004', True, 5, 125.1875, 588.8125, 114, 114, '16px', 1024]
NEXT de-1024-light-False-4 [None, True, 5, 464.875, 249.125, 114, 114, '14px', 1024]
ACT ✉️ Per E-Mail melden
BACK de-1024-light-False-4 ['pRouteNoContent', True, 5, 557.796875, 137.828125, 95, 95, '16px', 1024]
LINK de-1024-light-False-2 ['pRouteHelp', True, 5, 627.984375, 108.015625, 569, 249, '16px', 1024]
RING de-1024-light-False-2 ['BQ-2002', True, 5, 103.796875, 610.203125, 114, 114, '16px', 1024]
LINK de-1024-light-False-3 ['pRouteHelp', True, 5, 627.984375, 108.015625, 547, 271, '16px', 1024]
RING de-1024-light-False-3 ['BQ-2003', True, 5, 125.796875, 588.203125, 114, 114, '16px', 1024]
RING de-1024-light-False-5 ['BQ-2005', True, 5, 0.703125, 713.296875, 114, 114, '16px', 1024]
LINK de-1024-light-False-6 ['pRouteHelp', True, 5, 627.984375, 108.015625, 526, 292, '16px', 1024]
RING de-1024-light-False-6 ['BQ-2006', True, 5, 260.796875, 453.203125, 114, 114, '16px', 1024]
LINK de-1024-light-False-7 ['pRouteHelp', True, 5, 627.984375, 108.015625, 528, 290, '16px', 1024]
RING de-1024-light-False-7 ['BQ-2007', True, 5, 305.796875, 408.203125, 114, 114, '16px', 1024]
LINK de-1024-light-True-4 ['pRouteHelp', True, 5, 587.375, 148.625, 566, 252, '16px', 1024]
RING de-1024-light-True-4 ['BQ-2004', True, 5, 105.78125, 603.421875, 114, 114, '24px', 1024]
NEXT de-1024-light-True-4 [None, True, 5, 450.265625, 263.734375, 114, 114, '14px', 1024]
ACT ✉️ Per E-Mail melden
BACK de-1024-light-True-4 ['pRouteNoContent', True, 5, 556.796875, 138.828125, 95, 95, '16px', 1024]
LINK de-1024-light-True-2 ['pRouteHelp', True, 5, 627.984375, 108.015625, 569, 249, '16px', 1024]
RING de-1024-light-True-2 ['BQ-2002', True, 5, 75.796875, 633.40625, 114, 114, '24px', 1024]
LINK de-1024-light-True-3 ['pRouteHelp', True, 5, 627.984375, 108.015625, 547, 271, '16px', 1024]
RING de-1024-light-True-3 ['BQ-2003', True, 5, 102.59375, 606.609375, 114, 114, '24px', 1024]
RING de-1024-light-True-5 ['BQ-2005', True, 5, 0.90625, 708.296875, 114, 114, '24px', 1024]
LINK de-1024-light-True-6 ['pRouteHelp', True, 5, 627.984375, 108.015625, 526, 292, '16px', 1024]
RING de-1024-light-True-6 ['BQ-2006', True, 5, 251.984375, 457.21875, 114, 114, '24px', 1024]
LINK de-1024-light-True-7 ['pRouteHelp', True, 5, 627.984375, 108.015625, 528, 290, '16px', 1024]
RING de-1024-light-True-7 ['BQ-2007', True, 5, 301.78125, 407.421875, 114, 114, '24px', 1024]
LINK de-1024-dark-False-4 ['pRouteHelp', True, 5, 587.375, 148.625, 566, 252, '16px', 1024]
RING de-1024-dark-False-4 ['BQ-2004', True, 5, 125.1875, 588.8125, 114, 114, '16px', 1024]
NEXT de-1024-dark-False-4 [None, True, 5, 464.875, 249.125, 114, 114, '14px', 1024]
ACT ✉️ Per E-Mail melden
BACK de-1024-dark-False-4 ['pRouteNoContent', True, 5, 556.796875, 138.828125, 95, 95, '16px', 1024]
LINK de-1024-dark-False-2 ['pRouteHelp', True, 5, 627.984375, 108.015625, 569, 249, '16px', 1024]
RING de-1024-dark-False-2 ['BQ-2002', True, 5, 103.796875, 610.203125, 114, 114, '16px', 1024]
LINK de-1024-dark-False-3 ['pRouteHelp', True, 5, 627.984375, 108.015625, 547, 271, '16px', 1024]
RING de-1024-dark-False-3 ['BQ-2003', True, 5, 125.796875, 588.203125, 114, 114, '16px', 1024]
RING de-1024-dark-False-5 ['BQ-2005', True, 5, 0.703125, 713.296875, 114, 114, '16px', 1024]
LINK de-1024-dark-False-6 ['pRouteHelp', True, 5, 627.984375, 108.015625, 526, 292, '16px', 1024]
RING de-1024-dark-False-6 ['BQ-2006', True, 5, 260.796875, 453.203125, 114, 114, '16px', 1024]
LINK de-1024-dark-False-7 ['pRouteHelp', True, 5, 627.984375, 108.015625, 528, 290, '16px', 1024]
RING de-1024-dark-False-7 ['BQ-2007', True, 5, 305.796875, 408.203125, 114, 114, '16px', 1024]
LINK de-1024-dark-True-4 ['pRouteHelp', True, 5, 587.375, 148.625, 566, 252, '16px', 1024]
RING de-1024-dark-True-4 ['BQ-2004', True, 5, 105.78125, 603.421875, 114, 114, '24px', 1024]
NEXT de-1024-dark-True-4 [None, True, 5, 449.875, 264.125, 114, 114, '14px', 1024]
ACT ✉️ Per E-Mail melden
BACK de-1024-dark-True-4 ['pRouteNoContent', True, 5, 557.796875, 137.828125, 95, 95, '16px', 1024]
LINK de-1024-dark-True-2 ['pRouteHelp', True, 5, 627.984375, 108.015625, 569, 249, '16px', 1024]
RING de-1024-dark-True-2 ['BQ-2002', True, 5, 75.796875, 633.40625, 114, 114, '24px', 1024]
LINK de-1024-dark-True-3 ['pRouteHelp', True, 5, 627.984375, 108.015625, 547, 271, '16px', 1024]
RING de-1024-dark-True-3 ['BQ-2003', True, 5, 102.59375, 606.609375, 114, 114, '24px', 1024]
RING de-1024-dark-True-5 ['BQ-2005', True, 5, 0.90625, 708.296875, 114, 114, '24px', 1024]
LINK de-1024-dark-True-6 ['pRouteHelp', True, 5, 627.984375, 108.015625, 526, 292, '16px', 1024]
RING de-1024-dark-True-6 ['BQ-2006', True, 5, 251.984375, 457.21875, 114, 114, '24px', 1024]
LINK de-1024-dark-True-7 ['pRouteHelp', True, 5, 627.984375, 108.015625, 528, 290, '16px', 1024]
RING de-1024-dark-True-7 ['BQ-2007', True, 5, 301.78125, 407.421875, 114, 114, '24px', 1024]
LINK en-768-light-False-4 ['pRouteHelp', True, 5, 855.375, 113.4375, 131, 142, '16px', 768]
RING en-768-light-False-4 ['BQ-2004', True, 5, 334.796875, 635.203125, 136, 136, '16px', 768]
NEXT en-768-light-False-4 [None, True, 5, 720.859375, 249.140625, 136, 136, '14px', 768]
ACT ✉️ Report by email
BACK en-768-light-False-4 ['pRouteNoContent', True, 5, 825.796875, 102.640625, 117, 117, '16px', 768]
LINK en-768-light-False-2 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 169, '16px', 768]
RING en-768-light-False-2 ['BQ-2002', True, 5, 336.796875, 633.203125, 136, 136, '16px', 768]
LINK en-768-light-False-3 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 445, '16px', 768]
RING en-768-light-False-3 ['BQ-2003', True, 5, 358.796875, 611.203125, 136, 136, '16px', 768]
RING en-768-light-False-5 ['BQ-2005', True, 5, 0.390625, 969.609375, 136, 136, '16px', 768]
LINK en-768-light-False-6 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 156, '16px', 768]
RING en-768-light-False-6 ['BQ-2006', True, 5, 516.796875, 453.203125, 136, 136, '16px', 768]
LINK en-768-light-False-7 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 149, '16px', 768]
RING en-768-light-False-7 ['BQ-2007', True, 5, 538.796875, 431.203125, 136, 136, '16px', 768]
LINK en-768-light-True-4 ['pRouteHelp', True, 5, 855.375, 113.4375, 131, 142, '16px', 768]
RING en-768-light-True-4 ['BQ-2004', True, 5, 280.78125, 649.625, 136, 136, '24px', 768]
NEXT en-768-light-True-4 [None, True, 5, 706.4375, 263.5625, 136, 136, '14px', 768]
ACT ✉️ Report by email
BACK en-768-light-True-4 ['pRouteNoContent', True, 5, 825.796875, 102.640625, 117, 117, '16px', 768]
LINK en-768-light-True-2 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 169, '16px', 768]
RING en-768-light-True-2 ['BQ-2002', True, 5, 273.796875, 691.40625, 136, 136, '24px', 768]
LINK en-768-light-True-3 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 445, '16px', 768]
RING en-768-light-True-3 ['BQ-2003', True, 5, 300.59375, 664.609375, 136, 136, '24px', 768]
RING en-768-light-True-5 ['BQ-2005', True, 5, 0.390625, 964.8125, 136, 136, '24px', 768]
LINK en-768-light-True-6 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 156, '16px', 768]
RING en-768-light-True-6 ['BQ-2006', True, 5, 507.78125, 457.421875, 136, 136, '24px', 768]
LINK en-768-light-True-7 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 149, '16px', 768]
RING en-768-light-True-7 ['BQ-2007', True, 5, 534.578125, 430.625, 136, 136, '24px', 768]
LINK en-768-dark-False-4 ['pRouteHelp', True, 5, 855.375, 113.4375, 131, 142, '16px', 768]
RING en-768-dark-False-4 ['BQ-2004', True, 5, 334.1875, 635.8125, 136, 136, '16px', 768]
NEXT en-768-dark-False-4 [None, True, 5, 720.25, 249.75, 136, 136, '14px', 768]
ACT ✉️ Report by email
BACK en-768-dark-False-4 ['pRouteNoContent', True, 5, 825.796875, 102.640625, 117, 117, '16px', 768]
LINK en-768-dark-False-2 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 169, '16px', 768]
RING en-768-dark-False-2 ['BQ-2002', True, 5, 336.796875, 633.203125, 136, 136, '16px', 768]
LINK en-768-dark-False-3 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 445, '16px', 768]
RING en-768-dark-False-3 ['BQ-2003', True, 5, 358.796875, 611.203125, 136, 136, '16px', 768]
RING en-768-dark-False-5 ['BQ-2005', True, 5, 0.390625, 969.609375, 136, 136, '16px', 768]
LINK en-768-dark-False-6 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 156, '16px', 768]
RING en-768-dark-False-6 ['BQ-2006', True, 5, 516.796875, 453.203125, 136, 136, '16px', 768]
LINK en-768-dark-False-7 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 149, '16px', 768]
RING en-768-dark-False-7 ['BQ-2007', True, 5, 538.796875, 431.203125, 136, 136, '16px', 768]
LINK en-768-dark-True-4 ['pRouteHelp', True, 5, 855.375, 113.4375, 131, 142, '16px', 768]
RING en-768-dark-True-4 ['BQ-2004', True, 5, 280.78125, 649.625, 136, 136, '24px', 768]
NEXT en-768-dark-True-4 [None, True, 5, 707.046875, 262.953125, 136, 136, '14px', 768]
ACT ✉️ Report by email
BACK en-768-dark-True-4 ['pRouteNoContent', True, 5, 825.796875, 102.640625, 117, 117, '16px', 768]
LINK en-768-dark-True-2 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 169, '16px', 768]
RING en-768-dark-True-2 ['BQ-2002', True, 5, 273.796875, 691.40625, 136, 136, '24px', 768]
LINK en-768-dark-True-3 ['pRouteHelp', True, 5, 880.171875, 111.828125, 131, 445, '16px', 768]
RING en-768-dark-True-3 ['BQ-2003', True, 5, 300.59375, 664.609375, 136, 136, '24px', 768]
RING en-768-dark-True-5 ['BQ-2005', True, 5, 0.390625, 964.8125, 136, 136, '24px', 768]
LINK en-768-dark-True-6 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 156, '16px', 768]
RING en-768-dark-True-6 ['BQ-2006', True, 5, 507.78125, 457.421875, 136, 136, '24px', 768]
LINK en-768-dark-True-7 ['pRouteHelp', True, 5, 856.984375, 111.828125, 131, 149, '16px', 768]
RING en-768-dark-True-7 ['BQ-2007', True, 5, 534.578125, 430.625, 136, 136, '24px', 768]
LINK en-1024-light-False-4 ['pRouteHelp', True, 5, 587.375, 148.625, 491, 341, '16px', 1024]
RING en-1024-light-False-4 ['BQ-2004', True, 5, 168.1875, 545.8125, 114, 114, '16px', 1024]
NEXT en-1024-light-False-4 [None, True, 5, 484.6875, 229.3125, 114, 114, '14px', 1024]
ACT ✉️ Report by email
BACK en-1024-light-False-4 ['pRouteNoContent', True, 5, 557.796875, 137.828125, 95, 95, '16px', 1024]
LINK en-1024-light-False-2 ['pRouteHelp', True, 5, 627.984375, 108.015625, 464, 368, '16px', 1024]
RING en-1024-light-False-2 ['BQ-2002', True, 5, 124.796875, 589.203125, 114, 114, '16px', 1024]
LINK en-1024-light-False-3 ['pRouteHelp', True, 5, 627.984375, 108.015625, 575, 257, '16px', 1024]
RING en-1024-light-False-3 ['BQ-2003', True, 5, 169.796875, 544.203125, 114, 114, '16px', 1024]
RING en-1024-light-False-5 ['BQ-2005', True, 5, 0.515625, 713.484375, 114, 114, '16px', 1024]
LINK en-1024-light-False-6 ['pRouteHelp', True, 5, 627.984375, 108.015625, 477, 355, '16px', 1024]
RING en-1024-light-False-6 ['BQ-2006', True, 5, 281.796875, 432.203125, 114, 114, '16px', 1024]
LINK en-1024-light-False-7 ['pRouteHelp', True, 5, 627.984375, 108.015625, 484, 348, '16px', 1024]
RING en-1024-light-False-7 ['BQ-2007', True, 5, 326.796875, 387.203125, 114, 114, '16px', 1024]
LINK en-1024-light-True-4 ['pRouteHelp', True, 5, 587.375, 148.625, 491, 341, '16px', 1024]
RING en-1024-light-True-4 ['BQ-2004', True, 5, 148.78125, 560.421875, 114, 114, '24px', 1024]
NEXT en-1024-light-True-4 [None, True, 5, 470.078125, 243.921875, 114, 114, '14px', 1024]
ACT ✉️ Report by email
BACK en-1024-light-True-4 ['pRouteNoContent', True, 5, 557.796875, 137.828125, 95, 95, '16px', 1024]
LINK en-1024-light-True-2 ['pRouteHelp', True, 5, 627.984375, 108.015625, 464, 368, '16px', 1024]
RING en-1024-light-True-2 ['BQ-2002', True, 5, 95.796875, 613.40625, 114, 114, '24px', 1024]
LINK en-1024-light-True-3 ['pRouteHelp', True, 5, 627.984375, 108.015625, 575, 257, '16px', 1024]
RING en-1024-light-True-3 ['BQ-2003', True, 5, 145.59375, 563.609375, 114, 114, '24px', 1024]
RING en-1024-light-True-5 ['BQ-2005', True, 5, 0.921875, 708.28125, 114, 114, '24px', 1024]
LINK en-1024-light-True-6 ['pRouteHelp', True, 5, 627.984375, 108.015625, 477, 355, '16px', 1024]
RING en-1024-light-True-6 ['BQ-2006', True, 5, 271.984375, 437.21875, 114, 114, '24px', 1024]
LINK en-1024-light-True-7 ['pRouteHelp', True, 5, 627.984375, 108.015625, 484, 348, '16px', 1024]
RING en-1024-light-True-7 ['BQ-2007', True, 5, 321.78125, 387.421875, 114, 114, '24px', 1024]
LINK en-1024-dark-False-4 ['pRouteHelp', True, 5, 587.375, 148.625, 491, 341, '16px', 1024]
RING en-1024-dark-False-4 ['BQ-2004', True, 5, 168.1875, 545.8125, 114, 114, '16px', 1024]
NEXT en-1024-dark-False-4 [None, True, 5, 484.6875, 229.3125, 114, 114, '14px', 1024]
ACT ✉️ Report by email
BACK en-1024-dark-False-4 ['pRouteNoContent', True, 5, 556.1875, 139.4375, 95, 95, '16px', 1024]
LINK en-1024-dark-False-2 ['pRouteHelp', True, 5, 627.984375, 108.015625, 464, 368, '16px', 1024]
RING en-1024-dark-False-2 ['BQ-2002', True, 5, 124.796875, 589.203125, 114, 114, '16px', 1024]
LINK en-1024-dark-False-3 ['pRouteHelp', True, 5, 627.984375, 108.015625, 575, 257, '16px', 1024]
RING en-1024-dark-False-3 ['BQ-2003', True, 5, 169.796875, 544.203125, 114, 114, '16px', 1024]
RING en-1024-dark-False-5 ['BQ-2005', True, 5, 0.515625, 713.484375, 114, 114, '16px', 1024]
LINK en-1024-dark-False-6 ['pRouteHelp', True, 5, 627.984375, 108.015625, 477, 355, '16px', 1024]
RING en-1024-dark-False-6 ['BQ-2006', True, 5, 281.796875, 432.203125, 114, 114, '16px', 1024]
LINK en-1024-dark-False-7 ['pRouteHelp', True, 5, 627.984375, 108.015625, 484, 348, '16px', 1024]
RING en-1024-dark-False-7 ['BQ-2007', True, 5, 326.796875, 387.203125, 114, 114, '16px', 1024]
LINK en-1024-dark-True-4 ['pRouteHelp', True, 5, 587.375, 148.625, 491, 341, '16px', 1024]
RING en-1024-dark-True-4 ['BQ-2004', True, 5, 148.78125, 560.421875, 114, 114, '24px', 1024]
NEXT en-1024-dark-True-4 [None, True, 5, 470.078125, 243.921875, 114, 114, '14px', 1024]
ACT ✉️ Report by email
BACK en-1024-dark-True-4 ['pRouteNoContent', True, 5, 557.796875, 137.828125, 95, 95, '16px', 1024]
LINK en-1024-dark-True-2 ['pRouteHelp', True, 5, 627.984375, 108.015625, 464, 368, '16px', 1024]
RING en-1024-dark-True-2 ['BQ-2002', True, 5, 95.796875, 613.40625, 114, 114, '24px', 1024]
LINK en-1024-dark-True-3 ['pRouteHelp', True, 5, 627.984375, 108.015625, 575, 257, '16px', 1024]
RING en-1024-dark-True-3 ['BQ-2003', True, 5, 145.59375, 563.609375, 114, 114, '24px', 1024]
RING en-1024-dark-True-5 ['BQ-2005', True, 5, 0.921875, 708.28125, 114, 114, '24px', 1024]
LINK en-1024-dark-True-6 ['pRouteHelp', True, 5, 627.984375, 108.015625, 477, 355, '16px', 1024]
RING en-1024-dark-True-6 ['BQ-2006', True, 5, 271.984375, 437.21875, 114, 114, '24px', 1024]
LINK en-1024-dark-True-7 ['pRouteHelp', True, 5, 627.984375, 108.015625, 484, 348, '16px', 1024]
RING en-1024-dark-True-7 ['BQ-2007', True, 5, 321.78125, 387.421875, 114, 114, '24px', 1024]

~~~~

### nova/ipad.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const evUebRemapCandidates=()=>[];const schoolEvaluationNeedsPractice=()=>false;const schoolStandardInfo=()=>null;const schoolEvaluationStandards=()=>[];const SCHOOL_EVALUATION_TARGETS={},SCHOOL_EVALUATION_CRITERIA_MAX=10;function visibleKids(users){return users.slice(1).filter(u=>!u.blocked)} function isParentOf(){return true} function activeGrantFor(){return null}
const SCI=new Proxy(()=>[],{get:()=>[]});
const createRoundingQuestions=new Proxy(()=>[],{get:()=>[]});
const createNumberQuestions=new Proxy(()=>[],{get:()=>[]});
const createLanguageQuestions=new Proxy(()=>[],{get:()=>[]});
const OREO_MC=new Proxy(()=>[],{get:()=>[]});
const OPFACT=new Proxy(()=>[],{get:()=>[]});
const INFER=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC_EXPLAIN=new Proxy(()=>[],{get:()=>[]});
const HYPO=new Proxy(()=>[],{get:()=>[]});
const schoolStandardsByQuest=new Proxy(()=>[],{get:()=>[]});
const KNOWLEDGE_LIMITS=new Proxy(()=>[],{get:()=>[]});
const meetsYearLevel=new Proxy(()=>[],{get:()=>[]});
const createNeulandFoundation=new Proxy(()=>[],{get:()=>[]});
const createTodayRound=new Proxy(()=>[],{get:()=>[]});
const ohneDoppelte=new Proxy(()=>[],{get:()=>[]});
const createStarRewards=new Proxy(()=>[],{get:()=>[]});
const createKnowledgeTree=new Proxy(()=>[],{get:()=>[]});
const createContentFeedbackUI=new Proxy(()=>[],{get:()=>[]});
const JOKE_LIST=new Proxy(()=>[],{get:()=>[]});
const STORY_LIST=new Proxy(()=>[],{get:()=>[]});
const DAILY_WORD_DATA=new Proxy(()=>[],{get:()=>[]});
const createDailyContentUI=new Proxy(()=>[],{get:()=>[]});
const GAP_TEXT={de:{help:{text:""}},en:{help:{text:""}}};
const PARENT_PRACTICE_NAME=[];
const SCHOOL_STANDARD_CATALOG=new Proxy(()=>[],{get:()=>[]});
const PT=new Proxy(()=>[],{get:()=>[]});
const readingState=()=>null;
const unreadSyncRejections=new Proxy(()=>[],{get:()=>[]});
const currentSyncRejections=new Proxy(()=>[],{get:()=>[]});
const BQ_SUPPORT_EMAIL="test@example.invalid";
const syncRejectionDetails=new Proxy(()=>[],{get:()=>[]});
const expireGrants=new Proxy(()=>[],{get:()=>[]});
function normAccounts(){return {users:[{id:'p',role:'parent',user:'Parent'},{id:'missing',user:'TestKid',role:'student'}]}}
"""
setup="""
parentHomeHTML=()=>"<section>Fixture: overview</section>";
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
}
"""
html=src.replace('/*BQ_MODULE*/',fixture).replace('const hot=window.claude',setup+'return;const hot=window.claude').replace('myKidsFixture=true;', '')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BQ_CHROMIUM'))
 print('Chromium',b.version)
 errors=[]; total=0
 def check(label,ok,details=''):
  global total
  total+=1
  if not ok: errors.append((lang,label,details));print('FAIL',lang,label,details)
 def start(hash,n=0):
  p.evaluate('go',[hash,lang,n])
 def active():
  return p.evaluate("document.activeElement.id||document.activeElement.tagName")
 def issue(code):
  el=p.locator('[data-issue="'+code+'"][open]>summary')
  return el.count()==1 and el.is_visible() and code in el.inner_text() and el.evaluate('e=>e===document.activeElement&&e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight')
 import itertools,json
 for lang,(w,h),theme,large in itertools.product(['de','en'],[(768,1024),(1024,768)],['light','dark'],[False,True]):
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=True,color_scheme=theme)
  p.set_default_timeout(1200)
  p.on('pageerror',lambda e:print('ERROR',e))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.fulfill(body=Path('b.css').read_text(),content_type='text/css') if r.request.url.endswith('bausteine.css') else r.abort())
  p.goto('https://localhost/')
  p.evaluate("async()=>{await document.fonts.ready}")
  if large:p.add_style_tag(content="summary{font-size:24px!important}")
  def ring():
   return p.evaluate("""()=>{let e=document.activeElement,r=e.getBoundingClientRect(),s=getComputedStyle(e),m=parseFloat(s.outlineWidth)+parseFloat(s.outlineOffset);return [e.id||e.parentElement.dataset.issue,e.matches(':focus-visible'),m,r.top-m,innerHeight-r.bottom-m,r.left-m,innerWidth-r.right-m,s.fontSize,document.documentElement.scrollWidth]}""")
  for i in [4,2,3,5,6,7]:
   code='BQ-200'+str(i)
   rt={2:'?kind=',3:'?kind=revoked',4:'?kind=missing',5:'/hilfe/BQ-2005',6:'/vorschau/numbers?kind=dead',7:'?kind=dead'}[i]
   tag=f'{lang}-{w}-{theme}-{large}-{i}'
   p.keyboard.press('Tab')
   start('#eltern'+rt,2)
   p.evaluate("async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
   if i!=5:
    p.keyboard.press('Tab')
    if active()!='pRouteHelp':print('miss',tag,active(),p.locator('#aboutBody').inner_text()[:100]);continue
    print('LINK',tag,ring())
    p.keyboard.press('Enter')
   p.wait_for_function('code=>document.activeElement.parentElement?.dataset.issue===code',arg=code)
   p.evaluate("async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
   print('RING',tag,ring())
   if ring()[3]<0:p.screenshot(path="nova/ipneg"+tag+".png")
   if i==4:
    p.screenshot(path=sys.argv[2]+tag+'.png')
    p.keyboard.press("Tab")
    print("NEXT",tag,ring())
    print("ACT",p.evaluate("document.activeElement.innerText"));p.screenshot(path="nova/ipN"+tag+".png")
    p.locator('#pHelpBack').focus();p.keyboard.press('Enter')
    p.wait_for_function("()=>document.activeElement.id==='pRouteNoContent'")
    print("BACK",tag,ring())
  p.close()

~~~~

### nova/nv3.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
LINK de-320-light-False-4 ['pRouteHelp', True, 5, 469.828125, 148.171875, 27, 87, '16px', 320]
RING de-320-light-False-4 ['BQ-2004', True, 5, 0.828125, 578.796875, 28, 28, '16px', 320]
NEXT de-320-light-False-4 [None, True, 5, 588.765625, 7.234375, 28, 28, '14px', 320]
ACT ✉️ Per E-Mail melden
BACK de-320-light-False-4 ['pRouteNoContent', True, 5, 370.6875, 137.375, 13, 13, '16px', 320]
LINK de-320-light-False-2 ['pRouteHelp', True, 5, 510.25, 107.75, 27, 87, '16px', 320]
RING de-320-light-False-2 ['BQ-2002', True, 5, 0.6875, 578.9375, 28, 28, '16px', 320]
LINK de-320-light-False-3 ['pRouteHelp', True, 5, 509.4375, 108.5625, 27, 87, '16px', 320]
RING de-320-light-False-3 ['BQ-2003', True, 5, 0.0625, 579.5625, 28, 28, '16px', 320]
RING de-320-light-False-5 ['BQ-2005', True, 5, 0.859375, 578.765625, 28, 28, '16px', 320]
LINK de-320-light-False-6 ['pRouteHelp', True, 5, 486.25, 108.5625, 27, 34, '16px', 320]
RING de-320-light-False-6 ['BQ-2006', True, 5, 0.1875, 579.4375, 28, 28, '16px', 320]
LINK de-320-light-False-7 ['pRouteHelp', True, 5, 510.25, 107.75, 27, 87, '16px', 320]
RING de-320-light-False-7 ['BQ-2007', True, 5, 0.5625, 579.0625, 28, 28, '16px', 320]
LINK de-320-light-True-4 ['pRouteHelp', True, 5, 469.828125, 148.171875, 27, 87, '16px', 320]
RING de-320-light-True-4 ['BQ-2004', True, 5, 0.65625, 486.15625, 28, 28, '24px', 320]
NEXT de-320-light-True-4 [None, True, 5, 298.40625, 297.59375, 28, 28, '14px', 320]
ACT ✉️ Per E-Mail melden
BACK de-320-light-True-4 ['pRouteNoContent', True, 5, 370.6875, 137.375, 13, 13, '16px', 320]
LINK de-320-light-True-2 ['pRouteHelp', True, 5, 510.25, 107.75, 27, 87, '16px', 320]
RING de-320-light-True-2 ['BQ-2002', True, 5, 0.28125, 556.125, 28, 28, '24px', 320]
LINK de-320-light-True-3 ['pRouteHelp', True, 5, 509.4375, 108.5625, 27, 87, '16px', 320]
RING de-320-light-True-3 ['BQ-2003', True, 5, 0.875, 520.734375, 28, 28, '24px', 320]
RING de-320-light-True-5 ['BQ-2005', True, 5, 0.09375, 521.515625, 28, 28, '24px', 320]
LINK de-320-light-True-6 ['pRouteHelp', True, 5, 486.25, 108.5625, 27, 34, '16px', 320]
RING de-320-light-True-6 ['BQ-2006', True, 5, 0.84375, 520.765625, 28, 28, '24px', 320]
LINK de-320-light-True-7 ['pRouteHelp', True, 5, 510.25, 107.75, 27, 87, '16px', 320]
RING de-320-light-True-7 ['BQ-2007', True, 5, 0.234375, 556.171875, 28, 28, '24px', 320]
LINK de-320-dark-False-4 ['pRouteHelp', True, 5, 469.828125, 148.171875, 27, 87, '16px', 320]
RING de-320-dark-False-4 ['BQ-2004', True, 5, 0.828125, 578.796875, 28, 28, '16px', 320]
NEXT de-320-dark-False-4 [None, True, 5, 588.765625, 7.234375, 28, 28, '14px', 320]
ACT ✉️ Per E-Mail melden
BACK de-320-dark-False-4 ['pRouteNoContent', True, 5, 370.6875, 137.375, 13, 13, '16px', 320]
LINK de-320-dark-False-2 ['pRouteHelp', True, 5, 510.25, 107.75, 27, 87, '16px', 320]
RING de-320-dark-False-2 ['BQ-2002', True, 5, 0.6875, 578.9375, 28, 28, '16px', 320]
LINK de-320-dark-False-3 ['pRouteHelp', True, 5, 509.4375, 108.5625, 27, 87, '16px', 320]
RING de-320-dark-False-3 ['BQ-2003', True, 5, 0.0625, 579.5625, 28, 28, '16px', 320]
RING de-320-dark-False-5 ['BQ-2005', True, 5, 0.859375, 578.765625, 28, 28, '16px', 320]
LINK de-320-dark-False-6 ['pRouteHelp', True, 5, 486.25, 108.5625, 27, 34, '16px', 320]
RING de-320-dark-False-6 ['BQ-2006', True, 5, 0.1875, 579.4375, 28, 28, '16px', 320]
LINK de-320-dark-False-7 ['pRouteHelp', True, 5, 510.25, 107.75, 27, 87, '16px', 320]
RING de-320-dark-False-7 ['BQ-2007', True, 5, 0.5625, 579.0625, 28, 28, '16px', 320]
LINK de-320-dark-True-4 ['pRouteHelp', True, 5, 469.828125, 148.171875, 27, 87, '16px', 320]
RING de-320-dark-True-4 ['BQ-2004', True, 5, 0.65625, 486.15625, 28, 28, '24px', 320]
NEXT de-320-dark-True-4 [None, True, 5, 298.40625, 297.59375, 28, 28, '14px', 320]
ACT ✉️ Per E-Mail melden
BACK de-320-dark-True-4 ['pRouteNoContent', True, 5, 369.078125, 138.984375, 13, 13, '16px', 320]
LINK de-320-dark-True-2 ['pRouteHelp', True, 5, 510.25, 107.75, 27, 87, '16px', 320]
RING de-320-dark-True-2 ['BQ-2002', True, 5, 0.28125, 556.125, 28, 28, '24px', 320]
LINK de-320-dark-True-3 ['pRouteHelp', True, 5, 509.4375, 108.5625, 27, 87, '16px', 320]
RING de-320-dark-True-3 ['BQ-2003', True, 5, 0.875, 520.734375, 28, 28, '24px', 320]
RING de-320-dark-True-5 ['BQ-2005', True, 5, 0.09375, 521.515625, 28, 28, '24px', 320]
LINK de-320-dark-True-6 ['pRouteHelp', True, 5, 486.25, 108.5625, 27, 34, '16px', 320]
RING de-320-dark-True-6 ['BQ-2006', True, 5, 0.84375, 520.765625, 28, 28, '24px', 320]
LINK de-320-dark-True-7 ['pRouteHelp', True, 5, 510.25, 107.75, 27, 87, '16px', 320]
RING de-320-dark-True-7 ['BQ-2007', True, 5, 0.234375, 556.171875, 28, 28, '24px', 320]
LINK de-960-light-False-4 ['pRouteHelp', True, 5, 469.375, 148.625, 534, 220, '16px', 960]
RING de-960-light-False-4 ['BQ-2004', True, 5, 7.1875, 588.8125, 82, 82, '16px', 960]
NEXT de-960-light-False-4 [None, True, 5, 346.875, 249.125, 82, 82, '14px', 960]
ACT ✉️ Per E-Mail melden
BACK de-960-light-False-4 ['pRouteNoContent', True, 5, 439.796875, 137.828125, 63, 63, '16px', 960]
LINK de-960-light-False-2 ['pRouteHelp', True, 5, 509.984375, 108.015625, 537, 217, '16px', 960]
RING de-960-light-False-2 ['BQ-2002', True, 5, 0.796875, 595.203125, 82, 82, '16px', 960]
LINK de-960-light-False-3 ['pRouteHelp', True, 5, 509.984375, 108.015625, 515, 239, '16px', 960]
RING de-960-light-False-3 ['BQ-2003', True, 5, 7.796875, 588.203125, 82, 82, '16px', 960]
RING de-960-light-False-5 ['BQ-2005', True, 5, 0.703125, 595.296875, 82, 82, '16px', 960]
LINK de-960-light-False-6 ['pRouteHelp', True, 5, 509.984375, 108.015625, 494, 260, '16px', 960]
RING de-960-light-False-6 ['BQ-2006', True, 5, 142.796875, 453.203125, 82, 82, '16px', 960]
LINK de-960-light-False-7 ['pRouteHelp', True, 5, 509.984375, 108.015625, 496, 258, '16px', 960]
RING de-960-light-False-7 ['BQ-2007', True, 5, 187.796875, 408.203125, 82, 82, '16px', 960]
LINK de-960-light-True-4 ['pRouteHelp', True, 5, 469.375, 148.625, 534, 220, '16px', 960]
RING de-960-light-True-4 ['BQ-2004', True, 5, 0.390625, 590.8125, 82, 82, '24px', 960]
NEXT de-960-light-True-4 [None, True, 5, 344.875, 251.125, 82, 82, '14px', 960]
ACT ✉️ Per E-Mail melden
BACK de-960-light-True-4 ['pRouteNoContent', True, 5, 439.796875, 137.828125, 63, 63, '16px', 960]
LINK de-960-light-True-2 ['pRouteHelp', True, 5, 509.984375, 108.015625, 537, 217, '16px', 960]
RING de-960-light-True-2 ['BQ-2002', True, 5, 0.796875, 590.40625, 82, 82, '24px', 960]
LINK de-960-light-True-3 ['pRouteHelp', True, 5, 509.984375, 108.015625, 515, 239, '16px', 960]
RING de-960-light-True-3 ['BQ-2003', True, 5, 0.59375, 590.609375, 82, 82, '24px', 960]
RING de-960-light-True-5 ['BQ-2005', True, 5, 0.90625, 590.296875, 82, 82, '24px', 960]
LINK de-960-light-True-6 ['pRouteHelp', True, 5, 509.984375, 108.015625, 494, 260, '16px', 960]
RING de-960-light-True-6 ['BQ-2006', True, 5, 133.984375, 457.21875, 82, 82, '24px', 960]
LINK de-960-light-True-7 ['pRouteHelp', True, 5, 509.984375, 108.015625, 496, 258, '16px', 960]
RING de-960-light-True-7 ['BQ-2007', True, 5, 183.78125, 407.421875, 82, 82, '24px', 960]
LINK de-960-dark-False-4 ['pRouteHelp', True, 5, 469.375, 148.625, 534, 220, '16px', 960]
RING de-960-dark-False-4 ['BQ-2004', True, 5, 7.1875, 588.8125, 82, 82, '16px', 960]
NEXT de-960-dark-False-4 [None, True, 5, 346.875, 249.125, 82, 82, '14px', 960]
ACT ✉️ Per E-Mail melden
BACK de-960-dark-False-4 ['pRouteNoContent', True, 5, 439.796875, 137.828125, 63, 63, '16px', 960]
LINK de-960-dark-False-2 ['pRouteHelp', True, 5, 509.984375, 108.015625, 537, 217, '16px', 960]
RING de-960-dark-False-2 ['BQ-2002', True, 5, 0.796875, 595.203125, 82, 82, '16px', 960]
LINK de-960-dark-False-3 ['pRouteHelp', True, 5, 509.984375, 108.015625, 515, 239, '16px', 960]
RING de-960-dark-False-3 ['BQ-2003', True, 5, 7.796875, 588.203125, 82, 82, '16px', 960]
RING de-960-dark-False-5 ['BQ-2005', True, 5, 0.703125, 595.296875, 82, 82, '16px', 960]
LINK de-960-dark-False-6 ['pRouteHelp', True, 5, 509.984375, 108.015625, 494, 260, '16px', 960]
RING de-960-dark-False-6 ['BQ-2006', True, 5, 142.796875, 453.203125, 82, 82, '16px', 960]
LINK de-960-dark-False-7 ['pRouteHelp', True, 5, 509.984375, 108.015625, 496, 258, '16px', 960]
RING de-960-dark-False-7 ['BQ-2007', True, 5, 187.796875, 408.203125, 82, 82, '16px', 960]
LINK de-960-dark-True-4 ['pRouteHelp', True, 5, 469.375, 148.625, 534, 220, '16px', 960]
RING de-960-dark-True-4 ['BQ-2004', True, 5, 0.78125, 590.421875, 82, 82, '24px', 960]
NEXT de-960-dark-True-4 [None, True, 5, 344.875, 251.125, 82, 82, '14px', 960]
ACT ✉️ Per E-Mail melden
BACK de-960-dark-True-4 ['pRouteNoContent', True, 5, 439.796875, 137.828125, 63, 63, '16px', 960]
LINK de-960-dark-True-2 ['pRouteHelp', True, 5, 509.984375, 108.015625, 537, 217, '16px', 960]
RING de-960-dark-True-2 ['BQ-2002', True, 5, 0.796875, 590.40625, 82, 82, '24px', 960]
LINK de-960-dark-True-3 ['pRouteHelp', True, 5, 509.984375, 108.015625, 515, 239, '16px', 960]
RING de-960-dark-True-3 ['BQ-2003', True, 5, 0.59375, 590.609375, 82, 82, '24px', 960]
RING de-960-dark-True-5 ['BQ-2005', True, 5, 0.90625, 590.296875, 82, 82, '24px', 960]
LINK de-960-dark-True-6 ['pRouteHelp', True, 5, 509.984375, 108.015625, 494, 260, '16px', 960]
RING de-960-dark-True-6 ['BQ-2006', True, 5, 133.984375, 457.21875, 82, 82, '24px', 960]
LINK de-960-dark-True-7 ['pRouteHelp', True, 5, 509.984375, 108.015625, 496, 258, '16px', 960]
RING de-960-dark-True-7 ['BQ-2007', True, 5, 183.78125, 407.421875, 82, 82, '24px', 960]
LINK en-320-light-False-4 ['pRouteHelp', True, 5, 446.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-light-False-4 ['BQ-2004', True, 5, 0.828125, 578.796875, 28, 28, '16px', 320]
NEXT en-320-light-False-4 [None, True, 5, 542.390625, 53.609375, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-light-False-4 ['pRouteNoContent', True, 5, 369.6875, 138.375, 13, 13, '16px', 320]
LINK en-320-light-False-2 ['pRouteHelp', True, 5, 487.0625, 107.75, 27, 79, '16px', 320]
RING en-320-light-False-2 ['BQ-2002', True, 5, 0.6875, 578.9375, 28, 28, '16px', 320]
LINK en-320-light-False-3 ['pRouteHelp', True, 5, 509.4375, 108.5625, 90, 38, '16px', 320]
RING en-320-light-False-3 ['BQ-2003', True, 5, 0.0625, 579.5625, 28, 28, '16px', 320]
RING en-320-light-False-5 ['BQ-2005', True, 5, 0.5, 579.125, 28, 28, '16px', 320]
LINK en-320-light-False-6 ['pRouteHelp', True, 5, 486.25, 108.5625, 27, 69, '16px', 320]
RING en-320-light-False-6 ['BQ-2006', True, 5, 0.1875, 579.4375, 28, 28, '16px', 320]
LINK en-320-light-False-7 ['pRouteHelp', True, 5, 487.0625, 107.75, 27, 65, '16px', 320]
RING en-320-light-False-7 ['BQ-2007', True, 5, 58.5625, 537.4375, 28, 28, '16px', 320]
LINK en-320-light-True-4 ['pRouteHelp', True, 5, 446.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-light-True-4 ['BQ-2004', True, 5, 0.859375, 520.75, 28, 28, '24px', 320]
NEXT en-320-light-True-4 [None, True, 5, 600.4375, -4.4375, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-light-True-4 ['pRouteNoContent', True, 5, 369.078125, 138.984375, 13, 13, '16px', 320]
LINK en-320-light-True-2 ['pRouteHelp', True, 5, 487.0625, 107.75, 27, 79, '16px', 320]
RING en-320-light-True-2 ['BQ-2002', True, 5, 0.28125, 556.125, 28, 28, '24px', 320]
LINK en-320-light-True-3 ['pRouteHelp', True, 5, 509.4375, 108.5625, 90, 38, '16px', 320]
RING en-320-light-True-3 ['BQ-2003', True, 5, 0.875, 555.53125, 28, 28, '24px', 320]
RING en-320-light-True-5 ['BQ-2005', True, 5, 0.859375, 555.546875, 28, 28, '24px', 320]
LINK en-320-light-True-6 ['pRouteHelp', True, 5, 486.25, 108.5625, 27, 69, '16px', 320]
RING en-320-light-True-6 ['BQ-2006', True, 5, 0.453125, 555.953125, 28, 28, '24px', 320]
LINK en-320-light-True-7 ['pRouteHelp', True, 5, 487.0625, 107.75, 27, 65, '16px', 320]
RING en-320-light-True-7 ['BQ-2007', True, 5, 19.046875, 537.359375, 28, 28, '24px', 320]
LINK en-320-dark-False-4 ['pRouteHelp', True, 5, 446.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-dark-False-4 ['BQ-2004', True, 5, 0.828125, 578.796875, 28, 28, '16px', 320]
NEXT en-320-dark-False-4 [None, True, 5, 542.390625, 53.609375, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-dark-False-4 ['pRouteNoContent', True, 5, 369.6875, 138.375, 13, 13, '16px', 320]
LINK en-320-dark-False-2 ['pRouteHelp', True, 5, 487.0625, 107.75, 27, 79, '16px', 320]
RING en-320-dark-False-2 ['BQ-2002', True, 5, 0.6875, 578.9375, 28, 28, '16px', 320]
LINK en-320-dark-False-3 ['pRouteHelp', True, 5, 509.4375, 108.5625, 90, 38, '16px', 320]
RING en-320-dark-False-3 ['BQ-2003', True, 5, 0.0625, 579.5625, 28, 28, '16px', 320]
RING en-320-dark-False-5 ['BQ-2005', True, 5, 0.5, 579.125, 28, 28, '16px', 320]
LINK en-320-dark-False-6 ['pRouteHelp', True, 5, 486.25, 108.5625, 27, 69, '16px', 320]
RING en-320-dark-False-6 ['BQ-2006', True, 5, 0.1875, 579.4375, 28, 28, '16px', 320]
LINK en-320-dark-False-7 ['pRouteHelp', True, 5, 487.0625, 107.75, 27, 65, '16px', 320]
RING en-320-dark-False-7 ['BQ-2007', True, 5, 58.5625, 537.4375, 28, 28, '16px', 320]
LINK en-320-dark-True-4 ['pRouteHelp', True, 5, 446.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-dark-True-4 ['BQ-2004', True, 5, 0.859375, 520.75, 28, 28, '24px', 320]
NEXT en-320-dark-True-4 [None, True, 5, 600.4375, -4.4375, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-dark-True-4 ['pRouteNoContent', True, 5, 370.6875, 137.375, 13, 13, '16px', 320]
LINK en-320-dark-True-2 ['pRouteHelp', True, 5, 487.0625, 107.75, 27, 79, '16px', 320]
RING en-320-dark-True-2 ['BQ-2002', True, 5, 0.28125, 556.125, 28, 28, '24px', 320]
LINK en-320-dark-True-3 ['pRouteHelp', True, 5, 509.4375, 108.5625, 90, 38, '16px', 320]
RING en-320-dark-True-3 ['BQ-2003', True, 5, 0.875, 555.53125, 28, 28, '24px', 320]
RING en-320-dark-True-5 ['BQ-2005', True, 5, 0.859375, 555.546875, 28, 28, '24px', 320]
LINK en-320-dark-True-6 ['pRouteHelp', True, 5, 486.25, 108.5625, 27, 69, '16px', 320]
RING en-320-dark-True-6 ['BQ-2006', True, 5, 0.453125, 555.953125, 28, 28, '24px', 320]
LINK en-320-dark-True-7 ['pRouteHelp', True, 5, 487.0625, 107.75, 27, 65, '16px', 320]
RING en-320-dark-True-7 ['BQ-2007', True, 5, 19.046875, 537.359375, 28, 28, '24px', 320]
LINK en-960-light-False-4 ['pRouteHelp', True, 5, 469.375, 148.625, 459, 309, '16px', 960]
RING en-960-light-False-4 ['BQ-2004', True, 5, 50.1875, 545.8125, 82, 82, '16px', 960]
NEXT en-960-light-False-4 [None, True, 5, 366.6875, 229.3125, 82, 82, '14px', 960]
ACT ✉️ Report by email
BACK en-960-light-False-4 ['pRouteNoContent', True, 5, 439.796875, 137.828125, 63, 63, '16px', 960]
LINK en-960-light-False-2 ['pRouteHelp', True, 5, 509.984375, 108.015625, 432, 336, '16px', 960]
RING en-960-light-False-2 ['BQ-2002', True, 5, 6.796875, 589.203125, 82, 82, '16px', 960]
LINK en-960-light-False-3 ['pRouteHelp', True, 5, 509.984375, 108.015625, 543, 225, '16px', 960]
RING en-960-light-False-3 ['BQ-2003', True, 5, 51.796875, 544.203125, 82, 82, '16px', 960]
RING en-960-light-False-5 ['BQ-2005', True, 5, 0.515625, 595.484375, 82, 82, '16px', 960]
LINK en-960-light-False-6 ['pRouteHelp', True, 5, 509.984375, 108.015625, 445, 323, '16px', 960]
RING en-960-light-False-6 ['BQ-2006', True, 5, 163.796875, 432.203125, 82, 82, '16px', 960]
LINK en-960-light-False-7 ['pRouteHelp', True, 5, 509.984375, 108.015625, 452, 316, '16px', 960]
RING en-960-light-False-7 ['BQ-2007', True, 5, 208.796875, 387.203125, 82, 82, '16px', 960]
LINK en-960-light-True-4 ['pRouteHelp', True, 5, 469.375, 148.625, 459, 309, '16px', 960]
RING en-960-light-True-4 ['BQ-2004', True, 5, 30.78125, 560.421875, 82, 82, '24px', 960]
NEXT en-960-light-True-4 [None, True, 5, 352.078125, 243.921875, 82, 82, '14px', 960]
ACT ✉️ Report by email
BACK en-960-light-True-4 ['pRouteNoContent', True, 5, 439.796875, 137.828125, 63, 63, '16px', 960]
LINK en-960-light-True-2 ['pRouteHelp', True, 5, 509.984375, 108.015625, 432, 336, '16px', 960]
RING en-960-light-True-2 ['BQ-2002', True, 5, 0.796875, 590.40625, 82, 82, '24px', 960]
LINK en-960-light-True-3 ['pRouteHelp', True, 5, 509.984375, 108.015625, 543, 225, '16px', 960]
RING en-960-light-True-3 ['BQ-2003', True, 5, 27.59375, 563.609375, 82, 82, '24px', 960]
RING en-960-light-True-5 ['BQ-2005', True, 5, 0.921875, 590.28125, 82, 82, '24px', 960]
LINK en-960-light-True-6 ['pRouteHelp', True, 5, 509.984375, 108.015625, 445, 323, '16px', 960]
RING en-960-light-True-6 ['BQ-2006', True, 5, 153.984375, 437.21875, 82, 82, '24px', 960]
LINK en-960-light-True-7 ['pRouteHelp', True, 5, 509.984375, 108.015625, 452, 316, '16px', 960]
RING en-960-light-True-7 ['BQ-2007', True, 5, 203.78125, 387.421875, 82, 82, '24px', 960]
LINK en-960-dark-False-4 ['pRouteHelp', True, 5, 469.375, 148.625, 459, 309, '16px', 960]
RING en-960-dark-False-4 ['BQ-2004', True, 5, 50.1875, 545.8125, 82, 82, '16px', 960]
NEXT en-960-dark-False-4 [None, True, 5, 366.6875, 229.3125, 82, 82, '14px', 960]
ACT ✉️ Report by email
BACK en-960-dark-False-4 ['pRouteNoContent', True, 5, 439.796875, 137.828125, 63, 63, '16px', 960]
LINK en-960-dark-False-2 ['pRouteHelp', True, 5, 509.984375, 108.015625, 432, 336, '16px', 960]
RING en-960-dark-False-2 ['BQ-2002', True, 5, 6.796875, 589.203125, 82, 82, '16px', 960]
LINK en-960-dark-False-3 ['pRouteHelp', True, 5, 509.984375, 108.015625, 543, 225, '16px', 960]
RING en-960-dark-False-3 ['BQ-2003', True, 5, 51.796875, 544.203125, 82, 82, '16px', 960]
RING en-960-dark-False-5 ['BQ-2005', True, 5, 0.515625, 595.484375, 82, 82, '16px', 960]
LINK en-960-dark-False-6 ['pRouteHelp', True, 5, 509.984375, 108.015625, 445, 323, '16px', 960]
RING en-960-dark-False-6 ['BQ-2006', True, 5, 163.796875, 432.203125, 82, 82, '16px', 960]
LINK en-960-dark-False-7 ['pRouteHelp', True, 5, 509.984375, 108.015625, 452, 316, '16px', 960]
RING en-960-dark-False-7 ['BQ-2007', True, 5, 208.796875, 387.203125, 82, 82, '16px', 960]
LINK en-960-dark-True-4 ['pRouteHelp', True, 5, 469.375, 148.625, 459, 309, '16px', 960]
RING en-960-dark-True-4 ['BQ-2004', True, 5, 30.78125, 560.421875, 82, 82, '24px', 960]
NEXT en-960-dark-True-4 [None, True, 5, 352.078125, 243.921875, 82, 82, '14px', 960]
ACT ✉️ Report by email
BACK en-960-dark-True-4 ['pRouteNoContent', True, 5, 438.796875, 138.828125, 63, 63, '16px', 960]
LINK en-960-dark-True-2 ['pRouteHelp', True, 5, 509.984375, 108.015625, 432, 336, '16px', 960]
RING en-960-dark-True-2 ['BQ-2002', True, 5, 0.796875, 590.40625, 82, 82, '24px', 960]
LINK en-960-dark-True-3 ['pRouteHelp', True, 5, 509.984375, 108.015625, 543, 225, '16px', 960]
RING en-960-dark-True-3 ['BQ-2003', True, 5, 27.59375, 563.609375, 82, 82, '24px', 960]
RING en-960-dark-True-5 ['BQ-2005', True, 5, 0.921875, 590.28125, 82, 82, '24px', 960]
LINK en-960-dark-True-6 ['pRouteHelp', True, 5, 509.984375, 108.015625, 445, 323, '16px', 960]
RING en-960-dark-True-6 ['BQ-2006', True, 5, 153.984375, 437.21875, 82, 82, '24px', 960]
LINK en-960-dark-True-7 ['pRouteHelp', True, 5, 509.984375, 108.015625, 452, 316, '16px', 960]
RING en-960-dark-True-7 ['BQ-2007', True, 5, 203.78125, 387.421875, 82, 82, '24px', 960]

~~~~

### nova/nv3.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const evUebRemapCandidates=()=>[];const schoolEvaluationNeedsPractice=()=>false;const schoolStandardInfo=()=>null;const schoolEvaluationStandards=()=>[];const SCHOOL_EVALUATION_TARGETS={},SCHOOL_EVALUATION_CRITERIA_MAX=10;function visibleKids(users){return users.slice(1).filter(u=>!u.blocked)} function isParentOf(){return true} function activeGrantFor(){return null}
const SCI=new Proxy(()=>[],{get:()=>[]});
const createRoundingQuestions=new Proxy(()=>[],{get:()=>[]});
const createNumberQuestions=new Proxy(()=>[],{get:()=>[]});
const createLanguageQuestions=new Proxy(()=>[],{get:()=>[]});
const OREO_MC=new Proxy(()=>[],{get:()=>[]});
const OPFACT=new Proxy(()=>[],{get:()=>[]});
const INFER=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC_EXPLAIN=new Proxy(()=>[],{get:()=>[]});
const HYPO=new Proxy(()=>[],{get:()=>[]});
const schoolStandardsByQuest=new Proxy(()=>[],{get:()=>[]});
const KNOWLEDGE_LIMITS=new Proxy(()=>[],{get:()=>[]});
const meetsYearLevel=new Proxy(()=>[],{get:()=>[]});
const createNeulandFoundation=new Proxy(()=>[],{get:()=>[]});
const createTodayRound=new Proxy(()=>[],{get:()=>[]});
const ohneDoppelte=new Proxy(()=>[],{get:()=>[]});
const createStarRewards=new Proxy(()=>[],{get:()=>[]});
const createKnowledgeTree=new Proxy(()=>[],{get:()=>[]});
const createContentFeedbackUI=new Proxy(()=>[],{get:()=>[]});
const JOKE_LIST=new Proxy(()=>[],{get:()=>[]});
const STORY_LIST=new Proxy(()=>[],{get:()=>[]});
const DAILY_WORD_DATA=new Proxy(()=>[],{get:()=>[]});
const createDailyContentUI=new Proxy(()=>[],{get:()=>[]});
const GAP_TEXT={de:{help:{text:""}},en:{help:{text:""}}};
const PARENT_PRACTICE_NAME=[];
const SCHOOL_STANDARD_CATALOG=new Proxy(()=>[],{get:()=>[]});
const PT=new Proxy(()=>[],{get:()=>[]});
const readingState=()=>null;
const unreadSyncRejections=new Proxy(()=>[],{get:()=>[]});
const currentSyncRejections=new Proxy(()=>[],{get:()=>[]});
const BQ_SUPPORT_EMAIL="test@example.invalid";
const syncRejectionDetails=new Proxy(()=>[],{get:()=>[]});
const expireGrants=new Proxy(()=>[],{get:()=>[]});
function normAccounts(){return {users:[{id:'p',role:'parent',user:'Parent'},{id:'missing',user:'TestKid',role:'student'}]}}
"""
setup="""
parentHomeHTML=()=>"<section>Fixture: overview</section>";
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
}
"""
html=src.replace('/*BQ_MODULE*/',fixture).replace('const hot=window.claude',setup+'return;const hot=window.claude').replace('myKidsFixture=true;', '')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BQ_CHROMIUM'))
 print('Chromium',b.version)
 errors=[]; total=0
 def check(label,ok,details=''):
  global total
  total+=1
  if not ok: errors.append((lang,label,details));print('FAIL',lang,label,details)
 def start(hash,n=0):
  p.evaluate('go',[hash,lang,n])
 def active():
  return p.evaluate("document.activeElement.id||document.activeElement.tagName")
 def issue(code):
  el=p.locator('[data-issue="'+code+'"][open]>summary')
  return el.count()==1 and el.is_visible() and code in el.inner_text() and el.evaluate('e=>e===document.activeElement&&e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight')
 import itertools,json
 for lang,w,theme,large in itertools.product(['de','en'],[320,960],['light','dark'],[False,True]):
  p=b.new_page(viewport=dict(width=w,height=650),has_touch=True,color_scheme=theme)
  p.set_default_timeout(1200)
  p.on('pageerror',lambda e:print('ERROR',e))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.fulfill(body=Path('b.css').read_text(),content_type='text/css') if r.request.url.endswith('bausteine.css') else r.abort())
  p.goto('https://localhost/')
  p.evaluate("async()=>{await document.fonts.ready}")
  if large:p.add_style_tag(content="summary{font-size:24px!important}")
  def ring():
   return p.evaluate("""()=>{let e=document.activeElement,r=e.getBoundingClientRect(),s=getComputedStyle(e),m=parseFloat(s.outlineWidth)+parseFloat(s.outlineOffset);return [e.id||e.parentElement.dataset.issue,e.matches(':focus-visible'),m,r.top-m,innerHeight-r.bottom-m,r.left-m,innerWidth-r.right-m,s.fontSize,document.documentElement.scrollWidth]}""")
  for i in [4,2,3,5,6,7]:
   code='BQ-200'+str(i)
   rt={2:'?kind=',3:'?kind=revoked',4:'?kind=missing',5:'/hilfe/BQ-2005',6:'/vorschau/numbers?kind=dead',7:'?kind=dead'}[i]
   tag=f'{lang}-{w}-{theme}-{large}-{i}'
   p.keyboard.press('Tab')
   start('#eltern'+rt,2)
   p.evaluate("async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
   if i!=5:
    p.keyboard.press('Tab')
    if active()!='pRouteHelp':print('miss',tag,active(),p.locator('#aboutBody').inner_text()[:100]);continue
    print('LINK',tag,ring())
    p.keyboard.press('Enter')
   p.wait_for_function('code=>document.activeElement.parentElement?.dataset.issue===code',arg=code)
   p.evaluate("async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
   print('RING',tag,ring())
   if ring()[3]<0:p.screenshot(path="neg"+tag+".png")
   if i==4:
    p.screenshot(path=sys.argv[2]+tag+'.png')
    p.keyboard.press("Tab")
    print("NEXT",tag,ring())
    print("ACT",p.evaluate("document.activeElement.innerText"));p.screenshot(path="N"+tag+".png")
    p.locator('#pHelpBack').focus();p.keyboard.press('Enter')
    p.wait_for_function("()=>document.activeElement.id==='pRouteNoContent'")
    print("BACK",tag,ring())
  p.close()

~~~~

### nova/nv594.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
LINK de-320-light-False-4 ['pRouteHelp', True, 5, 413.828125, 148.171875, 27, 87, '16px', 320]
RING de-320-light-False-4 ['BQ-2004', True, 5, 0.828125, 522.796875, 28, 28, '16px', 320]
NEXT de-320-light-False-4 [None, True, 5, 544.765625, -4.765625, 28, 28, '14px', 320]
ACT ✉️ Per E-Mail melden
BACK de-320-light-False-4 ['pRouteNoContent', True, 5, 314.6875, 137.375, 13, 13, '16px', 320]
LINK de-320-light-False-2 ['pRouteHelp', True, 5, 454.25, 107.75, 27, 87, '16px', 320]
RING de-320-light-False-2 ['BQ-2002', True, 5, 0.6875, 522.9375, 28, 28, '16px', 320]
LINK de-320-light-False-3 ['pRouteHelp', True, 5, 453.4375, 108.5625, 27, 87, '16px', 320]
RING de-320-light-False-3 ['BQ-2003', True, 5, 0.0625, 523.5625, 28, 28, '16px', 320]
RING de-320-light-False-5 ['BQ-2005', True, 5, 0.859375, 522.765625, 28, 28, '16px', 320]
LINK de-320-light-False-6 ['pRouteHelp', True, 5, 430.25, 108.5625, 27, 34, '16px', 320]
RING de-320-light-False-6 ['BQ-2006', True, 5, 0.1875, 523.4375, 28, 28, '16px', 320]
LINK de-320-light-False-7 ['pRouteHelp', True, 5, 454.25, 107.75, 27, 87, '16px', 320]
RING de-320-light-False-7 ['BQ-2007', True, 5, 0.5625, 523.0625, 28, 28, '16px', 320]
LINK de-320-light-True-4 ['pRouteHelp', True, 5, 413.828125, 148.171875, 27, 87, '16px', 320]
RING de-320-light-True-4 ['BQ-2004', True, 5, 0.65625, 430.15625, 28, 28, '24px', 320]
NEXT de-320-light-True-4 [None, True, 5, 270.40625, 269.59375, 28, 28, '14px', 320]
ACT ✉️ Per E-Mail melden
BACK de-320-light-True-4 ['pRouteNoContent', True, 5, 312.6875, 139.375, 13, 13, '16px', 320]
LINK de-320-light-True-2 ['pRouteHelp', True, 5, 454.25, 107.75, 27, 87, '16px', 320]
RING de-320-light-True-2 ['BQ-2002', True, 5, 0.28125, 500.125, 28, 28, '24px', 320]
LINK de-320-light-True-3 ['pRouteHelp', True, 5, 453.4375, 108.5625, 27, 87, '16px', 320]
RING de-320-light-True-3 ['BQ-2003', True, 5, 0.875, 464.734375, 28, 28, '24px', 320]
RING de-320-light-True-5 ['BQ-2005', True, 5, 0.09375, 465.515625, 28, 28, '24px', 320]
LINK de-320-light-True-6 ['pRouteHelp', True, 5, 430.25, 108.5625, 27, 34, '16px', 320]
RING de-320-light-True-6 ['BQ-2006', True, 5, 0.84375, 464.765625, 28, 28, '24px', 320]
LINK de-320-light-True-7 ['pRouteHelp', True, 5, 454.25, 107.75, 27, 87, '16px', 320]
RING de-320-light-True-7 ['BQ-2007', True, 5, 0.234375, 500.171875, 28, 28, '24px', 320]
LINK de-320-dark-False-4 ['pRouteHelp', True, 5, 413.828125, 148.171875, 27, 87, '16px', 320]
RING de-320-dark-False-4 ['BQ-2004', True, 5, 0.828125, 522.796875, 28, 28, '16px', 320]
NEXT de-320-dark-False-4 [None, True, 5, 544.765625, -4.765625, 28, 28, '14px', 320]
ACT ✉️ Per E-Mail melden
BACK de-320-dark-False-4 ['pRouteNoContent', True, 5, 313.078125, 138.984375, 13, 13, '16px', 320]
LINK de-320-dark-False-2 ['pRouteHelp', True, 5, 454.25, 107.75, 27, 87, '16px', 320]
RING de-320-dark-False-2 ['BQ-2002', True, 5, 0.6875, 522.9375, 28, 28, '16px', 320]
LINK de-320-dark-False-3 ['pRouteHelp', True, 5, 453.4375, 108.5625, 27, 87, '16px', 320]
RING de-320-dark-False-3 ['BQ-2003', True, 5, 0.0625, 523.5625, 28, 28, '16px', 320]
RING de-320-dark-False-5 ['BQ-2005', True, 5, 0.859375, 522.765625, 28, 28, '16px', 320]
LINK de-320-dark-False-6 ['pRouteHelp', True, 5, 430.25, 108.5625, 27, 34, '16px', 320]
RING de-320-dark-False-6 ['BQ-2006', True, 5, 0.1875, 523.4375, 28, 28, '16px', 320]
LINK de-320-dark-False-7 ['pRouteHelp', True, 5, 454.25, 107.75, 27, 87, '16px', 320]
RING de-320-dark-False-7 ['BQ-2007', True, 5, 0.5625, 523.0625, 28, 28, '16px', 320]
LINK de-320-dark-True-4 ['pRouteHelp', True, 5, 413.828125, 148.171875, 27, 87, '16px', 320]
RING de-320-dark-True-4 ['BQ-2004', True, 5, 0.65625, 430.15625, 28, 28, '24px', 320]
NEXT de-320-dark-True-4 [None, True, 5, 270.40625, 269.59375, 28, 28, '14px', 320]
ACT ✉️ Per E-Mail melden
BACK de-320-dark-True-4 ['pRouteNoContent', True, 5, 313.078125, 138.984375, 13, 13, '16px', 320]
LINK de-320-dark-True-2 ['pRouteHelp', True, 5, 454.25, 107.75, 27, 87, '16px', 320]
RING de-320-dark-True-2 ['BQ-2002', True, 5, 0.28125, 500.125, 28, 28, '24px', 320]
LINK de-320-dark-True-3 ['pRouteHelp', True, 5, 453.4375, 108.5625, 27, 87, '16px', 320]
RING de-320-dark-True-3 ['BQ-2003', True, 5, 0.875, 464.734375, 28, 28, '24px', 320]
RING de-320-dark-True-5 ['BQ-2005', True, 5, 0.09375, 465.515625, 28, 28, '24px', 320]
LINK de-320-dark-True-6 ['pRouteHelp', True, 5, 430.25, 108.5625, 27, 34, '16px', 320]
RING de-320-dark-True-6 ['BQ-2006', True, 5, 0.84375, 464.765625, 28, 28, '24px', 320]
LINK de-320-dark-True-7 ['pRouteHelp', True, 5, 454.25, 107.75, 27, 87, '16px', 320]
RING de-320-dark-True-7 ['BQ-2007', True, 5, 0.234375, 500.171875, 28, 28, '24px', 320]
LINK en-320-light-False-4 ['pRouteHelp', True, 5, 390.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-light-False-4 ['BQ-2004', True, 5, 0.828125, 522.796875, 28, 28, '16px', 320]
NEXT en-320-light-False-4 [None, True, 5, 542, -2, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-light-False-4 ['pRouteNoContent', True, 5, 314.6875, 137.375, 13, 13, '16px', 320]
LINK en-320-light-False-2 ['pRouteHelp', True, 5, 431.0625, 107.75, 27, 79, '16px', 320]
RING en-320-light-False-2 ['BQ-2002', True, 5, 0.6875, 522.9375, 28, 28, '16px', 320]
LINK en-320-light-False-3 ['pRouteHelp', True, 5, 453.4375, 108.5625, 90, 38, '16px', 320]
RING en-320-light-False-3 ['BQ-2003', True, 5, 0.0625, 523.5625, 28, 28, '16px', 320]
RING en-320-light-False-5 ['BQ-2005', True, 5, 0.5, 523.125, 28, 28, '16px', 320]
LINK en-320-light-False-6 ['pRouteHelp', True, 5, 430.25, 108.5625, 27, 69, '16px', 320]
RING en-320-light-False-6 ['BQ-2006', True, 5, 0.1875, 523.4375, 28, 28, '16px', 320]
LINK en-320-light-False-7 ['pRouteHelp', True, 5, 431.0625, 107.75, 27, 65, '16px', 320]
RING en-320-light-False-7 ['BQ-2007', True, 5, 2.5625, 537.4375, 28, 28, '16px', 320]
LINK en-320-light-True-4 ['pRouteHelp', True, 5, 390.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-light-True-4 ['BQ-2004', True, 5, 0.859375, 464.75, 28, 28, '24px', 320]
NEXT en-320-light-True-4 [None, True, 5, 270.4375, 269.5625, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-light-True-4 ['pRouteNoContent', True, 5, 313.078125, 138.984375, 13, 13, '16px', 320]
LINK en-320-light-True-2 ['pRouteHelp', True, 5, 431.0625, 107.75, 27, 79, '16px', 320]
RING en-320-light-True-2 ['BQ-2002', True, 5, 0.28125, 500.125, 28, 28, '24px', 320]
LINK en-320-light-True-3 ['pRouteHelp', True, 5, 453.4375, 108.5625, 90, 38, '16px', 320]
RING en-320-light-True-3 ['BQ-2003', True, 5, 0.875, 499.53125, 28, 28, '24px', 320]
RING en-320-light-True-5 ['BQ-2005', True, 5, 0.859375, 499.546875, 28, 28, '24px', 320]
LINK en-320-light-True-6 ['pRouteHelp', True, 5, 430.25, 108.5625, 27, 69, '16px', 320]
RING en-320-light-True-6 ['BQ-2006', True, 5, 0.453125, 499.953125, 28, 28, '24px', 320]
LINK en-320-light-True-7 ['pRouteHelp', True, 5, 431.0625, 107.75, 27, 65, '16px', 320]
RING en-320-light-True-7 ['BQ-2007', True, 5, 0.046875, 500.359375, 28, 28, '24px', 320]
LINK en-320-dark-False-4 ['pRouteHelp', True, 5, 390.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-dark-False-4 ['BQ-2004', True, 5, 0.828125, 522.796875, 28, 28, '16px', 320]
NEXT en-320-dark-False-4 [None, True, 5, 542.390625, -2.390625, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-dark-False-4 ['pRouteNoContent', True, 5, 313.078125, 138.984375, 13, 13, '16px', 320]
LINK en-320-dark-False-2 ['pRouteHelp', True, 5, 431.0625, 107.75, 27, 79, '16px', 320]
RING en-320-dark-False-2 ['BQ-2002', True, 5, 0.6875, 522.9375, 28, 28, '16px', 320]
LINK en-320-dark-False-3 ['pRouteHelp', True, 5, 453.4375, 108.5625, 90, 38, '16px', 320]
RING en-320-dark-False-3 ['BQ-2003', True, 5, 0.0625, 523.5625, 28, 28, '16px', 320]
RING en-320-dark-False-5 ['BQ-2005', True, 5, 0.5, 523.125, 28, 28, '16px', 320]
LINK en-320-dark-False-6 ['pRouteHelp', True, 5, 430.25, 108.5625, 27, 69, '16px', 320]
RING en-320-dark-False-6 ['BQ-2006', True, 5, 0.1875, 523.4375, 28, 28, '16px', 320]
LINK en-320-dark-False-7 ['pRouteHelp', True, 5, 431.0625, 107.75, 27, 65, '16px', 320]
RING en-320-dark-False-7 ['BQ-2007', True, 5, 2.5625, 537.4375, 28, 28, '16px', 320]
LINK en-320-dark-True-4 ['pRouteHelp', True, 5, 390.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-dark-True-4 ['BQ-2004', True, 5, 0.859375, 464.75, 28, 28, '24px', 320]
NEXT en-320-dark-True-4 [None, True, 5, 270.4375, 269.5625, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-dark-True-4 ['pRouteNoContent', True, 5, 314.6875, 137.375, 13, 13, '16px', 320]
LINK en-320-dark-True-2 ['pRouteHelp', True, 5, 431.0625, 107.75, 27, 79, '16px', 320]
RING en-320-dark-True-2 ['BQ-2002', True, 5, 0.28125, 500.125, 28, 28, '24px', 320]
LINK en-320-dark-True-3 ['pRouteHelp', True, 5, 453.4375, 108.5625, 90, 38, '16px', 320]
RING en-320-dark-True-3 ['BQ-2003', True, 5, 0.875, 499.53125, 28, 28, '24px', 320]
RING en-320-dark-True-5 ['BQ-2005', True, 5, 0.859375, 499.546875, 28, 28, '24px', 320]
LINK en-320-dark-True-6 ['pRouteHelp', True, 5, 430.25, 108.5625, 27, 69, '16px', 320]
RING en-320-dark-True-6 ['BQ-2006', True, 5, 0.453125, 499.953125, 28, 28, '24px', 320]
LINK en-320-dark-True-7 ['pRouteHelp', True, 5, 431.0625, 107.75, 27, 65, '16px', 320]
RING en-320-dark-True-7 ['BQ-2007', True, 5, 0.046875, 500.359375, 28, 28, '24px', 320]

~~~~

### nova/nv594.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const evUebRemapCandidates=()=>[];const schoolEvaluationNeedsPractice=()=>false;const schoolStandardInfo=()=>null;const schoolEvaluationStandards=()=>[];const SCHOOL_EVALUATION_TARGETS={},SCHOOL_EVALUATION_CRITERIA_MAX=10;function visibleKids(users){return users.slice(1).filter(u=>!u.blocked)} function isParentOf(){return true} function activeGrantFor(){return null}
const SCI=new Proxy(()=>[],{get:()=>[]});
const createRoundingQuestions=new Proxy(()=>[],{get:()=>[]});
const createNumberQuestions=new Proxy(()=>[],{get:()=>[]});
const createLanguageQuestions=new Proxy(()=>[],{get:()=>[]});
const OREO_MC=new Proxy(()=>[],{get:()=>[]});
const OPFACT=new Proxy(()=>[],{get:()=>[]});
const INFER=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC_EXPLAIN=new Proxy(()=>[],{get:()=>[]});
const HYPO=new Proxy(()=>[],{get:()=>[]});
const schoolStandardsByQuest=new Proxy(()=>[],{get:()=>[]});
const KNOWLEDGE_LIMITS=new Proxy(()=>[],{get:()=>[]});
const meetsYearLevel=new Proxy(()=>[],{get:()=>[]});
const createNeulandFoundation=new Proxy(()=>[],{get:()=>[]});
const createTodayRound=new Proxy(()=>[],{get:()=>[]});
const ohneDoppelte=new Proxy(()=>[],{get:()=>[]});
const createStarRewards=new Proxy(()=>[],{get:()=>[]});
const createKnowledgeTree=new Proxy(()=>[],{get:()=>[]});
const createContentFeedbackUI=new Proxy(()=>[],{get:()=>[]});
const JOKE_LIST=new Proxy(()=>[],{get:()=>[]});
const STORY_LIST=new Proxy(()=>[],{get:()=>[]});
const DAILY_WORD_DATA=new Proxy(()=>[],{get:()=>[]});
const createDailyContentUI=new Proxy(()=>[],{get:()=>[]});
const GAP_TEXT={de:{help:{text:""}},en:{help:{text:""}}};
const PARENT_PRACTICE_NAME=[];
const SCHOOL_STANDARD_CATALOG=new Proxy(()=>[],{get:()=>[]});
const PT=new Proxy(()=>[],{get:()=>[]});
const readingState=()=>null;
const unreadSyncRejections=new Proxy(()=>[],{get:()=>[]});
const currentSyncRejections=new Proxy(()=>[],{get:()=>[]});
const BQ_SUPPORT_EMAIL="test@example.invalid";
const syncRejectionDetails=new Proxy(()=>[],{get:()=>[]});
const expireGrants=new Proxy(()=>[],{get:()=>[]});
function normAccounts(){return {users:[{id:'p',role:'parent',user:'Parent'},{id:'missing',user:'TestKid',role:'student'}]}}
"""
setup="""
parentHomeHTML=()=>"<section>Fixture: overview</section>";
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
}
"""
html=src.replace('/*BQ_MODULE*/',fixture).replace('const hot=window.claude',setup+'return;const hot=window.claude').replace('myKidsFixture=true;', '')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BQ_CHROMIUM'))
 print('Chromium',b.version)
 errors=[]; total=0
 def check(label,ok,details=''):
  global total
  total+=1
  if not ok: errors.append((lang,label,details));print('FAIL',lang,label,details)
 def start(hash,n=0):
  p.evaluate('go',[hash,lang,n])
 def active():
  return p.evaluate("document.activeElement.id||document.activeElement.tagName")
 def issue(code):
  el=p.locator('[data-issue="'+code+'"][open]>summary')
  return el.count()==1 and el.is_visible() and code in el.inner_text() and el.evaluate('e=>e===document.activeElement&&e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight')
 import itertools,json
 for lang,w,theme,large in itertools.product(['de','en'],[320],['light','dark'],[False,True]):
  p=b.new_page(viewport=dict(width=w,height=594),has_touch=True,color_scheme=theme)
  p.set_default_timeout(1200)
  p.on('pageerror',lambda e:print('ERROR',e))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.fulfill(body=Path('b.css').read_text(),content_type='text/css') if r.request.url.endswith('bausteine.css') else r.abort())
  p.goto('https://localhost/')
  p.evaluate("async()=>{await document.fonts.ready}")
  if large:p.add_style_tag(content="summary{font-size:24px!important}")
  def ring():
   return p.evaluate("""()=>{let e=document.activeElement,r=e.getBoundingClientRect(),s=getComputedStyle(e),m=parseFloat(s.outlineWidth)+parseFloat(s.outlineOffset);return [e.id||e.parentElement.dataset.issue,e.matches(':focus-visible'),m,r.top-m,innerHeight-r.bottom-m,r.left-m,innerWidth-r.right-m,s.fontSize,document.documentElement.scrollWidth]}""")
  for i in [4,2,3,5,6,7]:
   code='BQ-200'+str(i)
   rt={2:'?kind=',3:'?kind=revoked',4:'?kind=missing',5:'/hilfe/BQ-2005',6:'/vorschau/numbers?kind=dead',7:'?kind=dead'}[i]
   tag=f'{lang}-{w}-{theme}-{large}-{i}'
   p.keyboard.press('Tab')
   start('#eltern'+rt,2)
   p.evaluate("async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
   if i!=5:
    p.keyboard.press('Tab')
    if active()!='pRouteHelp':print('miss',tag,active(),p.locator('#aboutBody').inner_text()[:100]);continue
    print('LINK',tag,ring())
    p.keyboard.press('Enter')
   p.wait_for_function('code=>document.activeElement.parentElement?.dataset.issue===code',arg=code)
   p.evaluate("async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
   print('RING',tag,ring())
   if ring()[3]<0:p.screenshot(path="nova/neg594"+tag+".png")
   if i==4:
    p.screenshot(path=sys.argv[2]+tag+'.png')
    p.keyboard.press("Tab")
    print("NEXT",tag,ring())
    print("ACT",p.evaluate("document.activeElement.innerText"));p.screenshot(path="nova/N594"+tag+".png")
    p.locator('#pHelpBack').focus();p.keyboard.press('Enter')
    p.wait_for_function("()=>document.activeElement.id==='pRouteNoContent'")
    print("BACK",tag,ring())
  p.close()

~~~~

### nova/taps.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
de 320 650 light tap {'x': 32, 'y': 474.828125, 'width': 196, 'height': 22, 'top': 474.828125, 'right': 228, 'bottom': 496.828125, 'left': 32} 34 477 pRouteHelp 1
de 320 650 light tap {'x': 32, 'y': 474.828125, 'width': 196, 'height': 22, 'top': 474.828125, 'right': 228, 'bottom': 496.828125, 'left': 32} 34 486 pRouteHelp 1
de 320 650 light tap {'x': 32, 'y': 474.828125, 'width': 196, 'height': 22, 'top': 474.828125, 'right': 228, 'bottom': 496.828125, 'left': 32} 34 495 pRouteHelp 1
de 320 650 light tap {'x': 32, 'y': 474.828125, 'width': 196, 'height': 22, 'top': 474.828125, 'right': 228, 'bottom': 496.828125, 'left': 32} 130 477 pRouteHelp 1
de 320 650 light tap {'x': 32, 'y': 475.4375, 'width': 196, 'height': 22, 'top': 475.4375, 'right': 228, 'bottom': 497.4375, 'left': 32} 130 486 pRouteHelp 1
de 320 650 light tap {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 130 494 pRouteHelp 1
de 320 650 light tap {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 476 pRouteHelp 1
de 320 650 light tap {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 485 pRouteHelp 1
de 320 650 light tap {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 494 pRouteHelp 1
de 320 650 light click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 34 476 pRouteHelp 1
de 320 650 light click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 34 485 pRouteHelp 1
de 320 650 light click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 34 494 pRouteHelp 1
de 320 650 light click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 130 476 pRouteHelp 1
de 320 650 light click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 130 485 pRouteHelp 1
de 320 650 light click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 130 494 pRouteHelp 1
de 320 650 light click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 476 pRouteHelp 1
de 320 650 light click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 485 pRouteHelp 1
de 320 650 light click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 494 pRouteHelp 1
de 320 650 dark tap {'x': 32, 'y': 474.828125, 'width': 196, 'height': 22, 'top': 474.828125, 'right': 228, 'bottom': 496.828125, 'left': 32} 34 477 pRouteHelp 1
de 320 650 dark tap {'x': 32, 'y': 474.828125, 'width': 196, 'height': 22, 'top': 474.828125, 'right': 228, 'bottom': 496.828125, 'left': 32} 34 486 pRouteHelp 1
de 320 650 dark tap {'x': 32, 'y': 474.828125, 'width': 196, 'height': 22, 'top': 474.828125, 'right': 228, 'bottom': 496.828125, 'left': 32} 34 495 pRouteHelp 1
de 320 650 dark tap {'x': 32, 'y': 474.828125, 'width': 196, 'height': 22, 'top': 474.828125, 'right': 228, 'bottom': 496.828125, 'left': 32} 130 477 pRouteHelp 1
de 320 650 dark tap {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 130 485 pRouteHelp 1
de 320 650 dark tap {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 130 494 pRouteHelp 1
de 320 650 dark tap {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 476 pRouteHelp 1
de 320 650 dark tap {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 485 pRouteHelp 1
de 320 650 dark tap {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 494 pRouteHelp 1
de 320 650 dark click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 34 476 pRouteHelp 1
de 320 650 dark click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 34 485 pRouteHelp 1
de 320 650 dark click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 34 494 pRouteHelp 1
de 320 650 dark click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 130 476 pRouteHelp 1
de 320 650 dark click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 130 485 pRouteHelp 1
de 320 650 dark click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 130 494 pRouteHelp 1
de 320 650 dark click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 476 pRouteHelp 1
de 320 650 dark click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 485 pRouteHelp 1
de 320 650 dark click {'x': 32, 'y': 474.4375, 'width': 196, 'height': 22, 'top': 474.4375, 'right': 228, 'bottom': 496.4375, 'left': 32} 226 494 pRouteHelp 1
de 768 1024 light tap {'x': 136, 'y': 883.5625, 'width': 196, 'height': 22, 'top': 883.5625, 'right': 332, 'bottom': 905.5625, 'left': 136} 138 886 pRouteHelp 1
de 768 1024 light tap {'x': 136, 'y': 848.5625, 'width': 196, 'height': 22, 'top': 848.5625, 'right': 332, 'bottom': 870.5625, 'left': 136} 138 860 pRouteHelp 1
de 768 1024 light tap {'x': 136, 'y': 848.5625, 'width': 196, 'height': 22, 'top': 848.5625, 'right': 332, 'bottom': 870.5625, 'left': 136} 138 869 pRouteHelp 1
de 768 1024 light tap {'x': 136, 'y': 848.5625, 'width': 196, 'height': 22, 'top': 848.5625, 'right': 332, 'bottom': 870.5625, 'left': 136} 234 851 pRouteHelp 1
de 768 1024 light tap {'x': 136, 'y': 850.171875, 'width': 196, 'height': 22, 'top': 850.171875, 'right': 332, 'bottom': 872.171875, 'left': 136} 234 861 pRouteHelp 1
de 768 1024 light tap {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 234 869 pRouteHelp 1
de 768 1024 light tap {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 851 pRouteHelp 1
de 768 1024 light tap {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 860 pRouteHelp 1
de 768 1024 light tap {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 869 pRouteHelp 1
de 768 1024 light click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 138 851 pRouteHelp 1
de 768 1024 light click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 138 860 pRouteHelp 1
de 768 1024 light click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 138 869 pRouteHelp 1
de 768 1024 light click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 234 851 pRouteHelp 1
de 768 1024 light click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 234 860 pRouteHelp 1
de 768 1024 light click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 234 869 pRouteHelp 1
de 768 1024 light click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 851 pRouteHelp 1
de 768 1024 light click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 860 pRouteHelp 1
de 768 1024 light click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 869 pRouteHelp 1
de 768 1024 dark tap {'x': 136, 'y': 883.5625, 'width': 196, 'height': 22, 'top': 883.5625, 'right': 332, 'bottom': 905.5625, 'left': 136} 138 886 pRouteHelp 1
de 768 1024 dark tap {'x': 136, 'y': 848.5625, 'width': 196, 'height': 22, 'top': 848.5625, 'right': 332, 'bottom': 870.5625, 'left': 136} 138 860 pRouteHelp 1
de 768 1024 dark tap {'x': 136, 'y': 848.5625, 'width': 196, 'height': 22, 'top': 848.5625, 'right': 332, 'bottom': 870.5625, 'left': 136} 138 869 pRouteHelp 1
de 768 1024 dark tap {'x': 136, 'y': 848.5625, 'width': 196, 'height': 22, 'top': 848.5625, 'right': 332, 'bottom': 870.5625, 'left': 136} 234 851 pRouteHelp 1
de 768 1024 dark tap {'x': 136, 'y': 848.5625, 'width': 196, 'height': 22, 'top': 848.5625, 'right': 332, 'bottom': 870.5625, 'left': 136} 234 860 pRouteHelp 1
de 768 1024 dark tap {'x': 136, 'y': 850.171875, 'width': 196, 'height': 22, 'top': 850.171875, 'right': 332, 'bottom': 872.171875, 'left': 136} 234 870 pRouteHelp 1
de 768 1024 dark tap {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 851 pRouteHelp 1
de 768 1024 dark tap {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 860 pRouteHelp 1
de 768 1024 dark tap {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 869 pRouteHelp 1
de 768 1024 dark click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 138 851 pRouteHelp 1
de 768 1024 dark click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 138 860 pRouteHelp 1
de 768 1024 dark click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 138 869 pRouteHelp 1
de 768 1024 dark click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 234 851 pRouteHelp 1
de 768 1024 dark click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 234 860 pRouteHelp 1
de 768 1024 dark click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 234 869 pRouteHelp 1
de 768 1024 dark click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 851 pRouteHelp 1
de 768 1024 dark click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 860 pRouteHelp 1
de 768 1024 dark click {'x': 136, 'y': 849.171875, 'width': 196, 'height': 22, 'top': 849.171875, 'right': 332, 'bottom': 871.171875, 'left': 136} 330 869 pRouteHelp 1
de 1024 768 light tap {'x': 571, 'y': 592.375, 'width': 196, 'height': 22, 'top': 592.375, 'right': 767, 'bottom': 614.375, 'left': 571} 573 594 pRouteHelp 1
de 1024 768 light tap {'x': 571, 'y': 592.375, 'width': 196, 'height': 22, 'top': 592.375, 'right': 767, 'bottom': 614.375, 'left': 571} 573 603 pRouteHelp 1
de 1024 768 light tap {'x': 571, 'y': 592.375, 'width': 196, 'height': 22, 'top': 592.375, 'right': 767, 'bottom': 614.375, 'left': 571} 573 612 pRouteHelp 1
de 1024 768 light tap {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 669 595 pRouteHelp 1
de 1024 768 light tap {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 669 604 pRouteHelp 1
de 1024 768 light tap {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 669 613 pRouteHelp 1
de 1024 768 light tap {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 595 pRouteHelp 1
de 1024 768 light tap {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 604 pRouteHelp 1
de 1024 768 light tap {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 613 pRouteHelp 1
de 1024 768 light click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 573 595 pRouteHelp 1
de 1024 768 light click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 573 604 pRouteHelp 1
de 1024 768 light click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 573 613 pRouteHelp 1
de 1024 768 light click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 669 595 pRouteHelp 1
de 1024 768 light click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 669 604 pRouteHelp 1
de 1024 768 light click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 669 613 pRouteHelp 1
de 1024 768 light click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 595 pRouteHelp 1
de 1024 768 light click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 604 pRouteHelp 1
de 1024 768 light click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 613 pRouteHelp 1
de 1024 768 dark tap {'x': 571, 'y': 592.375, 'width': 196, 'height': 22, 'top': 592.375, 'right': 767, 'bottom': 614.375, 'left': 571} 573 594 pRouteHelp 1
de 1024 768 dark tap {'x': 571, 'y': 592.375, 'width': 196, 'height': 22, 'top': 592.375, 'right': 767, 'bottom': 614.375, 'left': 571} 573 603 pRouteHelp 1
de 1024 768 dark tap {'x': 571, 'y': 592.375, 'width': 196, 'height': 22, 'top': 592.375, 'right': 767, 'bottom': 614.375, 'left': 571} 573 612 pRouteHelp 1
de 1024 768 dark tap {'x': 571, 'y': 592.375, 'width': 196, 'height': 22, 'top': 592.375, 'right': 767, 'bottom': 614.375, 'left': 571} 669 594 pRouteHelp 1
de 1024 768 dark tap {'x': 571, 'y': 592.375, 'width': 196, 'height': 22, 'top': 592.375, 'right': 767, 'bottom': 614.375, 'left': 571} 669 603 pRouteHelp 1
de 1024 768 dark tap {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 669 613 pRouteHelp 1
de 1024 768 dark tap {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 595 pRouteHelp 1
de 1024 768 dark tap {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 604 pRouteHelp 1
de 1024 768 dark tap {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 613 pRouteHelp 1
de 1024 768 dark click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 573 595 pRouteHelp 1
de 1024 768 dark click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 573 604 pRouteHelp 1
de 1024 768 dark click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 573 613 pRouteHelp 1
de 1024 768 dark click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 669 595 pRouteHelp 1
de 1024 768 dark click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 669 604 pRouteHelp 1
de 1024 768 dark click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 669 613 pRouteHelp 1
de 1024 768 dark click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 595 pRouteHelp 1
de 1024 768 dark click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 604 pRouteHelp 1
de 1024 768 dark click {'x': 571, 'y': 592.984375, 'width': 196, 'height': 22, 'top': 592.984375, 'right': 767, 'bottom': 614.984375, 'left': 571} 765 613 pRouteHelp 1
en 320 650 light tap {'x': 166, 'y': 451.640625, 'width': 103, 'height': 22, 'top': 451.640625, 'right': 269, 'bottom': 473.640625, 'left': 166} 168 454 pRouteHelp 1
en 320 650 light tap {'x': 166, 'y': 451.640625, 'width': 103, 'height': 22, 'top': 451.640625, 'right': 269, 'bottom': 473.640625, 'left': 166} 168 463 pRouteHelp 1
en 320 650 light tap {'x': 166, 'y': 451.640625, 'width': 103, 'height': 22, 'top': 451.640625, 'right': 269, 'bottom': 473.640625, 'left': 166} 168 472 pRouteHelp 1
en 320 650 light tap {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 218 453 pRouteHelp 1
en 320 650 light tap {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 218 462 pRouteHelp 1
en 320 650 light tap {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 218 471 pRouteHelp 1
en 320 650 light tap {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 453 pRouteHelp 1
en 320 650 light tap {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 462 pRouteHelp 1
en 320 650 light tap {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 471 pRouteHelp 1
en 320 650 light click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 168 453 pRouteHelp 1
en 320 650 light click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 168 462 pRouteHelp 1
en 320 650 light click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 168 471 pRouteHelp 1
en 320 650 light click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 218 453 pRouteHelp 1
en 320 650 light click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 218 462 pRouteHelp 1
en 320 650 light click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 218 471 pRouteHelp 1
en 320 650 light click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 453 pRouteHelp 1
en 320 650 light click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 462 pRouteHelp 1
en 320 650 light click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 471 pRouteHelp 1
en 320 650 dark tap {'x': 166, 'y': 451.640625, 'width': 103, 'height': 22, 'top': 451.640625, 'right': 269, 'bottom': 473.640625, 'left': 166} 168 454 pRouteHelp 1
en 320 650 dark tap {'x': 166, 'y': 451.640625, 'width': 103, 'height': 22, 'top': 451.640625, 'right': 269, 'bottom': 473.640625, 'left': 166} 168 463 pRouteHelp 1
en 320 650 dark tap {'x': 166, 'y': 451.640625, 'width': 103, 'height': 22, 'top': 451.640625, 'right': 269, 'bottom': 473.640625, 'left': 166} 168 472 pRouteHelp 1
en 320 650 dark tap {'x': 166, 'y': 451.640625, 'width': 103, 'height': 22, 'top': 451.640625, 'right': 269, 'bottom': 473.640625, 'left': 166} 218 454 pRouteHelp 1
en 320 650 dark tap {'x': 166, 'y': 452.25, 'width': 103, 'height': 22, 'top': 452.25, 'right': 269, 'bottom': 474.25, 'left': 166} 218 463 pRouteHelp 1
en 320 650 dark tap {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 218 471 pRouteHelp 1
en 320 650 dark tap {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 453 pRouteHelp 1
en 320 650 dark tap {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 462 pRouteHelp 1
en 320 650 dark tap {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 471 pRouteHelp 1
en 320 650 dark click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 168 453 pRouteHelp 1
en 320 650 dark click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 168 462 pRouteHelp 1
en 320 650 dark click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 168 471 pRouteHelp 1
en 320 650 dark click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 218 453 pRouteHelp 1
en 320 650 dark click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 218 462 pRouteHelp 1
en 320 650 dark click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 218 471 pRouteHelp 1
en 320 650 dark click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 453 pRouteHelp 1
en 320 650 dark click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 462 pRouteHelp 1
en 320 650 dark click {'x': 166, 'y': 451.25, 'width': 103, 'height': 22, 'top': 451.25, 'right': 269, 'bottom': 473.25, 'left': 166} 267 471 pRouteHelp 1
en 768 1024 light tap {'x': 518, 'y': 860.375, 'width': 103, 'height': 22, 'top': 860.375, 'right': 621, 'bottom': 882.375, 'left': 518} 520 862 pRouteHelp 1
en 768 1024 light tap {'x': 518, 'y': 825.375, 'width': 103, 'height': 22, 'top': 825.375, 'right': 621, 'bottom': 847.375, 'left': 518} 520 836 pRouteHelp 1
en 768 1024 light tap {'x': 518, 'y': 825.375, 'width': 103, 'height': 22, 'top': 825.375, 'right': 621, 'bottom': 847.375, 'left': 518} 520 845 pRouteHelp 1
en 768 1024 light tap {'x': 518, 'y': 825.375, 'width': 103, 'height': 22, 'top': 825.375, 'right': 621, 'bottom': 847.375, 'left': 518} 570 827 pRouteHelp 1
en 768 1024 light tap {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 570 837 pRouteHelp 1
en 768 1024 light tap {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 570 846 pRouteHelp 1
en 768 1024 light tap {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 828 pRouteHelp 1
en 768 1024 light tap {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 837 pRouteHelp 1
en 768 1024 light tap {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 846 pRouteHelp 1
en 768 1024 light click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 520 828 pRouteHelp 1
en 768 1024 light click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 520 837 pRouteHelp 1
en 768 1024 light click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 520 846 pRouteHelp 1
en 768 1024 light click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 570 828 pRouteHelp 1
en 768 1024 light click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 570 837 pRouteHelp 1
en 768 1024 light click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 570 846 pRouteHelp 1
en 768 1024 light click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 828 pRouteHelp 1
en 768 1024 light click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 837 pRouteHelp 1
en 768 1024 light click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 846 pRouteHelp 1
en 768 1024 dark tap {'x': 518, 'y': 860.375, 'width': 103, 'height': 22, 'top': 860.375, 'right': 621, 'bottom': 882.375, 'left': 518} 520 862 pRouteHelp 1
en 768 1024 dark tap {'x': 518, 'y': 825.375, 'width': 103, 'height': 22, 'top': 825.375, 'right': 621, 'bottom': 847.375, 'left': 518} 520 836 pRouteHelp 1
en 768 1024 dark tap {'x': 518, 'y': 825.375, 'width': 103, 'height': 22, 'top': 825.375, 'right': 621, 'bottom': 847.375, 'left': 518} 520 845 pRouteHelp 1
en 768 1024 dark tap {'x': 518, 'y': 825.375, 'width': 103, 'height': 22, 'top': 825.375, 'right': 621, 'bottom': 847.375, 'left': 518} 570 827 pRouteHelp 1
en 768 1024 dark tap {'x': 518, 'y': 826.984375, 'width': 103, 'height': 22, 'top': 826.984375, 'right': 621, 'bottom': 848.984375, 'left': 518} 570 838 pRouteHelp 1
en 768 1024 dark tap {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 570 846 pRouteHelp 1
en 768 1024 dark tap {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 828 pRouteHelp 1
en 768 1024 dark tap {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 837 pRouteHelp 1
en 768 1024 dark tap {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 846 pRouteHelp 1
en 768 1024 dark click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 520 828 pRouteHelp 1
en 768 1024 dark click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 520 837 pRouteHelp 1
en 768 1024 dark click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 520 846 pRouteHelp 1
en 768 1024 dark click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 570 828 pRouteHelp 1
en 768 1024 dark click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 570 837 pRouteHelp 1
en 768 1024 dark click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 570 846 pRouteHelp 1
en 768 1024 dark click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 828 pRouteHelp 1
en 768 1024 dark click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 837 pRouteHelp 1
en 768 1024 dark click {'x': 518, 'y': 825.984375, 'width': 103, 'height': 22, 'top': 825.984375, 'right': 621, 'bottom': 847.984375, 'left': 518} 619 846 pRouteHelp 1
en 1024 768 light tap {'x': 496, 'y': 592.375, 'width': 182, 'height': 22, 'top': 592.375, 'right': 678, 'bottom': 614.375, 'left': 496} 498 594 pRouteHelp 1
en 1024 768 light tap {'x': 496, 'y': 592.375, 'width': 182, 'height': 22, 'top': 592.375, 'right': 678, 'bottom': 614.375, 'left': 496} 498 603 pRouteHelp 1
en 1024 768 light tap {'x': 496, 'y': 592.375, 'width': 182, 'height': 22, 'top': 592.375, 'right': 678, 'bottom': 614.375, 'left': 496} 498 612 pRouteHelp 1
en 1024 768 light tap {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 587 595 pRouteHelp 1
en 1024 768 light tap {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 587 604 pRouteHelp 1
en 1024 768 light tap {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 587 613 pRouteHelp 1
en 1024 768 light tap {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 595 pRouteHelp 1
en 1024 768 light tap {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 604 pRouteHelp 1
en 1024 768 light tap {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 613 pRouteHelp 1
en 1024 768 light click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 498 595 pRouteHelp 1
en 1024 768 light click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 498 604 pRouteHelp 1
en 1024 768 light click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 498 613 pRouteHelp 1
en 1024 768 light click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 587 595 pRouteHelp 1
en 1024 768 light click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 587 604 pRouteHelp 1
en 1024 768 light click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 587 613 pRouteHelp 1
en 1024 768 light click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 595 pRouteHelp 1
en 1024 768 light click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 604 pRouteHelp 1
en 1024 768 light click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 613 pRouteHelp 1
en 1024 768 dark tap {'x': 496, 'y': 592.375, 'width': 182, 'height': 22, 'top': 592.375, 'right': 678, 'bottom': 614.375, 'left': 496} 498 594 pRouteHelp 1
en 1024 768 dark tap {'x': 496, 'y': 592.375, 'width': 182, 'height': 22, 'top': 592.375, 'right': 678, 'bottom': 614.375, 'left': 496} 498 603 pRouteHelp 1
en 1024 768 dark tap {'x': 496, 'y': 592.375, 'width': 182, 'height': 22, 'top': 592.375, 'right': 678, 'bottom': 614.375, 'left': 496} 498 612 pRouteHelp 1
en 1024 768 dark tap {'x': 496, 'y': 592.375, 'width': 182, 'height': 22, 'top': 592.375, 'right': 678, 'bottom': 614.375, 'left': 496} 587 594 pRouteHelp 1
en 1024 768 dark tap {'x': 496, 'y': 592.375, 'width': 182, 'height': 22, 'top': 592.375, 'right': 678, 'bottom': 614.375, 'left': 496} 587 603 pRouteHelp 1
en 1024 768 dark tap {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 587 613 pRouteHelp 1
en 1024 768 dark tap {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 595 pRouteHelp 1
en 1024 768 dark tap {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 604 pRouteHelp 1
en 1024 768 dark tap {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 613 pRouteHelp 1
en 1024 768 dark click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 498 595 pRouteHelp 1
en 1024 768 dark click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 498 604 pRouteHelp 1
en 1024 768 dark click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 498 613 pRouteHelp 1
en 1024 768 dark click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 587 595 pRouteHelp 1
en 1024 768 dark click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 587 604 pRouteHelp 1
en 1024 768 dark click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 587 613 pRouteHelp 1
en 1024 768 dark click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 595 pRouteHelp 1
en 1024 768 dark click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 604 pRouteHelp 1
en 1024 768 dark click {'x': 496, 'y': 592.984375, 'width': 182, 'height': 22, 'top': 592.984375, 'right': 678, 'bottom': 614.984375, 'left': 496} 676 613 pRouteHelp 1

~~~~

### nova/taps.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const evUebRemapCandidates=()=>[];const schoolEvaluationNeedsPractice=()=>false;const schoolStandardInfo=()=>null;const schoolEvaluationStandards=()=>[];const SCHOOL_EVALUATION_TARGETS={},SCHOOL_EVALUATION_CRITERIA_MAX=10;function visibleKids(users){return users.slice(1).filter(u=>!u.blocked)} function isParentOf(){return true} function activeGrantFor(){return null}
const SCI=new Proxy(()=>[],{get:()=>[]});
const createRoundingQuestions=new Proxy(()=>[],{get:()=>[]});
const createNumberQuestions=new Proxy(()=>[],{get:()=>[]});
const createLanguageQuestions=new Proxy(()=>[],{get:()=>[]});
const OREO_MC=new Proxy(()=>[],{get:()=>[]});
const OPFACT=new Proxy(()=>[],{get:()=>[]});
const INFER=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC_EXPLAIN=new Proxy(()=>[],{get:()=>[]});
const HYPO=new Proxy(()=>[],{get:()=>[]});
const schoolStandardsByQuest=new Proxy(()=>[],{get:()=>[]});
const KNOWLEDGE_LIMITS=new Proxy(()=>[],{get:()=>[]});
const meetsYearLevel=new Proxy(()=>[],{get:()=>[]});
const createNeulandFoundation=new Proxy(()=>[],{get:()=>[]});
const createTodayRound=new Proxy(()=>[],{get:()=>[]});
const ohneDoppelte=new Proxy(()=>[],{get:()=>[]});
const createStarRewards=new Proxy(()=>[],{get:()=>[]});
const createKnowledgeTree=new Proxy(()=>[],{get:()=>[]});
const createContentFeedbackUI=new Proxy(()=>[],{get:()=>[]});
const JOKE_LIST=new Proxy(()=>[],{get:()=>[]});
const STORY_LIST=new Proxy(()=>[],{get:()=>[]});
const DAILY_WORD_DATA=new Proxy(()=>[],{get:()=>[]});
const createDailyContentUI=new Proxy(()=>[],{get:()=>[]});
const GAP_TEXT={de:{help:{text:""}},en:{help:{text:""}}};
const PARENT_PRACTICE_NAME=[];
const SCHOOL_STANDARD_CATALOG=new Proxy(()=>[],{get:()=>[]});
const PT=new Proxy(()=>[],{get:()=>[]});
const readingState=()=>null;
const unreadSyncRejections=new Proxy(()=>[],{get:()=>[]});
const currentSyncRejections=new Proxy(()=>[],{get:()=>[]});
const BQ_SUPPORT_EMAIL="test@example.invalid";
const syncRejectionDetails=new Proxy(()=>[],{get:()=>[]});
const expireGrants=new Proxy(()=>[],{get:()=>[]});
function normAccounts(){return {users:[{id:'p',role:'parent',user:'Parent'},{id:'missing',user:'TestKid',role:'student'}]}}
"""
setup="""
parentHomeHTML=()=>"<section>Fixture: overview</section>";
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
}
"""
html=src.replace('/*BQ_MODULE*/',fixture).replace('const hot=window.claude',setup+'return;const hot=window.claude').replace('myKidsFixture=true;', '')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BQ_CHROMIUM'))
 print('Chromium',b.version)
 errors=[]; total=0
 def check(label,ok,details=''):
  global total
  total+=1
  if not ok: errors.append((lang,label,details));print('FAIL',lang,label,details)
 def start(hash,n=0):
  p.evaluate('go',[hash,lang,n])
 def active():
  return p.evaluate("document.activeElement.id||document.activeElement.tagName")
 def issue(code):
  el=p.locator('[data-issue="'+code+'"][open]>summary')
  return el.count()==1 and el.is_visible() and code in el.inner_text() and el.evaluate('e=>e===document.activeElement&&e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight')
 import itertools,json
 for lang,w,h,theme in itertools.product(['de','en'],[320,768,1024],[650,768,1024],['light','dark']):
  if (w,h) not in [(320,650),(768,1024),(1024,768)]: continue
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=True,color_scheme=theme)
  p.set_default_timeout(1200)
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.fulfill(body=Path('b.css').read_text(),content_type='text/css') if r.request.url.endswith('bausteine.css') else r.abort())
  p.goto('https://localhost/')
  p.evaluate('async()=>{await document.fonts.ready}')
  for method,x,y in itertools.product(['tap','click'],[0,.5,1],[0,.5,1]):
   start('#eltern?kind=missing',2)
   link=p.locator('#pRouteHelp')
   r=link.evaluate('e=>[...e.getClientRects()].sort((a,b)=>b.width-a.width)[0].toJSON()')
   a,bx=[round(r[k]+2+(r[j]-4)*v) for (k,j,v) in [('x','width',x),('y','height',y)]]
   hit=p.evaluate('([x,y])=>document.elementFromPoint(x,y).id',[a,bx])
   (p.touchscreen.tap if method=='tap' else p.mouse.click)(a,bx)
   print(lang,w,h,theme,method,r,a,bx,hit,p.locator('[data-issue="BQ-2004"][open]').count())
  p.close()

~~~~
