# [BQ:451:QA:QA_REPORT:V4] · Sentinel · PASS_WITH_LIMITS

## Prüfgegenstand und Urteil

GitHub #451, BQ-UI-009, Auftrag vom 15.12.2026. Die UI-Bedienprüfung des Stands `745b8ccd7c8e48623c788edf8e9d2136b342cad5` ist erfolgreich. Das Urteil betrifft die E3-Umsetzung im Elternbereich. Die beim schnellen Kindwechsel bekannte Verzögerung von #446 ist weiterhin getrennt zu behandeln. Dies ist kein Nachweis für die Korrektur aus #453.

Geprüft wurde ein lokaler TEST-Bau 0.166.8-beta mit SHA-256 `5a9b919a1dab97845e9523c0b53b90149ee55af6a0fe46c1877b43352b23016a`. Vergleich mit [Ausgangszustand](BILDER.md) `d76439381d68ff1b1a396d4f3200178e6bd34db6` und [Styleguide 8 E3](https://github.com/pahlborn/bis-school-app_src/blob/7d7666847e64fd4f66c3a56de94ac0d3755602b4/docs/styleguide/stand-8/Big-Quest-Styleguide-8-E3.html). Umgebung vom 15.12.2026 laut Rechneruhr in UTC, Chromium 141.0.7390.37, Playwright 1.56.1, Node v22.24.0.

## Prüfergebnisse

| Prüfpunkt | Lauf | Ergebnis | Beobachtung |
| --- | --- | --- | --- |
| Menü und Seiten 21, 7, 6, 8, 10 und 11 | after | passed | 24/24 Konfigurationen, je 19 Ansichten. Startfokus auf Mein Profil oder der Überschrift. Rückwege der E3-Links stimmen. |
| Lokalisierung, Darstellung und Skalierung | after | passed | 456 Bilder mit verifizierter Prüfsumme. Kein horizontaler Seitenüberlauf und keine abgeschnittenen Bezeichnungen. Statusinfo ragt 6 px in sichtbaren Innenabstand. In EN-US unter 390 px Breite bei 24 px Schrift ragt die Pisolala-Zeile 4 px in sichtbaren Abstand. |
| Übersicht und Bewertungen #449 | after, cards | passed | In 24/24 Fällen nach Schließen der Hilfe korrekte Prognose, drei Übungstage, sechs jüngste Bewertungen in richtiger Reihenfolge und acht gespeicherte Bewertungen. Zwei zusätzliche Paare zeigen die Übersicht und die Bewertungen unmittelbar nach dem Wechsel und nach Rückkehr. |
| Namen und Konflikte #439 | behavior, keep/use | passed | Beide Entscheidungen bei fehlendem Anzeigenamen, simuliertem Schreibfehler und Änderung auf zweitem Browser. Identische Ereignisse und Namen auf beiden Seiten nach neuem Laden. |
| Lehrer und Administration | behavior, roles | passed | Eigene Angaben erreichbar. Je acht direkte Fremdkind-Links und Menü geprüft. Keine unzulässigen Familienaktionen. |
| Tastatur, Kindtrennung, Export | behavior, paths | passed | Menü und Auswahl mit Tab, Escape und Enter. Wechsel mit aktivierter Löschung, offener Passwortfrage und verzögertem Export. Rückwege und acht alte Links. |
| Fehler und Wiederaufnahme | behavior, actions | passed | Falsches Kennwort, Warnung für das letzte Elternkonto, Gerätehinweise, Koppeln, vergebener Benutzername und Einladung einschließlich Rücknahme. |
| Verlauf und Offlinefall F2 | history | passed | Sichere Rückkehr nach Kindwechsel, keine bestätigungsbereite Löschung, unbekanntes Ziel ohne Kontozugriff. Fokus bei unbekanntem Ziel auf dem Hinweis und im Offlinefall auf der Fehlermeldung. Nach erneuter Verbindung korrekter Export und Fokus auf dem Auslöser. |
| Tastaturfokus nach Rückkehr F1 | keyboard | passed | 18/18 Kontodialoge kehren zum Auslöser zurück. 72/72 Prüfungen mit Shift+Tab, Rückkehr und Vorwärtsnavigation bestanden. |

## Hinweise zu Zwischenständen

- F1 im ersten Lauf trat beim Schließen von neun Dialogen in beiden Sprachen auf. BODY erhielt den Fokus. F2 im Folgelauf betraf einen unverfügbaren Kind-Direktlink. Beide Befunde sind in dieser Fassung korrigiert und gezielt nachgeprüft.
- Der Vorlauf V3 war von einer zwischenzeitlich ersetzten App-Fassung, Anmeldezeitüberschreitungen und einer ungültigen Annahme über das letzte Tabulatorziel betroffen. Die Anmeldefrist für den Wechsel vom Loginbildschirm auf die Übersicht betrug in V4 45 Sekunden. Vorwärtsnavigation nach dem letzten Tabulatorziel berücksichtigt nun die Browserleiste. Die Prüfung kontrolliert zusätzlich Shift+Tab, die Rückkehr zum Auslöser und die Fortsetzung am Anfang des Dokuments. Die Vierergruppe aus Kontolöschung, Kinderpasswort, Kinderlöschung und Export liegt in beiden Sprachprofilen am Ende der Tabulatorfolge. Der angepasste Treiber prüft die tatsächliche Position vor dem Tabulatorschritt.
- Der [Vorherlauf](messungen.json) zeigt eine bekannte Verzögerung aus #446 bei einem sofortigen Wechsel von Max zu Mia direkt nach Anmeldung. Bei V4 war Max in 7 von 24 Konfigurationen zuerst gewählt. Insgesamt fehlte bei 7 von 24 Messungen unmittelbar nach der Auswahl von Mia zunächst die Prognose. In den zwei gesondert ausgelösten Max→Mia-Wechseln fehlte sie zunächst 2-mal. Nach der Rückkehr zur Übersicht waren alle Angaben korrekt. Die sechs jüngsten Bewertungen waren auch in den gesonderten Wechselproben korrekt. Die Bearbeitung dieses Altbefunds liegt außerhalb des Änderungsumfangs #451.

## Durchführung

| Treiber | UTC | Dauer in ms | Läufe | Messungen | Exit |
| --- | --- | --- | --- | --- | --- |
| [after](messungen.json) | 14:26:55.560–14:37:31.651 | 636091 | 24 | 456 | 0 |
| [behavior](messungen.json) | 14:29:42.253–14:35:32.768 | 350515 | 10 | 236 | 0 |
| [history](messungen.json) | 14:28:33.923–14:29:40.171 | 66248 | 2 | 34 | 0 |
| [keyboard](messungen.json) | 14:26:57.001–14:28:14.954 | 77953 | 2 | 72 | 0 |
| [cards](messungen.json) | 14:35:34.223–14:35:57.740 | 23517 | 2 | 4 | 0 |

Der lokale TEST-Bau bestand 18/18 Prüfungen. Isolierter, sauberer Git-Arbeitsbaum, eigene synthetische Familie je Fall und reguläre Anmeldung über die gebaute Oberfläche. Die App-Dateien kamen aus dem Speicher. Die abgefangenen Kontoanfragen gingen ausschließlich an einen Nachbau auf 127.0.0.1. Die Bildmatrix verwendete DE und EN-US, 390 × 844 und 820 × 1180 mit Touch sowie 1280 × 900 mit Maus, hell und dunkel, Grundschrift 16 und 24 px per CSS mit Überprüfung der tatsächlichen Größe. Die Interaktionsläufe verwendeten DE bei 390 px mit 24 px heller Darstellung und EN-US bei 1280 px mit 16 px dunkler Darstellung. Die Kartennachweise verwendeten 16 px.

[Prüfergebnisse und Fälle](messungen.json) · [Bildverzeichnis](BILDER.md) · [SHA-256 aller 456 Matrixbilder und acht Kartenbilder sowie der Vergleichsaufnahmen](bilder.tsv)

Physische Geräte, Firefox, WebKit und VoiceOver wurden nicht geprüft. Die [Gerätematrix](geraete/README.md) und die [Nachprüfung von Argus](geraete/NACHPRUEFUNG.md) ergänzen die Bedienprüfung. Die Folgestände mit dem zusätzlichen Hilfeweg und der verspäteten Passwortantwort sind im [Gesamtbericht](README.md) getrennt ausgewiesen.
