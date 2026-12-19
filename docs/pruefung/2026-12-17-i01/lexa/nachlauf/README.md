# LEXA · I01 · Nachprüfung V2 · 17.12.2026

[9f56311d](https://github.com/pahlborn/bis-school-app_src/commit/9f56311de0e483deb58e1a099d4ea473fff83745) · SHA-256 der index.html `8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d` · [Prüfschritte](Probe.md)

**Erstbefund.** Die ursprünglichen 38 Sprachwege prüften die Einstufung und den Verlauf. Sie gaben keinen gespeicherten Erfolg vor und prüften dessen Sichtbarkeit nicht. Die [Gegenprobe](Erfolge.txt) mit der CSS-Regel aus 6866027 verdeckte alle acht vorhandenen Hinweise bei 320 px. Der Rücktausch dieser Regel allein ergibt für index.html wieder den SHA-256 von J.

**Nachprüfung.** Auf 9f56311d bestanden im ersten Lauf alle 24 Ansichten der vier synthetischen Profile in Chromium. US-Englisch hell, Deutsch dunkel, 320 und 1280 px in Standardschrift sowie 390 px mit auf 150 % vergrößerter Kartenschrift. Erst in der geöffneten Zeile erscheint der gespeicherte Erfolg oberhalb des Lernverlaufs. Der Text ist im zugänglichen Baum vorhanden und liegt innerhalb der Fensterbreite. Beim Schließen verschwindet er wieder.

| Profil | US-Englisch | Deutsch | Herkunft in der Themenzeile |
|---|---|---|---|
| Time & Numbers | Extending since Nov 30, 2026 | Extending seit 30.11.2026 | Big Quest · Consolidating (C) |
| Rounding Road | secure since Nov 29, 2026 | sicher seit 29.11.2026 | Big Quest · Consolidating (C) |
| Number Combinations | secure | sicher | Noch keine Einstufung |
| Word Problems | Extending | Extending | Noch keine Einstufung |

Bei den beiden ersten Profilen ergibt die jüngere Übung vom 10.12. mit vier von sechs Treffern C. Das Datum von Extending hat Vorrang vor dem älteren sicheren Stand. Die beiden Altfälle ohne bekanntes Datum zeigen keines. Die Anzeige des gespeicherten Erfolgs überlagert den Lernverlauf in keiner der geprüften Varianten.

**Sprachrisiko aus #469.** „Since“ und „seit“ können einen bis heute fortdauernden Stand nahelegen, obwohl das Datum den [frühesten gespeicherten Erfolg](https://github.com/pahlborn/bis-school-app_src/blob/9f56311de0e483deb58e1a099d4ea473fff83745/src/module/wissensbaum.mjs#L17-L20) beschreibt. Bei gleichzeitig sichtbarem C ist diese Lesart besonders naheliegend. Die Formulierung ist in [#469](https://github.com/pahlborn/bis-school-app_src/blob/07d78aa20f405febb91826bbf759e8f0414bdedb/index.html#L5090-L5093) und [V2](https://github.com/pahlborn/bis-school-app_src/blob/9f56311de0e483deb58e1a099d4ea473fff83745/index.html#L5192-L5195) identisch. Für eine getrennte Textentscheidung empfiehlt LEXA einen ausdrücklichen Vergangenheitsbezug, etwa „First reached Extending on Nov 30, 2026“ und „Extending erstmals am 30.11.2026 erreicht“. Keine Textänderung in I01.

**Hilfe.** Die [zwölf Fachwege mit FAQ und Handbuch](Hilfe.txt) ergaben denselben Wortlaut wie vor der CSS-Korrektur in Z08, Z10, Z11 und A1–A3 in beiden Sprachen. Die Handbuchlinks erhielten bei der Rückkehr den Fokus. Die Wiederholung von L1–L16 ergab 32 bytegleiche Ergebniszeilen gegenüber #469. Beide Prüfungen bestanden im ersten Lauf.

Die Messung betrifft Text, Sichtbarkeit und Lage oberhalb des Verlaufs. Keine Prüfung physischer Geräte, von Safari oder VoiceOver. Ausschließlich synthetische Daten. Vor einer Auslieferungsentscheidung prüft Atlas0-BQ unabhängig.
