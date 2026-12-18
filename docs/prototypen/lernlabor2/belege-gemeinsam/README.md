# Belege zum gemeinsamen Lernlabor

Maßgeblich ist [die HTML-Datei am Umsetzungsstand](https://github.com/pahlborn/bis-school-app_src/blob/b05d03b8720467cc4545e272dc95ea3cbc308be3/docs/prototypen/lernlabor2.html), SHA256 `a09b5f8270f31c54b2f759d6ff4309bbfe02ba824934cbdadb5c39eb5d18294f`. [Bauvergleich](bau.json) dokumentiert einen erneuten vollständigen Bau mit identischem HTML und Manifest. Der Vermerk `NOT_YET_RUN` im Buildmanifest beschreibt den Zeitpunkt der Erzeugung. Die folgenden Prüfungen fanden danach an denselben Bytes statt.

## Abnahme auf einem Stand

| Lauf | Geprüft |
|---|---|
| [A, 146 Bilder](../belege-r2-teil-a/lauf-20261218T120921571Z/pruefergebnis.json) | 12 Aufgabenarten × 2 Beispiele in DE bei 390 und 1280 Pixeln, ergänzend vier Arten in EN bei 390 Pixeln. Beide Venn-Wege, Hilfen und Lösungen. Leerzustände, eigene Sprünge, Uhrzeiger per Maus. Vergleich der übrigen 297 Einträge in 945 Varianten mit #476 einschließlich des neuen leeren Versuchsverlaufs. |
| [B, 51 Bilder](../belege-r2-teil-b/lauf-20261218T120925735Z/pruefergebnis.json) | Je zwei Netz- und Kartenbeispiele bei beiden Breiten. Wahl, Fehler, Erfolg, erneute Vorhersage, Sperren, Kartenerhalt und Zurücksetzen. 257 Varianten außerhalb dieser zwei Arten mit #468 verglichen, einschließlich der gezielten Änderung der englischen Venn-Regel. |
| [BQ im Lauf B](../belege-r2-teil-b/lauf-20261218T120925735Z/pruefergebnis.json) | Je 708 Daten- und Antwortvergleiche und gerenderte Tipps gegen [BQ main](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/index.html#L2205-L2245). Die Originalfunktion lieferte 708 Texte und 53 Bilder, davon 28 Zahlenstrahlen, 24 Karten und eine Tabelle. Alle 53 mit Hinweis, 655 ohne. Zehn Tipps zusätzlich angeklickt. Diagramm- und Uhrverweis mit Rückkehr bedient. |
| [Sentinel, unabhängiger Mauslauf](sentinel/final/qa.json) · [Bild](sentinel/final/three-attempts.png) | EN, vier Karten je Streifen, 61 Einzelprüfungen. Erst B, dann A, dann B geändert. Zwei falsche Vorhersagen nach dem Treffer noch sichtbar. Kein Neustart eines abgeschlossenen Vorhersagelaufs. |
| Ergänzende Läufe | Modelle [A](R2A-modell-pruefen.json), [B](R2B-modell-pruefen.json), [Auswahl](auswahl12-modell-pruefen.json), [Karten](gemeinsam-karten-modell.json). Zusätzliche Bedienproben [A](R2A-autoren-bedienung-pruefen.json) und [B](R2B-autoren-bedienung-pruefen.json) einschließlich beider gelöster Netzbeispiele auf Englisch. |

## Auffälligkeiten und Korrekturen

- Im [ersten Kartenvergleich](sentinel/labels.json) war die erwartete Beschriftung zu kurz. Der [korrigierte Vergleich](sentinel/qa.json) bestätigte den tatsächlichen Fehler am Zwischenstand 9a6a3e9. Die Buchstaben der Netzteile hatten auch die Kartenplätze ersetzt. Platz 4 war dort unbeschriftet und zeigte `undefined`. 95b55c0 stellt Platz 1–4 wieder her. [Wiederholung](sentinel/replay.json) zeigte, dass ein fertiger Lauf vor dem nächsten Versuch erneut abspielbar war. b05d03b schließt diesen Weg und lässt die Vorhersage stehen.
- [Erster Lauf A](../belege-r2-teil-a/lauf-20261218T120616259Z/pruefergebnis.json) scheiterte beim Bild des Kreisdiagramms am falschen Aufnahmeziel. Der Test erfasst jetzt das sichtbare Diagramm direkt. [Erster Lauf B](../belege-r2-teil-b/lauf-20261218T120755131Z/pruefergebnis.json) bestand am Zwischenstand mit [damaligem Grafikvergleich](../belege-r2-teil-b/lauf-20261218T120755131Z/bq-bestandsdiagnose.json). Bytegleiche Bilder sind jeweils einmal gespeichert und über `identische-bilder.json` im früheren Lauf mit SHA256 zugeordnet.
- Die [zusätzliche englische Netzprüfung](R2B-autoren-bedienung-pruefen-fail.json) wartete zunächst auf das geschlossene Auswahlfeld. Nach Öffnen der Auswahl bestanden beide Beispiele.
- [Drei alte Uhrgrafiken](../belege-r2-teil-b/bq-bestandsdiagnose.json) der Gruppe `elapsed:foundation:neuland` haben im Quellbestand keine gültige Breite und Höhe. Das erzeugt im vollständigen Rendervergleich dieselben sechs Meldungen wie zuvor. Die Prüfungen vergleichen diese Meldungen einzeln. Eine globale Fehlerfreiheit der Browserkonsole ist nicht belegt.

## Wiederholen

Ab dem Laborordner mit den im Lauf protokollierten Versionen von Node, Playwright und Chromium sowie den Git-Objekten von main, der Laborbasis und beiden Einzelzweigen. Die Playwright-Pfade entsprechen der Prüfmaschine. Zuerst `node bauen.mjs --require-all`, dann `node auswahl12-pruefen.mjs`, `node R2B-bq-bestandsdiagnose.mjs` und `node r2-teil-b-pruefen.mjs`. Das [Sentinel-Skript](sentinel/final/qa.mjs) liest den festgeschriebenen Stand ab Repo-Wurzel. Die Tests laden HTML offline in Chromium mit Mausbedienung. Kein iPad-, Touch-, Safari-, Dateiöffnungs-, Kinder- oder Lernwirkungsnachweis.
