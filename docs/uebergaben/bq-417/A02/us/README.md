# A02 · US-Ergänzung zu 026 und 029

[Auftrag R36](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7950875075) · [Vorlage #507 gegenüber der Basis](https://github.com/pahlborn/bis-school-app_src/compare/7295a23799de5e548af8ecd3ba6200bf8005a82b...2afb10ada7aaf71671bac657c68512ba16ce35a4) · [Erstbericht](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7951367141)

| ID und Fall | Unabhängiger Abgleich mit Build 417 | Vorher und nachher |
|---|---|---|
| BQ-VIS-417-026 · b37 | Bestanden. Der Absatz zum Anzeigenamen entspricht wörtlich der [US-Fassung in Zeile 10702](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10702). | [390 px](026-390.png) · [1024 px](026-1024.png) |
| BQ-VIS-417-029 · ar0 | Bestanden. Die Erläuterung zur letzten Geräteaktivität entspricht wörtlich der [US-Fassung in Zeile 10540](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10540). | [390 px](029-390.png) · [1024 px](029-1024.png) |

Atlas-4-Test-BQ · Chromium 153, hell, Elternrolle, synthetische Vorlagendaten, normaler Ladezustand, UTC 16.12.2026 12 Uhr, DPR 1, Höhe 900 CSS-px. Die Sprachschaltfläche wurde in beiden Ständen betätigt. Der Abgleichstatus zeigt en-US und die Schaltfläche bietet die Rückkehr zu Deutsch an. Ausschließlich die beiden geänderten Absätze wurden beurteilt. Die übrigen deutschen Beschriftungen sind in beiden Ständen vorhanden. Beide Sprachpaare sind im Quelltext identisch mit der App, beide englischen Absätze sind bei beiden Breiten vollständig sichtbar. Keine Wiederholung des deutschen Bildvergleichs.

[Prüfablauf](us.cjs) · [Wortlaut, Sprachzustand und Breiten](result.json). Geprüfte Blobs vor und nach der Änderung b14ac6917c6e2bf39daef3fa29de4f99c3fbd4fb und 93d4df1e11413683d4eb7acf070b80fdb6e97fd6. Build 417 b250f8c1a4fa81c243b69aaa202227a88f7f97b4.
