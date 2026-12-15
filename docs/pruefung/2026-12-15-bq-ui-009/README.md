# BQ-UI-009 · Integrationsprüfung für Atlas0-BQ

[Auftrag #451](https://github.com/pahlborn/bis-school-app_src/issues/451) · [App-PR #454](https://github.com/pahlborn/bis-school-app_src/pull/454) · [Entwicklung und Seitenzuordnung](../../planung/2026-12-15-bq-ui-009.md) · [Bildvergleich](BILDER.md) · [Gerätematrix](geraete/README.md)

**Prüfstand vom 15. Dezember 2026** · Atlas1-BQ. Ausgangspunkt [d764393](https://github.com/pahlborn/bis-school-app_src/tree/d76439381d68ff1b1a396d4f3200178e6bd34db6), lokaler Bildstand [745b8cc](https://github.com/pahlborn/bis-school-app_src/tree/745b8ccd7c8e48623c788edf8e9d2136b342cad5), App mit nachgeprüften Korrekturen [c5e644a](https://github.com/pahlborn/bis-school-app_src/tree/c5e644a83484f742735822d67c05e4e26013c8b6). Peters freigegebener [Stand 8 E3](https://github.com/pahlborn/bis-school-app_src/blob/7d7666847e64fd4f66c3a56de94ac0d3755602b4/docs/styleguide/stand-8/Big-Quest-Styleguide-8-E3.html) liegt separat in #452. Die unabhängige Abnahme durch Atlas0-BQ steht aus.

## Befunde nach Zuständigkeit

| Prüfung | Umfang und Ergebnis | Nacharbeit und Restpunkte |
| --- | --- | --- |
| [LEXA](LEXA.md) | 28 von 28 Hilfewegen in Deutsch und US-Englisch, beide Sprachfassungen der Dialogprobe. | Gerätefolgen und Passwort-Hinweis korrigiert. Erste Schritte öffnet Kind hinzufügen direkt. Nachprüfung auf c5e644a erfolgreich. |
| [Nova](NOVA.md) | 192 Vorher-Aufnahmen und 456 App-Ansichten den E3-Vorlagen gegenübergestellt. Alle 24 Darstellungsvarianten bestanden. | Zeilenbreiten, Trennlinien, Pfeile, Reihenfolge der Freigaben und die zwei Aktionen der Dateisicherung korrigiert. Die kleinen Überstände im Karteninnenraum sind im Bericht vermerkt. |
| [Argus vor dem Umbau](geraete/README.md) | 12 gezielte vorhandene Prüfungen und vier ergänzende Gegenproben. Zusammen mit den übrigen lokalen Geräte- und Kontoprüfungen liefen 24 vorhandene Tests auf der Basis erfolgreich. | Gemeinsame Kennungen, verbleibende Daten und erneute Absicherung geklärt. Die beobachteten Folgen sind mit E3 vereinbar. |
| [Argus nach dem Umbau](geraete/NACHPRUEFUNG.md) | Zehn Nachprüfungen, 33 abgewiesene Direktaufrufe für ein fremdes Kind, 14 Profilkonfliktfälle. Drei Varianten der verspäteten Passwortantwort. | A1-R1 reproduziert und behoben. Bei Kindwechsel bleiben der neue Wiederherstellungscode und die richtige Sitzung erhalten. Nach Wechsel des Elternkontos sind der frühere Schlüssel und Code dort nicht verfügbar. |
| [Sentinel](SENTINEL.md) | 236 Bedienprüfungen, 72 Fokusprüfungen und 34 Verlaufs- und Fehlerprüfungen bestanden. 18 von 18 lokalen Buildprüfungen. | F1 und F2 behoben. Die bekannte Verzögerung aus #446 bei schnellem Wechsel bleibt separat dokumentiert. |

## Einordnung für die Abnahme

- Die Menü- und Seitendarstellung entspricht E3 in den vermessenen Zuständen. Die App verwendet die tatsächliche Kontoidentität, die echten Anmelde- und Schutzformulare sowie vollständige englische Texte. E3 zeigt bei Teilen der englischen Vorschau weiterhin deutsche Beispiele. Entwurfsschalter und Beispielkonten blieben in der Vorlage.
- Die Bildserie erfasst die Layouts bei 745b8cc. Der Folgestand ergänzt den Direkteinstieg über Erste Schritte und die Wiederherstellung nach einem Wechsel, außerdem entfernt er unerreichbare alte Zweige. Die beiden Sonderwege wurden in der App separat durch LEXA und Argus geprüft. Die 19 vermessenen Ansichten bleiben davon unberührt.
- Die Karten aus #449 zeigen nach Rückkehr in 24 von 24 Varianten die erwarteten drei Übungstage, die Prognose und die sechs jüngsten von acht Bewertungen in korrekter Reihenfolge. Beim sofortigen Kindwechsel nach Anmeldung fehlte die Prognose zunächst in allen sieben Fällen, die mit Max starteten. Der Ausgangsstand zeigte denselben Befund bei zwölf solchen Wechseln. Auch zwei gezielt ausgelöste Wechsel reproduzierten ihn. Die Fallzahlen hängen von der Reihenfolge der Testkonten ab. [PR #453](https://github.com/pahlborn/bis-school-app_src/pull/453) bleibt getrennt. [Kartenbilder](BILDER.md#übersicht-aus-449-und-separates-verhalten-aus-446)
- Geprüft wurde in Chromium 141 unter Linux. Firefox, Safari/WebKit, Edge als eigener Browser, physische Geräte und VoiceOver blieben ungeprüft. Touch und vergrößerte Schrift wurden im Browser simuliert. Sämtliche Schreib-, Sicherheits- und Löschproben nutzten synthetische Konten in isolierten Umgebungen. Keine externen Konten oder Instanzen wurden geändert.

## Kurze Sichtprüfung

1. Im Elternmenü zwischen Profil, Familie und Kind wechseln. Ersten Menüeintrag und Reihenfolge mit der Tastatur kontrollieren. Ohne Kind darf kein erfundener Kinderbereich erscheinen.
2. Eigenen Anzeigenamen leer lassen und den Benutzernamen prüfen. Unter Sicherheit den einzigen kombinierten Passwortweg sowie die Gerätehinweise und Kontogruppen lesen.
3. Über Familienmitglieder Mia und Max öffnen. Beim Wechsel in Profil, Freigaben und Sicherung Titel, Aktionen und Rückweg vergleichen.
4. Eine Löschabfrage nur im synthetischen Testkonto vorbereiten. Kind wechseln oder vorab exportieren und zurückkehren. Die Bestätigung muss erneut eingegeben werden.
5. In beiden Sprachen Hilfe und Kalender öffnen. Bei 390 px mit 24 px Schrift auf Zeilenumbrüche, sichtbare Hinweise und Fokus achten. Die Karten nach dem Wechsel gesondert mit #453 abgleichen.

## Ausführung

Der [vollständige GitHub-Lauf](https://github.com/pahlborn/bis-school-app_src/pull/454/checks) prüft den jeweiligen PR-Stand in sechs Gruppen des regulären Testbefehls, mit Build und den beiden Bildprüfungen Teil 3 und C20. Die abschließende Zahl der Prüfungen und die Links der Läufe werden im [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/451) dem konkreten Commit zugeordnet. Die gezielten Prüfungen laufen mit Node 22 und installiertem Playwright Chromium aus dem Stammverzeichnis des Projekts.

```bash
node --test --test-concurrency=1 tests/module/settings-e3.test.mjs tests/module/settings-guard.test.mjs tests/module/glance-guard.test.mjs
node --test --test-concurrency=1 docs/pruefung/2026-12-15-bq-ui-009/geraete/{areas,browser}.mjs
npm test
```

[Messwerte](messungen.json) · [Vergleich mit der Vorlage](vergleich.json) · [SHA-256 aller Aufnahmen](bilder.tsv) · [Bildindex](BILDER.md)
