# [big-quest:BQ-STYLE-STEP2-QA-20261203:QA:QA_REPORT:V1-A1]

Separate addendum; original `QA_REPORT-70a-interim.md` remains unchanged. Overall70a verdict stays **FAIL**. This raises confirmed product regressions from three to four, without reclassifying the seven CI test failures as seven defects.

Exact source70a8cfdc0d554178097cffc87d856c5c6051f320 versus real runtime baselinea4e59f21b408839805c91a66ad90c0059ce2180e.03.12.2026 UTC, same approved Node22/Chromium141 environment. One isolated actual last-child deletion was performed per source, using only disposable encrypted/local synthetic accounts and the existing family deletion form; no real data or provider operation.

Both flows finish authenticated as parent, with zero actual children and `canBackup=false`. On70a both the About data link and Backup entry are absent, so the existing export/deletion information cannot be reached. On a4 the complete existing information remains visible under About despite zero children. Exact observations, timestamps and runnable source: `zero-child-data-70a.{mjs,json,log}`. Both executions completed, no harness error.

This violates STEP2.9's relocation with retained function/information. Atlas has directed the sole owner to reuse the existing static disclosure/helper for already authorized parents with no child, while leaving operation guards and teacher boundaries unchanged. Final affected retest: actual post-last-deletion access, complete retained information/family link, no newly enabled backup/restore/child operations, and no new teacher rights. No unrelated browser/full-suite repetition is required. Original QA task remains open; final corrected source/build/image/CI gates are still pending.
