# BQ-SYNC-001 · Nacharbeit zu Phase 3

[Auftrag #433](https://github.com/pahlborn/bis-school-app_src/issues/433) · [Befunde aus #431](https://github.com/pahlborn/bis-school-app_src/issues/431#issuecomment-7671963185) · 13. Dezember 2026

Die Gegenproben vergleichen [ce5c64f](https://github.com/pahlborn/bis-school-app_src/commit/ce5c64fdfecead6b7fbb2527548d17b4514781fb) mit [e48616e](https://github.com/pahlborn/bis-school-app_src/commit/e48616ebb26b13893d3e4091b08fe755e1c4215d). Ausschließlich lokale Browser mit synthetischen Konten und simuliertem Speicherdienst. Den endgültigen Commit und die Testzahlen dokumentiert der Rückgabebericht in #433. Die unabhängige Nachprüfung in #431 steht aus.

## A1 · Anzeigename

Nur `localStorage.setItem` für `bq2_personEvents` wurde verweigert. Anschließend wurde die Sperre aufgehoben und ein vollständiger Abgleich ausgeführt. DE und EN-US zeigten jeweils dasselbe Verhalten.

- **Vorher** meldeten Formular und Kopf Erfolg bei null gespeicherten Änderungen. Der Zeitstempel stieg beim Abgleich, die Änderung fehlte weiter. Beim manuellen Speichern desselben Werts entstanden zwei Ereignisse mit unterschiedlichen IDs.
- **Nachher** bleiben die Eingabe, der bisherige Name im Kopf und eine Fehlermeldung in beiden Ansichten erhalten. Solange der Entwurf offen ist, fehlen Zeitbestätigung und Erfolgsansage. Auch ein vollständiger Ladevorgang im Vordergrund verdeckte den Fehler im deutschen Test nicht. Erst nach erneutem Speichern und Rücklesen erfolgt die Bestätigung. Nach dem Neuladen stehen der gewünschte Name und genau ein Ereignis mit der ursprünglichen ID im lokalen Protokoll.

## A2 · Ungesicherte Antwort

In einer Runde wurden nur die beiden Schreibziele `events` und `pendingEvents` des aktiven Kindes gesperrt. Nach der Antwort wurde der Speicher freigegeben, eine synthetische Version vorgemerkt und die Startseite aufgerufen.

- **Vorher** löste der Wechsel aus der Runde sofort die Navigation aus. Nach dem Neustart waren null Antworten und kein Wiederholungshinweis vorhanden.
- **Nachher** wartet die automatische Aktualisierung. Beim simulierten Wechsel der Kindkennung bleibt der Hinweis dem ursprünglichen Kind vorbehalten. Unmittelbar vor dem Klick waren noch null Antworten gespeichert. Erst die erfolgreiche Sicherung gab die Navigation frei. Danach enthielten die beiden Protokolle zusammen genau eine Antwort mit der ursprünglichen ID. Ohne offene Antwort startete die Aktualisierung direkt.

## A3 · Frist und verspätete Rückgabe

Die frühere Prüfung wartete auf das Wiedererscheinen der Taste. Beim zusätzlichen programmgesteuerten Auslösen des bereits entfernten Elements startete auf dem Ausgangsstand ein weiterer Durchlauf. Das ist eine Gegenprobe für einen veralteten Ereignishandler. Während der Wartezeit war keine zweite Taste bedienbar.

Der [überarbeitete Test](../../../tests/bq-sync-status.test.mjs) hält eine echte Abgleichrückgabe zurück und steuert die Browseruhr. Bei 0 und 14.999 ms ist genau ein neuer Lauf aktiv. Auch der alte Handler löst keinen weiteren aus. Bei 15.000 ms erscheint der Fristfehler mit einer neuen Taste. Der zulässige Neuversuch endet erfolgreich. Die anschließend freigegebene alte Rückgabe kann weder einen Prüfwert schreiben noch Zeit, Ansage oder sichtbaren Zustand verändern.

## S1 · Hilfe bei vorübergehendem Dienstausfall

Der lokale Dienst antwortete beim privaten Kindbereich mit HTTP 503. Die größere Trefferfläche gilt ausschließlich für die eigenständige Hilfeaktion im Ladehinweis. Die Bilder zeigen jeweils nur den fokussierten Hinweis.

| Vorher · EN-US, 390 px, 16 px | Nachher · EN-US, 390 px, 16 px |
| --- | --- |
| ![Hilfelink mit sehr niedriger Fokusumrandung](vorher/390-16-en-dark.png) | ![Vergrößerter Hilfelink mit Fokusumrandung](nachher/390-16-en-dark.png) |

Chromium 141.0.7390.37, Playwright 1.56.1, Node 22.24.0, Gerätepixelfaktor 1. Die Schriftgröße wurde an Wurzel und Link nachgemessen. Die Spalten **Fläche** nennen Breite und Höhe aus `getBoundingClientRect()` in CSS-Pixeln. **Treffer** zählt zusammenhängende ganzzahlige Abtastpunkte durch die Mitte auf beiden Achsen mit `elementFromPoint`. Wegen der Rundung kann die Zahl der Punkte von der CSS-Höhe abweichen.

| Fenster | Schrift | Sprache | Modus | Fläche vorher | Treffer vorher | Fläche nachher | Treffer nachher | Bilder |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 390 × 844 | 16 | EN-US | dunkel | 182 × 24,80 | 182 × 26 | 182 × 46 | 182 × 47 | [vorher](vorher/390-16-en-dark.png) · [nachher](nachher/390-16-en-dark.png) |
| 390 × 844 | 16 | EN-US | hell | 182 × 24,80 | 182 × 26 | 182 × 46 | 182 × 47 | [vorher](vorher/390-16-en-light.png) · [nachher](nachher/390-16-en-light.png) |
| 390 × 844 | 16 | DE | dunkel | 196 × 24,80 | 196 × 26 | 196 × 46 | 196 × 47 | [vorher](vorher/390-16-de-dark.png) · [nachher](nachher/390-16-de-dark.png) |
| 390 × 844 | 16 | DE | hell | 196 × 24,80 | 196 × 26 | 196 × 46 | 196 × 47 | [vorher](vorher/390-16-de-light.png) · [nachher](nachher/390-16-de-light.png) |
| 390 × 844 | 24 | EN-US | dunkel | 273 × 37,19 | 273 × 39 | 273 × 46 | 273 × 47 | [vorher](vorher/390-24-en-dark.png) · [nachher](nachher/390-24-en-dark.png) |
| 390 × 844 | 24 | EN-US | hell | 273 × 37,19 | 273 × 39 | 273 × 46 | 273 × 47 | [vorher](vorher/390-24-en-light.png) · [nachher](nachher/390-24-en-light.png) |
| 390 × 844 | 24 | DE | dunkel | 294 × 37,19 | 294 × 39 | 294 × 46 | 294 × 47 | [vorher](vorher/390-24-de-dark.png) · [nachher](nachher/390-24-de-dark.png) |
| 390 × 844 | 24 | DE | hell | 294 × 37,19 | 294 × 39 | 294 × 46 | 294 × 47 | [vorher](vorher/390-24-de-light.png) · [nachher](nachher/390-24-de-light.png) |
| 820 × 1180 | 16 | EN-US | dunkel | 182 × 24,80 | 182 × 26 | 182 × 46 | 182 × 47 | [vorher](vorher/820-16-en-dark.png) · [nachher](nachher/820-16-en-dark.png) |
| 820 × 1180 | 16 | EN-US | hell | 182 × 24,80 | 182 × 26 | 182 × 46 | 182 × 47 | [vorher](vorher/820-16-en-light.png) · [nachher](nachher/820-16-en-light.png) |
| 820 × 1180 | 16 | DE | dunkel | 196 × 24,80 | 196 × 26 | 196 × 46 | 196 × 47 | [vorher](vorher/820-16-de-dark.png) · [nachher](nachher/820-16-de-dark.png) |
| 820 × 1180 | 16 | DE | hell | 196 × 24,80 | 196 × 26 | 196 × 46 | 196 × 47 | [vorher](vorher/820-16-de-light.png) · [nachher](nachher/820-16-de-light.png) |
| 820 × 1180 | 24 | EN-US | dunkel | 273 × 37,19 | 273 × 38 | 273 × 46 | 273 × 47 | [vorher](vorher/820-24-en-dark.png) · [nachher](nachher/820-24-en-dark.png) |
| 820 × 1180 | 24 | EN-US | hell | 273 × 37,19 | 273 × 38 | 273 × 46 | 273 × 47 | [vorher](vorher/820-24-en-light.png) · [nachher](nachher/820-24-en-light.png) |
| 820 × 1180 | 24 | DE | dunkel | 294 × 37,19 | 294 × 38 | 294 × 46 | 294 × 47 | [vorher](vorher/820-24-de-dark.png) · [nachher](nachher/820-24-de-dark.png) |
| 820 × 1180 | 24 | DE | hell | 294 × 37,19 | 294 × 38 | 294 × 46 | 294 × 47 | [vorher](vorher/820-24-de-light.png) · [nachher](nachher/820-24-de-light.png) |

Vorher unterschritten alle 16 Fälle die Mindesthöhe. Nachher trafen in jedem Fall alle 1.936 Punkte eines mittigen 44 × 44-Rasters und vier zusätzliche Punkte nahe den Ecken (jeweils ±21,99 px). Seite, Hinweis und Link hatten keinen horizontalen Überlauf. Die Tastaturprüfung gelang vorher und nachher in allen 16 Fällen. Tab setzte den sichtbaren Fokus auf die Hilfe. Eingabe öffnete die passende Hilfeseite. Nach der Rückkehr folgte der Neuversuch über die Tastatur. Der Fokus wechselte zur laufenden Prüfung und anschließend zum Elternmenü. Die Bestätigungsansage war im DOM vorhanden.

## Wiederholung und Grenzen

Die [neuen Browserprüfungen](../../../tests/bq-sync-nacharbeit.test.mjs) decken A1, A2 und beide Sprachen sowie beide Breiten und Schriftgrößen für S1 im dunklen Modus ab. Die gesonderte Bildmessung verwendete pro Kombination ein neues Browserprofil und zusätzlich den hellen Modus. Der [Quellvergleich](../../../tests/module/nacharbeit-433-guard.test.mjs) prüft die exakte Rückführung der Änderungen auf den Ausgangsstand. Für ältere Vergleiche wird die vollständige Git-Historie benötigt.

```sh
node --test --test-concurrency=2 tests/bq-sync-nacharbeit.test.mjs tests/module/nacharbeit-433-guard.test.mjs
node --test --test-concurrency=2 tests/bq-sync-001.test.mjs tests/bq-sync-002.test.mjs tests/bq-sync-status.test.mjs tests/module/bq-sync*.test.mjs
```

Die Sicherung offener Eingaben greift in der laufenden Sitzung. Ein erzwungenes Neuladen oder Schließen des Browsers vor erfolgreichem Schreiben kann sie verwerfen. Gleichzeitige Namensänderungen auf mehreren Geräten waren kein Teil der Gegenprobe. Der Kindwechsel wurde im Test über Kennung und Speicherbereich simuliert. Physische Geräte, native Hülle, VoiceOver und reale Dienste wurden nicht geprüft.
