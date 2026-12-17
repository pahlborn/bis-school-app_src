# [BQ-LL-G3:BQ-LL-G3-MOCK-20261216-21:QA:QA_REPORT:V1]

## 1. Header und tatsächlicher Empfang

Tatsächliche unabhängige native Codex-Sentinel-Instanz `/root/sentinel_ll2_full_20261216`, Auftraggeber/Empfänger Atlas `/root`, technischer Owner `/root/dev_lernlabor2_owner_20261216`. Kein Claude-/Forge-Lauf. Epic BQ-LL-G3-E1, Ziel V2 unverändert. Modell-, Kosten- und Hostfelder bleiben unbekannt.

Den [vollständigen Auftrag …-21 V1](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787556510) und ATLAS-EL R03@`6b321cdfbfd12bd53513593101fe8397f84bbdff` vor Prüfung vollständig selbst gelesen; Sentinel-Skill angewandt und QA-Vertrag für diesen Auftrag erneut gelesen. Empfang/maßgebliche Regel tatsächlich an Atlas gemeldet: exakte Version, eigene begrenzte Ausführung, kein Count oder Carry-over als neue Vollserie, keine Fix-/Freigabevertretung. Basis bleibt mein vollständiger [R1-FAIL-Bericht](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7785516495); keine rückwirkende Änderung dieses Urteils.

Geprüft: ROOT **61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9**, `docs/prototypen/lernlabor2.html`, **3,393,554 Byte**, SHA256 **214904b0f3f389a762f468db8df24a5635c5ccfdc257841219c856b4eef0a71b**. Eingaben per `git show REF:PFAD` im Speicher gelesen. Keine originalen HTML-/Quellkopien außerhalb des Produktrepos neu angelegt; ein ausdrücklich erlaubter echter Browserdownload bleibt als Testartefakt erhalten.

Datum16.12.2026. Node24.22.1, vorhandenes Playwright1.56.1, echter Chromium156.0.8078.79. Frische Offline-Kontexte/Seiten, identische Freeze-Bytes über setContent, alle Ressourcenanfragen protokolliert/gesperrt. Tatsächliche UTC-Zeitstempel der Ausführung stehen in den JSONs; kein Gerätetest oder Livekonto.

## 2. Urteil

**PASS für den ausdrücklich begrenzten R3-Nachprüfumfang.** Alle erforderlichen Deltafälle dieses Auftrags bestanden. Keine neuen Produktbefunde. Die ursprünglichen konkreten Sentinel-Befunde Suche, Papier-/Support-Rückweg, Erwachsenennotiz und Gedicht-Hilfe sind im tatsächlich geprüften Umfang behoben.

Dies ist kein stellvertretendes Gesamturteil für Nova/LEXA/Argus und keine vollständige semantische Neuabnahme aller 129 Arten/344 Wege. Die früheren 708 Antwortfälle und 1376 Source-Anfangs-/Leer-/Fehlproben wurden **nicht** wiederholt oder auf neue HTML-Bytes umdatiert.

## 3. Abdeckung und Carry-over

Eigene Ausführung: 14 fokussierte Browserfälle, fünf zusätzliche Herleitungs-/Regressionsfälle, 15 negative Bindungsfälle und eine wirksame Browser-Caret-Mutation. Gezielt geprüft wurden reale Kartenwahl, getippte Suche, Normal-/Leer-/Fehler-/Korrekturablauf, eigene Wegzustände/Sprachen/Varianten/Reset, Papier/Hint/Parallel/Lösung, echte Downloads, beide F01-/F02-Varianten sowie betroffene BQ-Antwortformen. Kein Ownerlauf als eigene Ausführung übernommen.

Eigener Versionsvergleich (`inputs-binding-result.json`):

