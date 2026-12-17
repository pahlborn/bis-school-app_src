# Quest-Karte · Teststeuerung und Zielbezug · R02

16.12.2026 · Atlas0-BQ · [Vorgänger R01](Quest-Karte-Teststeuerung-R01.md) · [Gliederung #459](https://github.com/pahlborn/bis-school-app_src/issues/459) · [Grundlage Stand 7](https://github.com/pahlborn/bis-school-app_src/blob/ff4fd6489a911acdd4080fdefa97901286e64f71/styleguide/stand-7/AENDERUNGEN.md) · [#440 C](https://github.com/pahlborn/bis-school-app_src/issues/440)

## PI 03 · Lernentwicklung verstehen

Zielentwurf 1 · LEXA · Freigabe offen

Eltern sollen verstehen, wie sich ihr Kind beim Lernen entwickelt und was es interessiert. So können sie mit ihrem Kind über seine Erfahrungen und Lösungswege sprechen und einschätzen, wie sie es beim weiteren Lernen unterstützen können.

## Epic „Fach und Lernverlauf“ · Quest-Karte

Zielentwurf 1 · LEXA · Freigabe offen

Eltern sollen für jedes Thema nachvollziehen können, wie sich der Übungsstand ihres Kindes in Big Quest entwickelt hat. Sie sollen die Einschätzung der Schule vom letzten Übungsstand unterscheiden und erkennen können, ob und wann ein Lernziel bestätigt wurde – auch wenn sich der Übungsstand danach verändert hat oder das Kind länger pausiert hat.

Die Ziele sind aus den vorhandenen Entscheidungen abgeleitet. Die Freigabe von „Auf einen Blick“ gilt weiterhin für dieses eigene Epic. Keine neue Epic-Nummer vergeben.

## Abgrenzung der Testoberfläche

Peter hat die fünf Schaltflächen ausdrücklich dem Test zugeordnet und die Kennzeichnung im Styleguide verlangt. Die Prüfanweisung R01 allein war dafür unzureichend. Die Dokumentationsänderung R06.3 betrifft die Auswahl oberhalb der Quest-Karte. Sie verhindert, dass die Darstellung eines tatsächlichen Lernverlaufs mit dem manuellen Wechsel zwischen Prüffällen verwechselt wird. Keine neue App-Funktion, keine Änderung der Ziel- oder Bewertungslogik.

**Prüfauftrag SG8-S2 · Story zur Teststeuerung · Epic „Fach und Lernverlauf“.** Bei der Umsetzung und Prüfung soll eindeutig erkennbar sein, welche Teile ausschließlich den Wechsel zwischen Testfällen ermöglichen. Die fünf Fälle SG8-S2-T01 bis T05 aus R01 bleiben unverändert.

- Zielprüfung · In allen fünf Zuständen sind die Steuerelemente als reine Testauswahl erkennbar. Anhand der eigentlichen Quest-Karte bleiben Schulstand, Übungsstand und der jeweils belegte Verlauf nachvollziehbar.
- Styleguidevergleich · R06.2 und R06.3 auf Seite 2 und in der Quest-Ansicht mit denselben Beispieldaten in DE und EN-US vergleichen. Alle fünf Zustände anwählbar, einschließlich Pausen. Bei der Abnahme der App nur die eigentliche Karte vergleichen und die Abwesenheit des Testschalters prüfen.

Die Zielentwürfe erfordern Peters Entscheidung vor einer fachlichen Änderung. Keine Freigabe für eine Änderung der App.