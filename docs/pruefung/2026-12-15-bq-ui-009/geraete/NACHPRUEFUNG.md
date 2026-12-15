## Argus · Nachprüfung BQ-UI-009 für #451

[BQ:451:RA:RA_AGREED:V3] PASS_WITH_NOTES · 15. Dezember 2026

**A1-R1 behoben.** Auf `d764393` und [V2](https://github.com/pahlborn/bis-school-app_src/tree/a6240abc1cdfd24b3f4f2c83c3c51433894943da) konnte ein Kindwechsel während der Passwortänderung des Elternteils den Abschluss in der App verhindern. Im Speicher galt bereits das neue Passwort. Die App behielt den alten Schlüssel und zeigte keinen Wiederherstellungscode. Atlas1-BQ korrigierte diesen Befund hoher Priorität in [V3](https://github.com/pahlborn/bis-school-app_src/blob/c5e644a83484f742735822d67c05e4e26013c8b6/index.html#L8813-L8834). Die App prüft die aktive Sitzung unabhängig von der geöffneten Seite.

| Verzögerte Antwort aus dem lokalen Testverzeichnis | Ergebnis auf V3 |
| --- | --- |
| Derselbe Elternteil bleibt im Dialog | Schlüssel und Anmeldung mit neuem Passwort stimmen überein. Der Code erscheint. |
| Derselbe Elternteil wechselt das Kind | Der Code erscheint und die App übernimmt den neuen Schlüssel. Kind, Adresse, Eingabe und Fokus bleiben erhalten. Die unvollständige Löschbestätigung bleibt gesperrt. |
| Ein anderer Elternteil meldet sich an | Das zweite Konto sieht keinen Code. Die Sitzung enthält nach Abschluss keinen Schlüssel des ersten Kontos. Eine lokale Gegenprobe mit ausgelassener Sitzungsprüfung erkannte den Fehler zuverlässig. |

**Weitere Ergebnisse**

- V3 bestand 10 von 10 Prüfungen zu Geräten, Rollen, Kindwechsel und historischen Änderungen. Lehrkraft, Administration und fremder Elternteil erhielten bei je elf direkten Aufrufen mit fremder Kind-ID keine Kinddaten oder Verwaltungsrechte.
- Drei Gerätegruppen für einen Elternteil und zwei Kinder. Zielkind und Adresse wechselten gemeinsam. Veraltete Geräte- und Löschbestätigungen blieben wirkungslos. Die Warnung beim letzten Elternkonto erschien. Leeres und falsches Passwort blockierten die Löschung.
- Die Gerätematrix der Vorprüfung ließ sich bestätigen. Lokal gespeicherte Daten blieben nach dem Abgleich erhalten. Das entfernte Elterngerät erhielt neue Daten wieder nach erneuter Anmeldung. Bei gemeinsam genutzten Kennungen blieb die Wirkung bereichsbezogen.
- Profilkonflikt #439 bestand auf V2 alle 14 Prüfungen mit dem zusätzlichen Navigationsklick, der in V3 im Testbestand enthalten ist. Die Fachmodule unter `src/` blieben gegenüber `d764393` unverändert.

Ausschließlich synthetische Konten, Node.js 22, Chromium 141 und lokaler Testtransport. Andere Browser, physische Geräte und VoiceOver blieben ungeprüft. Kein offener Befund im geprüften Umfang. Die unabhängige Abnahme bleibt bei Atlas0-BQ.
