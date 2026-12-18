[BQ:456:D-06:G01:QA:QA_REPORT:V1]

## 1 · Prüfauftrag

18.12.2026 · Atlas-4-Test-BQ → /root/d06sentinel · PI 07 · BQ-PI07-E01 · D-06 · Elternnavigation und Wiederherstellung. Keine vorherige Beteiligung dieser Instanz an Entwicklung, G01-Ausführung oder A01. Vollständig gelesen wurden Sentinel (16.10. mit Nachtrag 21.10.2026 und QA-Vertrag), BQ-Sentinel R01, Basis.md (AGENTS, Auftragsvorlage R01, ATLAS-EL R03), Vorgaben.md (Register R05 ac537987 statt älterem R03-Verweis, BQ-QP01 R01, Textleitlinie, #456 und #493) und Stand.md (D-06 R01, Patch zu R07.30 bab4dd58, Seiten 19 und 3). Keine eigenständige Prüfung des integrierten Gesamtstyleguides. Die fünf Regeln aus #456 gelten für jede Gegenprobe.

pahlborn/bis-school-app_src · Basis #492 f12f53c5f8c950f94196edbdff2444e2b3e5b872 · Gegenstand #493 f472468c36d8c74da803605ded60cfc5d11d6b3c · Prüfläufe über #494. Ziel unverändert nach #456/7849572043. Nacharbeit gemäß #456/7850049067. Keine Belegübertragung auf R02.

## 2 · Urteil

**FAIL für die Abnahme des vorgelegten Stands** gemäß [A01-01](https://github.com/pahlborn/bis-school-app_src/pull/493#issuecomment-7850044866). Der dokumentierte Verlust einer ungespeicherten Eingabe beim Öffnen der Hilfe verletzt D06-04. Die Beurteilung beruht auf dem vorhandenen Bericht. Keine eigene Reproduktion. Der Status des Projektlaufs wird separat geführt.

## 3 · Abdeckung

Eigene Belegprüfung für 5/5 D06-Gruppen. Eigene App-Ausführung Eltern 0/5, sämtliche A02-Fälle unten **not tested**. Keine Ausführung anderer Nutzerrollen, #483, G02 oder A02. Die 132/132 aus Stand.md stammen aus isolierten Modulattrappen mit Platzhalter. Sie belegen keine vollständige Evaluation im realen Zielinhalt. Die acht positiven A01-Gegenproben decken den späteren Verlust beim Öffnen der Kopfzeilenhilfe nicht ab.

## 4 · Akzeptanzmatrix für die spätere A02

Jeweils synthetische Elternkonten P und Q getrennt halten. Für P aktives Profil A (alt0), weitere Profile B und C mit unterscheidbaren Daten. Vor jedem Vergleich bestätigte Datenrevision, Zeitpunkt, Freigabe und Profil protokollieren. In DE und US wiederholen. Die Spalte „Ist“ bezeichnet ausschließlich vorliegende A01- bzw. R01-Angaben. Fallcodes S1–S5 sind lokale Prüfkennungen.

| Fall | Eingabe und Handlung | Soll und Gegenprobe | Ist laut Vorlage |
|---|---|---|---|
| S1 · D06-01 | Unbekannter Elternpfad, leeres oder doppeltes kind. Danach syntaktisch gültiges, unbekanntes Einzelziel. Mit offenem Entwurf jeweils #eltern?x=?&kind=dead und #eltern?x=&kind=dead aufrufen. | BQ-2002 bei nachweislich ungültiger Adresse, BQ-2007 bei ungeklärtem Einzelziel. Beide x-Varianten müssen das Ziel erhalten. Null automatische Wechsel, keine Preisgabe, Eingabe intakt. | A01-02 P1 failed bei eingebettetem Fragezeichen, Kontrolle ohne zweites Fragezeichen bestanden. |
| S1b · D06-01 | Freigabe für P nachweislich beendet, alternativ nur für Q oder in der Zukunft. Erfolgte Entfernung aus Familie mit lokaler Bestätigung, dann neue Sitzung ohne Beleg. Vorschau ohne Voraussetzungen. | BQ-2003 nur bei belegtem Ende ohne aktuellen Zugriff für P. BQ-2005 nur bei passender Entfernungsbestätigung, sonst bei unklarer Ursache BQ-2007. BQ-2006 nur bei weggefallener Vorschau ohne spezifischeren Beleg. Keine Namen nach Entzug, auch nicht in Ansage, Liste oder Hilfe. | A01 berichtet Sprachgleichheit. Das ergibt keinen Einzelnachweis aller Ursachen. |
| S2 · D06-02 | Zugriff auf A, lokal nur grants: []. Meldung → Direktlink → Zurück → Erneut prüfen. Danach mit bestätigtem lokalem Lerninhalt erneut prüfen. Separat Abruf ausstehend, Verbindungsausfall, Zurückweisung und Wiederfreigabe. | BQ-2004 statt BQ-3002. Ohne geänderten Stand sichtbares Ergebnis und erreichbare Hilfe. Erst nach gültigem Zugriff und verfügbarem Lerninhalt A öffnen. Lokale Prüfung erzwingt weder Abgleich noch Freigabe. Aus Verbindungsfehler allein keinen Entzug ableiten. | A01-03 P2 und A01-05 P3 failed. Die Hilfe überspringt den nötigen Rückweg. |
| S3 · D06-03 | A gesperrt. Neben Testzugang 0, 1 (B), 2 (B,C) tatsächlich erlaubte Ziele. Liste öffnen, ohne Auswahl schließen, dann gezielt C wählen. | Bei 0 nur erreichbare Abhilfe, bei 1 gezielter Wechsel mit zulässigem Vornamen, bei 2 Liste. Testzugang zählt nie. Öffnen und Abbruch lösen keinen Profilwechsel aus. Erlaubte Auswahl löst genau einen Wechsel zum richtigen Profil aus. | Stand.md berichtet isolierte Prüfungen. Keine eigene integrierte Messung. |
| S4 · D06-04 · A01-01 P1 | In #eltern/evaluations?kind=alt0 Evaluation übernehmen, Titel QA-A-17 eintippen. Zugriff sperren, #eltern?kind=alt0 öffnen, wieder freigeben, erneut prüfen, Titel prüfen, Kopfzeilenhilfe öffnen. | Während Sperre keine Inhalte von A. Vor möglichem Verlust Rückfrage. Abbruch erhält Titel, A, Route und Rückfokus ohne Erfolgsmeldung. Bei verlustfreiem Hilfebesuch Titel nach Rückkehr prüfen. Getrennt Wechsel zu B abbrechen, dann bewusst bestätigen. Erst nach Bestätigung genau ein Wechsel, Fokus am gültigen Ziel, kein A-Titel in B. | A01-01 failed in DE/US. Titel vor Hilfe vorhanden, danach ohne Rückfrage gelöscht. Abbruch und Bestätigung separat offen. |
| S5 · D06-05 | Mit zwei Optionen auf B drücken, Aktualisierung dazwischen, am gleichen Ort loslassen. Einmal unveränderter Zugriff, einmal Entzug für B, einmal Kontowechsel zu Q ohne B. Nach Wiederfreigabe Liste neu öffnen und bewusst wählen. | Bei fortbestehendem identischem Ziel genau eine Aktion. Bei Entzug oder Kontowechsel null Aktionen auf B und null Ersatzwechsel auf C. Keine alten Namen oder Inhalte, auch bei verspäteter Antwort. Nach Wiederfreigabe keine automatische Fortsetzung, neue Auswahl genau einmal wirksam. | A01 nennt erfolgreiche Entzugskontrollen. Die genaue Ereignisfolge über den Renderwechsel ist daraus nicht belegt. |

Für jede ID Meldung → passender geöffneter Katalogeintrag → Zurück auch ohne Verlauf prüfen. Geschlossenen und offenen Zustand beider Klappebenen mit Pfeil, Inhalt, zugänglichem Zustand und Fokus vergleichen. Sprache in der Hilfe wechseln. Kein Sprung zum ersten Profil. Bei BQ-2006 nur berechtigte Ausgangsansicht. Tab und Enter, Maus und Touch einzeln erfassen. A01-04 P2 mit QP02 bei 320 × 650 und 960 × 650, 100 %, hell/dunkel, BQ-2004 mit zwei Alternativen sowie übrigen IDs kontrollieren. Sichtbaren Gesamtrahmen und Bedienbarkeit getrennt bewerten. Statusansage mit tatsächlicher Hilfstechnik separat belegen.

Vor, während und nach bestätigtem Abgleich sowie bei tatsächlicher Zurückweisung getrennt messen. Reihenfolge von Eingabe, Antwort, Rendern, Zielidentität, Dialogabschluss, Fokus, Route, Konto, Profil, Recht und Aktionszahl sichern. Keine erzwungene Fokuskorrektur. Auf das konkrete sichtbare Ergebnis begrenzt warten. Erstfehler erhalten und Ursache bei Instabilität separat untersuchen.

## 5 · Zwischenstand der Belegprüfung (Abschnitte 5–10, ergänzt in Abschnitt 11)

18.12.2026 19:13:07 UTC laut Systemuhr. g01.json SHA-256 66cbbbb81d8ac7bb5837ce2b862a55ef8b9fab34d45cb5dd29ca0a7981f74bae. Python 3.12.16, JSON gelesen, je vorhandenem Testsatz tests = pass + fail und fail = Länge der Fehlerliste geprüft, Summen gebildet. Keine Assertion ausgelöst. Keine App-Kommandos. Laufdauer und Wiederholungen der Ursprungsjobs aus dieser Übersicht nicht vollständig bestimmbar.

[Projektlauf 50363388585](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585) · alle sechs verify-Jobs failed. Die erste angegebene Fehlerzeile gilt je Log, ohne zeitliche Reihenfolge zwischen Jobs.

| Gruppe / Job | Tests | passed | failed | Erste dokumentierte Abweichung |
|---|---:|---:|---:|---|
| 1 / 155371053303 | offen | offen | offen | Kein SHA und keine TAP-Zahlen in dieser Kopie. Jobfehler bleibt bestehen. |
| 2 / 155371053201 | 268 | 260 | 8 | Z. 1040 Hilfe enthält BQ-2001 entgegen Ausschluss |
| 3 / 155371053408 | 410 | 404 | 6 | Z. 695 Rückführung Teil 3 weicht ab |
| 4 / 155371053214 | 286 | 284 | 2 | Z. 1021 D-U01 Hashvergleich |
| 5 / 155371053334 | 285 | 278 | 7 | Z. 821 EV4 nach Auswahlwechsel |
| 6 / 155371053480 | 320 | 311 | 9 | Z. 571 Advent/F011 Hashvergleich |
| Nur Gruppen 2–6 | 1569 | 1537 | 32 | skipped, cancelled und todo jeweils 0 in diesen fünf Summen |

Build 155371052522 und [Bildläufe 50363388563](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388563) C20 155371053175 und Teil 3 155371053761 erfolgreich laut Übersicht. Diese drei und Gruppen 2–6 weisen den Soll-SHA aus.

## 6 · Fehler und Prozessrisiken

- **G01-QP01-EV** · Gruppe 5, tests/evaluation-eltern-browser.test.mjs Zeilen 941 und 1309, Log 821 und 973. EV4 und EV6 finden entgegen Erwartung noch ein Objekt. Vor einer Diagnose prüfen, ob der Wechsel bestätigt und das neue Profil wirklich aktiv war. Bei Abbruch bleibt die Eingabe in A. Bei bestätigtem Wechsel dürfen Hinweis, Vorschau und verspätete native Antwort aus A in B keine Wirkung haben. Zusätzlich B → A prüfen. Der Objektvergleich allein belegt keine Offenlegung. Atlas1-BQ klärt Testaufbau und Produktverhalten getrennt.
- **G01-QP01-K** · Gruppe 6 Log 23162 erwartet 7 statt 13. Gruppe 2 Log 1040 schließt BQ-2001 aus. Gegen den Auftrag zur sichtbaren ID und Erweiterung um sechs Einträge abgleichen. R01 meldet angepasste Tests, doch diese Erwartungen bestehen im Lauf. Vor Änderung den genauen Geltungsbereich der beiden Assertions prüfen. Die sieben bisherigen Bedeutungen und Direktziele einzeln sichern.
- **G01-QP01-P** · Wiederkehrende F011-Vergleiche mit Ist 31df56fa und Soll faa34c7f in Gruppen 2, 3, 5 und 6. Wiederkehrende STEP2-Projektionsfehler in 2 und 3. Gemeinsame Ursache möglich, unbewiesen. Ausgangsstand und erlaubte Änderungen einzeln zurückverfolgen, negative Kontrollen beibehalten. Keine pauschale Aktualisierung von Hashes. Redaktionelle Abweichung Gruppe 6 Z. 21957 separat an Fachprüfung. Atlas prüft Prozessnachverfolgung für die wiederholten Abweichungen. Keine eigene Cadence-Beauftragung.

## 7–9 · Regression, Integrität und Grenzen

Nur Fremdbelege aus den angegebenen Kopien. Die fehlenden Felder der Gruppe 1 erlauben keine Aussage über Auslassungen, Ursache oder Gesamtzahl. Originalprotokolle, vollständige Umgebung, Filter und erneute Versuche sind hier nicht unabhängig nachgeprüft. Historische synthetische Chromium-Nachweise sind getrennt von realen Konten, echtem Geräteabgleich, Safari und VoiceOver. Keine eigene Prüfung dieser Umgebungen. Keine Änderung an Projekt oder Diensten, nur lokaler Bericht Sentinel.md. Kein Repository-Checkout, kein Git-Status erhoben.

## 10 · Rückgabe

Atlas-4-Test-BQ ergänzt die Nachweise zu Gruppe 1 aus der Originalquelle. Atlas1-BQ erhält die offenen Diagnosefälle und liefert R02 mit ursprünglichen Fehlbelegen und Gegenproben. Erst nach gesonderter Rückgabe und Zuweisung am fixierten neuen Stand G02 ohne Filter und unabhängige A02. Keine Freigabe.

## 11 · Abschließender Abgleich G01 · V2

18.12.2026 19:14:53 UTC laut Systemuhr. Quelle ist die von Atlas aus dem Rohlog ergänzte g01.json, SHA-256 8e0bc1f6e389e85df79eb7275b3b4da25275362f96c0df1dc6b2fbba00e7948c. Damit ist der Nachweisauftrag zu Gruppe 1 aus Abschnitt 10 erledigt. Der Erststand bleibt als Zwischenstand erhalten.

**FAIL · 6/6 Prüfgruppen fehlgeschlagen, 1.863 Tests, 1.824 bestanden, 39 fehlgeschlagen.** In allen Gruppen jeweils 0 skipped, cancelled und todo. Alle neun Jobs weisen den vollständigen Soll-SHA f472468c36d8c74da803605ded60cfc5d11d6b3c aus. Die Summen enthalten weder Build noch die beiden erfolgreichen Bildjobs. Aus gezählten Tests allein folgt keine Aussage über vorgelagerte Dateifilter oder die Vollständigkeit der Nutzerwege.

Gruppe 1, Job 155371053303, ergänzt 294 Tests mit 287 Erfolgen und sieben Fehlern. Erste Abweichung im Auszug Z. 842, tests/eltern-styleguide-teil1.test.mjs:177, Test 41, Wiederherstellung der ursprünglichen Quelle vor F011/E1/L6. Weitere Quellvergleiche in Tests 47, 93, 94, 161, 164 und 175. Ursache und Einführungszeitpunkt offen.

Eigene Prüfung mit Python 3.12.16, Exit 0. Für jeden Job Soll-SHA verglichen. Für jede Gruppe Testzahl gegen die Summe der Ergebnisarten und Fehlerzahl gegen die Länge der Fehlerliste geprüft. Anschließend jede Ergebnisart über alle Gruppen addiert. Die 39 gelisteten Fehler sind 39 fehlgeschlagene Prüfungen, die Zahl eigenständiger Ursachen ist offen. Keine App-Ausführung. Die Sperre und die Gegenproben bleiben unverändert.
