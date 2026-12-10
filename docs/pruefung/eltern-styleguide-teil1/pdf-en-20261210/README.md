# Begrenzter Nachtrag · vollständige PDF-Meldungen und zwei alte UI-Testannahmen

Task `CODEX-BQ-TEIL1-PDF-EN-20261210-03`. Ausgang `8034d78348e9925826461c21af53e0945b4839f7`; endgültiger Produkt-/Teststand `bff48b94d11057b1bdad3a49c189565cb481bbd8`, Tree `ef6ad5fa9f6352b26064b8c39816ca98a6cbe6a9`, Version unverändert `0.166.1-beta`. Index-SHA256 `9da7c1317b280ff1bceb2b4626e25faef09b0f14581035292b181a991f03f014`. Nach diesem Freeze folgen nur Dokumentation und Bildnachweise.

Vier vorhandene PDF-Meldungen blieben im englischen Elternbereich deutsch. Ihre bestehenden Zuweisungen wählen jetzt ausschließlich bei `parentAccess && state.screen==='about' && PL()==='en'` die fehlenden englischen Sätze. DE und alle Kindertexte bleiben exakt. Das vorhandene kanonische `bq-error-text`-Prädikat erkennt den DE-/EN-Fehlersatz. Nach Rücknahme nur der vier exakten Textausdrücke ist jedes andere Byte des PDF-Handlers main-gleich: Erzeugung, Dateiinhalt, Speicherung, Teilen-Rückfrage, Abbruch und Downloadlogik bleiben unverändert.

| Stelle | DE unverändert | EN neu |
|---|---|---|
|PDF wird erstellt|PDF wird erstellt …|Creating PDF …|
|PDF geteilt|PDF geteilt.|PDF shared.|
|PDF gespeichert|PDF gespeichert.|PDF saved.|
|PDF konnte nicht erstellt werden|Das PDF ließ sich nicht erstellen.|The PDF could not be created.|

Die Meldungen behalten den bestehenden `role=status`; Wiederöffnen oder Teilen-Abbruch löscht sie wie bisher. Der Fehlerzweig und sein kanonisches Fehlerprädikat sind gegenüber dem bereits separat geprüften Zwischenstand167 **bytegleich**. Gegenüber167 kamen nur die drei übrigen Statuszuweisungen hinzu. Keine weitere Oberfläche oder Übersetzung wurde geändert.

Die Tests halten den tatsächlichen PDF-Produzenten kurz an, um den Erstellen-Text zu beobachten, und lassen dann die echten PDF-Bytes weiterlaufen. Der tatsächliche lokale Download führt zu „gespeichert“. Eine lokale `navigator.share`-Spy wird erst nach der realen Eltern-Rückfrage mit Weiter ausgeführt; Abbrechen führt zu keinem Teilen-Aufruf. Ein echter `AbortError` der lokalen Spy leert den Status und löst keinen Download als Ersatz aus. Gespeicherte und geteilte Bytes sind identisch; Blatt-/Druckausgabe und Lerndaten bleiben gleich. Es wird nichts an einen Anbieter übermittelt.

Im tatsächlichen Kinderdialog werden alle vier originalen deutschen Meldungen in beiden Elternsprachkontexten geprüft: Erstellen → echter Download → lokales Teilen → synthetisch ausgelöste PDF-Ausnahme. Die vorhandene direkte Kinder-Teilenaktion erhält keine neue Eltern-Rückfrage. Erfolgreiche PDF-Ausgabe desselben Blatts ist vor und nach der Ausnahme byteidentisch. Fehlerprüfungen injizieren nur eine gekennzeichnete Produzentenausnahme und betätigen den echten Knopf; kein Fehler-DOM wird vorgegeben.

Die vollständige8034-CI war laut Atlas' tatsächlicher Beobachtung1501 Fälle/1499 bestanden/2 Fehler/0 Skip. Ausschließlich zwei alte UI-Annahmen schlugen fehl; kein Produktverhalten wurde wegen dieser Annahmen umgebaut:

