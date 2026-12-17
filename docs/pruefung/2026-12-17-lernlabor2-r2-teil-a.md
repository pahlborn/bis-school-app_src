erledigt: R2 Teil A ist umgesetzt und im vollständigen begrenzten Chromium-Mauslauf lokal bestanden.<br>
als Nächstes: Externer Claude prüft gegen PR470 nach; anschließend kann Peter den Papiertest planen. Teil B darf nach dieser Lieferung beginnen.<br>
brauche von dir: Kein Merge-Ja jetzt nötig; den veröffentlichten A-Prüfauftrag an Claude weitergeben, da hier kein direkter Startkanal besteht.

[Originalauftrag R2V1](../konzept/auftrag-lernlabor2-nacharbeit-r2.md) · [PR468](https://github.com/pahlborn/bis-school-app_src/pull/468) · [Lauf-/Bildindex](../prototypen/lernlabor2/belege-r2-teil-a/README.md).54Kontexte,152leereUI-Prüfungen,124Bilder. Die geforderten acht Beispielbilder sind tatsächlich angesehen.

| Punkt | Vorher | Nachher | Bild-/Laufnachweis |
|---|---|---|
|A1|Nur Roh-Seeds verschieden; Minuten, Waagenabstand, Venn-Muster oder Legende verrieten den eigenen Schritt.|Stunde und Minuten verschieden; vor/nach und Tageszeit bleiben. Waagenabstand/-ort/-Masse verschieden. Vennkarten disjunkt und jede Region verschieden. Andere Diagrammlegende.|[Acht Bilder und Lauf](../prototypen/lernlabor2/belege-r2-teil-a/README.md)|
|A2|Im neuen Geldbeispiel erschien eine15-Cent-Münze.|Nur1/2/5/10/20/50; zwei verschiedene wertgleiche Reihen.35Cent als20+10+5 und10+10+10+5.|[Geldbilder](../prototypen/lernlabor2/belege-r2-teil-a/README.md#geforderte-acht-bilder-de-1280-px)|
|A3|NUM-Tipp gab die Null fast vor; Graph-Tipp las den gesuchten Wert vor.|NUM fragt nach gehörten Zehnern; Graph fragt nach Legende beziehungsweise Skalenabstand. DE/EN gleichwertig.|[Aktueller UI-Lauf](../prototypen/lernlabor2/belege-r2-teil-a/lauf-20261217T114842864Z/pruefergebnis.json)|
|A4|Unklare Venn-Regel, fremder Balkenhinweis, fehlendes Erklärfeld und unterschiedliche Knopfwörter.|Regeln ausdrücklich benannt; Balkentext nur im Balkenweg; richtige Uhr ohne Erklärsatz; gleiche COMPENSATE-Knopfnamen.|[Autorenbeleg](../prototypen/lernlabor2/R2A-autoren-lauf.json), [unabhängige Probe](../prototypen/lernlabor2/belege-r2-teil-a/sentinel-27f19d6/QA_REPORT.md)|

Nicht ausgeführt:

- iPad, Touch (auch keine neue Touch-Emulation), Safari, Kind/Papiertest, tatsächliches Drucken und Lernwirkung. Geräte-/Touchurteile nur mit Peters Rückmeldung.
- Externe Claude-Nachprüfung am neuen Stand; Auftragsablage ist kein Startnachweis.
- Vollständige neue UI-Prüfung aller übrigen Aufgabenarten oder Produkt-CI. Nichtauswahl:945Modellvarianten identisch zur Ausgangslieferung753acd3; BQ/PDFs/V12/Matrix bytegleich.
- Teil B wurde vor dieser A-Lieferung nicht begonnen. Seine zwei Arten und der BQ-Spiegel sind in Teil A nicht geändert.

Stand und tatsächliche Rollen:

- HTML3439943Byte, SHA256 `d0c926fe9930f10d6a50b457c0eef9979adace6a3d5133a6da506536c7ce2cb6`, technische Umsetzung27f19d66a6cedeece39bbf4d4a9e8d0b22169df6. Root-Teststand siehe sourceCommit im Lauf. Spätere Lieferdokumentation ändert das HTML nicht.
- Native Codex-Vertretung: technische Umsetzung/Autorenchecks. LEXA: eng begrenzter DE/EN-Fachbeitrag, keine eigene neue Bedien-/Geräteprobe. Sentinel: unabhängige14Modellpaare plus drei UI-Stichproben, ursprünglicher Orakelfehler samt gezieltem Nachweis unverändert erhalten. Atlas: stärkere Abnahme, tatsächliche acht Bildansichten und Scopevergleich. Keine weitere Rolle oder allgemeine Freigabe erfunden.
- R2V1/ATLAS-EL R03@6b321cdf gelesen; ZielV2/BQ-LL-G3-E1 bleibt. A gehört zu LL2-S2/S3, Nachweis zu LL2-S4. A3 ändert den beauftragten Graph-Hilfeschritt ausdrücklich; dies ist keine erlaubte Ergebnisnennung oder Abschwächung.
- Cadence-Ereignisprüfung zur erneuten Nacharbeit: pending_route, keine verifizierte ausführbare Prozessagent-Route. Workflow-Inventarlese über Connector mit HTTP400/unsupported endpoint zurückgewiesen. Keine simulierte Rückgabe, keine neue Infrastruktur oder Relayarbeit; Produktarbeit wird dadurch nicht angehalten.
- PR465 und PR470 blieben unangetastet. Kein Merge und keine Veröffentlichung. Frühere A-Berichte/FAILs und Bildbelege sind unverändert erhalten.
