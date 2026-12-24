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

### Aktueller Stand · E1-Auftrag 08.12. und Wortlautentscheid 10.12.2026

**Im Kandidaten umgesetzt; vollständige CI und Abnahme folgen separat.** Peter verzichtete im E1-Auftrag vom 08.12. auf die Untersuchung der ursprünglichen Geräteursache. Der Nachtrag vom 10.12. ordnet die Ursachenanalyse dem nächsten Auftrag zu; sie ist hier nicht durchgeführt. Die Einordnung als ältere Einträge vom 23./25.11. ist von Peter berichtet, nicht durch eine Geräteanalyse dieser Umsetzung festgestellt. Es werden keine weiteren Gerätekennungen, Schlüssel oder Ursachenangaben angefordert.

Elternzählung und Elternliste stammen ausschließlich aus derselben ungelesenen Menge des zuletzt tatsächlich beobachteten Abgleichs. Alter Verlauf allein erzeugt keine Elternmeldung und bleibt unverändert nur in der berechtigten Admin-Diagnose zugänglich. Ein späterer vollständiger erfolgreicher Abgleich desselben Bereichs erledigt die Meldung; andere, fehlgeschlagene, ausgelassene oder unvollständige Versuche tun dies nicht. Das ist keine Aussage über eine nachträgliche Übernahme des alten Inhalts. Jede neue Ablehnung besitzt einen tatsächlich erfassten Grund; ein fehlender Grund ist eine technische Diagnose. Die lokale Lesebestätigung und die bestehenden Sicherheits-/Berechtigungsgrenzen bleiben erhalten; ihr Knopf heißt nach dem Entscheid vom 10.12. Ausblenden/Hide. Kein V2-Speicherwechsel und keine Verlaufslöschung. [Sechs Regeln](konzept/auftrag-atlas-app-angleich-lieferung6.md#e--f-007-bq-3002--gespeicherte-zurückweisung), [aktueller Nachweis](pruefung/lieferung6-01660/e1-20261208/README.md).

- **Nachtrag (Peter, 10.12.2026), Knopftext:** Der Knopf heißt **„Ausblenden“ / „Hide“** statt „Erledigt“ / „Done“, weil er nichts behebt, sondern die Meldung nur auf diesem Gerät aus der Abgleichzeile nimmt. Knopf und Erklärung stehen im Hilfe-Eintrag BQ-3002 unter „Meldungen und Lösungen“ (Link „Details und Lösung ›“ aus der Abgleichzeile). Dort ersetzt unter „Was Sie tun können“ der Satz „Mit ‚Ausblenden‘ verschwindet die Meldung aus der Kopfzeile. Behoben ist damit nichts; der Eintrag bleibt für den Admin gespeichert.“ den bisherigen Satz „Mit ‚Erledigt‘ bestätigen Sie nur das Lesen auf diesem Gerät.“ Betrifft den Stand in PR #396 (0.166.0-beta).
- **Nachtrag (Peter, 10.12.2026), Ursache:** Die Ursache der Ablehnung analysiert Atlas (Teil des nächsten Auftrags). F-001 bis F-006: Prüfliste für Peter erst, wenn Atlas komplett durch ist.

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

## F-008 · Sterne: 7 von 8 richtig, aber 6 Sterne, ohne Erklärung

- **Fund (Peter, 07.12.2026, Testsystem, Practise Today):** Ergebnis „7 / 8 · 6 stars earned“, darüber acht Sternplätze, sechs davon gefüllt.
- **Code (main `4375d53`):** Richtige Antworten zählt `score()` in `state.stars`, Sterne nur über `state.starOffer.stars` (`src/module/sterne.mjs`, `offer`). Eine richtige Antwort hatte also das Angebot 0. Das ist die Regel EP04 (`docs/konzept/inhalt-motivation-entscheidungen.md`, Abschnitt 6): leichte oder normale Aufgaben einer sicheren Quest (M/E) bringen keinen Stern, auch in Practise Today, außer Neuland, Lücke, fällige Wiederholung oder Herausforderung.
- **Fehler in der Anzeige, nicht in der Zählung:**
  1. In Practise Today steht bei so einer Aufgabe „⭐ 0 here · try Practise Today or a challenge for stars“, also ein Verweis auf die Runde, in der das Kind gerade ist.
  2. Der Ergebnisbildschirm zeigt so viele Sternplätze wie Aufgaben (`showResults`, `#bigStars`). Bei 7 richtigen Antworten wirken zwei graue Plätze wie ein verlorener Stern.
  3. Kein Satz erklärt den Unterschied zwischen richtigen Antworten und Sternen. Das widerspricht EP04 „Keine überraschende Kürzung nach dem Lösen“.
- **Nebenbefund:** `state.stars` zählt richtige Antworten, nicht Sterne. Der Name führt in die Irre.
- **Stand:** offen, Entscheidung Peter.
- **Entscheidung (Peter, Karriereplan Version 4, 09.12.2026):** Jede gelöste Aufgabe gibt einen Stern, in jeder Quest, auch nach Tipp, Beispiel oder zweitem Versuch; nach „Show me the answer“ keiner. Kein Stern wird vor der Aufgabe angekündigt (Hinweis „⭐ 0 here …“ entfällt). Die Ergebniskarte zeigt nur die verdienten Sterne und einen Satz zum Tun, ohne Plätze, ohne „von 8“, nie „0“. Ein Extra-Stern nur mit Problem Solver, getrennt ausgewiesen. Der Nebenbefund (`state.stars` zählt richtige Antworten) ist bei der Umsetzung mitzubereinigen.
- **Stand 10.12.2026:** entschieden, Umsetzung mit Auftrag.

## F-009 · Hilfe bei „Wie viele fehlen noch?“ für Kinder unverständlich

- **Fund (Peter, 07.12.2026, Testsystem, Word Problems, Frage 2):** „There are 515 stickers altogether. 185 and 200 are already counted. How many are left?“ Das leichtere Beispiel zeigt „20 = 20. Start at 20. 20 → 30: +10; 30 → 50: +20. The jumps add up to 30.“ Peter: „Damit kann kein Kind etwas anfangen.“
- **Code (main `4375d53`, `index.html`, `guidance`, Familie `missing-part`):**
  1. „20 = 20“: Der Text rechnet immer zuerst die bekannten Teile zusammen, auch wenn es nur einen gibt.
  2. Kurzschrift für Erwachsene („20 → 30: +10; …“) statt Sätzen. Der Text spricht von Sprüngen, das Bild zeigt aber nur „20 + 30 = 50“, keinen Zahlenstrahl.
  3. Das Beispiel hat einen bekannten Teil, die Aufgabe zwei. Der Schritt, den das Kind braucht (185 + 200 zuerst zusammenrechnen), kommt im Beispiel nicht vor.
  4. Der Tipp davor („Keep the whole (515) separate from the known parts (185 + 200). Mark them on a number line. …“) ist abstrakt.
- **Stand:** offen. Andere Aufgabenfamilien noch nicht geprüft.
- **Entscheidung (Peter, 10.12.2026, nach Klick-Mock „Hilfe fehlende Teile“):** Familie `missing-part` wird so umgesetzt:
  1. **Tipp („Show me how“), mit den Zahlen der Aufgabe:** „First add the stickers that are already counted: 185 + 200. Then count up from that number to 515.“ Bei nur einem gezählten Teil entfällt der erste Satz („Count up from 20 to 50.“).
  2. **Erklärung nach dem Lösen, ganze Sätze statt Pfeile:** „First add the counted stickers: 185 + 200 = 385.“ (nur bei zwei oder mehr Teilen) · „Now count up from 385 to 515.“ · je Sprung „Jump 100: 385 + 100 = 485.“ · „100 + 30 = 130. So 130 stickers are left.“ (bei einem Sprung nur „So 40 stickers are left.“) · „Check: 385 + 130 = 515 ✓“. Sprünge in der Reihenfolge Hunderter, Zehner, Einer vom bekannten Teil aus (385 → 485 → 515), nicht über die nächste runde Zahl wie bisher (`numberHops`: +5, +10, +115).
  3. **Bild:** Zahlenstrahl vom bekannten Teil bis zum Ganzen mit einem Bogen und „+100“, „+30“ je Sprung, statt der Karte „385 + 130 = 515“.
  4. **Leichteres Beispiel („Show me an example“) und Brücke:** gleich viele gezählte Teile wie die Aufgabe des Kindes, z. B. „70 stickers altogether. 20 and 10 are already counted.“ (heute immer ein Teil, `bridgeFor`: `total:50, parts:[20]`).
  - Andere Aufgabenfamilien bleiben ungeprüft (eigener Schritt).
- **Stand 10.12.2026:** entschieden, Umsetzung im nächsten Atlas-Auftrag.

## F-010 · Glow-Frage zeigt nur die ersten drei Themen der Runde

- **Fund (Peter, 07.12.2026, Testsystem, Practise Today):** „What was your Glow today?“ bietet drei Themen an. Practise Today kann mehr Themen enthalten. Peter war einmal nicht klar, ob alle drei angebotenen Themen in der Runde vorkamen.
- **Code (main `4375d53`, `index.html`, `renderAfterRound`):** Die Knöpfe kommen aus den Fragen der Runde (`state.round`), doppelte Themen entfernt, dann `.slice(0,3)`. Alle angebotenen Themen waren also in der Runde.
- **Fehler:**
  1. Es erscheinen nur die ersten drei Themen in der Reihenfolge der Runde. Bei vier oder mehr Themen fehlen die übrigen, das Kind kann sein eigentliches Glow dann nicht wählen.
  2. Die Knöpfe zeigen den Quest-Namen (`WORLDS[…].name`), die Fragen oben den Fragenamen (`q.label`). Bei zwei Quests weichen sie ab: „Music & Pantastic“ in der Frage, „Music & Stage Show“ als Knopf; „Anleitung-Werkstatt“ und „Anleitung schreiben“. Das Kind erkennt das Thema dann womöglich nicht wieder.
- **Stand:** offen.
- **Entscheidung zu 1 (Peter, Karriereplan Version 4, 09.12.2026):** Das Kind wählt sein Glow aus allen Themen der Runde, ohne Begrenzung auf drei.
- **Entscheidung zu 2 (Peter, 09.12.2026):** Jede Quest trägt überall genau einen Namen (Fragen, Glow-Knopf, Quest-Karte, Elternbereich): **„Anleitung schreiben“** (Fragename bisher „Anleitung-Werkstatt“, `index.html` `ANL`) und **„Music & Pantastic“** (Quest-Name bisher „Music & Stage Show“, `WORLDS.music`). Abgleich aller Quests am 09.12.: nur diese beiden weichen ab; „Explain Your Rounding“, „Friction Champion“ und „Sticker Maths“ werden in ihre Quests Rounding Road, Forces & Friction und Word Problems umgetaggt und erscheinen nicht als eigener Name.
- **Stand 09.12.2026:** entschieden, Umsetzung mit Auftrag.

## F-011 · „Der Lernstand Ihrer Kinder wird noch geladen …“ bleibt stehen

- **Fund (Peter, 10.12.2026, Testsystem, Elternbereich › Einstellungen):** Hinweis „⏳ Der Lernstand Ihrer Kinder wird noch geladen …“ mit „Erneut versuchen“; in der Abgleichzeile gleichzeitig „Letzter Abgleich: noch keiner“.
- **Code (main `ab27907`, `index.html` `kontoElternStart`, `kontoAbgleich`; `src/module/parent-loading.mjs`):**
  1. Diese Kombination entsteht nur, solange der Abgleich noch läuft: Ein erfolgreicher Abgleich setzt „Letzter Abgleich: gerade eben“, ein fehlgeschlagener zeigt BQ-3001 „Lernstand konnte nicht geladen werden“. Nach 15 Sekunden (`PARENT_LOAD_TIMEOUT_MS`) öffnet sich der Elternbereich mit dem Hinweis, der Abgleich selbst läuft weiter.
  2. Keine Netzwerkanfrage des Abgleichs hat eine Zeitgrenze (kein `AbortController` oder Timeout in `src/module`). Hängt eine Anfrage oder das Laden der Schlüssel (`kontoKeysReady`), bleibt der Hinweis unbegrenzt stehen.
  3. „Erneut versuchen“ startet das Laden neu, hängt sich aber an den noch laufenden Abgleich (`kontoAbgleich` gibt `kontoLauf` zurück). Der Knopf wirkt dann nicht.
  4. Zweiter Weg zum selben Hinweis: Ein Kind ohne angelegte Bereiche (`anmKindDatenGeladen`, „an absent/new area is pending“), etwa ein neues Kind, das noch nie geübt hat, bleibt auch nach erfolgreichem Abgleich dauerhaft „wird noch geladen“.
- **Kleinste Korrektur (Vorschlag):** Zeitgrenze für den Abgleich beim Öffnen des Elternbereichs; danach BQ-3001 mit Erklärung statt „wird noch geladen“. „Erneut versuchen“ bricht einen hängenden Lauf ab und startet neu. Ein Kind ohne Daten gilt als geladen („noch keine Übungen“).
- **Ursache auf Peters Gerät:** nicht bestimmt; Analyse durch Atlas.
- **Stand:** am 10.12.2026 mit PR #396 als 0.166.0-beta auf dem Testsystem veröffentlicht; [abschließender Prüf- und Veröffentlichungsnachweis](pruefung/lieferung6-01660/veroeffentlichung-20261210.md). Die nachfolgenden Befunde und Kandidatennotizen bleiben ihrem damaligen Stand zugeordnet.

### Nachtrag 2 · Korrektur im Kandidaten 0.166.0-beta · 10.12.2026

Die bisherige 15-Sekunden-Grenze öffnete nur den dauerhaften Ladehinweis; sie brach weder Schlüsselwarten noch Abgleich ab. Der unveränderte native Ladepfad mit kontrolliert nie endender Anfrage reproduziert das. Im Kandidaten gilt jetzt eine gemeinsame Gesamtfrist für Schlüssel, Abgleich und Bereitschaft. Nach Ablauf erscheinen BQ-3001 und der bestehende Hilfe-/Wiederholenweg. Wiederholen wartet den Abbruch samt altem Beobachtungsabschluss ab und startet tatsächlich neu. Späte alte Ergebnisse erhalten keine Schreibberechtigung auf den neuen Versuch. Die aktuelle Einstellungsansicht bleibt erhalten.

Ein ausdrückliches tatsächliches Leerdaten-Ergebnis darf nur die Elternanzeige freigeben. Es entsteht nicht aus „keine neuen Einträge“; fehlender Zugang, fehlender Schlüssel, unlesbarer Cache oder unvollständige Berichte bleiben geschützt. Die Sicherheitsannahme und die Abgleich-Vollständigkeitsregeln bleiben unverändert.

Peter berichtet die anhaltende Anzeige nach jedem Neuladen und bereits sichtbare Kinder. Eine Kinderliste aus dem lokalen Konto-/Familienbestand belegt noch keinen geladenen Lernstand. Der aktuelle öffentliche Teststand und die betroffenen Ladefunktionen zeigen denselben zuvor fehlerhaften Codepfad; das bindet den Produktbefund an die Auslieferung, beweist aber weder den tatsächlich im Browser geladenen Cache noch eine bestimmte hängende Geräteanfrage. Es wurde kein Geräte-/Netzwerktrace erhoben. Die Einstellungen verwenden denselben Eltern-Tab; ein eigenständiger Settings-Statusfehler ist nicht belegt.

**Stand:** im unveröffentlichten Kandidaten korrigiert; gezielte Prüfungen und sechs Sprach-/Farbnachweise im [F-011-Bericht](pruefung/lieferung6-01660/f011-20261210/README.md). Vollständige Schluss-CI und unabhängige Abnahme folgen; noch keine Veröffentlichung.

## F-012 · Pfeile „›“ in Listen stehen direkt hinter dem Text

- **Fund (Peter, 10.12.2026, Testsystem, Elternbereich › Einstellungen):** Die Pfeile der Listeneinträge (z. B. „Extras ›“, „Kalender-Erinnerung (freiwillig) ›“) stehen direkt hinter dem Text statt an einer festen Stelle.
- **Entscheidung (Peter, 10.12.2026):** Prüfen, sobald Atlas 1 mit der UI-Umsetzung komplett durch ist. Pfeil rechts außen; erlaubt der Styleguide das nicht, ganz links. In jedem Fall einheitlich in der gesamten App.
- **Stand:** offen, Prüfung nach Abschluss der UI-Umsetzung.

## F-013 · Geräte · Zweck fehlt und Angaben zur Aktivität sind missverständlich

**Offen · P2 · TXT / UX / DOC · T-011 · R01 · 16.12.2026**  
Anwenderabnahme, erfasst durch Atlas-4-Test-BQ. [TEST 0.166.10-beta](https://github.com/big-quest-test/big-quest-test.github.io/commit/3719513e4ff30ac4062f14164d1aa67fd6212b36). Gerät und Browser der Meldung unbekannt. Die Unklarheit erschwert Eltern die Entscheidung, welche Verbindung sie entfernen können.

- **Zuordnung** · [PI 01 „Zugang und Konten“](https://github.com/pahlborn/bis-school-app_src/issues/459#issuecomment-7763793876) · Epic „Geräteverbindungen“ · Kapitel „Gerät hinzufügen, ansehen und entfernen“ · Seite 21 · [#451](https://github.com/pahlborn/bis-school-app_src/issues/451). Epic-Code, Zielrevision und User-Story-Code offen. T-011 bleibt die ursprüngliche Meldungs-ID. Redaktionelle Prüfung durch LEXA vorgesehen.
- **Reproduktion** · Als Elternteil „Mein Profil › Zugang und Sicherheit › Geräte“ öffnen. Einführung und Hinweise lesen. In der Elternhilfe „Wie verbinde ich ein weiteres Gerät?“ und den zugehörigen Handbuchabschnitt vergleichen.
- **Ist** · Die [Seite](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L28134-L28136) beginnt mit dem Entfernen einer Verbindung. Der Zweck der Liste fehlt. Das Verhältnis von Person, Gerät, Browser, App und Verbindung bleibt schwer verständlich. „Die Aktivität kann auch die Aufnahme des Geräts sein“ lässt offen, was man aus dem Datum über die tatsächliche Nutzung schließen kann. Der Entwicklungshinweis beantwortet diese Fragen nicht.
- **Hilfe geprüft** · Die [FAQ](https://github.com/pahlborn/bis-school-app_src/blob/7ba372e9250c1e6944e6f737a20435bc40d36671/index.html#L6195) erklärt das Verbinden. Das [Handbuch](https://github.com/pahlborn/bis-school-app_src/blob/7ba372e9250c1e6944e6f737a20435bc40d36671/index.html#L6084) erwähnt Anzeigen und Hinzufügen. In diesen Passagen fehlen Zweck, Mehrfacheinträge, Aussagekraft der Aktivität und Bedeutung des Entfernens. Ergänzungsbedarf bestätigt.
- **Soll und Nachprüfung R-011** · Ein sehr kurzer Einleitungsabsatz erklärt den Nutzen direkt auf der Seite. Eltern können bei einem gemeinsam genutzten Gerät die Einträge unterscheiden, das Aktivitätsdatum einordnen und entscheiden, wann sie eine Verbindung entfernen sollten. Verständlichkeit und Übereinstimmung von Seite, Hilfe und Handbuch prüfen. Keine konkrete Formulierung vorgegeben.
- **Prüfgrenze** · Textabgleich am ausgelieferten Stand. Kein Funktionsfehler gemeldet. Keine Umsetzung beauftragt. Korrektur-Commit, Zielversion, Nachprüfung und Abnahme offen.

## Bereits erfasste Abnahmebefunde · 16.12.2026 · R01

Bestehende IDs bleiben erhalten. Die folgenden Verweise bündeln den Bearbeitungsstand ohne doppelte Tickets. Maßgeblich sind [#457 R02](https://github.com/pahlborn/bis-school-app_src/blob/ed4372031f962ae00507e34935c0c628d8a5dc07/docs/konzept/entscheidungen/457/R02.md) und [#456 A](https://github.com/pahlborn/bis-school-app_src/issues/456). Stand wie F-013. Prüfgrundlage [ATLAS-EL R02](https://github.com/pahlborn/agentarium/blob/0dfc67139e541221f3686f68c33b159e82002b89/ATLAS-ENTWICKLUNGSLEITFADEN.md). Keine Startfreigabe.

**PI 03 · Lernentwicklung verstehen · Epic „Auf einen Blick“ · Kapitel 5.10**  
Epic-Nummer offen. Die Zuordnungen folgen dem Planungsstand von [#457](https://github.com/pahlborn/bis-school-app_src/issues/457). Bei den Prüfungen fachliche Wirkung und Darstellung getrennt bewerten.

| Meldung | Befund und aktueller Status | Prüfreferenz |
| --- | --- | --- |
| T-010 | P1 offen. Zuletzt bearbeitete Themen verdrängen belegte Stärken. Zwei Verläufe mit identischem letztem Treffer und unterschiedlichem Lernstand vergleichen. Nur tatsächlich geübte, berechtigte M/E-Themen dürfen als sicher erscheinen. | 457-US2-Z |
| T-001 | Frühere P1-Bewertung korrigiert. Symbole gehören zu V197. Konsistenz der Vorlage und kompakte Darstellung prüfen. Kein pauschaler Entfernungsauftrag. | 457-US1-S bis 457-US5-S |
| T-002 | Frühere P1-Bewertung korrigiert. Balken im Kontext eines aktiven Lernziels prüfen. Seine bloße Existenz ist kein bestätigter Fehler. | 457-US3-S |
| T-003 | Offen. Gewichtung der Aktivitätsangaben, Tabellenkopf und Ausrichtung weichen von E3 ab. Mit konsolidierter Freigabe und gleichen Daten vergleichen. | 457-US1-S, 457-US4-S |
| T-004 | P2 offen. Zwei Erfolge am selben Tag erzeugen nahezu identische Sätze. Zusammen mit T-010 prüfen. | 457-US2-S |
| T-005 | P2 bedingt reproduziert. Technischer Profilwert gelangt in Erfolgstext. Bei leerem Namen greift dort die neutrale Anrede. Herkunft im gemeldeten Fall offen. | 457-US2-Z/S |
| T-006 | P2 offen. Ohne gesichertes Datum ist die Aussage zu unbekannten Übungstagen unverständlich. | 457-US1-Z/S |
| T-007 | P2 offen. Mehrere Hinweise beschreiben dieselbe Datenlücke. Beliebige Überschneidungen mit Ladezustand, Pause und Lücken prüfen. | 457-US1-Z/S |
| T-008 | P2 offen. Verschachtelte Lernzielprognose erschwert das Verständnis der Bedingungen. Verständlichkeit und fachliche Gültigkeit getrennt prüfen. | 457-US3-Z/S |

**PI 01 · Zugang und Konten · Epic „Identität und Profil“ · T-009**  
Doppelter Klammerzusatz im Elternkopf. [#458](https://github.com/pahlborn/bis-school-app_src/pull/458) dokumentiert die Gegenprobe. Eine Klammer kann im Anzeigenamen stehen, die Anwendung ergänzt den Login. Kein automatischer doppelter Zusatz nachgewiesen. Keine Bereinigung gespeicherter Werte. Referenz #456 A, Abnahme offen.

## F-014 · Elternbereich · „Zuletzt geprüft“ lässt offen, was geprüft wurde

**Offen · P2 · TXT / UX · R02 · 16.12.2026**  
Anwenderabnahme, erfasst durch Atlas-4-Test-BQ. TEST 0.166.10-beta. [Vorgänger R01](https://github.com/pahlborn/bis-school-app_src/blob/a04016903b847661492ec9a055fc7eb49740de7d/docs/fehler-backlog.md#L214). R02 ergänzt auf Wunsch des Product Owners die offene Nutzenfrage.

- **Fachliche Frage vor der Textüberarbeitung** · „Welchen Nutzen hat diese Information für mich als Elternteil überhaupt?“ In welcher konkreten Situation hilft die Uhrzeit Eltern, den Lernstand ihres Kindes einzuschätzen oder eine Entscheidung zu treffen? Besteht dieser Bedarf auch bei einem erfolgreichen Abgleich oder nur bei fehlenden beziehungsweise möglicherweise veralteten Daten? Ob die Uhrzeit dauerhaft in den Elternkopf gehört, bleibt bis zur Klärung offen.

- **Zuordnung** · [PI 08 „Betrieb und Daten“](https://github.com/pahlborn/bis-school-app_src/issues/459) · Epic „Start und Abgleich“ · Datenaktualität im Elternkopf, Seite 1 · Bezug [#447](https://github.com/pahlborn/bis-school-app_src/issues/447). Epic- und Story-Code sowie Zielrevision offen. Redaktionelle Prüfung durch LEXA vorgesehen.
- **Fund** · Elternbereich öffnen und nach abgeschlossenem Abgleich die Statuszeile unter dem Kontonamen lesen. [Originalaufnahme aus TEST](pruefung/2026-12-16-f014/elternkopf.webp). Gerät und Browser unbekannt.
- **Ist** · „Zuletzt geprüft um 10:06“ nennt nur die Uhrzeit. Aus der Zeile geht weder hervor, dass es um den Datenabgleich geht, noch welche Aussage sich daraus über die Aktualität des Lernstands ableiten lässt.
- **Technischer Befund** · [TEST setzt den Zeitstempel](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L27525-L27537) beim bestätigten Abgleich ohne ausstehende Profiländerung. [Die Anzeige](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L27684-L27696) bezieht sich auf diese Sitzung. Der [Infotext](https://github.com/pahlborn/bis-school-app_src/blob/c50767ae9bfdd3bc10b642752b7f8e8e25633d9b/index.html#L6806) erläutert die Grenze. Noch nicht übermittelte Änderungen anderer Geräte können fehlen. Kein fehlerhafter Abgleich nachgewiesen.
- **Soll und Nachprüfung** · Den konkreten Elternnutzen mit und ohne Zeitangabe anhand desselben Anwendungsfalls vergleichen. Eine verständlichere Formulierung allein beantwortet die Nutzenfrage nicht. Falls die Zeitangabe bleibt, erkennen Eltern bereits am Status, worauf sich die Uhrzeit bezieht. Sie können den letzten bestätigten Abgleich von einer Übung oder Bewertung unterscheiden. Bei einem späteren unvollständigen Abgleich darf ein früherer Zeitpunkt keine vollständige Aktualität suggerieren. Kopf, Info und Handbuch auf übereinstimmende Bedeutung prüfen.
- **Stand** · Screenshot und Code geprüft. Keine Laufzeitprüfung des Datenaustauschs. Keine Umsetzung beauftragt. Korrektur, Veröffentlichung, Nachprüfung und Abnahme offen.

## F-015 · Elternübersicht · Zu große Abstände zwischen den sechs Inhaltsbewertungen

**Offen · P2 · UI / UX · R01 · 16.12.2026**  
Anwenderabnahme unter Windows mit Google Chrome. Erfasst durch Atlas-4-Test-BQ. TEST 0.166.10-beta. Der große Abstand erschwert es, die jüngsten Bewertungen als zusammengehörige Liste zu überblicken.

- **Zuordnung** · [PI 03 „Lernentwicklung verstehen“](https://github.com/pahlborn/bis-school-app_src/issues/459) · Epic „Interessen des Kindes“ · Kapitel „Die sechs jüngsten Inhaltsbewertungen“ · Seite 1, Karte 3 · [Nachtrag zu #446](https://github.com/pahlborn/bis-school-app_src/issues/446#issuecomment-7724284941). Epic-Code, Zielrevision und User-Story-Code offen.
- **Reproduktion** · In der Elternübersicht ein Kind mit mindestens sechs Bewertungen wählen. Karte 3 mit sechs einzeiligen Einträgen für Witze und „Word of the Day“ ansehen. [Originalaufnahme Windows / Chrome](pruefung/2026-12-16-f015/bewertungen-chrome.webp) · Ausschnitt 843 × 406 Bildpunkte. Browserfenster, Zoom und Versionsnummern unbekannt.
- **Ist** · Die Zeilenmitten liegen im Bild rund 51 Bildpunkte auseinander. Auffällig ist auch der Abstand vom Hinweis zur ersten Bewertung. Die Meldung betrifft den vertikalen Abstand zwischen Listeneinträgen. Der Zeilenabstand innerhalb mehrzeiliger Texte lässt sich aus dieser Aufnahme nicht beurteilen.
- **Technischer Befund** · [TEST](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L176-L178) definiert für jeden Bewertungsabsatz oben und unten je 8 CSS-Pixel Außenabstand. Der gesamte sichtbare Abstand und seine Ursache wurden am gemeldeten Gerät nicht nachgemessen.
- **Soll und Nachprüfung** · Alle sechs Bewertungen lassen sich kompakt überblicken und bleiben einzeln gut unterscheidbar. NOVA-Prüfpunkt für den Vergleich mit der gültigen Vorlage bei identischen Daten und gleicher Breite. Unter Windows und Chrome auch umgebrochene Inhalte und größere Schrift berücksichtigen. Keine konkrete Pixelvorgabe beschlossen.
- **Stand** · Screenshot und Code gesichtet. Keine unabhängige Windows-Reproduktion. Korrektur, Veröffentlichung, Nachprüfung und Abnahme offen.

## F-016 · Elternübersicht · „Explain it to me“ fehlt eine kurze Einführung

**Offen · P2 · TXT / UX · R01 · 16.12.2026**  
Anwenderabnahme, erfasst durch Atlas-4-Test-BQ. TEST 0.166.10-beta. Eltern müssen den Zweck des Lerngesprächs bisher aus dem jeweiligen Beispiel erschließen.

- **Zuordnung** · [PI 03 „Lernentwicklung verstehen“](https://github.com/pahlborn/bis-school-app_src/issues/459) · Epic „Lerngespräch“ · Kapitel „Explain it to me“ in der Elternansicht, Seite 1, Karte 4 · Referenz V197. Epic-Code, User-Story-Code und Zielrevision offen. Redaktionelle Prüfung durch LEXA vorgesehen.
- **Ist** · In der [Elternübersicht](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L2249-L2253) folgt auf die Überschrift direkt die Tagesfrage. Die [Aufforderung darunter](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L2232-L2233) regt zum gemeinsamen Erkunden an. Eine kurze Erklärung der Grundidee fehlt.
- **Soll und Nachprüfung** · Direkt unter der Überschrift vor der Tagesfrage erklärt genau **ein kurzer Satz** den Eltern die Idee von „Explain it to me“. Auch bei wechselnden Fragen ist der Zweck auf Anhieb verständlich. Den vorhandenen Hinweis auf inhaltliche Dopplung prüfen. Kein Wortlaut vorgegeben.
- **Stand** · Meldung und ausgelieferte Textstruktur abgeglichen. Keine Umsetzung beauftragt. Korrektur, Veröffentlichung, Nachprüfung und Abnahme offen.

## F-017 · Fächerübersicht · „X von Y Quests frei“ ist missverständlich

**Offen · P2 · TXT / UX / DOC · R01 · 16.12.2026**  
Anwenderabnahme, erfasst durch Atlas-4-Test-BQ. TEST 0.166.10-beta. Eltern können die Anzahl der zum Üben freigegebenen Quests mit dem erreichten Übungsstand verwechseln.

- **Zuordnung** · [PI 03 „Lernentwicklung verstehen“](https://github.com/pahlborn/bis-school-app_src/issues/459) · Epic „Wo steht das Kind?“ · Fächerübersicht, Seite 1, Karte 2 · Bezug [#440](https://github.com/pahlborn/bis-school-app_src/issues/440). Epic-Code, Zielrevision und User-Story-Code offen. Redaktionelle Prüfung durch LEXA vorgesehen.
- **Fund** · Elternübersicht öffnen und die Angaben unter den Fachnamen mit den farbigen Segmenten vergleichen. [Originalaufnahme](pruefung/2026-12-16-f017/faecher.webp) mit „10 von 10 Quests frei“, „0 von 3 Quests frei“ und „1 von 1 Quests frei“. Beim letzten Beispiel stimmt auch die Einzahl nicht. Gerät und Browser dieser Aufnahme unbekannt.
- **Bedeutung** · [Die Anzeige in TEST](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L24871-L24880) zählt die freigegebenen Quests im Verhältnis zu allen nicht archivierten Quests des Fachs. Die Segmente zeigen den jeweiligen Übungsstand. Eine vollständige Freigabe sagt nichts über die Beherrschung der Themen aus.
- **Hilfe geprüft** · [„Warum kann mein Kind manche Quests noch nicht üben?“](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L26077) erklärt die Freigabe und gesperrte Themen. Die Bedeutung der beiden Zahlen in der Fächerübersicht wird dort nicht ausdrücklich erläutert. Falls nach der Umformulierung noch erforderlich, ausschließlich diesen bestehenden Eintrag knapp ergänzen. **Keinen neuen Hilfeeintrag anlegen.**
- **Soll und Nachprüfung** · Die kurze Beschriftung macht die Freigabe zum Üben unmittelbar verständlich. Kein längerer Erklärungstext auf der Kachel. Keine, teilweise und vollständige Freigabe sowie ein Fach mit genau einer Quest prüfen. Freigabe und Übungsstand müssen unterscheidbar bleiben.
- **Stand** · Screenshot, Anzeigelogik und FAQ geprüft. Kein Rechenfehler gemeldet. Keine Umsetzung beauftragt. Korrektur, Veröffentlichung, Nachprüfung und Abnahme offen.

## F-018 · Maths · Die aufgeklappte Quest-Karte unterbricht den Lernverlauf

**Offen · P1 · UI / UX · R01 · 16.12.2026**  
Anwenderabnahme, Atlas-4-Test-BQ mit ARGUS und NOVA. TEST 0.166.10-beta, 3719513. Die zentrale Vergleichsfolge von der Schuleinstufung zum heutigen Stand ist auf mehrere Blöcke verteilt. Das erschwert den schnellen Überblick.

- **Zuordnung** · PI 03 „Lernentwicklung verstehen“ · Epic „Fach und Lernverlauf“ · Seite 2, Quest-Karte. [BQ-UI-007, #440](https://github.com/pahlborn/bis-school-app_src/issues/440), Paket C, SG-CR-008–010, [PR #444](https://github.com/pahlborn/bis-school-app_src/pull/444), Integration D #445. Epic- und US-Code offen.
- **Lieferstatus** · [Integriert und ab TEST 0.166.7-beta veröffentlicht](https://github.com/pahlborn/bis-school-app_src/issues/440#issuecomment-7716170454). Die Trennung ist bereits im [damaligen Stand](https://github.com/pahlborn/bis-school-app_src/blob/9f874e806b111b8c13f437592e08d940b7363095/index.html) angelegt. Teilabweichung im ausgelieferten Paket. Kein Nachweis einer späteren Regression. Die für V2 vorgesehene vollständige Wechselhistorie ist ein anderer Umfang.
- **Vergleich** · Elternbereich › Maths › Time & Numbers öffnen. [TEST-Aufnahme](pruefung/2026-12-16-f018/ist.webp) und [Styleguide 8 R06.2, Seite 2, „M bestätigt“](pruefung/2026-12-16-f018/soll.png). Das eingebettete Kartendokument aus Stand 7 ist in R06.1 und R06.2 identisch. Beide Beispiele zeigen C → M, bestätigtes Ziel, aktuell M und 11 von 12 (92 %). Unterschiedliche Beispieldaten, Freigabezahlen und Namen sind keine Grundlage für das Layouturteil.
- **Soll** · Vier zusammenhängende Stationen mit verbundenen Markierungen bis einschließlich aktuellem Übungsstand. Danach Ergebnisbalken und getrennte, zunächst geschlossene Details zu Schulevaluation und Zielbestätigung. [Umsetzungsplan C](styleguide/stand-7/UMSETZUNG.md).
- **Ist** · [Standard, Kriterium und Beleg](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L24938-L24951) erscheinen bereits innerhalb des Verlaufs, im Beispiel mit fast identischem englischem Text. „Lernverlauf zum Thema“ unterbricht die Folge vor dem [gesonderten Übungsstand](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L24991-L24999). Verbindungslinie und Hervorhebung der aktuellen Station weichen ab. Kein Rechenfehler bei 11/12.
- **Nachprüfung** · Alle fünf Referenzzustände mit gleichartigen Daten vergleichen. Übersicht vor dem Öffnen von Details sowie Erreichbarkeit der Schulquelle und Lernzielbelege prüfen. Originalaufnahme gegen gerenderte Vorlage und Code geprüft, keine identische Profilsimulation. Korrekturauftrag, Version und Abnahme offen.

## Prüfvermerk · Adventskalender unter Extras · V2

**16.12.2026 · R01 · IDEA · Zurückgestellt gemäß bestehender Planung**  
[Ursprünglicher Eintrag vom 03.12.2026 unter „Für V2“](https://github.com/pahlborn/bis-school-app_src/blob/955e9748323b9f2dcf8836f659a9fbcb032f8c3a/docs/konzept/backlog.md#L325-L329) bleibt führend. Erneuter Wunsch aus der Abnahme, den Adventskalender ebenfalls ein- und ausblenden zu können. [Originalaufnahme „Extras“](pruefung/2026-12-16-advent/extras.webp).

- **Zuordnung** · PI 02 „Familie und Zusammenarbeit“, „Einstellungen des Kindes“, Extras. Bezug zu PI 06 „Motivation und Entdecken“, „Tages- und Sonderinhalte“. Keine eigene Paket- oder US-Nummer für die Abschaltung nachgewiesen.
- **Abgrenzung** · [Paket 3, Schritt 3, Punkt 3.9](konzept/auftrag-atlas-paket3-schritt3.md) umfasste fünf andere Extras, [#357](https://github.com/pahlborn/bis-school-app_src/pull/357) erschien am 02.12. In TEST 0.166.10-beta fehlen in [Extras](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L25399-L25403) entsprechende Bedienelemente. Die [Kinderansicht](https://github.com/big-quest-test/big-quest-test.github.io/blob/3719513e4ff30ac4062f14164d1aa67fd6212b36/index.html#L23698-L23704) steuert den Kalender saisonal. Kein belegter Ausführungsfehler von #357. V2 sieht eine übergreifende Steuerung für Ereignisse und Jahreszeiten vor. Kein neuer Auftrag oder Termin.

## PI 03 · Offene Befunde und Prüfaufgaben · 17.12.2026

Die IDs gelten unabhängig von der Sortierung. [Abgleich R01](https://github.com/pahlborn/bis-school-app_src/blob/491c792b07548bf21d584dd349ceddc9fa639554/docs/styleguide/stand-8/PI-03-Abgleich-R01.md) enthält die Nachweise. 03-D wird nach Fachansicht und Freigabeablauf getrennt. 03-F und 03-G bleiben Abnahmeaufgaben in #477. Eine Prüfaufgabe bezeichnet keinen bestätigten App-Fehler. Bestehende Aufträge und Freigaben bleiben unverändert.

| ID | Kapitel | Befund oder Prüffrage | Bezug |
|---|---|---|---|
| F-019 | 03.03 Lernverlauf | Zusätzliche Kennzeichnungen „sicher“ und „Extending“ entfernt. [Technisch abgenommen auf #478, a124646f](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7834720136). Erneut am gemeinsamen Stand prüfen. | 03-A · F-018-US01 |
| F-020 | 03.03 Übungsstand und Elternhilfe | Anzahl offener Wiederholungen im Übungsstand erhalten, konkrete Wiederholungsbeispiele ausschließlich in der Elternhilfe. [F01 vom 18.12.2026 an Atlas1-BQ](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7834720136). Umsetzung und gemeinsame Abnahme offen. | 03-B · F-018-US02/US03 · #474 |
| F-021 | 03.01–03.03 Übersicht bis Lernverlauf | Beispieldaten und Direktlinks im Styleguide angleichen. „Units & Measuring“ fehlt in der gezeigten Fachliste. | 03-C · #457 · F-017 |
| F-022 | 03.03 Fachansicht | Fokus, wartende Lernziele, Übungsbedarf und Aufgabenmodus im Gesamtbild der Fachansicht prüfen und ergänzen. | 03-D · F-017 |
| F-023 | 03.03 Coming up | Meldung des Kindes, Freigabe und Rücknahme durch Eltern als zusammenhängenden Ablauf prüfen. | 03-D · Schnittstelle PI 04 |
| F-024 | 03.02–03.03 Weitere Fachansichten | Library & Reading ohne freigegebene Quest, Me as a Learner und Events mit passenden Inhalten und Rückwegen prüfen. | 03-E · F-017 |
| F-025 | 03.04 Interessen des Kindes | Abgeleitetes Kapitelziel bestätigen. Leere Liste, wenige Bewertungen, deaktivierte Angebote und Wirkung einer negativen Witzbewertung prüfen. | 03-H · F-015 · F-001 |
| F-026 | 03.05 Explain it to me | An verschiedenen Tagen prüfen, ob der Einstiegstipp zur Frage passt. Überarbeitung der 365 Fragen bleibt V2. | 03-I · F-016 |


### F-019 · F01 · 17.12.2026

Peter hat die Entfernung der beiden zusätzlichen Wissensbaum-Kennzeichnungen in der Elternansicht mit und ohne Datum freigegeben. [Nachtrag an Atlas1-BQ in #477](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7819702046). Der Kinderbereich samt Erfolgsdaten und der gesamte Lernverlauf bleiben unverändert. Die frühere Beschränkung auf einen redaktionellen Hinweis ist damit aufgehoben.

### F-019 · Abgleich vor F01 vom 17.12.2026

[Gesamtstyleguide R07.21](https://github.com/pahlborn/bis-school-app_src/blob/2e5af3d1442f42890b132bea399b055ca586a355/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.21.html) bereinigt. Die alten Karten entfallen in Fachansicht, Galerie und Bausteinkatalog. Die Suche nach F-019 öffnet den Befund.

**App weiterhin offen.** [#477](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7807003300) verlangt einen gesonderten Hinweis. Im [Prüfstand #478](https://github.com/pahlborn/bis-school-app_src/blob/0f5a63f2d78fa2a97436c8852087804ce111b954/index.html#L5308-L5311) und im [separaten Stand #479](https://github.com/pahlborn/bis-school-app_src/blob/fefc1bd91a9e16e0b349851e5d2b5b6c13454237/index.html#L6089-L6092) gibt parentQuestStatus weiterhin „seit“ aus. Chromium mit synthetischen Erfolgen im Wissensbaum, jeweils DE/US, hell und dunkel, 320 bis 1280 px. Unter Maths bei geöffneter Quest erscheinen „sicher seit“ und „Extending seit“. Erster Lauf #478 mit unvollständiger lokaler Modulbasis lief in einen Timeout. Wiederholung mit zugehörigem Tagesinhalte-Modul erfolgreich. Die beiden Zweige wurden einzeln geprüft. Keine Freigabe zur Änderung der App oder des Wissensbaums.
