# Fehler-Backlog der laufenden Beta

Fehler, die Tester auf der Testinstanz finden. Behoben wird auf dem Pflegezweig `beta/0.152` (Nummern 0.152.10 …) und zusätzlich auf `main`, jeweils erst nach Peters Freigabe (siehe `docs/konzept/fahrplan.md`, „Pflegezweig der laufenden Beta“). Neue Funktionen gehören nicht hierher, sondern in den Fahrplan.

| Nr. | gefunden | Version | Fehler | Stand |
| --- | --- | --- | --- | --- |
| F-001 | Peter, 28.11.2026 | 0.152.9-beta | Daumen 👍/👎 bei Witz, Pisolala, Word of the Day: keine sichtbare Rückmeldung, lässt sich mehrfach drücken | umgesetzt im Kandidaten 0.163.0-beta (Paket 3, Schritt 3); Abnahme/Veröffentlichung separat |
| F-002 | Peter, 28.11.2026 | 0.152.9-beta | „Kind anlegen“ zeigt nur einen QR-Code, keinen Link – auf demselben Gerät wie dem der Eltern nicht nutzbar | umgesetzt im Kandidaten 0.163.0-beta (Paket 3, Schritt 3); Abnahme/Veröffentlichung separat |
| F-003 | Abgleich, 28.11.2026 | 0.152.9-beta | Elterntexte mit Pronomen für Kind, Lehrkraft und zweiten Elternteil („her“, „she“, „er“) statt neutraler Formulierung | umgesetzt im Kandidaten 0.163.0-beta (Paket 3, Schritt 3); Abnahme/Veröffentlichung separat |
| F-004 | Abgleich, 29.11.2026 | 0.152.9-beta | „Angaben löschen“ (Profil) löscht auch Schule und Klasse, die Rückfrage nennt das nicht | erledigt durch Entscheidung: Knopf entfällt (Peter 29.11.), Umsetzung in Paket 3 |
| F-005 | Abgleich, 29.11.2026 | 0.152.9-beta | Link in der Kalender-Erinnerung (.ics) zeigt auf die alte Produktivadresse (Altstand v148) statt auf die laufende Instanz | umgesetzt im Kandidaten 0.163.0-beta (Paket 3, Schritt 3); Abnahme/Veröffentlichung separat |
| F-006 | Abgleich, 29.11.2026 | 0.152.9-beta | Testinstanz: „Sicherung zurückspielen“ ist sichtbar, bricht aber mit „In dieser Fassung lässt sich eine Sicherung noch nicht zurückspielen.“ ab | umgesetzt im Kandidaten 0.163.0-beta (Paket 3, Schritt 3); Abnahme/Veröffentlichung separat |
| F-007 | Peter, 07.12.2026 | 0.165.2-beta | Kopfzeile zeigt dauerhaft „BQ-3002 · 1 gespeicherte Ablehnung“; die Ursache der Ablehnung ist nicht untersucht, und Eltern können die gelesene Meldung nicht quittieren | umgesetzt im Kandidaten 0.166.0-beta nach Peters ersetzendem E1-Auftrag vom 08.12.; vollständige CI/Abnahme separat, siehe F-007 |

## F-001 · Daumen ohne sichtbare Rückmeldung

- **Beobachtung (Peter):** Nach dem Drücken von 👍 oder 👎 ändert sich nichts Sichtbares; der Knopf lässt sich immer wieder drücken.
- **Ursache laut Code (`main` 3e5b932):** `src/module/inhaltsfeedback.mjs` setzt nach dem Klick `aria-pressed="true"` und zeichnet die Knöpfe neu. Für `.content-feedback .btn[aria-pressed="true"]` gibt es in `index.html` aber keine Darstellung, deshalb sieht der gedrückte Knopf aus wie vorher. Ein zweiter Druck auf denselben Knopf wird still ignoriert (kein doppeltes Speichern), ein Wechsel 👍 ↔ 👎 ist erlaubt.
- **Erwartet:** Der gewählte Daumen ist deutlich hervorgehoben (z. B. Rahmen und Hintergrund wie bei der Emoji-Auswahl im Profil, `.pf-emojis button[aria-pressed="true"]`), dazu eine kurze Rückmeldung für das Kind (z. B. „Thanks!“). Ein erneuter Druck auf denselben Daumen ändert nichts; umentscheiden bleibt möglich.
- **Grenzen:** Speichern (`contentFeedback`, Ereignis `content_vote`) und die Regel „👎 bei einem Witz blendet ihn aus“ bleiben unverändert. Tests für die Darstellung des gedrückten Zustands und für „zweiter Druck ändert nichts“.

