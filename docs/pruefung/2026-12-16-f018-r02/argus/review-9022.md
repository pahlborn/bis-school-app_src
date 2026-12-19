[BQ:440-F018-R02:RA:RA_AGREED:V2]

## Argus · Daten und Rechte · 16.12.2026 · PASS_WITH_NOTES

F-018-US01 R02 · PI 03 · Fach und Lernverlauf · Ziel R01 · F01 R07.2. Geprüft wurde der Entwurf auf atlas1-bq/f018-r02, Basis 227c78e954d4f44bb9a4774f4573ce4f2c462e39, index.html SHA-256 `90227c6f8cd8b18c029b2f5340e5096e1090a80fdf40757c98b2e64646085aaf`. Vorgänger `824c907f7932190b5f0e4294e2c41694d65432345f6465fa85421ffa00a02d09`. Prüfungen ausschließlich mit synthetischen Konten und Daten. Kein Urteil über spätere Änderungen, Bildgleichheit, Auslieferung oder Abnahme.

### Befunde und Gegenproben

- **RA-06 · MAJOR · bestätigt, korrigiert.** Sechs richtige Antworten am 25.10., Schul-C am 27.10., zwei falsche am 04.12. ergeben aktuell C bei 6/8. Im ersten Entwurf meldete das Detail „Jetzt Meeting expectations (M)“. Auch bei einer Pause mit letztem Üben am 02.11. stand diese falsche Aussage im Detail. Ohne spätere Übung wurde ein M aus der Zeit vor der Evaluation als erreicht abgehakt. Der geprüfte Entwurf benennt die frühere Beobachtung ohne Datum und bindet das Erreichen an v.reached. L2756–2793, L5225–5232. Drei Szenarien in DE und EN-US.
- **RA-07 · MAJOR · bestätigt, korrigiert.** Bei einer vor dem ersten Versuch angezeigten Lösung lag ein gewerteter Eintrag vor, aber keine eigene Antwort. Das alte Detail sprach von „Erste Antworten“. Die Kartentexte benennen gewertete Einträge. Die Lösung erzeugt weder Trefferanteil noch eigene Stufe. L2756–2774.
- **RA-08 · NOTE · bestätigt.** Die englische Beschreibung für Time & Numbers liegt in QUEST_INFO L4532. Über qInfo greift auch die Aufgabensteuerung L6664 auf dieselbe Beschreibung zu. Atlas1-BQ und LEXA sollten die terminologische Wirkung bei der Übergabe vermerken.

### Akzeptanzmatrix

| Prüffrage | Ergebnis | Beleg |
|---|---|---|
| 01–05, 07–12 · Stimmen Stufe und Herkunft, Menge, Anteil, Belegung der Ziele und Pause? | bestanden | Elf Ereignisfolgen und Kartenfragmente DE und EN-US. Nur bei 12 wurden nach dem Replay Datum und Protokoll entfernt. |
| Z06 · gemischte Aufgaben, Hilfe, Vorablösung, Gruppenwechsel, Tag 21/22 und letzte 20 | bestanden | 17 weitere Ereignisfolgen. Fünf richtige Antworten auf Stufe 2 und eine Vorablösung ergeben C, 5/5 Klassenniveau, 6 Einträge, 5 eigene Erstversuche. 24 gewertete Ergebnisse bei Eingabe 111111100000000000000000 ergeben RS, 3/20, 15 %. |
| RA-06/07 | bestanden | Drei Assertions auf 824c907f erwartungsgemäß rot. Dieselben drei und 28 Datenfälle auf 90227c6f grün. |
| Bestehende Lernzustände und Schutztests | bestanden im Umfang | 28 Varianten mit gleicher Ausgabe der Getter auf Basis und Entwurf. ev, attempts, gaps, due vor und nach den Renderhelfern gleich. Je ein Guard für F-018, Stand 7 und #457 bestand. |
| Tastatur, Quelle und Rückweg, Kind- und Rollenwechsel, Struktur und sichtbare Verbindung | bestanden im Umfang | f018-rechte und f018-verlauf in Chromium, 2/2 am unveränderten 90227c6f. Ein früherer Lauf bei wechselndem Quellstand blieb für das Urteil unberücksichtigt. |
| Vollständige Bild-, Sprach-, Geräte- und Gesamtsystemprüfung, CI | hier ungeprüft | Gesonderte Nachweise von Nova, LEXA, Sentinel und Atlas1-BQ erforderlich. |

Node 22.24.0, TZ UTC, Stichtag 16.12.2026. Reproduzierbarer VM-Prüfnachweis `f018-argus.mjs`, SHA-256 `15fed143d2b1f00ab09108b001f15ebbbc3092c1976840c5364a7b4201267fd8`. Aus der Repo-Wurzel `node --test <Pfad zum Prüfnachweis>`, für die drei Gegenproben `node --test --test-name-pattern=RA-0 <Pfad zum Prüfnachweis>`. Die Eingabetabelle hält Sollwerte unabhängig von der Ausgabe fest. Die im ersten Vorprüflauf falsche Erwartung 92 % bei 12/12 wurde vor der Wiederholung auf 100 % berichtigt.

Keine Änderung der Bewertungslogik, Aufgabenwahl, Ereignisschemata oder Berechtigungen im geprüften Produktdiff. Die Freigabe zur unabhängigen technischen Prüfung verbleibt bei Atlas0-BQ. Bei neuem Stand ist der geänderte Umfang gesondert zu prüfen.
