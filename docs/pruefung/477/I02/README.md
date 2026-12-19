# BQ:477:I02 · R01 · Integrationsregister und Prüfmatrix · 19.12.2026

[Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7865184193) · [V01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7865177101) · [Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7865330219) · [Entscheidung zu I02-RA-01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7865431263)

**Entwurf für Atlas0-BQ.** Leitbild 4/5/11/12. PI 03 E03 Kap. 2 F-022 U02 US01–03 und F-018 US01–03. Eltern sollen Lernverlauf und Blatthilfe für das ausgewählte Kind sehen und ohne Eingabeverlust zurückkehren. PI 05 E02 N02 US01, PI 08 E01 N02 US02, PI 07 E01 D-US01–05 und D-06, PI 07 E02 Hilfe, PI 02 E03 Freigaben, bei der Evaluation PI 04 E01. Teilabnahmen und offene Kriterien gelten fort. Empfehlung zur unabhängigen Prüfung, keine Freigabe für Übernahme oder Auslieferung.

## Herkunft und Rückkehr

Technischer Commit `a39b77828a87accf3156f6a36058d5c53aae55ba`, Baum `fca8272c6d98c688f3a0fc386608ab68a63bd334`. Der anschließende Nachweiscommit ergänzt ausschließlich dieses Verzeichnis. Endgültige SHA in der Rückgabe #477. Ein Entwurfszweig `atlas1-bq/i02-r01-gemeinsamer-pruefstand`. Vier geordnete Eltern in einem Commit, keine Quell-PRs gemergt.

1. #478 `0950d3b49ab1875939fa012a6770863e1f69c7dc` · Basis und Rücksetzpunkt auf #475 (3967a661cf022ccc6b5e02f78a620fac4f1bfd63)
2. #482 `be361a53fadf478b4a5e0a49f8583643f83c3b5f` · F-022 U02 und Handbuch
3. #486 `c5b714636d9e21ff93d8cf8c62690c4bc7630df6` · N02 Blattzuordnung
4. #499 `2b9339de696fd1146d98d5885503a94bad5e61d5` · D einschließlich #492, #493 und #496

Bei Rücknahme Entwurf liegen lassen und von #478 ausgehen. #469/#462/#479 enthalten. Kein erneutes Einspielen, kein #481, keine Übernahme aus #494/#497/#498/#500/#501. #460 und #473 unverändert. V02-N04, #483 und #485 separat. main 793b95c5291056023b617595c33992253082731e und TEST 414 / 0.166.12-beta sind Auftragsreferenzen. Keine Bereitstellung.

## Entscheidungen

index.html mit git merge-file zuerst #482 / Basis #478 / #486, dann Zwischenergebnis / Basis #478 / #499 ohne Zeilenkonflikt. SHA-256 `9ad513efd5a548dba7df3175fcdf8807e9bfe23f1226f5c0d7fd06462aedbbb3`. Abgleich aller 6.230 Dateipfade des technischen Baums mit den erwarteten Git-Blobs. Jeweils identische Workflow-Beiträge einmal. Keine fachliche Nacharbeit.

[Konflikttabelle, Herkunft und Negativkontrollen](codex/report.md) · [Codex-Rohdaten](codex.zip). n01.test und u01-guard erhalten alle drei Beiträge. n01-inversen führt N02 und D gemeinsam zurück. titel.test verlangt Ende der Verarbeitung und die passende Vorschau bzw. den Fehlerzustand. Zwei weitere Testdateien mechanisch zusammengeführt. Historische Vergleiche nur bei exakt gebundenem I02-HTML auf den geprüften Herkunftsstand projiziert. Eigener Test rekonstruiert die Reihenfolge. Zusätzliche Bytes müssen scheitern. F-020 prüft bei parallel geöffneten Details gezielt die Hilfe. Keine Produktkorrektur.

## Soll und Beobachtung am selben HTML

