# BQ:477:N02 R01 · Nova · Z02 bis Z04

**Sichtprüfung am Endstand bestanden, mit Bestandsgrenze beim Druck.** Nova, Codex für Atlas1-BQ. Auftrag, Regelbeleg, N01-Vorbefassung und getrennte, reversible Beilage für R07.30 in [Z01](Z01.md). Keine App-Änderung, keine Selbstabnahme. Stand 18.12.2026 UTC.

| Basis | Prüfstand | SHA-256 index.html |
|---|---|---|
| #478 | 0950d3b49ab1875939fa012a6770863e1f69c7dc | b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206 |
| Z02 | 4443df5bba30edada457e6c7917edb157ef836ac | cf501ea6ccd63ef16e130b5a1c2d98cde5c20c3da15f90c1ec782ed95a279780 |
| Z03 | 6a1a20462814e1e2db6bd4ca51d77344257bd3f2 | 81c366f22a2463d66bdcd473ab6e0d2d59415f8dd55c6b4368e6a27a1ebef662 |
| Z04 | 492a1801f14191a1ca708602b54a31200a5239c8 | 4eb4c51f2d784a30b25f08fae96edfc626c0c23910b48a4701fd195a7256cdda |

Der ergänzende [Bericht Z05 und Z06](Z05.md) prüft die Rückfrage beim Verwerfen auf 153e918f und die Sprach- und Beschreibungszuordnung auf 89899af0. Für die übrigen Ansichten stimmen Z03 und Z04 in den Messwerten und allen 14 PNGs überein, siehe [Vergleich](vergleich.json).\n\n## Beobachtung beim Öffnen, Zuordnen und Drucken

**BQ-PI05-E02 · US01 · T01/T02.** Zwei synthetische Blätter Nr. 1 vom 18.12., dieselbe Millisekunde. In #478 sehen beide gleich aus. Der oberste Eintrag startet die Frage nach der geraden Zahl statt der gewählten ungeraden. Über „Stand ansehen“ öffnen sich beide Einträge. In Z04 stehen A20FBC65 für die gerade und DBD2BDBB für die ungerade Zahl. Beide öffnen die passende Aufgabe, auch bei +1 ms. Der Link auf der Elternübersicht öffnet genau den zugehörigen Eintrag. Gleiche Eingaben und Aufgabenprüfsummen in beiden Bauarten. Die Liste enthält je unberührtem Blatt die Verwerfen-Aktion. Den tatsächlichen Zustandswechsel prüfen die Verhaltenstests.

**Z02 → Z04.** Bei 320 px und 150 % Schrift zerfiel der Code im ersten Entwurf in acht Zeilen. Der Titel war 607 px hoch. Der isolierte CSS-Versuch in chip.mjs hielt den Code zusammen, die Kopfzeile brauchte insgesamt 138 px. [Zwischenstand](chip/App-150.png) · [Gegenprobe](chip/Probe-150.png) · [Endstand ohne Probe-CSS](ende/Runde-kid-320-dark-150.png). In Z04 ist der Code in allen vermessenen Feldern einzeilig und kein geprüfter Bereich horizontal zu breit.

**Papier und Export.** Je Blatt der gleiche Code in der Kinderliste, dem Rundentitel, der Elternliste, dem Dateinamen, dem Aufgabenkopf und dem Lösungskopf. Bei diesen sechs Aufgaben plus Schreibaufgabe erzeugen Export und A4-Browserdruck jeweils drei physische Seiten wie bei #478. Auf den Seiten 1 und 3 sind die Köpfe. Die Fortsetzung auf Seite 2 hat keinen eigenen Kopf und lässt sich lose anhand der Kennung nicht zuordnen. [Druck Aufgaben](ende/Druck-1.png) · [Druck Lösungen](ende/Druck-2.png) · [PDF Aufgaben](ende/Export-1.png) · [PDF Lösungen](ende/Export-2.png). PNGs sind Kopfabschnitte des zweiten Blatts.

**BQ-PI08-E01 · US02 · T04.** Ein einzelnes Altblatt ist weiterhin erreichbar. Bei doppelter Alt-ID, gleicher alter Papierbezeichnung trotz unterschiedlicher ID sowie absichtlich identischem neuem Kurzcode fehlen die betroffenen Kinderknöpfe, der Sprung auf der Elternübersicht und die Verwerfen-Aktionen. Die Elternliste erklärt den Grund auf Deutsch und US-Englisch und nennt ein neues Blatt als Ausweg. Ausgeblendete Blätter lassen sich über diese Oberfläche nicht mehr zuordnen oder fortsetzen. [Altbestand DE](ende/Altbestand-de-320-dark-150.png) · [US](ende/Altbestand-en-390-light-100.png).

