# [BQ:477:N02:QA:QA_REPORT:V1] · Sentinel · 18.12.2026 UTC

## 1 Auftrag und Stand

[Atlas1-BQ für N02 R01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839869974) · [N01-A01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839788315) · [Nachtrag S02](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7840305101). Instanz /root/sentinel_f020, qa-agent-sentinel samt QA-Vertrag. Vorbefassung als Prüfer bei F-020, K01 und N01 T03/T04. Kein Beitrag zum Produktcode. Übernahme 12:07:45, Regelbestätigung 12:08:07, S02 nach Prüfung um 12:29. Rückgabe an Atlas1-BQ.

Im bereitgestellten Paket gelesen und geprüft. ATLAS-EL R03 und Agentarium 1.4 @6b321cdf einschließlich vier Startregeln und §3, #459 R03, Rollen R01 @34546a6, BQ-REGISTER R02 und Textleitlinie @236c22d5, Gesamtstyleguide R07.30 @bab4dd58 gemäß Stand. Die Revisionen begrenzen die Aussage auf eigene Läufe mit prüfbarer Quelle. US01 gehört zu BQ-PI05-E02 Arbeitsblätter, US02 zu BQ-PI08-E01 Start und Abgleich, Folgeprüfung zu BQ-PI03-E03 Elternhilfe. Für die Anzeige prüfte ich die Bindung an Frage, Lösung und tatsächlich gewählte Antwort, allgemeine Hilfe bei Unsicherheit und fehlende Diagnosen nach S01 R01, S02 R01, S11 R02. Technische Meldungen nach Basisrolle und Textleitlinie. Keine fachliche Freigabe, S10 offen.

## 2 Urteil

**PASS_WITH_LIMITS** für die beauftragte Verhaltensprüfung. Z06 bestand 285/285 Prüfschritte, davon 127 im Live-Bau und 158 im Testbau. Im Nachtrag b189a8e5 bestanden separat 22/22 für Dialog und Tabs, 91/91 auf beobachtbare Endzustände und drei lokale Abgleichläufe. Überschneidungen sind keine zusätzlichen unabhängigen Fälle. Kein Sperrbefund im geprüften Stand. Keine Produktabnahme.

## 3 Abdeckung der Revisionen

| Stand | Commit | Ergebnis |
|---|---|---|
| Z01 #478 | 0950d3b49ab1875939fa012a6770863e1f69c7dc | 74/96 live, 84/120 test. 58 Abweichungen einschließlich Folgefehlern |
| Z02 | 4443df5bba30edada457e6c7917edb157ef836ac | 216 Paare und 26 Kennungsprüfungen grün. 12/19 Zusatzprüfungen rot |
| Z03 | 6a1a20462814e1e2db6bd4ca51d77344257bd3f2 | 261 grün. 2/4 Restore- und 2/2 Tabprüfungen rot |
| Z04 | 3a5e15401c66ed22aaa2e739878d5840c6224bcd | 265 grün. Zusätzlich 3/10 Tabprüfungen grün |
| Z05 | 492a1801f14191a1ca708602b54a31200a5239c8 | 265 grün. Zusätzlich 4/10 Tabprüfungen grün |
| Z06 | 153e918ff99ae3b8e1a2752ac1da6b0c8be80a8e | 285/285 einschließlich 10/10 mit echten Tabs und 10/10 Fokusprüfungen |
| AX und S02 | b189a8e51f0d7e352d37032bd6920dbaf105e973 | Gezielte Nachläufe gemäß Abschnitt 2 |

## 4 Abnahmematrix

Die Belege liegen unter z01/ bis z06/, ax/ und s02/. Die Dateistämme haben je nach Bauart den Zusatz -live oder -test und die Endung .jsonl.gz. Dort stehen Handlung, Erwartungswerte, Ist-Zustand und Bildhashes. Alle folgenden Sollzustände wurden in Z06 erreicht.

