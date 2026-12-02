# CSS-Fundstellen – statischer Index

Basis: `01a998e1fc20453988b8a53641826ac83f0a27e5`. Nur drei Style-Blöcke aus index.html; keine Inline-Stile oder Laufzeitwerte. Zählung: einzelne Deklaration je Regelsatz, nicht DOM-Instanz. Bereich = aus Selektor abgeleitete vorläufige Zuordnung, keine bestätigte Seitennutzung. Zeile = Beginn des Selektorsegments; bei Mehrfachregeln auf einer Zeile identisch. Überschreibungen und Medienregeln sind enthalten, nicht als gleichzeitig wirksam zu verstehen.

## Eltern

| Eigenschaft | Wert | Anzahl | Fundstellen (index.html) | Variable? |
|---|---|---:|---|---|
| background | `#2DB37A` | 2 | `.pdots i.m` L195; `.psw[aria-pressed=true] i` L231 | nein |
| background | `#5468E8` | 1 | `.pdots i.e` L195 | nein |
| background | `#568466` | 1 | `.paccuracy i` L21 | nein |
| background | `#C2364F` | 1 | `.pgapbar i` L225 | nein |
| background | `#C5CEDB` | 1 | `.pdots i.na` L195 | nein |
| background | `#DDF4FF` | 1 | `.ptag.school` L218 | nein |
| background | `#E3F6EA` | 1 | `.pgap.done` L224 | nein |
| background | `#E3F6EC` | 1 | `.pst.m` L198 | nein |
| background | `#E45858` | 1 | `.pdots i.rs` L194 | nein |
| background | `#E7E9FF` | 1 | `.pst.e` L198 | nein |
| background | `#EEF1F5` | 1 | `.pst.na` L198 | nein |
| background | `#F0A23B` | 1 | `.pdots i.c` L195 | nein |
| background | `#F1EEFF` | 2 | `.pst.mix` L198; `.phdr-test` L276 | nein |
| background | `#F4F7FF` | 2 | `.phelp` L225; `.phelpq` L234 | nein |
| background | `#FDE7EC` | 2 | `.ptag.gap` L219; `.pgap.on` L224 | nein |
| background | `#FDE8E8` | 1 | `.pst.rs` L197 | nein |
| background | `#FFF1DC` | 2 | `.pst.c` L198; `.ptag.need` L219 | nein |
| background | `#FFF6E5` | 1 | `.phelpq.need` L236 | nein |
| background | `#edf0f3` | 1 | `.paccuracy` L20 | nein |
| background | `#edf1f4` | 1 | `.ptag.focus` L20 | nein |
| background | `#edf5f4` | 1 | `.pgap.on` L611 | nein |
| background | `#f0f5f3` | 1 | `.pgap.done` L613 | nein |
| background | `#f2f5f7` | 1 | `.parent-preview-note` L21 | nein |
| background | `#f5f7f8` | 1 | `.pquest .phelpq` L21 | nein |
| background | `#faf8f1` | 1 | `.pquest .phelpq.need` L21 | nein |
| background | `#fff` | 2 | `.psw i::after` L230; `.pgapjourney` L613 | nein |
| background | `none` | 3 | `.plang button` L180; `.psw` L228; `.pstab` L392 | nein |
| background | `transparent` | 2 | `.pdots i.school-base` L19; `.pquest-link` L19 | nein |
| background | `var(--accent)` | 2 | `.plang button.on` L181; `.pnav .btn.primary` L182 | Nutzung |
| background | `var(--bg,#F6F8FC)` | 1 | `.phdr` L267 | Nutzung |
| background | `var(--line)` | 2 | `.pgapbar` L224; `.psw i` L229 | Nutzung |
| background | `var(--soft)` | 6 | `.ptag.gapwait` L220; `.pgap` L224; `.parent-guide` L243; `.phdr-kid` L271; `.pstab>tbody>tr.psdet>td` L380; `.about .note` L571 | Nutzung |
| background | `var(--surface)` | 17 | `.pquest` L19; `.ptopic` L31; `.plang` L179; `.psubject` L187; `.pcard` L200; `.pquest` L211; `.pfmode` L232; `.about-sec,.psec` L248; `.psheet` L257; `.phdr-kidsel` L281; `.pseval-document` L357; `.pseval-document :is(input,textarea,select)` L360; `.pseval-child` L371; `.psfilters select` L375; `.pstab>tbody>tr.psrow` L393; `.about` L566; `.about select` L580 | Nutzung |
| border | `0` | 8 | `.pquest-link` L19; `.pquest>summary .phead` L31; `.plang button` L180; `.psw` L228; `.pseval-document .pseval-fields` L365; `.pstab>tbody>tr.psrow>td` L394; `.pstab>tbody>tr.psdet>td` L397; `.about .gjstations>li` L624 | nein |
| border | `1px solid #bac5ce` | 1 | `.parent-preview-note` L21 | nein |
| border | `1px solid #cbdad6` | 1 | `.pgapjourney` L613 | nein |
| border | `1px solid var(--line)` | 5 | `.pquest` L19; `.ptopic` L31; `.pseval-document fieldset` L364; `.ppractice-subject,.ppractice-group` L562; `.about fieldset` L576 | Nutzung |
| border | `2px solid var(--line)` | 15 | `.plang` L179; `.psubject` L187; `.pcard` L200; `.pquest` L211; `.pfmode` L232; `.about-sec,.psec` L248; `.psheet` L257; `.phdr-kidsel` L281; `.pseval-document` L357; `.pseval-document :is(input,textarea,select)` L360; `.psfilters select` L375; `.pstab>tbody>tr.psrow` L393; `.pstab>tbody>tr.psdet` L396; `.about` L566; `.about select` L580 | Nutzung |
| border-bottom | `1px solid var(--line)` | 2 | `.pquest .phead` L20; `.pquest[open]>summary` L31 | Nutzung |
| border-bottom | `2px solid var(--line)` | 1 | `.phdr` L267 | Nutzung |
| border-color | `transparent` | 1 | `.ptopic-static` L33 | nein |
| border-color | `var(--accent)` | 1 | `.pnav .btn.primary` L182 | Nutzung |
| border-left | `2px solid #cdd8d5` | 1 | `.about .gjstations>li` L616 | nein |
| border-left | `3px solid #c5b88d` | 1 | `.pquest .phelpq.need` L21 | nein |
| border-left | `4px solid #F0A23B` | 1 | `.phelpq.need` L236 | nein |
| border-left | `5px solid var(--sun)` | 1 | `.about .note` L571 | Nutzung |
| border-left-color | `#28756a` | 1 | `.about .gjstations>li.done` L618 | nein |
| border-left-color | `transparent` | 2 | `.about .gjstations>li:last-child` L617; `.about .gjstations>li:last-child.done` L618 | nein |
| border-radius | `0 0 12px 12px` | 1 | `.pstab>tbody>tr.psdet` L396 | nein |
| border-radius | `10px` | 6 | `.parent-preview-note` L21; `.phelp` L225; `.phelpq` L234; `.pseval-document :is(input,textarea,select)` L360; `.psfilters select` L375; `.about select` L580 | nein |
| border-radius | `12px` | 10 | `.ptopic` L31; `.pgap` L224; `.phdr-test` L276; `.phdr-kidsel` L281; `.pseval-document fieldset` L364; `.pstab>tbody>tr.psrow` L393; `.ppractice-subject,.ppractice-group` L562; `.about .note` L571; `.about fieldset` L576; `.pgapjourney` L613 | nein |
| border-radius | `13px` | 1 | `.psw i` L229 | nein |
| border-radius | `14px` | 4 | `.pquest` L19; `.pfmode` L232; `.parent-guide` L243; `.psheet` L257 | nein |
| border-radius | `16px` | 5 | `.psubject` L187; `.pcard` L200; `.pquest` L211; `.about-sec,.psec` L248; `.pseval-document` L357 | nein |
| border-radius | `22px` | 1 | `.about` L566 | nein |
| border-radius | `4px` | 3 | `.paccuracy` L20; `.paccuracy i` L21; `.pdots i` L193 | nein |
| border-radius | `50%` | 1 | `.psw i::after` L230 | nein |
| border-radius | `999px` | 5 | `.plang` L179; `.pst` L195; `.ptag` L217; `.pgapbar` L224; `.phdr-kid` L271 | nein |
| border-top | `0` | 1 | `.pstab>tbody>tr.psdet` L396 | nein |
| border-top | `1px solid var(--line)` | 1 | `.pv-row` L226 | Nutzung |
| box-shadow | `var(--shadow)` | 2 | `.psubject` L187; `.about-sec,.psec` L248 | Nutzung |
| color | `#0B5876` | 1 | `.ptag.school` L218 | nein |
| color | `#0F6B43` | 2 | `.pst.m` L198; `.psheet.done .psheet-st` L262 | nein |
| color | `#263d38` | 1 | `.pgapjourney` L613 | nein |
| color | `#2F3BA8` | 1 | `.pst.e` L198 | nein |
| color | `#33654b` | 1 | `.pqmilestone.secure` L20 | nein |
| color | `#40505b` | 1 | `.ptag.focus` L20 | nein |
| color | `#4A5568` | 1 | `.pst.na` L198 | nein |
| color | `#4B3A9A` | 1 | `.pst.mix` L198 | nein |
| color | `#52636c` | 1 | `.pqmilestone` L20 | nein |
| color | `#795121` | 1 | `.pqmilestone.extending` L20 | nein |
| color | `#8A1C33` | 1 | `.ptag.gap` L219 | nein |
| color | `#8A4B00` | 3 | `.pst.c` L198; `.ptag.need` L219; `.psheet.open .psheet-st,.psheet.part .psheet-st` L261 | nein |
| color | `#9B1C1C` | 1 | `.pst.rs` L197 | nein |
| color | `#fff` | 2 | `.plang button.on` L181; `.pnav .btn.primary` L182 | nein |
| color | `inherit` | 3 | `.pwhere .psubject` L17; `.pbrand a` L34; `.psfilters select` L375 | nein |
| color | `var(--accent)` | 1 | `.about a` L572 | Nutzung |
| color | `var(--ink)` | 9 | `.pquest-link` L19; `.ptopic` L31; `.psubject` L187; `.psw` L228; `.phdr-kidsel` L281; `.pseval-document` L357; `.pseval-document :is(input,textarea,select)` L360; `.about .btn.small` L574; `.about select` L580 | Nutzung |
| color | `var(--muted)` | 10 | `.pglance-head small` L17; `.pwhere .pname small` L18; `.ptopic small` L33; `.pbrand small` L34; `.psec>summary small` L34; `.plang button` L180; `.ptag.gapwait` L220; `.psheet-st` L260; `.pstab>tbody>tr.psrow>td[data-l]::before` L395; `.about .small` L573 | Nutzung |
| color | `var(--on-world)` | 1 | `.about .btn.small.primary` L576 | Nutzung |
| color | `var(--world)` | 1 | `.pquest-link:hover` L19 | Nutzung |
| font | `400 .8rem var(--body)` | 1 | `.psec>summary small` L34 | Nutzung |
| font | `inherit` | 6 | `.pwhere .psubject` L17; `.pquest-link` L19; `.phdr-kidsel` L281; `.pseval-document :is(input,textarea,select)` L360; `.psfilters select` L375; `.about select` L580 | nein |
| font-family | `inherit` | 3 | `.plang button` L180; `.psubject` L187; `.psw` L228 | nein |
| font-family | `var(--display)` | 6 | `.pbrand strong` L34; `.pname` L191; `.pqn` L213; `.parent-guide summary` L244; `.about-sec>summary,.psec>summary` L249; `.phdr-who` L269 | Nutzung |
| font-size | `.65rem` | 1 | `.paccuracy span` L21 | nein |
| font-size | `.75rem` | 1 | `.pwhere .pname small` L18 | nein |
| font-size | `.76rem` | 1 | `.pglance-head small` L17 | nein |
| font-size | `.78rem` | 2 | `.pbrand small` L34; `.ptag` L217 | nein |
| font-size | `.82rem` | 2 | `.ptopic small` L33; `.pst` L195 | nein |
| font-size | `.85rem` | 5 | `.pdiag dl` L34; `.psheet-st` L260; `.phdr-kid` L271; `.psfilters label` L374; `.about .small` L573 | nein |
| font-size | `.86rem` | 1 | `.phelp-view .linkbtn` L21 | nein |
| font-size | `.92rem` | 3 | `.pline` L214; `.phelp` L225; `.phelpq` L234 | nein |
| font-size | `.95rem` | 2 | `.pstab` L377; `.psdet h4` L381 | nein |
| font-size | `.98rem` | 1 | `.about p,.about li` L569 | nein |
| font-size | `.9rem` | 2 | `.parent-preview-note` L21; `.psrub` L384 | nein |
| font-size | `1.05rem` | 5 | `.phelp-section>summary` L33; `.pname` L191; `.pqn` L213; `.about-sec>summary,.psec>summary` L249; `.phdr-icon` L272 | nein |
| font-size | `1.1rem` | 1 | `.pcard h2` L201 | nein |
| font-size | `1.35rem` | 1 | `.pbrand strong` L34 | nein |
| font-size | `1.3rem` | 1 | `.pnav-arrow` L33 | nein |
| font-size | `12px` | 4 | `.psubject-status .pst` L18; `.pqmilestone` L20; `.ptag.focus` L20; `.passessment .pst,.pstatus-row .pst` L20 | nein |
| font-size | `14px` | 1 | `.about .gjstations p` L619 | nein |
| font-size | `15px` | 1 | `.about .gjstations>li>b` L618 | nein |
| font-size | `16px` | 2 | `.phdr-kidsel` L281; `.pgapjourney h5` L614 | nein |
| font-style | `normal` | 1 | `.pst i` L196 | nein |
| font-weight | `400` | 4 | `.pwhere .pname small` L18; `.pstatus-row.pq2` L20; `.pst i` L196; `.psfilters select` L375 | nein |
| font-weight | `600` | 8 | `.pqmilestone` L20; `.phelp-section>summary` L33; `.parent-guide summary` L244; `.about-sec>summary,.psec>summary` L249; `.pseval-document label` L359; `.psfilters label` L374; `.pstab>tbody>tr.psrow>td[data-l]::before` L395; `.parent-standard summary,.parent-method summary` L581 | nein |
| font-weight | `700` | 15 | `.plang button` L180; `.pname` L191; `.pst` L195; `.about-sub>summary` L203; `.pqn` L213; `.ptag` L217; `.pq2` L221; `.psw` L228; `.phelpq>summary` L235; `.psheet-st` L260; `.phdr-who` L269; `.phdr-kid` L271; `.phdr-kidsel` L281; `.ppractice-subject>summary,.ppractice-group>summary` L562; `.about legend` L577 | nein |
| gap | `0` | 1 | `.about ol.gjstations` L615 | nein |
| gap | `10px` | 4 | `.psubjects` L186; `.pquests` L210; `.pv-row` L226; `.about-sec>summary,.psec>summary` L249 | nein |
| gap | `12px` | 5 | `.pglance-head` L14; `.pwhere .psubject` L17; `.ptopic` L31; `.pside` L199; `.pseval-document fieldset` L364 | nein |
| gap | `14px` | 1 | `.playout` L184 | nein |
| gap | `16px` | 1 | `.about ol.gjstations` L623 | nein |
| gap | `2px` | 1 | `.psfilters label` L374 | nein |
| gap | `3px` | 2 | `.pwhere .pname` L18; `.pschooldot` L280 | nein |
| gap | `4px` | 2 | `.pdots` L192; `.pqchips` L277 | nein |
| gap | `5px` | 2 | `.psubject-status` L18; `.pwhere .psubjects` L18 | nein |
| gap | `6px` | 8 | `.pnav` L178; `.ptags` L216; `.phdr` L267; `.phdr-kids` L270; `.phdr-act` L274; `.pqchip` L278; `.pseval-document label` L359; `.psfilters label.pscheck` L376 | nein |
| gap | `6px 10px` | 1 | `.psheet>summary` L258 | nein |
| gap | `7px` | 1 | `.about .gjstations>li>b` L625 | nein |
| gap | `8px` | 8 | `.pquest>summary` L30; `.psubject` L187; `.phead` L212; `.pq3` L222; `.psw` L228; `.about-menu` L247; `.psecs` L256; `.phdr-row` L268 | nein |
| gap | `8px 12px` | 1 | `.psfilters` L372 | nein |
| grid-template-columns | `1fr` | 1 | `.about ol.gjstations` L615 | nein |
| grid-template-columns | `minmax(0,1fr)` | 1 | `.playout` L184 | nein |
| grid-template-columns | `minmax(0,1fr) 340px` | 1 | `.playout` L186 | nein |
| grid-template-columns | `repeat(4,minmax(0,1fr))` | 1 | `.about ol.gjstations` L623 | nein |
| grid-template-columns | `repeat(auto-fill,minmax(180px,1fr))` | 1 | `.psubjects` L186 | nein |
| height | `100%` | 1 | `.pgapbar i` L225 | nein |
| height | `10px` | 1 | `.pgapbar` L224 | nein |
| height | `14px` | 1 | `.pdots i` L193 | nein |
| height | `20px` | 1 | `.psw i::after` L230 | nein |
| height | `24px` | 1 | `.ppractice-subject input,.ppractice-group input` L562 | nein |
| height | `26px` | 1 | `.psw i` L229 | nein |
| height | `30px` | 1 | `.paccuracy` L20 | nein |
| height | `9px` | 1 | `.paccuracy i` L21 | nein |
| line-height | `1.4` | 1 | `.about .gjstations p` L619 | nein |
| line-height | `1.55` | 2 | `.phelp-view p` L21; `.about` L566 | nein |
| margin | `0` | 4 | `.pquest>summary .phead` L31; `.pseval-document .pseval-fields` L365; `.about ol.gjstations` L615; `.about .gjstations>li` L616 | nein |
| margin | `0 0 4px` | 1 | `.pschool h3` L280 | nein |
| margin | `0 0 4px 20px` | 2 | `.psdet ul` L383; `.pspend ul` L388 | nein |
| margin | `0 0 5px` | 1 | `.pgapjourney h5` L614 | nein |
| margin | `0 0 8px` | 1 | `.phdr` L267 | nein |
| margin | `0 12px 10px` | 1 | `.psheet>.sheetrow,.psheet>p` L259 | nein |
| margin | `10px 0` | 3 | `.pglance` L204; `.about .note` L571; `.about fieldset` L576 | nein |
| margin | `10px 0 14px` | 1 | `.pschool` L279 | nein |
| margin | `10px 0 2px` | 1 | `.psdet h4` L381 | nein |
| margin | `10px 0 6px` | 1 | `.psfilters` L372 | nein |
| margin | `12px 0` | 2 | `.pquest` L19; `.ppractice-subject,.ppractice-group` L562 | nein |
| margin | `12px 0 15px` | 1 | `.paccuracy` L20 | nein |
| margin | `14px 0` | 2 | `.about-menu` L247; `.psecs` L256 | nein |
| margin | `14px 0 4px` | 2 | `.about h3` L568; `.pgapjourney` L613 | nein |
| margin | `14px 0 6px` | 1 | `.pwhere h3` L19 | nein |
| margin | `18px 0` | 1 | `.phelp-section` L33 | nein |
| margin | `18px 0 6px` | 1 | `.about h2` L567 | nein |
| margin | `20px 0` | 1 | `.phelp-view section,.pissues` L21 | nein |
| margin | `2px 0 4px` | 1 | `.psrub` L384 | nein |
| margin | `4px 0` | 1 | `.pglance p` L205 | nein |
| margin | `4px 0 6px` | 1 | `.phelpq-body ul,.pstuck` L238 | nein |
| margin | `6px 0` | 5 | `.pline` L214; `.pq2` L221; `.pgaps` L223; `.pgap` L224; `.about ul,.about ol` L570 | nein |
| margin | `6px 0 0` | 2 | `.pfmode .small` L233; `.about .gjstations p` L619 | nein |
| margin | `8px 0` | 7 | `.ptopic` L31; `.about-sub` L202; `.phelp` L225; `.pfmode` L232; `.phelpq` L234; `.psheet` L257; `.pseval-document fieldset` L364 | nein |
| margin | `8px 0 10px` | 1 | `.pnav` L178 | nein |
| margin-bottom | `12px` | 1 | `.parent-guide` L243 | nein |
| margin-bottom | `6px` | 1 | `.pcard h2` L201 | nein |
| margin-left | `0` | 1 | `.phdr .flags` L275 | nein |
| margin-left | `4px` | 1 | `.phelp-section>summary~*` L33 | nein |
| margin-left | `6px` | 1 | `.pschooldot` L280 | nein |
| margin-left | `8px` | 1 | `.ppractice-group` L562 | nein |
| margin-left | `auto` | 1 | `.phdr-act` L274 | nein |
| margin-right | `4px` | 1 | `.plang` L179 | nein |
| margin-top | `-6px` | 1 | `.pstab>tbody>tr.psdet` L396 | nein |
| margin-top | `0` | 1 | `.about h2:first-child` L568 | nein |
| margin-top | `10px` | 1 | `.pstab>tbody>tr.psrow` L393 | nein |
| margin-top | `18px` | 1 | `.pfmode` L21 | nein |
| margin-top | `2px` | 1 | `.psdet h4:first-child` L382 | nein |
| margin-top | `3px` | 2 | `.ptopic small` L33; `.psec>summary small` L34 | nein |
| margin-top | `6px` | 1 | `.pglance .pgmore` L205 | nein |
| margin-top | `8px` | 2 | `.pq3` L222; `.phdr .phdr-act` L562 | nein |
| max-width | `100%` | 12 | `.pqmilestone` L20; `.pquest .pqchips` L21; `.phdr-kid` L271; `.phdr-kidsel` L281; `.pseval-document label` L359; `.pseval-document :is(input,textarea,select)` L360; `.pseval-document legend` L366; `.pseval-document .btn` L367; `.psfilters label` L374; `.psfilters select` L375; `.psrub .pst` L387; `.about select` L580 | nein |
| max-width | `42%` | 1 | `.pquest .phead>.pqchips` L20 | nein |
| max-width | `54rem` | 1 | `.pseval-document` L357 | nein |
| min-height | `40px` | 4 | `.plang button` L180; `.phdr-kidsel` L281; `.psfilters select` L375; `.psfilters label.pscheck` L376 | nein |
| min-height | `44px` | 6 | `.psw` L228; `.phelpq>summary` L235; `.parent-guide summary` L244; `.ppractice-subject>summary,.ppractice-group>summary` L562; `.about select` L580; `.parent-standard summary,.parent-method summary` L581 | nein |
| min-height | `48px` | 2 | `.ptopic` L31; `.psheet>summary` L258 | nein |
| min-height | `52px` | 1 | `.about-sec>summary,.psec>summary` L249 | nein |
| min-height | `7rem` | 1 | `.pseval-document textarea` L363 | nein |
| min-width | `0` | 8 | `.pquest .phead>div:first-child` L20; `.pquest>summary .phead` L31; `.pseval-document label` L359; `.pseval-document :is(input,textarea,select)` L360; `.pseval-document fieldset` L364; `.psfilters label` L374; `.about fieldset` L576; `.about .gjstations>li` L616 | nein |
| min-width | `20px` | 1 | `.pseval-document .pseval-focus input` L362 | nein |
| min-width | `44px` | 2 | `.plang button` L180; `.phdr-icon` L272 | nein |
| padding | `0` | 7 | `.pquest>summary .phead` L31; `.pgaps` L223; `.pseval-document .pseval-fields` L365; `.psdet ul` L383; `.pspend ul` L388; `.about ol.gjstations` L623; `.about .gjstations>li` L624 | nein |
| padding | `0 0 0 13px` | 1 | `.about ol.gjstations` L615 | nein |
| padding | `0 0 22px 27px` | 1 | `.about .gjstations>li` L616 | nein |
| padding | `0 10px 8px` | 1 | `.phelpq-body` L237 | nein |
| padding | `0 16px 12px` | 1 | `.about-sec-body,.psec-body` L251 | nein |
| padding | `0 4px` | 1 | `.about legend` L577 | nein |
| padding | `10px` | 3 | `.pseval-document fieldset` L364; `.ppractice-subject,.ppractice-group` L562; `.about fieldset` L576 | nein |
| padding | `10px 12px` | 1 | `.parent-preview-note` L21 | nein |
| padding | `10px 14px` | 2 | `.parent-guide` L243; `.about .note` L571 | nein |
| padding | `10px 16px` | 1 | `.about-sec>summary,.psec>summary` L249 | nein |
| padding | `12px` | 3 | `.pquest` L22; `.psubject` L187; `.pseval-document` L357 | nein |
| padding | `12px 14px` | 3 | `.ptopic` L31; `.pcard` L200; `.pquest` L211 | nein |
| padding | `14px` | 1 | `.pgapjourney` L613 | nein |
| padding | `16px` | 1 | `.pquest` L19 | nein |
| padding | `20px 18px` | 1 | `.about` L566 | nein |
| padding | `2px` | 1 | `.pquest-link` L19 | nein |
| padding | `2px 0` | 1 | `.pstab>tbody>tr.psrow>td` L394 | nein |
| padding | `2px 10px` | 2 | `.pst` L195; `.phdr-kid` L271 | nein |
| padding | `2px 8px` | 1 | `.ptag` L217 | nein |
| padding | `4px 10px` | 1 | `.phdr-kidsel` L281 | nein |
| padding | `4px 6px` | 1 | `.psrub th,.psrub td` L385 | nein |
| padding | `4px 8px` | 1 | `.psfilters select` L375 | nein |
| padding | `6px 10px` | 3 | `.phdr-test` L276; `.pstab>tbody>tr.psrow` L393; `.pstab>tbody>tr.psdet>td` L397 | nein |
| padding | `6px 12px` | 1 | `.plang button` L180 | nein |
| padding | `8px` | 1 | `.pseval-document :is(input,textarea,select)` L360 | nein |
| padding | `8px 0` | 4 | `.pv-row` L226; `.phdr` L267; `.pseval-child` L371; `.parent-standard summary,.parent-method summary` L581 | nein |
| padding | `8px 10px` | 3 | `.pgap` L224; `.phelp` L225; `.phelpq>summary` L235 | nein |
| padding | `8px 12px` | 2 | `.pfmode` L232; `.psheet>summary` L258 | nein |
| padding-bottom | `0` | 1 | `.about .gjstations>li:last-child` L617 | nein |
| padding-bottom | `10px` | 1 | `.pbrand` L33 | nein |
| padding-bottom | `12px` | 2 | `.pquest .phead` L20; `.pquest[open]>summary` L31 | nein |
| padding-left | `1.2em` | 1 | `.phelpq-body ul,.pstuck` L238 | nein |
| padding-left | `22px` | 1 | `.about ul,.about ol` L570 | nein |
| padding-top | `8px` | 1 | `.pquest .pq3` L21 | nein |
| width | `100%` | 5 | `.pwhere .psubject` L17; `.pseval-document :is(input,textarea,select)` L360; `.pstab,.pstab>tbody,.pstab>tbody>tr,.pstab>tbody>tr>td` L390; `.psrub` L398; `.phdr .phdr-act` L562 | nein |
| width | `120px` | 1 | `.pgapbar` L224 | nein |
| width | `14px` | 1 | `.pdots i` L193 | nein |
| width | `20px` | 1 | `.psw i::after` L230 | nein |
| width | `24px` | 1 | `.ppractice-subject input,.ppractice-group input` L562 | nein |
| width | `40%` | 1 | `.psrub th:first-child` L386 | nein |
| width | `46px` | 1 | `.psw i` L229 | nein |
| width | `auto` | 1 | `.pseval-document .pseval-focus input` L362 | nein |
## Kind

