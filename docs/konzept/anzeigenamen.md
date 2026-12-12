# Display names · Anzeigenamen

Peter authorized implementation on 12 December 2026. PR #422 started from 56f5172. Integration under #423 brings 0.166.5-beta onto 4bd62b6 after #420 and #421. The family form keeps its invitation language selector alongside the optional name.

Parents, teachers, and admins edit their own optional display name in Menu › My profile. It is an own `person_set:displayName` value in the existing encrypted `person:<id>` area and syncs through the existing account/device mechanism. No device or selected-child value is used as a fallback. Clearing stores an explicit empty value and shows the user name. Existing accounts without a value show their user name.

Children reuse `profile_set:name` and `lastName` in the existing authorized child profile. No second child-name field is introduced. Their profile button uses the first name, then their user name. Person choices retain the user name; grants continue to request and resolve the user name. Family membership `name` remains the login name, including in exports and password reset.

Both parent invitation paths carry the optional label in the existing encrypted, issuer-signed invitation. Registration keeps the suggested name privately with the opened account until its own device is admitted. After that admission, the account writes its own initial profile event and syncs it through the existing transport. Before admission, Save stays disabled with a sync hint. Edited form input is retained during sync. The issuer cannot write another adult’s person area. Later login or device sync does not reapply the initial invitation name, so rename and clear persist.

Names label existing data only. Equal names are allowed. IDs, family anchors, membership, roles, data selection, grants, authorization, key holders and account lookup are unchanged. Names do not grant rights and are rendered through escaped HTML/native text or input values. There is no global name index and no new name/profile read permission. Another adult’s current private name is intentionally not fetched for family or grant lists.

DE: Erwachsene ändern unter Menü › Mein Profil ihren eigenen freiwilligen Anzeigenamen. Leer zeigt den Benutzernamen. Kinder behalten ihre vorhandenen Namensfelder. Namen werden nur innerhalb der bereits berechtigten Bereiche gespeichert und abgeglichen. Doppelte Namen sind möglich; technische Identitäten, Familien, Rollen und Rechte ändern sich dadurch nicht. Es gibt keinen zusätzlichen allgemeinen Namensabruf.
