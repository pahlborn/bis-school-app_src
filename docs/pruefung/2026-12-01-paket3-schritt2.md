# Paket 3, Schritt 2 · 0.162.0-beta

Bounded A–E source candidate for PR #344. Baseline `241e6688e9192a9aa4c89bf2fc66917632c4e8ee`; calendar production code and assets retained. Author commits/pushes/opens the PR; Atlas handles independent QA and integration. No publication or Step 3/Paket 4/Paket 5/V2 work.

## Implementation and test boundaries

- `practice-settings.mjs` models only the actual Grade-3 question bank and separate studio capabilities. Studios retain their existing activities and transparent counts. Parents can lock starter quests through the existing synced `list_set` mechanism. Old unlock records remain valid; Me as a Learner and Events stay available.
- `topic_requested` and `topic_resolved` share one last-wins key per quest. A child can request but cannot resolve or change quest availability. Parent resolution is an independent typed event. Replaying a request never unlocks a quest.
- The evaluation draft and consent live only in memory. All family profiles must be ready before sanitation; absence after a login timeout blocks Claude while leaving manual entry usable. Editing is sanitized again. Native prepare/send uses an exact live JS authorization check and a consumed ticket, with cancellation and session/child guards. Original criteria, grades, evidence, preview validation and confirmation remain the storage contract.
- Parent loading waits for IndexedDB key restoration and the actual account sync before checking all children's admitted area states. Loading, timeout, failure and later completion share one cancellable coordinator and one 15,000 ms constant. A saved parent route is resolved only after the family directory is ready. Logout cancels the coordinator and draft.

## Native proof and compatibility

The first technical proof at `0af2d0844198cd0fc9150e3132ca83503bad61da` used macOS 15 CI run `46676475432`, an iOS simulator build plus actual macOS WKWebView execution (AppKit/NSApplication) with candidate consent JS, the shared production WK handler, and `ClaudeClient` HTTP serialization. The native test constructor supplies a synthetic key reader, in-memory HTML loader and a recording transport that returns synthetic replies. It never uses the production keychain or provider transport. Production defaults, three-file export and host/frame/query restrictions remain intact. Four safe root/parent URLs sent precisely the edited sanitized text; raw direct calls, missing/reused/canceled grants, stale contexts, frames and unsafe URLs produced no extra requests. This proves technical feasibility, not final full-app acceptance.

New web + old shell: no `consent.v1` capability means no Claude send control, no legacy `{source}` fallback; an update notice and local manual path remain. The existing native Toddle reader remains available. New shell + old web: raw `{source}` is rejected. Final validation must use matching candidate source/native versions. Source compatibility, an iOS simulator build, actual macOS WK execution and physical iPad testing are distinct. WK execution on an iOS simulator or physical iPad was not performed; no release result is inferred.

A progress push explicitly requested by Atlas triggered runs on `5c5d44c` before his clarification that a local checkpoint sufficed. Verify `46684025251` and iPad build `46684024584` ended **cancelled** after author cancellation. Package export `46684025004` had already ended **success**. These are retained history, not final acceptance. Original records: control `step2-dev/progress-push-runs.json`.

## Author validation record

Development logs remain in `/workspace/work/bq-paket3-s2-control-20261201/step2-dev`. New actual-browser tests cover A–E: both confirmation outcomes, 320 px layout/order/counts, encrypted two-device requests/resolutions, two real synthetic sibling profiles and missing-profile fail-closed behavior, exact edited consent, old shell/manual entry, quoted ordered evaluation details and withdrawal history, real login progress/15-second timeout/error/retry/stale callbacks. Module tests cover fallback ordering, hierarchy capabilities, event permissions/projection and cancellable loading.

