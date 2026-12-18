# N01 · Reproduktion und Erstbefunde

[Übersicht](README.md) · [Register](Register.md) · [K01](../2026-12-18-k01/README.md) · [Vorher-/Nachherbilder](nova/Bericht.md) · [QA](sentinel/QA-Bericht.md) · [unabhängiger Code- und Fachabgleich](argus/Argus.md)

## App-Weg

In der lokalen Testfassung mit synthetischen Konten und Aufgaben arbeiten. DE/US, hell/dunkel, 320/330/340/390/820/1280 px, 100/150 % berechnete Schriftgrößen. Für den vergrößerten Text ändern die Messskripte ausschließlich in der Testseite die Größe der HTML-Schrift. Das ist eine kontrollierte Browserprobe.

1. Als Kind in Maths → Time & Numbers den Wert der 6 in 4.605 mit 60 statt 600 beantworten. In der Elternansicht dasselbe Thema öffnen. Übungsdetails und Hilfe gleichzeitig aufklappen. Die Zahl der offenen Aufgaben steht nur bei den Details, die Aufgabe nur in der Hilfe. Prüfen, ob die 6 unter 100 steht und die Tabelle ohne horizontales Scrollen lesbar ist.
2. Im Protokoll die Zahl der Antworten und richtigen Erstversuche mit den Versuchsdaten abgleichen. Auch nur Folgeversuche ohne belegte Zahl einsetzen. Die Anzeige bleibt bei „Keine Angabe“ bzw. „Unknown“. Nachbarzeilen und eingestellte Schriftgröße vergleichen.
3. 10:55 für die gezeichnete 10:05 auswählen. Die Elternhilfe öffnen und den Bildnamen mit der Zeichnung vergleichen. Bei 12:55 steht der kurze Zeiger kurz vor der 1. Korrumpierte und fehlende Bilder dürfen keine konkrete Zeigerstellung liefern. Bei einer Zeitspanne ist die gezeichnete Startzeit maßgeblich.
4. Über Hilfe → Anwenderhandbuch → Steuerung und Übungsstand dem Link zur Unterstützung folgen. Die fünfte Regel muss den in der Quest sichtbaren Titel verwenden. Zwischen Profilen mit und ohne Vorname wechseln, dann zurück. Der Zugriff auf den Lehrkraftweg hängt von der Lernfreigabe ab. Widerruf, Ablauf, Vorschau, Tastatur, Touch und Rückkehr prüfen.
5. Die beiden Sonderfälle der Blätter mit dem [Analyseverfahren](argus/T05.md) lokal nachstellen. Keine Produktionsdaten oder Synchronisierung nach außen.

## Technische Wiederholung

Linux, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37. Vollständigen Verlauf von #478 samt #475 und #479 verwenden. Die historischen Prüfungen lesen ihre exakten Git-Objekte. Im Projektstamm nach Installation der Projektabhängigkeiten und Chromium ausführen.

```bash
set -e
d=docs/pruefung/2026-12-18-n01
out=$(mktemp -d)
(cd "$d" && sha256sum --quiet -c SHA256SUMS)
BQ_UEH_RESULTS="$out/anzeigen.json" node --test --test-concurrency=2 tests/{info,elternbereich-f5,stand7-c,sohelfen}.test.mjs tests/module/{i01-guard,u01-guard,n01,f01*-guard,eltern-styleguide-teil1-guard,ueh-*}.test.mjs
node "$d/atlas/vergleich.mjs" "$out/ersatz" "$out/anzeigen.json"
node "$d/styleguide/pruefen.mjs"
node "$d/argus/zuordnung.mjs"
node werkzeug/testinstanz.mjs
npm test
```

[169/169](atlas/ncheck.log) gezielt am Testcommit 0e45acef81f58f6a9053b79b7871b9461e5e6dd4. [Vergleich](atlas/vergleich.mjs) aller JSON-Felder und [118/118](atlas/nneutral.log) mit den Namensersetzungen des TEST-Baus. Im Vergleich zu K01 400 unveränderte Datensätze und 16 ausschließlich mit geänderten SVG-Attributen der Uhr. Alle 416 sichtbaren Texte stimmen überein. 24 Quests, je Sprache 74 Fälle, 112 Ausgangseingaben plus 96 weitere IDs. Je Sprache 206 konkrete Hilfen gemäß R02, zwei allgemein, 110/112 Absätze positiv, davon 16 nur einmal. 16.2 verweist auf 16.1, für 22.4 fehlt der gesicherte Sachbezug. Auch 02.1 ohne Zeitanker bleibt allgemein. Keine Hochrechnung auf alle generierbaren Fragen.

