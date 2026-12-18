# LEXA · BQ:477:N02 R01 · Wortlaut und Gegenproben

[Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839869974) · US01 T01/T02 › BQ-PI05-E02 Arbeitsblätter · US02 T04/T05 › BQ-PI08-E01 Start und Abgleich › BQ-PI03-E03 Elternhilfe. 18.12.2026 UTC, Beginn 12:08:05. Ziel ist eine verlässliche Auswahl für Kinder und Eltern und bei unklarer Zuordnung die allgemeine Hilfe. Ergebnis und Zeiten je Lauf in den verlinkten Dateien.

**Rolle und Quellen.** Codex-Instanz LEXA mit edit-with-lexa, beauftragt von Atlas1-BQ. Vorbefassung N01 T03/T04. Textentwurf und redaktionelle Nachprüfung, keine unabhängige Abnahme. Regelpaket 16/16 geprüft, Start 1–4 und §3, ATLAS-EL R03 und Agentarium 1.4 bei 6b321cdf, Rollen R01 bei 34546a6, #459 R03, #472 Register R02 und Textleitlinie bei 236c22d5. Technische Bedienhinweise in US und DE mit Basisrolle. S10 offen. Keine neue Lernhilfe. S01 R01 ist hier die Grenze für Aussagen über das Kind, S02 R01 für eine belegte Erstantwort und S11 R02 für den Erhalt der allgemeinen Hilfe. Kein fachlicher Umbau, kein Eingriff in U02.

| Prüfschritt | App-Commit |
|---|---|
| Z01 · N01-A01 | 0950d3b49ab1875939fa012a6770863e1f69c7dc |
| Z02 · erste Gegenprobe | 4443df5bba30edada457e6c7917edb157ef836ac |
| Z03 · Nachprüfung | 6a1a20462814e1e2db6bd4ca51d77344257bd3f2 |

Z03 SHA-256 der index.html · 81c366f22a2463d66bdcd473ab6e0d2d59415f8dd55c6b4368e6a27a1ebef662
Z03 SHA-256 von src/module/ableitung.mjs · 3a04c23a1a46a1e099eaef49280e87811ccd47fbba587e7f3fde6c301ae186fe

## Befunde

- **[Z01](Z01.json) → [Z03](Z03.json).** Sechs synthetische Altfälle in DE/US und beiden Bauarten, 24 Durchgänge je Stand. Bei identischen alten Blattkennungen mit unterschiedlichen Aufgaben bestimmte zunächst die Reihenfolge der beiden Blätter, ob die alte 89 als Erstwahl erschien. In Z03 bleibt in beiden Reihenfolgen die allgemeine Hilfe mit Titel, Status und Heimideen. Die eindeutige 89 im Kontrollfall und die neu belegte 87 bleiben erhalten. Die FAQ verweist weiter auf den sichtbaren Titel. Handbuchkapitel „Steuerung und Übungsstand“ und FAQ „Wie kann ich mein Kind unterstützen?“ sind in sichtbarem Text und Chromium-Zugänglichkeitsbaum unverändert.
- **[Z02](Z02-Auszug.json) → [Z03](Z03.json).** „Diesen Blättern“ war über einer Liste mit ausschließlich nutzbaren Blättern irreführend. Die Endfassung erklärt das Ausblenden und bietet einen nächsten Schritt. „Some sheets are hidden because Big Quest can’t tell them apart. You can create a new practice sheet.“ / „Einige Blätter sind ausgeblendet, weil Big Quest sie nicht eindeutig unterscheiden kann. Sie können ein neues Übungsblatt erstellen.“ Sichtbar und zugänglich auch bei gemischten Daten. Nur Blatt 3 bleibt dort aufrufbar. Bei ausschließlich betroffenen Blättern gibt es keine irreführende Aufforderung auf der Übersicht und keinen Aufruf unter „My sheets“.
- **[Alte Doppelnummer](Altcode-4443.json) → [Nachprüfung](Altcode-Z03.json).** Zwei verschiedene V1-Kennungen mit 1 ms Abstand, Nummer und Datum gleich, beide ohne Code. Die Betätigung war in Z02 mit zwei gleich benannten Schaltflächen möglich. Auch die Fragen in 01.1 und 08.1 sind je Paar wortgleich trotz verschiedener Auswahl. Eine erste Fragenzeile reicht daher nicht zur Unterscheidung. In Z03 sind diese Paare sowie gleiche Kurzcodes bei gleicher Nummer und Datum ausgeblendet. Unterschiedliche Codes und Mischpaare aus einem alten und einem neuen Blatt bleiben nutzbar.
- **[Blattwahl vorher](Wahl-Vorher.json) → [Blattwahl nachher](Wahl-Z03.json).** Zwei getrennte Profile je Bauart, gleicher Zeitpunkt, jeweils Blatt 1, verschiedene Maths-Quests. Zunächst identische Beschriftung. In Z03 steht derselbe achtstellige Code je Blatt in den Druckangaben, im PDF auf Aufgaben- und Antwortseite, im Dateinamen, im Aufruf, in der Runde, im Übersichtshinweis und in beiden Elternlisten. Die Auswahlhilfe nennt den Code nur, wenn er auf dem Blatt steht. Es ist keine Codeeingabe erforderlich.

**Abgrenzung.** R07.30 bei bab4dd58 zeigt den Regelfall in der Fachansicht und Blattliste auf Seite 4 mit Abschnitt 4.3. Kein eigener Kollisionszustand in den geprüften Darstellungen. Zielergänzungen PI 05 und PI 08 als Entwürfe an Atlas1-BQ, F-014 R04 bleibt auf die Synchronisationsanzeige bezogen. Bestehende Formulierungen wie „Besser nicht“ in der allgemeinen Hilfe sind unverändert. Kein eigener Gerätetest, Bildschirmleser, Familienversuch, Rechte- oder Abgleichnachweis. Die Fälle mit 89/87 sind eine eigene Gegenprobe, keine Rekonstruktion des historischen 13/14-Laufs oder der separaten 346-Prüfung. Keine Aussage zur Häufigkeit.

## Wiederholung

Lokale App mit Node 22.24.0, Chromium 141 und pdftotext, je ein Checkout Z01, Z02 und Z03 mit Testabhängigkeiten. Die Tests verwenden die bestehenden PIN-Testhilfen, synthetische Speicherstände und ausschließlich lokale Verbindungen. Die Kinderansicht ist englisch. Z02-Auszug enthält den gemischten Fall. Zufallscodes ändern sich je Lauf.

```sh
node Blatttexte.mjs "$Z01" /tmp/N02-Basis.json
node Blatttexte.mjs "$Z02" /tmp/N02-Zwischenstand.json /tmp/N02-Basis.json
node Blatttexte.mjs "$Z03" /tmp/N02-Ende.json /tmp/N02-Basis.json
node Altcode.mjs "$Z02" /tmp/N02-Alt-Vorher.json
node Altcode.mjs "$Z03" /tmp/N02-Alt-Nachher.json
node Blattwahl.mjs "$Z01" /tmp/N02-Wahl-Vorher.json
node Blattwahl.mjs "$Z03" /tmp/N02-Wahl-Nachher.json
```
