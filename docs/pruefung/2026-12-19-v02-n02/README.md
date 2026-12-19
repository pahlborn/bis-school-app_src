# V02-N02 · Zwei Zeitangaben beim Abgleich

![Vergleich des Elternkopfs, links V02-N01 und rechts V02-N02](Vergleich.png)

**Empfehlung für Peter.** Den Beginn des letzten belegten Versuchs zuerst zeigen und sein Ergebnis benennen. Eine Bestätigung aus einem früheren Lauf steht in der zweiten Zeile mit „Zuvor“. So bleiben beide Ereignisse auch bei identischer Anzeigeminute erkennbar. Zahl und Hilfe zu den berechtigten Zurückweisungen bleiben beim gemeinsamen Hinweis.

[Bedienbare Entscheidungskopie R07.30](R07.30-V02-N02.html#seite-19?v02=1) · [Register](REGISTER.md) · [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7863179654)

Die HTML-Datei herunterladen und öffnen. In Kapitel 19 Nr. 5 steht der weitergeführte Bildvergleich. Nr. 12 verweist zurück. Der Abschnitt „Zeitangaben ausprobieren“ zeigt die Gegenproben. Darunter bleibt die Bedienprobe aus N01 als Referenz für ↻, das Fragezeichen und ⓘ verfügbar.
Die vier Gegenbilder zum einzelnen bestätigten Lauf sind als [DE 390](de-success_last-390-vergleich.png), [DE 320](de-success_last-320-vergleich.png), [US 390](en-success_last-390-vergleich.png) und [US 320](en-success_last-320-vergleich.png) verfügbar.

## Beleg am Programmablauf

Im DE-Messfall bestätigt Folge 4 den Abgleich um **19:44:24.506 UTC**. Folge 5 beginnt um **19:44:24.862 UTC** und endet als unvollständig mit einem nicht entschlüsselbaren Eintrag. Der Abstand von **356 ms** liegt zwischen Bestätigung und Beginn des Folgeversuchs. Der Versuchsbeginn liefert keine Uhrzeit des späteren Fehlers. Im US-Lauf beträgt derselbe Abstand **410 ms**, auch dort innerhalb einer Anzeigeminute. [Messfall](../2026-12-18-v02-n01/nB/deboth.json) · [Zeitfolge beider Sprachen](Zeitbezug.log)

- **Versuch** · `kontoStatus.versuch` wird unmittelbar vor `anmAbgleich` pro innerem Durchlauf erfasst. Eine äußere Operation kann mehrere Durchläufe umfassen. [Beginn](https://github.com/pahlborn/bis-school-app_src/blob/f12f53c5f8c950f94196edbdff2444e2b3e5b872/index.html#L9159-L9174)
- **Bestätigung** · `kontoStatus.letzter` wird am Ende einer bestätigten Operation für den aktiven Kontext erfasst. Dafür müssen die Pflichtbereiche vollständig bestätigt sein. Eine aktuelle Zurückweisung in einem Pflichtbereich verhindert den bestätigten Abschluss. [Ergebnis](https://github.com/pahlborn/bis-school-app_src/blob/f12f53c5f8c950f94196edbdff2444e2b3e5b872/index.html#L9199-L9236) · [Pflichtbereiche](https://github.com/pahlborn/bis-school-app_src/blob/f12f53c5f8c950f94196edbdff2444e2b3e5b872/src/module/anmeldung.mjs#L517-L550)
- **Gültigkeit** · Beim Kontextwechsel wird die Bestätigung geleert. Der bisherige Versuchswert kann als Grundlage für die Zeitplanung fortbestehen. Außerdem kann der Zugang scheitern, bevor ein Versuch gestartet wurde. Für die spätere Umsetzung müssen Versuch, Ergebnis und aktiver Kontext belegbar zusammengehören. Die beiden Zahlen allein reichen dafür nicht. [Kontext und Zugang](https://github.com/pahlborn/bis-school-app_src/blob/f12f53c5f8c950f94196edbdff2444e2b3e5b872/index.html#L9098-L9123)

## Gegenproben

| Fall | Regel für den Entwurf |
|---|---|
| Neuer Versuch endet unvollständig, frühere Bestätigung belegt | Zwei Zeilen. Beginn des letzten Versuchs mit Ergebnis, darunter die frühere Bestätigungszeit. Hinweis zur möglichen veralteten Anzeige und berechtigte Zahl bleiben sichtbar. |
| Beide Uhrzeiten fallen in dieselbe Minute | „Zuvor“ / “Previous successful sync” macht die Reihenfolge deutlich. Die Oberfläche bleibt bei Minuten. |
| Tageswechsel in der lokalen Zeitzone | In beiden Zeitzeilen das jeweilige lokale Datum und die Uhrzeit nennen. DE mit 24-Stunden-Uhr, US mit AM/PM. |
| Aktueller Lauf bestätigt | Eine Zeile für den aktuellen Versuch samt Ergebnis. Die Bestätigung dieses Laufs erzeugt keine zweite Erfolgsmeldung. |
| Laufender Neuversuch | „Läuft“ am belegten Versuchsbeginn. Frühere Bestätigung bleibt als solche erkennbar. Die vorhandene berechtigte Zurückweisung bleibt bis zum Folgebericht sichtbar. |
| Fehlender oder nicht zuordenbarer Versuchsbeginn | Zustandsaussage ohne Versuchszeit. Eine separat belegte letzte Bestätigung darf als letzte Bestätigung erscheinen. „Zuvor“ setzt eine belegte Folge voraus. |
| Kein bestätigter Abgleich vorhanden | Nur der belegte Versuch oder der Zustand ohne Uhrzeit. |
| Abweichende Uhr oder unklare Zuordnung | Zeitvergleich liefert keinen sicheren Ablauf. Im Zweifel die ungesicherte Zeit weglassen. |

Zeitangaben zur Zurückweisung, Sperrfrist und tatsächlichen Datenaktualität haben weiterhin ihren eigenen Zweck. Der Entwurf setzt die in N01 geprüfte gemeinsame Anzeige voraus. Bei einem aktuellen Fehler bleibt die Detailhilfe erreichbar. Ausblenden entfernt die Meldung aus dem Kopf und bestätigt keinen Abgleich. Bei nötiger Anmeldung oder Wartefrist bleibt die bisherige Zugangsbeschränkung wirksam.

**Prüfgrenze.** Der Bildvergleich verwendet synthetische Elternprofile aus der bestehenden lokalen Probe. Tageswechsel und fehlende Zeit sind im Entscheidungsmuster simuliert. Die Uhrzeitlogik ist zur gestalterischen Entscheidung dargestellt. Vor Umsetzung muss die Zuordnung über Konto-, Lauf- und Zustandswechsel geprüft werden.
