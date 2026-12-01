# Neue englische Texte · Paket 3, Schritt 1

Amerikanisches Englisch als Leitsprache; deutsche Übersetzungen im Code. Dynamische Namen/Zahlen sind hier als [name]/[n] geschrieben. Elternname der täglichen Runde aus einer Stelle `PARENT_PRACTICE_NAME`; derzeit `Practise Today`. Vorhandene unveränderte Questsätze werden hier nicht erneut zur Entscheidung gestellt. First-step copy is Peter’s explicit temporary wording from 30 Nov 2026; no same-device feature is claimed.

## Übersicht und Fachansicht · index.html, src/module/elternuebersicht.mjs

- Your last visit: [date] / first visit
- How is [name] doing? / Subjects / More
- [free] of [total] quests available
- Practice status details / Practice status in Big Quest
- not practiced yet
- outlined = starting point from the teacher’s evaluation until your child has answered at least six questions in this quest
- [quest] › (individual quest link)
- Assessment / Evaluation [date] ›
- No evaluation for this topic yet.
- Learning goal · extra practice / next in line
- Evaluation → Practicing → Reach M / Reached M → Held
- Held: [n] of 6 correct on the first try
- growing / secure since [date] / Extending since [date] / New (retained highest achievement; legacy without “since”)
- still the starting point from the evaluation
- [n] of 6 answers – then Big Quest uses its own practice evidence
- Latest [n] grade-level tasks: [right] correct on the first try ([percent] %)
- How you can help [name]
- Goal / What [name] is practicing / What often helps / Questions that help / How school shows it / Ideas for home
- [right] of [n] correct on the first try / Example
- Missing parts / Place value / Benchmark numbers / Rounding / Explain rounding
- View tasks / Back to the subject
- This is how [name] sees these tasks. Your answers are not saved.
- Coming up · [n] quests not available yet
- These quests follow the same order as for your child. Turn on a quest to include it in practice, even if it has not come up at school yet.
- Turn on / All subjects: turn on quests ›
- [quest] is available and now appears with the open quests. / Undo
- Make quests available · all subjects
- Focus · Automatic / Manual · applies to all subjects
- Choose focus quests / Subject summary
- Practice this one first / Stop extra practice / Practice it again
- Learning goals come from the teacher’s evaluations. You can see this summary – and, with your permission, a teacher.
- Rounding to tens, hundreds and thousands – with the number line and the halfway point.
- Round to the nearest ten, hundred and thousand and explain how you know.
- The summary is for guidance only; Big Quest cannot take responsibility for learning success or for decisions.
- Choosing a quest in the focus controls switches to “Manual”. (Existing focus explanations otherwise preserved; daily-round name inserted from the shared constant.)
- Explain it to me (src/module/tagesinhalte.mjs)

## Hilfe · index.html, vollständig einschließlich iPad-Frage

The following is extracted from the rendered English help with all accordions open and the native-import capability present. Existing teacher/admin role guides stay separate and unchanged. “Data and security” intentionally has no further-reading link: no matching available concept section; Privacy stays in Settings → About Big Quest. No “User manual” subtitle or separate handbook is introduced.

👋 First steps
Add your child

Add your child. Create the start QR code and scan it with your child’s device – or enter the user name and start code there. Add other children in the same way; invite a second parent if needed.

Family ›
Profile and school (optional)

Your child usually enters these details in My profile and My school. Your child’s name appears in the greeting, the birthday brings a greeting, and the grade determines the tasks. Class and school are optional; a teacher sees these details only with your permission.

Personal settings ›
Import an evaluation (optional)

Your child can start right away. If you import an evaluation from Toddle, Big Quest uses the teacher’s assessment to choose difficulty and focus.

Evaluations ›
Check the focus (optional)

See where “Practise Today” gets most of its tasks. You can make more quests available and choose the focus yourself.

Practice settings ›
Calendar reminder (optional)

Choose weekdays and a time. Big Quest creates a calendar file; the reminder then comes from your own calendar.