**BQ-PI08-E01 → BQ-PI03-E03 · US02 · T03.** Beide synthetischen Testprotokolle mit regulären Erstversuchen 843 und 346 und anschließendem direktem Lösungsaufruf auf dem jeweiligen Blatt lokal in beiden Folgen zusammengeführt. Bei 14 Ereignissen zeigt #478 eine ältere 346 als persönliche Antwort. In Z04 bleiben zwei Blätter und vier Versuche erhalten. Die Elternkarte zeigt in beiden Sprachen allgemeine Übungen für zu Hause und den bisherigen Entwicklungsstatus. Die Zahl 346 als Antwortoption auf dem Aufgabenblatt ist davon zu unterscheiden.

| Ansicht | #478 | Z04 |
|---|---|---|
| Kinderliste | [Vorher](vor/Auswahl-kid-320-dark-150.png) | [Nachher](ende/Auswahl-kid-320-dark-150.png) |
| Elternliste | [Vorher](vor/Eltern-de-320-dark-150.png) | [Nachher](ende/Eltern-de-320-dark-150.png) |
| Elternhilfe DE | [Vorher](vor/Hilfe-de.png) | [Nachher](ende/Hilfe-de.png) |
| Elternhilfe US | [Vorher](vor/Hilfe-en.png) | [Nachher](ende/Hilfe-en.png) |

## Prüfweg und Grenzen

Erste Chipmessung ab 12:15 UTC. Zeitpunkte und Prüfsummen in chip/chip.json, vor/sicht.json, nach/sicht.json und ende/sicht.json. Der Ordner nach enthält den Zwischenstand Z03, der Ordner ende den abschließenden Stand Z04. Lokale App aus dem jeweiligen Checkout, Node 22.24.0, Playwright 1.56.1, Chromium 141, Poppler pdftotext und /usr/bin/pdftoppm. Pfade zu den gesonderten Checkouts angeben. Aufruf aus diesem Belegordner

~~~sh
node chip.mjs "$Z02" erneut/chip
node sicht.mjs "$BASIS" erneut/vor 0950d3b49ab1875939fa012a6770863e1f69c7dc
bash isoliert.sh "$Z04" erneut/nach 6a1a20462814e1e2db6bd4ca51d77344257bd3f2
bash isoliert.sh "$Z04" erneut/ende 492a1801f14191a1ca708602b54a31200a5239c8
cp sicht.mjs vergleich.mjs erneut/
(cd erneut && node vergleich.mjs)
~~~

Bei Z03 und Z04 trat während einer Wiederholung eine Änderung der Quellbytes auf. Die betreffenden Läufe wurden verworfen und über isoliert.sh auf den ausgewählten Quellen aus dem jeweiligen Commit wiederholt. Die SHA-256 von ableitung.mjs ist 4614baa068963b7a3b210b1d830cd6285eb1bd800101d235aa623a03f299837b, von lesen.mjs 9eb0656e9270e1566d6b517dc64d3ceed0586482b8f69dffcec6ec65a7eb07a4. Die Geometriemessung wartet auf den tatsächlichen Farbwechsel der App und prüft die Schriftfarbe. In der ersten Messung war die Farbe beim schnellen Umschalten teilweise noch die der vorigen Ansicht. Beim PDF-Rendering meldete Fontconfig bei der Basis direkt im Checkout einen nicht beschreibbaren Cache. Die Bilder wurden erzeugt und die Köpfe visuell gelesen.

Synthetische Daten mit den Seeds 476 und 477 und festem Zeitpunkt 12 Uhr UTC. Für wiederholbare Abbildungen sind die 16 Zufallsbytes der neuen Testkennungen in der Sandbox vorgegeben. Der Browser erhält vorbereitete Blätter im lokalen Speicher. Ein Testzugang im Arbeitsspeicher stößt die Darstellung, Sprache und den Druckdialog für genau diese Eingaben an. Auswahl und PDF-Speichern über die Bedienelemente, Druck durch Chromium. Keine Zufallsprüfung und keine echte Verbindung zwischen Geräten. Für T03 liest der Testbau die lokal zusammengeführten Protokolle. Keine realen Daten oder externe Verbindung.

Je sechs Fälle in live und test für #478, Z03 und Z04. Die künstliche Kurzcode-Kollision prüft in #478 nur das Fehlen der Kennung. Dort war das neue Format unbekannt. Im Live-Bau zusätzlich 96 Geometriemessungen für Kinderliste, Rundentitel und Elternlisten DE/US bei 320, 390, 820 und 1280 CSS-Pixeln, hell/dunkel, 100/150 % berechneter Schriftgröße. Die Erhöhung der Schriftgröße ist eine Simulation. Kinderansichten sind englisch. Sichtvergleich der Hilfe im Testbau bei 390 px DE und 820 px US. Kein Gerätetest, keine physische Druckabnahme, keine Beurteilung des Abgleichprotokolls oder der Lernregeln. T05 ist hier auf gleiche Zeit, +1 ms und Kollisionsanzeigen begrenzt. Der historische 13/14-Lauf bleibt ungeklärt.
