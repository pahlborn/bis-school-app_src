# F-011 · Parent loading / Eltern-Lernstand · 10.12.2026

**The unpublished 0.166.0-beta candidate now ends an unfinished parent opening with BQ-3001 after 15 seconds. “Try again” cancels and finishes the previous operation before starting real new work.** Final full CI and independent acceptance on the final head are pending. This report does not reopen the completed E1 assignment or claim a deployment.

**Der unveröffentlichte Kandidat 0.166.0-beta beendet ein nicht abgeschlossenes Eltern-Laden nach 15 Sekunden mit BQ-3001. „Erneut versuchen“ beendet die alte Operation vor einem echten neuen Versuch.** Vollständige Schluss-CI und unabhängige Abnahme des abschließenden Heads stehen aus.

## Product finding and correction

The original native path reproduced the permanent loading notice with a deliberately never-settling storage request. Its existing 15-second timer opened the parent area with “still loading” but did not cancel key loading or sync. Retry could join the same unfinished native promise. Response-body consumption was also unbounded. A separate cache-readiness path kept genuinely new, empty child areas pending after successful sync.

There is now one named total parent-open deadline covering keys, actual sync and readiness. Every storage request also uses that bound through headers **and** body consumption, with a real abort signal and a wait that settles even when a transport ignores cancellation. Retry awaits the old native `finally`, E1 observation finish and single-flight release before beginning the next operation. It retains the current settings route, folds and scroll position. Late cancelled work retains only its old, closed write context; it cannot change the new attempt. Legitimate rejection metadata collected before cancellation still finishes as incomplete, rather than being discarded or reported as success. Local unsent work is retained.

Signal-scoped access shares the existing private caches only within the same storage configuration. Other credentials, storage instances and areas do not inherit them. The original request-count assertions remain unchanged. A new key attempt supersedes an older cached key promise; late old key/cache results cannot overwrite the retry.

The bridge reports an explicit, authenticated empty-data fact. Only the parent presentation reader opts into it. Zero new entries in an already populated area is **not** empty. Missing keys, denied access, unreadable cache, withheld or partial work do not become loaded-empty. Default admission/privacy readers and the existing `.vollstaendig` predicate remain strict. No signed acceptance or authorization rule changes.

## Gerätebezug und Ursachengrenze

Peter berichtet die unverändert bleibende Anzeige nach jedem Neuladen und bereits sichtbare Kinder. Eine Kinderliste aus dem lokalen Konto-/Familienbestand kann vor einem fertig geladenen Lernstand erscheinen. „Letzter Abgleich: noch keiner“ passt zum noch nicht beendeten Anfangspfad; es bestimmt weder Schlüsselphase noch Header-/Body-Anfrage. Ein ausschließlich nach erfolgreichem Abgleich fehlender Leercache erklärt diese Kombination allein nicht.

Der öffentliche Teststand wurde am 10.12.2026 um 10:25:47 UTC lesend als **0.165.2-beta, `0d150b2`, Build 07.12.2026 09:32** festgestellt. Die damaligen Dateien `parent-loading`, `github`, `anmeldung` sowie die Indexfunktionen `kontoElternStart` und `parentLoadingHTML` sind bytegleich zum Ausgangsstand dieser Korrektur. Das ist eine positive Codekorrelation zur Auslieferung. Es ist kein Beweis des tatsächlich auf Peters Browser ausgeführten Caches oder einer bestimmten hängenden Geräteanfrage. Es wurde kein Geräte-/Netzwerktrace erhoben. Die Einstellungen liegen im selben Eltern-Tab; ein eigenständiger Settings-Statusfehler ist nicht belegt.

## A · Existing foreground decision preserved

The already approved clarification in [the backlog](../../../konzept/backlog.md) applies: content-bearing `.bq-explain-box` and `.bq-inset--panel` use `--bq-ink`; warm brown is for notices and neutral labels. No app exception or Styleguide edit was introduced. Actual daily explanation and evaluation source panels computed to `rgb(27, 35, 51)` in plain light/Honey and `rgb(238, 243, 250)` in dark, exactly their canonical ink. All **520 protected Styleguide files** equal approved Main `43874bf`; the six security modules equal the original security baseline. The E1 observation module and all previous E1 proof files remain byte-identical to `dcb6b40`.

## Correction after the first full CI

The first full CI on `1ea065b` (run **48530139093**) remained red: **1,478/1,480**, two failures, no skips. The first existing family case observed no parent header immediately after its fixture returned. Its helper had awaited one sync, while the new parent-opening chain was still loading keys and beginning its fresh sync. A source-bound phase trace showed `login/loading/no header` at helper return, then `about/sheets/ready/header present` at actual opening. The helper now awaits that real header with its existing bounded helper; all original family assertions and timeouts remain unchanged.

The existing populated-child notice-color/retry case found a product defect: `openAbout` renders `renderSheets` before switching the screen to `about`. The new notice updater's extra screen guard therefore skipped binding the initial Retry button. Its click started no second loading operation, even though the required populated cache areas were valid. Removing **only that redundant screen guard** makes the real Retry start new work and reach ready. Parent-access/sheets guards and the status caller's screen guard remain; readiness, error-reporting and security rules are unchanged.

**Corrected focused result: 14/14 distinct cases**, zero skips/cancellations: both original failing cases 2/2, existing native F011 file 4/4, module/exact-source/UI retention 8/8. The original complete populated-child/media/retry case also discriminates the guard defect: unchanged 1ea was red, the private one-guard counterprobe was green, then the actual corrected tracked source passed it. The original red CI and local diagnostic receipts remain preserved. A new complete CI and independent review of the final corrected head are still required. [Commands and bindings](test-results.json).

