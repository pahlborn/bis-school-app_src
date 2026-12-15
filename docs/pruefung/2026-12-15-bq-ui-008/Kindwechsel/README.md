# Lernzielprognose nach schnellem Kindwechsel

15. Dezember 2026 · Atlas1-BQ für Atlas0-BQ · [Befund in #446](https://github.com/pahlborn/bis-school-app_src/issues/446#issuecomment-7731656828) · [Messwerte und Bildprüfsummen](messungen.json) · [Regressionstest](../../../../tests/module/glance-sync.test.mjs)

Beim schnellen Wechsel Mia → Ada → Mia kann der Besuch von Ada noch auf Bestätigung warten. Bis zum Abschluss zeigt „Auf einen Blick“ für Mia die gesicherte Mindestangabe. Bisher blieb diese Karte auch nach der Bestätigung stehen. Jetzt aktualisiert die App die noch offene Karte für den aktuellen Besuch, sobald der Abgleich bestätigt und der Ladehinweis aufgehoben ist. Andere Ansichten und bereits bestätigte Karten bleiben erhalten. Es gibt keinen zusätzlichen Abruf und keinen neuen Timer.

## Was Atlas0-BQ prüfen kann

1. Im Elternbereich ein Kind mit belastbarer Prognose wählen. Direkt zum zweiten Kind und zurück wechseln, während der Abgleich noch läuft.
2. Bis zur Bestätigung darf keine präzise Prognose aus unvollständigen Daten erscheinen. Danach die Seite geöffnet lassen. Die Übungstage und die Prognose müssen ohne Navigation oder Neuladen erscheinen.
3. Den Test bei Verbindungsfehler BQ-3001 wiederholen und „Erneut versuchen“ wählen. Vor Abschluss den Lernziel-Link fokussieren. Anschließend muss Enter das richtige Thema für das gewählte Kind öffnen.
4. Bei einem weiteren Durchlauf vor Bestätigung zur Hilfe oder zum zweiten Kind wechseln. Nach Abschluss muss diese Ansicht erhalten bleiben.

Für den automatisierten Test im Projektverzeichnis mit installierten Abhängigkeiten und Chromium genügt `node --test --test-concurrency=1 tests/module/glance-sync.test.mjs`. Der Test verwendet eine eigene synthetische Familie mit einem Übungstag. Gegen die bisherige App scheitert die Prüfung der Prognose direkt nach dem Abgleich. Der Test prüft auch den zweiten gleichnamigen Themenlink, den erneuten Abgleich, die unveränderte Nachbarkarte und die Wiederholung über den Fehlerhinweis.

## Browservergleich mit drei Übungstagen

Sentinel hat die zuvor ausgelieferten Dateien von [d764393](https://github.com/pahlborn/bis-school-app_src/commit/d76439381d68ff1b1a396d4f3200178e6bd34db6) und den lokalen Build von [5c81d69](https://github.com/pahlborn/bis-school-app_src/commit/5c81d69356284d2f8b903cfd360f4c51b5cee649) mit demselben Ablauf verglichen. Beide verwenden den Versionsstand 0.166.8-beta. Alle Konten waren synthetisch, die verschlüsselte Übertragung lief lokal. Es gab keine Schreibzugriffe auf externe Instanzen.

Mia hatte 34 gültige Antworten an drei Tagen, zuletzt am 14. Dezember. Ada hatte keine Antworten. Während des verzögerten Abgleichs zeigte die Karte für Mia in beiden Fassungen mindestens drei Tage. In allen acht Vergleichen fehlte auf dem bisherigen Stand die Prognose selbst 900 ms nach dem ersten Messpunkt. Mit der Korrektur erschienen **drei von sieben Tagen** und das Lernziel bereits am ersten Messpunkt nach Bestätigung. Für die nächste Stufe muss Mia die nächsten zwei Aufgaben in Time & Numbers auf Klassenniveau im ersten Versuch ohne Hilfe richtig lösen.

| Prüffall | Bisher | Mit Korrektur |
| --- | --- | --- |
| Verzögerter Abgleich | 4/4 veraltet | 4/4 aktuell |
| Unterbrechung und automatischer Wiederanlauf nach BQ-3001 | 4/4 veraltet | 4/4 aktuell |
| Während des Abgleichs zum anderen Kind oder zur Hilfe wechseln | – | 8/8 richtige Ansicht und Rückkehr |
| Schaltfläche „Erneut versuchen“ nach BQ-3001 | – | 4/4 aktuell |
| Regulären Abgleich ohne simuliertes Browserereignis abwarten | – | 1/1 aktuell, Deutsch bei 390 px |

Im Hauptvergleich blieben Kind, Route, Dokument, Idee für zu Hause und logischer Themenfokus erhalten. Die acht Fälle prüften den Link zum jüngsten Erfolg oder den gleichnamigen Link zum Lernziel. Enter führte anschließend jeweils zum richtigen Thema für Mia. Die Aktualisierung erzeugte keinen weiteren Besuch. Es blieb bei je einem `glance_set` pro Kind.

## Aufnahmen nach bestätigtem Abgleich

Die Aufnahmen zeigen die Karte nach weiteren 900 ms. Die beiden Bilder der ersten Zeile stehen zusätzlich direkt unter der Tabelle.

| Sprache und Breite | Abgleich | Bisher | Mit Korrektur |
| --- | --- | --- | --- |
| Deutsch · 390 px | Verzögert | [Vorher](vorher-de-390-clean-confirmed.png) | [Nachher](nachher-de-390-clean-confirmed.png) |
| Deutsch · 1280 px | Verzögert | [Vorher](vorher-de-1280-clean-confirmed.png) | [Nachher](nachher-de-1280-clean-confirmed.png) |
| Englisch · 390 px | Verzögert | [Vorher](vorher-en-390-clean-confirmed.png) | [Nachher](nachher-en-390-clean-confirmed.png) |
| Englisch · 1280 px | Verzögert | [Vorher](vorher-en-1280-clean-confirmed.png) | [Nachher](nachher-en-1280-clean-confirmed.png) |
| Deutsch · 390 px | Nach BQ-3001 | [Vorher](vorher-de-390-offline-confirmed.png) | [Nachher](nachher-de-390-offline-confirmed.png) |
| Deutsch · 1280 px | Nach BQ-3001 | [Vorher](vorher-de-1280-offline-confirmed.png) | [Nachher](nachher-de-1280-offline-confirmed.png) |
| Englisch · 390 px | Nach BQ-3001 | [Vorher](vorher-en-390-offline-confirmed.png) | [Nachher](nachher-en-390-offline-confirmed.png) |
| Englisch · 1280 px | Nach BQ-3001 | [Vorher](vorher-en-1280-offline-confirmed.png) | [Nachher](nachher-en-1280-offline-confirmed.png) |

| Bisher | Mit Korrektur |
| --- | --- |
| ![Die Mindestangabe bleibt stehen](vorher-de-390-clean-confirmed.png) | ![Drei von sieben Tagen und die Prognose für die nächsten zwei Aufgaben](nachher-de-390-clean-confirmed.png) |

## Messverfahren und Grenzen

Chromium 141 über Playwright, de-DE und en-US, 390 × 844 mit Touch und heller Darstellung sowie 1280 × 900 mit dunkler Darstellung. Im Hauptvergleich weckte ein simuliertes `visibilitychange` die reguläre Abgleichroutine. Der Test hielt Antworten mindestens 750 ms zurück. Der erste Messpunkt lag nach bestätigtem Abgleich, geladenen Schriften und zwei Animationsframes. Die Zeitwerte belegen die Messungen und garantieren keine feste Reaktionszeit. Im separaten Timerfall vergingen rund 29,5 Sekunden bis zur Aktualisierung.

Mobil verschob sich beim Statuswechsel die Scrollposition in beiden Fassungen um etwa 50 Pixel. Geprüft wurde der logische Fokus an den Messpunkten. Physische Geräte, weitere Browser und assistive Technik waren nicht Teil dieser Prüfung. Die Messdatei enthält ausgewählte Zustände und die SHA-256-Prüfsummen der Builds, Treiber, vollständigen lokalen Protokolle und verlinkten Aufnahmen. `failed` bezeichnet dort den reproduzierten Fehler auf dem Ausgangsstand.