- Source-R2-Matrix, Roh-BQ-Inventur/Studios, Daten-/Raummodelle, Dispatcher und HTML-Helfer sind bytegleich zum R1-Freeze13f900b. Matrix-SHA bleibt7ce472df…9c8, BQ-Inventur2a2abf48…7c61.
- Alle 708 kompilierten Fragen sind nach Entfernung ausschließlich der neuen `mockOpenHint`-Annotation identisch mit dem R1-Bestand. Alle Katalog-IDs/Beispielzahlen sind identisch.
- BQ-Funktionstexte `initial`, `reduce`, `evaluate`, `solution`, `parallel` unabhängig exakt gehasht und gleich. Die BQ-Generierung änderte im Modell lediglich eine englische Studio-Grenzerklärung. Keine geänderte numerische Antwortregel gefunden.
- Numerikmodell-Diff ist auf F02-Regelermittlung/-bewertung/-Lösungsherleitung begrenzt; diese Fälle wurden neu ausgeführt. Renderer, Texte und gemeinsame Shell änderten sich und werden deshalb durch eigene Deltafälle statt alleinigen Carry-over abgedeckt.

Damit bleiben die alten konkreten Antwort-/Modellbelege als **qualifizierte historische Evidenz** nutzbar. Der Vergleich ersetzt keine neue breite Shell-/Bild-/Semantikabnahme.

## 4. Kriterienmatrix

| Kriterium / R3-Aspekt | Status | Eigener Beleg / Grenze |
|---|---|---|
| LL2-STATE – Suche/Caret, Korrektur, Wege, Sprache, Variante, Reset | PASS | R32/R33/R34; echter Tastaturablauf auf390/1280, getrennte Zustände erhalten. |
| LL2-E2E – Karten → Arbeit → Hilfen/Papier → Rückkehr → Downloads | PASS | R31/R33/R35, echte Auswahl und gespeicherte Bytes. |
| LL2-HELP – Fokus/Retour, bekannte BQ-Leaks, exakte Freigabebindung | PASS | R33/R36, eigenständige Binderprüfung und15 Fail-closed-Gegenfälle. Keine neue vollständige redaktionelle Inhaltsabnahme aller Hinweise. |
| LL2-UI – funktionale Karten-/Fokus-/Overlayregression | PASS | R31 bei390/820/1280; Papier/Support390/1280; alle fünf F01-Schritte ohne verdeckendes Overlay. Nova-Gestaltungsurteil bleibt getrennt. |
| LL2-COV-2 – betroffene Bestandsregression | PASS | Exakter Bestands-/Funktionsvergleich plus R31/R36/R37. 708-Antwortlauf bleibt historisch, kein neuer behaupteter Volltest. |
| F01 – sichtbarer konkreter Papier-/Partnerauftrag, Export, Grenze | PASS | Beide Varianten mit tatsächlichen rates/beats; Notiz/Flag erzeugen keine automatische Realbewertung. |
| F02 – Regel vor Anwendung, falscher Vorschlag ohne Freischaltverrat, Inversion | PASS | Beide Varianten, fehlend/falsch/korrigiert; finale freie Begründung bleibt unbewertet/discuss. |
| Build → HTML reproduzierbar | PASS | Unabhängiger Build bytegleich zum Freeze, `build-result.json`. |
| LL2-COV-1 / vollständige LL2-WAY-/LL2-TEXT-Neuabnahme | NOT_TESTED | Nicht Gegenstand dieser begrenzten Sentinel-Nachprüfung; keine Übernahme fremder Fachurteile. |
| file:-Öffnung | BLOCKED | Bekannte verwaltete Policy; keine neue Policyarbeit oder Umgehung. Nicht erforderlicher Beweis für diesen zugelassenen setContent-Auftrag. |
| Reale Partner-/Kind-/Gerätehandlung, Safari/iPad/Screenreader, Lernwirkung | NOT_TESTED | Explizit ungeprüft, keine Ersetzung durch Notizen/Flags. |

## 5. Ausführungsnachweis

