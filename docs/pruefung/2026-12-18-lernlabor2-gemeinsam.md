erledigt – Claude-BQ hat die gemeinsame Fassung im [Prüf-PR #487](https://github.com/pahlborn/bis-school-app_src/pull/487) geprüft. Die Codex-Vertretung hat G-1 korrigiert, Atlas hat beide Venn-Wege im neu gebauten Labor geprüft.<br>
als Nächstes – Der Papiertest ist freigegeben. Die von Peter genannte Voraussetzung für den Kindtest ist erfüllt.<br>
brauche von dir – Keine Freigabe zur Übernahme oder Veröffentlichung.

## Venn nach G-1

[Gemeinsames Lernlabor](../prototypen/lernlabor2.html) · [Korrektur](https://github.com/pahlborn/bis-school-app_src/blob/1fdc718b465c2b388ef35a2113f6321cbabd79c7/docs/prototypen/lernlabor2/auswahl12.mjs#L185-L195) · [Browserlauf](../prototypen/lernlabor2/belege-r2-teil-a/lauf-20261218T124027081Z/pruefergebnis.json) · [Modelltests und Wiederholungsbau](../prototypen/lernlabor2/belege-r2-teil-a/lauf-20261218T124027081Z/modelle-und-bau.json)

Auf dem von Claude geprüften Stand `5c6bf27` forderte das Labor auch nach richtiger Zuordnung erneut zum Ablegen auf. Jetzt gibt die vorhandene Auswertung den nächsten Schritt vor.

| Wenn alle Karten richtig liegen … | Rückmeldung im ersten Beispiel |
|---|---|
| … und die Zahl fehlt | Trage die Zahl der Karten in der Mitte ein. |
| … und die Zahl falsch ist, auch bei leerem Erklärfeld | [Zähle die Karten in der Mitte noch einmal.](../prototypen/lernlabor2/belege-r2-teil-a/lauf-20261218T124027081Z/G1-anzahl.png) |
| … und nur die Erklärung fehlt | [Schreibe noch einen Satz zu einer Karte.](../prototypen/lernlabor2/belege-r2-teil-a/lauf-20261218T124027081Z/G1-erklaerung.png) |
| … und die Zahl stimmt und eine Erklärung vorliegt | Die Erklärung bleibt zur gemeinsamen Besprechung offen. |

**Prüfumfang nach G-1** – 16 Kombinationen aus zwei Beispielen, Kreisen und Kreuztabelle, Deutsch und Englisch sowie 390 und 1280 Pixeln. Je acht Prüfschritte mit Maus im Offline-Chromium. Eine falsch abgelegte Karte wird weiterhin direkt benannt. [Sentinel](../prototypen/lernlabor2/belege-r2-teil-a/lauf-20261218T124027081Z/sentinel/g1.json) bestätigte unabhängig, dass reine Leerzeichen als fehlende Erklärung gelten und die Meldung nach dem Wegwechsel erhalten bleibt. Der Wiederholungsbau ergab identische Bytes. Kein neuer Gesamtlauf. Eine Beobachtung am echten iPad, mit Touch oder einem Kind steht aus.

**Zurückgestellt** – G-2 betrifft den Diagrammverweis, der nur bei Beispiel 2 der gemischten Gruppe passt. G-3 betrifft den Rückweg zur BQ-Aufgabe und die veraltete Meldung bei gefüllter Suche. Den BQ-Spiegel beim Kindtest begleiten. Für die drei Uhrgrafiken gibt es einen [separaten Backlog-Entwurf #490](https://github.com/pahlborn/bis-school-app_src/pull/490).

## Frühere gemeinsame Lieferung vor G-1

[Labor vor G-1](https://github.com/pahlborn/bis-school-app_src/blob/5c6bf27585b814099b7a68fdb5d2c33366e95184/docs/prototypen/lernlabor2.html) · [Auftrag](../konzept/lernlabor2-gemeinsam-r2.md) · [Erster gemeinsamer Bau](https://github.com/pahlborn/bis-school-app_src/commit/39d848313688636eb1fae61090194d2d989d4022) · [Geprüfte Umsetzung](https://github.com/pahlborn/bis-school-app_src/commit/b05d03b8720467cc4545e272dc95ea3cbc308be3) · [Läufe und Grenzen](../prototypen/lernlabor2/belege-gemeinsam/README.md)

| Bereich | Vorher | Im gemeinsamen Labor | Beleg |
|---|---|---|---|
| A und B | Getrennte Dateien mit Überschneidungen | Ein reproduzierbarer Bau enthält die zwölf Arten, Netze, Befehlsstreifen und den BQ-Spiegel. | [Bauvergleich](../prototypen/lernlabor2/belege-gemeinsam/bau.json) |
| Venn | Wechselnde Begriffe und ein unerklärtes Zeichen | Beide Kreise tragen ihre Regel. „Durch 3 teilbar“ gilt auch in der Tabelle, im Tipp, in der Lösung und auf Papier. | [Kreise](../prototypen/lernlabor2/belege-r2-teil-a/lauf-20261218T120921571Z/G3-DATA-VENN-v0-de-390-kreise.png) · [Lösung](../prototypen/lernlabor2/belege-r2-teil-a/lauf-20261218T120921571Z/G3-DATA-VENN-v1-de-1280-solution.png) |
| Netz | Das andere Beispiel verlangte eine Wahl, obwohl es nur ein Netz zeigte. Platznummern ähnelten Maßen. | Die eigene Aufgabe behält drei Möglichkeiten. Das gelöste Beispiel erklärt ein einzelnes Netz. A–E bezeichnen Flächen. | [Eigene Wahl](../prototypen/lernlabor2/belege-r2-teil-b/lauf-20261218T120925735Z/NET-v0-1280-wrong-same-end.png) · [Gelöst](../prototypen/lernlabor2/belege-r2-teil-b/lauf-20261218T120925735Z/NET-v1-390-other-example.png) |
| Befehlsstreifen | Nach einem Fehler musste das Kind die Karten neu aufbauen. | „Neue Vorhersage“ behält die Karten. Erst eine Karte ändern und beide Zahlen neu festhalten. Frühere Versuche bleiben samt Ergebnis gesperrt und sichtbar. | [Deutsch](../prototypen/lernlabor2/belege-r2-teil-b/lauf-20261218T120925735Z/CODE-v1-390-retry.png) · [Zwei Fehler, dann Treffer](../prototypen/lernlabor2/belege-gemeinsam/sentinel/final/three-attempts.png) |
| Diagramme | Bei `graphs:bank:COMPLETE_MC` fehlte der Verweis. | Alle sechs Beispiele verweisen auf das Bauen und Beschriften eines Balkendiagramms. Der Verweis deckt ein Teilziel der gemischten Gruppe ab. Die eigene Auswahl bleibt erhalten. | [Verweis](../prototypen/lernlabor2/belege-r2-teil-b/lauf-20261218T120925735Z/BQ-COMPLETE_MC-390.png) |
| BQ-Hilfe | Die Tippbilder waren im Spiegel nicht erkennbar. | Der Originaltipp bleibt unverändert. Genau 53 Beispiele tragen zusätzlich „BQ zeigt dazu zusätzlich ein Bild“. Die Bilder selbst werden nicht eingebettet. | [Zahlenstrahl](../prototypen/lernlabor2/belege-r2-teil-b/lauf-20261218T120925735Z/BQ-original-3-1280.png) · [Stellenwert](../prototypen/lernlabor2/belege-r2-teil-b/lauf-20261218T120925735Z/BQ-original-5-1280.png) |

**Lokal geprüft** wurden [56 Aufgabenkontexte](../prototypen/lernlabor2/belege-r2-teil-a/lauf-20261218T120921571Z/pruefergebnis.json), [32 Netz- und Kartenfälle sowie alle 708 Tipptexte](../prototypen/lernlabor2/belege-r2-teil-b/lauf-20261218T120925735Z/pruefergebnis.json) und der [unabhängige englische Kartenlauf](../prototypen/lernlabor2/belege-gemeinsam/sentinel/final/qa.json). Der erneute Bau ergab dieselbe HTML-Datei. 98 von 177 BQ-Gruppen haben passende Verweise. Drei unveränderte Uhrgrafiken verursachen im Gesamtdurchlauf weiterhin [sechs Meldungen zu fehlenden Größen](../prototypen/lernlabor2/belege-r2-teil-b/bq-bestandsdiagnose.json).

**Damals noch offen** waren die externe Nachprüfung, echtes iPad, Touch, Safari, Kindtest, Falten mit Papier und Lernwirkung. Keine Aussage über die laufende App. BQ, ursprüngliche Zweige und Prüf-PRs blieben unverändert. Kein Merge, keine Veröffentlichung.