| Ziel | Handlung und bestätigtes Ergebnis | Nachweis |
|---|---|---|
| US01/T01 | Vier Blätter offline in derselben Millisekunde oder mit je 1 ms Abstand. Vier IDs. Kennung in Liste, Aufgabe, Druckansicht, Dateiname und auf beiden PDF-Seiten. Doppelte Übertragung erhält jedes der 18 Ereignisse einmal. | first, code, merge2 |
| US01/T02 | Blatt 2 ausgewählt. Tatsächlich geöffnet wurde die Mitte zwischen 800 und 900. Versuch, Bewertung und Wiederholung am 17.12. gehören zu round auf Blatt 2. Blatt 4 verwerfen lässt andere Blätter unverändert. Kind A → B → A, identische ID in anderem Kind bleibt unberührt. Direkt richtig, Hinweis, Korrektur, Lösungsaufruf ergeben ok/help/help/no. Weiter ab Aufgabe 5. | first, grade2, late, tab, tabraw |
| US02/T03 | Zwei isolierte Browserkontexte desselben Kindes. Über die Oberfläche 843 statt 842 und 346 statt 347 gewählt, anschließend jeweils die Lösung auf dem Blatt geöffnet. Erneute Zusammenführung A→B und B→A mit gleicher Zeit und +1 ms. Zwei Blätter, zwei zugehörige Blattversuche und zwei Wiederholungen. Allgemeine Hilfe ohne alte 346 in DE/US. | merge2-test, Bilder merge2-test-AB-* |
| US02/T04 | Eindeutige Alt-ID bleibt verwendbar. Doppelte ID, nicht unterscheidbare Aufdrucke, nachträglich veränderte Bindung und widersprüchliche Aufgabenkennung verhindern ungesicherte Zuordnung. Gleiches Verhalten bei vollständiger und inkrementeller Auswertung nach Wiederherstellung. Unzuordenbare Blattwertungen fehlen in der Ansicht. Die Rohereignisse bleiben erhalten. | first, late, code, restore2-test, merge2 |
| US02/T05 | Echte Auswahl 89 bei Aufgabe 08.1. Direkter Lösungsaufruf auf gleicher Aufgabe unterdrückt die alte Antwort. Vergleich mit 04.1 oder anderem Thema, sieben und acht neuen Blättern, umgekehrter Doppelbelegung, neuer tatsächlicher Auswahl 87. In DE/US zur belegten Auswahl die Lösung 90 oder allgemeine Hilfe gemäß Aufgabenbezug. | turn, dupe, first |

## 5 Ausführung

Linux, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37, pdftotext 25.03.0. Nur synthetische Daten auf Loopback. Standard 820 × 1100, Zusatzproben bei 320 und 820 Pixel Breite. Blattzeit 16.12.2026 12 Uhr UTC, Seeds 476/477 und folgende. Die Aufgaben werden beim Offline-Erstellen tatsächlich erzeugt. Vorbereitete Altdaten und bridgeNext legen reproduzierbare Eingaben fest. Konten nach V1-Vorlage über kontenServer. Der Testbau-Leser liefert Projektionen des Logs. Rohdaten für die Tabs separat über Storage.prototype und eine leere gleichursprüngliche Seite geprüft.

Gültige Vergleichsläufe 12:10:07–12:26:30, AX bis 12:26:46, S02-Browserproben 12:29:42–12:31:11 und Abgleich 12:30:43–12:32:17 UTC. Erste und letzte JSON-Zeile je Lauf enthalten Version, Laufzeit und Abschluss. Exit 0 bedeutet bestanden, 1 Abweichung, 2 Abbruch. Läufe einzeln ausgeführt. Die Sammelskripte sind zusätzlich syntaktisch geprüft.

Mit lokal verfügbarem Repository samt Commitobjekten, Playwright und Chromium, Python ≥3.10, Bash, sha256sum und pdftotext im Belegordner starten. Das Ausgabeverzeichnis muss neu sein. Die Skripte kopieren benötigte Dateien per git archive. Abhängigkeiten über node_modules des Repositorys oder ein übergeordnetes Verzeichnis bereitstellen.

```bash
sha256sum --quiet --check SHA256SUMS
python3 check.py
bash replay-s02.sh /pfad/zum/repo neuer-ordner
# Historische Gegenproben einschließlich der damaligen Messverfahren
ALL=1 bash replay.sh /pfad/zum/repo weiterer-ordner
```

## 6 Erstfehler und Untersuchung