**R31:** Bei390/820/1280 tatsächlich Fachkarte English, Questkarte Opinion, Art und anderes Beispiel gewählt; anschließend über Karten zurück zu Maths → Numerik/Zahlen → Zahlen lesen. Sieben Fachkarten vorhanden, eigene tatsächliche Aufgaben-/Variantenänderung und Fokus am Tasktitel, Erwachsenendetails geschlossen, kein Überlauf in diesen Proben.

**R32:** `G3-TIME-SET` wirklich zeichenweise getippt; Zeichenfolge unverändert, Caret11. Home/zweimal rechts, X in der Mitte eingefügt →G3X-TIME-SET; Backspace stellt Suche wieder her. Nichttreffer wirklich getippt, danach vorhandene ID und Aufgabe wieder erreicht. Beide Breiten bestanden. Der R1-Gegenfall TES-EMIT-3G tritt hier nicht auf.

**R33:** Leere Antwort →incomplete. Material607 selbst gebaut;608 wirklich getippt →revise, mit explizitem End/Backspace/7 korrigiert →match. Andere Tafel999, EN/DE, Reset nur dieser Tafel, Vergleich mit drei Wegen; Material607 bleibt getrennt. Anderes Beispiel805 frisch, Rückkehr zu607 unverändert.

Hint, Parallelbeispiel, Lösung und gemeinsamer Papierpanel jeweils tatsächlich geöffnet und geschlossen. Fokus auf sichtbarer Überschrift, eigener Zustand unverändert, Rückkehr an ursprünglichen Auslöser und exakt dieselbe Scrollposition. Papier-Überschrift lag nach Öffnen bei390 auf y16.03 statt früher2907px; bei1280 auf y210.78 statt früher1910px. Rückkehrwerte jeweils gleich, nicht lediglich „Panel existiert im DOM“. Offener Panel setzt den mobilen Auftrag in normalen Textfluss.

Echter JSON-Download enthält `adultNote`, eigene Papiernotiz/Flag und `paper.instruction` exakt gleich dem sichtbaren material-/taskgebundenen Text. Task-Snapshot enthält keinen privaten `seed`. Echte gespeicherte HTML-Kopie: **3,393,554 Byte**, SHA256 **9da6695fcb8db75d2a64af77d3f768fb2f357df5f5c0a42cde17534dacd92a28**; ausführbare Skripttext-Hashes gleich der Freeze-Quelle. Ihre gespeicherten Bytes auf neuer Seite geladen:309 Einträge, ein frischer Record, Materialantwort und Erwachsenennotiz leer, keine bisherigen Einträge. Serialisierungshash nicht als Bytegleichheit ausgegeben; keine erfolgreiche file:-Öffnung behauptet.

**R34/F02:** Erwartungswerte unabhängig aus beiden sichtbaren Paaren gerechnet: Variante0 12→19/20→27, Regel+7, Ausgabe42, Eingabe41. Variante1 wird im Rohbeleg ebenso aus beiden Paaren abgeleitet. Leere Regel incomplete; falsche Regel plus eigener Begründung öffnet dieselbe Anwendung ohne Korrektheitshinweis, Prüfung revise. Richtige Regel mit fehlenden/falschen Anwendungsergebnissen bleibt incomplete/revise. Im Gleichungsweg zusätzlich fehlende/falsche Umkehrung geprüft. Vollständig korrigiert →discuss, Evidenz ausdrücklich explanation-unassessed. Lösung erst ausdrücklich angefordert, beide Paare/Umkehrung hergeleitet; Antworten unverändert.

**R35/F01:** Variante0 DE390 mit A1/B2 und3 Signalen, Variante1 EN1280 mit A2/B3 und2 Signalen. Jeweils fünf tatsächliche Schritte Schreiben, gemeinsam ausführen, seriell vergleichen, ändern/vorher vorhersagen, erneut ausführen/besprechen. Jeden Schritt im echten Browser gescrollt und seine Textbereichsgeometrie/oberste Trefferfläche geprüft: sichtbar, innerhalb des Panels, kein Promptoverlay. Tatsächlicher JSON-Export des **exakten aktuellen Taskrecords** enthält denselben seedgebundenen Text. Notiz/Flag verändern keine Modellwege und erzeugen keine Checks oder automatische Realbewertung. Rückkehr erhalten.

