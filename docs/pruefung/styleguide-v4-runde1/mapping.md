# V4 · Runde1 · Zuordnung der Umsetzung

**Historischer R1-Zwischenstand, nicht abgenommen.** Der Gesamtlauf von `5e6c603` endete mit 1427 Prüfungen / 1426 bestanden / einer Update-Zeitüberschreitung. Die tatsächlichen Team- und unabhängigen Prüfungen fanden außerdem den verlorenen Katalogzugriff für lesende Rollen, falsche Footer-Verschachtelung, alte Fachpfeil-Eigenschaften sowie vier falsche native Kopf-/Menüverbraucher. Frühere `implemented`-Angaben sind in genau diesen Punkten unvollständig; die [R2-Korrekturen](../styleguide-v4-runde2/corrections.md) grenzen die Umsetzung und verbleibende Holds ab. Die ursprünglichen Zeilen und Rohbelege bleiben erhalten.

Maßgeblich sind ausschließlich die aktuellen V4-Zielfelder. Dies ist die begrenzte Abrechnung des Autors, keine unabhängige Abnahme. Die vollständigen Primärbelege stehen in [mapping.json](mapping.json).

| ID | Stand | Aktueller Verbraucher | Umsetzung / verbleibende Sperre |
| --- | --- | --- | --- |
| AR2-G-05 | implemented | `index.html:869` · `bqPresent` | Independent bq-check/bq-switch roles; authored variants survive repeat calls. |
| AR2-G-06 | implemented | `index.html:869` · `bqPresent` | Native input mapping, disabled state, selection and44px check target retained. |
| AR2-G-11 | partial-held | `index.html:834` · `bqRecipes` | Exact help/Coming-up card vs framed/inline disclosure roles; P2 outer/default decisions held. |
| AR2-G-13 | partial-held | `index.html:834` · `bqRecipes` | Only replaced P2 columns/help/filter/disclosure resets removed;560/860 caps preserved; missing scenes held. |
| AR2-1-04 | implemented | `index.html:4272` · `glanceHTML` | Canonical22px heading and heading/date row, actual child/date, no chapter number. |
| AR2-1-06 | implemented | `index.html:4272` · `glanceHTML` | Dots use rankProgress.secure and existing next RANKS requirement; existing title/goal text unchanged. |
| AR2-1-09 | partial-held | `index.html:4308` · `parentHomeHTML` | Canonical name/count/quest-markers/arrow buttons; original rich facts retained in existing overview details; no summary deletion. |
| AR2-1-11 | blocked | `index.html:4308` · `parentHomeHTML` | Existing overview disclosure and all summary facts retained; removal decision held. |
| AR2-1-12 | implemented | `src/module/inhaltsfeedback.mjs:14` · `createContentFeedbackUI` | Heading/last-thumbs row; actual recorded feedback only; no chapter number, quota or new category. |
| AR2-1-13 | no-op-verified | `src/module/tagesinhalte.mjs:14` · `createDailyContentUI` | Existing Explain heading/question box retained; no chapter number added. Source and existing browser surface, no new composition. |
| AR2-2-01 | blocked | `index.html:4343` · `parentSubjectHTML` | Outer native Quest disclosure/default closed unchanged; actual Peter answer pending. |
| AR2-2-02 | partial-held | `index.html:4343` · `parentSubjectHTML` | Existing canonical name/description/badges paint retained; placement in summary unchanged under2-01. |
| AR2-2-03 | implemented | `index.html:4343` · `parentSubjectHTML` | Two-column label/detail with source/date and grade in inner source row; real conditions retained. |
| AR2-2-04 | partial-held | `index.html:4343` · `parentSubjectHTML` | Source/goal facts in detail content; unique school/need/goal tag roles retained pending fact/placement authority. |
| AR2-2-05 | implemented | `index.html:4330` · `parentQuestJourney` | Existing actual learning track sits in single detail column; only canonical geometry, no fixture states. |
| AR2-2-06 | implemented | `index.html:4337` · `parentPracticeStatus` | Practice text/rating paired in inner row; conditional meter remains below; actual evidence conditions unchanged. |
| AR2-2-09 | partial-held | `index.html:4196` · `basisHTML` | Existing actual canonical statistics retained; initially-open conflict held. |
| AR2-2-11 | partial-held | `index.html:4185` · `helpHTML` | Existing exact help grid/soft-card content verified by affected browser checks; default remains closed. |
| AR2-2-18 | partial-held | `index.html:4343` · `parentSubjectHTML` | Canonical16px text footer actions; remain inside whole-card disclosure until2-01 decision. |
| AR2-2-19 | partial-held | `index.html:4343` · `parentSubjectHTML` | Canonical Coming-up card/disclosure and actual locked rows; current closed default retained. |
| AR2-2-21 | blocked | `index.html:7080` · `schoolSubjectHTML` | From-school block and unique facts retained. |
| AR2-2-22 | blocked | `index.html:7080` · `schoolSubjectHTML` | Previous school grade/date for each standard retained. |
| AR2-2-23 | blocked | `index.html:7080` · `schoolSubjectHTML` | Teacher next steps and provenance retained. |
| AR2-2-24 | blocked | `index.html:7080` · `schoolSubjectHTML` | Unique goal/history facts retained. |
| AR2-2-26 | implemented | `index.html:4343` · `parentSubjectHTML` | Quiet canonical focus-status card/row with existing adjustment destination and actual mode. |
| AR2-2-27 | blocked | `index.html:4343` · `parentSubjectHTML` | Subject summary retained; no removal without approved counterpart. |
| AR2-3-01 | implemented | `index.html:4964` · `parentHelpBody` | Three exact native card-disclosure shells plus More card; actual errors/no-link/iPad conditions retained. |
| AR2-3-10 | implemented | `index.html:4964` · `parentHelpBody` | Full mapping catalogue nested in import FAQ, reachable from existing help and P5 footer. |
| AR2-3-11 | implemented | `index.html:7620` · `schoolStandardCatalogHTML` | Complete existing catalogue/subject grouping/no-Quest notes preserved; no editor. |
| AR2-3-16 | implemented | `index.html:4964` · `parentHelpBody` | Exact More card/grid/tiles; only existing approved concept destinations; no handbook subline/fake link. |
| AR2-4-03 | partial-held | `index.html:5201` · `practiceSettingsHTML` | Canonical heading/help-link paint retained; existing info controls and explanations remain. |
| AR2-4-04 | partial-held | `index.html:5201` · `practiceSettingsHTML` | Actual evaluated/no-evaluation/manual headers traced to their own recipes; no blanket rewrite/product rename. |
| AR2-4-05 | partial-held | `index.html:5201` · `practiceSettingsHTML` | Exact compact weak-goal name/subject/source/actions rows after150-case destination proof; M/E history retained. |
| AR2-4-06 | partial-held | `index.html:5186` · `practiceGoalHTML` | Compact waiting C/RS fields/actions; full weak-goal history remains at existing subject destination; M/E ambiguity held. |
| AR2-4-07 | partial-held | `index.html:5193` · `practiceClosedGoalsHTML` | Compact weak completed fields/actions; actual closure reason/date retained; M/E explanation retained unchanged. |
| AR2-4-08 | partial-held | `index.html:5193` · `practiceClosedGoalsHTML` | 150 weak-goal rendered role/grant/state cases prove existing subject counterpart. M/E+prior-parent closure origin wording differs; no missing data value found, wording/epoch ambiguity remains held. |
| AR2-4-10 | partial-held | `index.html:5201` · `practiceSettingsHTML` | Hierarchy/counts/empty/studio roles retained; checkbox paint corrected independently. |
| AR2-4-11 | partial-held | `index.html:869` · `bqPresent` | Checkbox role/paint corrected without hierarchy, values or confirmation changes. |
| AR2-4-15 | partial-held | `index.html:4366` · `sheetsPageHTML` | Existing actual sheet count/progress/status/discard components preserved; secondary/small action variant fixed; per-question results retained. |
| AR2-4-16 | blocked | `index.html:4366` · `sheetsPageHTML` | Question/result detail access retained; removal held. |
| AR2-5-01 | partial-held | `index.html:7633` · `schoolHTML` | Existing canonical import entry/guide paint retained; no new exclusive route or lost inline editing. |
| AR2-5-02 | partial-held | `index.html:7633` · `schoolHTML` | Canonical filter-row/inline fields/check; actual Sort field/function retained. |
| AR2-5-04 | implemented | `index.html:7199` · `schoolListHTML` | Native soft details/summary; actual open state, history, body, aria and filter rerender preserved. |
| AR2-5-05 | no-op-verified | `index.html:7135` · `schoolDetailHTML` | Existing canonical source/table boxes preserve original/revision data and actual documentText/evidence/ATL conditions; no quotas/order copied. |
| AR2-5-08 | implemented | `index.html:7633` · `schoolHTML` | All actual pending entries after evaluated list in dashed canonical card. |
| AR2-5-09 | implemented | `index.html:7620` · `schoolStandardCatalogHTML` | Complete catalogue relocated to exact nested help detail; P5 footer/deep link retains child scope. |
| AR2-6-04 | partial-held | `index.html:7707` · `reminderHTML` | Existing controls use shared catalogue; opened calendar form/access preserved, unpictured flow held. |
| AR2-6-08 | partial-held | `index.html:6622` · `kontoGeraeteHTML` | Existing summary uses shared presentation; unique devices/remove/security actions retained, opened management scene unpictured. |
| AR2-7-02 | implemented | `index.html:6603` · `kontoFamilieHTML` | Actual child name/user/actions in canonical table/action rows; real eligibility/count preserved. |
| AR2-7-03 | implemented | `index.html:6603` · `kontoFamilieHTML` | Canonical Add/invite actions and pending rows; eligibility/empty/withdrawal preserved. |
| AR2-8-01 | partial-held | `index.html:3725` · `profileAdminHTML` | Existing surrounding card/field paint retained; no exclusive routed edit flow added. |
| AR2-8-02 | partial-held | `index.html:3725` · `profileAdminHTML` | Existing shared fields preserved; disclosure shell/route decision held. |
| AR2-8-05 | partial-held | `index.html:3736` · `mySchoolAdminHTML` | Actual grade warning/shared fields retained; no demo-triggered warning or new editor shell. |
| AR2-9-01 | partial-held | `index.html:7295` · `schoolDocumentHTML` | Exact source-paste/review controls corrected; existing criteria/rating/area/override facts retained; manual/legacy/revision/conflict flows not replaced. |
| AR2-9-03 | implemented | `index.html:7286` · `schoolSourceHTML` | Send and enabled Cancel adjacent in consent card; Back separate; actual sanitized text and one-evaluation consent preserved. |
| AR2-10-01 | partial-held | `index.html:4442` · `grantsHTML` | Existing surrounding card and canonical controls retained; simultaneous overview/form kept, no exclusive state inferred. |
| AR2-10-03 | implemented | `index.html:869` · `bqPresent` | Canonical checkbox/form roles with approved neutral D1 text; no A17 enforcement/promise. |
| AR2-11-05 | partial-held | `index.html:4570` · `backupDataHTML` | Existing canonical section surface retained; disclosure access/functions unchanged, invented Open transition held. |
| AR2-12-01 | implemented | `index.html:3450` · `renderFun` | Existing badge list/chip/count components; actual counts/variants, no new badge page/action/reward. |
| AR2-14-01 | partial-held | `index.html:5201` · `practiceSettingsHTML` | Exact compact no-evaluation notice and weak focus rows with actual values; existing controls retained, M/E held. |
| AR2-14-03 | implemented | `index.html:2577` · `focusModeQuestion` | Exact DE Ja, automatisch; manual caption/cancel/focus/selection unchanged. |
| AR2-14-05 | partial-held | `index.html:5186` · `practiceGoalHTML` | Compact paused weak-goal fields/actions; subject history remains; no unique source/close deletion. |
| AR2-14-06 | blocked | `index.html:5193` · `practiceClosedGoalsHTML` | Manual Completed and reopen/reason access retained. |
| AR2-14-07 | blocked | `index.html:5201` · `practiceSettingsHTML` | Conflicting P4 primary vs P14 secondary return action left unchanged pending exact decision. |

