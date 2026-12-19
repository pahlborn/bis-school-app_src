# BQ-UI-010 D · Z01 · Arbeitsregister und Prüfbelege

19.12.2026 · Atlas1-BQ → Atlas0-BQ · PI 07 Orientierung und Hilfe › BQ-PI07-E01 Navigation › D-U01.

[Abschlussauftrag](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7864843158) · [Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7864888125) · [Peters Wortlaut und Matrix](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850844007) · [Präzisierung zur Leseposition](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7863134425)

## Fundstellen und Stand

- Ausgang und Rücksetzpunkt ist #460 bei `bab4dd58e0b95371cc9b6c62252e0dc566e3abb7`, Gesamtstyleguide R07.30. Der Z01-Zweig setzt darauf auf. Die Fassung war bei Auftragseingang und vor Rückgabe unverändert offen.
- [Führende PI-Struktur #459 R03, Abschnitt 7](../../../konzept/entscheidungen/459/R03.md#7--orientierung-und-hilfe) verweist in der vorhandenen Zeile „Navigation“ auf die [versionierte Zielseite](../../../konzept/entscheidungen/459/PI-07-Ziel-Z01.md). Dort steht das Teilziel einmal mit separater Epic-Referenz und der 5/18-Matrix. Die bestehende Gliederung, Historie und Quellen bleiben erhalten.
- [Gesamtstyleguide R07.30](../../../styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.30.html) › „PI & Ziele“ › BQ-PI07 bzw. BQ-PI07-E01. Beide bestehenden Details zeigen dasselbe genehmigte Teilziel aus einer gemeinsamen Datenquelle. Die vorhandenen Zielstände, Gestaltungswege und Ansichten bleiben erhalten. Die bestehenden Bereiche „User Stories“ und „Testfälle“ im Epic zeigen die Zuordnung mit Rückweg. Die Suche findet die 23 Kennungen und den Zielwortlaut.
- Fachlicher Dokumentationsstand `eb35fec0e3f3b24480cedd10f739e9906a25960e`, SHA-256 der HTML-Datei `db2a8f75a710e07a54e93268898a0ad09f3f874341f162f9253470d40a70fe39`. Der Zwischenstand `8ec21b151c78f97efc11c3ae1d6451ab7874ec24` enthielt bereits sämtliche Texte und Zuordnungen. Der Folgeschritt zentriert die neue Sprungposition im Dialog. Die App, Rechte und laufenden Prüfstände waren außerhalb des Auftrags. Die dokumentierte Freigabe gilt dem Teilziel. Die Gesamtprüfung von D-U01 liegt separat.

## Zuordnung und Prüfung

| User Story | Abnahmetests | Prüfumfang |
|---|---|---|
| D-US01 · Tastaturfokus und Bedienposition | D-01-T01, D-01-T02, D-01-T03, D-01-T04 | 4/4 |
| D-US02 · Einstellungsmenü und Auswahl | MENÜ-T01, MENÜ-T02, MENÜ-T03 | 3/3 |
| D-US03 · Leseposition | LES-T01, LES-T02, LES-T03 | 3/3 |
| D-US04 · Pisolala-Hilfe | D-02-T01, D-02-T02, D-02-T03 | 3/3 |
| D-US05 · Verlässliche Prüfungen | QA-T01, QA-T02, QA-T03, QA-T04, QA-T05 | 5/5 |

**LES-T01–03** · Die akzeptierte, inhaltsbedingte Verschiebung innerhalb der Karte ist neben den ursprünglichen LES-Kriterien aufgeführt. Unbeabsichtigte Seitensprünge bleiben unzulässig. Eigene Bewegung, Navigation und Tastaturfokus gelten weiter. Es gibt keine pauschale Pixeltoleranz.

**Atlas1** · Chromium 141.0.7390.37, 390 und 1280 CSS-Pixel. An beiden Breiten 5/5 Stories, 18/18 Tests, 36/36 Hin- und Rückwege mit Tastatur und Fokus, 23/23 Suchkennungen, identischer Wortlaut und Rückgabe des Fokus beim Schließen. Originale 38 Registereinträge als Rohdaten verglichen. Frühe Prüfläufe erfassten Escape bei aktivem Suchfeld. Chromium behandelt Escape dort zunächst als Eingabe im Suchfeld. Die Schlussprobe setzt den Fokus auf den Schließen-Knopf und misst dann Rückkehr per Escape. [Prüfskript](verify.mjs) · [Erstlauf](atlas-01.log) · [Zweiter Lauf](atlas-02.log) · [Lauf vor Anpassung der Sprungposition](atlas-03.log) · [Bestätigter Lauf](atlas-04.log)

## Rollen und Richtlinien

[Kompetenzregister R06](https://github.com/pahlborn/bis-school-app_src/blob/ea193865469d6e7c0e9a3d9f08ff92a510b2b075/docs/kompetenzen/REGISTER.md) mit QP02/QP04 R01 · [ATLAS-EL R03 und Agentarium 1.4](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md) · [Ticketvorlage und fünf Prüfregeln](https://github.com/pahlborn/bis-school-app_src/blob/a53a87970b83823be88b6f9bf255c033a8c36d72/docs/konzept/atlas-rollen-auftragsvorlage-R01.md) · [Leitbild 4, 11 und 12](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/docs/konzept/leitbild.md#L22-L45). GitHub-Archivspur. Der separate Bibliotheksstand war über die verfügbaren Werkzeuge nicht lesbar.

| Instanz | Einsatz und Profil | Vorbefassung und Beitrag |
|---|---|---|
| Atlas1-BQ /root | GPT-6.2 Sol, Mittel empfohlen. operate-as-atlas Governance 1.4, orchestrate-agent-work 16./21.10., bq-specification R01, bq-codex R01 mit Rollenreferenz | D-U01 und N01 vorbefasst. Führende Dokumentation, Styleguide, Quellen und 5/18-Nachweis. Tatsächliche eigene Denktiefe nicht unabhängig auslesbar. |
| Nova /root/nova_z01 | GPT-6.1 Terra, Niedrig. create-vision-with-nova, bq-nova R01 und QP02 R01 | Neue Instanz. Bei 390 CSS-Pixeln lag der Titel beim ursprünglichen Sprung leicht abgeschnitten am unteren Rand. Nach Zentrierung zeigen 390 und 1280 CSS-Pixel den fokussierten Titel sowie den nächsten Kriterienlink vollständig. [Nachmessung](nova/recheck-focus.json) · [Vorher 390](nova/first-settled-390.png) · [Nachher 390](nova/settled-390.png). |
| Argus /root/argus_z01 | GPT-6.2 Sol, Niedrig. review-agent-argus mit Prüfvertrag, bq-argus R01 und QP04 R01 | Neue Instanz. Fünf F01-Quellen, 18 Links samt Rückwegen und Vergleich der vorhandenen Ziele und Historie. [Bericht und Grenzen](argus/Befund-8ec21b1.md) · [Delta-Prüfung](argus/Delta-eb35fec.md). |

Diese Prüfungen betreffen Dokumentationswege und Inhalte. Die 18 verknüpften Abnahmetests werden hier als Referenzen ausgewiesen. Eine Ausführung der App-Gesamtregression gehört zu den separaten Prüfaufträgen.