[Export](atlas/anzeigen.json.gz) · [TEST-Projektion](atlas/ersatz.json.gz) · vier geänderte Aufgabentitel durch die Ersetzungen in 23.1 US q/q2 und 42.1 DE/US q2. [Testbau](atlas/nbau.log) mit 18 Suchkontrollen. Die CI läuft auf dem abschließenden Dokumentationscommit. Die GitHub-Rückgabe verlinkt die Protokolle. Wiederholungen und überlappende Reihen sind nicht addiert.

Für die T04-Bilder nach dem [Sentinel-Lauf](sentinel/replay.sh) mit den Verzeichnissen vor und ende die folgende Ergänzung verwenden. Die in der Abgabe zusammengeführten Skripte laden den Sentinel-Helfer direkt aus dem Nachbarverzeichnis. Der Aufruf protokolliert je Stand eine neue Datei.

```bash
bash "$d/sentinel/replay.sh" "$PWD" "$out/qa"
for variant in vor ende; do
  src="$out/qa/$variant"
  node "$d/atlas/t04-bild.mjs" "$src" "$out/$variant.jsonl" "$(cat "$src/commit")" "$(sha256sum "$src/index.html" | cut -d' ' -f1)" "$out"
done
```

## Erstbefunde und Schutzwirkung

- [Erstlauf](atlas/nfirst.txt) am Zwischenstand 851b72a8 vor dem Abgleich der Tests. 155/165. Zwei Prüfungen verlangten die alte Kurzform, acht erkannten die neuen Produktbytes bzw. Funktionen. Die Hilfetests prüfen nun den vollständigen Titel. Die Vorgänger bleiben separat gepinnt. [Wiederholung](atlas/nsecond.txt) der betroffenen Gruppen 16/16. Die [neue Schutzprüfung](../../../tests/module/n01.test.mjs) vergleicht zusätzlich die übrigen Zeilen mit K01. Die [Rückführung](../../../tests/n01-inversen.mjs) akzeptiert nur den vollständigen SHA-256 und bei Einzelfunktionen nur die festgehaltenen Methoden. Unbekannte Änderungen an Lernlogik, Zuordnung oder Nachbarfunktionen erreichen die historischen Prüfungen weiterhin.
- [Neue Tests, erster Entwurf](atlas/nmodtest.txt) 1/3. Der Kommentar vor einem neuen Helfer fehlte in der Abgrenzung. Der Sprachschlüssel der Testumgebung erhielt zunächst keinen Speicherpräfix. Nur das Testskript korrigiert. [3/3](atlas/nmod2.txt), danach mit dem Layouttest [4/4](atlas/nlay1.txt). Die neue Browserprüfung fordert die tatsächlichen Überschriften, richtige Spalten, passende Werte und kein Abschneiden.
- Die engste Protokollvariante erforderte zusätzliche Zellabstände. Die erste Version der Elternuhr ließ die Ziffernknoten im Zugänglichkeitsbaum stehen. [Sentinel](sentinel/QA-Bericht.md) trennt einen falschen Test zur allgemeinen Kurzhilfe, einen unpassenden Vergleich des gesamten SVG, die Ziffernprüfung und die Bildwiederholungen. Bei der Archivierung wurde eine Leerzeile in isoliert.mjs von Leerzeichen befreit und die Prüfsumme aktualisiert. Auch das [Protokoll der Atlas-Gegenprobe](atlas/nreplay.log) ist am Zeilenende bereinigt.
- [T05](argus/T05.md) umfasst absichtlich ausgelöste Fehler. Gezielte Uhrsteuerung und Gegenläufe verwenden lokale Testkopien oder einen Import-Hook. Die ursprüngliche Prüfdatei und Produktlogik sind unverändert. Keine Behauptung, dass die alte 13/14-Abweichung zweifelsfrei dieselbe Ursache hatte.