Synthetische Fälle in DE/US, getrennte Datensätze je Übergang. Innerhalb des jeweiligen Vergleichs identische Eingaben und Zeitbasis. Zählungen überlappen und werden nicht addiert.

| Übergang und Soll | Ist und Gegenprobe | Nachweis |
|---|---|---|
| 1 · T01–05 einschließlich E/F → T06–07 D03. Kind, Gerät, Blatt, Thema, Versuch und Hilfe müssen zusammenpassen. Pfeil nur mit eigenem Beleg. | AB/BA mit gespeicherten Δ0 und Δ1 ms. Lösung vor Versuch ohne alte Eingabe. Mehrdeutige Alt-ID gesperrt. 55/55 einschließlich 12/12 D03. Number Combinations mit Pfeil, Word Problems trotz gleichem Standard ohne, Time & Numbers nach Elternabschluss ohne, Rounding ohne Ziel ausgeblendet. HTTP BA vor, ausstehend und nach 401 jeweils 0/10, bestätigt 10/10, ungültige 15/16 Bereiche zurückgewiesen, Stand bleibt 10/10, Erholung 16/16. | [Sentinel](sentinel/report.md) · [Läufe](sentinel.zip) · [DE](sentinel/transport.second-de.png) · [US](sentinel/transport.second-en.png) |
| 2 · U02 T01–02 × D06-03. Kein bestätigtes Üben bei 0/0. Echter Fehlversuch zählt. | BUG-003 reproduziert. Alpha M-N1, 18.12. 14 UTC, A Berlin 00:05 ok und B New York 00:09 Hilfe am dortigen Vortag. AB/BA nach Korrektur 0, first/recent leer, rekonstruierter Snapshot wie Verlauf. Übersicht ohne Übungsdatum, Detail ✓ Übt / ✓ Practicing bei 0/0, Kurzleiste future. Gültiges no ergibt 1 und done. Präzisierung zu Nova – das Wort auf einem zukünftigen Schritt allein belegt den Fehler nicht. Unberührt ohne Haken. | [Atlas](atlas.zip) replay.log und snapshot.log · [Nova](nova/report.md) · [Bildserie](nova.zip) |
| 3 · D06-03/05. Zwischen Drücken und Loslassen bei stabilem Recht genau ein Wechsel, nach Entzug keiner. | BUG-004 reproduziert. Keine Alternative 2/2 ohne Wechsel. Eine (alt0) und zwei (alt1) jeweils 8/12. Bei Neuzeichnung false und true in DE/US je 0 statt 1, Fokus BODY. Ohne Neuzeichnung genau 1. Entzug oder fehlender Klick 0. | [Atlas](atlas.zip) zero.log, single.log, events.log mit Ereignisfolge |
| 4 · D06-04 und A03-RA-04. Entwurf nur im Ausgangskontext, keine fremde Antwort, kein doppelter Versand. | Abbruch erhält Eingabe, Verwerfen vor Versand 0, nach Versand bleibt es bei 1. Späte Antwort überschreibt B nicht und zieht keinen Fokus nach B. EV4/6 7/7 und 5/5, Blattbindung 24/24. Formular 42/46. I02-RA-01 offen auf #499 und I02. Bei Antwort während Entzug bleibt die Eingabe nach Wiederfreigabe gesperrt. Abbrechen löst die Sperre und erhält den Text. Vollständiger Kontoablauf dafür offen. | [Argus](argus/report.md) · [499.log, aligned.log und Erstläufe](argus.zip) · [Teilansicht](argus/aligned-de-revoke-send.png) |
| #495 BUG-001 · Halten bis Loslassen darf kein Blatt anlegen. | Wiederholtes Enter nach Dialogrückkehr erzeugt zweites Blatt. Bewusster neuer Tastendruck nach Loslassen zulässig. | [Bild](sentinel/repeat.second-de-repeat-de.png) · [Läufe](sentinel.zip) |
| BUG-002 · Nur erreichbare Aktion nennen. Hilfe, Kennzeichnung und Handbuch erhalten. | Leer nennt Ausblenden / Hide ohne Knopf. Gefüllt ein Knopf und Hinweis. Isolierte Ausgabe. Sechs Handbuchthemen und Lernziel/Einstufung aus #482 erhalten. | [LEXA](lexa/report.md) · [Protokolle](lexa.zip) |
| BUG-005 · Vollständiger Fokus beim Folgetab BQ-2004. | E-Mail bei 320×594 und 16 px hell/dunkel abgeschnitten, DE 4,77 und US 2,61 px. 24 px frei. Andere Höhe ersetzt diese Probe nicht. | [Bild](nova/proof-de-320-dark-False-4.png) · [Messungen](nova.zip) |
| G02-12, K11, N01, F-019/020, 21/22 Tage und Tastaturwege schützen. | Module einmal, TEST/LIVE getrennt, Speicherverzeichnis 3/3. Ansichten 59/59, EP05 1/1. F-019 2/2, F-020 3/3, Grenze 8/8, Wiederherstellung 2/2. | [Atlas](atlas.zip) gate3.tap, views.tap, ep05.tap · [Codex](codex/report.md) |

