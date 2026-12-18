# [BQ:477:QA:QA_REPORT:V4] · Bedienwege und Regression

Sentinel · 17.12.2026 · U01 R01 · Vorprüfung und Nachlauf · PI 03 und PI 08 · synthetische Daten

**PASS_WITH_LIMITS für die geprüften Wege auf c1f9c375.** Der unerwartete Wechsel beim Widerruf auf einer Alt-URL ist in beiden Rückwegen behoben. Die [Auswertung](Auswertung.txt) bestätigt die jeweiligen Teilprüfungen. Der historische Erfolgstext bleibt ein redaktioneller Hinweis. Technische Rückgabe an Atlas1-BQ zur Weitergabe an Atlas0-BQ. Keine Freigabe zur Auslieferung.

**Prüfbereich.** Vergleich der lokalen Stände von #475, erster Probe und Nachlauf. Bewertung nur für die ausgewiesenen Prüfungen. US03 aus #474, die Vollregression, die Sichtprüfung und die unabhängige Abnahme sind getrennte Arbeitsschritte.

| Stand | Git | SHA-256 index.html |
|---|---|---|
| alt | `3967a661cf022ccc6b5e02f78a620fac4f1bfd63` | `8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d` |
| probe | `9da248e84eb7601248e1e7eeaae58a7b2623f71d` | `4eb6aa8f19a5a3407827830d8fc76d7aed74102c95700ddf33af92ffeece4351` |
| post | `d837b838803395cc0a1678465649fa75a6deac1d` | `0c093c85b40c3c58288cfe1e93374be15524b8da3e088394485f076275176d79` |
| r3 | `3bf91a5b9a60051e4ad24611a45b1fd99c2f9345` | `c1ec040b771def7b41b2b44d5a5435e0dd7f85ee736c6b6e21e5efadd9ce1342` |
| r4 | `c1f9c37518fe4d9a7ed665f64efb16584de57266` | `944271e66c86bbedd570a79dbd8ccaffc707d0c6f7cf940ea91c534e1cc50f81` |

Grundlage sind [U01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7806262941), ATLAS-EL R03 @6b321cdf, #460 @c2d577a8 mit R07.18, Kapitelzielen und Einzelentscheidungen, #472 @236c22d5 mit AGENTS, Register R02 und Textleitlinie sowie I01 und den T-Befunden @d0dc15fe. Lokale Volltexte mit 33/33 gültigen SHA-256-Prüfsummen. Getrennte Agentenprüfung der Oberflächen. Keine Familienbefragung.

## Erstbefunde und Vergleich

| Prüffall · Schlüssel in den Rohdaten | alt | probe | post | r3 | r4 |
|---|---:|---:|---:| ---: | ---: |
| Rückwege · nav, DE 390 hell und US 1280 dunkel | 0/12 | 12/12 | 12/12 | 12/12 | 12/12 |
| Rückwege · mat, DE/US × 320/390/820/1280 × hell/dunkel × Tastatur/Touch × 3 Wege | 0/96 | 96/96 | 96/96 | – | 96/96 |
| Elf Fälle · ak, Eltern und Lehrkraft, DE per Eingabe und US per Touch | 0/44 | 44/44 | 44/44 | 44/44 | 44/44 |
| Elf Fälle über sichtbare Maths-Kachel · kachel2, DE per Touch und US per Leertaste | – | 44/44 | 44/44 | 44/44 | – |
| Doppelter Themenlink, Verlauf und Zugriff · son | 3/8 | 8/8 | 8/8 | 8/8 | 8/8 |
| Karte 1, Interessen und Frage je Kind · u | 32/32 | 32/32 | 32/32 | – | – |
| Kalenderwechsel in offenen Karten · mid | 0/6 | 6/6 | 6/6 | – | – |
| Bestandstests · schutz | 83/83 | – | 83/83 | – | – |
| Projektprüfungen F-014 und F-016 · zusatz | – | 11/11 | 12/12 | – | – |
| Z06-A und Rechte · roll | 267/267 | – | 267/267 | – | – |
| Erste Erfolge und heutiges C · e | 16/16 | – | 16/16 | – | – |
| Protokoll und schmale Breiten · css | – | – | 8/16 | 16/16 | – |
| Zwei Freigaben, Widerruf auf Alt-URL · w | – | – | 8/11 | 9/11 | – |
| Wiederholung mit Kind und Trefferwert · w2 | – | – | – | 9/11 | 11/11 |