The six images below remain their actual `f50ad94` originals. The correction changes initial event binding, with all other index bytes, rendering markup/text, relevant modules and CSS unchanged. [Exact source projection and image preservation](source-equivalence.json) documents that limited reuse; no image is relabelled as a new-head capture.

## Key-removal correction after the second full CI

Full CI on `7439877` (run **48533201308**) remained red: **1,479/1,480**, no skips/cancellations. Build18 and iPad passed. The sole failure was the original local-first-child-login privacy assertion: the parent's key must be absent while the existing sibling stays signed in. That assertion remains unchanged.

The local child transition requested a reload before the asynchronous parent-key deletion committed. In the controlled held-IDB trace, memory removal happened first, the page reloaded before the delete transaction, then the **new document's bootstrap reader** read and reapplied the still-persisted parent key. A timing-altering observational trace had passed; it was not treated as a repair. Separately held actual pre-logout read snapshots reproduced key resurrection after both individual and all-key logout because removal did not invalidate their old mutation authority.

Removal now invalidates older read attempts immediately and reports actual durable-delete success/failure. Parent logout still locks and clears memory/session immediately. The local child transition awaits successful deletion before reloading. Failure prevents the transition and uses the existing safe storage-unavailable message; the existing child session remains. An epoch guard prevents delayed navigation after another session action. Inspection found no other key-removal caller immediately reloading. No module, admission, E1, deletion-mutex or CSS rule changes.

**Current focused result: 20/20 distinct cases**, zero skips/cancellations: original local-login privacy case1/1 unchanged; native F0118/8 (previous4 plus held deletion success/failure and held old individual/all-logout reads); module/exact-source/UI8/8; existing post-login/stale-logout case1/1; both earlier CI originals2/2. A new complete CI and independent review remain pending. The earlier red full runs, natural reproduction and controlled negative cases remain historical. [Exact current commands, names, hashes and counts](test-results.json).

The historical one-guard image equivalence applies to9bc52f4 only. The updated [projection](source-equivalence.json) also accounts for the four later key/logout/handoff functions, verifies all other index bytes, and retains the actual six f50ad94 originals and metadata. BQ-3001 rendering/text/CSS remain unchanged; the new failure handling reuses existing login copy in a new caller context. No global claim that every screen's behavior is unchanged and no latest-head image claim.

## Earlier focused candidate proof

**The earlier candidate proof has green observations for 82 distinct cases across its recorded source stages**, counting repeat runs and the renamed/enhanced key case once. This is not a single 82-case run or full final CI. [Commands, exact counts, source hashes and retained red results](test-results.json).

| Recorded focused group | Result | Scope |
| --- | ---: | --- |
| Bridge, loading, storage and E1 modules | 62/62 | Before the final two shared key-cache references |
| Final cache isolation and storage modules | 34/34 | Includes exact current-source inverse and negative counterprobes |
| Existing browser/privacy/E1 selection | 10/10 | Before the final two shared key-cache references |
| Final actual native F-011 file | 4/4 | Header hang, body hang, old cached key hang, real rejection prefix before cancellation |
| Final exact UI/source retention | 1/1 | Old hidden/extra-content, role, count and completion guards retained |
| Original request-count cases | 2/2 | Assertions unchanged |
| Version and current release metadata | 5/5 | Same 0.166.0-beta |

The four native cases prove BQ-3001 at the real notice position, fresh requests after retry, no overlapping E1 batches, no late old state mutation, successful new empty child loading, and retention of real incomplete-operation rejection metadata until a later separate clean sync. Key tests also hold the old cached key promise across the new attempt. Module countercases cover foreign credentials/area/storage, zero-new populated areas, missing keys, denied access, unreadable/partial cache and default privacy readers.

The initial before-fix proof was red (0/1). Development also found an omitted exact bootstrap pin (0/1), adoption of an already-created rejected promise (9/10), omitted shared key caches (1/2), and a body fixture encountering a legitimate bodyless 304 after cache preservation (9/10). Those attempts remain historical red receipts. Their fixes retain exact guards and request counts; the body fixture now uses a real cold 200 response. No skips, raised timeouts or weakened security assertions were added. The earlier baseline's full CI belongs to `dcb6b40`, not this candidate.

## Six actual BQ-3001 views

The actual app renderer and build metadata were captured on clean **`f50ad94e310fe881eedb86f555664c7fa2551c40`**, tree **`8bd6ffd28f03205faa082974bf62dd97844855e7`**. A real native parent opening encountered a controlled never-settling fetch; the existing total deadline produced BQ-3001 and aborted that request. The actual help link then opened the explanation. Synthetic local accounts and encrypted local transport only; no fake DOM, observation injection, credentials or real child data.

| Language | Plain light CSS reference | Dark product theme | Honey light product default |
| --- | --- | --- | --- |
| English | [Original](bq3001-en-light-reference-390.png) | [Original](bq3001-en-dark-390.png) | [Original](bq3001-en-honey-390.png) |
| Deutsch | [Original](bq3001-de-light-reference-390.png) | [Original](bq3001-de-dark-390.png) | [Original](bq3001-de-honey-390.png) |

Plain light is the canonical CSS reference selected only by the test harness; the product has no added palette control. Dark uses system-theme emulation; Honey is the current default. Screenshots are unchanged complete `#aboutBody` element originals in a 390px browser viewport. Layout checks at **390 and 820px** passed for all six combinations without horizontal overflow, with the notice following the header and the actual help/action visible in the document. These are Chromium 141 browser proofs, not physical iPad/Safari or Peter-device captures. [Capture/source/renderer hashes, actual PNG dimensions, UTC times and computed-panel facts](metadata.json).

Only this new F-011 series was created. All eight historical E1 PNGs and their original metadata remain untouched and bound to their original capture commit.
