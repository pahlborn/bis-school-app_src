# Nova · #474 U01 R01 · Sichtvergleich zur Nacharbeit

PI 03 › BQ-PI03-E03 › F-018-US03. [Rückgabe Atlas1-D](https://github.com/pahlborn/bis-school-app_src/issues/474#issuecomment-7835031902) und K01. ATLAS-EL R03 6b321cd. AGENTS, Register R02 und Textleitlinie bei 236c22d5. Fachregeln R06, Gestaltungsbezug R07.13, Wortlaut R02 db52ecb8 gemäß F01. Unabhängige Sichtprüfung im bestehenden Hilfebereich. Die Eltern sollen erkennen, welche eigene Antwort vorliegt und welche Frage zum Lösungsweg passt.

## Basis und Prüfung

Ausgang #479 `fefc1bd91a9e16e0b349851e5d2b5b6c13454237`, SHA-256 index.html `766e4a941f89371254d65b1daef1cdfa71fe9ec0a71d5725211e1701471bc930`. Synthetische Aufgaben aus tests/fixtures/ueh-r02.json dieses Ausgangsstands, SHA-256 `ea8cf932e476ca704bd78be6b9cd9125f737c13ff0e8e688092ed02ab6a48f52`. Das Frühstück stammt aus ampm() mit festgelegter Zufallsfolge.

[Vergleichstabelle mit Bildpfaden](n-bilder/vergleich.csv) · [Prüfsummen](n-bilder/SHA256SUMS). Zehn Fälle in DE und US auf 390 × 844 und 1280 × 900 CSS-Pixeln. Bytegleiche Aufnahmen teilen sich den Bildpfad. „Vorher“ und „nachher“ bezeichnen die beiden App-Stände mit gleichen synthetischen Eingaben. R07.13 liefert den bereits geprüften Kartenkontext. Die dort eingebetteten Muster enthalten diese Sonderfälle nicht.

Offline mit Playwright und Chromium 141.0.7390.37, helles Farbschema. Die Probe setzt im isolierten Browser die Rundendaten und ruft die App-Funktionen observeAttempt und gegebenenfalls showWorked auf. Sie verwendet die resultierenden Versuche und Vormerkungen in helpHTML(assessQuest(...)) mit bqPresent im nachgebildeten Kartenrahmen von aboutBody. Geprüft werden der Kopf bei geschlossener Hilfe, Öffnen mit Enter, der geöffnete Bereich, Schließen mit der Leertaste und der Fokus auf der Überschrift. Die Abbildungen zeigen den geöffneten Bereich. Kein Durchlauf durch Anmeldung oder Kinderoberfläche, keine Geräte- oder Familienabnahme. Die Übungsstandkarte von F-020 und #478 bleiben ausgeklammert.

## Fachliche Gegenproben

- **S01 R01 · 08.1**. Lernziel ist, an der letzten Ziffer zu zeigen, warum unter 89, 90, 87 und 91 allein 90 gerade ist. Nach der ersten Auswahl 89 und dem erneuten Aufgabenstart mit sofortigem Lösungsaufruf enthält das Protokoll Versuch 0 mit beforeTry und solutionShown. Die frühere 89 war im alten Stand trotzdem als erste Antwort sichtbar. Das erklärt den Fehler, erlaubt aber keinen Schluss auf die Fähigkeit des Kindes. Gegenproben sind der Lösungsaufruf nach der eigenen 89 im gleichen Durchgang, eine neue 87 und eine spätere richtige 90 als Erstversuch.
- **S02 R01 · 16.2**. Die drei neuen Zweieraufteilungen ergeben 900, 1.100 und 1.000 km. Nur 650 + 350 passt als neue Aufteilung. Im zweiten Beispiel ergeben die neuen Dreieraufteilungen 600, 800 und 900 km. Nur 350 + 150 + 100 passt. Jeweils stimmt auch die Ausgangssumme. Das Wort „andere“ in der sichtbaren Aufgabe schließt die Wiederholung der Ausgangsaufteilung aus. Die Summenprüfung allein kann diese letzte Unterscheidung nicht treffen.
- **S11 R02 · 02.1 und 22.4**. Die Frage nach der Tageszeit braucht einen Hinweis aus der Geschichte. Noahs Aufwachen um 6:50 legt AM nicht fest. Frühstück um 7:30 und Abendessen um 6:30 liefern im Aufgabenkontext die Tageszeit. Bei 305 fehlt der Gegenstand. Erst die frühere Elternhilfe legte Aufkleber fest. Eine offene Frage darf die fehlende Information nicht ersetzen. S03 und S04 bleiben offen.

## Ergebnis der Nacharbeit

**Kein offener Sichtbefund in den geprüften Fällen.** Die App-Datei hatte vor und nach dem Lauf SHA-256 `6743bb2b07f7d0d6f7809efdf405416b5b64af609e748df56b4dbcc1198db7e0`. Prüfbuild vor Einfügen des lokalen Testzugangs `da6cf09b925022110a8668e360a90d50893f598bed6c1cd243302a088ee50b46`. SHA-256 von n-bilder/SHA256SUMS `7b5a9f41bfdce2e0898ef0d263923513cef618e2bf2a018fa992c4b7a9d777f0`. Alle 49 Einträge verifiziert, darunter 48 verschiedene PNGs und eine CSV.

40 Vorher-Nachher-Paare. 20 Darstellungen ändern sich wie erwartet, 20 Kontrollen bleiben bytegleich. Keine horizontale Überbreite. „In Entwicklung“ und „In development“ bleiben offen und geschlossen erhalten. Enter, Leertaste und Fokus am Hilfekopf funktionieren in beiden Fassungen.

| Fall | Sichtbarer Befund am neuen Stand |
|---|---|
| 08-before | [Vorher](n-bilder/de-390-08-before-alt.png) ist 89 sichtbar. [Nachher](n-bilder/de-390-08-before-neu.png) erscheint die allgemeine Themenhilfe. |
| 08-after, 08-new, 08-right | 89 nach eigenem Versuch mit anschließender Lösung bleibt sichtbar. Ein neuer eigener Fehlversuch zeigt 87. Beim neuen richtigen Erstversuch erscheint allgemeine Hilfe. |
| 02-noah, 02-am, 02-pm | Noahs unbestimmte Tageszeit löst allgemeine Hilfe aus. Beim Frühstück bleiben 7:30 AM und beim Abendessen 6:30 PM als Lösung erhalten. |
| 22-label | [Die allgemeine Hilfe](n-bilder/de-390-22-label-neu.png) enthält keine Behauptung über 305 Aufkleber. Bei 390 px DE wächst der Bereich von 520 auf 1099 px. Zum vollständigen Lesen muss man scrollen. |
| 16-1000, 16-600 | [1.000 km](n-bilder/de-390-16-1000-neu.png) und [600 km](n-bilder/en-390-16-600-neu.png) zeigen R02 16.1 zur Summenprüfung. Die übrigen sichtbaren Texte einschließlich erster Antwort und Lösung sind gleich geblieben. Die Neuheitsfrage 16.2 wird in diesen Fällen nicht verwendet. Bei 390 px brechen längere Summen innerhalb der Auswahl um. |

Die Aussagen betreffen ausschließlich die zehn überprüften Szenarien. Kein Nachweis der Erreichbarkeit von 16.2 oder 22.4 in anderen Eingaben. Erneute unabhängige Abnahme bei Atlas1-D.

## Schlussvermerk zur Korrektur des Blattfalls

SHA-256 von index.html vor und nach dem Lauf `b1c3154ee4c87f4ac84fbcdff4bd24bd8ec1c328c299893f465375f0cd1f4d91`, Prüfbuild vor Testzugang `ed352c17feba4c4d37bef16917753617a3e7b4673ea928bfd5c311255a2a3696`. Alle 40 erneut aufgenommenen Ansichten stimmen byteweise mit den Bildern der Spalte „Bild nachher“ in n-bilder/vergleich.csv überein. Alle 49 Einträge im unveränderten Manifest sind bestätigt.

16 zusätzliche Browserproben in denselben beiden Sprachen und Breiten. Nach der eigenen Antwort 89 wurde auf einem synthetischen Blatt mit der Paritätsaufgabe und einer Stellenwertaufgabe jeweils ein Ergebnis „no“ über sheetResult erfasst. Betrifft es die Paritätsaufgabe, erscheint die allgemeine Themenhilfe wie bei 08-before. Betrifft es die andere Aufgabe, bleibt die eigene 89 sichtbar wie bei 08-after. In beiden Fällen zeigt die Hilfe nach einer neuen eigenen Antwort 87 wie bei 08-new. Alle 16 Aufnahmen sind mit den jeweils genannten Kontrollbildern bytegleich. Kein neuer Sichtbefund. Die Probe prüft die Elternhilfe nach der Auswertung, nicht die Bedienung des Blatts.

## Endprüfung bei verdrängten Blättern

SHA-256 von index.html vor und nach dem Lauf `99fea206ff7da1ef81a5f854a5ab646144d0bbeea87edc30bcf65f5a7f81b94a`, Prüfbuild vor Testzugang `49229aa13cfe4c384b5944119e9d3fe745f42e53a6d79971c5cd2e16b181fd12`. Alle 40 Ansichten der Spalte „Bild nachher“ und die 16 Proben mit noch gespeichertem Blatt wurden erneut bestätigt. Die 49 Manifestprüfungen bleiben gültig.

16 weitere Browserproben mit verdrängtem Blatt in DE und US auf 390 und 1280 px. Nach sieben neu erzeugten Blättern war das Ausgangsblatt noch unter den acht gespeicherten Blättern. Nach dem achten Aufruf von buildSheet fehlte es, sein erfolgloses Ergebnis stand weiterhin im Versuchsprotokoll. Bei der betroffenen Paritätsaufgabe verschwand die frühere 89 aus der Hilfe. War das erfolglose Ergebnis aus der Rundungsquest, blieb die 89 zur Paritätsaufgabe sichtbar. In beiden Fällen erschien eine anschließende eigene 87. Alle 16 Aufnahmen stimmen byteweise mit den entsprechenden Bildkontrollen 08-before, 08-after und 08-new überein. Kein offener Sichtbefund in diesen 72 Ansichten. Das Archiv bleibt unverändert.