Ein Strich kennzeichnet nicht ausgeführte Kombinationen. Die kurze Stichprobe nav und die breitere Matrix mat verwenden unterschiedliche Fensterhöhen. Die Läufe überschneiden sich inhaltlich.

**US02 Z01–04 / S01–04.** Unter Maths → Time & Numbers → Details zum Übungsstand → Aufgaben ansehen führt im Altstand Browser-Zurück oder Beenden zum oberen Seitenrand. In DE 390 px fiel die Scrollposition von 1433 auf 0, in US 1280 px von 1128 auf 0. Die geöffnete Themenkarte, das Daten-Detail und die Lernwerte blieben erhalten. Beim Rückweg aus dem Themenlink in Karte 1 blieb die Position bei 208 bzw. 77, der Fokus lag auf BODY. Im Prüfstand kehren beide Wege nach zwei Darstellungszyklen und nochmals nach 300 ms an die richtige Stelle zurück. Vergleich innerhalb von 2 CSS-px für Fensterposition und Auslöser, Fokus auf dem konkreten Element. Identischer Text an zwei Links im Stärken- und Schwerpunktabschnitt führt jeweils wieder zum gewählten Link. Sonderfall bei 320 px und Schrift am Wurzelelement 24 px, zusätzlich Browser-Vorwärts und Beenden per Leertaste.

Die Direktwege decken Z01–05 und Z07–12 ab. Verlaufstext mit Herkunft, Datum und Pausenhinweisen in allen 44 Paaren identisch. Neun Datenfälle pro Kombination hatten vorher ungenaue Erstversuchszeilen und keine eindeutige Erklärung der automatischen Lösung nach einer falschen Antwort. Die Kontrollen vergleichen Zähler, die drei tatsächlichen englischen Hilfetexte und die Erklärung automatischer Tipps. Z01–05 mit ergänzten protokollierten Lösungen ergaben 1×/1×/2×, Z08–11 mit protokolliertem Tipp 1× und zwei unbekannte Werte. Z07 ohne Ergebnisse und Z12 ohne Einzelbelege zeigen keine erfundenen Nullwerte. Der Vortest ak-pilot mit Z01/Z12 blieb im Altstand 0/8 wegen der Rückwege.

Beide Stände öffneten alle 44 Vorschauen und 22 Elternblätter mit sechs Aufgaben im richtigen Thema, Schreibauftrag, Druckschaltfläche und zwei Druckseiten. Lehrkräfte erhielten keine Blattaktion. Der Blattdialog gab den Fokus zuvor in 0/22, danach in 22/22 Fällen an die Blattaktion zurück. Der Zugriff auf eine fremde Direktvorschau und die Rückkehr nach Ablauf wurden in beiden Ständen verweigert. Eine bereits sichtbare Schaltfläche ließ sich in #475 nach Ablauf noch zum Start verwenden. In der Probe endet auch dieser Weg mit fokussiertem Sperrhinweis ohne direkt sichtbare Angaben zum zuvor gewählten Kind. Keine Aussage über eine automatische Sperre mitten in einer geöffneten Aufgabe.

**Erstabbruch der ergänzenden Kachelprüfung.** Die v1-Prüfroutine verwendete die Leertaste auch für den HTML-Link „Overview“. Das löste keine Navigation aus. Nach elf abgeschlossenen Fällen und dem ersten US-Blatt wartete der Test vergeblich auf die Kachel, Exit 2. Die [Erstausgabe](Kachel-Erstlauf.txt) und der Datensatz kachel bleiben erhalten. Mit `python3 kachel.py --v1` lässt sich diese Fassung erzeugen. kachel2 nutzt die Eingabetaste am Link und unverändert die Leertaste für Schaltflächen und Details. Der vollständige Wiederholungslauf auf demselben Stand bestand 44/44. In der jeweiligen zweiten Route sind Bedienart und Ausgang der Vorschau pro Fall vertauscht. Keine Änderung der App oder der fachlichen Erwartungen.

