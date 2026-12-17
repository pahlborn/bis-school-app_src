# BQ-F017-A R01 · Sentinel · Browserprüfung vom 17.12.2026

**PASS für den geprüften F01-Umfang auf A3 und I3.** Die Aufgaben-Vorschau springt weiterhin an den Seitenanfang. Die Messung dieses Vorbefunds bleibt als eigene Abweichung sichtbar. Die Rohprozesse `all` und `preview` liefern deshalb Exit 1. Diese Prüfungen betreffen die Elternnavigation in Chromium, keine Veröffentlichung oder Gerätefreigabe.

## Abschluss am Produktstand A3 und an der lokalen Kombination I3

[Messwerte, Bildprüfsummen und Abweichungen](abschluss.json) · [Produktcommit](https://github.com/pahlborn/bis-school-app_src/commit/f89a64c42df6d78e5737adc58d6e224df02268d5)

| Stand | Ausgangspunkt | SHA-256 der geprüften `index.html` |
|---|---|---|
| A3 | `f89a64c4` | `800f314845bde9ca2223313f48ec832d7b55f056f5e9a82248737e243cd1ce29` |
| I3 | #462 `0424d0ea` mit A3 | `16d56549bd15d9752be5426b74ca1a1199ef913a4cdc4804f12399d3a84880d6` |

Gegenüber A2 bzw. I2 betrifft der einzige geänderte Abschnitt die Sichtbarkeit der Themenmeldung bei fehlendem Recht `learning`. Für diesen Rechtefall gilt der gesonderte Argus-Nachweis. Sentinel hat die Elternansicht unabhängig unter beiden neuen Prüfsummen erneut im Browser geprüft. Je Stand bestanden 264/264 F01-Prüfungen im Hauptlauf, 52/52 Tastatur- und Accessibility-Prüfungen, 30/30 Geometrieprüfungen und 6/6 Pfeilprüfungen. Der Hauptlauf enthält weiterhin zwei fehlgeschlagene Messungen der gesonderten Aufgaben-Vorschau. Der isolierte Vorschauablauf wurde zuletzt an A2 und I2 geprüft.

Bei A3 wurde während des ersten Tastaturlaufs der bereits geprüfte Produktinhalt als `f89a64c4` gespeichert. Die abschließende Git-Statuskontrolle meldete deshalb eine Änderung. Die 52 Beobachtungen stimmten mit A2 überein. Die Wiederholung am sauberen Commit endete mit Exit 0 und denselben Ergebnissen.


Alle 24 PNG-Paare stimmen bytegenau mit A2 bzw. I2 überein. Das gilt auch für alle Messwerte der Haupt-, Tastatur- und Pfeilläufe. In vier Geometriemessungen von A3 nach Wechsel von 320 auf 1280 px verschob sich die absolute vertikale Position im Fenster um 59 bzw. 60 px. Die Mittelpunkte von Titel und Pfeil blieben identisch, ohne Änderung an Abständen oder Überlauf. Die übrigen Messwerte blieben gleich.

## Vorprüfung und erste Nachprüfung

PI 03 · BQ-PI03-E02 · Ziel R01 unverändert · F01 · US01 R02 und US02 R01 · ATLAS-EL R03 · [Auftrag mit Originalquellen](https://github.com/pahlborn/bis-school-app_src/issues/467).

| Stand | Ausgangspunkt | SHA-256 der geprüften `index.html` |
|---|---|---|
| B0 · vorher | `793b95c5` | `c8aa775b87de281b4a584f64d2bc75efa38d0f174fe74c3c1236173577d39ba8` |
| A1 · erste Fassung | B0 | `3a9d530dbc2da354d71cab580d67f8dd2adbb2c6d6dee9c4899bbcc1718463cd` |
| I1 · erste lokale Kombination | #462 `0424d0ea` | `e608ddeea13f5e9c93c7f2bc657c402ed28120cfdc452e812c5c39c76e1427da` |
| A2 · Nachprüfung | B0 | `53c794e534b22ff17dc07ac03e78c24d2abf87e236833755c59d06162960a4f0` |
| I2 · Nachprüfung lokal | #462 `0424d0ea` | `42ac90cb1d5c4a206c173f48de9a032d8845b305f79042effcd5fd8c42386696` |

## Ablauf und Befunde

Lokaler Testserver mit den Kontenhelfern des Projekts, zwei berechtigte synthetische Kinder, ein nicht zugeordnetes Kind. Die Anmeldung lief über die Bedienoberfläche. Lern- und Sperrdaten stammen aus synthetischen Kontenspeichern. Das Testszenario setzt die Browserzeit auf den 13.12.2026. Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37, 390 × 850 DE hell und 1280 × 910 US dunkel, zusätzlich 320 px und 150 % Root-Schrift. Browserkontexte und Server wurden nach Abschluss geschlossen. Keine externen Konten oder Instanzen.

| Prüfung | B0 | A1 und I1 je | A2 und I2 je |
|---|---:|---:|---:|
| `all` · F01 inkl. Bedienung und Rückwege | 234/264 | 259/264 | 264/264 |
| `semantics` · reine Tastatur, Chromium Accessibility Tree | 38/52 | 52/52 | 52/52 |
| `geometry` · Titelpfeil und Markierungen | 2/30 | 30/30 | 30/30 |
| `arrows` · Anzahl und Richtung der Themenpfeile | 6/6 | 2/6 | 6/6 |
| Vorschau außerhalb F01 in `all` | 0/2 | 0/2 | 0/2 |
| Vorschau isoliert in `preview` | 0/4 | 0/4 | 0/4 |

Werte sind bestandene Einzelprüfungen einschließlich technischer Kontrollen je Lauf. Die isolierte Vorschau zählt zusätzlich zwei bestandene Browserfehlerkontrollen. Die Prüfungen überschneiden sich, daher keine Gesamtsumme unabhängiger Fälle.

- **US01 Z01/S01, Z02/S02.** Einzahl und Zweck, Legende und die Abfolge M/E/RS/C/– waren in B0 lückenhaft. Im Kandidaten nennt der zugängliche Name Thema, Quelle und Einstufung. Der Test umfasst fünf reguläre Fachwege sowie beide zusätzlichen Zugänge. Zehn freigegebene Maths-Quests mit RS bleiben bei 320 px und 150 % lesbar.
- **US01 Z03/S03, Z04/S04.** Enter auf Maths, Tab durch fünf Themen und per Umschalt-Tab zurück. Der Fokus kehrt zur Ausgangskachel zurück. DE und US geprüft. Für die elf Referenzzustände, Bewertungsgrenzen und den Abgleich von FAQ und Handbuch gelten die gesonderten Nachweise von Atlas, Nova, Argus und LEXA.
- **US02 Z01/S01.** Eine Zeile pro Thema, keine zweite Aktion. Berührung links, mittig und rechts öffnet und schließt. In A1 und I1 lagen ein SVG und ein CSS-Pfeil übereinander. Der zusätzliche Prüflauf fand in B0 genau einen Pfeil, in A1 und I1 zwei und in A2 und I2 wieder genau einen. Geschlossen rechts, geöffnet unten.
- **US02 Z02/S02.** Eingabetaste und Leertaste verändern den Aufklappzustand und halten Position und Fokus. Die Karte folgt unmittelbar, das nächste Thema darunter. Der Positionsvergleich beim Auf- und Zuklappen erlaubt weniger als zwei CSS-Pixel Abweichung.
- **US02 Z03/S03.** Sieben Zugänge, insgesamt 24 verschiedene Themen über beide Kinder, Sperrfall 0/2, unberechtigter Kind-Link mit Rückweg, Kindwechsel, stabile lokale Lern- und Sperrdaten. Beim Rückweg aus allen sieben Bereichen blieb in B0 der Fokus auf BODY. A2 und I2 stellen die Ausgangskachel bzw. den Zusatzlink wieder her. In A1 und I1 lag der obere Rand nach fünf Direktzügen um 0,22 bis 0,41 CSS-Pixel über dem sichtbaren Bereich. A2 und I2 zeigen die Zielzeile vollständig mit Fokus. Beim Rückweg zur fremden Karte „Auf einen Blick“ stimmt der Bildausschnitt. Wie in B0 liegt der Fokus dort auf BODY.

**Ausnahme der Aufgaben-Vorschau.** Maths → Time & Numbers → Aufgaben ansehen → Browser-Zurück oder Beenden. Die Quest bleibt offen, aber der Scrollstand fällt auf 0 und der Fokus auf BODY. Das war bereits auf B0 so. Die Vorschau gehört nicht zur F01-Themenzeile. Dieser Vorbefund bleibt für Atlas0-BQ separat ausgewiesen.

**Prüfhistorie.** Ein erster Kurzlauf in B0 ergab 18/34. Ein früher Versuch der zusätzlichen Tastaturprüfung war wegen eines lokalen Variablennamens im Prüfskript ungültig. Der korrigierte Lauf ergab 38/52. Bei A1 änderte sich während `all` parallel `tests/ui-011-inversen.mjs`. Die nachgeschaltete Statusprüfung meldete das, die Produktdatei behielt dieselbe Prüfsumme. Die ersten Stände und die Nachprüfung sind getrennt erfasst.

## Belege und Wiederholung

[Erstbefunde bis A2 und I2](laeufe.json) · [Einzelbeobachtungen der Nachprüfung](nachpruefung.json) · [Prüfskript](sentinel.mjs)

| Bereich | Vorher | Nachher |
|---|---|---|
| Fächer | [B0](vorher-subjects.png) | [A2](nachher-subjects.png) |
| Thema | [B0](vorher-expanded.png) | [A2](nachher-expanded.png) |
| Doppelpfeil | [A1](pfeil-erstbefund.png) | [A2](pfeil-nachpruefung.png) |

[Zehn RS bei 320 px](zehn-rs.png) · [Lokale Kombination US dunkel](integration-us.png)

Das Skript verwendet pro Aufruf einen neuen Ausgabeordner. Dieses Beispiel startet im archivierten Sentinel-Verzeichnis eines Checkouts mit installiertem Playwright und Chromium. Es prüft die A3-Datei.

```sh
AUSGABE=$(mktemp -d)
node sentinel.mjs "$(git rev-parse --show-toplevel)" 800f314845bde9ca2223313f48ec832d7b55f056f5e9a82248737e243cd1ce29 "$AUSGABE/all" all
```

Für weitere Läufe `all` durch `semantics`, `geometry`, `arrows`, `preview` oder den frühen Kurzlauf `quick` ersetzen. Jeweils die passende Prüfsumme und einen unbenutzten Ausgabeordner wählen. Die Auswertung nennt im Feld `scope` die F01-Beobachtungen und die gesonderten Vorschauwerte. A1 und I1 liefen mit einzelnen Skripten. Für die Nachprüfung wurden deren identische Messbedingungen in einem Skript gebündelt. Die UTC-Zeiten stammen aus der lokalen Laufzeit. Echte Mobilgeräte, Safari und Vorlesesoftware wurden nicht geprüft.
