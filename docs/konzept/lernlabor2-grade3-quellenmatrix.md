# Lernlabor2 · Quellenmatrix R2

BQ-LL-G3-MOCK-20261216-01 · S1 · Ziel V2 unverändert · Scout/RKA als tatsächlicher nativer Codex · Empfänger Atlas.

[Originalauftrag](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781086579) · [sichere Wiederaufnahme und Scopepräzisierung](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7782553731) · [ATLAS-EL R03 am tatsächlich gelesenen Commit](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md). Maßgeblich: Nachweise gelten nur für den tatsächlich geprüften Umfang. Skill **build-research-knowledge**, Quellenpolitik und Wissensschema angewendet.

R2 · gleicher Scout/RKA als tatsächlicher nativer Codex · Ziel V2/Epic unverändert. [Begrenzter Korrekturauftrag](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7783247541) nach dem tatsächlich vollständig gelesenen [Argus-Endbericht](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7783246020); ATLAS-EL R03 am verlinkten Commit in dieser Fortsetzung erneut vollständig gelesen. Keine neue Quellenlektüre oder Erratasuche.

- **ARGUS-LL2-01 / REORDER:** Beide vorgeschlagenen Wege behalten 18, 7, 2 und 3 als Summanden derselben Addition; der Materialweg ersetzt den Faktorarray-Vorschlag.
- **ARGUS-LL2-01 / UNIT-INVARIANCE:** Beide Wege bleiben bei derselben Tischlänge. Zwei Messstreifen mit gleichem Start/Ende zeigen acht lange gegenüber sechzehn halb so langen Einheiten; kein Wechsel zur Fläche.
- **ARGUS-LL2-02 / POPULATION:** Der DE/EN-Prompt zeigt nur A und verlangt zwei begründete Vorhersagen zur Wahrscheinlichkeit gleicher Mittel-/Modalwerte. B steht ausschließlich als getrennte synthetische Prüffixture bereit, freizugeben erst nach festgehaltenen Vorhersagen und Gründen; keine echte Erhebung behauptet.

R1 bleibt unter Commit `67839f6e88d696050d56482d8cf29f525782607d` und JSON-SHA256 `36a3965962783d4bcfb4be36965e5879712bff521321fc34833a67036fd2ba25` erhalten; die ursprünglichen Eigenprüfungen bleiben im JSON unverändert. R2 führt Anlass, Autor, Vorgänger, drei Änderungen und Auswirkungen in `metadata.revisionHistory`. Gezielte R2-Eigenprüfung: alle 129 IDs, Quellenfacetten/Parametergrenzen/Hashes und übrigen 126 Arten unverändert; Familienrückverweise konsistent; alle drei statischen Seed-/Wegegegenproben samt Rechnungen bestanden. Das prüft Vorschläge und Freigabebedingungen im Dataset, keine Renderer-Ausführung oder tatsächliche technische Sperre.

Das [JSON-Dataset](lernlabor2-grade3-quellenmatrix.json) liefert **129 Aufgabenarten mit eigenen DE/EN-Lernzielen und synthetischen Seeds**. Die vorher gemeldeten 126 waren ein Zwischenstand; die vorhandene Endgliederung trennt zusätzlich Alltagszweck von Zahlen, Ergebnisschätzung und erwartete Zufallshäufigkeit. Das sind fachliche Handlungen, keine neuen Quellen oder Produktziele.

| Geprüfter Umfang | Ergebnis |
|---|---:|
| Oxford-Themen | 32 in 10 Units |
| Oxford-Aufgabenstoff | Druck 2–133 / PDF 5–136 |
| Oxford-Handlungsfacetten mit Seiten | 104 |
| Ontario spezifische Codes B–F | 46: B 16 / C 9 / D 7 / E 13 / F 1 |
| Zusätzlich | C4 ohne spezifische Codes; A1 integriert |
| Ontario-Handlungsfacetten einschließlich A1 | 120 |
| Eigene Aufgabenarten | 129 |
| Visuell gelesene Primärseiten | 80, genaue Liste je Quelle |
| Semantische Handlungsfamilien | 64 in 3 Gruppen; keine Rendererpflicht |
| Direkt gelesene aktuelle BQ-Funktionsnachbarn | 16; keine Vollinventur |

