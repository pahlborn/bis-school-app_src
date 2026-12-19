# BQ:456:D-06 R01 · Meldungen und Lösungen

PI 07 · BQ-PI07-E01 · [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7849572043) · [Umsetzung #493](https://github.com/pahlborn/bis-school-app_src/pull/493) · [Register R05](https://github.com/pahlborn/bis-school-app_src/blob/ac53798775a3da81b6dde56215d41faeab4404a0/docs/kompetenzen/REGISTER.md)

Eltern erkennen, warum eine Ansicht nicht geöffnet werden kann, gelangen ohne Berechtigung für die ursprüngliche Ansicht zur richtigen Hilfe und entscheiden selbst über den nächsten Schritt. Bestehende Navigation und lokale Zugriffsprüfungen bleiben maßgeblich. Eine erneute Prüfung wertet den aktuell vorliegenden Stand aus. Sie löst keine Freigabe und keinen erzwungenen Serverabgleich aus.

## Stand und Rücksetzung

Basis und Rücksetzpunkt #492 bei f12f53c5f8c950f94196edbdff2444e2b3e5b872. Eigener Zweig, keine Datenmigration. Für die Rücksetzung #493 zurückstellen. SHA-256 der geprüften index.html bei 5e007456e87db74130e288a910829329adc0fc40 ist 31df56faf593d2d4440c3b7846f8271f8cf7633cf229a16043e94641b37eca0c. Änderungen danach betreffen Nachweise und Tests.

## Zuordnung

| ID | Auslöser | Grenze und Gegenprobe |
|---|---|---|
| BQ-2002 | Unbekannter Elternpfad, leerer oder mehrfacher Parameter kind | Eine nicht zuordenbare einzelne ID allein beweist keinen ungültigen Link. |
| BQ-2003 | Kein Zugriff und lokaler Nachweis einer abgelaufenen oder widerrufenen Freigabe für diese Person | Andere Empfänger, ungültige Datumsangaben und künftige Widerrufe reichen nicht aus. Bei fehlender Berechtigung neutraler Text ohne Vornamen. |
| BQ-2004 | Erlaubter Zugriff, Lernstand lokal nicht verfügbar | Eigene Hilfe statt früherem Fehlziel BQ-3002. Vorname nur bei aktueller Zuordnung. |
| BQ-2005 | Im lokalen Verlauf zu dieser Person gespeicherter Nachweis einer erfolgreichen Entfernung aus der Familie | Keine Ableitung allein aus leerer Liste. Nach Sitzungswechsel ohne Beleg BQ-2007. |
| BQ-2006 | Vorschau nicht mehr möglich, soweit keine spezifischere Ursache belegt ist | Kein Rückschluss auf Widerruf allein aus der Vorschau. |
| BQ-2007 | Keine verlässlich bestimmbare Ursache | Keine Aussage über Löschung. Erneute Prüfung und erreichbare Hilfe. |

## Beteiligung und Gegenproben

- Lokale Instanz Atlas1-BQ mit BQ-Codex und Architektur, separate Katalogbearbeitung mit LEXA-Parents. Eigene Implementierung ohne Selbstabnahme. Atlas0-BQ hat die Änderungen zusammengeführt und letzte Grenzfälle korrigiert.
- Nova QP02 mit Spezifikation hat den Styleguide-Entwurf erstellt und geprüft. R07.30 bei bab4dd58e0b95371cc9b6c62252e0dc566e3abb7, SHA-256 84ed10ceea5298e10aa3d704bbf97ec29488ba109be759a1d094bdf0abe00a12. Den beiliegenden Patch auf dieser Fassung mit git apply anwenden. Ergebnis 22b117e6ce83564f868f128b77ccf75d9135eaef7b386efb8e012e44c90b18a4. Seite 19 und Seite 3, 24/24 Wege mit 360 und 1280 px in DE und US per Touch und Enter samt Rückweg. Der Hauptstand des Styleguides ist separat zu integrieren.
- Unbeteiligte LEXA QP03 R02 hat unklare Aktionen und Annahmen bei 2004–2006 beanstandet. Die Texte wurden präzisiert. Argus QP04 prüfte Namensschutz, Entwurfswechsel und Nachweisgrenzen. Im ersten Stand waren ungültige Datumsangaben, spätere Widerrufe und ein erneuter Klick auf denselben Namen problematisch. Kontrollen für nachgewiesenen Zugriff, gültige Angaben und Entwurfsschutz ergänzt.
- Sentinel QP01 mit BQ-Test prüfte unabhängig in Chromium 143 mit synthetischen Konten, DE/US, 390/820 px. Auf der Basis 66 von 68 erreichbaren Prüfungen fehlgeschlagen, darunter unsichtbare IDs, falsches Hilfethema und fehlender Fokus. Im Zwischenstand führte ein Direktlink ohne Verlauf beim Rückweg zum ersten verfügbaren Lernstand. Korrektur und Gegenprobe am Endstand bestanden. 132/132 Prüfungen einschließlich Hilfe, Rückweg, Fokus, erneuter Prüfung und 0/1/2 Alternativen. Auch nach Entzug vor dem Klick kein Wechsel. Die Tests verwenden isolierte Modulattrappen und einen Platzhalter für den inneren Inhalt der Zielübersicht.
- Reproduktion ab Projektwurzel mit Python Playwright und Chromium über `python docs/pruefung/456/D06/browser.py index.html`. Optional BQ_CHROMIUM mit einem Browserpfad setzen. Zwei isolierte Tests mit `node --test tests/module/d06.test.mjs` bestanden. Bestehende Produkttests für die beauftragte sichtbare ID, 13 statt sieben Katalogeinträge und das Hilfethema BQ-2004 angepasst.
- Offen bleiben der vollständige Projekttest, reale Kontotrennung für BQ-2005 (Zuordnungslogik isoliert und Katalogziel im Browser geprüft), echter Geräteabgleich, Safari, VoiceOver und die unabhängige Gesamtabnahme. Kein Start von #483, keine Veröffentlichung.