| Eigenschaft | Wert | Anzahl | Fundstellen (index.html) | Variable? |
|---|---|---:|---|---|
| --accent | `#805212` | 1 | `#advent` L485 | Definition |
| --cord-start | `10px!important` | 2 | `#advent .advent-hanger:nth-child(n)` L525; `#advent .advent-hanger:nth-child(n)` L533 | Definition |
| --cord-start | `17px!important` | 1 | `#advent .advent-hanger:nth-child(3n+2)` L534 | Definition |
| --cord-start | `19px!important` | 1 | `#advent .advent-hanger:nth-child(4n+2),#advent .advent-hanger:nth-child(4n+3)` L526 | Definition |
| --cream | `#fff2df` | 1 | `#advent .door` L492 | Definition |
| --ink | `#193f38` | 1 | `#advent` L485 | Definition |
| --line | `#d8cab5` | 1 | `#advent` L485 | Definition |
| --muted | `#675337` | 1 | `#advent` L485 | Definition |
| --soft | `#f3eadc` | 1 | `#advent` L485 | Definition |
| --surface | `#fffdf8` | 1 | `#advent` L485 | Definition |
| background | `#17203399` | 1 | `.tree-dlg::backdrop` L477 | nein |
| background | `#c8a47f` | 1 | `#advent .advent-hanger:before` L491 | nein |
| background | `#f1ddbd` | 1 | `#advent .shape-nicholas` L510 | nein |
| background | `#fff2df` | 1 | `#advent .advent-open,#advent .advent-lock` L514 | nein |
| background | `#fff4da` | 1 | `.tree-sign` L477 | nein |
| background | `#fff8f0` | 1 | `#advent` L485 | nein |
| background | `#fffaf0` | 1 | `#advent .advent-story` L554 | nein |
| background | `#fffdf8` | 1 | `#advent #doorBody:not(:empty)` L516 | nein |
| background | `rgba(255,255,255,.45)` | 1 | `.today .icon` L314 | nein |
| background | `transparent` | 1 | `.tree-open` L477 | nein |
| background | `var(--bad)` | 1 | `.ord.wrong .badge` L440 | Nutzung |
| background | `var(--bad-soft)` | 1 | `.opt.wrong` L410 | Nutzung |
| background | `var(--c)` | 2 | `.world .icon` L116; `.subject .icon` L321 | Nutzung |
| background | `var(--good)` | 1 | `.ord.correct .badge` L439 | Nutzung |
| background | `var(--good-soft)` | 1 | `.opt.correct` L409 | Nutzung |
| background | `var(--line)` | 1 | `.progress` L466 | Nutzung |
| background | `var(--rk-bg)` | 1 | `.rank-path li.now` L299 | Nutzung |
| background | `var(--rk-bg,var(--soft))` | 1 | `.note-banner.rank-note` L294 | Nutzung |
| background | `var(--rk-bg,var(--surface))` | 1 | `.chipstat.rank-chip` L293 | Nutzung |
| background | `var(--soft)` | 5 | `.badge` L436; `.chk.on` L457; `.timer` L461; `.tree-legend` L477; `.badge-chip` L478 | Nutzung |
| background | `var(--surface)` | 10 | `.world` L114; `.world .quest-marker` L118; `.chipstat` L301; `.subject` L319; `.opt` L403; `.resultcard` L449; `.studio` L450; `.chk` L454; `.chk .box` L455; `.tree-dlg` L477 | Nutzung |
| background | `var(--w-mix)` | 1 | `.today` L312 | Nutzung |
| background | `var(--world)` | 3 | `.ord.picked .badge` L437; `.chk.on .box` L458; `.progress i` L467 | Nutzung |
| background-color | `var(--parcel)` | 1 | `#advent .door` L492 | Nutzung |
| background-image | `radial-gradient(#fff0cc45 1.7px,transparent 2px)` | 1 | `#advent .door` L492 | nein |
| background-image | `repeating-linear-gradient(15deg,transparent 0 27px,#fff0cc12 28px 38px)` | 1 | `#advent .shape-pouch` L505 | nein |
| background-image | `repeating-linear-gradient(84deg,transparent 0 24px,#fff0cc16 25px 35px)` | 1 | `#advent .shape-tall` L506 | nein |
| background-image | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 238' preserveAspectRatio='none'%3E%3Cpath d='M-10 2Q500 42 1010 2' fill='none' stroke='%23c9a077' stroke-width='2.5'/%3E%3C/svg%3E")` | 1 | `#advent .doors` L489 | nein |
| background-repeat | `repeat-y` | 1 | `#advent .doors` L489 | nein |
| background-size | `100% 184px` | 1 | `#advent .doors` L531 | nein |
| background-size | `100% 238px` | 1 | `#advent .doors` L489 | nein |
| background-size | `19px 24px` | 1 | `#advent .door` L492 | nein |
| background-size | `22px 26px` | 1 | `#advent .shape-round` L502 | nein |
| border | `0` | 3 | `.today` L312; `.tree-open` L477; `#advent .door` L492 | nein |
| border | `1px solid #204d40` | 1 | `#advent .advent-open,#advent .advent-lock` L514 | nein |
| border | `1px solid #d5c9b2` | 1 | `#advent .advent-story` L554 | nein |
| border | `1px solid #ecdcc9` | 2 | `#advent` L485; `#advent #doorBody:not(:empty)` L516 | nein |
| border | `1px solid var(--line)` | 2 | `.world .quest-marker` L118; `.tree-legacy` L477 | Nutzung |
| border | `2px solid #59432d` | 1 | `.tree-sign` L477 | nein |
| border | `2px solid #cca76b` | 1 | `#advent .shape-nicholas` L510 | nein |
| border | `2px solid var(--line)` | 11 | `.world` L114; `.rank-path li` L296; `.chipstat` L301; `.subject` L319; `.opt` L403; `.resultcard` L449; `.studio` L450; `.chk` L454; `.chk .box` L455; `.tree-dlg` L477; `.badge-chip` L478 | Nutzung |
| border | `2px solid var(--parcel)` | 1 | `#advent .bow:before,#advent .bow:after` L497 | Nutzung |
| border-color | `#9aa5b1` | 1 | `.badge-chip.silver` L479 | nein |
| border-color | `#b67c39` | 1 | `#advent .shape-nicholas .bow:before,#advent .shape-nicholas .bow:after` L513 | nein |
| border-color | `var(--bad)` | 1 | `.opt.wrong` L410 | Nutzung |
| border-color | `var(--good)` | 1 | `.opt.correct` L409 | Nutzung |
| border-color | `var(--rk-fg)` | 1 | `.rank-path li.now` L299 | Nutzung |
| border-color | `var(--rk-fg,var(--line))` | 1 | `.chipstat.rank-chip` L293 | Nutzung |
| border-color | `var(--sun)` | 1 | `.badge-chip.gold` L480 | Nutzung |
| border-color | `var(--world)` | 2 | `.chk.on` L457; `.chk.on .box` L458 | Nutzung |
| border-left-color | `var(--rk-fg,var(--sun))` | 1 | `.note-banner.rank-note` L294 | Nutzung |
| border-radius | `10px` | 1 | `#advent .advent-story img` L556 | nein |
| border-radius | `12px` | 6 | `.subject .icon` L321; `.tree-open` L477; `.tree-legacy` L477; `.tree-sign` L477; `.tree-legend` L477; `#advent #doorBody:not(:empty)` L516 | nein |
| border-radius | `14px` | 5 | `.rank-path li` L296; `.chipstat` L301; `.today .icon` L314; `.chk` L454; `#advent .advent-story` L554 | nein |
| border-radius | `16px` | 2 | `.opt` L403; `.timer` L461 | nein |
| border-radius | `17px` | 1 | `#advent` L529 | nein |
| border-radius | `18px` | 2 | `.world .icon` L116; `.subject` L319 | nein |
| border-radius | `20px` | 3 | `.world` L114; `.today` L312; `.tree-dlg` L477 | nein |
| border-radius | `22px` | 3 | `.resultcard` L449; `.studio` L450; `#advent` L485 | nein |
| border-radius | `30px 30px 12px 12px` | 1 | `#advent .shape-pouch` L505 | nein |
| border-radius | `47% 47% 45% 45%` | 1 | `#advent .shape-round` L502 | nein |
| border-radius | `48% 48% 6px 6px` | 1 | `#advent .shape-nicholas` L510 | nein |
| border-radius | `4px 7px 5px 9px` | 1 | `#advent .door` L492 | nein |
| border-radius | `50%` | 2 | `.badge` L436; `#advent .advent-open,#advent .advent-lock` L514 | nein |
| border-radius | `5px` | 1 | `.progress` L466 | nein |
| border-radius | `70% 70% 5% 70%` | 1 | `#advent .bow:before,#advent .bow:after` L497 | nein |
| border-radius | `8px` | 1 | `.world .quest-marker` L118 | nein |
| border-radius | `8px 5px 9px 4px` | 1 | `#advent .shape-wide` L507 | nein |
| border-radius | `999px` | 1 | `.badge-chip` L478 | nein |
| border-radius | `9px` | 1 | `.chk .box` L455 | nein |
| border-top | `7px solid var(--world)` | 1 | `.studio` L450 | Nutzung |
| box-shadow | `0 12px 35px #985c1710` | 1 | `#advent` L485 | nein |
| box-shadow | `0 2px 0 rgba(0,0,0,.12)` | 4 | `.world:active` L115; `.today:active` L313; `.subject:active` L320; `.opt:active:not(:disabled)` L407 | nein |
| box-shadow | `inset 0 0 0 5px #fff3da,0 4px 8px #75451b12` | 1 | `#advent .shape-nicholas` L510 | nein |
| box-shadow | `inset 4px 0 #ffffff12,inset -4px -3px #0000000c,0 5px 6px #75451b10` | 1 | `#advent .door` L492 | nein |
| box-shadow | `none` | 1 | `.opt:disabled` L408 | nein |
| box-shadow | `var(--shadow)` | 4 | `.world` L114; `.today` L312; `.subject` L319; `.opt` L403 | Nutzung |
| color | `#172033` | 2 | `.today` L312; `.tree-sign` L477 | nein |
| color | `#193f38` | 1 | `#advent .advent-story` L554 | nein |
| color | `#204d40` | 1 | `#advent .advent-open,#advent .advent-lock` L514 | nein |
| color | `#35564c` | 1 | `#advent .advent-story-credit` L556 | nein |
| color | `#402b13` | 1 | `#advent .parcel-gold .day` L500 | nein |
| color | `#675337` | 1 | `#advent .advent-credits` L519 | nein |
| color | `#8e6c46` | 1 | `#advent .advent-heading` L487 | nein |
| color | `#9e2443` | 1 | `#advent .shape-nicholas` L510 | nein |
| color | `#a92345` | 1 | `#advent .shape-nicholas .day` L511 | nein |
| color | `#b57720` | 1 | `#advent .advent-heading span` L488 | nein |
| color | `inherit` | 3 | `.world .quest-marker` L118; `.rank-path li.now .need` L300; `#advent .advent-story h3,#advent .advent-story h4` L556 | nein |
| color | `var(--c)` | 1 | `.world .best b` L123 | Nutzung |
| color | `var(--cream)` | 2 | `#advent .door` L492; `#advent .day` L499 | Nutzung |
| color | `var(--ink)` | 4 | `.subject` L319; `.tree-dlg` L477; `.badge-chip` L478; `#advent` L485 | Nutzung |
| color | `var(--muted)` | 7 | `.world .sub` L121; `.world .best` L122; `.rank-path li .need` L298; `.subject .sub` L324; `.archive summary` L327; `.badge` L436; `.chk.on span.t` L460 | Nutzung |
| color | `var(--on-world)` | 5 | `.world .icon` L116; `.subject .icon` L321; `.ord.picked .badge` L437; `.ord.correct .badge` L439; `.ord.wrong .badge` L440 | Nutzung |
| color | `var(--rk-fg)` | 1 | `.rank-path li.now` L299 | Nutzung |
| color | `var(--rk-fg,var(--ink))` | 2 | `.chipstat.rank-chip` L293; `.note-banner.rank-note` L294 | Nutzung |
| font | `bold 17px/22px system-ui` | 1 | `#advent .advent-open,#advent .advent-lock` L514 | nein |
| font | `inherit` | 2 | `.today` L312; `.subject` L319 | nein |
| font-family | `Georgia,serif` | 1 | `#advent .day` L499 | nein |
| font-family | `var(--display)` | 13 | `.world .name` L120; `.world .best` L122; `.rank-path li` L296; `.chipstat` L301; `.today .name` L316; `.subject .name` L323; `.archive summary` L327; `.opt` L403; `.badge` L436; `.timer .clock` L462; `.tree-heading` L477; `.tree-sign` L477; `.badge-chip` L478 | Nutzung |
| font-size | `.75rem` | 1 | `.tree-open .small` L477 | nein |
| font-size | `.78rem` | 1 | `.badge-chip` L478 | nein |
| font-size | `.7rem` | 1 | `.tree-sign` L477 | nein |
| font-size | `.82rem` | 1 | `.subject .sub` L324 | nein |
| font-size | `.85rem` | 4 | `.world .best` L122; `.tree-summary` L477; `.tree-legend` L477; `#advent .advent-story-credit` L556 | nein |
| font-size | `.88rem` | 1 | `.rank-path li .need` L298 | nein |
| font-size | `.8rem` | 1 | `.world .quest-marker` L118 | nein |
| font-size | `.9rem` | 2 | `.world .sub` L121; `.today .sub` L317 | nein |
| font-size | `1.02rem` | 1 | `.chk` L454 | nein |
| font-size | `1.08rem` | 1 | `.opt` L403 | nein |
| font-size | `1.18rem` | 1 | `.prompt` L611 | nein |
| font-size | `1.1rem` | 2 | `.world .best b` L123; `.subject .name` L323 | nein |
| font-size | `1.25rem` | 2 | `.today .name` L316; `.answers.grid .opt,.answers.grid3 .opt` L404 | nein |
| font-size | `1.2rem` | 2 | `.world .name` L120; `#advent .advent-story h4` L556 | nein |
| font-size | `1.3rem` | 2 | `.rank-path li .ico` L297; `.prompt` L346 | nein |
| font-size | `1.6rem` | 1 | `#home .hero h1` L611 | nein |
| font-size | `12px` | 1 | `#advent .advent-credits` L519 | nein |
| font-size | `14px` | 2 | `#advent .advent-heading` L530; `#advent .advent-open,#advent .advent-lock` L551 | nein |
| font-size | `17px` | 1 | `#advent .advent-credits summary:after` L521 | nein |
| font-size | `1rem` | 3 | `.chipstat.rank-chip` L293; `.subject .name` L330; `#advent .advent-heading` L487 | nein |
| font-size | `2.2rem` | 1 | `.timer .clock` L462 | nein |
| font-size | `25px` | 1 | `#advent .shape-nicholas .day` L549 | nein |
| font-size | `26px` | 1 | `#advent .advent-heading span` L488 | nein |
| font-size | `28px` | 1 | `#advent .shape-wide .day` L546 | nein |
| font-size | `30px` | 1 | `#advent .day` L537 | nein |
| font-size | `36px` | 1 | `#advent .shape-nicholas .day` L511 | nein |
| font-size | `37px` | 1 | `#advent .shape-wide .day` L509 | nein |
| font-size | `40px` | 1 | `#advent .day` L499 | nein |
| font-size | `clamp(.68rem,2.3vw,1rem)` | 1 | `.tree-sign` L477 | nein |
| font-variant-numeric | `tabular-nums` | 4 | `.world .best` L122; `.chipstat` L301; `.answers.grid .opt,.answers.grid3 .opt` L404; `.timer .clock` L462 | nein |
| font-weight | `400` | 1 | `#advent .day` L499 | nein |
| font-weight | `500` | 1 | `.opt` L403 | nein |
| font-weight | `600` | 11 | `.world .name` L120; `.rank-path li` L296; `.chipstat` L301; `.today .name` L316; `.subject .name` L323; `.archive summary` L327; `.badge` L436; `.timer .clock` L462; `.tree-heading` L477; `.tree-sign` L477; `.badge-chip` L478 | nein |
| font-weight | `700` | 2 | `.world .quest-marker` L118; `#advent .advent-heading` L487 | nein |
| gap | `.3em` | 1 | `.world .quest-marker` L118 | nein |
| gap | `10px` | 8 | `.rank-path li` L296; `.subjects` L318; `.answers` L400; `.answers.grid` L401; `.answers.grid3` L402; `.opt` L403; `.timer` L461; `.tree-dlg header` L477 | nein |
| gap | `12px` | 4 | `.worlds` L113; `.today` L312; `.chk` L454; `#advent .advent-heading` L487 | nein |
| gap | `12px 14px` | 1 | `#advent .doors` L531 | nein |
| gap | `14px` | 2 | `.world` L114; `.resultcard` L449 | nein |
| gap | `16px` | 1 | `.studio` L450 | nein |
| gap | `18px 22px` | 1 | `#advent .doors` L489 | nein |
| gap | `2px` | 1 | `.subject` L319 | nein |
| gap | `6px` | 4 | `.chipstat.rank-chip` L293; `.rank-path` L295; `.chipstat` L301; `.badges` L477 | nein |
| gap | `6px 8px` | 1 | `.subject` L330 | nein |
| gap | `8px` | 3 | `.hero` L100; `.tree-legend` L477; `#advent .advent-credits summary` L520 | nein |
| grid-template-columns | `1fr` | 1 | `.tree-legend` L477 | nein |
| grid-template-columns | `1fr 1fr` | 5 | `.subjects` L318; `#subject .worlds` L331; `.answers.grid` L401; `.tree-legend` L477; `.answers.grid3` L611 | nein |
| grid-template-columns | `40px 1fr` | 1 | `.today` L330 | nein |
| grid-template-columns | `48px 1fr` | 1 | `.today` L312 | nein |
| grid-template-columns | `56px 1fr auto` | 1 | `.world` L114 | nein |
| grid-template-columns | `repeat(3,1fr)` | 2 | `.subjects` L331; `.answers.grid3` L402 | nein |
| grid-template-columns | `repeat(3,minmax(0,1fr))` | 1 | `#advent .doors` L531 | nein |
| grid-template-columns | `repeat(4,minmax(0,1fr))` | 1 | `#advent .doors` L524 | nein |
| grid-template-columns | `repeat(6,minmax(0,1fr))` | 1 | `#advent .doors` L489 | nein |
| height | `100%` | 1 | `.progress i` L467 | nein |
| height | `100px` | 1 | `.tree svg` L476 | nein |
| height | `103px` | 1 | `#advent .shape-wide` L545 | nein |
| height | `10px` | 1 | `.progress` L466 | nein |
| height | `113px` | 1 | `#advent .shape-round` L540 | nein |
| height | `117px` | 1 | `#advent .shape-nicholas img` L550 | nein |
| height | `119px` | 1 | `#advent .door` L536 | nein |
| height | `124px` | 1 | `#advent .shape-pouch` L543 | nein |
| height | `132px` | 1 | `#advent .shape-tall` L544 | nein |
| height | `135px` | 1 | `#advent .shape-nicholas` L548 | nein |
| height | `139px` | 1 | `#advent .shape-wide` L507 | nein |
| height | `148px` | 1 | `#advent .shape-round` L502 | nein |
| height | `155px` | 1 | `#advent .shape-nicholas img` L512 | nein |
| height | `160px` | 1 | `#advent .door` L492 | nein |
| height | `164px` | 1 | `#advent .shape-pouch` L505 | nein |
| height | `172px` | 1 | `#advent .advent-hanger` L532 | nein |
| height | `175px` | 1 | `#advent .shape-tall` L506 | nein |
| height | `180px` | 1 | `#advent .shape-nicholas` L510 | nein |
| height | `18px` | 1 | `.chk .box svg` L456 | nein |
| height | `20px` | 3 | `.chipstat svg` L302; `.subject .icon svg` L330; `#advent .advent-open,#advent .advent-lock` L551 | nein |
| height | `220px` | 1 | `#advent .advent-hanger` L490 | nein |
| height | `23px` | 1 | `#advent .bow:before,#advent .bow:after` L497 | nein |
| height | `24px` | 3 | `.subject .icon svg` L322; `#advent .bow` L496; `#advent .advent-open,#advent .advent-lock` L514 | nein |
| height | `28px` | 2 | `.today .icon svg` L315; `.chk .box` L455 | nein |
| height | `32px` | 3 | `.world .icon svg` L117; `.subject .icon` L330; `.badge` L436 | nein |
| height | `40px` | 2 | `.subject .icon` L321; `.today .icon` L330 | nein |
| height | `48px` | 1 | `.today .icon` L314 | nein |
| height | `49px` | 1 | `#advent .shape-wide img` L547 | nein |
| height | `52px` | 1 | `#advent .shape-round img` L542 | nein |
| height | `56px` | 1 | `.world .icon` L116 | nein |
| height | `59px` | 1 | `#advent .door img` L538 | nein |
| height | `70px` | 1 | `#advent .shape-wide img` L508 | nein |
| height | `74px` | 1 | `#advent .shape-round img` L504 | nein |
| height | `82px` | 1 | `#advent .door img` L501 | nein |
| height | `84px` | 1 | `.tree-legacy svg` L477 | nein |
| height | `auto` | 3 | `.opt svg` L406; `.tree-canvas>svg` L477; `#advent .advent-story img` L556 | nein |
| height | `calc(var(--drop) - var(--cord-start,10px) + 10px)` | 1 | `#advent .advent-hanger:before` L491 | Nutzung |
| height | `calc(var(--drop)*.7 - var(--cord-start,10px) + 10px)` | 1 | `#advent .advent-hanger:before` L535 | Nutzung |
| letter-spacing | `.04em` | 1 | `.timer .clock` L462 | nein |
| line-height | `1` | 1 | `#advent .day` L499 | nein |
| line-height | `1.1` | 1 | `.tree-sign` L477 | nein |
| line-height | `1.2` | 1 | `.subject .name` L323 | nein |
| line-height | `1.3` | 3 | `.world .quest-marker` L118; `.subject .sub` L324; `.opt` L403 | nein |
| line-height | `1.35` | 1 | `.chk` L454 | nein |
| line-height | `1.5` | 2 | `#advent #doorBody` L515; `#advent .advent-credits` L519 | nein |
| line-height | `1.55` | 1 | `#advent .advent-story` L554 | nein |
| line-height | `18px` | 1 | `#advent .advent-open,#advent .advent-lock` L551 | nein |
| margin | `0` | 2 | `.subject .icon` L330; `#advent .door` L492 | nein |
| margin | `0 0 12px` | 1 | `#advent .advent-story h3,#advent .advent-story h4` L556 | nein |
| margin | `0 0 25px` | 1 | `#advent .advent-heading` L487 | nein |
| margin | `12px 0` | 3 | `.rank-path` L295; `#advent .advent-story img` L556; `#advent .advent-story p` L556 | nein |
| margin | `17px auto 0` | 1 | `#advent .door img` L538 | nein |
| margin | `20px auto 0` | 1 | `#advent .door img` L501 | nein |
| margin | `2px auto -2px` | 1 | `#advent .shape-nicholas img` L512 | nein |
| margin | `auto` | 1 | `.tree-canvas` L477 | nein |
| margin-block | `10px` | 1 | `.tree-detail` L477 | nein |
| margin-block | `8px` | 1 | `.tree-surprise .story` L477 | nein |
| margin-bottom | `-2px` | 1 | `#advent .shape-nicholas img` L550 | nein |
| margin-bottom | `14px` | 1 | `#advent .advent-heading` L530 | nein |
| margin-bottom | `2mm` | 1 | `.answers-page li` L607 | nein |
| margin-bottom | `3px` | 1 | `#advent .shape-round img` L542 | nein |
| margin-bottom | `4px` | 2 | `.subject .icon` L321; `#advent .shape-round img` L504 | nein |
| margin-inline | `auto` | 1 | `#play,#results,#studioScreen` L331 | nein |
| margin-left | `auto` | 1 | `.rank-path li .need` L298 | nein |
| margin-top | `0` | 1 | `.subject .focus` L330 | nein |
| margin-top | `10px` | 1 | `.tree-surprise h3` L477 | nein |
| margin-top | `12px` | 3 | `.tree-surprise` L477; `#advent #doorBody:not(:empty)` L516; `#advent .advent-credits` L519 | nein |
| margin-top | `14px` | 1 | `.archive` L326 | nein |
| margin-top | `3px` | 1 | `#advent .shape-round` L540 | nein |
| margin-top | `4px` | 1 | `.world .quest-marker` L118 | nein |
| margin-top | `6px` | 2 | `.badges` L477; `#advent .shape-wide` L545 | nein |
| margin-top | `8px` | 2 | `.tree-legacy` L477; `#advent .shape-round` L502 | nein |
| margin-top | `9px` | 1 | `#advent .shape-wide` L507 | nein |
| max-height | `calc(100dvh - 24px)` | 1 | `.tree-dlg` L477 | nein |
| max-width | `100%` | 2 | `#advent .shape-nicholas img` L512; `#advent .shape-nicholas img` L550 | nein |
| max-width | `44%` | 1 | `.tree-sign` L477 | nein |
| max-width | `560px` | 1 | `#play,#results,#studioScreen` L331 | nein |
| max-width | `620px` | 1 | `.tree-canvas` L477 | nein |
| max-width | `90%` | 1 | `#advent .door img` L501 | nein |
| max-width | `93%` | 1 | `#advent .door img` L538 | nein |
| min-height | `100px` | 1 | `.tree-open` L477 | nein |
| min-height | `44px` | 6 | `.rank-path li` L296; `.chipstat` L301; `.archive summary` L327; `.tree-sign` L477; `#advent .door` L492; `#advent .advent-credits summary` L520 | nein |
| min-height | `48px` | 1 | `.tree-detail` L477 | nein |
| min-height | `54px` | 1 | `.chk` L454 | nein |
| min-height | `56px` | 1 | `.opt` L403 | nein |
| min-width | `0` | 2 | `.world>span:nth-child(2)` L119; `#advent .advent-hanger` L490 | nein |
| min-width | `44px` | 1 | `#advent .door` L492 | nein |
| padding | `0` | 2 | `.rank-path` L295; `.tree-open` L477 | nein |
| padding | `10px` | 4 | `.subject` L330; `.opt.vis` L405; `.tree-legend` L477; `.tree-dlg` L477 | nein |
| padding | `10px 0` | 1 | `.archive summary` L327 | nein |
| padding | `10px 12px` | 1 | `.today` L330 | nein |
| padding | `10px 14px` | 1 | `.chk` L454 | nein |
| padding | `12px` | 1 | `.subject` L319 | nein |
| padding | `12px 14px` | 1 | `.timer` L461 | nein |
| padding | `12px 16px` | 1 | `.opt` L403 | nein |
| padding | `14px` | 1 | `#advent #doorBody:not(:empty)` L516 | nein |
| padding | `14px 16px` | 2 | `.world` L114; `.today` L312 | nein |
| padding | `15px 13px 10px` | 1 | `#advent` L529 | nein |
| padding | `15px 3px 5px` | 1 | `#advent .door` L536 | nein |
| padding | `15px 8px 8px` | 1 | `#advent .door` L492 | nein |
| padding | `16px` | 1 | `.tree-dlg` L477 | nein |
| padding | `20px 18px 22px` | 1 | `.studio` L450 | nein |
| padding | `24px 20px` | 1 | `.resultcard` L449 | nein |
| padding | `24px 28px 14px` | 1 | `#advent` L485 | nein |
| padding | `2px` | 1 | `#advent .shape-nicholas` L510 | nein |
| padding | `2px 10px` | 1 | `.badge-chip` L478 | nein |
| padding | `3px 7px` | 1 | `.world .quest-marker` L118 | nein |
| padding | `4px` | 1 | `.tree-sign` L477 | nein |
| padding | `5px 9px` | 1 | `.tree-sign` L477 | nein |
| padding | `6px 12px` | 2 | `.rank-path li` L296; `.chipstat` L301 | nein |
| padding | `8px` | 1 | `.tree-legacy` L477 | nein |
| padding | `clamp(12px,3vw,24px)` | 1 | `#advent .advent-story` L554 | nein |
| padding-top | `calc(var(--drop)*.7)` | 1 | `#advent .advent-hanger` L532 | Nutzung |
| padding-top | `var(--drop)` | 1 | `#advent .advent-hanger` L490 | Nutzung |
| width | `0` | 1 | `.progress i` L467 | nein |
| width | `1.5px` | 1 | `#advent .advent-hanger:before` L491 | nein |
| width | `100%` | 12 | `.world` L114; `.today` L312; `#play,#results,#studioScreen` L331; `.opt` L403; `.resultcard` L449; `.chk` L454; `.tree-canvas>svg` L477; `#advent .door` L492; `#advent .shape-nicholas img` L512; `#advent .shape-nicholas` L548; `#advent .shape-nicholas img` L550; `#advent .advent-story img` L556 | nein |
| width | `116px` | 1 | `.tree svg` L476 | nein |
| width | `15px` | 1 | `#advent .bow:before,#advent .bow:after` L497 | nein |
| width | `18px` | 1 | `.chk .box svg` L456 | nein |
| width | `20px` | 3 | `.chipstat svg` L302; `.subject .icon svg` L330; `#advent .advent-open,#advent .advent-lock` L551 | nein |
| width | `24px` | 2 | `.subject .icon svg` L322; `#advent .advent-open,#advent .advent-lock` L514 | nein |
| width | `28px` | 2 | `.today .icon svg` L315; `.chk .box` L455 | nein |
| width | `32px` | 3 | `.world .icon svg` L117; `.subject .icon` L330; `.badge` L436 | nein |
| width | `33px` | 1 | `#advent .bow` L496 | nein |
| width | `40px` | 2 | `.subject .icon` L321; `.today .icon` L330 | nein |
| width | `48px` | 1 | `.today .icon` L314 | nein |
| width | `56px` | 1 | `.world .icon` L116 | nein |
| width | `64px` | 1 | `#advent .door img` L538 | nein |
| width | `80px` | 1 | `#advent .shape-wide img` L508 | nein |
| width | `84px` | 1 | `.tree-legacy svg` L477 | nein |
| width | `85%` | 1 | `#advent .shape-tall` L506 | nein |
| width | `88px` | 1 | `#advent .shape-round img` L504 | nein |
| width | `90%` | 1 | `#advent .shape-tall` L544 | nein |
| width | `92px` | 1 | `#advent .door img` L501 | nein |
| width | `94%` | 1 | `#advent .shape-nicholas` L510 | nein |
| width | `min(100%,130px)` | 1 | `.opt svg` L406 | nein |
| width | `min(740px,calc(100% - 20px))` | 1 | `.tree-dlg` L477 | nein |
## gemeinsam/ungeklärt