`sourceUnits[].requirements` und `expectations[].requirements` bilden alle erfassten Handlungen auf stabile `taskTypeIds` ab. Jede Art führt die Gegenrichtung in `sourceRefs`, mit Oxford-Unit/Thema, Druck-/PDF-Seite oder Ontario-Code, Teil und lokaler PDF-Seite. Überschneidungen: **20 nur Oxford, 26 nur Ontario, 83 gemeinsam**; jede Art zählt einmal. Alle 32 Themen und 46 spezifischen Codes sowie C4/A1 sind zugeordnet, keine verwaisten Arten oder ungemappten Facetten in dieser Matrix.

**Lieferziel ist ein passendes Exemplar je Aufgabenart mit mehreren sinnvollen Wegen, soweit fachlich sinnvoll.** Zahlenräume, Einheiten und Schwierigkeitsstufen in `sourceConstraints` belegen Geltungs- und Parametrierungsgrenzen. Sie erzeugen keine Pflicht, jede Kombination oder gedruckte Teilaufgabe zu implementieren. Ein kleiner Seed beweist keine universelle Abdeckung. Eine zusätzliche Zahleneingabe oder MC-Auswahl allein ist kein zweiter fachlicher Weg.

Die Grenzen bleiben direkt am Typ verknüpft: Ontario-Zahlen bis 1000; Abruf 2/5/10 gegenüber Darstellung 10×10; größere Oxford-Stellenräume; Übertrag und Tausch über Null; nichtstandardisierte Ontario-Kapazität/Masse gegenüber Oxford mL/L und g/kg; Uhrlesen, Stellen und Übersetzen getrennt, Zeitdauer zusätzlich aus Oxford. Die alte Materialgrenze 0–999 wird nicht als Quellenabdeckung übernommen.

A1 hat im gelieferten PDF keine offiziellen A1.x-Codes. Sechs SEL-Felder und sieben Prozesse sind lokale integrierte Facetten. Teil 1/PDF 65 nennt die Nichtbewertung der SEL-Gesamterwartungen. C4 verlangt Fragen, Annahmen und Daten, Modell, Rückprüfung und Revision; die Fortsetzung steht Teil 2/PDF 1. Echte Messung, Erhebung, Falten, Modellprüfung und freie Begründung benötigen Material und/oder menschliche Besprechung; gespeicherte Antworten beweisen diese Handlungen nicht.

R1-Eigenprüfung am Original `67839f6e88d696050d56482d8cf29f525782607d`, unverändert erhalten: JSON-Rundlauf, eindeutige IDs, erwartete Codes/Themen, Vorwärts-/Rückverweise, Seitenkonventionen und Original-SHA256 gegen das vorhandene Register bestanden; **14 repräsentative Rechen-, Bruch-, Zeit-, Statistik- und Zufalls-Seedprüfungen bestanden**. Prüfer ist derselbe Scout-Autor, keine unabhängige QA. Die kurzen Quellenbefunde betreffen nur beobachtete, für eigene Beispiele relevante Stellen; kein vollständiger Errata- oder Antwortschlüssel-Audit.

Quellenbasis `15a18394e37d24d6adcecf6ec0d1e30b6d5cecf2`; aktueller enger BQ-Abgleich `793b95c5291056023b617595c33992253082731e` / 0.166.12-beta. [LEXA L1](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781512921) selbst gelesen und als Erstredaktionsregel berücksichtigt; keine Textabnahme behauptet. Gesuchte Werte, Fixture und Prüferwartung sind getrennt; der Wechsel des Wegs behält dieselben Ausgangsdaten und belegt keine Gleichwertigkeit der Lernnachweise.

**RKA_READY für die erklärte Quellenmatrix einschließlich der begrenzten R2-Korrektur.** Argus berichtete für R1 [PASS_WITH_NOTES mit zwei begrenzten Befunden](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7783246020); dies ist keine unabhängige R2-Abnahme. Offen bleiben unabhängige Prüfung des R2-Diffs und des vollen Builds, Textprüfung, vollständiger aktueller BQ-Bestand und spätere Renderer-/Browser-/Geräte-/Kinderprüfung. Keine Appdateien, bestehenden Daten oder Projektregister geändert; keine externe Forschung, Monitor-/Relay-/CI-Arbeit oder Agentarium-Kopie. Nächster Halter Atlas: Matrix mit aktuellem BQ-Inventar verbinden und Module zuweisen. Commit-SHA steht im eigenen Handback; kein Push/Merge durch Scout.