## 40 Controltypen

| ID | Stand | Verbraucher |
| --- | --- | --- |
| CT-01 | partial-held | `index.html:2577` |
| CT-02 | implemented | `index.html:869` |
| CT-03 | implemented | `index.html:4343` |
| CT-04 | no-op-verified | `index.html:6636` |
| CT-05 | implemented | `index.html: parentSubjectHTML/pBack; helpViewHTML/pHelpBack; practiceSettingsHTML/pPracticeBack; settingsViewHTML/pSetBack; evaluationsViewHTML/[data-practice-go]; retained pAboutBack button and P1 subject buttons` |
| CT-06 | no-op-verified | `index.html:869` |
| CT-07 | no-op-verified | `index.html:5421` |
| CT-08 | no-op-verified | `index.html:4674` |
| CT-09 | no-op-verified | `index.html:5201` |
| CT-10 | implemented | `index.html:869` |
| CT-11 | implemented | `index.html:3722` |
| CT-12 | implemented | `index.html:4442` |
| CT-13 | no-op-verified | `index.html:4674` |
| CT-14 | no-op-verified | `index.html:5201` |
| CT-15 | no-op-verified | `index.html:7633` |
| CT-16 | no-op-verified | `index.html:3725` |
| CT-17 | no-op-verified | `index.html:4442` |
| CT-18 | blocked | `index.html:7707` |
| CT-19 | implemented | `index.html:7286` |
| CT-20 | no-op-verified | `index.html:7286` |
| CT-21 | blocked | `index.html:7255` |
| CT-22 | partial-held | `index.html:5201` |
| CT-23 | blocked | `index.html:4343` |
| CT-24 | implemented | `index.html:4964` |
| CT-25 | partial-held | `index.html:4570` |
| CT-26 | implemented | `index.html:7199` |
| CT-27 | implemented | `index.html:869` |
| CT-28 | implemented | `index.html:2577` |
| CT-29 | blocked | `index.html:6547` |
| CT-30 | blocked | `index.html:4343` |
| CT-31 | no-op-verified | `index.html:4337` |
| CT-32 | partial-held | `index.html:5201` |
| CT-33 | partial-held | `index.html:4366` |
| CT-34 | no-op-verified | `index.html:4308` |
| CT-35 | partial-held | `index.html:4308` |
| CT-36 | implemented | `index.html:834` |
| CT-37 | implemented | `index.html:4964` |
| CT-38 | no-op-verified | `index.html:3450` |
| CT-39 | blocked | `index.html:7080` |
| CT-40 | blocked | `index.html:7135` |

Die 12 engen Ausnahmen sind in mapping.json vollständig mit aktuellem Ziel und Primärbeleg erfasst. Die223 Referenz- und211 Inventarzeilen wurden als aktuelle Ziel-/Hold-Quelle gelesen; sie sind keine434 einzeln ausgeführten Browserfälle. Die Grenzen unbebilderter/native Zustände und sämtliche nicht freigegebenen Abläufe bleiben bestehen.