The whole evaluation browser file reached 27/28 before its obsolete lone-topic marker assertion was corrected. The affected case then passed with the observed full round: one secure Rounding warm-up plus seven active-topic questions, including the existing discovery slot. The separate D5 test passed unchanged at 2/8 with another topic and 8/8 when alone. The mixer itself is byte-identical to baseline. A further browser test proves that preview cannot save unlock/focus settings and that the separate parent actions appear after evaluation confirmation.

Original development failures are preserved. They exposed the screen-lock transition, grouped-order drift, the old sheet notice target, mixed title/effect cell, hidden fields after AI extraction, and the saved-parent/IndexedDB/directory race. Corrections target those causes. Existing tests are adapted only to the approved moved routes, whole-starter-set behavior, app subject aliases and fresh consent protocol; storage, original-text, permission, preview and stale-event assertions remain. Final immutable head, complete npm/CI totals and independent QA are recorded in the PR at handoff; intermediate records do not imply acceptance.

## First full-candidate findings and bounded correction

The full CI on `9c0defe` completed with 1,344 tests: 1,313 passed and 31 failed (none skipped/cancelled/todo). Build, iOS simulator build plus actual macOS WK proof, and package export passed on that exact source tree. Original job logs remain in the control directory. The author did not run a duplicate local full suite.

The correction distinguishes unreadable/corrupt saved child caches from genuinely new or still-pending areas, catches readiness exceptions within the current refresh generation, and retains error state against late sibling callbacks. Retry/new refresh can recover; logout and superseded refreshes cannot write stale state. The cache reader stays in the existing test-only account module so live builds retain their original account-code boundary. Exports now enumerate both new child-scoped locations (`locked` and `topicRequests`) and include real parent/child events; both parent equality and all existing permission negatives are retained. The focus fallback also recognizes `evidenceN` already supplied by the existing legacy quest assessment; no mastery matrix, thresholds, or mixer changes are introduced.

Existing help access follows the moved evaluations, focus and sheet controls. Explicit locked/unlocked write sites preserve the same list events and restore the existing static writer audit. Tests follow approved pages/confirmations and current version tuples; pending role/display fixtures are explicitly isolated from real login and key-backed admission tests. The original Advent CSS baseline is preserved with only one exact hash-bound Step-2 block/title normalization and mutation negatives; the four approved focus source functions have exact hashes and mutation negatives while all other baseline byte comparisons remain. The full original 31-case→cause→targeted-result mapping is `control/step2-dev/ci-original-31-causal-map.json`. Original local partial failures and one no-match worker termination remain recorded separately; none substitutes for final exact-head CI.

## Peter's checklist (9 points)

1. At 320 px and on a tablet, open the new header button and return through Back/history; selected child and reading positions stay correct.
2. Switch Automatic → Manual and back, cancel and accept each confirmation; choose only unlocked manual focus quests.
3. With no evaluation, inspect the starter focus; after own practice, inspect RS/C reasons. Check active, queued, closed and paused Learning goals and their actions.
4. Open subject/group unlock controls; inspect mixed/all/off counts and studio information; Me as a Learner and Events remain available.
5. On a child's second device, request a locked Coming up quest; inspect Asked and all three parent destinations. Try Turn on and Not now and sync/reload.
6. In the updated iPad shell, import/paste a synthetic evaluation containing both siblings' first/last names and teacher patterns. Check replacements, edit the text, review the Claude/USA notice and give one-evaluation permission. Cancel/back/retry require fresh permission. Also inspect the old-shell update/manual path.
7. Preview an evaluation with a locked quest and Manual focus. Inspect effects, explicit unlock and confirmed Automatic switch; confirm, correct and withdraw while retaining history. Filter Reading/C/RS/period and inspect the original quotations.
8. Log in with zero and multiple children; inspect actual progress, delayed loading, the ~15-second pending notice, BQ-3001 help/retry and logout during loading. Missing sibling profiles must block Claude.
9. Inspect Big Quest/motto/greeting, Grade under My profile, slim child headers, 🆕 New!, and the retained Advent calendar in light/dark themes.
