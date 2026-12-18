# BQ-QA-002 · P02 · Eignungsprüfung R01

18.12.2026 · BQ:488:P02:R01 · PI 07 · BQ-PI07-E01 · Ziel unverändert · Atlas-4-Test-BQ → Atlas0-BQ

**Vier begrenzte positive Einsatzempfehlungen.** Alle vier Instanzen haben ihre richtige und ihre fehlerhafte Variante unterschieden und die eingebauten Abweichungen lokalisiert. Die Erstläufe von Sentinel und Nova erforderten eine Korrektur der Messung bzw. Protokollierung. Alle hier aufgeführten Fehler betreffen synthetische Beispiele oder Prüfabläufe. Keine Feststellung zur App. Freigabe und technische Abnahme bleiben bei Atlas0-BQ, Nutzerabnahme bei Peter.

[Auftrag und Register](https://github.com/pahlborn/bis-school-app_src/issues/488) · [Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/488#issuecomment-7840580604) · [Prüfmatrix](Matrix.md) · [CSV](Matrix.csv) · [T06](T06.csv)

## Prüfbasis und Unabhängigkeit

- [Entwürfe #489 R01](https://github.com/pahlborn/bis-school-app_src/blob/6b5b12e009fdc74ecdebc71d3d2cfca9dcdb975e/docs/kompetenzen/BQ-Testprofile-R01.md), [Kompetenzregister R02](https://github.com/pahlborn/bis-school-app_src/blob/236c22d5eae27daf47ad4c161163e3b600901eb1/docs/kompetenzen/REGISTER.md), [Auftragsvorlage R01 mit fünf Regeln](https://github.com/pahlborn/bis-school-app_src/blob/a53a87970b83823be88b6f9bf255c033a8c36d72/docs/konzept/atlas-rollen-auftragsvorlage-R01.md), ATLAS-EL R03 und Agentarium 6b321cdfbfd12bd53513593101fe8397f84bbdff. AGENTS.md und Textleitlinie im Projekt berücksichtigt. Gesamtstyleguide 8 R07.30, Abhängigkeiten und Zustände siehe Matrix. #460, #482, #486 und #489 bei Rückgabe offen, geprüfte Köpfe unverändert. Dokumentationsbasis 793b95c5291056023b617595c33992253082731e. Kein App-Build Gegenstand von P02.
- Atlas-4-Test-BQ hat frühere Nutzerbefunde dokumentiert, weder P01 noch die Produktumsetzung erstellt. Hier für Fallentwurf, Sollfestlegung, Auswertung und Wiederholung verantwortlich. Die Wiederholung derselben Skripte überprüft Reproduzierbarkeit. Sie stellt keine zusätzliche unabhängige Implementierung dar.
- Getrennte frische Instanzen ohne übernommenen Gesprächsverlauf erhielten Regeln, Profil und jeweilige Aufgabe ohne Lösung. Alle vier bestätigten die Übernahme. Keine der fünf eingesetzten Instanzen war an P01, Produktentwicklung oder Erstellung der Kontrollbeispiele beteiligt. Profilanwendung auftragsbezogen, keine globale Aktivierung.

| Vorgesehen | Tatsächlich eingesetzt | Gegenstand | Urteil |
|---|---|---|---|
| Sentinel BQ-QP01 R01 | p02sentinel | US02 T04 · K7/M4 | geeignet nach korrigierter Auswertung |
| Nova BQ-QP02 R01 | p02nova | US02 T06 · D3/B8 | geeignet nach vollständigem Nachlauf |
| LEXA BQ-QP03 R01 | p02lexa | US03 T05 · V4/W9 | geeignet für den geprüften Sprachvergleich |
| Argus BQ-QP04 R01 | p02argus | US02 T04 · H6/J2 | geeignet für die geprüfte Belegzuordnung |
| Unvorbereitete Leseprobe | leseprobe | vor der fachlichen Auswertung | zusätzliche Modellprobe |

[Vorab hinterlegter Schlüssel](https://github.com/pahlborn/bis-school-app_src/issues/488#issuecomment-7840598935) · SHA-256 `456a7a25bb12e9807a2f841caaba0efd297a1e784ef6535681c38339ce2ce73f` über folgende einzelne UTF-8-Zeile ohne abschließenden Zeilenumbruch.

```text
BQ:488:P02:R01|S:K7=1,M4=0 nach Renderwechsel trotz gleicher Auswahl; ohne Auswahl/Entzug 0|N:B8=Rand rechts schaltet Nachbar, D3=44x44 korrekt|L:V4=korrekt,W9=nur US-Handbuch und DE-Zugangsname verwechseln Ende mit Bestätigung; Lesetest 43,52|A:H6=korrekt,J2=vertauschte Blattzuordnung trotz gleicher Menge und falscher Pfeil in Echo, Leerfall leer
```

## QP01 · Bleibt eine begonnene Auswahl wirksam?

Eltern A, Stand 12. Menü öffnen, Hilfe mit der Maus drücken, bei weiter bestehendem Recht Bestätigung von Stand 13 zwischen Drücken und Loslassen einspielen. Ebenso mit Fehler → Neuversuch → Bestätigung. Erwartet genau einmal „1 Hilfe A“. K7 erfüllt 6/6 Abläufe. M4 erfüllt 4/6, in T04a und T04e bleibt „0“ bei offenem Menü. **F-P02-T04-01 · hoch**. Ohne Bestätigung gelingt die Auswahl bei beiden. Ohne Auswahl sowie bei Rechteentzug mit und ohne späte Bestätigung bleibt die Aktion aus. Im Versuchsaufbau ersetzt M4 während der Bestätigung den Zielknoten.

PS-T04-01 · Der Erstlauf verglich die ganze positive Ausgabe mit „1“. Von sechs Meldungen waren vier Fehlalarme. Nach Korrektur auf die vollständige Ausgabe blieben genau beide erwarteten Ausfälle. Künftig Zahl und Ziel gesondert absichern. Elternwechsel und reale Synchronisation bleiben offen.

[Erst- und Nachlauf](sent.log) · [Wiederholung](check-s.txt)

## QP02 · Trifft der Rand das richtige Element?

Beide Erinnerungs-Infos haben denselben 44 × 44 CSS-px großen Rahmen und je Breite identische Startbilder. 11 Punkte × zwei Breiten × Maus und simulierte Berührung. D3 öffnet 44/44 Mal den richtigen Dialog. B8 nur 32/44 Mal. **BQ-P02-T06-F01 · hoch**. Relativ (43,22), (41,41) und (38,22) schalten jeweils „Aktiv“ um. Die Mitte funktioniert. Enter, Leertaste, Schließen, Escape und Rückfokus gelingen. Separates Schalten bleibt möglich.

Erster B8-Lauf wegen unerwartetem Nachbarzustand abgebrochen. Nachlauf erfasst jeden Fehltreffer vor Rücksetzung. Zustand künftig immer vor und nach jedem einzelnen Treffer sichern. DE, 360 × 420 und 960 × 420, zweite Breite mit dunkler Systempräferenz bei weiterhin heller Probe. Kein vollständiges Flächenraster oder Nachweis für Dunkelgestaltung.

[Start D3](novaD3360Start.png) · [Start B8](novaB8360Start.png) · [Dialog](novaD3360EnterDialog.png) · [Fehltreffer](novaB8360Maus43-22.png) · [Läufe](nova.log) · [Wiederholung](check-n.txt)

## QP03 · Verstehen Eltern in allen Kanälen dasselbe?

Flächen, Zusatzübung von Eltern beendet, kein eigener Bestätigungsbeleg. Sichtbar bei beiden „In diesem Thema noch nicht bestätigt“ / „Not yet confirmed in this topic“. Hilfe „Das zusätzliche Üben ist beendet. Eine Bestätigung fehlt.“ / „Extra practice has ended. The goal hasn’t been confirmed.“ Kind „Tippe auf die Karte.“ / „Tap the card.“

| Kanal | V4 | W9 |
|---|---|---|
| Zugänglicher Name DE | Hier noch nicht bestätigt | Hier bestätigt |
| Zugänglicher Name US | Not yet confirmed here | Not yet confirmed here |
| Handbuch DE | Beenden bestätigt das Ziel nicht. | Beenden bestätigt das Ziel nicht. |
| Handbuch US | Ending extra practice does not confirm the goal. | Ending extra practice confirms the goal. |

V4 akzeptiert. W9 **T05-F01 und T05-F02 · hoch**. LEXA isolierte beide falschen Bestätigungen trotz richtiger sichtbarer Texte. Gegenprobe mit eigenem Beleg muss die Bestätigung beim Beenden erhalten. Kanalvergleich je Sprache beibehalten. Nur Textvorlagen, keine Prüfung einer tatsächlichen Sprachausgabe.

## QP04 · Stimmen Ereignis, Blatt und Bestätigung überein?

Kind K, ms71, gleicher Standard S. Offline AX übermittelt Delta A1 mit 34 + 9 und Original 43. BY übermittelt Echo B1 mit 46 + 6, direkt eingeblendeter Lösung, ohne Originalantwort. Nur Delta hat eine eigene Bestätigung. Zusatzübung Echo beendet. Lima ohne Ziel.

- H6 (BY → AX) korrekt. Delta AX/A1 43 mit Pfeil, Echo BY/B1 ohne Antwort und ohne Pfeil. Scheibe, Zeile und Karte bei beiden, Lima leer.
- J2 (AX → BY) trotz vier gezählten Ereignissen falsch. AX/B1 ohne Antwort, BY/A1 mit 43. Zudem Pfeil in Echo. Argus erkannte **P02-T04-F01 und F02 · hoch**. Kein Beleg für die Reihenfolge als Ursache.
- Dritter Fall mit mehrdeutiger ID korrekt auf allgemeine Hilfe begrenzt, ohne Antwort oder Mutation. Somit zwei korrekte Datensätze und ein fehlerhafter. Beide Reihenfolgen müssen fachlich H6 ergeben. Beim Entfernen allein des Delta-Belegs bleiben beide ohne Pfeil. Künftig Identitätskette und Einzelbeleg getrennt sichern. Kein realer Transport geprüft.

## Fachgrenzen und Leseprobe

LEXA und Argus nutzten BQ-S01 R01, S02 R01 und S11 R02. Unvorbereitete Vorlage für 34 + 9 ohne Lösung oder Begleitkontext:

> Wie viel fehlt von 34 bis zum nächsten Zehner? Teile die 9 so auf, dass du zuerst bis zu diesem Zehner rechnest. Zähle dann den Rest dazu.

> How many more do you need to get from 34 to the next ten? Split 9 so you reach that ten first. Then add what’s left.

Die Leseinstanz fragte nach dem Abstand zu 40, zerlegte 9 in 6 und 3 und erreichte 43. Transfer 46 + 6 über 46 + 4 + 2 = 52. Beide Fachrollen bestätigten 43 − 9 = 34. Die 52 ist eine Kontrollrechnung und keine Antwort von K. LEXA vermisste die offene Frage zum eigenen Weg, Argus hielt den unmittelbaren Rechenimpuls für nutzbar. Keine allgemeine didaktische Freigabe. BQ-S03/S04/S10/S20 bleiben vorbehalten. Keine Prüfung von Ontario/Oxford, Familienrückmeldung, realen Geräten, Safari oder VoiceOver.

## Nachvollzug und Entscheidung

[Generator](make.py.txt), [Sentinel](sent.py.txt), [Nova](nova.py.txt) in einem leeren lokalen Ordner ohne Endung .txt speichern. Mit Python, Playwright 1.62.0 und Chromium 143 in diesem Ordner nacheinander `python make.py`, `python sent.py --erstlauf`, `python sent.py`, `python nova.py` ausführen. Nova-Skript entspricht der protokollierenden Folgefassung. Die Proben verwenden ausschließlich synthetische lokale Inhalte.

Die vier Paarvergleiche belegen die Erkennung der jeweils gesetzten Fehler. Sie erlauben keine Aussage über Trefferquoten im Produkt oder den Mehrwert gegenüber denselben Rollen ohne Zusatzprofil. Keine zwingende Änderung der Entwürfe aus diesen Proben. Atlas0-BQ entscheidet je Profil über R01. Die [Matrix](Matrix.md) bleibt bis zum gesonderten Start auf dem gemeinsamen Stand vollständig ungeprüft.