**Z06-A und Rechte.** Auf #475 und d837b83 jeweils 200 Karten in 267 Kontrollen aus dem N01-Lauf. Die App ordnete sechs korrekte Erstversuche am 10.12. vor die Schulevaluation vom 12.12. ein. Stichtag 16.12.2026. Am 25.11. geübt ergibt 21 Tage ohne Pause, am 24.11. 22 Tage mit Pausensymbol bei unveränderter Einstufung. Am gleichen Tag, später, bei unbekannten Zeiten oder anderer Schulaufgabe keine fälschliche zeitliche Zuordnung. Gegenprobe [C vor schulischem M](Quelle.png) mit 4/6. Insgesamt je 120 Detailbedienungen mit Eingabe und Leertaste, 28 Quellenrückwege mit sichtbarem Fokus, 24 Kindwechselkontrollen und 26 abgewiesene Direktwege. Nur Lernrecht blendet Schuldaten aus, isoliertes Schulrecht Lernkarten. Fremdes Kind, fehlende, abgelaufene und widerrufene Freigabe mit expliziter Kindkennung gesperrt. Kontrollweise eingeschobener Text und Verbindungslinie nur im lokalen Browser erkannt und wieder entfernt.

**Getrennter redaktioneller Altbefund.** Rounding Road mit erstmals erreichtem Extending vom 30.11. und aktueller Einstufung C am 10.12. zeigt weiterhin [„Extending seit 30.11.2026“](Erfolg.png). Das kann Fortbestand nahelegen. Dasselbe Risiko besteht bei „sicher seit“. Für #475 und d837b83 blieben die historischen Werte und das C getrennt sichtbar. Ohne gesichertes Datum keine Erfindung, ohne Übung keine sichtbare Auszeichnung. 16 Fälle pro Stand, DE/US, 320 hell und 768 dunkel. Redaktionelle Entscheidung bei Atlas0-BQ.

**Änderung d837b83 → 3bf91a5.** Der [Quellenvergleich](Quellvergleich.txt) beschränkt die App-Änderungen in index.html auf die schmale Hilfetabelle und die Kindbindung bei Vorschau und Blatt. Außerhalb der elf Änderungsblöcke sind die Bytes gleich. Git-Objekte der Module, Inhalte, CSS-Bausteine und verwendeten Projekteingaben identisch. Getrennte Änderungen an anderen Tests und Workflows sind aufgeführt. Die betroffenen Bedienwege wurden erneut ausgeführt. Der technische Sollwert der neuen Innenabstände gilt bei einer Containerbreite bis 300 px. 320/360 px ergaben 254/294 px Containerbreite und die neue 6/2- bzw. 2/6-px-Regel. Bei 390/820 mit 324/486 px blieb das breitere Layout erhalten. Prüfung in DE und US mit Wurzelschrift 100/150 %. Die acht Abweichungen des Vorgängers betreffen die vorgegebene Regel. In dieser Messreihe hatte auch der Vorgänger keinen messbaren horizontalen Überlauf.

**Gegenprobe beim Widerruf ohne Kindkennung.** Zwei synthetische Kinder besitzen getrennte Lernfreigaben für eine Lehrkraft. A hat 6/6 und M, B hat 0/6 und RS. Nach Auswahl von A Wechsel zur Alt-URL `#eltern/fach/maths/numbers` ohne `?kind`. Lokaler Widerruf von A durch Änderung der vorbereiteten Freigabe im Testprofil, B bleibt berechtigt. Bei Widerruf vor dem Start öffnete d837b83 die Vorschau von A noch. 3bf91a5 sperrte den Start. Bei Widerruf während der Vorschau ergaben Beenden und Browser-Zurück auf beiden Ständen ein automatisch geöffnetes Thema von B. Der erwartete Sperrhinweis fehlte. In r3 bestätigte w2 nach zwei Darstellungszyklen und 550 ms die Auswahl B mit korrektem B-Ergebnis, ohne sichtbaren Hinweis auf A. Dies ist ein unerwarteter Kontextwechsel. Kein Nachweis fremder oder falsch zugeschriebener Werte auf r3. Alle drei gezielt geöffneten Vorschauen für B blieben erreichbar.

**Abschluss der Gegenprobe.** Auf c1f9c375 bleibt die Rückkehr an das ursprünglich gewählte Kind gebunden. Die identische Prüfung w2 bestand 11/11. Beim Widerruf vor Öffnung, bei Beenden und bei Browser-Zurück erscheint der Sperrhinweis. Weder Vorschau noch Daten-Detail öffnen sich. Bei einem vor dem Start widerrufenen Zugriff zeigt die Kindwahl bereits B, bei der Rückkehr bleibt sie leer. Die weiterhin freigegebene Vorschau von B lässt sich anschließend bewusst auswählen. Die regulären Rückwege und Direktaktionen wurden erneut geprüft. Der [Vergleich mit d837b83](Quellvergleich-R4.txt) zeigt die betroffenen Blöcke und unveränderten Quellen. Gegenüber r3 kam in der App nur die gespeicherte Kindbindung am Ursprung und ihre Auswertung bei der Rückkehr hinzu. Weitere Änderungen betrafen Testdateien, darunter die Wahl der Modulversion bei historischen Eingaben. Die vollständige Rollenmatrix ist für d837b83 belegt.

