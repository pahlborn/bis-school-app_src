# F-020 F01 · Wiederholungen in der Elternansicht

18.12.2026 · Atlas1-BQ → Atlas0-BQ · [Auftrag](Auftrag.md) · [Register](Register.md) · [Entwurf #478](https://github.com/pahlborn/bis-school-app_src/pull/478) · [Prüfsummen](SHA256SUMS)

**Z01/S01 ist zur unabhängigen Teilprüfung bereit.** Bei drei offenen Wiederholungen steht im Übungsstand weiterhin „Wiederholungen · 3 Wiederholungen offen“. Die frühere Aufzählung mit bis zu zwei Aufgaben, ersten Antworten und Lösungen entfällt. Auch eine Vormerkung ohne verwertbaren Beleg zählt mit. Ohne offene Wiederholung erscheint dort wie bisher keine Zählzeile.

**Z02/S02 ist gesperrt.** In diesem Zwischenstand enthält die Elternhilfe weiterhin nur allgemeine Hinweise. Die konkreten Beispiele und die Entwicklungskennzeichnung gehören zu [#479](https://github.com/pahlborn/bis-school-app_src/pull/479). [Atlas1-D verlangt Nacharbeit](https://github.com/pahlborn/bis-school-app_src/issues/474#issuecomment-7835031902). Der Zwischenstand ist keine auslieferbare Gesamtfassung.

![Eine offene Wiederholung in der Elternansicht. Links die frühere Liste, rechts dieselbe Anzahl ohne Aufgabe.](nova/Vergleich-D1-390-de-light-100.png)

[Zwei offene Wiederholungen · US · 820 px](nova/Vergleich-D2-820-en-light-150.png) · [Drei · US · 1280 px](nova/Vergleich-D3-1280-en-dark-100.png) · [Fehlender Beleg](nova/nach/X1-390-en-dark-100.png) · [Ohne Wiederholung](nova/nach/D0-320-de-light-100.png) · [Gestaltung und R07.21](nova/Bericht.md)

## Herkunft und Änderungsumfang

| Schritt | Inhalt |
|---|---|
| [F-019 A01](https://github.com/pahlborn/bis-school-app_src/tree/a124646f0365ec9583cce97c939cec94d606fab6) | `a124646f0365ec9583cce97c939cec94d606fab6` auf [#475](https://github.com/pahlborn/bis-school-app_src/tree/3967a661cf022ccc6b5e02f78a620fac4f1bfd63). Ausgangsstand und Rücksetzpunkt für diesen Nachtrag. |
| [Produkt](https://github.com/pahlborn/bis-school-app_src/commit/6df312dbe9647e3386e82bf0e23d77c9850cd862) | `6df312dbe9647e3386e82bf0e23d77c9850cd862`. Ausschließlich `index.html`. In `basisHTML` bleibt `T.due(a.due)`. Der Aufruf und die Ausgabe von `stuckHTML`, die nur dafür verwendete Funktion `parentReviewExample` und drei CSS-Regeln entfallen. |
| [Prüfungen](https://github.com/pahlborn/bis-school-app_src/commit/1d6e8d1cd86393c96db6659285ec4aa88d8963bf) | `1d6e8d1cd86393c96db6659285ec4aa88d8963bf`. Vier Prüfdateien. Gleiche App wie im Produktcommit. Dieser Bericht und seine Anlagen ändern nur die Dokumentation. |

[Vergleich mit A01](https://github.com/pahlborn/bis-school-app_src/compare/a124646f0365ec9583cce97c939cec94d606fab6...1d6e8d1cd86393c96db6659285ec4aa88d8963bf). SHA-256 der App vorher `482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7`, danach `fb081b205599162858c15acf9af311bbd153369b28156c5302588640398a6ca8`. Zählung nach Thema, Fristen, Aufgabenauswahl, Bewertung, Rechte, Speicherung, Hilfe und Kinderansicht sind unverändert. Zwei bisherige Textformatierer bleiben ohne Aufrufe im Zwischenstand. [Argus](argus/Argus.md) führt sie als Hinweis.

## Getrennte Nachweise

| Prüfung | Beobachtung |
|---|---|
| [Nova](nova/Bericht.md) | 160 App-Paare, 320/390/820/1280 px, 100/150 %, DE/US, hell/dunkel. 128 Zählzeilen erhalten, 32 ohne Zeile. 96 Ansichten kürzer, 64 unverändert. 18 px zur nächsten Rubrik. In 128 vergleichbaren Referenzen stimmen Zahl und Abstand mit R07.21 überein. Kein passender Referenzfall für zwei. Hilfe und Breiten weichen in der Vorlage ab. In der App bricht „beantwortet“ bei DE 320/150 schon vorher im Wort um. |
| [LEXA](lexa/LEXA.md) | 40 Sprach- und Zugänglichkeitsvergleiche. 36 mit Details, vier ohne. Zuvor 28 Beispiele, jetzt keines. Übrige Texte und Singular/Plural erhalten. Die älteren Kurzbezeichnungen in der FAQ bleiben als Bestandsbefund dokumentiert. |
| [Argus](argus/Argus.md) | 264 Vergleiche der Fachansicht, 24 Kindwechsel und 48 verweigerte Zugriffe. Ohne den alten Block identische übrige Ausgabe. Fünf Schutzprüfungen und zwei gezielte Browserprüfungen einschließlich Gegenprobe am Vorgänger. |
| [Sentinel](sentinel/QA-Bericht.md) | 88 Paare. 72 Zählzeilen und 80 vorhandene Detailblöcke erhalten. 64 Beispiele aus 40 Ansichten entfallen. Je Stand 24 Rückwege mit Fokus und 0 px Abweichung sowie acht negative Rechteproben. Erste Zusatzprobe mit falscher Erwartung an die Zeilenzahl verworfen. Korrektur samt beiden Protokollen archiviert. Eine Fehlwahl und die automatische Lösungsanzeige erzeugen zwei Protokollzeilen und eine Vormerkung. |
| Atlas1-BQ | [20/20 gezielte Prüfungen](atlas/t1.txt). [267 Rollenfälle](atlas/rollen.json), [44 Aktionen](atlas/aktionen.json) und [96 Rückwege](atlas/rueckweg.json) auf `1d6e8d1c` bestanden. [Testbau](atlas/build.txt) mit 18 Suchprüfungen und 7.345.175 Bytes. CI und endgültige Belegrevision über die Rückgabe in [#477](https://github.com/pahlborn/bis-school-app_src/issues/477). |

**Schutzwirkung.** Der alte Test erwartete die Liste. Jetzt muss der übrige Detailinhalt mit und ohne Vormerkungen bis auf exakt die Zählzeile identisch sein. Die Fälle umfassen 0/1/2/3, anderes Thema, fehlende Antwort, fehlendes Protokoll und abweichende Aufgabe. Zusätzlich prüft ein echter Fehlklick in der App, dass erste Antwort und Lösung im Speicher erhalten bleiben. [Beide neuen Tests scheitern am Vorgänger](atlas/negativ.tap.gz). Die Prüfung auf unerlaubte Änderungen setzt an `parentFirstAnswer`, `parentRecordedDay`, `T.due` und `helpHTML` an. Nur die beiden betroffenen Sollwerte für die App und `basisHTML` wurden angepasst.

**F-019.** [320 neue Vergleiche](atlas/r19.txt) gegen die archivierten Ausgangsdaten und 224 vorhandene Referenzfälle. [Messwerte](atlas/F019/rows.tsv) und [Texttabelle](atlas/F019/texts.tsv) stimmen byteweise mit dem [abgenommenen Ergebnis](../2026-12-17-f019/nova/nach/) überein. Kein zusätzlicher Baumstatus im Kopf. [Laufdaten](atlas/F019/run.json). Keine neue physische Geräte-, Safari- oder Familienabnahme.

## Nachvollziehen

1. Im synthetischen Elternkonto Maths und Time & Numbers öffnen. Übungsdetails und Hilfe zusammen aufklappen. Mit einer falschen Erstantwort beginnen. Auch bei zwei oder drei Aufgaben die Anzahl des Themas mit den Vormerkungen vergleichen. Dasselbe mit fehlender Zuordnung, ohne Eintrag und mit einem Eintrag für ein anderes Thema durchführen.
2. Deutsch und US-Englisch, Kind und Rolle wechseln. Für die berechtigte Lehrkraft wiederholen. Mit unzureichender Freigabe den Zugriff prüfen. Aus der Vorschau mit Tastatur und Touch zurückkehren. Fokus, Kind, Scrollposition, beide Rubriken und Daten vergleichen.
3. Im sauberen Stand `1d6e8d1c` mit Node 22, Playwright und Chromium aus dem Projektverzeichnis ausführen. Für die negative Gegenprobe nur die beiden aktualisierten Browserprüfungen auf einer Kopie von `a124646f` mit `--test-name-pattern=F-020` ausführen. Die übrigen Skripte und Eingaben stehen bei den Rollen.

```bash
node --test --test-concurrency=2 tests/{sohelfen,stand7-c}.test.mjs tests/module/{eltern-styleguide-teil1-guard,i01-guard,u01-guard,f01*-guard}.test.mjs
node werkzeug/testinstanz.mjs
out=$(mktemp -d)
app=$(sha256sum index.html | cut -d' ' -f1)
node docs/pruefung/2026-12-17-f018-n01/sentinel/rollen.mjs . "$app" "$out/rollen" integration
for suite in aktionen rueckweg
do
  node "docs/pruefung/2026-12-17-u01/sentinel/$suite.mjs" . "$(git rev-parse HEAD)" "$app" "$out/$suite" matrix
done
```

Für F-019 das Skript `vergleich.mjs` aus [Nova](../2026-12-17-f019/nova/) mit `nach`, App-Pfad, Ausgabeverzeichnis und Prüfcommit aufrufen. In einer Kopie von `pruefen.py` nur die beiden Bezüge auf den Nachher-Commit und seine App-Prüfsumme austauschen. Die Ordner `vor` und `R07.21` unverändert übernehmen. Anschließend die beiden Tabellen mit `cmp` vergleichen.

Die drei Nova-Texttabellen enthalten abschließende leere Datenfelder und sind verlustfrei gepackt. Im Verzeichnis dieser Rückgabe die Archivprüfung und anschließend Novas Originalprüfung in einer Kopie ausführen.

```bash
sha256sum --quiet -c SHA256SUMS
tmp=$(mktemp -d)
cp -R nova "$tmp/"
cd "$tmp/nova"
gzip -d */text.tsv.gz
sha256sum --quiet -c SHA256SUMS
python3 auswertung.py
```

## K01 und nächste Prüfung

[Separater Kontrolllauf von #479](atlas/workercheck.txt) auf `fefc1bd91a9e16e0b349851e5d2b5b6c13454237` mit 118/118 und 416 Browserausgaben. Die vorhandenen Tests erfassen laut Atlas1-D drei Lücken. Für 08.1 darf eine alte Antwort nach einer neuen Lösung ohne eigenen Versuch nicht wieder erscheinen. 16.2 erfordert bei der Summenauswahl die Summenprüfung. Bei 22.4 und 02.1 ohne eindeutigen Sach- bzw. Tageszeitbezug muss die allgemeine Hilfe greifen. Diese Nacharbeit verbleibt beim Worker.

Erst nach positiver unabhängiger Abnahme durch Atlas1-D für den dann aktuellen Commit von #479 die drei gemeinsamen Prüfdateien auf #478 abgleichen. Beide Rubriken zusammen mit F-019 und F-020, 24 Quests, 74 Fällen, 112 Varianten je Sprache und ausgewiesenen Ausnahmen erneut prüfen. Insbesondere höchstens zwei belegte Beispiele nur in der Hilfe, allgemeine Hilfe bei unsicherer Zuordnung, „In Entwicklung“ und „In development“ in beiden Fällen. Anschließend Gesamtregression, Neubau, CI und Rückgabe an Atlas0-BQ. Kein Merge nach main und keine Bereitstellung.

**Entwurf für den Versionshinweis nach Gesamtprüfung** · Der Übungsstand zeigt die Zahl der offenen Wiederholungen. Passende Aufgaben finden Sie in der Hilfe zum jeweiligen Thema. Hilfe, Handbuch und Versionsnummer bleiben bis zur gemeinsamen Prüfung unverändert.