Calendar reminder ›
Give a teacher access (optional)

If a teacher should follow along, grant access for a limited time, with read-only permission that you can end at any time. This requires an account.

Access & grants ›
Back up regularly

A backup file protects the learning record, for example when changing devices. It is best to make the backup on the device your child uses.

Backup & data ›
Quick answers
What do the colors mean?

They show practice status in Big Quest using the same levels as the evaluation: Extending (E) · Meeting expectations (M) · Consolidating (C) · Requires support (RS) · gray for not practiced yet. An outline marks the starting point from the evaluation until your child has answered six questions in that quest. The school makes the assessment.

Learn more ›
How does Big Quest choose tasks?

“Practise Today” takes most tasks from the focus: the teacher’s Areas of Development, the current Learning goal, and quests where practice helps. In the subject view, you can choose focus topics yourself (Manual). Big Quest then stops adjusting those focus topics; it still selects reviews, discovery tasks, and the challenge. Evaluations & Practice Settings ›

Learn more ›
Why are some quests not available yet?

The first quests in each subject are available at the start. Make more available when they come up at school. Evaluations & Practice Settings › Make quests available ›

Learn more ›
What is a Learning goal?

A standard that the teacher assessed as Consolidating (C) or Requires support (RS). Big Quest practices one at a time until your child reaches and retains it (5 of 6 tasks correct independently).

Learn more ›
What are stars, titles, and badges for?

Stars reward tasks where practice helps. Titles show how many quests your child can do securely. Badges recognize courage, perseverance, and curiosity, even when something does not work out. The knowledge tree grows with each secure quest: Every quest makes you grow. Perseverance, courage, and growth are recognized. Achievements stay.

Learn more ›
How do I import an evaluation?

Evaluations & Practice Settings › Import an evaluation ›: paste text from Toddle or choose “From Toddle” on the iPad, check the preview, and confirm. Nothing is saved until you confirm. You can correct or withdraw an evaluation in its details. Which quest practices which standard? ›

Learn more ›
How can I support my child?

Short, frequent practice works best. It often helps to ask how the class does it and continue from there, for example, “Show me your first step.” Each subject has ideas under “How you can help your child.”

Learn more ›
How do I log in?

Choose “I’m a parent or teacher,” enter your username and start code or open your start link, and then choose your own password. Your child uses “I’m a student” and your child’s own start code.

How do I connect another device?

⚙️ Settings › Family settings › My devices › › “Connect another device.” Scan the QR code or open the link on the new device.

Big Quest on the iPad with Swift Playgrounds

After an update, reconnect the iPad once; the connection then stays. Only this iPad edition can import an evaluation directly from Toddle.

How do I back up my child’s learning record?

⚙️ Settings › Settings for your child › Backup & data › › “Back up now.” You can keep the file in Files, for example.

Who can see my child’s learning record?

Your family. A teacher or the admin can see your child only with your permission: for a limited time, read-only, and revocable at any time. ⚙️ Settings › Settings for your child › Access & grants ›

Forgot your password?

On the login page, choose “Forgot your password?” and use your recovery code to choose a new password. Lost the code, too? See BQ-2001 under “Messages and solutions.” For your child: ⚙️ Settings › Family settings › Family › › “🔑 New password.” The learning record stays.

🛠️ Messages and solutions

If Big Quest shows a message with a code (BQ-…), find its meaning and what you can do here.

BQ-1001 · Data update could not be completed
What happened?

Big Quest reorganizes the saved data once on each device. It copies everything and checks each value. If that fails, Big Quest undoes the entire change and keeps using the previous storage.

What does this mean for your child?

Nothing is lost. Your child can keep practicing; practice status, stars, badges, and titles are up to date. Until the update succeeds, some features on this device are limited: the grown-ups area shows only the child currently logged in, teacher grants cannot be used, and “Who’s here?” is unavailable at login.

What you can do