**F-014 und F-016.** Der Zusatzlauf prüft über die Projektfälle die bestätigte Uhrzeit bzw. den ersten Fehlschlag ohne Zeit, laufenden Abgleich, Fehlermeldung, Tastatur-Neuversuch, Wartefrist, automatische Erholung, Infotext und Handbuch. Zusätzliche Fälle für Tagesfrage, Hilfe und Handbuch, Extraschalter, Rollenwechsel und Sperre der Lehrkraft. Die beiden lokalen Bauarten in F-016 verwenden ausschließlich die Projekt-Hilfen. Im Nachlauf kam eine Kontrolle für den Timer in aktiven und verlassenen Ansichten hinzu.

**Karte 1 und T-001 bis T-010.** Zwölf Profile und vier wiederholte Wechsel je Sprache ergaben denselben Kartentext in alt, probe und post. Symbole abhängig vom Inhalt (T-001), Zielmarkierung und bedingte Erstversuchsprognose beim aktiven Schulziel ohne zusätzlichen Balken (T-002, T-008), Professor mit drei verknüpften Tabellenüberschriften, Legend ohne nächste Stufe (T-003). Bei zwei gleichzeitigen Erfolgen gab es eine Stärkenüberschrift mit zwei unterschiedlichen Themen (T-004). Ein absichtlich technisch benannter Profilwert blieb sichtbar. Bei fehlendem Namen lautete die Anrede „Ihr Kind“ bzw. „Your child“ (T-005). Ein Eintrag ohne sicheres Datum lieferte einen eigenen Hinweis, ein leeres Profil eine einzelne Leermeldung (T-006/007). Ein absichtlich eingetragener Zusatz „(Lesen)“ stand einmal im Kopf (T-009). Bei gleicher letzter richtiger Antwort blieben bei 4/6 die Stärken Units und Round sichtbar, bei 6/6 erschienen Numbers und Units. Sperren von Units entfernte es aus der Anzeige (T-010). Teilstände, Lade-/Fehlerzustände, Sechs-/Sieben-Tage-Grenze und schneller Kindwechsel zusätzlich über die Bestandstests. Keine pauschale Schließung redaktioneller und gestalterischer Hinweise.

**Karte 3.** Bei 0, 1, 6 und 8 Bewertungen stellte die Karte stets höchstens die sechs jüngsten Einträge in umgekehrter Eingabereihenfolge dar. Der Zwischenraum zwischen den sechs Einträgen bei acht Bewertungen fiel in DE 390 und US 1280 von 28 auf 12 CSS-px. Anfangsabstand und vollständiger Bildvergleich liegen bei Nova.

**Karte 4.** Die Kinderkarte fehlte im Altstand, die bereits geöffnete Elternkarte wechselte nicht auf die nächste Frage. In der Probe folgten beide Karten der unveränderten englischen Frage im Katalog. Los Angeles am 29.02.2028 abends, 60 → 61. Kiritimati am 31.12.2026, 365 → 1. Berlin nach der Zeitumstellung am 25.10.2026, 298 → 299. Der per Leertaste geöffnete Starttipp schloss sich, beide Kennzeichnungen blieben sichtbar. Keine Antwortfelder, direkte Verlinkung, Bewertung oder Änderung von localStorage und sessionStorage in der jeweiligen Zeitprobe. Wechsel zum Kind mit ausgeschaltetem Extra blendete die Elternkarte aus.

**Registereinsatz.** U01 · #472 @236c22d5 · US02 und F-016 · Kinder und Eltern · nachvollziehbare Begleitung · Sentinel · Register R02 · BQ-S01 R01 und BQ-S11 R02. S01 wirkte auf die Gegenprobe von Erstversuch und tatsächlicher Hilfe. Eine angezeigte Lösung belegt keine bewusste Anforderung und kein Fähigkeitsurteil. Bei F-016 ist das Ziel, eine eigene Vermutung zum Tagesthema zu entwickeln. „What comes to mind?“ / „Was fällt dir dazu ein?“ eröffnet das Gespräch. Beobachtbares Zeichen wäre ein vom Kind vorgeschlagener Weg zum Prüfen der Vermutung. S11 führte zur Prüfung der offenen Frage, des freiwilligen Starttipps und der fehlenden Antwortpflicht. Keine Antwort eines realen Kindes erhoben. Bedienung und technische Hinweise nach Basisrolle und Textleitlinie. S02 R01 im Register gelesen, keine eigene Mathematikhilfe oder US03-Fachabnahme.

