[BQ-LL-G3:BQ-LL-G3-MOCK-20261216-14:RA:RA_REVIEW:V1]

1. **Header / Zweck / verbindlicher Stand**

Welches genehmigte Ergebnis prüft diese Arbeit? Den ausdrücklich beauftragten Lernlabor2-Abgleich gegen **LL2-WAY und die konkrete exemplarische Quellenübernahme** aus Ziel V2 / Epic BQ-LL-G3-E1. Keine EV-Story. Der vollständige Auftrag [PR252 #7785684018](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7785684018) wurde vor Beginn selbst gelesen. Tatsächlicher Prüfer: dieselbe unabhängige native Codex-Argus-Instanz `/root/argus_ll2_sources_20261216`, kein simuliertes Zweitreview, kein Claude und kein Autor der Module. Sender/Empfänger: Atlas (MA). Prüfung am 16.12.2026 UTC; Abschlussstand 21:32 UTC.

Gelesener Governance-Stand: vollständige ATLAS-EL R03 `6b321cdfbfd12bd53513593101fe8397f84bbdff` aus der angegebenen Governance-Arbeitskopie; Rulebook §3 und §7a aus dem vollständigen Auftrag; [Argus-Skill](skill://user/6acc669a97d481919b531fd87dce0c35/review-agent-argus/SKILL.md) und dessen [Reviewvertrag](skill://user/6acc669a97d481919b531fd87dce0c35/review-agent-argus/references/review-contract.md). Eigene Start- und Befundmeldungen gingen tatsächlich an Atlas.

Einziger geprüfter Mockfreeze: **`13f900b1e0d36d622b03c1b2accce6d821ca7516`**, Repository `/workspace/work/bq-ui-mock-20261128`, Eingaben ausschließlich per `git show` dieses Commits. HTML `docs/prototypen/lernlabor2.html`: **3.329.868 Byte**, SHA256 **`ce7f97785516f90113d1875944fffe0ef939d1420051d3abcc74db3d1c224441`**. Source R2 **`d4929a2b561efdb13ba15e55bbe304e671d98049`**, JSON SHA256 **`7ce472dfe21e88d834ffc20d3937fdee7a5540d690cda94412af014f9a8109c8`**. Die Source-JSON-Bytes im Freeze sind damit identisch. Kanonisches V2-Ziel, `rueckgabe-r2.md` und beide vollständigen LEXA-/Sentinelberichte #7785515261 / #7785516495 selbst gelesen. BQ-Basis ist der beauftragte `793b95c` / `0.166.12-beta`, keine neu geprüfte Produktversion.

2. **Verdict: FAIL — begrenzt auf die vollständige Handlungs-/Quellenfreigabe dieses Freeze**

F01 blockiert die Behauptung, die Quellenhandlung beim parallelen Coding sei bereits exemplarisch übernommen. F02 ist ein begrenzter MINOR-Befund zur Regelermittlung. Die drei R2-Korrekturen sind im nachstehend erklärten Umfang geschlossen. Das ist weder eine finale Gesamtfreigabe noch eine erneute UI-/Hilfeabnahme.

3. **Coverage / eigene Belege**

- Vollständige eigene Tabelle **aller 129 eindeutigen IDs**, beide konkreten Instanzen je Art (**258**), mit wörtlichen `requiredActions`, Lernziel, tatsächlichen Handlungen/Wegebezug, beiden Papieraufträgen, fachlichen Grenzen, Quellen- und Codeankern: [129-actions-audit.md](/tmp/argus-ll2-14-20261216/129-actions-audit.md), maschinenlesbar [129-actions-audit.json](/tmp/argus-ll2-14-20261216/129-actions-audit.json). Die annotationsweise fachliche Einordnung stammt von Argus; Extraktion/Counts sind keine semantischen PASS-Entscheidungen.
- Statisch geprüft: die 60 Arten Numerik/Geld, 40 Raum/Messen und 29 Daten/Logik einschließlich Modellzuständen, Reduktions-/Bewertungslogik, Rendererhandlungen, Aufgabenvarianten sowie konkreten Papier-/Realwegen. Die drei tatsächlichen Modellfactorys stehen im HTML wörtlich. Snapshot-Hashes wurden am Ende erneut geprüft: keine Abweichung zum eigenen Eingabemanifest.
- R1→R2 tatsächlich in JSON **und Markdown** verglichen: nur die drei bezeichneten Arten geändert; übrige **126 Arten**, Quellen, 32 Quelleneinträge, 48 Erwartungseinträge, Constraints und Cautions unverändert. Vier Interaktionsfamilien sowie Metadaten/Coverage folgen diesen Korrekturen. [r1-r2-delta.json](/tmp/argus-ll2-14-20261216/r1-r2-delta.json). Die R1-Primärlektüre bleibt am Original `67839f6e88d696050d56482d8cf29f525782607d`; keine zweite Vollbuch-/Erratarunde. Für F01 wurde ausschließlich die relevante Ontario-Primärstelle Teil1/PDF143–145 nochmals direkt aus dem Original-Gitobjekt gelesen.
- **14 eigene ausgeführte Chromium-Proben an 13 Arten**, echte Kontrollen im exakten HTML, Chromium `156.0.8078.79`, 1280×1000, offline und Netzblock, **0 Requests / 0 Pageerrors**. Auswahl per öffentlichem `select()`; mathematische Eingaben, Schritte und Prüfungen über tatsächlich gerenderte Controls. Daher kein Nachweis der Suche/Navigation. [ui-probes.mjs](/tmp/argus-ll2-14-20261216/ui-probes.mjs), [ui-probes.json](/tmp/argus-ll2-14-20261216/ui-probes.json), [U03b-Script](/tmp/argus-ll2-14-20261216/ui-population-negative.mjs), [U03b-Protokoll](/tmp/argus-ll2-14-20261216/ui-population-negative.json). Alle begonnenen UI-Fälle abgeschlossen; `observed` heißt beobachtete Folge mit den dokumentierten Assertions, kein Gesamt-WAY-PASS.

| Probe | Eigene ausgeführte Folge und Grenze |
|---|---|
| U01 REORDER | Dieselben vier Summanden zu 18+2 und 7+3 umgestellt; 20+10=30, `discuss`. |
| U02 UNIT-INVARIANCE | 8 lange und 16 halb so lange Einheiten an derselben Modellstrecke abgetragen/gespeichert; `discuss`. |
| U03 POPULATION | Variante0: B zunächst gesperrt, Prognosen/Gründe, dann A/B-Statistiken und Vergleich; `discuss`. |
| U03b POPULATION | Variante1: leeres Sperren und Sperren mit nur einem Grund jeweils abgewiesen (`prediction-needed`), B verborgen. Erst beide Einschätzungen/Gründe erlauben B. |
| U04 CONCURRENT | Positionen 1/2, 2/4, 3/6 und gemeinsame/serielle Takte; `discuss`. Beide sichtbaren Wege auf tatsächlich vorhandene Befehle geprüft; kein Programmeditor. |
| U05 PAT-FUNCTION | Vorgegebenes +7 schon vor Eingabe sichtbar; Ausgabe42/Eingabe41 ergibt `match`. |
| U06 NUM-USES | Variante1: sichtbare Einheit **Perlen** korrekt, trotz stabilem internem Schlüssel `pencils`; eigene Mengenfrage, `discuss`. Gegenprobe, kein Einheitenbefund. |
| U07 FRAC-GROUP-MULT | Vier Portionen mit je drei Vierteln gebaut: 12/4=3; `match`. |
| U08 AREA-COMPARE | 6×2 geschnitten und zu 3×4 gelegt; `discuss`. |
| U09 COMPOSE-2D | Zwei Dreiecke zum Rechteck und danach Parallelogramm gebaut und gespeichert; `discuss`; Ergebnisgrafik selbst angesehen. |
| U10 PICTO-BUILD | Bildwert10, ganze/halbe Bilder für 10/15/5 gebaut; `discuss`. Dieser Status prüft keine Bedeutung frei eingegebener Beschriftungen. |
| U11 CODE-CREATE | E,E,N selbst angefügt und ausgeführt; tatsächlicher Rasterpfad B2→C2→D2→D3, `match`. |
| U12 CHANCE-DESIGN | Weitere gültige Verteilung 4grün/3rot/1blau/0gelb statt Musterlösung5/2/1 gebaut; `match`. |
| U13 MODEL-CYCLE | Fragen/Annahmen/Maßstab, unbrauchbarer erster Plan 2/6 erreichbar, geändert und erneut geprüft:6/6; `discuss`. Kein Nachweis realer Nutzbarkeit/SEL. |

Die 13 Typen sind keine zufällig gezählte Repräsentanzbehauptung: Sie betreffen die drei R2-Änderungen, den strittigen Coding-/Funktionsbefund und verschiedene konstruierende, darstellende, offene und modellierende Handlungen. Für alle übrigen UI-Folgen gilt NOT_TESTED.

4. **Findings**

**F01 — BLOCKER / confirmed: Paralleles Coding wird verfolgt, aber weder geschrieben noch geändert.**

Exakter Umfang: `G3-CODE-CONCURRENT`, beide Varianten und Wege `parallel-tracks`/`beat-table`, dazu die behauptete C3.2-Abdeckung durch `G3-CODE-ALTER`; Quellenfacetten `ON-C3.1-R03`, `ON-C3.2-R02`, Constraints `CON-ON-C3.1`/`CON-ON-C3.2`. Kein Befund gegen das vorhandene sequenzielle Programmieren oder den funktionierenden Loopeditor.

Primärnorm Ontario Teil1/PDF143: C3.1 verlangt **“by writing and executing code, including code that involves sequential, concurrent, and repeating events”**. PDF145: C3.2 verlangt **“read and alter existing code, including code that involves sequential, concurrent, and repeating events”**. Dies sind unterschiedliche Handlungen; kein zusätzlicher Zahlenparameter. Die Quelle lässt ausdrücklich Partner-/unplugged-Code zu.

Der eingefrorene [Concurrent-Reducer](https://github.com/pahlborn/bis-school-app_src/blob/13f900b1e0d36d622b03c1b2accce6d821ca7516/docs/prototypen/lernlabor2/familie-daten-logik.mjs#L1335) kennt nur `beat-value`, `tick`, `serial-tick`; Initialzustand Zeile1244 enthält eine Positionstabelle, keine zwei Programme. Die [Bewertung](https://github.com/pahlborn/bis-school-app_src/blob/13f900b1e0d36d622b03c1b2accce6d821ca7516/docs/prototypen/lernlabor2/familie-daten-logik.mjs#L1461) prüft ausschließlich feste Raten×Takte plus Erklärung. Der [Renderer](https://github.com/pahlborn/bis-school-app_src/blob/13f900b1e0d36d622b03c1b2accce6d821ca7516/docs/prototypen/lernlabor2/renderer-daten-logik.mjs#L53) bietet genau dies; U04 bestätigt es durch tatsächliche Bedienung und Kontrolle beider Wege. Der Papiertext lautet: „Lege dieselben Befehle als Papierkarten. Spiele sie mit **einer Figur** aus …“; er ergänzt weder zwei selbst geschriebene parallele Folgen noch deren Änderung.

Gegenbelege berücksichtigt: Startgleichheit, getrennte Positionen, gemeinsamer/serieller Zeitvergleich und Notiz funktionieren; CODE-CREATE hat einen echten sequenziellen Editor (U11), CODE-ALTER einen echten Änderungsweg für wiederholten Quadratcode. Das schließt die **fehlende Parallel-Schreib-/Änderungshandlung** nicht. Ein WAY-PASS allein aus zwei Routen/korrekten Positionen wäre unzutreffend.

Folge: Eine vollständige exemplarische Quellenfreigabe für C3.1/C3.2 ist am Freeze nicht gültig. Kleinste Korrektur: den vorhandenen konkreten Papier-/Partnerweg so ergänzen, dass zwei getrennte selbst geschriebene Befehlsfolgen mit gemeinsamem Start gleichzeitig und seriell ausgeführt werden; danach eine Folge ändern, Auswirkung vorhersagen/ausführen/vergleichen. Gleiche Ausgangsaufgabe, explizite menschliche Besprechung, kein automatischer Realnachweis. Alternativ vorhandenes Digitalmodell entsprechend erweitern. Kein neuer Codingbereich erforderlich. Owner: Atlas → zuständiger Modulautor; genaue Umsetzung bleibt beim Owner.

**F02 — MINOR / confirmed: `G3-PAT-FUNCTION` löst „Regel ermitteln“ nicht aus.**

Exakter Umfang: beide Varianten, `function-table`, `equations` und unverändert übernommener Papierprompt; Source-`requiredActions` [Zeile10114 ff.](https://github.com/pahlborn/bis-school-app_src/blob/13f900b1e0d36d622b03c1b2accce6d821ca7516/docs/konzept/lernlabor2-grade3-quellenmatrix.json#L10114). Beide Prompts verraten +7/+6, der [Tabellenkopf](https://github.com/pahlborn/bis-school-app_src/blob/13f900b1e0d36d622b03c1b2accce6d821ca7516/docs/prototypen/lernlabor2/renderer-numerik-geld.mjs#L116) zeigt die Regel dauerhaft. Es gibt nur Ausgabe-/Eingabe-/Vorwärts-/Rückwärtsfelder, keinen Ermittlungsabschnitt. U05 bestätigt dies vor jeder Antwort.

Gegenbeleg: Fehlende Eingabe/Ausgabe und Umkehrrechnung sind echte, funktionierende Handlungen; die Gesamtart „Zahlenmaschine/Wertetabelle“ fehlt nicht. Die +7-Vorgabe war bereits im akzeptierten exemplarischen Source-Seed vorhanden. Der Befund betrifft die weitergehende Teilbehauptung „Regel ermitteln“, nicht eine neue universelle Funktionsklasse.

Kleinste Korrektur: vor der Anwendung eine **passende Additionsregel** aus den Wertepaaren bestimmen und begründen lassen, deren Vorgabe erst in der ausdrücklich angeforderten Lösung zeigen; nicht aus zwei Paaren eine mathematisch eindeutige beliebige Regel behaupten. Owner: Atlas → Modul-/Textowner. Kein selbst vorgenommener Fix.

5. **Acceptance matrix**

| Kriterium / begrenzte Prüffrage | Status | Beleg |
|---|---|---|
| Genehmigter Zweck V2/Epic, richtiger Freeze und unabhängige Rolle | passed | Eigener Start; Auftrag/Manifest/Hashes; keine EV-Ausweitung. |
| Quellen-R2 gegen immutable R1, Quellen-/Parameterbestand erhalten | passed | JSON-/Markdown-Diff; 126 Typen unverändert; eingefrorene R2-Bytes identisch. |
| Drei R2-Korrekturen gleiches Rechenobjekt/Länge/Prognose vor B | passed | Statischer Vergleich plus U01/U02/U03/U03b im erklärten Instanzenumfang. |
| Alle129 Arten systematisch gegen vorhandene Modelle/Wege/Realgrenzen geprüft | passed | Vollständige eigene129-ID-Tabelle; **Prüfung durchgeführt**, kein129/129-WAY-PASS. |
| LL2-COV1/LL2-WAY: fachlich verschiedene Quellenhandlungen exemplarisch vollständig übernommen | failed | F01; F02 und ausdrücklich dokumentierte Teilgrenzen. |
| Tatsächlich benutzbare fachliche Folgen der14 eigenen Proben | passed | Protokolle/Assertions; offene `discuss`-Erklärungen nicht als Verständnis bewertet. |
| LL2-WAY aller übrigen UI-Wege/Instanzen; LL2-STATE vollständige Isolation/Wiederaufnahme | not tested | Statischer Abgleich ersetzt diese Ausführung nicht. |
| Real-/SEL-Grenze und konkreter Modellierzyklus | passed | Statisch menschliche/physische Grenzen; U13 konkreter Modelltest/Revision. Tatsächliche Realhandlung weiterhin NOT_TESTED. |
| LL2-COV2/708BQ-Antwortpfade | not tested | Beauftragt ausgeschlossen, keine neue Bestätigung aus früheren Berichten. |
| LL2-HELP, Auswahlführung, volle UI-/Mobil-/Geräteabnahme | not tested | Laufende getrennte R3-Korrektur; LEXA-/Sentinelbefunde nicht hier geschlossen. |
| Finale Ziel-/Produktfreigabe | blocked | F01 plus separat offene R3-/Delta-/Zielbelege. |

6. **Evidence limits / §6 und §7a**

Die Tabelle unterscheidet tatsächliche Handlungen von Vorgaben und nicht ausgelösten Teilaspekten, z.B. bei `G3-DATA-CARROLL` vollständig vorgegebenen Labels statt Erschließen fehlender Labels, vorgegebener Skala/Start/Einheit oder bei `G3-MEASURE-CAPACITY-METRIC` dem Kombinationsbeispiel statt freiem Ordnen/realer Schätzprüfung. Daraus folgt **keine** vollständige Ausführung jeder `requiredActions`-Formulierung und keine universelle Parameterabdeckung. Quellenvarianten sind keine Pflicht, sämtliche Zahlen-/Einheitenfälle umzusetzen. Alle konkreten Realwege sind Tätigkeitsangebote, keine von Argus durchgeführten Messungen, Befragungen, Faltungen oder Kinderproben.

R1-Primärprüfung war eine begrenzte Quellen-/Strukturprüfung und keine Implementierungs-/Browserabnahme. Die fremden LEXA-/Sentinelberichte bleiben fremde Rohbefunde. Keine Wirkung, kein Kindverständnis, keine Geräteprüfung, keine selbsterfundene Integration. Chromium auf Desktopviewport beweist keine Mobil-/Touchbedienbarkeit. Die anfangs fehlende Browserplugin-Ladefunktion war eine tatsächliche Zugriffsgrenze; die ausdrücklich freigegebene vorhandene lokale Chromium-CLI ermöglichte anschließend genau die dokumentierten14 Proben, keine allgemeine Browserfreigabe.

Dieser Auftrag bleibt ein unabhängiger begrenzter Durchgang, mit neuen R2-Verhaltensbelegen und anschließendem Stop. Keine Nachbesserungsrunde durch Argus, keine Produkt-/Arbeitskopienänderung, kein Monitor, keine neue Oberfläche. Die vollständige globale Story-/Tages-/Versuchshistorie anderer Beteiligter wurde hier nicht paginiert; daraus keine pauschale Entwarnung zu den übergreifenden §6-Zählern. Ein fremder dritter Versuch oder eine globale Tagesüberschreitung wird weder erfunden noch als ausgeschlossen dargestellt. Der beauftragte Einzelpass ist jetzt beendet.

7. **Change impact**

Argus hat ausschließlich eigene Prüfdateien/Belege unter `/tmp/argus-ll2-14-20261216` geschrieben. Keine Repo-/Produktdatei, Spezifikation, PR-/Issueaufzeichnung, Version, Konto, gespeicherte Produktdaten, CI, Policy, Relay/Gateway, Veröffentlichung oder Merge geändert. F01/F02 betreffen vorhandene Lernlabor2-Mockquellen und zugehörige Dokumentation; keine Migration. Das Urteil ist an die oben genannten Bytes gebunden. Jede spätere relevante Modell-/TYPES-/Textänderung benötigt die explizite kleine Deltaeinordnung, keine stillschweigende Übertragung dieses Urteils.

8. **Offene Entscheidungen / kleinster nächster Nachweis**

Keine neue Produktzielentscheidung nötig. Empfehlung an Atlas: F01 durch den kleinsten konkreten vorhandenen Papier-/Partnerweg schließen; nach einem neuen Freeze nur dessen Parallel-Schreib-/Änderungsfolge und geänderte Beleg-/Zielzuordnung prüfen. Bei F02 den klar begrenzten Additionsregelauftrag konsistent machen. Falls statt der beauftragten vollständigen Quellenübernahme eine geringere Coding-Handlung akzeptiert werden soll, ist das eine ausdrückliche Scopeentscheidung **Peters**, nicht eine Argus-/Atlas-Freigabe durch Zählwerte. §7a-Zweck und Abbruchregeln sind nicht durch mehr Belege aufhebbar.

9. **Next signal / Stop**

**RA_REVIEW** für **`13f900b1e0d36d622b03c1b2accce6d821ca7516` / HTML `ce7f9778…24441`**, zurück an **Atlas (MA)** zur unveränderten Sicherung der vollen Rückgabe samt129-ID-Tabelle und zum dispositionspflichtigen F01/F02-Befund. Kein RA_AGREED, kein Merge-/Publish-/Gesamtziel-Ja in Peters Namen. Gesamtziel bleibt beim Owner offen. **Stop nach diesem einen Durchgang**; ein kleiner Delta-/Zielbelegabgleich am späteren neuen Freeze ist ein separater Auftrag.