| Eigenschaft | Wert | Anzahl | Fundstellen (index.html) | Variable? |
|---|---|---:|---|---|
| --accent | `#333` | 1 | `:root` L590 | Definition |
| --accent | `#3B5BDB` | 1 | `:root` L39 | Definition |
| --accent | `#7B93FF` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --accent-ink | `#0F1626` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --accent-ink | `#FFFFFF` | 1 | `:root` L39 | Definition |
| --bad | `#E5484D` | 1 | `:root` L39 | Definition |
| --bad | `#FF6B70` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --bad-soft | `#4A2126` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --bad-soft | `#FDE3E4` | 1 | `:root` L39 | Definition |
| --bg | `#0F1626` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --bg | `#EEF4FB` | 1 | `:root` L39 | Definition |
| --bg | `#fff` | 1 | `:root` L590 | Definition |
| --body | `'Nunito',system-ui,sans-serif` | 1 | `:root` L39 | Definition |
| --display | `'Fredoka',system-ui,sans-serif` | 1 | `:root` L39 | Definition |
| --good | `#1FA971` | 1 | `:root` L39 | Definition |
| --good | `#34D399` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --good-soft | `#143A2E` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --good-soft | `#DDF5EA` | 1 | `:root` L39 | Definition |
| --ink | `#000` | 1 | `:root` L590 | Definition |
| --ink | `#172033` | 1 | `:root` L39 | Definition |
| --ink | `#EEF3FA` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --line | `#2B3752` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --line | `#999` | 1 | `:root` L590 | Definition |
| --line | `#D3DEEC` | 1 | `:root` L39 | Definition |
| --muted | `#333` | 1 | `:root` L590 | Definition |
| --muted | `#5D6B80` | 1 | `:root` L39 | Definition |
| --muted | `#9DA9BE` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --on-world | `#0F1626` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --on-world | `#FFFFFF` | 1 | `:root` L39 | Definition |
| --shadow | `0 5px 0 rgba(0,0,0,.35)` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --shadow | `0 5px 0 rgba(23,32,51,.10)` | 1 | `:root` L39 | Definition |
| --soft | `#22305A` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --soft | `#E6ECFB` | 1 | `:root` L39 | Definition |
| --soft | `#eee` | 1 | `:root` L590 | Definition |
| --sun | `#FFB800` | 1 | `:root` L39 | Definition |
| --sun | `#FFC533` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --surface | `#1A2338` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --surface | `#FFFFFF` | 1 | `:root` L39 | Definition |
| --surface | `#fff` | 1 | `:root` L590 | Definition |
| --w-anleitung | `#C2255C` | 1 | `:root` L39 | Definition |
| --w-anleitung | `#F06595` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-champion | `#E8590C` | 1 | `:root` L39 | Definition |
| --w-champion | `#FF922B` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-detective | `#1864AB` | 1 | `:root` L39 | Definition |
| --w-detective | `#4DABF7` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-explain | `#0CA678` | 1 | `:root` L39 | Definition |
| --w-explain | `#38D9A9` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-forces | `#12A594` | 1 | `:root` L39 | Definition |
| --w-forces | `#2AD1BF` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-grow | `#AE3EC9` | 1 | `:root` L39 | Definition |
| --w-grow | `#DA77F2` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-library | `#7A4FD8` | 1 | `:root` L39 | Definition |
| --w-library | `#A98BFF` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-mix | `#D99A00` | 1 | `:root` L39 | Definition |
| --w-mix | `#F2C14E` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-music | `#D6336C` | 1 | `:root` L39 | Definition |
| --w-music | `#FF6B9E` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-now | `#7950F2` | 1 | `:root` L39 | Definition |
| --w-now | `#B197FC` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-numbers | `#3B5BDB` | 1 | `:root` L39 | Definition |
| --w-numbers | `#7B93FF` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-read | `#2F855A` | 1 | `:root` L39 | Definition |
| --w-read | `#5BC98A` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-round | `#0E8FD6` | 1 | `:root` L39 | Definition |
| --w-round | `#4FB3F0` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-sentences | `#7048E8` | 1 | `:root` L39 | Definition |
| --w-sentences | `#9775FA` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-stage | `#B7410E` | 1 | `:root` L39 | Definition |
| --w-stage | `#F0813F` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-stickers | `#F03E7E` | 1 | `:root` L39 | Definition |
| --w-stickers | `#FF6BA5` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-trip | `#F5820D` | 1 | `:root` L39 | Definition |
| --w-trip | `#FFA24C` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-units | `#2B8A3E` | 1 | `:root` L39 | Definition |
| --w-units | `#51CF66` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --w-words | `#C2419A` | 1 | `:root` L39 | Definition |
| --w-words | `#F06BC8` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | Definition |
| --world | `#333` | 1 | `:root` L590 | Definition |
| --world | `var(--accent)` | 1 | `:root` L39 | Definition |
| background | `#000` | 1 | `.verb-kamera video` L311 | nein |
| background | `#28756a` | 2 | `.done .gjnumber` L620; `.gjstations>li.done:not(:last-child)::before` L626 | nein |
| background | `#F1EEFF` | 1 | `.test-bar` L240 | nein |
| background | `#cdd8d5` | 1 | `.gjstations>li:not(:last-child)::before` L625 | nein |
| background | `#e0f0e9` | 1 | `.gjdot.yes` L622 | nein |
| background | `#e2eee5` | 1 | `.pjourney-mini span.done` L20 | nein |
| background | `#edf0f3` | 1 | `.pjourney-mini span` L20 | nein |
| background | `#f5e7df` | 1 | `.gjdot.no` L622 | nein |
| background | `#fde8e8` | 1 | `.kmeld-warn` L312 | nein |
| background | `#fff` | 2 | `body` L591; `.gjnumber` L619 | nein |
| background | `#fff1df` | 1 | `.gjshaky` L622 | nein |
| background | `none` | 1 | `summary::after,[aria-expanded]::after` L27 | nein |
| background | `rgba(15,22,38,.45)` | 1 | `.profile-dlg::backdrop` L146 | nein |
| background | `transparent` | 3 | `.btn.ghost` L95; `.pw-toggle` L109; `.info-btn` L176 | nein |
| background | `var(--bad)` | 2 | `.btn.recording` L290; `.dot.bad` L343 | Nutzung |
| background | `var(--bad-soft)` | 1 | `.feedback.bad` L414 | Nutzung |
| background | `var(--bg)` | 1 | `body` L75 | Nutzung |
| background | `var(--good)` | 1 | `.dot.good` L342 | Nutzung |
| background | `var(--good-soft)` | 1 | `.feedback.good` L412 | Nutzung |
| background | `var(--line)` | 1 | `.dot` L340 | Nutzung |
| background | `var(--soft)` | 17 | `.pf-emojis button[aria-pressed="true"]` L164; `.phow` L183; `.phpart` L220; `.welcome li` L242; `.quick` L284; `.recorder` L286; `.rec-code` L306; `.kmeld` L312; `.quote` L349; `.itemcard` L350; `.dt th` L354; `.feedback.hint` L413; `.slot` L433; `.twister` L463; `.note-banner` L474; `.story` L484; `.pchild-request` L562 | Nutzung |
| background | `var(--sun)` | 2 | `.focus` L325; `.dot.seen` L344 | Nutzung |
| background | `var(--surface)` | 16 | `.btn` L89; `.field input` L105; `.field select` L106; `.profile-dlg` L145; `.pf-bday select` L160; `.pf-emojis button` L163; `.login-body` L171; `.flag` L264; `.rec-item` L291; `.iconbtn` L334; `.qcard` L345; `.dt` L352; `.key` L426; `.growrow` L475; `.bday select` L558; `.child-coming .locked` L562 | Nutzung |
| background | `var(--world)` | 4 | `.btn.primary` L94; `.chip` L336; `.dot.cur` L341; `.key.go` L428 | Nutzung |
| border | `0` | 5 | `.pw-toggle` L109; `.profile-dlg` L145; `.pf-set` L154; `.info-btn` L176; `.sr-only` L356 | nein |
| border | `1pt dashed #777` | 1 | `.work` L604 | nein |
| border | `1pt solid #999` | 1 | `.task` L598 | nein |
| border | `1px solid #a8bcb7` | 1 | `.gjnumber` L619 | nein |
| border | `1px solid #bbc9c6` | 1 | `.gjdot` L622 | nein |
| border | `2px dashed var(--world)` | 1 | `.itemcard` L350 | Nutzung |
| border | `2px solid var(--line)` | 16 | `.btn` L89; `.field input` L105; `.field select` L106; `.pf-bday select` L160; `.pf-emojis button` L163; `.login-body` L171; `.flag` L264; `.recorder` L286; `.rec-item` L291; `.iconbtn` L334; `.qcard` L345; `.dt th,.dt td` L353; `.key` L426; `.growrow` L475; `.bday select` L558; `.child-coming .locked` L562 | Nutzung |
| border | `3px dashed var(--line)` | 1 | `.typed` L423 | Nutzung |
| border-bottom | `1.5pt solid #000` | 1 | `.sheet .meta` L597 | nein |
| border-bottom | `1pt solid #999` | 1 | `.lines div` L605 | nein |
| border-bottom | `1px solid var(--line)` | 2 | `.passessment,.pstatus-row` L20; `.pfaq,.pissue` L21 | Nutzung |
| border-bottom | `1px solid var(--soft)` | 1 | `.klist li` L312 | Nutzung |
| border-bottom | `4px solid var(--ink)` | 1 | `.column .u` L421 | Nutzung |
| border-collapse | `collapse` | 1 | `.dt` L352 | nein |
| border-color | `#28756a` | 1 | `.done .gjnumber` L620 | nein |
| border-color | `var(--accent)` | 2 | `.pf-emojis button[aria-pressed="true"]` L164; `.flag.on` L266 | Nutzung |
| border-color | `var(--bad)` | 2 | `.btn.recording` L290; `.feedback.bad` L414 | Nutzung |
| border-color | `var(--good)` | 1 | `.feedback.good` L412 | Nutzung |
| border-color | `var(--sun)` | 1 | `.feedback.hint` L413 | Nutzung |
| border-color | `var(--world)` | 3 | `.btn.primary` L94; `.key.go` L428; `.ord.picked` L438 | Nutzung |
| border-left | `5px solid var(--accent)` | 1 | `.phow` L183 | Nutzung |
| border-left | `5px solid var(--sun)` | 2 | `.quick` L284; `.note-banner` L474 | Nutzung |
| border-left | `5px solid var(--world)` | 2 | `.quote` L349; `.twister` L463 | Nutzung |
| border-left | `6px solid` | 1 | `.feedback` L411 | nein |
| border-left-color | `#7A4FD8` | 1 | `.test-bar` L240 | nein |
| border-radius | `10px` | 2 | `.kmeld` L312; `.bday select` L558 | nein |
| border-radius | `12px` | 12 | `.btn.small` L97; `.pw-toggle` L109; `.pf-bday select` L160; `.pf-emojis button` L163; `.phow` L183; `.pico` L189; `.phpart` L220; `.flag` L264; `.quick` L284; `.rec-item` L291; `.rec-code` L306; `.verb-kamera video` L311 | nein |
| border-radius | `14px` | 9 | `.field input` L105; `.field select` L106; `.welcome li` L242; `.quote` L349; `.feedback` L411; `.key` L426; `.twister` L463; `.note-banner` L474; `.story` L484 | nein |
| border-radius | `16px` | 4 | `.btn` L89; `.recorder` L286; `.typed` L423; `.child-coming .locked` L562 | nein |
| border-radius | `18px` | 2 | `.itemcard` L350; `.growrow` L475 | nein |
| border-radius | `22px` | 3 | `.profile-dlg` L145; `.login-body` L171; `.qcard` L345 | nein |
| border-radius | `3mm` | 1 | `.task` L598 | nein |
| border-radius | `3px` | 1 | `.flagsvg` L265 | nein |
| border-radius | `4px` | 2 | `.pjourney-mini span` L20; `.gjdot` L622 | nein |
| border-radius | `50%` | 2 | `.iconbtn` L334; `.gjnumber` L619 | nein |
| border-radius | `5px` | 1 | `.dot` L340 | nein |
| border-radius | `6px` | 1 | `.gjshaky` L622 | nein |
| border-radius | `8px` | 1 | `.kqr svg` L307 | nein |
| border-radius | `999px` | 3 | `.focus` L325; `.chip` L336; `.slot` L433 | nein |
| border-radius | `9px` | 1 | `.pchild-request` L562 | nein |
| border-top | `1px solid var(--line)` | 2 | `.plegend` L19; `.pdisc` L206 | Nutzung |
| border-top | `2px solid var(--line)` | 1 | `.sheetrow` L583 | Nutzung |
| border-top | `7px solid var(--world)` | 1 | `.qcard` L345 | Nutzung |
| box-shadow | `0 0 0 1px rgba(0,0,0,.15)` | 1 | `.flagsvg` L265 | nein |
| box-shadow | `0 10px 40px rgba(15,22,38,.35)` | 1 | `.profile-dlg` L145 | nein |
| box-shadow | `0 2px 0 rgba(0,0,0,.12)` | 2 | `.btn:active` L93; `.key:active` L427 | nein |
| box-shadow | `inset 0 0 0 1px var(--accent)` | 1 | `.flag.on` L266 | Nutzung |
| box-shadow | `inset 0 0 0 2px var(--accent)` | 1 | `.pf-emojis button[aria-pressed="true"]` L164 | Nutzung |
| box-shadow | `none` | 1 | `.btn.ghost` L95 | nein |
| box-shadow | `var(--shadow)` | 2 | `.btn` L89; `.key` L426 | Nutzung |
| color | `#000` | 1 | `#printArea` L593 | nein |
| color | `#0F6B43` | 1 | `.sheetrow .sres.ok` L586 | nein |
| color | `#165c48` | 1 | `.gjdot.yes` L622 | nein |
| color | `#172033` | 1 | `.focus` L325 | nein |
| color | `#1b7a3a` | 1 | `.pw-regeln.ok` L311 | nein |
| color | `#2b6542` | 1 | `.pjourney-mini span.done` L20 | nein |
| color | `#555` | 1 | `.work` L604 | nein |
| color | `#697784` | 1 | `.pjourney-mini span` L20 | nein |
| color | `#743f25` | 1 | `.gjdot.no` L622 | nein |
| color | `#8A4B00` | 2 | `.pold` L215; `.sheetrow .sres.help` L587 | nein |
| color | `#fff` | 1 | `.btn.recording` L290 | nein |
| color | `currentColor` | 1 | `summary::after,[aria-expanded]::after` L27 | nein |
| color | `inherit` | 1 | `button` L87 | nein |
| color | `var(--accent)` | 2 | `.pw-toggle[aria-pressed="true"]` L111; `.info-btn` L176 | Nutzung |
| color | `var(--ink)` | 7 | `body` L75; `.field input` L105; `.field select` L106; `.profile-dlg` L145; `.pf-bday select` L160; `.typed` L423; `.bday select` L558 | Nutzung |
| color | `var(--muted)` | 13 | `.eyebrow` L83; `.muted` L85; `.pw-toggle` L109; `.foot` L124; `.login-copy` L172; `.psure` L198; `.pdisc` L206; `.pfoot` L221; `.typed:empty::before` L424; `.score small` L448; `.tips` L464; `.motto` L473; `.sheetrow .sres` L585 | Nutzung |
| color | `var(--on-world)` | 3 | `.btn.primary` L94; `.chip` L336; `.key.go` L428 | Nutzung |
| color | `var(--world)` | 2 | `.column .op` L422; `.slot i` L434 | Nutzung |
| color | `white` | 1 | `.done .gjnumber` L620 | nein |
| color-scheme | `dark` | 2 | `:root:not([data-theme="light"])` L52; `:root[data-theme="dark"]` L63 | nein |
| color-scheme | `light` | 1 | `:root` L590 | nein |
| font | `inherit` | 5 | `button` L87; `.field input` L105; `.field select` L106; `.pf-bday select` L160; `.bday select` L558 | nein |
| font-family | `inherit` | 1 | `.info-btn` L176 | nein |
| font-family | `ui-monospace,Menlo,Consolas,monospace` | 2 | `.pw-suggest b` L305; `.rec-code` L306 | nein |
| font-family | `var(--body)` | 2 | `body` L75; `#printArea` L593 | Nutzung |
| font-family | `var(--display)` | 24 | `h1,h2,h3` L78; `.eyebrow` L83; `.btn` L89; `.field label` L104; `.pf-set legend` L155; `.ms-grades button` L165; `.login-help summary` L245; `.recorder .clock` L289; `.focus` L325; `.chip` L336; `.roundstars` L337; `.itemcard` L350; `.dt th` L354; `.dt td.num` L355; `.feedback .mark` L417; `.column` L418; `.typed` L423; `.key` L426; `.slot` L433; `.score` L447; `.twister` L463; `.motto` L473; `.note-banner` L474; `.child-brand` L562 | Nutzung |
| font-size | `.72rem` | 1 | `.pjourney-mini span` L20 | nein |
| font-size | `.78rem` | 3 | `.eyebrow` L83; `.psure` L198; `.focus` L325 | nein |
| font-size | `.7rem` | 1 | `.profile-name-stack small` L562 | nein |
| font-size | `.82rem` | 1 | `#greetDlg .greet-reply .small` L144 | nein |
| font-size | `.84rem` | 1 | `.pbasis` L21 | nein |
| font-size | `.85rem` | 2 | `.slot` L433; `.motto` L473 | nein |
| font-size | `.86rem` | 1 | `.passessment,.pstatus-row` L20 | nein |
| font-size | `.88rem` | 2 | `.foot` L124; `#greetDlg .greet-reply` L143 | nein |
| font-size | `.8rem` | 1 | `.pdisc` L206 | nein |
| font-size | `.92rem` | 1 | `.pleg-line` L208 | nein |
| font-size | `.95rem` | 4 | `.btn.small` L97; `.login-help p` L246; `.chip` L336; `.sheetrow .q` L584 | nein |
| font-size | `.9rem` | 4 | `.pissue h4` L21; `#greetDlg .greet-moods .btn,#greetDlg .greet-offers .btn` L136; `.pgrantlog ul` L304; `.sheetrow .sres` L585 | nein |
| font-size | `1.05rem` | 3 | `.field select` L106; `.pguide-h` L203; `.child-brand` L562 | nein |
| font-size | `1.15rem` | 2 | `.feedback .mark` L417; `.twister` L463 | nein |
| font-size | `1.1rem` | 6 | `h3` L81; `.btn` L89; `.field input` L105; `.roundstars` L337; `.quote` L349; `.dt td.num` L355 | nein |
| font-size | `1.25rem` | 2 | `summary::after,[aria-expanded]::after` L27; `.info-btn` L176 | nein |
| font-size | `1.2rem` | 1 | `.login-roles .btn` L174 | nein |
| font-size | `1.35rem` | 2 | `h2` L80; `.key` L426 | nein |
| font-size | `1.3rem` | 4 | `.greet-top h2` L133; `#greetDlg h2` L137; `.rec-code` L306; `.score small` L448 | nein |
| font-size | `1.4rem` | 1 | `.pf-emojis button` L163 | nein |
| font-size | `1.6rem` | 2 | `.recorder .clock` L289; `.itemcard` L350 | nein |
| font-size | `11pt` | 2 | `.sheet .meta` L597; `.ticks` L606 | nein |
| font-size | `12pt` | 1 | `#printArea` L593 | nein |
| font-size | `13pt` | 1 | `.task li::before` L603 | nein |
| font-size | `14px` | 1 | `.gjshaky` L622 | nein |
| font-size | `17px` | 1 | `body` L75 | nein |
| font-size | `18px` | 1 | `#parentForm input` L582 | nein |
| font-size | `1rem` | 6 | `.profile-btn` L129; `#greetDlg .greet-q` L138; `.pf-bday select` L160; `.release-group h3` L254; `.dt` L352; `.focus-choice` L578 | nein |
| font-size | `2.1rem` | 1 | `.column` L418 | nein |
| font-size | `2.2rem` | 1 | `.typed` L423 | nein |
| font-size | `2.4rem` | 1 | `h1` L79 | nein |
| font-size | `20pt` | 1 | `.sheet h1` L596 | nein |
| font-size | `2rem` | 1 | `h1` L611 | nein |
| font-size | `3.2rem` | 1 | `.score` L447 | nein |
| font-size | `9pt` | 1 | `.work` L604 | nein |
| font-style | `normal` | 1 | `.slot i` L434 | nein |
| font-variant-numeric | `tabular-nums` | 7 | `.recorder .clock` L289; `.roundstars` L337; `.itemcard` L350; `.dt td.num` L355; `.column` L418; `.typed` L423; `.score` L447 | nein |
| font-weight | `400` | 2 | `summary::after,[aria-expanded]::after` L27; `.feedback ol` L415 | nein |
| font-weight | `600` | 24 | `.pstatus-row b` L20; `.ppreview>summary` L21; `.pfaq>summary,.pissue>summary,.pissues>summary` L21; `h1,h2,h3` L78; `.eyebrow` L83; `.btn` L89; `.field label` L104; `.pf-set legend` L155; `.ms-grades button` L165; `.pbasis-t th` L223; `.login-help summary` L245; `.recorder .clock` L289; `.focus` L325; `.chip` L336; `.roundstars` L337; `.itemcard` L350; `.dt th` L354; `.feedback` L411; `.column` L418; `.typed` L423; `.key` L426; `.slot` L433; `.score` L447; `.note-banner` L474 | nein |
| font-weight | `700` | 10 | `.greet-q` L134; `.psure` L198; `a.pgo` L204; `.pold` L215; `.pbasis>summary` L223; `.kqr-status` L309; `.kverb` L309; `.sheetrow .sres` L585; `.task .nr` L599; `.gjstate` L615 | nein |
| font-weight | `800` | 2 | `.ph` L205; `.phpart .ph` L221 | nein |
| gap | `10px` | 10 | `.row` L98; `.foot` L124; `.greet-top` L132; `.school-ask` L169; `.prow` L188; `.welcome` L241; `.recorder` L286; `.topbar` L331; `.treat` L480; `.focus-choice` L578 | nein |
| gap | `12px` | 5 | `.profile-dlg form` L147; `.login-roles` L173; `.login-form` L175; `.recorder .rec-row` L287; `.growrow` L475 | nein |
| gap | `14px` | 1 | `.login-body` L171 | nein |
| gap | `16px` | 1 | `.qcard` L345 | nein |
| gap | `18px` | 1 | `.screen` L77 | nein |
| gap | `2mm 8mm` | 1 | `.task ul` L602 | nein |
| gap | `3px` | 1 | `.pjourney-mini` L20 | nein |
| gap | `4px` | 5 | `.login-copy` L172; `.flags` L263; `.pslv` L379; `.bigstars` L444; `.gjchecks` L621 | nein |
| gap | `4px 14px` | 1 | `.pleg-line` L208 | nein |
| gap | `5px` | 2 | `.roundstars` L337; `.dots` L339 | nein |
| gap | `6px` | 11 | `.pfchoices` L21; `.field` L103; `.greet-moods,.greet-offers` L135; `#profileForm` L151; `.pf-emojis` L161; `.pleg` L207; `.test-actions` L283; `.rec-item` L291; `.slots` L430; `.slot` L433; `.sheetrow` L583 | nein |
| gap | `8px` | 17 | `.passessment,.pstatus-row` L20; `.btn` L89; `.word-options` L92; `.me` L125; `.pf-names` L156; `.pf-bday` L159; `.pf-foot` L166; `ol.steps` L285; `.whos-here .row` L305; `.numpad` L425; `.checks` L453; `.foot .foot-buttons` L472; `.growrow` L477; `.help-row` L482; `.bday` L556; `.child-coming .locked` L562; `.mysheets` L564 | nein |
| grid-template-columns | `100px minmax(0,1fr) auto` | 1 | `.passessment,.pstatus-row` L20 | nein |
| grid-template-columns | `116px 1fr` | 1 | `.growrow` L477 | nein |
| grid-template-columns | `1fr 1fr` | 1 | `.greet-moods,.greet-offers` L135 | nein |
| grid-template-columns | `2rem repeat(3,2.4rem)` | 1 | `.column` L418 | nein |
| grid-template-columns | `80px minmax(0,1fr)` | 1 | `.passessment,.pstatus-row` L22 | nein |
| grid-template-columns | `84px 1fr` | 1 | `.growrow` L475 | nein |
| grid-template-columns | `repeat(3,1fr)` | 1 | `.numpad` L425 | nein |
| grid-template-columns | `repeat(4,minmax(44px,1fr))` | 1 | `.pf-emojis` L161 | nein |
| grid-template-columns | `repeat(6,minmax(44px,1fr))` | 1 | `.pf-emojis` L163 | nein |
| height | `100%` | 1 | `html,body` L74 | nein |
| height | `17mm` | 1 | `.work` L604 | nein |
| height | `17px` | 1 | `.flagsvg` L265 | nein |
| height | `1px` | 2 | `.sr` L305; `.sr-only` L356 | nein |
| height | `20px` | 1 | `.iconbtn svg` L335 | nein |
| height | `22px` | 5 | `.pw-toggle svg` L110; `.pico svg` L190; `.roundstars svg` L338; `.focus-choice input` L579; `.gjdot` L622 | nein |
| height | `26px` | 1 | `.gjnumber` L619 | nein |
| height | `2px` | 1 | `.gjstations>li:not(:last-child)::before` L625 | nein |
| height | `38px` | 1 | `.pico` L189 | nein |
| height | `40px` | 1 | `.bigstars svg` L445 | nein |
| height | `44px` | 2 | `.pw-toggle` L109; `.iconbtn` L334 | nein |
| height | `8mm` | 1 | `.lines div` L605 | nein |
| height | `9px` | 1 | `.dot` L340 | nein |
| height | `auto` | 3 | `.kqr svg` L307; `.visual svg` L348; `.task .vis svg` L601 | nein |
| letter-spacing | `.02em` | 1 | `.pw-suggest b` L305 | nein |
| letter-spacing | `.04em` | 1 | `.motto` L473 | nein |
| letter-spacing | `.06em` | 2 | `.rec-code` L306; `.typed` L423 | nein |
| letter-spacing | `.09em` | 1 | `.eyebrow` L83 | nein |
| letter-spacing | `0` | 1 | `.info-btn` L176 | nein |
| line-height | `0` | 1 | `.flag` L264 | nein |
| line-height | `1` | 3 | `summary::after,[aria-expanded]::after` L27; `.info-btn` L176; `.score` L447 | nein |
| line-height | `1.15` | 1 | `h1,h2,h3` L78 | nein |
| line-height | `1.2` | 1 | `#greetDlg .greet-moods .btn,#greetDlg .greet-offers .btn` L136 | nein |
| line-height | `1.3` | 1 | `.column` L418 | nein |
| line-height | `1.35` | 1 | `#greetDlg .greet-reply` L143 | nein |
| line-height | `1.45` | 3 | `body` L75; `.feedback` L411; `.twister` L463 | nein |
| line-height | `1.5` | 1 | `.quote` L349 | nein |
| line-height | `1.6` | 1 | `.story` L484 | nein |
| line-height | `1.9` | 1 | `.ticks` L606 | nein |
| margin | `-10px -6px -10px 2px` | 1 | `.info-btn` L176 | nein |
| margin | `-1px` | 1 | `.sr-only` L356 | nein |
| margin | `0` | 13 | `body` L75; `h1,h2,h3` L78; `p` L82; `.greet-top h2` L133; `#profileTitle` L152; `.pf-set` L154; `.pf-foot` L166; `.login-copy p` L173; `.topbar .info-btn` L177; `.pleg-line` L208; `.welcome` L241; `.release-group ul` L255; `.tips` L464 | nein |
| margin | `0 0 2mm` | 1 | `.sheet h1` L596 | nein |
| margin | `0 0 4px` | 2 | `.phpart .ph` L221; `.ppreview h3` L227 | nein |
| margin | `0 0 6px` | 1 | `.release-group h3` L254 | nein |
| margin | `0 0 7px` | 1 | `.passessment p,.pstatus-row p` L20 | nein |
| margin | `0 auto` | 2 | `#app` L76; `.column` L418 | nein |
| margin | `10px 0` | 1 | `.pbasis` L21 | nein |
| margin | `10px 0 2px` | 1 | `.ph` L205 | nein |
| margin | `10px 0 4px` | 1 | `.psubjtitle` L209 | nein |
| margin | `10px 0 6px` | 2 | `.greet-q` L134; `#greetDlg .greet-q` L138 | nein |
| margin | `10px auto` | 1 | `.kqr svg` L307 | nein |
| margin | `12px 0` | 1 | `.word-options` L92 | nein |
| margin | `13px 0 4px` | 1 | `.pissue h4` L21 | nein |
| margin | `16px 0 4px` | 1 | `.psub` L282 | nein |
| margin | `1mm 0` | 1 | `.task .vis` L600 | nein |
| margin | `2mm 0` | 1 | `.task ul` L602 | nein |
| margin | `3px 0` | 1 | `.quick li` L285 | nein |
| margin | `4px 0` | 6 | `.pleg` L207; `.phpart ul` L221; `.phpart p` L221; `.pstuck li` L239; `.psteps li` L280; `.pgrants li` L304 | nein |
| margin | `4px 0 10px` | 1 | `.whos-here` L304 | nein |
| margin | `4px 0 16px` | 1 | `.gjstate` L615 | nein |
| margin | `4px 0 6px` | 1 | `.pguide-h` L203 | nein |
| margin | `5px 0` | 1 | `.pfirststeps p` L21 | nein |
| margin | `6px 0` | 6 | `.pbasis` L222; `.login-help p` L246; `.psteps` L280; `.rec-code` L306; `.klist` L311; `.kmeld` L312 | nein |
| margin | `6px 0 0` | 2 | `.quick ol` L285; `.feedback ol` L415 | nein |
| margin | `6px 0 10px` | 2 | `.pgrants` L303; `.pw-suggest` L305 | nein |
| margin | `6px 0 12px` | 1 | `.quick` L284 | nein |
| margin | `8px 0` | 2 | `.phow` L183; `.phpart` L220 | nein |
| margin | `8px 0 0` | 1 | `#greetDlg .greet-reply` L143 | nein |
| margin | `8px auto` | 1 | `.verb-kamera video` L311 | nein |
| margin | `9px 0` | 1 | `.pjourney-mini` L20 | nein |
| margin-bottom | `2px` | 1 | `.feedback .mark` L417 | nein |
| margin-bottom | `3.5mm` | 1 | `.task` L598 | nein |
| margin-bottom | `4mm` | 1 | `.sheet .meta` L597 | nein |
| margin-bottom | `4px` | 1 | `.tips li` L465 | nein |
| margin-bottom | `6px` | 1 | `.pf-set legend` L155 | nein |
| margin-left | `10px` | 1 | `summary::after,[aria-expanded]::after` L27 | nein |
| margin-left | `auto` | 2 | `.flags` L263; `.roundstars` L337 | nein |
| margin-right | `2mm` | 1 | `.task .nr` L599 | nein |
| margin-top | `10px` | 2 | `.pdisc` L206; `.mysheets` L564 | nein |
| margin-top | `12px` | 3 | `.poverview-details` L19; `.content-feedback` L93; `.release-group+.release-group` L253 | nein |
| margin-top | `16px` | 1 | `.plegend` L19 | nein |
| margin-top | `18px` | 1 | `.pset-end` L273 | nein |
| margin-top | `20px` | 1 | `.child-coming` L562 | nein |
| margin-top | `2mm` | 1 | `.work` L604 | nein |
| margin-top | `4px` | 2 | `#greetDlg .greet-reply .small` L144; `.focus` L325 | nein |
| margin-top | `6px` | 2 | `.pfoot` L221; `.test-actions` L283 | nein |
| margin-top | `8px` | 4 | `.greet-dlg .story` L139; `.login-body` L171; `.login-copy` L172; `.gjchecks` L621 | nein |
| max-height | `55mm` | 1 | `.task .vis svg` L601 | nein |
| max-height | `calc(100dvh - 24px)` | 1 | `.profile-dlg` L145 | nein |
| max-height | `calc(100vh - 24px)` | 1 | `.profile-dlg` L145 | nein |
| max-width | `100%` | 2 | `img` L14; `.visual svg` L348 | nein |
| max-width | `420px` | 1 | `.verb-kamera video` L311 | nein |
| max-width | `50%` | 1 | `.chip` L611 | nein |
| max-width | `560px` | 1 | `#app` L76 | nein |
| max-width | `60%` | 1 | `.chip` L336 | nein |
| max-width | `85mm` | 2 | `.task .vis` L600; `.task .vis svg` L601 | nein |
| max-width | `860px` | 1 | `#app` L331 | nein |
| min-height | `100%` | 1 | `#app` L76 | nein |
| min-height | `44px` | 13 | `.pbasis>summary` L21; `.pfaq>summary,.pissue>summary,.pissues>summary` L21; `summary` L22; `.btn.small` L97; `#greetDlg .greet-moods .btn,#greetDlg .greet-offers .btn` L136; `.greet-offers .btn` L141; `.pf-bday select` L160; `.pf-emojis button` L163; `.info-btn` L176; `.login-help summary` L245; `.flag` L264; `.bday select` L558; `.focus-choice` L578 | nein |
| min-height | `48px` | 1 | `#parentForm input` L582 | nein |
| min-height | `52px` | 2 | `.btn` L89; `.field select` L106 | nein |
| min-height | `54px` | 1 | `.key` L426 | nein |
| min-height | `64px` | 1 | `.login-roles .btn` L174 | nein |
| min-height | `66px` | 1 | `.typed` L423 | nein |
| min-width | `0` | 5 | `.profile-btn` L129; `.pf-set` L154; `.pf-names .field` L157; `.pf-bday select` L160; `.foot .foot-buttons` L472 | nein |
| min-width | `44px` | 3 | `.content-feedback .btn` L93; `.pf-emojis button` L163; `.info-btn` L176 | nein |
| min-width | `48px` | 1 | `.flag` L264 | nein |
| padding | `0` | 8 | `.pw-toggle` L109; `.pf-set` L154; `.pf-set legend` L155; `.pf-emojis button` L163; `.info-btn` L176; `.klist` L311; `.sr-only` L356; `.task ul` L602 | nein |
| padding | `0 8px` | 1 | `.flag` L264 | nein |
| padding | `10px` | 1 | `.rec-item` L291 | nein |
| padding | `10px 0` | 2 | `.pfaq,.pissue` L21; `.sheetrow` L583 | nein |
| padding | `10px 10px` | 1 | `.pf-names .field input` L158 | nein |
| padding | `10px 12px` | 4 | `.phow` L183; `.welcome li` L242; `.rec-code` L306; `.growrow` L475 | nein |
| padding | `10px 14px` | 2 | `.field select` L106; `.note-banner` L474 | nein |
| padding | `10px 18px` | 1 | `.btn` L89 | nein |
| padding | `12px` | 1 | `#profileDlg` L150 | nein |
| padding | `12px 0` | 1 | `.passessment,.pstatus-row` L20 | nein |
| padding | `12px 14px` | 2 | `.field input` L105; `.feedback` L411 | nein |
| padding | `12px 16px` | 1 | `.twister` L463 | nein |
| padding | `14px` | 3 | `.greet-dlg` L131; `.recorder` L286; `.child-coming .locked` L562 | nein |
| padding | `14px 16px` | 2 | `.quote` L349; `.story` L484 | nein |
| padding | `18px` | 1 | `.profile-dlg` L145 | nein |
| padding | `18px 22px` | 1 | `.itemcard` L350 | nein |
| padding | `1mm 2mm` | 1 | `.work` L604 | nein |
| padding | `1px 9px` | 1 | `.focus` L325 | nein |
| padding | `20px` | 1 | `.login-body` L171 | nein |
| padding | `20px 18px 22px` | 1 | `.qcard` L345 | nein |
| padding | `3mm 4mm` | 1 | `.task` L598 | nein |
| padding | `3px 6px` | 1 | `.pjourney-mini span` L20 | nein |
| padding | `4px 10px` | 1 | `.slot` L433 | nein |
| padding | `6px 0` | 1 | `.klist li` L312 | nein |
| padding | `6px 12px` | 2 | `.btn.small` L97; `.chip` L336 | nein |
| padding | `6px 8px` | 2 | `#greetDlg .greet-moods .btn,#greetDlg .greet-offers .btn` L136; `.pf-bday select` L160 | nein |
| padding | `8px` | 4 | `.growrow` L477; `.bday select` L558; `.pchild-request` L562; `.gjshaky` L622 | nein |
| padding | `8px 0` | 2 | `.ppreview>summary` L21; `.pfchoices` L21 | nein |
| padding | `8px 10px` | 3 | `.phpart` L220; `.kmeld` L312; `.dt th,.dt td` L353 | nein |
| padding | `8px 14px` | 1 | `.quick` L284 | nein |
| padding-block | `20px 48px` | 1 | `#app` L76 | nein |
| padding-bottom | `14px` | 1 | `.pfirststeps>li` L21 | nein |
| padding-bottom | `2mm` | 1 | `.sheet .meta` L597 | nein |
| padding-bottom | `env(safe-area-inset-bottom,0px)` | 1 | `html` L14 | nein |
| padding-inline | `16px` | 1 | `#app` L76 | nein |
| padding-left | `0` | 1 | `.welcome` L241 | nein |
| padding-left | `1.3em` | 2 | `.quick ol` L285; `ol.steps` L285 | nein |
| padding-left | `18px` | 3 | `.phpart ul` L221; `.psteps` L280; `.pgrants` L303 | nein |
| padding-left | `20px` | 2 | `.release-group ul` L255; `.tips` L464 | nein |
| padding-left | `22px` | 1 | `.feedback ol` L415 | nein |
| padding-right | `10px` | 1 | `.pbasis-t th` L223 | nein |
| padding-right | `58px` | 1 | `.pw-wrap input` L108 | nein |
| padding-top | `12px` | 1 | `.plegend` L19 | nein |
| padding-top | `6px` | 1 | `.pdisc` L206 | nein |
| padding-top | `env(safe-area-inset-top,0px)` | 1 | `html` L14 | nein |
| width | `100%` | 11 | `.field input` L105; `.field select` L106; `.rec-item audio` L292; `.verb-kamera video` L311; `.quote` L349; `.itemcard` L350; `.tablewrap` L351; `.dt` L352; `.treat` L480; `#sheetBtn` L562; `.mysheets .btn` L565 | nein |
| width | `1px` | 2 | `.sr` L305; `.sr-only` L356 | nein |
| width | `20px` | 1 | `.iconbtn svg` L335 | nein |
| width | `22px` | 5 | `.pw-toggle svg` L110; `.pico svg` L190; `.roundstars svg` L338; `.focus-choice input` L579; `.gjdot` L622 | nein |
| width | `26px` | 1 | `.gjnumber` L619 | nein |
| width | `28px` | 1 | `.flagsvg` L265 | nein |
| width | `38px` | 1 | `.pico` L189 | nein |
| width | `40px` | 1 | `.bigstars svg` L445 | nein |
| width | `44px` | 2 | `.pw-toggle` L109; `.iconbtn` L334 | nein |
| width | `min(280px,72vw)` | 1 | `.kqr svg` L307 | nein |
| width | `min(420px,calc(100vw - 24px))` | 1 | `.profile-dlg` L145 | nein |