**R36/R37:** Bekannter Gedichtfall BQ:poetry:foundation:neuland@1, Fair-Test-varCtrl@0 und CHAMP_MC@0 tatsächlich ohne offenen Hint. Ein exakt freigegebener Fall zeigt exakt den gebundenen Text, kein Ersatzhint. Je ein aktueller Auswahl-, Zahl- und Reihenfolgefall zusätzlich leer→incomplete/falsch→revise/korrigiert→match, mit echten DOM-Aktionen. Keine neue708-Serie.

**Geänderte Herleitungen:** eigener Uhr-/Skalen-/Mittel-/Modalwertdurchgang bei390. Ziel5:47 bleibt beim tatsächlichen+5-Minuten-Werkzeugschritt sichtbar und unverändert; angeforderte Uhrherleitung6:38, Skala100÷4=25/Zeiger75, Mittelwert(2+4+9)÷3=5, Modalwerte2&4 bei Häufigkeit2 unabhängig nachgerechnet und sichtbar geprüft. Eigene Antworten werden durch diese angeforderten Darstellungen nicht ausgefüllt.

## 6. Befunde und Gegenkontrollen

Keine neuen Produktbefunde innerhalb dieses Umfangs. R1-S22 Suche, S16 Papier-/Rückweg, S15 Export und S23 Gedicht-Hilfe sind in den oben bezeichneten Repros nachgeprüft; keine pauschale Schließung anderer R1-Fach-/Semantiklücken.

Eigener Binder im Speicher importiert, keine Quellkopie außerhalb Produktrepo. Positive Bindung entspricht der eingebetteten Inventur exakt:307 Texte/401 Sperren. **15 Gegenfälle** bleiben geschlossen oder werden zurückgewiesen: fehlender Review, fehlender freigegebener Fall, fehlende/stale Frage-/Hintfingerprints, stale/fehlende Quelle, falsche Inventurquelle, stale/fehlender Inventurfingerprint, fehlender reviewRef, versuchte Nullfreigabe und doppelter Fall. Konkrete Fehlermeldungen im JSON.

Die eigene Negativtesthilfe wurde zusätzlich gegen einen fälschlich alles akzeptierenden Binder geprüft: Dieser Mutant wird erkannt. Eine vor Rückgabe behobene Schwäche im Catch-Bereich der ersten Harnessfassung durfte sonst eine eigene Folgeassertion mit einer echten Helper-Zurückweisung verwechseln. Die ursprüngliche Fassung/JSON bleibt erhalten; im korrigierten Nachweis warfen die13 zurückzuweisenden Fälle ihre Fehler tatsächlich im Helper, zwei fehlende-Review/Fall-Fälle lieferten die erwartete geschlossene Menge. Kein Produktfix.

Wirksame Zustands-Gegenkontrolle: auf isolierter Browserseite die Selektionswiederherstellung absichtlich unwirksam gemacht. Baseline getippt G3 bleibt G3; Mutant wird3G und die gleiche Prüfung erkennt den Defekt. Dies belegt die Empfindlichkeit des geänderten Caret-Tests. Keine Projektdatei oder akzeptierte Kriterien dafür verändert.

## 7. Regression, Bildsicht und Ausführungsgrenzen

Eigene Harnesses: `inputs-and-binding.mjs`, `browser-delta-v1.mjs` (erster Stand erhalten), `browser-delta.mjs` (gezielte Fortsetzung), `worked-regression.mjs`; eigentliche Beobachtungen in `browser-result.json`, `focused-result.json`, `worked-result.json`, normalisierte Zuordnung in `effective-results.json`. Der effektive Umfang besteht aus14 Deltafällen plus5 Herleitungsfällen; alle gültigen Prüfungen PASS, **0 Seitenfehler/0 automatische externe Requests**. Zeitstempel, Dauer und Einzelwerte stehen in den JSONs.

