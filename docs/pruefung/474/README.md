> **Archiv vom 17.12.** Maßgeblich sind [Nacharbeit R01 und aktuelle Matrix](R01/README.md). Die nachstehenden Berichte, Anzeigen, Bilder und die ältere Matrix beschreiben [fefc1bd](https://github.com/pahlborn/bis-school-app_src/tree/fefc1bd91a9e16e0b349851e5d2b5b6c13454237/docs/pruefung/474). Das Manifest hier prüft die Archivdateien, das neue Manifest in R01 auch die aktuelle App.

# BQ-ÜH-001 · U01 R01 · F01 · K01

17.12.2026 · Atlas-4-WorkerBQ-Übüngshinweise an Atlas1-D zur unabhängigen Abnahme. Ziel unverändert nach [#466](https://github.com/pahlborn/bis-school-app_src/issues/466) · PI 03 R01 › BQ-PI03-E03 › F-018-US03. Eltern sehen an einer belegten Aufgabe, was gefragt war, welche Antwort das Kind zuerst gegeben hat und wie sie die Lösung gemeinsam nachvollziehen können. Die [Entwicklungsfreigabe](https://github.com/pahlborn/bis-school-app_src/issues/466#issuecomment-7804417717) behält den Entwicklungsstatus bei. Die Entscheidung über #479 liegt bei Atlas1-D. Atlas1-BQ führt nach der Abnahme mit #478 zusammen.

## Prüfen ohne Zugangsdaten

Der im [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/474) gemeldete volle Schluss-SHA ist der Bezug für den Checkout. Der Produkt- und Teststand ist `5d5c67b3d32e0b5b4c8040e272d52ea570c43efb`. Die Nachweismappe kommt separat hinzu. Vor der Abnahme den gemeldeten Schluss-SHA mit `git rev-parse HEAD` abgleichen. Volle Git-Historie für die historischen Tests verwenden. Node 22, Playwright 1.56.1, Chromium 141.

```sh
npm install --no-package-lock
npx playwright install chromium
node tests/ueh-pruefen.mjs 08.1,04.1 de 390
```

Der [Prüfweg](../../../tests/ueh-pruefen.mjs) öffnet Chromium direkt in der echten Themenkarte. Er baut die App aus diesem Checkout mit den bestehenden Werkzeugen, legt ausschließlich für den Lauf ein synthetisches Eltern-Kind-Paar an, meldet sich über die App an und klickt bis zum Beispiel. Alle Netzanforderungen bleiben abgefangen. Kein zweiter Server. Die Aufgabendaten sind synthetische gespeicherte Fälle aus der [Prüfdatei](../../../tests/fixtures/ueh-r02.json). Kein Eingriff in die Auswahllogik. Zum Zurücksetzen das Fenster schließen und den Befehl neu starten. Optional `--check` anhängen, um denselben Ablauf ohne sichtbares Fenster zu prüfen und danach zu schließen.

| Argumente nach dem Skriptnamen | Prüfschritt für Peter |
|---|---|
| `0 en 1280` | Allgemeine Hilfe ohne Aussage zur ersten Antwort. Status auch zugeklappt sichtbar. |
| `01.1,04.1,08.1 de 1280` | Nur Stellenwert und Endziffer erscheinen in dieser Reihenfolge. |
| `08.1,04.1 de 390` | Erste Wahl, Optionen, Lösungsweg und Ergebnis vergleichen. Mit Tab zu Aufgaben und Übungsblatt wechseln. |
| `40.1 de 390` | Originalkarte zur Rampe und gleichbleibende Neigung in der Lösung. |
| `31.1 en 1280` | Breite 8 cm, Höhe 4 cm und Umfang 24 cm. |
| `50.1 de 390` | Höhe des Balkens für Folie mit den vier Originalwerten vergleichen. |
| `59.2 en 390` | Anleitung bleibt deutsch. Erste und richtige Folge von der gemischten Auswahl unterscheiden. |
| `74.1 de 390` | Autor am Buch überprüfen. |

Weitere Fälle über die ID aus [matrix.csv](matrix.csv) wählen. Mehrere IDs müssen zur gleichen Quest gehören. Sprache `de` oder `en`, Breite `390` oder `1280`. Die Sprachumschaltung und Navigation bleiben in der App bedienbar.

**Separater TEST-Prüfbuild** · In #479 auf dem gemeldeten Commit den erfolgreich abgeschlossenen Lauf „Verify child first start release“ öffnen. Dessen Build-Artefakt hat den historischen Workflow-Namen `big-quest-test-0.152.2`. Inhalt und Version anhand des Commits prüfen. Lokal mit `node werkzeug/testinstanz.mjs` reproduzierbar in `dist-test/`. Nur vorhandene autorisierte TEST-Geräteverbindung und bestehendes Elternkonto mit zugeordnetem Testkind verwenden. Kein Schlüssel oder Zugangscode im Paket. Für die spätere gemeinsame TEST-Prüfung Kind auswählen › Mathematik › Time & Numbers › „So können Sie … helfen“. Ohne gültige Vormerkung allgemeine Hilfe. Bei einem eigenen falschen ersten Versuch im Testprofil nach der Synchronisation nochmals aufrufen. Für genaue Werte und vollständiges Rücksetzen den isolierten Weg oben wählen. Keine Änderung der gemeinsamen Instanz. Rücksetzpunkt für den Quellvergleich ist #475 `3967a661cf022ccc6b5e02f78a620fac4f1bfd63`.

## Belege und Grenzen

* [Matrix](matrix.csv) und [tatsächliche Anzeigetexte](anzeigen.json) aus dem Browser. 24 aktive Quests, 74 Fälle, 52 mathematische und 60 weitere Varianten. Je Sprache 112 Pflichtfälle und 96 weitere Aufgaben-IDs. Test-ID `U01-<Fall>.<Absatz>-de-q` bzw. `-en-q`, Zusatzfall `q2`. Hash über UTF-8 von `visible`, ohne zusätzlichen Zeilenumbruch. Ein Bild wird getrennt geprüft. Die 16 ohne zweite belegte ID sind in der Matrix markiert. Geänderte Antwort, Aufgabe und fehlende Zuordnung wurden auch dort negativ geprüft. Keine Hochrechnung auf alle Werte.
* [Matrix- und Gegenproben](../../../tests/module/ueh-matrix.test.mjs) mit `node --test tests/module/ueh-matrix.test.mjs`. Für den vollständigen Browserexport optional `BQ_UEH_RESULTS` auf einen lokalen Dateipfad setzen. [Browserwege](../../../tests/module/ueh-browser.test.mjs) mit `node --test tests/module/ueh-browser.test.mjs`. Die Matrix prüft im App-Sandbox erzeugtes HTML im Chromium-DOM. Der zweite Test prüft die Anmeldung, Rechte, echte Karten und Aktionen gesondert.
* Auswahl in `helpHTML(a)` aus dem Kindkontext. Die letzten 200 Protokollzeilen und höchstens 40 Vormerkungen prüfen. Jüngster passender Erstversuch, keine Rücksuche nach älteren Fehlern. Keine Blattantwort, frei erfundene Wahl oder unsichere Grafik. Erst nach fachlicher Prüfung die letzten zwei in Listenfolge. Bei Bildoptionen mit HTML, unsicherer Brücken-ID oder fehlendem Beleg bleibt die allgemeine Hilfe. Die gespeicherte ID sortiert Optionen. Die gezeigte Folge stammt aus der gespeicherten Frage, eine historische Reihenfolge vor einem späteren Mischen lässt sich nicht gesondert nachweisen.
* Z/S 01–05 und 08–09 über [Sentinel](sentinel.md) und [Nova](nova.md). Z/S 06–07 und 10–12 über [Sichtvergleich](bilder/vergleich.csv), [Uhr](bilder/de-390-Mia-clock-open-app.png), [Stellenwert](bilder/de-390-Mia-two-open-app.png), [Umfang](umfang.png), [LEXA](lexa.md) und [Argus](argus.md). 80 Zustände R07.12, R07.13 und App, 16 zusätzliche Dreierproben, 832 Breitenansichten. Chromium, keine physische Geräte-, Screenreader- oder Familienabnahme.
* Vorrang der [Wortlaute R02](https://github.com/pahlborn/bis-school-app_src/blob/8accfbb713705ba037f2b984e08149517ba4ba3c/docs/konzept/entscheidungen/440/F-018-US03-Elterntexte-R02.md) vor älteren Mustern. Der Einstieg bei 08.1 nutzt die Endziffer. Keine Knopfgrafik und kein zweiter verpflichtender Rechenweg. Erklärung und Frage stehen als ein freigegebener Absatz. Keine gesonderte Überschrift „Warum das so ist“. Die zusätzliche Rückfrage aus dem Muster erscheint nur bei passenden Daten. S10/S11 damit nicht schemagleich in allen 112 Varianten. Mobil bleiben Achsentexte teils 8–10 px klein.
* 02.1 setzt bei Noah den üblichen Morgen voraus. 22.4 setzt den Gegenstand Aufkleber voraus. 40.1 enthält bei belegter Versuchskarte den passenden englischen Originalsatz in der Lösung. 50.1 liefert bei grober Skala die genaue Wahl über die Optionen. 59.2 benötigt beide gleichzeitig angebotenen Folgen und ggf. Scrollen. 74.1 erfordert Nachschlagen oder Vorwissen. Originalaufgaben und R02 wurden nicht umgeschrieben.

## Rollen und Register

[Übernahme E01](https://github.com/pahlborn/bis-school-app_src/issues/474#issuecomment-7806444860) · [K01](https://github.com/pahlborn/bis-school-app_src/issues/474#issuecomment-7806270657) · ATLAS-EL R03 und Agentarium 6b321cd · AGENTS, Textleitlinie und [Register R02](https://github.com/pahlborn/bis-school-app_src/blob/236c22d5eae27daf47ad4c161163e3b600901eb1/docs/kompetenzen/REGISTER.md) · R06, R07.13 und R02 bei 8accfbb7, Textblob db52ecb8773917c9c2375d13ec958405bd8c0adb. Auftrag und Rückgabe für Eltern, Zweck gemeinsames Nachvollziehen. Subagenten als Codex-Vertretungen, keine Selbstabnahme.

| Rolle | Tatsächlicher Beitrag und Gegenprobe |
|---|---|
| Atlas-4-WorkerBQ | Integration, Belegprüfung, Auswahl, Datenschutz, Register und Soll-Ist-Vergleich. Keine Änderung an Aufgabenvergabe, Profilrechten, Speicherung oder Kinderhilfe. |
| Codex Fachzuordnung | [Mathematik](math-report.md) mit 8.905 Generierungen einschließlich 258 ausgeschlossener HTML-Fälle. Separater Lauf für 38–74 mit 8.975 Generierungen aus 14 Quests und 556 abgewehrten Mutationen. Bei Reibung Bremswirkung und Rollweite unterscheiden. Die Stichproben waren Entwicklungsprüfungen. |
| Technische Gegenprüfung | [Quellschutz](guard-report.md) mit Rückvergleich gegen #475. Endstand sieben Funktionsprüfsummen und eigener Dateipin. |
| LEXA | [Quellen und Lesebeleg](lexa-vorpruefung.md), [416 Wortlautvergleiche](lexa.md). Keine Vermischung von 08.1 mit 08.2. |
| Nova | [Sichtvergleich](nova.md) einschließlich markierter Abweichungen. Erste Fokusüberdeckung und angeschnittene Einheit korrigiert. |
| Unbeteiligte Instanzen | [Agentenprobe](blind-result.md) vor Argus für alle 112 Positionen mit eigener Transferlösung. Nummern in der Matrix. Zweite getrennte Probe zu 43, 58 und 89 nach Korrektur. Keine Familienprobe. |
| Argus | [Fach- und Codeprüfung](argus.md). Erstsperre 40.1. Nacharbeit und erneuter Abgleich mit sechs Karten und allen sechs Erklärungen in beiden Sprachen. 12 richtige Paarungen, 60 abgewiesen. |
| Sentinel | [Regression und Rechte](sentinel.md). Gegenproben mit gesperrtem Thema, anderem Kind, Schulkonto, Lernzugriff und Direktlink. |

**Registerzeile** · #474 U01 R01 · 8accfbb7 / 5d5c67b · 24 Quests für Eltern · gemeinsam verstehen · Atlas, Fachzuordnung, LEXA, Nova, Argus, Sentinel · Register R02 · S01 R01 an der Anleitung notwendige Vorbedingung benennen und am ersten Unterschied zeigen, S02 R01 Zeiger und Minutenabstand bei 6:25 gegenüber 6:30 sowie 60 statt 600 an 4.605 unterscheiden, S11 R02 direkt nach der letzten Ziffer fragen und an anderer Zahl begründen · Gegenprobe veränderte Rampenneigung wäre Variable · Argus mit Hinweisen, Sentinel bestanden, LEXA wortgleich, Nova mit Darstellungsgrenzen · S03 und S04 weiterhin offen, andere Fachbelege nach R06/R02. Ontario und Oxford über das Quellenregister 15a18394, keine eigene neue Primärsichtung.

## Erstläufe und Anschluss

[Erster GitHub-Lauf](https://github.com/pahlborn/bis-school-app_src/actions/runs/50059254210) auf 8d04a0f. Gruppen 1 und 6 mit zwei bzw. sieben Fehlern. Ein lokaler Validator hieß wie der MC-Generator. Nach Umbenennung greift die unveränderte Inventarprüfung korrekt. Die Quellenzeile entfällt, der beim Entfernen verlorene Vorbehalt zur schulischen Methode bleibt in der allgemeinen Hilfe. E1/E2 und der historische Darstellungsvergleich prüfen die bisherige Quelle weiterhin in den Originaldaten. Die übrigen vier Gruppen, Build und beide Bildläufe bestanden. Lokaler Zwischenlauf während der Bearbeitung mit vorübergehendem Syntaxfehler, weiteren Inventarfehlern und Zeitüberschreitung beim Backup-Hinweis. Die isolierte Wiederholung des Backup-Hinweises bestand ohne Änderung. Dieser gemischte Lauf ist kein Abnahmenachweis. Erste Matrixfassung erkannte gleiche IDs trotz gemischter Optionen und einen fehlerhaften Treffer in „untereinander“. Beides korrigiert. Danach 114/114 Matrixprüfungen und 50/50 gezielte Regressionstests bestanden. Maßgeblich sind der abschließende GitHub-Lauf und die Rückgabe mit exaktem SHA in #474.

**K01** · Separate Kopfstände und Prüfsummen. Die nur lesende Vorschau mit `git merge-tree` gegen #478 bei 0f5a63f ist in index.html bytegenau umkehrbar. Der Tagesmodul-Helfer berührt eine andere Stelle. Konflikte in `tests/f017-inversen.mjs`, `tests/f018-inversen.mjs` und `tests/module/i01-guard.test.mjs`. Atlas1-BQ kennt sie und übernimmt nach Entscheidung den gemeinsamen Quellschutz und die Integration. Kein Merge, keine Veröffentlichung.
