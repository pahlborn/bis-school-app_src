# K01 · Übungsstand und Elternhilfe gemeinsam prüfen

18.12.2026 · Atlas1-BQ → Atlas0-BQ · [#477 U01](https://github.com/pahlborn/bis-school-app_src/issues/477) · [Entwurf #478](https://github.com/pahlborn/bis-school-app_src/pull/478) · [Arbeitsregister](Register.md) · [Prüfwege](Pruefung.md) · [Prüfsummen](SHA256SUMS)

**Zur unabhängigen Gesamtabnahme mit Hinweisen.** Beide Rubriken können gleichzeitig geöffnet bleiben. Der Übungsstand zeigt die Zahl der vorgemerkten Aufgaben des Themas. Die Elternhilfe enthält höchstens zwei belegte Beispiele. Bei fehlender eindeutiger Zuordnung bleibt sie allgemein. „In Entwicklung“ oder „In development“ ist auch bei geschlossener Hilfe sichtbar. F-019 bleibt erhalten. Der gemeinsame Stand enthält keine Änderungen an Wiederholung, Lernlogik, Aufgaben, Bewertung, Datenmodell, Rollenrechten oder Kinderansicht gegenüber dem bisherigen #478.

![Eine offene Wiederholung in Deutsch. Gegenüberstellung von Übungsstand und geöffneter Hilfe](nova/D1-390-de-light-100.png)

[Uhr mit Antwort und Lösung](nova/C1-390-de-dark-100.png) · [Drei offen, zwei Beispiele](nova/D3-1280-en-dark-100.png) · [Allgemeine Hilfe](nova/X1-390-en-dark-100.png) · [Schmale Stellenwerttafel](nova/04.1-Bestand.png)

## Herkunft und Reichweite

| Stand | Rolle im gemeinsamen Nachweis |
|---|---|
| [#475](https://github.com/pahlborn/bis-school-app_src/tree/3967a661cf022ccc6b5e02f78a620fac4f1bfd63) | Gemeinsame Basis `3967a661cf022ccc6b5e02f78a620fac4f1bfd63` mit F-017 und F-018 einschließlich N01. #475 bleibt unverändert. |
| [#478 vor K01](https://github.com/pahlborn/bis-school-app_src/tree/282e0082fd0ab9bcaf782610d32a7aa04af31bcb) | `282e0082fd0ab9bcaf782610d32a7aa04af31bcb`. F-019 A01 und F-020 Z01, gesicherter Ausgangsstand und Rücksetzpunkt. |
| [#479 R01](https://github.com/pahlborn/bis-school-app_src/tree/4421d18c80e2c9c9aa6d558b1cf4a50b2b16ec6f) | `4421d18c80e2c9c9aa6d558b1cf4a50b2b16ec6f`. [Atlas1-D hat diesen Stand mit Hinweisen abgenommen](https://github.com/pahlborn/bis-school-app_src/issues/474#issuecomment-7837579896). Die 18 Haupt- und 49 Bildprüfsummen wurden auf diesem Einzelstand bestätigt. |
| [Gemeinsamer Stand](https://github.com/pahlborn/bis-school-app_src/commit/594d8b75a77bbb8c13b5beb51f081e9bdad9e375) | `594d8b75a77bbb8c13b5beb51f081e9bdad9e375` hat genau diese beiden Elterncommits. [Produktvergleich](https://github.com/pahlborn/bis-school-app_src/compare/282e0082fd0ab9bcaf782610d32a7aa04af31bcb...594d8b75a77bbb8c13b5beb51f081e9bdad9e375). Ausschließlich `index.html` ändert das Produkt. SHA-256 `4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2`. |
| [Gemeinsamer Browsertest](https://github.com/pahlborn/bis-school-app_src/commit/d098bd8787895fee972c96932673909758cddba6) | `d098bd8787895fee972c96932673909758cddba6` ergänzt die dauerhafte Prüfung in `tests/stand7-c.test.mjs`. Die App bleibt bytegleich. Die nachfolgende Beilage ändert ausschließlich die Dokumentation. Der endgültige PR-Stand und die CI-Protokolle stehen in [#477](https://github.com/pahlborn/bis-school-app_src/issues/477). |

Die beiden offenen Entwürfe haben dieselbe Basis. Der abgenommene Worker-Commit ist nun im Verlauf von #478 enthalten. Eine zweite Übernahme in den gemeinsamen Stand wäre doppelt. Keine Änderung an #479. Reihenfolge zur Entscheidung durch Atlas0-BQ ist #475 vor #478. Kein eigenständiger Merge nach main, keine Veröffentlichung auf TEST oder LIVE.

## PI 03 · BQ-PI03-E03 · 03.03 · 03-B

**Z01/S01 · F-018-US02 und F-020.** Mit 0/1/2/3 offenen Wiederholungen, anderem Thema, fehlender Antwort, geändertem Aufgabentext oder fehlendem Protokoll bleibt die Zahl wie bisher. Bei null fehlt die Zeile. Keine Aufgabe, erste Antwort, Lösung oder doppelte Liste in den Details. [Sentinel](sentinel/QA-Bericht.md) vergleicht 136 Ansichten, darunter 128 mit Detailblock und 120 mit Zählzeile. Alle 24 Rückwege stellen Fokus und Position bei 0 px Abweichung wieder her. Auch Wechsel, Vorschau, Widerruf, Ablauf und direkte Zugriffe sind geprüft.

**Z02/S02 · F-018-US03, BQ-ÜH-001 und F-020.** Nur die Hilfe enthält konkrete Wiederholungen. Bei mehr als zwei geeigneten Einträgen bleiben die beiden jüngsten. Die 136 Ansichten zeigen 72 allgemeine, 32 einfache und 32 doppelte Hilfen. [LEXA](lexa/LEXA.md) bestätigt 78 Dreifachvergleiche einschließlich zugänglicher Namen. [Nova](nova/Bericht.md) vergleicht 352 Ansichten mit beiden Rubriken offen, 320/390/820/1280 px, 100/150 %, hell/dunkel und DE/US. Die Hilfe entspricht #479 und der übrige Karteninhalt nach Normalisierung #478. Beide Referenzen R07.25 und R07.13 stimmen in 160 Mess- und Textvergleichen überein. Kein Anspruch auf Pixelgleichheit. 18 px Abstand zur Folgerubrik.

**Fachliche Reichweite.** [Matrix](../474/R01/matrix.csv) · [R01-Export](../474/R01/anzeigen.json) · [K01-Export](atlas/anzeigen.json.gz). 24 Quests, 74/74 Fälle pro Sprache, 112 Ausgangseingaben plus jeweils 96 weitere IDs. 416 von 416 Datensätzen stimmen in allen Feldern überein. 412 konkrete Hilfen entsprechen R02 wörtlich. Vier bleiben allgemein, je Sprache 02.1 ohne Zeitanker und 22.4 ohne gesicherten Gegenstand. Pro Sprache sind 110 von 112 Absätzen positiv belegt. Bei 16.2 wird 16.1 verwendet, für 22.4 fehlt ein geeigneter positiver Originalfall. 16 Absätze sind nur einmal positiv belegt. Keine Hochrechnung auf alle Generatorwerte. [Argus](argus/Argus.md) prüfte Zuordnung und Grenzen unabhängig.

| Nacharbeit | Gegenprobe im gemeinsamen Stand |
|---|---|
| 08.1 · Welche Antwort gehört zur aktuellen Vormerkung? | 89 statt 90 bleibt nach Lösung im selben Versuch. Lösung vor einem neuen eigenen Versuch entfernt die alte 89. Die neue 87 ist belegt, nach richtiger 90 bleibt keine alte Antwort. Nach Verdrängung eines nicht mehr eindeutig zuordenbaren Blattes können gültige ältere Beispiele desselben Themas vorsorglich entfallen. Neuere Antworten und andere Themen bleiben erhalten. |
| 16.2 · Welche Aufteilung passt? | Für 1.000 km ergeben die Alternativen 900, 1.100 und 1.000. Die Summenhilfe 16.1 passt in Verbindung mit „andere“ bzw. „another“ in der sichtbaren Aufgabe. 600 km als Gegenprobe. [Unbeteiligte Leseprobe mit 800 km](Register.md). Die Summe allein schließt die alte Aufteilung nicht aus. |
| 22.4 und 02.1 · Was ist wirklich belegt? | Ohne Sachbezug keine behaupteten Aufkleber. Ohne eindeutige Tageshälfte, etwa beim Aufwachen um 6:50, allgemeine Hilfe. Acht positive Zeitkontexte bleiben erhalten. Frühstück und Dinner sind kulturell übliche Anhaltspunkte. |

## U01 · Gemeinsame Regression

Die [bisherige Zuordnung der Einzelentscheidungen](../2026-12-17-u01/README.md) und die dortigen Vorher-Bilder bleiben erhalten. Deren offene Punkte zu F-019 und K01 werden durch diese Rückgabe aktualisiert. Die [neue Messreihe](atlas/bild/vergleich.txt) umfasst 672 Ansichten und 64 zusätzliche Fälle von Karte 1. Bei 352 Übungsansichten gegenüber dem direkten Vorgänger ändert sich 198-mal die Höhe durch die neue Kennzeichnung im Hilfetitel. Eine isolierte Gegenprobe allein mit der alten geschlossenen Überschrift stellt sämtliche Messwerte wieder her. Die Statusanzeige ist im Produkt unverändert vorhanden.

| Kapitel | Beobachtung und Bildbeleg am gemeinsamen Stand |
|---|---|
| PI 08 E01 · F-014-US01 R04 | Bestätigter [Zeitpunkt](atlas/bild/U01/F014-normal-390-de-light-100.png), [laufender Abgleich](atlas/bild/U01/F014-loading-320-en-dark-150.png) und [Fehler](atlas/bild/U01/F014-error-320-de-light-150.png) bleiben unterscheidbar. 96 Messungen. |
| PI 03 · Karte 1 · #457/#461 | [Übersicht](atlas/bild/U01/K1-Start-390-de-light-100.png) und [sichere Themen](atlas/bild/Karte1/U01/K1-Sicher-390-de-light-100.png). 32 und 64 Messungen unverändert, Kindwechsel und Rückkehr geprüft. |
| PI 03 E03 · F-017 RA5 und F-018-US01 Z06-A1–A4 | Berechtigung und Direktweg, Widerruf, 21/22 Tage, Herkunft und erste Daten erhalten. F-019 mit 320 identischen Mess- und Textfällen gegen [A01](../2026-12-17-f019/README.md), 54 zugänglichen Vergleichen samt Status und [16 Prüfungen der gespeicherten Erfolge](atlas/wege/erfolg-k01.json). |
| PI 03 E03 · F-018-US02 Z01–04 und #456 D | Elf Referenzfälle, [Erstversuche und Hilfen](atlas/bild/U01/US02-Z01-390-de-light-100.png), [schmale Ansicht](atlas/bild/U01/US02-Z08-320-en-dark-150.png), [Aktionen](atlas/bild/U01/US02-Z12-820-de-light-100-actions.png). 267 Rollenfälle, zweimal 44 Aktionen über unterschiedliche Wege, 96 Rückwege und elf Widerrufsprüfungen. |
| PI 03 E04 · F-015 | 128 Messungen zu 0/1/6/mehr als 6 Bewertungen, [Abstände](atlas/bild/U01/F015-6-390-de-light-100.png) und [schmale Darstellung](atlas/bild/U01/F015-7-320-en-dark-150.png). Höchstens sechs jüngste Einträge. |
| PI 03 E05 · F-016 mit PI 06 und PI 07 | [Eltern](atlas/bild/U01/F016-Eltern-390-de-light-100.png) und [Kind](atlas/bild/U01/F016-Kind-390-de-light-100.png) sehen dieselbe Tagesfrage. 64 Messungen, Rollen, Tageswechsel, Jahresgrenze und ausgeschaltete Extras geprüft. |

## Hinweise zur unabhängigen Entscheidung

- **04.1 · Lesbarkeit**. In zwölf von 352 Fällen brechen bei 320 px und 150 % die Zahlen in den Spaltenköpfen um. Die 6 unter 100 ist schwer zuzuordnen. In #479 und der Vorlage ebenfalls sichtbar. [Isolierte Gegenprobe](nova/css-probe/04.1-Probe.png) mit 6 px horizontalem Innenabstand und ungeteilten Zahlköpfen in 72/72 Konfigurationen erfolgreich. Die Abstände werden enger. Keine Änderung an der abgenommenen App. Bitte über die getrennte Korrektur entscheiden.
- **Zugänglichkeit und Redaktion**. Die Uhr hat korrekte Zeiger, ihr Bildname enthält keine Stellung. Ähnliche Grenzen bei anderen Grafiken. Bei 22.3 erklärt erst der Folgesatz den nächsten Schritt. Eine gesonderte Transferfrage erscheint in fünf von 206 konkreten Anzeigen je Sprache. Ältere Kurzbezeichnung in der FAQ und der schmale Umbruch von „beantwortet“ bestehen fort. [Textprüfung](lexa/LEXA.md) einschließlich Hilfe und Handbuch. Keine freie Neufassung von R02.
- **Prüfgrenzen**. Beim zusätzlichen Kinderdialog-Vergleich liegen drei von 16 PNG-Paaren an zwei bekannten Pixeln auseinander. [Zeitabhängige Blattprobe und Erstbefunde](Pruefung.md) gesondert dokumentiert. Keine Geräte-, Safari-, Screenreader- oder Familienabnahme. Die spätere Nutzerabnahme bleibt bei Peter und Atlas-4-Test-BQ.

**Versionshinweis zur späteren Freigabe** · Ergänzung zu den [U01-Hinweisen](../2026-12-17-u01/Versionshinweise.md). Der Übungsstand zeigt die Anzahl der offenen Wiederholungen. Passende Aufgaben finden Sie unter „So können Sie Ihrem Kind helfen“. Dort erscheint die erste Antwort nur, wenn sie sich eindeutig zuordnen lässt. Die Hilfe ist in Entwicklung. Zusätzliche Erfolgshinweise aus dem Wissensbaum entfallen im Kopf der Themenkarte. Verlauf und Erfolge bleiben erhalten.
