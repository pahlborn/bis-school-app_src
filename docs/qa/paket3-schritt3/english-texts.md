# English text inventory · 0.163.0-beta

New or materially changed UI text. `{name}`, `{n}`, `{who}` and dates denote live values. Reused field/button labels retain their existing translation; the G subject names come directly from SUBJECTS.

| Surface | English text |
| --- | --- |
| Settings grouping | “Settings for {name}”; “applies only to this child”; “Family settings”; “applies to all children and devices”; “Profile and school”; “Children and parents”; “Access details and devices” |
| Focused routes | “‹ Settings”; “Profile and school”; “This view is not available here.”; “applies to all children and devices · account required” |
| Profile summary | “Profile”; “Birthday”; “School and class”; “The grade determines the tasks.” |
| Extras | “What your child can choose alongside tasks, usually after a round with a star. Explain it to me appears for you on the overview.”; “on”; “off”. Existing names: Pisolala stories, Jokes, Word of the Day, Mystery Question, Explain it to me. |
| Birthday | “Only day and month, for your birthday greeting.”; parent: “Only day and month, for the birthday greeting.”; visible “Birthday”, accessible “Day” and “Month”. |
| Birthday validation | “Please choose a day and a month – or neither.”; “That day does not exist in {month}. Please choose another day.” |
| Profile clearing | “no emoji”; “Your child chooses an emoji in My profile; you can remove it here.”; “Each field can be cleared. Delete all data under Family › 🗑️ Delete or under About Big Quest › Export and delete data.” |
| Profile information | “First name, last name, birthday (day and month) and emoji. Your child enters them under ‘My profile’; you can add or change the name and birthday here. A teacher sees the name and birthday (day and month) only with your grant – so the teacher can tell children with the same first name apart. {storage sentence} Each profile field can be cleared separately.” Modern account: “These details sync across your family’s connected devices.” Local/live mode: “Stored only on this device.” Child modern footer: “Synced with your family.” Local child footer stays “This stays on this device.” DE modern: “Die Angaben werden auf den verbundenen Geräten Ihrer Familie abgeglichen.” DE local: “Die Angaben liegen nur auf diesem Gerät.” |
| Grants | “User name of the person you want to grant access to (e.g. the teacher)”; “Learning progress · always included”; “Evaluations”; “This person is not available for a grant on this device. Check the user name.” The unverified “Only teachers…” promise is removed. |
| Grants introduction | “A teacher or the admin sees your child’s progress, name, birthday (day and month), class and school only if you allow it here – for a limited time, read-only, and you can end it any time.” |
| Grant consent template | “You give {who} access for {days} days to: {learning progress [and Evaluations]}. {who} will see your child’s first and last name and birthday (day and month) (and the grade, class and school, if entered), but not the emoji or settings. {who} cannot change anything. You can end this at any time. What {who} has seen until then cannot be unseen.” |
| Teacher banner | “Teacher view · read-only · access until {DD.MM}” |
| Backup summary/counts | “Last backup”; “never”; “Saves answers, stars, badges, practice sheets, settings and recordings as a file.”; “{n} answers · {n} practice sheets · {n} recordings” |
| Restore preview | “The current progress is replaced. You can undo this once afterwards.”; “Earned titles, stars, badges and the knowledge tree stay. A first discovery bonus is never awarded again.” |
| Restore completion | “✓ Restored: {counts}. Titles, stars and badges stay as they were.”; “✓ The progress from before the restore is back.” |
| Restore failure | “BQ-5001 · This is not a Big Quest backup.”; “BQ-5002 · This backup belongs to a different child.”; “BQ-5003 · The file is damaged or was changed.”; “BQ-5003 · Restore could not be completed. Your previous progress stays.”; “BQ-5003 · Could not undo the restore. Your previous progress stays.”; “BQ-5003 · Restore failed. The recordings could not be recovered. Keep your backup file.”; “BQ-5003 · Undo failed. Check your recordings and keep your backup file.” |
| BQ-5001 help | “Not a Big Quest backup”; “The selected file is not a Big Quest backup.”; “Your child’s current learning record stays. Nothing was restored.”; “Choose the JSON file created with ‘Back up now.’” |
| BQ-5002 help | “Backup belongs to a different child”; “The backup belongs to a different child from the one selected here.”; same no-change message; “Select the matching child and open the backup there again.” |
| BQ-5003 help | “Backup is damaged or changed”; “Big Quest could not verify this file’s checksum or contents.”; same no-change message; “Choose an unchanged copy of the backup, or create a new backup on your child’s device.” |
| Family/device choice | “✅ {name} is added · Where will your child practice?”; “On a separate device”; “On this device”; “You will be logged out, and your child’s first login opens here. This device is already connected.”; “Log in on this device” |
| Parent invitation | “On the other parent’s device, point the camera at the code (or tap ‘📷 Scan QR code’ in Big Quest). Then they choose their own password. Not here? Save the invitation as an e-mail draft and send it yourself.” |
| Mail confirmation | “You are leaving Big Quest. Save the invitation as an email draft?” |
| Neutral invitation wording | “They then see the same children as you. Choose their user name – …”; “Without a camera: type the user name and the start code.” |
| User name terminology | “User name” replaces Login name; “Your user name is already there. Choose your own password – your device suggests a strong one and remembers it. It works on all your devices.”; “This user name is taken. Please choose another one.”; “The user name does not match – nothing was deleted.”; “To confirm, type the user name: {name}”. Invitation/recovery exports likewise use “Your user name” / “User name” / “enter your user name”. |
| Neutral guidance | “Don’t calculate for your child. Ask: ‘What do you know, what is missing?’ and let your child jump on a number line.”; “While cooking or crafting, let your child say the steps in the ‘man’ form.”; “Clap a rhythm together and let your child copy it.” |
| First steps | Add the child, then select “Log in on this device”, or use the start QR/user name/start code on the child’s device. Neutral wording for the second parent. |
| G controls | “{available} of {total} quests available”; “All quests in {subject}”; “on”; “partial”; “off”. Manual quest selection keeps its existing checkbox labels. No renamed Practise Today label in this step. |
| G5 loading | Existing “{loaded} of {total} loaded …” / “{loaded} von {total} geladen …” now follows the saved account language during loading. |
| G6–G7 | Existing Automatic/Manual and Automatisch/Manuell labels and confirmation text remain; the active choice uses the existing `on` class. Changing language keeps the visible quest in place. |
| Teacher help | Existing About Big Quest / Über Big Quest content is reachable under Help / Hilfe, with no settings button. No new About/privacy wording. |
| F | “Thanks!” (brief live status) |
| Export explanation | “Birth years are omitted from this export, including historical event copies. Stored signed history is unchanged.” |

Release-note English is recorded verbatim in `werkzeug/releases.mjs`; new D role/security/product limits are explicit there. No new visual tokens or translation architecture.