- **Produktfälle, Atlas1-BQ.** Z01 live öffnete Blatt 1 statt 2 und schrieb Versuch und Wiederholung unter numbers. Der Testbau verlor bei gleicher Zeit die weiteren Blätter. Bei doppelten Alt-IDs löschte der Klick auf Blatt 4 live Blatt 3, im Testbau beide. Trotz 18/18 Ereignissen zeigte die Hilfe 346 nach Lösungsaufruf. Gleiche Eingaben und Aufgabenhashes in Z06 überprüft. Vergleichsbilder first-live-zero-task.png und merge2-test-AB-de.png liegen in beiden Ordnern.
- **Zusatzfälle.** Z02 zeigte gleich beschriftete Altblätter, übernahm Änderungen im Bestätigungsfenster unsicher und akzeptierte eine widersprüchliche Aufgabenkennung. Z03 schloss diese Fälle, bei neu belegter ID über Restore blieben zwei Fehler bis Z04. Die Browserbestätigung in Z03–Z05 verlor unter konkurrierendem Schreiben Ergebnisse. Auch die nächste Browseraufgabe in Z05 genügte nicht. Siehe Abschnitt 7.
- **Prüfverfahren, Sentinel.** Erste Z01-Läufe grade und merge verglichen die Großschreibung von NUMBER und die A–D-Präfixe falsch. Originalprotokolle und Änderungen in grades.diff und first.diff erhalten. grade2 und merge2 lesen den tatsächlichen Wortlaut. Beim künstlichen Altbestand in turn überlagerte das Testbau-Log die gespeicherten Werte. Die letzten drei Szenarien je Bauart wurden mit exakt erhaltenem Versuch, Wiederholung und Evidenz in dupe ersetzt. Änderung in turnover.diff. Bei restore fehlte im Prüfskript die Behandlung einer leeren Ergebnisliste. Abbrüche liegen neben restore2, das die leere Ansicht explizit mitprüft. Keine Abweichung als Produktfehler gezählt, die allein daraus entstand.
- Der historische 13/14-Lauf bleibt ungeklärt. Neue 18-Ereignis-Läufe erklären ihn nicht.

## 7 Echte Tabs und Bedienung

Z06 und S02 mit zwei getrennten Chromium-Tabs desselben Kontexts. Eltern öffnen die Bestätigung, das Kind ruft die Lösung auf. Ein dritter Tab liest den Rohspeicher unabhängig. Abbrechen, Bestätigen, V1-Blatt, neues Blatt und Schreiben vor der Aktion geprüft. **Beide Bauarten erhalten die Kinderantwort auch nach Bestätigung und Neuladen.** Im Live-Bau stehen Blatt und Versuch direkt im Speicher. Im Testbau gibt es genau ein sheet_result, keinen direkten Schreibvorgang nach attempts. Der Dialog entfernt ein unberührtes Blatt im Positivfall. Escape und Abbrechen führen zum Auslöser, Bestätigung zur Überschrift. DE/US im Chromium-Zugänglichkeitsbaum mit genau einem Dialog, richtigem Titel, Blattkennung, Folge und Sprachangabe.

Historische Rohproben erfassten den Stand nach festen Zeitintervallen, unter anderem 500 ms nach Speichern und 900 ms nach Bestätigung. Sie sind als Erstbelege erhalten. Der maßgebliche S02-Nachlauf wartet auf die tatsächliche Speicherung, Dialogende, Fokus und geöffnete Elternansicht. Die drei Rohstände müssen vorher gleich sein. Der gespeicherte Kinderstand muss nach der Elternentscheidung beim unabhängigen Leser unverändert sein. Siehe s02/tabraw-* und *-s02.mjs.

## 8 Integrität und fünf Prüfregeln

[Prüfregeln F01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840277761), Rollen R01a @a53a8797 und Vorgaben 7840305101 gelesen. Prüfsummenpakete vollständig bestätigt, ursprünglich 16 und zusätzlich 3 Dateien. Hashes der beiden Listen 8980654c6800f188ead56d67dc19dad1fe43f6c92b37f352499be70420ffffed und e5213b7c24291d445ce1487ca35798a0fe130c733cea85735e6576b2753a51f0. Eingefrorene Eingaben vor und nach jedem gültigen Durchlauf geprüft. Vollständige HTML-Hashes stehen in check.py. Z06 und Nachtrag nutzen ableitung.mjs 4614baa068963b7a3b210b1d830cd6285eb1bd800101d235aa623a03f299837b und lesen.mjs 9eb0656e9270e1566d6b517dc64d3ceed0586482b8f69dffcec6ec65a7eb07a4.