Persönlich tatsächlich als Bilder angesehen: Fachkarten390, ausgewählte Aufgabe1280, fokussierter Papierpanel390, F02-Lösung Variante0, beide vollständigen F01-Panels DE390/EN1280, Uhrherleitung EN390, Skala DE390, Mittelwert DE390 und Modalwerte EN390. Andere erzeugte Screens sind Rohbelege ohne zusätzliche behauptete persönliche Sichtung.

Abgrenzung eigener Harnessfehler: Der erste R33-Adapter drückte nach neu gerendertem Prüfen ohne Positionswahl Backspace; der Cursor stand0, wodurch7608 statt607 entstand. Korrektur im Harness: explizit End vor Backspace. Der erste F01-Exportadapter nahm beim Typvergleich den zuerst angelegten Variantenrecord0 statt des aktuellen exakten Taskrecords1. Diese drei ursprünglichen Assertions bleiben als **INVALID** mit rohem FAIL erhalten und werden nicht als Produktfehler oder verschwiegene Flakiness ausgegeben. Nur R33 bei390/1280 und F01-Variante1 gezielt fortgesetzt; keine Wiederholung der bereits bestandenen Serie. `effective-results.json` bindet jeden endgültigen Test an seinen tatsächlichen Rohbeleg.

## 8. Umgebung und Buildintegrität

Eigener abgetrennter Produkt-Worktree `/workspace/work/bq-ui-mock-sentinel-r3-build-21` am exakten Freeze für den unabhängigen Build angelegt; `node docs/prototypen/lernlabor2/bauen.mjs --require-all` lief erfolgreich und erzeugte bytegleiche HTML/Manifestdateien. Eigener Build-Worktree danach clean und anschließend ohne force entfernt. Kein Reset/Löschen fremder Daten. `build-result.json`/`build-stdout.json` erhalten den Beleg.

Root-Worktree vor/nach clean, Freeze-HTML nach Prüfung unverändert3,393,554B/SHA214904b0…a71b, siehe `integrity-final.json`. Nur eigene kleine Prüfskripte/JSONs/Bilder und die begrenzten echten Downloadartefakte unter `/tmp/sentinel-ll2-21-r3`. Keine Änderung am Rootfreeze, kein Produktfix, CI-/Monitor-/Policy-/Hosting-/Merge-/Publish-/Installationsschritt. Browserkontexte geschlossen.

## 9. Evidenzgrenzen

Kein ausgeführter physischer Partnerauftrag, Kindtest, reale Messung oder Lernwirkungsnachweis. Auch ein korrekt formulierter Papierauftrag plus Notiz/Flag beweist diese Wirkung nicht. file: bleibt blockiert; setContent und Browserdownload sind reale lokale Darstellungs-/Downloadbelege mit der benannten Grenze. Keine neue vollständige redaktionelle Prüfung aller307 freigegebenen Hinweise, keine vollständige semantische Prüfung aller344 Wege und keine Umdatierung alter Gesamtbelege. Eigene lokale Ergebnisse ersetzen die anderen getrennten R3-Rückgaben nicht.

## 10. Nächster Halter und Stop

Atlas erhält diese unveränderte eigene Rückgabe, normalisierte/rohe JSONs, Harnesses und ausgewählte Bilder zur exakten Sicherung. Kein technischer Korrekturauftrag aus diesem Sentinel-Durchgang nötig; fachliche/gestalterische/sprachliche Gesamtzusammenführung verbleibt bei Atlas und den tatsächlich zuständigen Rollen. **Ein begrenzter R3-Durchgang beendet; Stop und Return.** Keine selbstständige Folge-/Reworkschleife und keine zusätzliche Freigabe im Namen Peters.