**Rücksetzung** · Zum Reproduzieren der Basis einen separaten Arbeitsbaum mit `git worktree add --detach <freies-Verzeichnis> 3b911a6b56adae6a566331e56f6b4e3c76630be4` anlegen. Eine spätere Rücknahme im Entwurf erfolgt bei Bedarf durch Gegencommits in umgekehrter Reihenfolge. Den bereits abgenommenen K01-Verlauf bewahren. Es gab keine Migration und keine Bereitstellung.

## Nachtrag zum ersten CI-Lauf

[GitHub-Gruppe 1 auf 090e2ee3](https://github.com/pahlborn/bis-school-app_src/actions/runs/50286892968/job/155106986740) hat in tests/elternbereich-f6.test.mjs Zeile 92 nur zwei der mindestens drei erforderlichen Verweise erkannt. Der bisherige Suchausdruck erfasste ausschließlich mit Symbol eingeleitete Ziele. Die korrigierte fünfte Regel nennt die tatsächliche Überschrift ohne Glühbirne. Der erste Lauf ist als Fehler erhalten.

[Nacharbeit T04](https://github.com/pahlborn/bis-school-app_src/commit/e9b5dd1b8a0f1ee0d01d6c68ce37afa40abef6d4) · Der Prüfweg sammelt die Überschriften auf den geöffneten Fachseiten und prüft das vollständige Zitat in der Elternhilfe. Der Ausdruck erkennt zusätzlich die beiden Titelanfänge in DE/US. Er verlangt weiterhin mindestens drei gefundene Ziele, jeden bisherigen Symboltyp, den tatsächlichen Hilfetitel und das Fehlen des alten Wortlauts. [Lokale Wiederholung 9/9](atlas/nf6final.log) einschließlich F5, F6, Info und N01. Die 169er-Prüfung lässt sich durch Hinzufügen von `tests/elternbereich-f6.test.mjs` im obigen Aufruf um diesen Test erweitern.

Keine weitere Änderung der Anwendung. Ein isolierter Dateiabgleich mit dem separaten #481 bei adfd8811 auf dessen Basis 282e0082 ergab genau die drei dort eingefügten Zeilen in index.html. Keine dieser Zeilen wurde in #478 übernommen.

**Unabhängige Nachprüfung** · Argus, 18.12.2026 11:41:46–11:42:28 UTC. Bestätigt für T04 mit F6-SHA-256 `ba24eea03b2621fc2fef7c9dd59f0a3583a0cc9b69cc25f4437b734409293684`. [Protokoll der Gegenproben](atlas/argus-f6.log). An denselben Browserdaten ohne Vorname wurden vormals je zwei und jetzt je drei verschiedene Ziele gefunden. Zwölf simulierte Abweichungen wurden abgewiesen, darunter ein veralteter Verweis, falsche oder fehlende Quest-Überschrift und zu wenige Ziele. Die gesammelten Info-Texte enthielten in dieser Probe keinen entsprechenden Titel. Der separate Zusatzdialog ist in der Sentinel-Prüfung belegt.

## Wiederholung der Vorlagenprüfung

Beim Wiederholen auf [1f5be7f8](https://github.com/pahlborn/bis-school-app_src/commit/1f5be7f8328719163c9b01034b202a2e7ebd7d49) waren 170/170 App-Prüfungen erfolgreich. Danach wartete die separate Vorlagenprüfung einmal vergeblich auf die Themenzeile. Der automatische Tastendruck konnte sich mit der Fokusrückgabe des PI-Dialogs überschneiden. Chromium meldete in einem von 30 instrumentierten Aufrufen folgende Reihenfolge.

```text
focusin/piClose click/piClose focusin/piOpen focusin/f17tile close/piDoc focusin/piOpen keydown/piOpen click/piOpen focusin/piQuery
```

Der Tastendruck öffnete das Register erneut. Die unabhängige Variable war das Abwarten des close-Ereignisses vor dem Wechsel zur Fachkachel. Mit diesem Schritt öffnete sich die richtige Fachseite 30/30 Mal. [Der Prüfweg](styleguide/pruefen.mjs) wartet jetzt auf das Ereignis und verlangt zusätzlich den Fokus auf piOpen. Zwölf vollständige Einzelläufe entsprachen danach jeweils dem [Sollprotokoll](styleguide/pruefung.txt). Keine Änderung der Vorlage oder der Anwendung. Die unmittelbare programmatische Fokusverlagerung vor Abschluss des Schließens bleibt im Ausgangsstand als Sonderfall nachvollziehbar.
