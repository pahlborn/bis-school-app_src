# Handback AG-BQ-P3S3-VISUAL-20261202-A2 (logical task BQ-PAKET3-S3-20261202, PR 357, asset head 5f7d75b)

Executor: Claude coding-agent/Forge, bounded static image comparison. Model, session and cost: unknown, because no host metadata was supplied. No code, tests, network or product files were touched. A1 (`comparison-a1.md`) is preserved unchanged.

Inspected: AGENTS.md, CLAUDE.md, the role profile, A1, the manifest, and all 30 supplied PNGs (12 app images at 1280, 15 at 390, 3 references). The three references are fixed 820px mocks; no pixel identity is claimed. Continuations are treated as separate viewport photographs, and cropped tops are not counted as missing content. The manifest was used only for provenance and the stated per-image facts, not as proof of function.

## New findings (2; neither blocks the static verdict)

1. **MINOR (E), `a2--bq-5001/5002/5003-input-1280/390`, compared with `mock--DialogSicherung`.**
   - Observed: each error appears as one line of small gray caption text, for example "BQ-5001 · This is not a Big Quest backup.". It has the same style as the neutral "Saved: …" line. The wording matches the mock.
   - On the phone the line sits below the two large buttons and is easy to miss. The mock shows errors as red-tinted boxes. There is no visible link from the line to the help page, although the real help route (`#eltern/hilfe/BQ-500x`) exists and covers What happened, What does this mean for your child, What you can do (desktop and phone continuations).
   - Minimum correction: reuse the app's existing error or warning colour for this line, and optionally link the code to the help route. If the app has no such existing style, leave it as a note for Atlas2. Do not introduce a new palette.

2. **MINOR (E), `a2--backup-restored-one-undo-1280/390`, compared with the mock sections 3 and 4.**
   - Observed: the A2 set shows no pre-restore preview step ("Zurückspielen / Abbrechen" with the backup date). The result line "✓ Restored: 0 answers · 0 practice sheets · 1 recordings. Titles, stars and badges stay as they were." appears with one "Undo the restore" button, and does not name the backup's date. The mock reads "Sicherung vom …".
   - A1 saw the replace notice and the "once undoable" hint in earlier originals. I cannot tell from these photos whether the preview step exists on this path. I do not claim it is missing.
   - With this fixture, "0 answers" replacing 8 reads alarmingly. The adjacent Undo control mitigates it.
   - Minimum correction: show the preview step in a photo, or confirm that it exists. No UI change is mandatory.

## A1 finding disposition

| A1 | Disposition | Basis |
|---|---|---|
| 1 (G4 manual checkboxes) | **Resolved** | `a2--manual-checkboxes-1280/390` shows the separate "Choose focus quests manually" block with native square checkboxes per quest (Time & Numbers, Rounding Road, Number Combinations, Word Problems) and the text "A selection switches to Manual after confirmation.". The summary rows are not required to be checkboxes, so A1's inference was wrong. Not shown: a checked state, the confirmation prompt, the collapsed groups (Data, Multiplication & fractions, Measuring & geometry, Science). Dynamic behaviour stays functional QA. |
| 2 (E states) | **Resolved visually; persistence not proven** | Visible: saved line "8 answers · 9 stars · 0 badges · 0 practice sheets · 1 recordings" with a populated last-backup date, BQ-5001, BQ-5002 and BQ-5003 with their help sections (phone continuations show the same three sections), the restored line with one Undo button, and the consumed state ("✓ The progress from before the restore is back.", no Undo). This matches the mock's visible messages and actions. Findings 1 and 2 apply. Persistence, atomicity, authorization and integrity are not shown by photos and belong to Sentinel. |
| 3 (extras explain) | **Resolved for Explain; other rows stay a note** | `a2--extras-intro-*` shows "…Explain it to me appears for you on the overview." in the existing gray line. Jokes, Word of the Day and Mystery Question still have no one-line description, unlike the mock. This is not required by the stated scope. |
| 4 (B grouping, waiting line) | **Open (nonblocking note)** | Not re-photographed. The scope excludes redesign. Stays a note for Atlas2. |
| 5 (per-quest "New") | **Not proven; no defect inferred** | Explained by the untouched synthetic child. Static photos cannot test priority logic. |

## Limits

- Not marked passed here: checkbox state, switching to Manual after confirmation, G6 reading position, and G5 initial paint. These are functional QA.
- Not covered by these images: the deferred role check before 2b, historic signed birth years (Paket6/A4), and the fresh remote discovery limitation.
- The photos are synthetic local accounts at build 5f with fixed viewports. No real devices were used. No cryptographic guarantee is claimed.

## Verdict (STATIC visual): PASS_WITH_NOTES

Both A1 evidence gaps are closed by the new photos, and the two new findings are MINOR. The provisional A1 FAIL no longer holds on this evidence. This is not customer acceptance, merge or deployment approval.

Next owner: Atlas. Peter decides acceptance, Sentinel covers persistence and authorization, and Atlas2 takes the polish notes.