## Nachvollziehen

Bei der Rohdatenauswertung fehlte zunächst der noch laufende Schutztest. Danach scheiterte die [erste Auswertung](Auswertung-Erstlauf.txt) der vollständig vorhandenen Messungen am kleingeschriebenen Suchbegriff „grade-level“. Die acht US-Fälle Z08–11 haben die Überschrift „Grade-level questions“ ohne weiteren Einleitungssatz. Die korrigierte Kontrolle verlangt die vollständige Überschrift in jeder Sprache. Die Browserdaten blieben unverändert.

Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 unter Linux. Die Skripte nutzen die lokalen Hilfen des Projekts mit isolierten Browserkontexten, temporärem Loopback-Dienst und ausschließlich synthetischen Konten, Zeitpunkten und Protokollen. Feste Uhr oder gesteuerte Mitternacht. Bei den Rollenprüfungen echte lokale Anmeldung und Berechtigungsstruktur mit vorbereiteten Lernwerten. Keine externe Backend-Verbindung, keine Echtdaten, keine reale Veröffentlichung. Berührungen in Chromium mit `hover: none`, keine Messung an physischer Hardware, unter Safari, mit VoiceOver oder an einem Drucker. Lokale Speicherkontrolle je Prüflauf gemäß den Feldern im Skript. Browser und Testdienste werden beendet. Beginn, Dauer, Versionen, Vor- und Nachzustand, Rohwerte und Exitcode in [alt.json.gz](alt.json.gz), [probe.json.gz](probe.json.gz), [post.json.gz](post.json.gz), [r3.json.gz](r3.json.gz) und [r4.json.gz](r4.json.gz). Jeweils ein JSON-Objekt mit den Tabellenschlüsseln. Exit 1 kennzeichnet fehlgeschlagene Anforderungen, Exit 2 einen abgebrochenen Messlauf.

Die Variablen APP, COMMIT und SHA stehen für den sauberen lokalen Arbeitsbaum, den vollständigen Git-Stand sowie die zugehörige index.html-Prüfsumme der Tabelle. OUT ist ein neuer Ordner außerhalb des Arbeitsbaums. Die Browserabhängigkeiten müssen für das jeweilige Skript auflösbar sein. Beispielbefehle aus dem Nachweisordner, jeweils mit eigenem Ausgabeordner.

```bash
mkdir -p "$OUT"
for name in rueckweg aktionen sonderwege uebersicht mitternacht
do
  node "$name.mjs" "$APP" "$COMMIT" "$SHA" "$OUT/$name"
done
node rueckweg.mjs "$APP" "$COMMIT" "$SHA" "$OUT/mat" matrix
node aktionen.mjs "$APP" "$COMMIT" "$SHA" "$OUT/pilot" pilot
node erfolg.mjs "$APP" "$COMMIT" "$SHA" "$OUT/e"
node schutz.mjs "$APP" "$COMMIT" "$SHA" "$OUT/schutz"
node "$APP/docs/pruefung/2026-12-17-f018-n01/sentinel/rollen.mjs" "$APP" "$SHA" "$OUT/roll" integration
# Ab dem Prüfstand
python3 kachel.py > "$OUT/kachel.mjs"
node "$OUT/kachel.mjs" "$APP" "$COMMIT" "$SHA" "$OUT/kachel2"
node zusatz.mjs "$APP" "$COMMIT" "$SHA" "$OUT/zusatz"
# Ab d837b83 ergänzende Gegenproben
node schmal.mjs "$APP" "$COMMIT" "$SHA" "$OUT/css"
node widerruf.mjs "$APP" "$COMMIT" "$SHA" "$OUT/w"
node widerruf2.mjs "$APP" "$COMMIT" "$SHA" "$OUT/w2"
python3 quellen.py "$APP"
python3 quellen.py "$APP" c1f9c37518fe4d9a7ed665f64efb16584de57266
# Mitgelieferte Rohdaten der Vergleichsstände
python3 vergleich.py
```