## F-002 · Kind anlegen: nur QR-Code, kein Link

- **Beobachtung (Peter):** Nach „Kind anlegen“ erscheint nur der Start-QR-Code. Soll das Kind auf demselben Gerät üben wie ein Elternteil, lässt sich der Code dort nicht scannen.
- **Ursache laut Code (`main` 87fd214, `index.html` im Familien-Blatt):** Ein Feld mit Link gibt es nur bei der Einladung eines Elternteils durch den Admin (`linkBox` nur für `zweck==='adminEltern'`), „Als E-Mail-Entwurf sichern“ nur für Elternteile. Für ein Kind zeigt die Seite nur den QR-Code und den Text „Auf dem Gerät von [Name] die Kamera auf den Code richten …“.
- **Mögliche Lösungen (Entscheidung Peter):**
  - A: wie bei der Elternteil-Einladung zusätzlich den Link zeigen (kopieren), der auf demselben Gerät geöffnet werden kann.
  - B: zusätzlich ein Knopf „Auf diesem Gerät anmelden“: Elternteil wird abgemeldet, die erste Anmeldung des Kindes öffnet sich mit dem Start-Code (das Gerät ist schon verbunden).
- **Entscheidung (Peter, 28.11.): Lösung B**, der QR-Code bleibt daneben für ein eigenes Gerät des Kindes; Lösung A entfällt. Grund: Ein kopierter Link öffnet sich auf dem iPad meist in Safari statt in Big Quest vom Home-Bildschirm (getrennter Speicher), im Playgrounds-Projekt ähnlich.
- **Vor der Umsetzung prüfen und berichten:** ob der Knopf das Elternteil abmeldet oder nur den Elternbereich schließt; Ablauf auf einem Gerät, auf dem schon ein Geschwisterkind übt („Who's here?“).
- **Grenzen:** Start-Codes nur persönlich zeigen (heutiger Hinweis bleibt); keine Codes in Protokollen; Tests für beide Wege, ein Gerät mit Eltern- und Kindkonto.

## F-003 · Pronomen in englischen Elterntexten

- **Fund (Abgleich Code ↔ Klickdummy, 28.11.):** Allgemeine Texte für Eltern verwenden Pronomen, obwohl sie für jedes Kind gelten (Backlog 3.14 „Texte kindneutral“):
  - `index.html` (Hilfe je Quest, Word Problems, englisch): „Don’t calculate for her.“
  - `index.html` (Hilfe je Quest, Anleitung schreiben, englisch): „let her say the steps …“
  - `index.html` (Persönliche Einstellungen, englisch): „A teacher sees the name and date of birth only with your grant – so she can tell children with the same first name apart.“
  - `index.html` (Familie › Zweiten Elternteil einladen, deutsch): „Er sieht danach dieselben Kinder wie Sie.“ und „Dann wählt er ein eigenes Passwort.“ – setzt einen Mann voraus; neutral: „Die eingeladene Person sieht danach dieselben Kinder wie Sie.“, „Danach wählt die Person ein eigenes Passwort.“ (Klickdummy „Dialog Familie“).
- **Nicht betroffen:** Aufgaben und Geschichten mit erfundenen Figuren (z. B. Nofretete, Ana, Mia in Aufgabentexten); deutsche Elterntexte (geprüft: „Ihr Kind“, keine Pronomen für das Kind gefunden).
- **Vorschlag:** neutral umformulieren, z. B. „Don’t calculate for your child.“, „let your child say the steps …“, „… so the teacher can tell children with the same first name apart.“
- **Grenzen:** nur Texte; keine Logik. Suche nach she/her im Quelltext von `index.html` und `src/module`; weitere Stellen in später geladenen Inhalten sind möglich.

## F-004 · „Angaben löschen“ löscht mehr, als die Rückfrage sagt

- **Fund (Abgleich, 29.11.):** ⚙️ › Für [Kind] › Profilangaben › „Angaben löschen“ fragt „Name, Nachname, Geburtstag und Emoji auf diesem Gerät löschen? Lerndaten bleiben.“, löscht aber zusätzlich `mySchool` (Jahrgangsstufe, Klasse, Schule) (`index.html`, `bindProfileAdmin`).
- **Folge:** Nach dem Löschen fehlt die Jahrgangsstufe; die Eltern wissen nicht, warum.
- **Vorschlag:** Rückfrage und Hinweis nennen auch Schule und Klasse: „Name, Nachname, Geburtstag, Emoji sowie Schule und Klasse werden auf diesem Gerät gelöscht. Der Lernstand bleibt.“ (Klickdummy „Dialog Profil und Schule“). Alternative: Schule und Klasse nicht mitlöschen – Entscheidung Peter.
- **Grenzen:** nur Text der Rückfrage bzw. Umfang des Löschens; Test, der den gelöschten Umfang prüft.
- **Entscheidung (Peter, 29.11.):** „Angaben löschen“ entfällt ganz. Stattdessen lässt sich im Bearbeiten jedes Feld leeren (Vorname, Nachname, Geburtstag leer lassen; Emoji „kein Emoji“; Klasse und Schule leer lassen; Jahrgangsstufe bleibt Pflicht). Ganz löschen weiter über Familie › 🗑️ Löschen bzw. Über Big Quest › „Daten exportieren und löschen“. Gehört in den Auftrag für Paket 3, Schritt 3 (⚙️ Einstellungen); siehe Backlog 3.21 und Klickdummy „Dialog Profil und Schule“.

## F-005 · Kalender-Erinnerung verlinkt die alte Adresse

- **Fund (29.11.):** `calendarText` in `index.html` schreibt fest `https://pahlborn.github.io/bis-school-app/` in `DESCRIPTION` und `URL` der Kalenderdatei. Diese Adresse läuft mit dem Altstand v148; Tester der Testinstanz landen beim Tippen auf den Link in der alten App.
- **Entscheidung (Peter, 29.11.):** beheben; die Kalender-Erinnerung bleibt sonst wie sie ist, Neuentwurf in v2 (Backlog).
- **Vorschlag:** die Adresse verwenden, von der Big Quest gerade läuft (z. B. `location.origin` + Pfad), ohne Kennungen oder Codes im Link.
- **Grenzen:** nur der Link; Test, der die Adresse in der erzeugten Datei prüft.

## F-006 · Testinstanz: Sicherung lässt sich nicht zurückspielen

- **Fund (29.11.):** Der Testbau enthält das Modul `lesen` (`src/module/module.json`, `"bau": "test"`), damit ist `EV_LESEN` wahr. `readRestoreFile` bricht dann mit „In dieser Fassung lässt sich eine Sicherung noch nicht zurückspielen.“ ab (Kommentar im Code: ein Zurückspielen muss erst zu Ereignissen werden, „task 6“). Sichern funktioniert, Zurückspielen nicht.
- **Folge:** Knopf „📂 Sicherung zurückspielen“ und Schritt 7 der Ersten Schritte („Eine Sicherung als Datei schützt den Lernstand …“) versprechen in der Beta mehr, als sie hält. Der Abgleich über die Konten mildert das Risiko eines Datenverlusts, ersetzt das Zurückspielen aber nicht.
- **Mögliche Wege (Entscheidung Peter):**
  - A: In der Beta „Sicherung zurückspielen“ ausblenden und unter Sicherung & Daten ehrlich sagen, dass Zurückspielen in dieser Fassung noch nicht geht.
  - B: Zurückspielen als Ereignisse („task 6“) vorziehen, damit es auch im Testbau funktioniert.
  - C: so lassen.
- **Grenzen:** keine Änderung an Sicherungsdateien; bestehende Tests bleiben grün.
- **Entscheidung (Peter, 29.11.):** Weg B. „Wenn wir es in der Beta nicht umsetzen und testen, kommt es nie in die Prod-Version.“ Zurückspielen wird für den Testbau (Ereignisse) nachgerüstet, auf `main` mit 0.16x, zusammen mit Paket 3 Schritt 3 (⚙️ Einstellungen, Dialog „Sicherung und Zurückspielen“). Auf dem Pflegezweig 0.152 ändert sich nichts. Dabei prüfen: Sicherungsdateien, die Tester heute anlegen, lassen sich später zurückspielen.

## Umsetzung Paket 3, Schritt 3 · 0.163.0-beta

F-001: bestehende Speicherung und Witz-Ausblendung erhalten; gewählter Daumen mit vorhandener Primärdarstellung, vier Sekunden „Thanks!“, zweiter gleicher Druck ohne weiteres Ereignis. F-002: echte Elternabmeldung mit Entfernung der offenen Elternschlüssel; erste Anmeldung des neuen Kindes auf demselben Gerät, Geschwisterkonto weiter in „Who’s here?“. F-003: kindneutrale Hilfen und Einladungen; Benutzername / User name. F-005: erzeugte ICS-Datei verwendet die laufende Adresse ohne Einladungsfragment. F-006: geprüfte alte bq-sicherung-1-Dateien schreiben im Testbau echte, signierbare Restore-Ereignisse; ein Undo einschließlich der vorherigen Aufnahmen nach Neustart; höhere Abzeichenstände und Bonusbelege bleiben. Audio wird geprüft und atomar ersetzt, Schreibfehler rollen zurück oder melden eine fehlgeschlagene Wiederherstellung ausdrücklich.

Die Bereinigung historischer signierter Geburtsjahre ist ausdrücklich noch offen für Paket 6 / A4 (Peter, 02.12.2026), siehe [Umsetzungsbeleg](qa/paket3-schritt3/README.md). Neue Ansichten, Exporte, Sicherungen und Schnappschüsse enthalten nur Tag und Monat. Die Zustellung an frische entfernte moderne Empfänger bleibt eine bestehende Produktgrenze; Peters enge Verschiebung der Rollenprüfung (spätestens vor Stufe 2b) löst die bestehende entfernte Produktgrenze nicht. Paket 3 ist damit nicht insgesamt als fertiggestellt behauptet.

## Teststabilität · T-RELEASE-01652-01 (ARGUS-LOGIN-01)

Gefunden am 07.12.2026 beim zusätzlichen Veröffentlichungs-Gesamtlauf auf main `0d150b2` (0.165.2-beta). **Kein bestätigter App-Fehler:** `tests/paket3-schritt2.test.mjs`, Test E, wartet vor der erneuten Anmeldung nach simulierter Netzstörung nur auf die Sichtbarkeit von `#loginMsg`; auch die Meldung eines noch laufenden Versuchs ist sichtbar, während `#loginGo` deaktiviert ist. Die konkrete Ursache des beobachteten Zeitlimits ist nicht nachgewiesen.

Der erste Gesamtlauf bleibt mit 1.435/1.436 bestanden und einem fehlgeschlagenen Fall dokumentiert. Nach Ende dieses Laufs bestand die gesamte betroffene Original-Testdatei ohne Änderung isoliert 9/9. Die tatsächliche unabhängige Argus-Diagnose hält die ausdrücklich dokumentierte selektive Retry-Abstimmung unter diesen Bedingungen für vertretbar; daraus wird kein grüner vollständiger Main-Lauf. [Nachweis](https://github.com/pahlborn/bis-school-app_src/pull/387#issuecomment-7476934864).

**Stand: offen, Testaufbau.** Kleinste künftige Korrektur: vor Aufheben der simulierten Netzsperre und dem zweiten Klick das tatsächliche Ende des fehlgeschlagenen Versuchs feststellen. Bestehende Aussagen, Zeitgrenzen, Abbrechen-/Fehler-/Wiederherstellungsprüfungen bleiben erhalten. In dieser Veröffentlichung keine App- oder Teständerung; kein Auftrag zur Änderung der Pflege-Beta.

## F-007 · Dauerhafte Meldung „BQ-3002 · 1 gespeicherte Ablehnung“

### Aktueller Stand · E1-Auftrag Peter 08.12.2026

**Im Kandidaten umgesetzt; vollständige CI und Abnahme folgen separat.** Peter verzichtet auf die Untersuchung der ursprünglichen Geräteursache. Die Einordnung als ältere Einträge vom 23./25.11. ist von Peter berichtet, nicht durch eine Geräteanalyse dieser Umsetzung festgestellt. Es werden keine weiteren Gerätekennungen, Schlüssel oder Ursachenangaben angefordert.

Elternzählung und Elternliste stammen ausschließlich aus derselben ungelesenen Menge des zuletzt tatsächlich beobachteten Abgleichs. Alter Verlauf allein erzeugt keine Elternmeldung und bleibt unverändert nur in der berechtigten Admin-Diagnose zugänglich. Ein späterer vollständiger erfolgreicher Abgleich desselben Bereichs erledigt die Meldung; andere, fehlgeschlagene, ausgelassene oder unvollständige Versuche tun dies nicht. Das ist keine Aussage über eine nachträgliche Übernahme des alten Inhalts. Jede neue Ablehnung besitzt einen tatsächlich erfassten Grund; ein fehlender Grund ist eine technische Diagnose. Erledigt/Done und die bestehenden Sicherheits-/Berechtigungsgrenzen bleiben erhalten. Kein V2-Speicherwechsel und keine Verlaufslöschung. [Sechs Regeln](konzept/auftrag-atlas-app-angleich-lieferung6.md#e--f-007-bq-3002--gespeicherte-zurückweisung), [aktueller Nachweis](pruefung/lieferung6-01660/e1-20261208/README.md).

Die folgenden Angaben dokumentieren den früheren Auftrag und damaligen Stand; dessen offene Ursachenanforderung ist durch den 08.12.-Auftrag ersetzt:

- **Fund (Peter, 07.12.2026, 0.165.2-beta, Testsystem):** In der Kopfzeile steht unter dem Menü dauerhaft „Letzter Abgleich: gerade eben · BQ-3002 · 1 gespeicherte Ablehnung · Details und Lösung“.
- **Code (main `051585f`):** Abgelehnte Abgleicheinträge liegen mit Grund in `bq_abgleichVerworfen` (`src/module/geraeteabgleich.mjs`). Entfernt werden sie nur beim Löschen einer Person oder Familie (`index.html`, `kontoOhneEintraege`). Eine Quittung durch die Eltern gibt es nicht, deshalb bleibt die Meldung für immer stehen.
- **Offen:** (1) Ursache der einen Ablehnung auf Peters Gerät klären (Grund und Zeitpunkt aus „Details und Lösung“, ohne Zugangscodes). (2) Wie die gelesene Meldung aus der Kopfzeile verschwindet, legt Peter in der Seitenabstimmung fest; der Eintrag bleibt für die Admin-Diagnose erhalten.
- **Entscheidung (Peter, 07.12.2026):** Knopf „Erledigt“ unter „Details und Lösung“; danach verschwindet die Meldung aus der Abgleichzeile, bis eine neue Zurückweisung dazukommt. Ursache und Umsetzung: `docs/konzept/auftrag-atlas-app-angleich-lieferung6.md`, Teil E.


### Umsetzung 0.166.0-beta · 07.12.2026

- **E2 umgesetzt:** „Erledigt“ (EN „Done“) unter Hilfe → Meldungen und Lösungen → BQ-3002 blendet die gelesene Meldung auf diesem Gerät für die angemeldete Person aus. Neue Zurückweisungen erscheinen wieder, auch bei unveränderter Zahl und beim Verlaufslimit von 1.000 Einträgen. Der Diagnoseverlauf wird nicht gelöscht. Gründe-/Berechtigungsfilter und Sicherheitsprüfungen bleiben erhalten.
- **Ursache der dauerhaften Anzeige:** Der bisherige Kopfzeilen-Zähler erfasste den gespeicherten Verlauf ohne Lesebestätigung (`scopedRejectionCount` / `anmVerworfen`). Die neue Bestätigung verändert nur den lokalen Lesestand, keinen Abgleich- oder Lerneintrag.
- **E1 weiter offen:** Der tatsächlich gespeicherte Grund und Zeitpunkt von Peters einer Zurückweisung liegen noch nicht vor. Die angefragten Metadaten fehlen; allgemeines BQ-3002-Wissen oder synthetische Signatur-/Entschlüsselungsfälle belegen den Grund auf diesem Gerät nicht. Deshalb ist F-007 **noch nicht insgesamt „umgesetzt“**. Nach Eingang folgt die konkrete Diagnose und, falls nötig, eine enge Korrektur mit Gegenprüfung.
- Nachweis und genaue Abgrenzung: [Lieferung 6](pruefung/lieferung6-01660/README.md).
