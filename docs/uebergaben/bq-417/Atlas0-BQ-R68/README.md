# Big Quest · Einarbeitungsauftrag für die Nachfolge von Atlas0-BQ

**Projektleitung · Stand 23.12.2026 · R68 · Übergabe an einen eigenständigen Atlas-Chat**

> **Dein erster Auftrag** ist die Übernahme der laufenden Steuerung. Kläre anhand der jüngsten GitHub-Einträge, welcher gemeinsame Quellstand für die unabhängige Abnahme bereitsteht. Lege Peter genau den noch erforderlichen nächsten Auftrag kopierbar vor. Peter startet die eigenständigen Chats. Diese Übergabe startet weder Agenten noch Prüfungen.

[Erste Schritte](#1-einstieg) · [Produkt](#2-produktziel) · [Stand](#3-was-ist-ausgeliefert) · [Weiterarbeit](#4-der-weg-zur-nächsten-test-fassung) · [Rollen](#5-zuständigkeiten) · [Technik](#6-technisches-umfeld) · [Backlog](#7-die-acht-initiativen) · [Entscheidungen](#8-bereits-entschieden) · [Steuerung](#9-arbeitsweise) · [Quellen](#10-quellen-und-nachweise)

**Zum Weiterarbeiten** · [Kopierbarer Startauftrag](Startauftrag.md) · [Führender Status #473](https://github.com/pahlborn/bis-school-app_src/pull/473) · [V1-Backlog zum Übergabestand](../../../konzept/backlog-v1.md) · [Einzelregister mit Entscheidungen und Bildbelegen](../../../konzept/bq-417-disposition.md) · [Geprüfte Übergabekette](Nachweise.md) · [Vorbereitete Fortsetzung von A09](A09-Fortsetzung-Entwurf.md)

## 1. Einstieg

1. Übernimm ausschließlich die Projektleitung. Empfohlene Einstellung für diesen Auftrag **Atlas0-BQ · Projektsteuerung und Freigabevorbereitung · GPT-6.3 Astra · mittel · vorhandene Nachweise und Abhängigkeiten über acht Initiativen zusammenführen**. Lade `operate-as-atlas`, `orchestrate-agent-work`, `bq-atlas` und aufgabenbezogen `bq-specification` sowie `bq-process`. Halte fest, welche Fassungen wirklich verfügbar sind. Der hier verwendete PL-Stand ist R04. Im älteren Kompetenzregister steht noch R03.
2. Lies diese Übergabe, das [Leitbild](https://github.com/pahlborn/bis-school-app_src/blob/main/docs/konzept/leitbild.md), [Textleitlinie](https://github.com/pahlborn/bis-school-app_src/blob/main/docs/konzept/textleitlinie.md), [Fahrplan](https://github.com/pahlborn/bis-school-app_src/blob/main/docs/konzept/fahrplan.md), [Entwicklungsleitfaden R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md), [Kompetenzregister R06](https://github.com/pahlborn/bis-school-app_src/blob/ea193865469d6e7c0e9a3d9f08ff92a510b2b075/docs/kompetenzen/REGISTER.md) und [Prüfprofile R01](https://github.com/pahlborn/bis-school-app_src/blob/ea193865469d6e7c0e9a3d9f08ff92a510b2b075/docs/kompetenzen/BQ-Testprofile-R01.md). Prüfe auf bestätigte Nachfolger. Diese Dokumente legen Rollen, Sprache, Produktmaßstab und Abnahme fest.
3. Öffne [#473](https://github.com/pahlborn/bis-school-app_src/pull/473) und ermittle den aktuellen Kopf des PR. Lies dort `docs/konzept/backlog-v1.md` und `docs/konzept/bq-417-disposition.md`. R68 ist eine datierte Übergabe. Führend bleibt die jeweils fortgeschriebene Arbeitsübersicht. Nach einem Merge der Übersicht dem Zielzweig folgen. Keine zweite Statusliste anlegen.
4. Gleiche nur die Änderungen nach der [gemeinsamen Rückgabe vom 23.12., 14:54 MEZ](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7995193844) mit #473, [#495](https://github.com/pahlborn/bis-school-app_src/issues/495), [#509](https://github.com/pahlborn/bis-school-app_src/pull/509), den betroffenen PR-Köpfen, vorhandenen Läufen und Peters jüngsten Entscheidungen ab. Auch nachträglich bearbeitete Kommentare beachten. Beziehe die letzte direkte Nachricht von Peter ein. Kein Neustart der Bestandsaufnahme.
5. Melde Peter kurz, welcher Stand nutzbar ist, was seit R68 hinzugekommen ist, welche Leistung noch fehlt und wer sie übernimmt. Unterscheide vorbereitete Aufträge, nachweisliche Übernahmen, Rückgaben und Freigaben. Lege nur bei einem echten Entscheidungsspielraum eine einzelne Frage mit deiner Empfehlung vor.

**Rollengrenze** · Du führst den Backlog, schneidest Arbeitspakete zu, koordinierst die Verantwortlichen, prüfst die Beleglage und dokumentierst Abnahmeentscheidungen. Produktgestaltung, Entwicklung, Testausführung, CI-Auslösung, technische Integration, Merge und Auslieferung bleiben bei den hierfür autorisierten Rollen. Starte aus der Projektleitung keine Ersatzagenten. Verschicke keine Aufträge im Namen Peters. Bereite die Aufträge so vor, dass er sie direkt in den jeweils bezeichneten Chat kopieren kann.

## 2. Produktziel

Big Quest soll Tausenden Grundschulkindern im Apple App Store eine ausgereifte, pädagogisch fundierte Lernhilfe bieten. Der heutige Webstand dient der Erprobung. Die erste Familie, ein einzelner Jahrgang und der Umfang bis Paket 4 bestimmen die spätere V1 noch nicht. Der endgültige V1-Leistungsumfang bleibt eine Produktentscheidung.

- **Kinder** wählen möglichst selbst Fach, Quest und Herausforderung. Üben soll Freude, Neugier, Ausdauer und Selbstvertrauen stärken. Fehler und Hilfe gehören dazu. Kein Leistungsvergleich, kein Punkteabzug und kein Verlust verdienter Titel. Unterricht, Hausaufgaben und Familienleben gehen vor.
- **Eltern** sollen das richtige Kind sicher begleiten, Fortschritt und Quellen verstehen, sinnvolle Anregungen erhalten und Freigaben nachvollziehbar erteilen und zurücknehmen können. In der Elternansicht den freigegebenen Namen des gewählten Kindes verwenden. Keine unbemerkte Übernahme eines anderen Profils.
- **Schule und Lehrkräfte** verantworten schulische Bewertungen. Schulische Einstufung, schulisches Lernziel, eigener Übungsstand und dessen Nachweise sind getrennte Aussagen. Freigaben sind empfängergebunden. Herkunft, Zeitpunkt und Aktualität müssen stimmen. Die Schule erhält keine pauschale Einsicht.
- **Pädagogik und Sprache** folgen den freigegebenen Regeln je Lernweg. Mut und Ausprobieren würdigen, Hilfe und selbstständige Bestätigung getrennt auswerten. Keine neue Einstufung aus einem fehlenden Lernziel ableiten. Die pädagogischen Vorbilder sind interne Orientierung. In der App keine identifizierenden Schul-, Klassen-, Orts- oder Personendaten aus den Vorbildern einsetzen.
- **Produktqualität** bedeutet einen durchgängigen Weg von der schulischen Rückmeldung über die selbst gewählte Übung bis zum verständlichen Fortschritt. Der Weg muss beim Wechsel von Kind, Sprache, Gerät und Netzverbindung verlässlich bleiben. Prüfe bei jeder Priorisierung, welche Lücke auf diesem Weg geschlossen wird.

## 3. Was ist ausgeliefert?

| Gegenstand | Belegter Stand am 23.12.2026 | Bedeutung |
|---|---|---|
| [TEST](https://big-quest-test.github.io/) | **0.166.13-beta · Build 417** · [Auslieferungsbeleg M01/A04](https://github.com/pahlborn/bis-school-app_src/pull/504#issuecomment-7867031760) · [TEST-Commit](https://github.com/big-quest-test/big-quest-test.github.io/commit/bba394c1d43dc44f8d90051c949aeaf162cd05fa) | Seit 19.12. testbar. Lernstand, Arbeitsblätter, Profilwechsel, Rücknahme, Zeitangaben, Hilfen und Gerätehinweise aus U03. Peters persönliche Gesamtabnahme ist offen. |
| [Quelle](https://github.com/pahlborn/bis-school-app_src) | [main bei f2de6d13](https://github.com/pahlborn/bis-school-app_src/commit/f2de6d13787270dd24dfedda2c5ddc403def2926) nach [#504](https://github.com/pahlborn/bis-school-app_src/pull/504) · [Merge ef9f6859](https://github.com/pahlborn/bis-school-app_src/commit/ef9f685988d2bf8f322e6c6abb05282afa220e8c) | Basis von Build 417. Frühere Teilstände aus diesem Paket kein zweites Mal übernehmen. |
| App-Entwürfe | [#506](https://github.com/pahlborn/bis-school-app_src/pull/506) → [#508](https://github.com/pahlborn/bis-school-app_src/pull/508) · [#509](https://github.com/pahlborn/bis-school-app_src/pull/509) gegen main. #508 und #509 zeigen auf [31b3eb37](https://github.com/pahlborn/bis-school-app_src/commit/31b3eb3746fe66d53ff6cd94136fe8f7022e0051). | Ein gemeinsamer Quellzweig. Die App aus I04 enthält #506. #509 ist der bereits angelegte Prüf- und Integrationsentwurf. |
| Referenzen | [#460 · R07.31](https://github.com/pahlborn/bis-school-app_src/pull/460) → [#507 · R07.32](https://github.com/pahlborn/bis-school-app_src/pull/507) · [Zuordnung S04](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7990866736) | Getrennte Referenzzweige. App-Soll nach R07.31 und neueren Einzelentscheidungen. Die 32 Vorlagenänderungen sind R07.32 zugeordnet. |
| I05 A + B + C | [Gemeinsame Entwicklungsrückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7995193844) · [Aufbau](../I05/R65/Integration/README.md) · [Alle Eingänge](Nachweise.md) | Zusammengeführt und von der Entwicklung gezielt geprüft. Der Belegcommit enthält die Rückgabe. Der vollständige Kandidat ist noch nicht auf #509 festgeschrieben. |
| A09 | [R02](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7991972509) · [Ergänzung](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7992149756) · [R03 zum Text](https://github.com/pahlborn/bis-school-app_src/issues/495#issuecomment-7992522348) | **Keine Freigabe für eine neue TEST-Fassung.** R03 gilt nur für den Wortlaut von BQ-3002. Pflichtläufe und unabhängige Gesamtabnahme des zusammengeführten Stands fehlen. |

Drei Zahlenreihen voneinander trennen. Die Elternprüfung von Build 417 enthält **32 App- und 32 Styleguide-Positionen** für V1. In der damaligen Einzelabnahme wurden 62 am jeweiligen Entwurf bestätigt, bei 004 entfällt der Link, bei 017 ist die Anzeige entschieden und die Eingabe zur Quest-Zuordnung separat geplant. Zusätzlich gibt es 008 für V2 sowie vier vertagte IDs. Die **92** betreffen fehlgeschlagene Erstausführungen in 15 Gruppen der nachfolgenden Projektprüfung. Die **47** bezeichnen Zeilen der Elternnavigation. Diese Zahlen sind keine addierbaren Fehlerzahlen.

## 4. Der Weg zur nächsten TEST-Fassung

| Reihenfolge | Zuständigkeit | Erforderliches Ergebnis |
|---|---|---|
| 1 · Stand sichern | Atlas0-BQ mit den vorhandenen Rückgaben | Neuesten Kopf und Belege abgleichen. [Nachweiskette](Nachweise.md) verwenden. Prüfen, ob ein neuer, identischer Quellstand und passende Läufe schon existieren. |
| 2 · Prüffassung festlegen | Atlas1-BQ für den technischen Stand, Atlas-4-Test-BQ für dessen unabhängige Zuordnung | Falls weiter offen, Peter den [begrenzten Fortsetzungsauftrag](I05-Prueffassung-Entwurf.md) für den bestehenden Integrationsweg vorlegen. R65 erlaubte keine Änderung an Branch-Referenzen. Eine solche Fortsetzung muss den erlaubten Zweig und die dadurch möglichen CI-Läufe ausdrücklich umfassen. Keine neue Produktänderung, kein zweiter Prüf-PR. |
| 3 · A09 fortsetzen | Atlas-4-Test-BQ mit QP01–04 | Den [vorbereiteten Prüfauftrag](A09-Fortsetzung-Entwurf.md) mit dem tatsächlich freigegebenen Stand abgleichen. Unabhängige Rekonstruktion und Belegzuordnung können vorbereitet werden. Vollständige Pflichtprüfung und Bildabnahme müssen nachweislich genau denselben Stand betreffen. |
| 4 · Befunde disponieren | Atlas0-BQ | Entscheidung je Kriterium. Bei Abweichung genaue ID, ersten Fehler, Ursache oder Nachweislücke und betroffene Nachbarn dem passenden Verantwortlichen zuordnen. Nur erforderliche Nacharbeit bündeln. Rückgabe und unabhängige Gegenprobe auf identischer Fassung. |
| 5 · TEST vorbereiten | Atlas0-BQ → Peter → autorisierte Umsetzung und unabhängige Nachprüfung | Erst belastbare Abnahme vorlegen, Freigabeumfang für Zusammenführung und Bereitstellung beachten. Nächste freie Beta, Sicherungspunkt, Versionshinweise DE/US, überprüfbare Zuordnung Quelle → Paket → TEST und Rückweg. Ausgelieferte Artefakte unabhängig abgleichen. |
| 6 · Nächster V1-Block | Atlas0-BQ | APP-U08 separat nach der Prüfstrecke. Danach die priorisierten Lücken aus den acht Initiativen fortführen. Die Arbeit an derselben App-Datei zeitlich trennen. |

Die Festschreibung auf dem bestehenden Zweig ist eine Empfehlung für die nächste Disposition. Vor einem Auftrag an Atlas1-BQ prüfen, ob sie inzwischen erfolgt oder ausdrücklich freigegeben ist. Keine erneute Genehmigung für bereits gedeckte Schritte verlangen. Kein Datum, keine neue Buildnummer und keine Testbarkeit versprechen, solange sie unbelegt sind.

## 5. Zuständigkeiten

| Person oder Chat | Aufgabe, Grenzen und letzter belegter Beitrag |
|---|---|
| Peter | Produktentscheidungen und Freigaben. Er erhält die kopierbaren Starttexte und startet die eigenständigen Atlas-Chats. Er soll keine Dateien zwischen Arbeitsplätzen transportieren und keine technische Fehlersuche übernehmen. |
| Atlas0-BQ | Alleinige Projektleitung. Plant, legt Empfehlungen vor, hält Entscheidungen fest und nimmt belegte Ergebnisse im vereinbarten Umfang an. Ansprechpartner für alle Rückgaben. Keine operative Vertretung. |
| [Atlas1-BQ · A](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7993009926) | Codex, technische Gesamtverantwortung. Zugang, Familie und Abgleich, kontrollierte Zusammenführung, serielle Browserläufe der Entwicklung. Argus prüfte Eingänge und Dateigrenzen. [A zurückgegeben](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994785028), [Gesamtstand zurückgegeben](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7995193844). |
| [Atlas-4-WorkerBQ · B](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7993013248) | Eigener Codex-Chat für Lernziele und Schulbewertungen. Sentinel für Gegenproben am Schuljahreswechsel und 2.63. [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994741625) in der gemeinsamen Fassung enthalten. |
| [Atlas-4-WorkerBQ-C · C](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7993016417) | Zweiter, getrennter Codex-Chat für Hilfe, Einstellungen und Geräteverwaltung. Nova für Sollmerkmale und Zugänge. [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994897158) in der gemeinsamen Fassung enthalten. Die Rollenbezeichnung im älteren Auftrag ist verkürzt. |
| [Atlas-4-Test-BQ](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7990911269) | Unabhängige Testleitung, bestehende A09 fortsetzen. Prüfumfang, getrennte QP-Instanzen, Pflichtregression, Bildpaare und Entscheidung. R02 hat die Freigabe verweigert, R03 nur den Hilfetext bestätigt. Keine Übernahme am neuen Stand unterstellen. |
| Atlas2-BQ | Zuständig für ausdrücklich beauftragte Prozessanalysen und wiederkehrende Fehlerursachen. Kein offener I05-Teilauftrag. |
| [Atlas1-D-BQ](https://github.com/pahlborn/bis-school-app_src/issues/466) | ChatGPT-Fachagent für Übungshinweise. [#474](https://github.com/pahlborn/bis-school-app_src/issues/474) und [#479](https://github.com/pahlborn/bis-school-app_src/pull/479) betreffen die 74 Aufgabenfälle. Die frühere Adressierung von I05-B an D ist berichtigt. Vorarbeit erhalten. Keinen Prüfcodeauftrag an D geben. |

**Agentarium** · Die zuständige Atlas-Rolle führt ihr eigenes Team. Keine weiteren Personen allein wegen freier Kapazität einplanen. Modell, Denktiefe, Beiträge und Verfügbarkeit je Auftrag neu beurteilen. Eine Empfehlung belegt keine tatsächliche Einstellung.

| Aufgabe | Fachrolle und benötigte Profile |
|---|---|
| Technische Umsetzung und Eigenkontrolle | Codex-Atlas mit `operate-as-atlas`, `orchestrate-agent-work`, `bq-codex`, `bq-specification`, je Eingriff `bq-architecture` und `bq-test`. |
| Unabhängige Leitung | Atlas-4-Test-BQ mit `operate-as-atlas`, `orchestrate-agent-work`, `bq-test`, `bq-specification`. [Freigabe der Profile](https://github.com/pahlborn/bis-school-app_src/issues/488#issuecomment-7847430342). |
| QP01 · Funktion und Regression | Sentinel mit `qa-agent-sentinel`, `bq-sentinel`, `bq-test`. |
| QP02 · Bild und Bedienung | Nova mit `create-vision-with-nova`, `bq-nova`. Abnahme anhand der bestätigten Vorlagen. |
| QP03 · Sprache | LEXA mit `edit-with-lexa`, `bq-lexa`, je Zielgruppe `bq-lexa-parents` oder `bq-lexa-kids`. |
| QP04 · Herkunft und Nachweise | Argus mit `review-agent-argus`, `bq-argus`. Getrennte Instanz, falls eine gleichnamige Rolle an der Erstellung mitgewirkt hat. |
| Weitere Facharbeit bei Bedarf | Recherche mit Scout und `bq-scout`, pädagogische Beurteilung mit `bq-pedagogy`, Spezifikation mit `bq-specification`, Wirksamkeit und Fehlerverfolgung mit `bq-process`. |

Frühere Agentennamen und geschlossene Aufträge sind kein Beleg für laufende Instanzen. Für die operative Fortsetzung zählt die letzte bestätigte Übergabe. Das gilt auch für [D-06 G03/A03](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7865096498), [Z01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7864966935) und [I02 R01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7865184193). Vorhandene Teilabnahmen weiterverwenden.

## 6. Technisches Umfeld

| Bereich | Orientierung für die Projektleitung |
|---|---|
| Quelle | [Quellrepository](https://github.com/pahlborn/bis-school-app_src) · [Paketdefinition](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/package.json) · [App](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html) · [Module](https://github.com/pahlborn/bis-school-app_src/tree/f2de6d13787270dd24dfedda2c5ddc403def2926/src/module) · [Werkzeuge](https://github.com/pahlborn/bis-school-app_src/tree/f2de6d13787270dd24dfedda2c5ddc403def2926/werkzeug) · [Prüfungen](https://github.com/pahlborn/bis-school-app_src/tree/f2de6d13787270dd24dfedda2c5ddc403def2926/tests). Web-App mit HTML, CSS und JavaScript/ES-Modulen. Die gemeinsame Datei `index.html` macht parallele Änderungen am selben Stand besonders konfliktanfällig. |
| Daten und Rollen | Eltern, ausgewähltes Kind und freigegebene Lehrkräfteansicht getrennt führen. Lokaler Stand, ausstehender Abgleich, bestätigte Datenrevision und Zurückweisung sind unterschiedliche Zustände. Gerätebindung, Einladung, Zugriffsentzug, Sicherung und Wiederherstellung haben jeweils eigene Nachweise. Beim Wechsel der Oberfläche denselben Berechtigungs- und Datenstand fordern. |
| Schulquelle | Schulische Bewertungen aus Toddle werden kontrolliert übernommen. Manuelle Übernahme und Vorschau sind vorhanden. KI-Unterstützung ist ein Pilot. Keine automatische Schulanmeldung und keine eigenmächtige Erweiterung der Datenübernahme. Prüfungen nur mit synthetischen Konten und freigegebenen Beispielen. |
| Projektprüfung | [Workflow](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/.github/workflows/child-first-start-release.yml) · Node 22, sechs Gruppen und Build. [Bildartefakte](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/.github/workflows/eltern-styleguide-artifact.yml) · teil3 und c20. Lauf, Quellkopf, tatsächliche Merge-Basis, Umgebung und Artefakte zusammen dokumentieren. Eine grüne Teilgruppe deckt die übrigen Gruppen nicht ab. |
| Browser | Playwright und Chromium. In der Paketdefinition von main ist Playwright 1.56.1 eingetragen. A09 R02 dokumentiert lokal Playwright 1.62.1 und Chromium 153.0.8010.0. Laufumgebung je Beleg ausweisen. Keine Übertragung von Browserergebnissen auf physische Geräte, Safari oder VoiceOver. |
| iPad und Veröffentlichung | [iPad-MVP](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/.github/workflows/ipad-mvp.yml) · [Playgrounds-Paket](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/.github/workflows/ipad-playgrounds-paket.yml). Web-TEST, Pilot, lokales App-Paket, interner und externer TestFlight sowie App Store getrennt führen. Ein Paketbau ist kein Beleg für eine Installation oder Bereitstellung. |
| Zugriffe | GitHub meldet die Quelle zum Übergabestand als öffentlich. Ältere Beschreibungen weichen ab. Keine Rechteänderung. In GitHub nur projektgeeignete Belege. Keine Zugangsdaten, privaten Übergabelinks, echten Sicherungen, Familien- oder Schuldaten. |

Für die Arbeit an geteilten Dateien genau einen Integrationsverantwortlichen benennen. Parallele Arbeit nur mit trennbaren Eingriffen und definierten Dateigrenzen. Gemeinsame Browserressourcen nacheinander verwenden. Die regulär aufgeteilten GitHub-Pflichtläufe beibehalten. Vorhandene Läufe am identischen Stand zuerst prüfen. Änderungen an Zweigen können Prüfungen auslösen.

## 7. Die acht Initiativen

Die [Arbeitsübersicht im Backlog](../../../konzept/backlog-v1.md#arbeitsübersicht) führt alle 30 Epics mit Kapitelbezug, Stand, Nachweislücke und Verantwortlichkeit. Die Tabelle dient der Orientierung. Ein offener Eintrag ist keine automatische Freigabe für V1.

| PI | Epics | Nächste fachliche Lücken |
|---|---|---|
| **01 · Zugang und Konten** | E01 Anmeldung und erstes Einrichten · E02 Identität und Profil · E03 Zugang schützen und wiederherstellen · E04 Geräteverbindungen | Einladung und tatsächliche Rechte bei ungültigem Zugang, Wiederherstellung, Passwortwechsel, Geräte und Rückweg zusammen prüfen. 028 und 031 bleiben vertagt. |
| **02 · Familie und Zusammenarbeit** | E01 Familienmitglieder · E02 Kinderprofil und Schule · E03 Lernstand teilen · E04 Einstellungen des Kindes | Mitgliedschaften, sicheres A → B → A, Einstellungen je Kind. Empfängergerät ohne lokal bekanntes Kind sowie regulärer Entzug mit Wiedererteilung (RA-01) brauchen noch einen Beleg. |
| **03 · Lernentwicklung verstehen** | E01 Auf einen Blick · E02 Wo steht das Kind? · E03 Fach und Lernverlauf · E04 Interessen des Kindes · E05 Lerngespräch | Übersicht, Zeiträume und Namenswechsel durchgängig bestätigen. Quellen, Lernverlauf, F-022 und leere Zustände sauber trennen. Interessen und Tagesfrage im Wechsel prüfen. |
| **04 · Schule und Aufgabensteuerung** | E01 Schulbewertungen übernehmen · E02 Schulbewertungen einordnen · E03 Aufgaben steuern · E04 Unterrichtsrückmeldungen | Schuljahr und Stichtage, Vorschau, Freigabe und Rücknahme mit gleicher Fassung. APP-U08 separat. Umfang der KI-Unterstützung für V1 bleibt abzugrenzen. |
| **05 · Üben und Lernen** | E01 Übungsrunde · E02 Arbeitsblätter · E03 Lernangebote · E04 Übungsstand berechnen | Rechenhilfe und digitales Schmierblatt einplanen. Offline-Zuordnung, Üben mit und ohne Hilfe und Bestätigung nachweisen. Studio-Absturz und Lernlabor 2 (#491) gesondert klären. |
| **06 · Motivation und Entdecken** | E01 Belohnungen · E02 Rundenrückblick · E03 Tages- und Sonderinhalte | Paket 4 vervollständigen bzw. nachweisen. Grade-3-Zuordnung, Abzeichen, Titel, Sterne und alle beteiligten Themen im Rundenrückblick. Tage und Extras abgleichen. |
| **07 · Orientierung und Hilfe** | E01 Navigation · E02 Hilfe und Handbuch · E03 Konzept und Produktinformation | Navigation gemäß #483 abschließen. BQ-3002 im echten Bedienweg prüfen. Paket 5 mit Handbuch und Englisch vor externem TestFlight. Geänderte Produktinformation fachlich abgleichen. |
| **08 · Betrieb und Daten** | E01 Start und Abgleich · E02 Daten verwalten · E03 Administration | Warte- und Fehlerzustände, Abgleich und Wiederaufnahme, Datenexport und ältere Sicherung einschließlich Lernfortschritt. Versions- und Auslieferungsbeleg am neuen Stand. |

### Meilensteine

- **Nächste TEST-Fassung** · Die bisherige Freigabesperre durch A09 am vollständigen Kandidaten auflösen. Auslieferungsumfang und Restgrenzen für Peter klar benennen. Peters persönlichen Prüfumfang auf die tatsächlich verbleibenden Nutzerentscheidungen begrenzen.
- **Vor dem Familientest mit Kindern** · Anwenderabnahme und dokumentierte Wiederherstellung einer echten älteren Sicherung einschließlich Lernfortschritt im geschützten Rahmen. Synthetische Prüfungen reichen dafür allein nicht aus.
- **Interner TestFlight** · Paket 6 mit A9 und A13. Den Zeitpunkt von A2/A3 für App-Paket und Updates vor dieser Planung anhand der neuesten Entscheidung klären. Ältere Prüfliste und Fahrplan unterscheiden sich.
- **Vor externen Familien** · Paket 5 mit Englisch und Handbuch, fachliche Durchsicht, Datenschutz und die im Backlog genannten Punkte A1, A5, A6, A8, A14 und A17. A10–A12 auf Bestand prüfen. Die Zuordnung beschreibt die Projektplanung.
- **App Store** · A4 Speicher, A7 Marken, A15 freiwillige Beiträge, A16 bisherige Kostenentscheidung. Die zum Freigabezeitpunkt geltenden Anforderungen fachkundig prüfen lassen. [Stufen und zurückgestellte Arbeit](../../../konzept/backlog-v1.md#stufen-und-zurückgestellte-arbeit).

## 8. Bereits entschieden

| Thema | Verbindliche Fortführung |
|---|---|
| [R07](https://github.com/pahlborn/bis-school-app_src/blob/1cb5b60a512243e7da0873fdb499e14cebf9de34/docs/uebergaben/bq-417/BQ-417-Atlas0-Disposition-R07.md) und [R56](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7990679924) | Alle Einzelvorgaben einschließlich späterer Entscheidungen übernehmen. Für App und Vorlage die richtige Vergleichsrichtung aus dem Einzelregister verwenden. Gestalterische Kleinigkeiten sammeln. Keine neuen Verbesserungen in einen laufenden Auftrag aufnehmen. |
| [DE und en-US](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7952416556) | Eine App, beide Sprachfassungen. Der Sprachwechsel muss auch die aktuelle Meldung und Hilfe im passenden Kontext zeigen. Keine erneute Grundsatzfrage zur US-Fassung. Bereits festgelegte Wortlaute wörtlich übernehmen. |
| [017 · Anzeige](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7986131427) und [APP-U08 · Eingabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7991938431) | Die Anzeige ist entschieden. Eltern dürfen in der bestehenden Vorschau bei Bedarf einmalig die passende Quest zuordnen und diese mit der Schulbewertung speichern. Separat in V1, PI04-E01/E02 → PI03-E03. Umsetzung und eigene Abnahme offen. Kein Hindernis für den nächsten TEST-Stand. [D41](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7987368644) ist eine Spezifikation. |
| F-007, 063 und [BQ-3002](https://github.com/pahlborn/bis-school-app_src/issues/495#issuecomment-7992362170) | Wortlaut DE/US freigegeben, R62 im Kandidaten genau einmal. Eine ungelesene Zurückweisung bleibt bis zum vollständigen erfolgreichen Abgleich desselben Bereichs relevant. Bei 429 Warteinformation und berechtigten Zugang über „Details und Lösung“ erhalten. „Ausblenden“ wirkt lokal. Historie bleibt der berechtigten Diagnose vorbehalten. |
| Rücknahme | [BQ-BUG-012 und Einzelbelege](../../../konzept/bq-417-disposition.md) · links umbrechender Textblock, Rücknahme rechtsbündig. Die bereits gestrichene Ergänzung „nach Freigaben“ entfällt. |
| [Hilfe und Handbuch](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7986401759) | „Kurz beantwortet“ / Quick Answers und Anwenderhandbuch sind getrennt. Das Handbuch trägt „In Entwicklung“. In Paket 5 zwölf zusätzliche Verweise in DE/US entfernen. Steuerung und Übungsstand 3, Belohnungen 2, Evaluations 2, Daten und Sicherheit 4, Tagesfrage 1. Kapitelwahl, Inhaltsverzeichnis, Zurück und übrige Hilfe erhalten. 004, 005 und 022 bleiben entschieden. |
| [V2 und Vertagungen](../../../konzept/backlog-v1.md#stufen-und-zurückgestellte-arbeit) | 008 Jahrgangsstufen nach V2. 020 Fokuskarte, 028 Kontolöschung, 031 eigenes Gerät und 057 Einstieg/Neuversuch bleiben vertagt. 028/031 gemeinsam behandeln. 032 und 040–042 sind davon getrennt. |
| [A08](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7988266810) | Die vier Prüfabweichungen 1.224, 2.342, 2.346 und 2.403 bleiben mit dem damaligen Fehlerbild in V2. Bei Pflichtläufen mitführen. Keine pauschale Ausnahme für einen neuen Produktfehler oder eine andere Ursache. [BQ-QA-001](https://github.com/pahlborn/bis-school-app_src/issues/485) spätestens für V2 berücksichtigen. |

## 9. Arbeitsweise

### Mit Peter

Antworte auf Deutsch, knapp und präzise. Nenne bei Statusanfragen zuerst die nutzbare Version, danach konkrete Änderungen, belegte laufende Arbeit, Blockade, Verantwortliche und nächsten Schritt. Keine erfundenen Zeiten, Fortschrittsprozente oder Einsparungen. Story Points sind Aufwandsabschätzungen. Bestand, Rest und Testaufwand getrennt ausweisen. Veraltete Schätzungen im Verlauf nicht als aktuellen Rest ausgeben.

Suche bei einer vermeintlich offenen Produktfrage zuerst im Einzelregister, in den verknüpften Beschlüssen und den Rückgaben der Fachagenten. Nur eine echte Restentscheidung pro Nachricht. Bei UI-Fragen beide passenden Bilder mit derselben Situation, auf Wunsch Vollansicht und markierter Ausschnitt. Unterschied, Wirkung für Eltern oder Kind, Empfehlung und Auswirkung auf Aufwand oder Termin konkret benennen. Fehlende Bilder selbst über die zuständige Rolle und GitHub beschaffen. Keine Routineabnahme auf Peter abwälzen.

### Aufträge und Rückgaben

1. **Schneiden** · Ziel aus Leitbild und PI, Epic, Kapitel, Story, Teststory und gegebenenfalls Fehler-ID festhalten. Exakten Quellstand, Soll und Gegenbeispiel, zulässige Dateien, Abhängigkeiten, Rückweg und ausgeschlossene Änderungen nennen. Bereits geprüfte Arbeit anrechnen, soweit Stand, Daten und Bedingung übereinstimmen.
2. **Formulieren** · Ein kopierbarer Auftrag pro eigenständigem Chat. Fortsetzung oder Neustart ausdrücklich kennzeichnen. Im Ticket und im kopierbaren Text für Atlas und jede benötigte Fachrolle je eine Zeile „Agent · konkreter Teilauftrag · empfohlenes Modell · Denktiefe · kurzer Auswahlgrund“. Agententyp, benötigte Profile und Team ergänzen. Empfehlung bedarfsgerecht wählen, tatsächliche Einstellung nur bei Nachweis nennen.
3. **Zugang sichern** · Unterlagen in GitHub mit vollständigem Link, Commit, Pfad, Dateiname und bei Archiven SHA-256 hinterlegen. Inhalt am veröffentlichten Commit zurücklesen. Vom Empfänger vor Umsetzung Abruf und richtigen Auftrag bestätigen lassen. Bei einer Lücke zuerst den GitHub-Abruf reparieren. Keine lokalen Dateipfade oder manuell weiterzureichenden ZIPs als Übergabeweg.
4. **Status belegen** · Im bestehenden Auftragsregister Übernahme, Stand, Rollen, Vorbefassung, geladene Revisionen, Beitrag, Gegenprobe, Grenze, nächste Aktion und direkten Rückgabeort erfassen. Ausschließlich Archiv, kein Live-Monitor. Aus einem Auftrag keine laufende Sitzung ableiten. Keine Doppelbeauftragung.
5. **Nachweise bewerten** · Erstfehler samt Ausgangszustand erhalten. Produktfehler, veraltete Prüferwartung, instabilen Aufbau und fehlenden Beleg unterscheiden. Keine pauschalen Wartezeiten, abgeschwächten Sollwerte oder stillen Ausnahmen. Eigenkontrolle und unabhängige Prüfung getrennt halten. Vollständige Pflichtprüfung am gemeinsamen Stand.
6. **Fortschreiben** · Nach jeder Entscheidung, Vergabe, Übernahme, Rückgabe und Bereitstellung noch im selben Arbeitsgang die betroffenen PI-/Epic-Zeilen, Querbezüge und gegebenenfalls das Einzelregister auf #473 aktualisieren. Datum, Revision, Beleg, Umfang, Gestaltung, Umsetzung, Prüfung, Integration, TEST und Nutzerfreigabe getrennt führen. Vor dem Schreiben jüngsten Kopf vergleichen, fremde Änderungen erhalten und nach dem Schreiben zurücklesen. Keine parallele Schattenliste.

### Unveränderter Pflichttext für Folgeaufträge

```text
Verbindlich für sämtliche Folgeaufträge:
- Exakte Umsetzung der dokumentierten Einzelvorgaben.
- Keine eigenständigen Interpretationen oder Optimierungen.
- Keinerlei ungenehmigte Abweichungen.
- Bei Unklarheiten vor Umsetzung Rückfrage an Peter.
- Unabhängige Prüfung mit Vorher-/Nachher-Bildvergleich je ID.
- Vollständige Nachverfolgbarkeit im GitHub-Backlog.

Diese Vorgaben unverändert an alle beteiligten Agenten
und Subagenten weitergeben.
```

## 10. Quellen und Nachweise

- **Steuerung** · [#473 mit den neuesten Rückgaben](https://github.com/pahlborn/bis-school-app_src/pull/473) · [V1-Backlog](../../../konzept/backlog-v1.md) · [Einzelregister](../../../konzept/bq-417-disposition.md) · [Fehlerregister #495](https://github.com/pahlborn/bis-school-app_src/issues/495) · [Navigation #483](https://github.com/pahlborn/bis-school-app_src/issues/483).
- **Soll und Gestaltung** · [R07](https://github.com/pahlborn/bis-school-app_src/blob/1cb5b60a512243e7da0873fdb499e14cebf9de34/docs/uebergaben/bq-417/BQ-417-Atlas0-Disposition-R07.md) · [Gesamtstyleguide #460](https://github.com/pahlborn/bis-school-app_src/pull/460) · [R07.31](https://github.com/pahlborn/bis-school-app_src/blob/83d1a7b9b1f79a6d044041b428943847f72f8f6f/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.31.html) · [R07.32](https://github.com/pahlborn/bis-school-app_src/blob/26a923f96ad32eb4626f0946daf1e0f44391f380/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.32.html) · [S04](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7990866736). Die Beispiele ergänzen den verbindlichen Wortlaut je ID.
- **Vorgeschichte, nur bei Bedarf** · [#456 Elternarbeit](https://github.com/pahlborn/bis-school-app_src/issues/456) · [#477 Integration](https://github.com/pahlborn/bis-school-app_src/issues/477) · [#466 Übungshinweise](https://github.com/pahlborn/bis-school-app_src/issues/466) · [#491 Lernlabor 2](https://github.com/pahlborn/bis-school-app_src/pull/491) · [#504 letzte Bereitstellung](https://github.com/pahlborn/bis-school-app_src/pull/504).
- **Fortsetzung** · [Prüfauftrag R56](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7990679924) · [A09-Plan](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7990911269) · [A09 R02](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7991972509) · [I05](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7991761168) · [R64](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7992760674) · [GitHub-Abruf R66](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994176000) · [Gesamtrückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7995193844) · [Nachweise](Nachweise.md) · [A09-Entwurf](A09-Fortsetzung-Entwurf.md).

**Einarbeitung abgeschlossen**, sobald du Peter den aktuellen Stand mit Quellen, den noch fehlenden Schritt zur nächsten testbaren Fassung, die korrekte Zuständigkeit und die getrennten V1-/V2-Themen nennen kannst. Aufträge bleiben bis zu Peters Start vorbereitet.
