# BQ:456:D-U01 · Arbeitsregister R01

18.12.2026 UTC · Atlas0-BQ → Atlas1-BQ → Atlas0-BQ · [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840405798) · [Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7847229501) · [Entwurf #492](https://github.com/pahlborn/bis-school-app_src/pull/492)

## Phase 0 und Geltung

- Vor der Übernahme erfolgte die [getrennte N02-Rückgabe](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7841040946). Maßgeblich blieb die [unabhängige technische Abnahme N01-A01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839788315). Ausgang und Rücksetzung für D-U01 sind #478, `0950d3b49ab1875939fa012a6770863e1f69c7dc`, SHA-256 der index.html `b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206`. Zur Rücksetzung den Entwurf verwerfen und auf diesem Stand weiterarbeiten. Es gibt keine Datenmigration.
- Hauptzweig zum Start `793b95c5`, ausgelieferte TEST-Referenz `1adb86cd1eae86ce828c9f7cd346d203dda8bee1`, V 0.166.12 Beta, Build 414. SHA-256 der Ziel- und der abgerufenen Startdatei `b984eedf9871c2d25bf95e8c49e42481ce526cc8d430725966920788635afd35`. Ausschließlich lesender Abgleich. Die Prüfungen verwenden den Quellstand und lokalen synthetischen Transport.
- Eigene Arbeitskopie `atlas1-bq/d-u01-elternnavigation`. PI 07 › BQ-PI07-E01 Navigation ist für alle fünf Storys führend. PI 08 liefert den Status. Die Hilfe gehört zur Schnittstelle mit BQ-PI07-E02. Die fünf F01 von Peter sind die verbindlichen Teilziele. [Verlauf mit Einzelentscheidungen und A01](atlas/Quellen.txt).
- [Permanente Quellen mit Git-Objekten](atlas/Versionen.txt) und [Eingangssummen der übergebenen Akte](atlas/Referenzpaket.sha256). ATLAS-EL R03 und Agentarium 1.4 @6b321cdf, #459 R03 @2e5af3d1, zentrale Rollen R01 einschließlich Prüfregeln vom 18.12. @a53a8797, #472 Register R02 mit Projektregeln und Textleitlinie @236c22d5. Gesamtstyleguide R07.30 @bab4dd58, SHA-256 `84ed10ceea5298e10aa3d704bbf97ec29488ba109be759a1d094bdf0abe00a12`. Der lokale Quellzweig enthält nicht alle diese späteren Vorgaben. Die vollständigen Fassungen wurden vor der Arbeit separat bezogen und den vier Rollen mit Versionsbelegen übergeben. Die Eingangsliste dient der Identifikation der gelesenen Unterlagen. Sie ist kein zweiter Styleguide.
- Derselbe verantwortliche Atlas war an der Vorentwicklung beteiligt und verantwortet nun Umsetzung und Integration. Die vier beauftragten Instanzen hatten laut Eingang keine eigene Vorbefassung mit der Entwicklung. Sie erhielten keine Schreibaufträge für Produkt oder GitHub. Die ersten Startversuche von Nova und Sentinel scheiterten am Nutzungslimit. Tatsächlicher Empfang, Gegenproben und Rückgaben erfolgten nach Wiederaufnahme. Die Rollen haben in S02 und S03 ihre eigenen früheren Prüfungen fortgesetzt. Die unabhängige Gesamtabnahme steht Atlas0-BQ zu.

## Rollen mit Wirkung

| Instanz und Empfang UTC | Profil und Quellen | Beitrag und konkrete Konsequenz |
|---|---|---|
| Atlas1-BQ · /root | Atlas, Agentarium-Koordination, ATLAS-EL R03, R01 mit Prüfregeln | Auftragsgrenzen, Abgleich, GitHub-Register, Produktcode, Tests, Auswertung und Rückgabe. Kein eigenes Abnahmeurteil. |
| Nova · /root/nova_du01 · 16:58:14 | Nova, BQ-Gestaltungsprüfung und R07.30 | Die Stapelreihenfolge allein beseitigte den Randkonflikt unvollständig. Pixel-, Eingabe- und Fokusproben führten zur lokalen getrennten Trefferfläche. [Bericht und Zielvorschlag](nova/Bericht.md). |
| LEXA · /root/lexa_du01 · 16:58:35 | LEXA-Basisrolle, BQ-Profil vom 12.12., R02, Textleitlinie | Prüfte US und DE im tatsächlichen Zustand. Meldete den Fokusverlust beim erneuerten BQ-3002-Artikel. Die Gegenprobe ist Bestandteil von D-US01 und QA-T05. [R01](lexa/LEXA-R01.md) · [S02](lexa/LEXA-S02.md) · [S03](lexa/LEXA-S03.md). |
| Argus · /root/argus_du01 · 16:58:40 | Argus, BQ-Codeprüfung, Rechte und Gegenprobe, ATLAS-EL | Isolierte +43, verlangte Schutz bei Namenswechsel, wiederholtem Runden und Freigabeentzug. Prüfte Inversen und historische Pflichtbereiche. [Erstprüfung](argus/Erstbefund.md) · [Nachprüfung](argus/r2/S02.md) · [Rechtevergleich](argus/r3/analyse.txt). |
| Sentinel · /root/sentinel_du01 · 16:58:08 | Sentinel, BQ-Ablauf- und Regressionsprüfung, fünf Prüfregeln | Reproduzierte Fokus- und Menüverlust, trennte echte Ablehnung vom Verbindungsausfall. Forderte den Vergleich aller 21 Werte nach dem Kartentausch und beide Hilfewege. [Erstprüfung](sentinel/Bericht.md) · [Zusatzsicht](sentinel/S02/Zusatzsicht.md). |

Für technische Bedienhinweise gelten Basisrollen und BQ-Textleitlinie. Die Zuordnung Mathematik-Elternhilfe zu BQ-S01 R01, S02 R01 und S11 R02 wurde geprüft. D-U01 verändert keine didaktische Erklärung. Es wurde weder ein neues Fachprofil eingesetzt noch der offene Baustein S10 als verfügbar geführt.

## Entwicklung und unabhängige Gegenproben

| Stand | Grund und Wirkung |
|---|---|
| `c5cc3e1` | D-US01. Sichtbares Ziel unmittelbar vor dem synchronen DOM-Wechsel ermitteln, im selben Kontext erhalten, bei Wegfall zuerst im Kapitel bleiben. [Fokusprobe](atlas/focus01.log). |
| `6671d08` → `a55aae4` | D-US02. Menü beim Neuaufbau verbunden halten. Der erste direkte Einstieg scheiterte, weil der Schlüssel vor Anzeige des Elternbereichs leer war. Früher erfassen und erst beim Einsatz den sichtbaren Bereich prüfen. [Fehler](atlas/menu02.log) · [Diagnose](atlas/dbg02.log) · [Gegenprobe](atlas/menu03.log). |
| `c6ba679` → `0b8fa22` | D-US03. Sichtbaren Inhalt verankern. Argus fand +1 px pro mehrstufigem Statuswechsel. Bruchteile nur am weiterhin unveränderten Element berücksichtigt. Fünf aufeinanderfolgende Zyklen anschließend ohne Drift. |
| `cfa0795` → `a5ee0a4` | D-US02. RA4 frisches eigenes Profil bei unzugänglichem Kind zulassen. RA5 dieselben Ziele trotz Namensänderung unterscheiden. Aktuelle Daten sofort anzeigen, neue Menübeschriftung beim Schließen übernehmen. [RA4–6](argus/r2/Gegenbefund.md). |
| `06bacfa` | D-US04. Nur Extras › Pisolala. S02 vereint die ersten vier Storys. [Vergleich](nova/Matrix.csv). |
| `212dd15` → `363620f` | D-US05. Endzustand beobachten, tatsächliche Pflichtbereiche bestätigen, echte Ereignisse und aktuellen Knoten nachweisen. Der erste Prüfer verwarf Berichte mit explizitem Fehler, akzeptierte aber unvollständige historische Schlüsselmengen. Jetzt werden 6/6 Eltern- und 4/4 Kind-Gegenfälle erkannt. [Kontrollen](argus/r3/checks.txt). |
| `fe23ed1` | RA7. D-US02. Veraltete Auswahl wurde blockiert, aber der neue Profilaufruf blieb zunächst gesperrt. Die bestehende Sperre für die Kindroute greift nun auch bei der ersten Aktualisierung oder beim Verwerfen der Auswahl. Keine Änderung der Berechtigungsentscheidung. |
| `189702c` | D-US05. Im ersten CI-Lauf forderten zwei 503-Proben noch das Menü. Der Test fordert nach bestätigter Wiederholung gemäß F01 die Statuszeile, Tastaturfokus und Platz für die Kontur. [Gegenprobe](atlas/s03503.log). |

## Abgleich weiterer Arbeitszweige

Die gemeinsam betroffenen Pfade wurden per Git-Differenz ab `0950d3b` ermittelt. Beide Zweige bleiben außerhalb dieses Entwurfs. Für einen späteren gemeinsamen Stand sind die Vergleiche der Einzelrevisionen, die Inversen und die Prüfung des kombinierten Inhalts erneut nötig.

| Parallelstand | Überschneidung und spätere Gegenprobe |
|---|---|
| [#482](https://github.com/pahlborn/bis-school-app_src/pull/482) · `671165a07a1c39c8d8b4f53a6c4981f429536c68` | [Pfade ohne Dokumentation](atlas/482.txt). Beide Workflow-Filter, index.html, N01- und U01-Schutztests. Andere Inhalte der Elternübersicht und der Hilfe können die Seitenhöhe verändern. Kindwechsel, Zielwegfall und Leseanker an neuer Kartenhöhe nachprüfen. |
| [#486](https://github.com/pahlborn/bis-school-app_src/pull/486) · `c5b714636d9e21ff93d8cf8c62690c4bc7630df6` | [Pfade ohne Dokumentation](atlas/486.txt). Zusätzlich renderSheets mit den Blattaktionen, Teil-3-Prüfung, N01-Inverse und UI-Erhaltungstest. Bei späterer Integration aktuelle Blattauswahl, zurückgezogene Blätter, Menügeste und Zugriff getrennt prüfen. Keine Prüfsumme eines Zweigs auf den anderen übertragen. |

Die Workflow-Änderungen ergänzen nur das vorhandene Ziel von #478 für die zwei PR-Prüfungen. Keine Ausweitung von Rechten, keine Auslieferung. #483 und #485 bleiben getrennt.
