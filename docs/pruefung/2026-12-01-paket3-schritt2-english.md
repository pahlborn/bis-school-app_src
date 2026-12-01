# New English strings · Paket 3, Schritt 2

English additions are listed here for PR #344. Existing school names, quest names, ratings, help copy and `PARENT_PRACTICE_NAME` are reused; this does not rename Practise Today. Brackets below denote dynamic values.

## Navigation, focus and access

- Evaluations & Practice Settings; 🎯 Practice settings; ‹ Evaluations & Practice Settings; ‹ Overview
- applies only to this child; Bring in an evaluation; No evaluation brought in yet.; brought in; All evaluations ›
- How Big Quest chooses tasks for “[practice name]” and practice sheets.
- Automatic: Big Quest chooses. Manual: you choose.
- 8 questions per round · one setting for all subjects
- No evaluation brought in yet: Big Quest chooses focus topics from practice progress.
- Focus topics; chosen by you; Practice status [RS/C]; Starter set; You can choose quests below.
- More Learning goals for extra practice; extra practice; next in line; paused
- Practice this first; Stop extra practice; Resume extra practice; Completed
- In Manual mode, extra Learning goal practice is paused. Progress stays saved and continues when you return to Automatic.
- Switch to Automatic; Learning goals come from evaluations. Standards rated M do not receive extra practice.
- Why in focus; practice status RS/C; kept open by you; completed according to the evaluation
- Are you sure? In Manual mode, you choose the focus topics. Big Quest stops adjusting them and pauses extra Learning goal practice.
- Are you sure? Your selection will be discarded, and Big Quest will manage practice settings and task selection.
- Choose focus quests manually; Only available quests appear here. A selection switches to Manual after confirmation.
- Turn on quests; Starter quests are available right away. You can turn on more when they come up at school or your child wants to explore.
- in focus; quests available; of; Studio; always available; no quest available yet; Grade [number]
- Numbers & arithmetic; Data; Multiplication & fractions; Measuring & geometry
- The teacher names this topic in Areas of Development. Big Quest includes it in practice once you turn it on.
- New in Big Quest.; New
- Me as a Learner and Events are always available. Studios keep their own activities and do not supply Practise Today questions.
- Create a sheet with “Practice sheet” on your child’s start page or with a quest in the subject view.
- Adjust in Evaluations & Practice Settings ›; applies to all subjects

## Evaluation and privacy

- Get the text; Paste or From Toddle; Paste text; Check before sending; Check preview; Confirm · only then is it saved
- Big Quest replaces names on this device. You give permission for each evaluation.
- This view is not included in your grant.
- Evaluation text; Sanitized text; Big Quest brings in the evaluation open in Toddle directly.
- The children’s profiles are still loading. Try again before sending text.
- Big Quest sends this text to Claude (Anthropic, USA). Claude matches it to quests. Big Quest has already replaced names with [Name].
- Permission applies only to this evaluation. Check for other personal details, too.
- Privacy policy; I agree, send to Claude; Claude is processing …; ‹ Back
- Update the iPad shell to send text to Claude with permission for each evaluation. Until then, enter the details locally below.
- Claude is available in the current iPad shell. Enter the details locally here.
- Or enter the details yourself below. This sends nothing to Claude.
- Mapping · no additional Learning goal; Effect in Big Quest; locked · included only once turned on; Turn on; no additional practice focus; withdrawn
- Focus is set to Manual. This evaluation does not change it.
- Confirmed; Learning goals; Instructions; Teacher feedback; Assessment Criteria (original quoted headings)
- Evaluation with Claude (optional): In the current iPad shell, parents can send evaluation text to Claude (Anthropic, USA) to match it to quests. Big Quest replaces known first and last names of all family children and common teacher-name patterns on this device with [Name]. Only after reviewing the editable text and explicitly giving permission for this one evaluation does the shell send that text to Anthropic. Sending stays blocked if children’s profiles are missing. Manual entry stays local and needs no Claude permission. A preview is saved in the school area only after confirmation.
- You decide under “Evaluations & Practice Settings”: “Practice this first,” “Stop extra practice,” or “Resume extra practice.”
- Native guard/recovery messages: Review this evaluation and give permission again.; Evaluation permission could not be verified.; Evaluation cancelled.; Review a new evaluation. Additional native guard messages: Review this evaluation and give permission first.; Invalid evaluation context.; Invalid cancellation.; Invalid evaluation review.; Evaluation review is no longer current. Existing app/device/form and empty-form errors keep their bilingual wording.

## Child requests, branding and loading

- These quests open when your grown-up turns them on. Did you already do one at school? Tell us!
- We did this at school!; ✓ Asked; Thanks for telling us! 🙌
- Your grown-up will see that you already did [quest] at school and can turn it on.
- Thanks for telling us (dialog label); OK
- [Name] said on [date]: “We did this at school!”; [Name] says: “We did this at school!” · [quest]
- [Name] reported [count] topics already covered at school.; View ›; Not now
- Big Quest; Hi, [name]! 👋; Hi there! 👋; My profile; Grade [number]; 🆕 New!
- Welcome to Big Quest; One moment … Getting your things ready.; [n] of [m] loaded …
- ⏳ Your children’s learning records are still loading …; Try again; Messages and solutions
- BQ-3001 · Progress could not be loaded
- What happened?; Big Quest could not fetch your children’s data from storage just now.
- What does this mean for your child?; Nothing is lost; your child can keep practicing on their device.
- What you can do; Check your internet connection, tap “Try again,” or open Big Quest again later.

The EN/DE release paragraphs are in `werkzeug/releases.mjs`; the handbook note includes protocol-version and physical-device boundaries. They form part of this English-copy review.

Existing “Focus topics” help now points to “🎯 Practice settings”; its ⓘ remains reachable beside the moved focus list.
The strict saved-cache reader uses the diagnostic “Progress cache could not be read.”; the parent-facing failure remains the bilingual BQ-3001 notice and Messages and solutions recovery.
Result-page slim-header back button: “Back to quests” (accessible label); existing “Play again” and “Choose a quest” actions remain.