1. **Datenstand.** check.py vergleicht Eingaben, Uhrzeiten, erwartete Ergebnisse und Aufgabenhashes. Zufällige IDs werden je Durchlauf an die tatsächlich erzeugten Blätter gebunden. Im S02-Abgleich vier synthetische Kinder × vier Bereiche mit verschlüsseltem lokalen Testserver. Exakte Ereignisse und abgeleitete Profile gegen die Gegenstelle geprüft. Die folgende Tabelle bezieht sich nur auf s02/sync.jsonl, Browseruhr UTC. Die Spalte ids enthält gekürzte Hashes aller Ereignis-IDs je Kind. Vollwerte, tatsächliche Laufzeit, Browserzeit und Aktionen stehen im Protokoll.
2. **Phasen.** Die echte GET-Anforderung wurde über eine Schranke angehalten. Für den Zugriffsfehler entfernte der Test den Autorisierungsheader am lokalen Server. Getrennt davon wurde ein ungültiges Lernpaket über dessen Speicher eingestellt. Der Browser verarbeitete beide Antworten selbst.

| Zustand | Browserzeit | ids | Beobachtung |
|---|---|---|---|
| Folge 2 bestätigt | 12:32 | c6415004ef | 16/16, vier Profile, kein Rückstand |
| Ausstehend | 12:33 | c6415004ef | Syncing data, Menü zugänglich, kein neuer Zeitstempel |
| Folge 3 | 12:33 | c6415004ef | 18 HTTP 401, Sync failed, Connect again und erneuter Versuch, letzte Bestätigung 12:32 |
| Ausstehend → Folge 4 | 12:34 | c6415004ef → 0512ba609f | Gültiger Zugriff. 16 neue Ereignisse in 16 Bereichen und vier aktualisierte Profile bestätigt |
| Ausstehend → Folge 5 | 12:35 | 0512ba609f | 15/16 Bereiche, eine Zurückweisung format, letzte Bestätigung 12:34. Detailklick zeigt genau einen Fall derselben Folge |
| Folge 6 | 12:36 | 0512ba609f | 16/16 bestätigt, aktueller Hinweis und Detail verschwunden, Verlauf enthält weiterhin format |

3. **Erstläufe.** Alle abweichenden Erstprotokolle und die drei Abgleichläufe erhalten. Die Zwischenstände enthalten die Bildhashes. 65 PNGs der Vergleichs- und Abschlussstände liegen bei.
4. **Untersuchung.** Im ersten Abgleich sah Sentinel nach der Anmeldung 16/16, eine letzte Bestätigung und dennoch intern teilweise. sync-proof bestätigte dieselben Kinder-IDs nach separatem Abruf. In sync protokolliert ein Beobachter zusätzlich den neuen lokalen Eintrag glance_set nach bestätigter Anmeldung. Er setzt neu auf wahr. Nach gesondertem Abruf derselben Daten ist neu falsch und der Status bestätigt. Nur dieser bestätigte Stand dient dem Vergleich. Das Feld success im Helfer bedeutet, dass es eine frühere Bestätigung gab. Für die laufende Runde zählen Status, Folge, Zeit und Daten.
5. **Endbedingungen.** S02 verwendet begrenzte Zustandsprüfungen, keine Pauschalwartezeiten. Browserfehler und ausbleibende Bedingungen brechen den Lauf ab. Verantwortlich für Verfahren und Gegenproben ist Sentinel.

## 9 Grenzen

Nur lokaler Chromium mit synthetischen Konten. Keine physische Geräteübertragung, externe Konten, Sprachausgabe, Safari, CI, Auslieferung oder Migration. T03 kombiniert die tatsächlichen Offline-Browserereignisse mit lokalem mergeLog im Testbau. Der separate S02-Transport prüft echte lokale Abrufe und Zurückweisungen für die vier Profile. Er transportiert keine T03-Arbeitsblätter. Fokus und schmale Darstellung wurden gezielt geprüft. Kein vollständiger Gestaltungsvergleich. Bei erkennbar widersprüchlichen Altblättern bleiben ungesicherte Zuordnungen unzugänglich.

## 10 Übergabe

Atlas1-BQ erhält die Skripte, Rohprotokolle, Bilder und SHA256SUMS zur unabhängigen Weiterprüfung. Keine Änderung an Produkt, Repository, GitHub oder Freigabestatus durch Sentinel. Keine Selbstabnahme.