- E2a: Für die fünf angeglichenen Mathematik-Quests ersetzt der Test die alte1–2-Stolperstellen-Erwartung durch den exakten positiven DE-Guide-Inhalt, Ideen, Quelle und vorhandene Schulmethode aus den echten Primärdaten von `styleguide/lieferung2-23.js`. EN und erhaltene zusätzliche Schultexte sind an die geprüften öffentlichen8034-Kopien gebunden. „Besser nicht“ muss genau einmal und zuletzt stehen; positiver Titel und kanonische Karte/Liste werden geprüft. Ein tatsächlich im DOM ersetzter Hilfeschritt wird trotz gleicher Anzahl zurückgewiesen. Weiter passende Kürze-/Ideen-/Zielregeln und sämtliche E2b–e-Regeln bleiben.
- T16: Jede äußere Quest muss gemäß H01 geschlossen beginnen. Die beabsichtigten inneren Übungsdetails und Hilfen beginnen gemäß Guide offen, bleiben durch die geschlossene Quest aber verborgen. Native getrennte Klappwahl, Wiederöffnen, äußeres Verbergen und unveränderte persistierte Werte werden tatsächlich geprüft. Drei Ebenen, Inhalt, erlaubte Hilfeteile/Reihenfolge, Quelle, Fokus und sonstige Textprüfungen bleiben.

Aktuelle eigene Prüfungen auf dem finalen Produktindex:13 unterschiedliche Fälle/13 Ausführungen bestanden,0 Skip — die vier PDF-Fälle, die drei vorhandenen exakten Modulguards und die vollständigen T16-/E2-Dateien mit6 Fällen. [Rohlogs, genaue Kommandos und Hashes](checks.json). Die früheren167-Prüfungen bleiben [gesondert gebunden](checks-167.json). Der initiale eigene rote Zwischenlauf betraf eine Titel-Erwartung gegen CSS-großgeschriebenes `innerText`; der Test liest den Quelltext des Titels. Der rote Beleg bleibt im Kontrollarbeitsraum, kein verschwiegener PASS.

Die Gesamt-Inverse benennt47 Hunks/44 Darstellungsänderungen,570 andere Funktionen bleiben gleich. Originale F-011/E1/L6-Pins werden nicht ersetzt. Negative Mutationen schützen Eltern-/Kind-Grenze, Wortlaut und kanonische Fehlererkennung. Styleguide-Dateien, Generatoren, src/module und Sicherheits-/Datenlogik bleiben main-identisch beziehungsweise durch die ursprünglichen exakten Schutzketten erhalten.

Die vereinigte Matrix enthält444 Paare:37 Zustände mit jeweils12 Konfigurationen,636 final referenzierte und750 insgesamt erhaltene Komponentenoriginale. Die vorherigen396 Paare zeigen keinen geänderten PDF-Statustext. Die12 Fehlerpaare aus167 behalten ihren exakt gleichen Fehlerzweig.36 neue Paare zeigen tatsächliches Erstellen, Speichern und Teilen bei390/530/820 × hell/dunkel × DE/EN. Der Guide hat keine lebendigen PDF-Statuszustände; sein unverändertes Blatt-Beispiel ist offen als Rahmenreferenz benannt. Kein passender Mock wird erfunden.

[Fehler-Receipt](receipt.json): beobachtet HEAD8034 mit dirty Indexac76, danach exakt167 committed. [Status-Receipt](status-receipt.json): beobachtet HEAD9f50069 mit dirty Index9da, danach exaktbff committed. Zeitstempel und tatsächliche Herkunft wurden nicht umbenannt. [Voriger8034-Bericht als unveränderte Rohkopie](previous-8034-README.txt), [voriges Manifest](previous-8034-manifest.json) und bisherige Rohlogs bleiben erhalten.

Sentinel meldete für den unveränderlichen bff-Stand14/14 bestandene eigene Statusprüfungen (12 Elternkonfigurationen +2 Kinderkontexte) mit42 Original-PNGs. Die bereits bestandenen14 Fehlerprüfungen auf167 werden wegen des exakt gleichen Fehlerzweigs ausdrücklich begrenzt übernommen. Atlas hat den Bericht vollständig gelesen und seinen SHA256 geprüft: `9c25f47c7ee21145ea6c7c2c83a894bc26074029875473c8157080acc9004f15` (`review/ui-pdf-status/QA_REPORT.md` im Kontrollarbeitsraum). Dies ist eine unabhängige begrenzte UI-Prüfung und keine vollständige CI-Freigabe.

Buildbff ist mit fünf Artefakten bestanden; [Hashes](checks.json). Vollständige neue PR-CI und unabhängige kleine Delta-Ergebnisse werden ausschließlich nach tatsächlichem Abschluss von Atlas angegeben.8034 ist kein aktueller CI-PASS. Kein Push, Merge oder Deployment durch den Autor.
