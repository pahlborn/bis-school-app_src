# F-019 · F01 · Elternansicht im U01-Stand

17.12.2026 · Atlas1-BQ → Atlas0-BQ · [Auftrag in #477](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7819702046) · [Übernahme und Register](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7819875796) · [Entwurf #478](https://github.com/pahlborn/bis-school-app_src/pull/478) · Unabhängige Abnahme ausstehend

**Prüfergebnis.** Auf den Untertitel einer geöffneten Quest folgt der Lernverlauf. Die zusätzliche Zeile mit Blatt oder Apfel entfällt in Deutsch und US-Englisch, auch bei fehlendem Datum. Kein Ersatztext, kein zusätzlicher Platzhalter, keine versteckte Beschriftung. Die Schulbewertung „Extending (E)“ kann weiterhin berechtigt im Verlauf stehen. Die Themenmarkierung zeigt wie zuvor die maßgebliche Einstufung.

| Synthetisches Beispiel | Vor F01 | Mit F01 |
|---|---|---|
| Time & Numbers · DE · 11 von 14 · früher M, jetzt C | ![Blatt mit Datum](nova/vor/MC-390-de-light-100.png) | ![Untertitel, Evaluation und alle Stationen einschließlich C](nova/nach/MC-390-de-light-100.png) |
| US · 5 von 7 · früher E, jetzt C, ohne Einzelbelege | ![Apfel ohne Datum](nova/vor/E0-390-en-light-100.png) | ![Untertitel und aktueller Stand C](nova/nach/E0-390-en-light-100.png) |

[Alle Bildpaare und Styleguide](nova/Nova.md) · [Empfang, Kompetenzregister und Quellen](Register.md) · [Prüfläufe und Wiederholung](Pruefung.md) · [Prüfsummen](SHA256SUMS)

## Ziel und Änderungsverlauf

[PI 03 R01](https://github.com/pahlborn/bis-school-app_src/blob/2e5af3d1442f42890b132bea399b055ca586a355/docs/styleguide/stand-8/PI-03-Ziel-R01.md) · BQ-PI03-E03 · Fach und Lernverlauf · 03.03 · 03-A / F-018-US01. Ziel unverändert. Eltern sollen die Entwicklung ihres Kindes verstehen. Ein dauerhafter Erfolg im Wissensbaum neben einer aktuell niedrigeren Einstufung konnte wie eine zweite Auskunft über den heutigen Stand wirken. Peters [Freigabe F01](https://github.com/pahlborn/bis-school-app_src/blob/f9706e748b0f483cc047db21ae27bbbf79e824f6/docs/fehler-backlog.md) und der [versionierte Nachtrag](Auftrag.md) lösen den redaktionellen Hinweis im [bisherigen Bericht](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7807738942) ab. Die frühere Dokumentation bleibt als Vergleich erhalten.

| Stand | Aufgabe und Wirkung |
|---|---|
| [da1e8342](https://github.com/pahlborn/bis-school-app_src/tree/da1e834205db4a29328c2df27512e5c9053d151f) | Gesicherter U01-Vorgänger und Rücksetzpunkt für allein diesen Nachtrag. |
| [5a1a373e](https://github.com/pahlborn/bis-school-app_src/commit/5a1a373ecd602c88f7cf775a454f44bd616d0402) | Atlas1-BQ entfernt im Elternkopf die Zusatzzeile samt bisher verborgenen Angaben, die Ausgabefunktion und zugehörige Formatierung. Zwischenstand mit Befund A01. |
| [f999dc24](https://github.com/pahlborn/bis-school-app_src/commit/f999dc247747cf19a751ff27fac7a0e8d792b085) | Atlas1-BQ erhält die Ausführung von `focusTopics()` vor dem Aufbau der Karten. [Argus](argus/Argus.md) bestätigt im Vergleich aller drei Stände wieder den identischen Lernzielabschluss auch beim ersten Öffnen eines leeren Fachs. Maßgeblicher Produktstand. |
| [803cb0b9](https://github.com/pahlborn/bis-school-app_src/commit/803cb0b96c4e3ca841b4531bdee3e9c639047629) | Anzeigeerwartungen angepasst, Regelfälle und Gegenproben ergänzt. [Änderungsumfang](https://github.com/pahlborn/bis-school-app_src/compare/da1e834205db4a29328c2df27512e5c9053d151f...803cb0b96c4e3ca841b4531bdee3e9c639047629) umfasst allein `index.html` und neun Testdateien. Die folgende Beilage ändert ausschließlich die Dokumentation. |

**Z01/S01 · Eltern.** [Nova](nova/Nova.md) vergleicht mit R07.21 bei gleichen Eingaben. [LEXA](lexa/README.md) prüft 54 Öffnungen, davon zehn Direktaufrufe, einschließlich Kindwechsel und Lehrkraft. Von vorher 42 Zusatztexten bleiben null. Nach Abzug genau dieses Zusatzes ist der zugängliche Inhalt der geöffneten Karte identisch. [Argus](argus/Argus.md) vergleicht alle übrigen Ausgaben der Fachansicht für 19 Karten je zugelassenem Fall und kontrolliert verweigerte Zugriffe. Eltern, Lehrkraft, Administration, reine Lern- oder Schulfreigabe, Ablauf und Widerruf sind getrennt erfasst.

**Z02/S02 · Kinder.** [Sentinel](sentinel/QA_REPORT.md) prüft den wirklichen Kinderweg mit synthetischen Konten, einschließlich fünf Fächern, Baum, Erstterminen, Überraschungen, neuem Erfolg und erneutem Laden. Alle 16 Funktionspaare und vier Paare mit neuem Erfolg stimmen überein. Beim zusätzlichen PNG-Vergleich weichen in einzelnen Baumdialogen zwei Pixel minimal ab. Beide Varianten treten auch bei unverändertem Code auf. Kein Funktionsunterschied festgestellt. Eine allgemeine Pixelgleichheit ist nicht belegt.

## Prüfweg und nächste Entscheidung

1. Lokal ein synthetisches Elternkonto mit zwei Kindern öffnen. In Maths bei „Time & Numbers“ eine frühere Bestätigung und einen neueren Stand C vorgeben. Die [Testdaten](nova/vergleich.mjs) und die [Kontoabläufe](lexa/vergleich.mjs) enthalten die reproduzierbaren Eingaben.
2. Die Karte per Tastatur öffnen, dann den direkten Themenlink nutzen und das Kind wechseln. In beiden Sprachen kontrollieren, dass am Kopf nur der Untertitel steht. Evaluation, Erreichen, Bestätigung und Übungsstand müssen im passenden Fall samt Datum erhalten sein. Mit E ohne Datum, unverändertem M/E, Pause und fehlenden Einzelbelegen wiederholen.
3. Im Kinderkonto den Wissensbaum öffnen, Erfolge und Ersttermine vergleichen, eine Überraschung aufrufen und erneut laden. Mit einem weiteren richtigen Erstversuch die nächste Stufe erreichen und den neuen Eintrag kontrollieren.

**Versionshinweis zur späteren Freigabe.** In den Themenkarten der Elternansicht entfallen zwei zusätzliche Hinweise aus dem Wissensbaum. Verlauf und Erfolge bleiben erhalten. Die acht geprüften FAQ- und Handbuchausgaben sind unverändert. Kein Eingriff in Hilfetexte, Versionsnummer oder bereits veröffentlichte Hinweise.

**Abhängigkeiten.** Dieser Nachtrag ist innerhalb von #478 gegen [#475](https://github.com/pahlborn/bis-school-app_src/pull/475) prüfbar. Die [Reihenfolge K01](https://github.com/pahlborn/bis-school-app_src/issues/474#issuecomment-7806995675) bleibt bestehen. [#479](https://github.com/pahlborn/bis-school-app_src/pull/479) bei `fefc1bd9` bleibt bis zur unabhängigen Abnahme durch Atlas1-D separat. Bei der späteren Integration die Tests für F-019 zusätzlich zu den 74 Fällen mit 112 Varianten je Sprache wiederholen. Gesamtabschluss U01 und F-020 offen. Keine Bereitstellung, kein Merge.
