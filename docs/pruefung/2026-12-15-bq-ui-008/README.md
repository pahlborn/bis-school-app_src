# BQ-UI-008 · Die beiden Elternkarten prüfen

15. Dezember 2026 · Atlas1-BQ für die unabhängige Abnahme durch Atlas0-BQ

[Auftrag #446](https://github.com/pahlborn/bis-school-app_src/issues/446) · [Nachtrag zu den Inhaltsbewertungen](https://github.com/pahlborn/bis-school-app_src/issues/446#issuecomment-7724284941) · [Änderungsvermerk und Belegquellen](../../planung/2026-12-15-bq-ui-008.md) · [Alle 80 Bilder](Bilder.md) · [Nachprüfung zum Kindwechsel](Kindwechsel/README.md)

| Ausgangslage | Nachtrag im eigenen Commit | Integrierte App und Tests |
| --- | --- | --- |
| [9f874e8](https://github.com/pahlborn/bis-school-app_src/commit/9f874e806b111b8c13f437592e08d940b7363095) | [b99e5a4](https://github.com/pahlborn/bis-school-app_src/commit/b99e5a4f5003aa3b66166298809d88b7fa41db4c) | [f09e0d2](https://github.com/pahlborn/bis-school-app_src/commit/f09e0d2e08ea24f47ed47efd86e2ea5f71f70082) |

Die beiden Bildreihen und der Rotationstest stammen vom Schlussstand [f09e0d2](https://github.com/pahlborn/bis-school-app_src/commit/f09e0d2e08ea24f47ed47efd86e2ea5f71f70082). Die weiteren Messdateien beziehen sich auf [0cf781c](https://github.com/pahlborn/bis-school-app_src/commit/0cf781c5f47733455abc403e79fb44f13a6e7bef). Die einzige nachfolgende App-Änderung ist die englische Frage nach der häufigeren Farbe im zweiten Diagrammtipp.

Der Schlussstand bezieht den Nachtrag und die Nacharbeiten aus der ersten Gesamtsuite ein. Die exakten Modulvergleiche decken nun auch das Inhaltsfeedback ab. Der Zugriff auf ältere Versuche erfolgt über den vorhandenen Ereignisleser. Sieben Ideen wurden auf höchstens 24 Wörter gekürzt. Die übrigen Texte der historischen Hilfen bleiben gegen die bisherigen Referenzen geprüft. Die verbindlichen Summen der gezielten und vollständigen Testläufe stehen im [PR #449](https://github.com/pahlborn/bis-school-app_src/pull/449) und in der Rückgabe zu #446.

## Kurze Sichtprüfung

1. [Mobil, Deutsch](blick/nachher/390-16-de-light.png) · Bei Mia drei Übungstage und den 14. Dezember prüfen. Unter der Aktivität folgen datierte Aussagen und erreichbare Themenlinks.
2. [Desktop, Englisch](blick/nachher/1280-16-en-dark.png) · Die beiden Aktivitätsangaben stehen nebeneinander. Die Prognose benennt Time & Numbers und zwei richtige Antworten auf Klassenniveau beim ersten Versuch ohne Hilfe. Sie verspricht keinen Abschluss des gesamten Lernziels.
3. [Große Schrift, Deutsch](blick/nachher/390-24-de-light.png) · Professor ist erhalten. Die Tabelle zu Legend zeigt 5 von 18, 3 von 5 und 0 von 5. Alle Stufen sind ausgeschrieben. Ganz unten steht die Idee für zu Hause.
4. [Leere Karte](bewertungen/nachher/390-16-de-light-0.png) und [acht gespeicherte Bewertungen](bewertungen/nachher/390-16-de-light-8.png) vergleichen. Erst bei sichtbaren Bewertungen steht der Hinweis unter der Überschrift. Die jüngsten sechs erscheinen gemeinsam und ohne Witzsperrtext.
5. [Englische Bewertungskarte](bewertungen/nachher/1280-16-en-light-6.png) · Einen älteren Witz umwerten, den aktuellen Daumen wiederholen und die Karte erneut öffnen. Der Witz steht einmal oben. Ein späterer Wechsel zu 👍 hebt die Ablehnung auf. Die normale Wiederholungsregel für gesehene Witze bleibt erhalten.

## Ausgeführte Prüfungen

**139 reguläre Browserfälle bestanden.** Die 72 Themenwege sind in den 24 Übersichtsfällen enthalten. Vorherbilder und die gesonderte Negativprobe zählen nicht als bestandene Nachherfälle. Die Zahlen werden nicht zur Node-Suite addiert.

| Untersuchung durch Sentinel | Bestanden | Messung |
| --- | ---: | --- |
| „Auf einen Blick“ in DE und EN-US, 390/820/1280 px, 16/24 px, hell/dunkel | 24/24 | [Vorher](blick/vorher/audit.json) · [Nachher](blick/nachher/audit.json) |
| Erstbesuch, Tagesgrenzen, Erfolge, Hilfe, Rollen, Kindwechsel, Titel, Prognosen | 44/44 | [Grenzfälle](messungen/grenzen.json) |
| Ereignisprotokoll, echte und markierte Blattwerte, Rücksicherung und Sperren | 9/9 | [Ereignisse](messungen/ereignisse.json) |
| 27 Ideen und Münzbeispiel ohne Namen, je DE und EN-US in Karte und Hilfe | 28/28 | [Rotation](messungen/ideen.json) · [Wortzahlen](messungen/wortzahlen.json) |
| Berlin und Los Angeles, lokale Mitternacht, Tab-Reihenfolge und zugängliche Struktur | 5/5 | [Kalender und Bedienung](messungen/kalender.json) |
| Nachtrag mit 0/1/6/8 Bewertungen in DE und EN-US, 390/1280 px | 16/16 | [Vorher](bewertungen/vorher/audit.json) · [Nachher](bewertungen/nachher/audit.json) |
| Gleiche Blatt- und App-Werte nach 198/199/200 Antworten, Rollen und deaktivierte Inhalte | 11/11 | [Integration](messungen/integration.json) |
| Wechsel außerhalb der sechs, wiederholter Daumen, Umkehr und erneutes Öffnen je Sprache | 2/2 | [Bewertungsfolgen](messungen/umwertungen.json) |

**LEXA** prüfte 25 Themenbeschreibungen, 27 Anregungen und 256 Varianten der Lernzieltexte. Für den Nachtrag wurden 32 Elternvarianten sowie 96 Ausgaben der Kinderansicht geprüft. Der bestehende Kindertext einschließlich „Thanks!“ blieb in beiden Sprachfassungen erhalten.

**Nova** verglich insbesondere die Umbrüche bei 24 px. Der kürzere Tabellenkopf, die zusammengehörigen Stufenbezeichnungen und die unterstrichenen Themenlinks ohne abgesetzte Pfeile wurden nachgeprüft. Sie sichtete alle 16 Nachherbilder des Nachtrags und acht zugehörige Vorherbilder.

**Argus** prüfte die Datenpfade in beiden Bauarten, 16 Rollen- und Kindwechselproben und 136 synthetische Stimmen zu elf Inhalten. Lokaler Stand, doppelt und rückwärts eingespielte Ereignisse und die Fortsetzung ab einem gespeicherten Zwischenstand ergaben dieselbe Reihenfolge. Die 25 gezielten Tests seiner Prüfung sind eine Teilmenge der integrierten Prüfungen.

**Atlas1-BQ** prüfte die gemeinsame Integration. Der Test [ratings.test.mjs](../../../tests/module/ratings.test.mjs) überträgt zusätzlich über den isolierten Kontentransport acht Bewertungen vom synthetischen Kinderkonto zur Elternansicht, ändert einen älteren Witz in beide Richtungen und lädt neu. Alle acht Stimmen bleiben gespeichert. [glance.test.mjs](../../../tests/module/glance.test.mjs) prüft Datumsgrenzen, Datenherkunft, Kindtrennung, Ziele, Titel und Rotation dauerhaft.

## Reproduktion

Die Messung verwendet Node 22.24.0, Playwright 1.56.1 und Chromium 141.0.7390.37 mit synthetischen Konten und lokalem Testserver. Im Beispiel ist `$basis` ein sauberer Checkout von `9f874e8` und `$app` ein sauberer Checkout von `f09e0d2`. Die Repository-Abhängigkeiten und Chromium müssen für beide verfügbar sein. Die Skripte schreiben neben ihre eigene Datei, deshalb zuerst an einen freien Ort kopieren.

```bash
proof=$(mktemp -d)
cp docs/pruefung/2026-12-15-bq-ui-008/{matrix,feedback}.mjs "$proof/"
node "$proof/matrix.mjs" "$basis" "$(git -C "$basis" rev-parse HEAD)" before alt
node "$proof/matrix.mjs" "$app" "$(git -C "$app" rev-parse HEAD)" after neu
node "$proof/feedback.mjs" "$basis" "$(git -C "$basis" rev-parse HEAD)" before stimmen-alt
node "$proof/feedback.mjs" "$app" "$(git -C "$app" rev-parse HEAD)" after stimmen-neu
```

Die Vorherläufe prüfen denselben neuen Sollzustand. Sie dokumentieren erwartete Abweichungen mit Exitcode 1. Beide Nachherläufe endeten mit Exitcode 0. Die jeweilige `audit.json` enthält den Quellstand, die SHA-256-Werte des Treibers und der App, die Fälle und die Bildprüfsummen. Der Ausgangsstand und die Nachherbilder zeigen denselben synthetischen Datenbestand.

Die gezielte Suite läuft im Repository mit Bash und Node 22.

```bash
node --test --test-concurrency=1 \
  tests/module/{glance,glance-guard,stand7-guard,wissen-ohne-tage,ratings,inhaltsfeedback,adventgeschichte,rahmen,eltern-styleguide-teil1-guard,eltern-styleguide-teil2-guard}.test.mjs \
  tests/{inhalte,elternbereich-e2,eltern-styleguide-teil3,paket-s-teil3-schritt1,eltern-styleguide-teil1,styleguide-ui-korrektur,elternansicht,elternbereich-e3,elternbereich-f6,elternbereich-d4,auftrag2-bestaetigt,sohelfen,lieferung6,stand7-a,stand7-b,stand7-c,ui-korrektur-erhalt,paket3-nachbesserung-modern,titel}.test.mjs
```

Für die Gesamtsuite wurde die vollständige Testauswahl aus `package.json` mit drei parallelen Testdateien ausgeführt. Die Testdateien und Testfälle wurden nicht gefiltert. Die [Quellprüfung](../../../tests/module/glance-guard.test.mjs) stellt bytegenau die beiden geänderten Produktdateien von `9f874e8` wieder her und prüft auf unerlaubte Änderungen. Die historischen Stand-7-Dateien bleiben unverändert.

## Gesonderte Befunde und Prüfgrenzen

- Alle 72 Themenwege hatten sichtbaren Tastaturfokus. Enter öffnete das richtige Thema. Zurück zeigte jeweils denselben Kartentext. Wie vor der Änderung kehrte der Fokus nach Browser-Zurück in 0 von 72 Fällen automatisch zum Ursprungslink zurück.
- In einer [künstlichen Negativprobe](messungen/negativprobe.json) fehlte nach Übertragung einer Ereignisprojektion ohne Rohdaten das einzige Herkunftsmerkmal. Der [Vergleich](messungen/projektion.json) belegt die identischen Werte nach Verdrängung. Die regulären Blattwege und das vollständige Ereignisprotokoll bestanden die getrennten Prüfungen.
- Bei alten Bewertungen fehlen frühere Änderungszeitpunkte. Eine alte, per Wiederherstellung vereinigte Ablehnung kann neben einer übernommenen positiven Bewertung bestehen. Der [Änderungsvermerk](../../planung/2026-12-15-bq-ui-008.md) erläutert beide Grenzen.
- Die Prüfungen verwendeten Chromium, Tastatur und zugängliche Struktur. Physische Geräte, andere Browser und ein echter Screenreader wurden nicht geprüft. Keine echten Kinderdaten, keine Instanzänderung, kein Merge und keine Veröffentlichung.