Open Big Quest in only one window and avoid private browsing. Free up storage on the device, for example, by removing photos or apps you no longer need. Back up the learning record: ⚙️ Settings › Settings for your child › Backup & data › › “Back up now.” Choose “Try again.” Big Quest reloads and retries the update.

Try again
BQ-2001 · Lost access
What happened?

You cannot enter the grown-ups area because you have forgotten your password and lost your recovery code.

What does this mean for your child?

Your child can keep practicing. The learning record stays.

What you can do

Look for the recovery code in your password manager or files. Big Quest offered it as a file when you set your first password. If you no longer have it, contact the admin. The admin checks your request and helps you regain access.

This information is also on the login page under “❓ Help.”

Learn more

Practice settings
Focus, Learning goals, practice status

Rewards
Stars, titles, badges, knowledge tree

Evaluations
Importing and how Big Quest uses them

Data and security
Sync, backup, grants

📖 Big Quest principles

Be curious. Be brave. Keep growing.

Big Quest helps families practice. Decisions stay with the school, parents, and children.

## Optionaler Support · derzeit unsichtbar, zentrale Adresse leer

- You are leaving Big Quest. Your email app opens with the prepared message. You can edit it before sending.
- Report by email
- The email includes the code, version, device, browser, and date, with no child data. You can edit it before sending.
- Prepared metadata labels: Big Quest / Device / Browser / Date / What happened?

## Alter Leitfaden: im neuen Kurzteil nicht mehr als eigene Schritte enthalten

Setup in Safari / Add to Home Screen; password-manager suggestion and device-only password statement; siblings’ “Who’s here?”; choosing a child at the top and logging out afterward; monthly backup interval; the exact shared profile-field list and hidden emoji/settings; five failed logins / 30-second delay; keeping codes/links private. Existing concept “Guide for grown-ups” text remains in source pending the handbook reconciliation; teacher/admin role guides remain available. In modern account builds, the old start-code-only recovery instructions are replaced by the recovery-code/BQ-2001 guidance. The legacy build retains its actual start-code route. No storage/login logic changes.


## Ergänzung aus dem Korrekturfreeze: BQ-2001 ohne Anmeldung

Die folgenden Texte sind jetzt auch auf der tatsächlichen Anmeldeseite unter ❓ Help erreichbar. Die moderne Kontenfassung verwendet dieselben englischen BQ-2001-Sätze wie der Elternbereich; der weiterhin unterstützte ältere Anmeldeweg besitzt keinen Recovery-Knopf und beschreibt deshalb korrekt seinen Startcode-/Admin-Weg. Keine Anmeldung oder Elternrechte nötig, keine geänderte Loginlogik.

Shared headings:

- BQ-2001 · Lost access
- What happened?
- What does this mean for your child?
- What you can do

Modern account help (same copy as the parent issue):

- You cannot enter the grown-ups area because you have forgotten your password and lost your recovery code.
- Your child can keep practicing. The learning record stays.
- Look for the recovery code in your password manager or files. Big Quest offered it as a file when you set your first password. If you no longer have it, contact the admin. The admin checks your request and helps you regain access.

Supported legacy login and parent-help variant:

- You cannot log in with your password or start code.
- Your child can keep practicing. The learning record stays.
- Try your start code. If it is no longer available or does not work, contact the admin for a new one. Your child’s learning record stays.
- Log in with your start code. If it is no longer available or does not work, the admin can provide a new start code. See BQ-2001 under “Messages and solutions.” Your child’s learning record stays.

Two pre-existing evaluation exercise labels now take the daily-round name from the same constant; their wording and builders stay unchanged:

- Practise two-step subtraction in [parent practice name]
- Practise rounding by comparing distances in [parent practice name]

“Learn more ›” targets remain centralized. Date badges now wrap at narrow widths; this changes no wording.

## Freigegebener Zusatz vom 01.12.2026 · Release-Hinweis

- The Advent calendar appears below the subjects from December 1 through December 24. After that, it disappears without leaving an empty panel.