## Register und Grenzen

ChatGPT · Atlas1-BQ /root, technische Integration, Vergleich und Rückgabe. GPT-6.2 Sol mittel laut Auftrag, Laufzeitmodell und Denktiefe der Hauptinstanz nicht separat verifizierbar. Atlas-Basis und Orchestrierung, Architektur und Codex R01. ATLAS-EL R03 und Prozess/Rulebook 1.4 @ 6b321cdf, AGENTS und R06 @ ea193865, Rollen R01 @ dd2b8cac, Gesamtstyleguide R07.30 @ bab4dd58, Leitbild und Textleitlinie. [Prüfsummen der geladenen Rollenfassungen](Revisionen.sha256).

| Separate Instanz | Angeforderte Konfiguration und Zweck | Profil |
|---|---|---|
| /root/codex_i02 | GPT-6.2 Sol hoch · überlappende Inversen und Dateiprüfung | Codex R01 |
| /root/argus_i02 | GPT-6.3 Astra mittel · Rechte, Bindung und Profilwechsel | Argus Basis + BQ R01, QP04 R01 |
| /root/sentinel_i02 | GPT-6.2 Sol mittel · Reproduktion und Transport | Sentinel Basis + BQ R01, QP01 R01 |
| /root/nova_i02 | GPT-6.1 Terra mittel · Fokus und Formatvergleich | Nova Basis + BQ R01, QP02 R01 |
| /root/lexa_i02 | GPT-6.1 Terra niedrig · DE/US und Elternhilfe | LEXA Basis + BQ R02 + Parents R01, QP03 R01 |

Alle an I02 Beteiligten sind für die spätere unabhängige Abnahme vorbefasst. V01-Beiträge bleiben vermerkt. Beiträge und Erstfehler je Rollenbericht. ZIPs enthalten Prüfsummen, Rohprotokolle und Hilfsskripte aus der lokalen Arbeitsstruktur I02 mit work als Quellauszug. Pfade und lokale Browserinstallation bei Reproduktion anpassen. Node 24, Chromium 153, keine physische Safari-, VoiceOver- oder Familienprüfung. Erste Ausfälle wegen fehlender Assets, Browserpfade und historischer Objekte im Teilauszug siehe first/next/gate/gate2 und Rollenprotokolle. Frühere Guide-Vollpfade lokal teilweise blockiert. Zeitstempel, Schulimport, Aufgabenschlüssel und verfrühter Hilfeabruf als Prüffehler eingegrenzt. Ursache des ersten Browser-Timeouts bei Argus offen. Keine vollständige Regression durch Atlas1. Atlas-4-Test-BQ übernimmt am finalen SHA mit unbeteiligten Instanzen und vorhandenen Läufen. #495 001–005 und I02-RA-01 bleiben zur Entscheidung getrennt.