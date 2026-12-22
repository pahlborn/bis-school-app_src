# Big Quest · Elternbereich · Disposition für Atlas0-BQ · R07

**21.12.2026 · Entscheidung von Peter · 64 Positionen zur Planung**

Atlas0-BQ, bitte die 32 App-Änderungen und 32 Anpassungen des Gesamtstyleguides mit den laufenden Arbeiten abgleichen, nach gemeinsamen Ursachen bündeln und im [V1-Backlog #473](https://github.com/pahlborn/bis-school-app_src/pull/473) den jeweiligen Arbeitspaketen zuordnen. Bitte je Paket Zuständigkeit, Reihenfolge, Abhängigkeiten und unabhängige Gegenprüfung festlegen. Die vier vertagten Entscheidungen blockieren die übrigen Positionen nicht. Die Übergabe erteilt keine Entwicklungs-, Merge- oder Auslieferungsfreigabe.

**Prüfbasis** · TEST 0.166.13 Beta · Build 417 · [Quellstand f2de6d1](https://github.com/pahlborn/bis-school-app_src/commit/f2de6d13787270dd24dfedda2c5ddc403def2926) · Gesamtstyleguide R07.31 · ausschließlich Elternbereich.

**Unterlagen** · [Big-Quest-Atlas-Arbeitsstand.md](./Big-Quest-Atlas-Arbeitsstand.md) · [BQ-417-Befundliste.md](./BQ-417-Befundliste.md) · [BQ-417-Atlas-R06.md](./BQ-417-Atlas-R06.md)

Für die Disposition gilt R07. Frühere Empfehlungen zu den vier vertagten IDs bleiben ausgesetzt. [Bildbericht R06 mit 154 markierten Bildpaaren](./BQ-Eltern-Befunde-417-R06.html) über „Download raw file“ herunterladen und lokal im Browser öffnen. Die GitHub-Fassung enthält die Befunde ohne persönliche Bearbeitungskommentare.

## Verbindliche Umsetzungsvorgaben für alle Folgeaufträge

**Keine eigenständigen Interpretationen, Änderungen oder ungenehmigten Abweichungen.** Diese Vorgabe und den jeweiligen vollständigen Einzelauftrag samt ID, Zielartefakt, Bildbezug und Abnahmekriterien unverändert an Entwicklung, Dokumentation und unabhängige Prüfung weitergeben. Die Disposition allein löst keine Umsetzung aus.

1. **32 App-Positionen** · Nur das je ID bezeichnete Element der App ändern. Die zugehörige Soll-Darstellung im [Gesamtstyleguide R07.31](https://github.com/pahlborn/bis-school-app_src/blob/83d1a7b9b1f79a6d044041b428943847f72f8f6f/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.31.html) gilt im ausdrücklich beschriebenen Umfang. Abweichende Einzelentscheidungen wie 022, 032 und 045 exakt anwenden. Keine Änderung der Referenz zum Ausgleich eines App-Fehlers.
2. **32 Styleguide-Positionen** · Ausschließlich die Vorlage für das ausdrücklich benannte Element an den zugehörigen Ist-Stand aus [Build 417](https://github.com/pahlborn/bis-school-app_src/tree/f2de6d13787270dd24dfedda2c5ddc403def2926) anpassen. Keine App-Änderung aus diesen IDs ableiten.
3. **Wortlaut und Darstellung** · Freigegebene Texte, Schreibweisen, Symbole, Reihenfolge, Farben, Abstände, Zustände, Interaktionen und Rückwege exakt übernehmen. Variable Namen und Werte bleiben dynamisch. Keine sprachlichen Glättungen, neuen Texte, zusätzlichen Bedienelemente oder Änderungen an der Fachlogik ohne ausdrückliche Freigabe. Unberührte Bestandteile unverändert lassen. Unterschiedliche Zustände und Beispieldaten begründen keine Änderung.
4. **Unklarheit oder Konflikt** · Betroffenen Punkt vor Umsetzung anhalten. ID, widersprüchliche Fundstellen und die konkrete Entscheidungsfrage an Peter zurückgeben. Erst nach dokumentierter ausdrücklicher Freigabe weiterbearbeiten. Das gilt auch für fehlende Übersetzungen oder widersprüchliche Bezeichnungen, etwa bei 002 und 045. Weder frühere Empfehlungen noch abweichende Testvorgaben ersetzen die Freigabe.
5. **Nachweis je ID** · Quellstand, Soll und Ist, identische Ausgangsdaten, Ansichtsbreite, Vorher-/Nachher-Bilder, Funktionsprüfung und unabhängiges Prüfergebnis dokumentieren. Beide Breiten 390 und 1024 px prüfen. Bei Abweichungen keine Abnahme. Eine Bündelung darf keine ID oder Gegenprobe entfallen lassen.

## Abgrenzung

| Befund | Disposition |
|---|---|
| BQ-VIS-417-020 | Vertagt · Fokuskarte, Rücknahme und Weg zur Freigabe je Fach offenlassen. |
| BQ-VIS-417-028 | Vertagt · Kontolöschung für beide Familienfälle. Mit 031 zusammenhalten. |
| BQ-VIS-417-031 | Vertagt · Entfernung eines eigenen Geräts. Der separate Auftrag 032 für Kindergeräte bleibt bestehen. |
| BQ-VIS-417-057 | Vertagt · Texte bei Einstieg und Neuversuch. Die [Entscheidung V02-N04](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7864686779) für den Fehlerfall bleibt gültig. |
| BQ-VIS-417-008 | V2-Backlog · Nur unterstützte und ausdrücklich freigegebene Jahrgangsstufen bei Auswahl und Schuljahreswechsel anbieten. Keine Änderung für V1. |

Für die vier vertagten IDs keine Umsetzung einplanen und keine Empfehlungen aus früheren Berichten als Freigabe werten. Peter hat keinen Wiedervorlagetermin festgelegt.

## Hinweise zur Bündelung

- [BQ-BUG-011 in #495](https://github.com/pahlborn/bis-school-app_src/issues/495#issuecomment-7882582221) ist in den 32 App-Positionen enthalten. Bestehende ID weiterführen. Den separaten Gestaltungswunsch zur Dezenz der Symbole nicht damit vermischen.
- VIS-IDs als Quellverweise erhalten. Im [Fehlerregister #495](https://github.com/pahlborn/bis-school-app_src/issues/495) nur bestätigte Produktfehler nach Ursachenabgleich zuordnen. Anpassungen der Vorlage über [#460](https://github.com/pahlborn/bis-school-app_src/issues/460) abstimmen. Eine Styleguide-Position allein löst keine Änderung an der App aus.
- 002 und 045 gemeinsam redaktionell prüfen. 006 und 065 betreffen verschiedene Seiten. 022 ist wegen der konkreten Anweisung ein App-Auftrag. 032 kombiniert Ist-Text und Soll-Schaltfläche.
- 040–042 gemeinsam prüfen. Die Fehlernummer muss im Meldungstext sichtbar sein. Die vertagte 057 bleibt davon getrennt.
- Je ID Soll und Ist bei gleichem Zustand und gleichen Daten für 390 und 1024 px vergleichen. Bei 068 zuerst die US-Referenz vervollständigen. Abnahme und Umsetzung separat nachweisen. Die persönliche Gesamtabnahme und offene Prüfungen aus dem Atlas-Arbeitsstand bleiben unberührt.

## App · 32

### BQ-BUG-011 · Lernziele stehen hinter dem Themennamen

**Bildbezug** · Maths · Zielscheiben

Zielscheiben direkt nach der Einstufung in einer festen Spalte vor dem Themennamen ausrichten. Bei fehlendem Lernziel bleibt die Spalte frei.

### BQ-VIS-417-002 · Bezeichnung des Übungsmodus

**Bildbezug** · Aufgabensteuerung · automatisch · 4 · Aufgabensteuerung mit Evaluation

In der Einleitung und Zwischenüberschrift der Elternhilfe „Practice your skills“ gemäß R07.31 verwenden. Folgebezüge auf den tatsächlichen Einstieg prüfen.

### BQ-VIS-417-003 · Hilfe · bereits offene Abschnitte

**Bildbezug** · Hilfe

Hilfe beim regulären Aufruf kompakt öffnen. „Erste Schritte“ und Handbuchauswahl eingeklappt lassen. Gezielte Kapitelaufrufe weiterhin öffnen.

### BQ-VIS-417-004 · Direktlink zum Lernverlauf fehlt

**Bildbezug** · Handbuch · Steuerung

„Lernverlauf ansehen“ am Kapitelende ergänzen. Das ausgewählte Kind beim Wechsel beibehalten.

### BQ-VIS-417-005 · Direktlink zu den Abzeichen fehlt

**Bildbezug** · Handbuch · Belohnungen

„Abzeichen ansehen“ als direkten Einstieg am Kapitelende ergänzen. Den Kinderbereich unverändert lassen.

### BQ-VIS-417-006 · Über Big Quest · Bezeichnung des Konzepts

**Bildbezug** · Über Big Quest

In „Über Big Quest“ die Überschrift „Das Konzept von Big Quest“ und den Link „Das Konzept lesen“ verwenden. Linkziel beibehalten.

### BQ-VIS-417-012 · Ranghinweis · Zahlendarstellung

**Bildbezug** · Auf einen Blick · laufende Übung

Im Ranghinweis „zwei“ statt „2“ anzeigen. Bei anderen Werten Zahl und Singular bzw. Plural passend bilden.

### BQ-VIS-417-015 · Themenkarte · Hilfezeile

**Bildbezug** · Time & Numbers · M bestätigt · Time & Numbers · Später C · Time & Numbers · Wieder M · Time & Numbers · Pause · Ziel bestätigt · Time & Numbers · Pause · Ziel offen · Time & Numbers · Keine Ergebnisse · Time & Numbers · Erste Übungen · Time & Numbers · Eigener Stand · Time & Numbers · 5 Einträge · Time & Numbers · 6 Einträge · Time & Numbers · Datenlücke · Time & Numbers · 10. Dez. · 6 Tage · Time & Numbers · 25. Nov. · 21 Tage · Time & Numbers · 24. Nov. · 22 Tage · Time & Numbers · Ziel offen · Time & Numbers · M erreicht

„So können Sie … helfen“ in normaler Schrift mit Abwärtspfeil darstellen. Auf- und Zuklappen in allen 16 Fällen prüfen.

### BQ-VIS-417-016 · Schuleinstufung im Lernverlauf

**Bildbezug** · Time & Numbers · M bestätigt · Time & Numbers · Später C · Time & Numbers · Wieder M · Time & Numbers · Pause · Ziel bestätigt · Time & Numbers · Pause · Ziel offen · Time & Numbers · Ziel offen · Time & Numbers · M erreicht

Die Schuleinstufung wie in den sieben Sollbeispielen gefüllt darstellen. Den abweichenden Umriss in der Legende mit abgleichen, damit beide dieselbe Bedeutung vermitteln.

### BQ-VIS-417-017 · Lernzieltext · Standard statt konkreter Fähigkeit

**Bildbezug** · Time & Numbers · M bestätigt · Time & Numbers · Später C · Time & Numbers · Wieder M · Time & Numbers · Pause · Ziel bestätigt · Time & Numbers · Pause · Ziel offen · Time & Numbers · Ziel offen · Time & Numbers · M erreicht

Die konkrete Fähigkeit aus dem zugeordneten Lernziel anzeigen. Bei gleichem Datensatz den Ziffernwert statt des allgemeinen Standards zeigen. Keinen Beispieltext fest einbauen.

### BQ-VIS-417-018 · Zusatz am Stand C

**Bildbezug** · Time & Numbers · Später C · Time & Numbers · Pause · Ziel offen · Time & Numbers · 6 Einträge · Time & Numbers · Ziel offen

Den Zusatz „braucht Übung“ am Stand C in allen vier Fällen entfernen. Bewertungsstufe unverändert lassen.

### BQ-VIS-417-019 · Zusätzliche Erklärung der Schwelle

**Bildbezug** · Time & Numbers · Ziel offen

Den zusätzlichen Hinweis zur 80-Prozent-Schwelle aus der Ansicht entfernen. Die Berechnung bleibt gleich.

### BQ-VIS-417-021 · Zusätzlicher Elternname im Kopf

**Bildbezug** · Elternmenü · Kind auswählen

Die zweite Zeile mit dem Elternnamen unter dem Kind entfernen. Die Kindzuordnung im Kopf bleibt bestehen.

### BQ-VIS-417-022 · Handbuch · Kapitelwechsel

**Bildbezug** · Handbuch · Steuerung · Handbuch · Belohnungen · Handbuch · Evaluations · Handbuch · Daten und Sicherheit · Handbuch · Tagesfrage

Kapitelwahl im Artikel gemäß R07.31 wiederherstellen, Inhaltsverzeichnis behalten und beim Handbuch das Badge „in Entwicklung“ ergänzen. Wechsel zwischen Kapiteln und Rückweg prüfen.

[index.html · 7876-8103](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L7876-L8103)

### BQ-VIS-417-027 · Zugang neu absichern · Symbol und Text

**Bildbezug** · Zugang neu absichern

Symbol und Erklärung für „Zugang neu absichern“ gemäß R07.31 zurückführen. Den Vorgang zur Wiederherstellung unverändert lassen.

### BQ-VIS-417-030 · Gerät verbinden · QR-Code sofort sichtbar

**Bildbezug** · Weiteres Gerät verbinden

R07.31 übernehmen. „QR-Code anzeigen“ und „Link kopieren“ als getrennte Aktionen anbieten. QR-Code und Linkfeld beim Einstieg ausblenden. Kopieren ohne vorheriges Anzeigen ermöglichen.

[index.html · 10729-10733](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10729-L10733)

### BQ-VIS-417-032 · Gerät des Kindes entfernen

**Bildbezug** · Gerät von Mia entfernen

Frage mit Gerätename und vollständigen Folgentext aus Build 417 beibehalten. Nur die Schaltfläche aus R07.31 übernehmen. Der Ablauf zur Entfernung bleibt bestehen.

### BQ-VIS-417-034 · Einladung · Status

**Bildbezug** · Einladung für zweiten Elternteil

Den Wartestatus „Warte auf die erste Anmeldung …“ für die offene Einladung verwenden. Den Abschlussstatus unverändert lassen.

### BQ-VIS-417-037 · Startcode · Titel

**Bildbezug** · Startcode für Mia

Nur die Überschrift auf „Startcode für Mia“ ändern. Den Namen dynamisch einsetzen. Den vorhandenen Erklärungstext beibehalten und nichts ergänzen.

[index.html · 10716-10727](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10716-L10727) · [index.html · 10943](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10943) · [einladung.mjs · 309-325](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/src/module/einladung.mjs#L309-L325)

### BQ-VIS-417-040 · Sicherung · BQ-5001 fehlt im Hinweis

**Bildbezug** · BQ-5001 · Ungeeignete Datei

BQ-5001 bei ungültigem Sicherungsformat direkt in der sichtbaren Meldung ausgeben.

### BQ-VIS-417-041 · Sicherung · BQ-5002 fehlt im Hinweis

**Bildbezug** · BQ-5002 · Anderes Kind

BQ-5002 bei falscher Kindzuordnung direkt in der sichtbaren Meldung ausgeben.

### BQ-VIS-417-042 · Sicherung · BQ-5003 fehlt im Hinweis

**Bildbezug** · BQ-5003 · Veränderte Datei

BQ-5003 bei beschädigter Datei und fehlgeschlagener Wiederherstellung oder Rücknahme sichtbar anzeigen. Grundsatz für alle Elternansichten prüfen und bei Meldungen mit Fehler-ID die Nummer immer im Text ausgeben.

### BQ-VIS-417-044 · Aufgabensteuerung · Infosymbole

**Bildbezug** · 4 · Aufgabensteuerung mit Evaluation

Die drei Infosymbole bei der Aufgabensteuerung entfernen. „Mehr im Handbuch“ oben erhalten. Die Hilfen an anderen Stellen bleiben unberührt.

[index.html · 8596](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8596) · [index.html · 8970-8973](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8970-L8973) · [index.html · 9015-9023](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L9015-L9023) · [index.html · 12783](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L12783) · [lueckentexte.mjs · 4](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/src/module/lueckentexte.mjs#L4)

### BQ-VIS-417-045 · Übungsblätter · Erläuterungen

**Bildbezug** · 4 · Übungsblätter und sechs Ergebnisse

Mit den Übungsblättern kann Mia auf Papier üben. Für ein gemischtes Blatt wählt Big Quest Aufgaben aus denselben Themen wie bei „Practise Today“. Mia kann die Antworten anschließend unter „My sheets“ eintragen. Die App berücksichtigt die Ergebnisse beim Übungsstand. Hier sehen Sie, wie Mia die einzelnen Aufgaben gelöst hat.

Den Namen dynamisch einsetzen, das Infosymbol behalten und den doppelten Hinweis streichen. Die Bezeichnung der Tagesrunde bei Umsetzung mit 002 abgleichen.

[index.html · 3366-3372](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L3366-L3372) · [index.html · 4540-4555](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L4540-L4555) · [index.html · 4582-4586](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L4582-L4586) · [index.html · 4607-4611](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L4607-L4611) · [index.html · 4764-4778](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L4764-L4778) · [index.html · 6739-6745](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L6739-L6745)

### BQ-VIS-417-047 · Evaluations · voreingestellter Zeitraum

**Bildbezug** · 5 · Evaluationen mit Einträgen

„Dieses Schuljahr“ beim ersten Öffnen und beim Zurücksetzen voreinstellen. Die Optionen „Alle“ und „Letzte 8 Wochen“ bleiben erhalten. Den Wechsel zum 1. August prüfen.

[index.html · 11347-11360](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L11347-L11360) · [index.html · 11947](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L11947)

### BQ-VIS-417-048 · Evaluations · Aufgabenzähler

**Bildbezug** · 5 · Evaluationen mit Einträgen

Den zusätzlichen Aufgabenzähler aus der Evaluationsliste entfernen. Filter und Aufgaben unverändert lassen.

### BQ-VIS-417-050 · Evaluationsdetails · Fassungsverlauf

**Bildbezug** · 5 · Evaluationsdetails

Den zusätzlichen Fassungsverlauf aus der Detailansicht entfernen. Gespeicherte Fassungen beibehalten.

### BQ-VIS-417-052 · Vorschau · Zuordnung zum Kind

**Bildbezug** · 9.7 · Manuelle Vorschau · 9.9 · Korrekturvorschau

Die zusätzliche Zeile „Kind: …“ über dem Titel entfernen. Die Übernahme weiterhin dem ausgewählten Kind zuordnen.

### BQ-VIS-417-053 · Übernahme · Abgleichstatus

**Bildbezug** · 9.4 · Bestätigung nach Übernahme

Den zusätzlichen grünen Abgleichstatus in der Übernahmeansicht ausblenden. Bei identischer Ausgangslage den Fokus mit der Vorlage vergleichen. Keine Änderung der Auswahlregeln ableiten.

### BQ-VIS-417-054 · Korrektur · Lernzielhinweis

**Bildbezug** · 9.8 · Evaluation korrigieren

Den zusätzlichen roten Hinweis „→ Learning goal“ unter der Einstufung entfernen. Zuordnung und Berechnung unverändert lassen.

### BQ-VIS-417-060 · Gerätezugang · unterschiedliche Lösungshinweise

**Bildbezug** · Zugang fehlt

Bei einem ungültigen Gerätezugang den Zugangscode erklären und „Gerät neu verbinden“ anbieten. Eine fehlende Familienfreigabe getrennt behandeln. Beide Ursachen mit getrennten Testfällen prüfen.

### BQ-VIS-417-063 · Eintrag abgelehnt · Hilfezugang

**Bildbezug** · Zurückgewiesener Eintrag

„Details und Lösung“ als sichtbaren Hilfezugang zum abgelehnten Eintrag herstellen. Bei gleichzeitigem Abgleichfehler beide Hilfen erreichbar halten.

## Styleguide · 32

### BQ-VIS-417-001 · Maths · Name vor der Fachüberschrift

**Bildbezug** · Maths · Fachseite

Den Namen im Kopf belassen. In der Fachansicht die zweite Namenszeile vor „Maths“ entfernen.

### BQ-VIS-417-007 · Konzept · Symbol und Abschnittstitel

**Bildbezug** · Konzept

Buchsymbol im Titel des Konzepts zeigen. Die Textentscheidung für „Über Big Quest“ unter 006 getrennt berücksichtigen.

### BQ-VIS-417-009 · Tagesfrage · Name und Fundort fehlen

**Bildbezug** · Extras

Bei „Explain it to me“ den Namen und den Fundort aus der Beispielbeschreibung entfernen.

### BQ-VIS-417-010 · Meine Familie · zusätzliche Überschrift

**Bildbezug** · Meine Familie

„Meine Familie“ über den vier unveränderten Einträgen ergänzen.

### BQ-VIS-417-011 · Fächer mit sicheren Quests · „3 von 2“

**Bildbezug** · Auf einen Blick · laufende Übung · Übungspause · offenes Lernziel · Übungspause · kein offenes Lernziel

„3 von 2“ im aktiven Beispiel und in beiden Pausenansichten übernehmen. Die zweite Zahl ist die Mindestzahl. Werte über dem Ziel bleiben zulässig.

### BQ-VIS-417-013 · Weitere Fächer · Trenner

**Bildbezug** · Wo steht Mia? · Fächer mit Lernziel

Nach „Weitere“ einen Doppelpunkt setzen.

### BQ-VIS-417-014 · Lernziellegende auf breiten Geräten

**Bildbezug** · Wo steht Mia? · Fächer mit Lernziel

Die beiden Erklärungen der Lernziellegende bei 1024 px nebeneinander zeigen.

### BQ-VIS-417-023 · Über Big Quest · Link zu den Daten

**Bildbezug** · Über Big Quest

„Sicherung und Daten“ beibehalten und im Styleguide als Link zu Sicherung und Export zeigen. Kontolöschung bei den jeweiligen Kontoeinstellungen beschreiben.

[index.html · 7174](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L7174) · [index.html · 7264-7277](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L7264-L7277) · [index.html · 8426](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8426)

### BQ-VIS-417-024 · Extras · Erklärung der Spannung

**Bildbezug** · Extras

Die Erklärung zu Selbstwahl, Obergrenze und Spannungsverlauf aus der App übernehmen.

### BQ-VIS-417-025 · Freigaben · Umfang der Erläuterung

**Bildbezug** · Zugriff und Freigaben

Die freigegebenen Datenarten wie in der App erläutern. Kurzansicht und Detailangaben in Kapitel 10 aufeinander abstimmen.

### BQ-VIS-417-026 · Anzeigename · Erläuterung

**Bildbezug** · Persönliche Angaben

Die Folgen einer Namensänderung und den Umgang mit gleichen Anzeigenamen erläutern.

### BQ-VIS-417-029 · Geräte · letzte Aktivität

**Bildbezug** · Geräteliste mit aktiven Verbindungen

Letzte erfasste Aktivität von tatsächlicher Gerätenutzung abgrenzen. Den Erklärungstext der App übernehmen.

### BQ-VIS-417-033 · QR-Code und Anleitung bei 390 px

**Bildbezug** · Einladung für zweiten Elternteil · Startcode für Mia

Bei 390 px die Anleitung unter dem QR-Code anordnen. Bei 1024 px beide nebeneinander belassen.

[index.html · 10727](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10727) · [bausteine.css · 460-461](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/styleguide/bausteine.css#L460-L461)

### BQ-VIS-417-035 · Kind angelegt · Rücknahme

**Bildbezug** · Kind angelegt – Geräteauswahl im Elternbereich

Wartestatus und „Zurückziehen“ wie in Build 417 in die Vorlage aufnehmen. Die Aktion betrifft die offene Einladung.

[index.html · 10727](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10727) · [index.html · 11079](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L11079) · [einladung.mjs · 327-336](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/src/module/einladung.mjs#L327-L336)

### BQ-VIS-417-036 · Startcode · Rückweg fehlt

**Bildbezug** · Startcode für Mia

Den zusätzlichen Rückweg „Passwort ändern“ aus der Vorlage entfernen. Die Titelentscheidung unter 037 bleibt separat.

### BQ-VIS-417-038 · Export · Symbol im Titel

**Bildbezug** · Daten exportieren · Vorher Daten exportieren

Das Dokumentensymbol in beiden Exporttiteln ergänzen.

### BQ-VIS-417-039 · Sicherungsdatum · Position

**Bildbezug** · Sicherung erstellt

Das Sicherungsdatum über die Aktionen verschieben.

### BQ-VIS-417-043 · Aufgabensteuerung · Titelsymbol

**Bildbezug** · 4 · Aufgabensteuerung mit Evaluation

Die Zielscheibe im Titel der Aufgabensteuerung entfernen. Die Steuerung betrifft auch andere Aufgaben. Symbole bei konkreten Lernzielen bleiben erhalten.

### BQ-VIS-417-046 · Unfertige Blätter · Pfeile

**Bildbezug** · 4 · Übungsblätter und sechs Ergebnisse

Aufklapppfeile auch für offene und teilweise ausgefüllte Blätter übernehmen. Offene Aufgaben im Beispiel zeigen.

[index.html · 6742-6745](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L6742-L6745) · [bausteine.css · 535-538](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/styleguide/bausteine.css#L535-L538)

### BQ-VIS-417-049 · Filter bei 390 px

**Bildbezug** · 5 · Maths, letzte acht Wochen, C oder RS

Bei 390 px Fach und Zeitraum nebeneinander zeigen. Bei 1024 px die drei Filter in einer Zeile belassen.

### BQ-VIS-417-051 · Evaluationsdetails · Aktionen

**Bildbezug** · 5 · Evaluationsdetails

„Evaluation korrigieren“ und „Evaluation zurücknehmen“ als vollständige Aktionsnamen verwenden.

### BQ-VIS-417-055 · Rücknahme · Folgen für die Familie

**Bildbezug** · 9.5 · Rückfrage vor Rücknahme

Den Rücknahmedialog mit Kind, Titel, Datum und den Folgen für Fassungsverlauf und neue Tagesrunden gemäß Build 417 beschreiben.

### BQ-VIS-417-056 · Rücknahme · mobile Anordnung

**Bildbezug** · 9.5 · Rückfrage vor Rücknahme

Die Aktionen im Rücknahmedialog bei 390 px untereinander anordnen.

### BQ-VIS-417-058 · Kind nicht verfügbar · Hinweis

**Bildbezug** · Kein Zugriff auf die Ansicht

Den neutralen Hinweis BQ-2007 mit Prüfung und nummerierter Übersicht beim unbekannten Ziel darstellen. Bekannte Ursachen separat behandeln.

### BQ-VIS-417-059 · Lernstand auf anderem Gerät

**Bildbezug** · Lernstand nicht verfügbar

BQ-2004 ohne Kindernamen und mit „Erneut prüfen“ zeigen.

### BQ-VIS-417-061 · Wartefrist · Ursache nicht sichtbar

**Bildbezug** · Wartefrist

Die Uhrzeit des nächsten Versuchs anzeigen. Bei einer Wartefrist ohne eindeutige Ursache keine zu vielen Abgleiche behaupten.

### BQ-VIS-417-062 · Erneut anmelden · Statuszeile

**Bildbezug** · Gerät entfernt · Erneute Absicherung

Bei allein erforderlicher Neuanmeldung auf eine zusätzliche Fehlermeldung zur Synchronisierung verzichten. Tatsächliche Fehler gesondert darstellen.

### BQ-VIS-417-064 · Zugang verloren · Zwischenüberschrift

**Bildbezug** · Zugang verloren

Die Überschrift „Was bedeutet das?“ übernehmen und die einzelnen Hilfeschritte getrennt anzeigen.

### BQ-VIS-417-065 · Konzept · Überschrift der Leitgedanken

**Bildbezug** · Konzept

Im Konzept „Leitgedanken von Big Quest“ verwenden. Die Seite „Über Big Quest“ folgt 006.

### BQ-VIS-417-066 · Profil · zusätzliche Überschrift

**Bildbezug** · Mein Profil

„Mein Profil“ als Überschrift ergänzen. Reihenfolge der drei Einträge beibehalten.

### BQ-VIS-417-067 · Offenes Blatt · Datumsformat

**Bildbezug** · Ein offenes Übungsblatt

Im Datum des offenen Übungsblatts auch das Jahr angeben.

### BQ-VIS-417-068 · US-Referenz · deutsche Texte

**Bildbezug** · Maths · US · Dunkel · Einstellungen · US · Hell · Profil · US · Hell

In der US-Referenz die verbliebenen deutschen Texte durch die entsprechenden englischen App-Texte ersetzen. Anschließend den englischen Vergleich wiederholen.
