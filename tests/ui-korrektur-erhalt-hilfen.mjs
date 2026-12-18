import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtemp,mkdir,writeFile,symlink,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {readFileSync} from 'node:fs';
const e1Help=JSON.parse(readFileSync(new URL('./fixtures/lieferung6-e1-help.json',import.meta.url),'utf8'));
const h04About=JSON.parse(readFileSync(new URL('./fixtures/ui-v4-functions.json',import.meta.url),'utf8')).h0104.moduleLiteralChanges.filter(x=>x.before.startsWith('aboutClosed:')).map(x=>Object.fromEntries(['before','after'].map(k=>[k,x[k].slice(13,-1).replace(/<[^>]*>/g,'')])));


const h04Concept=JSON.parse(readFileSync(new URL('./fixtures/ui-v4-functions.json',import.meta.url),'utf8')).h0104.conceptLiteralChanges.map(x=>Object.fromEntries(['before','after'].map(k=>[k,x[k].replace(/<[^>]*>/g,'')])));

// Pin ALL historical module bytes, not just index.html. Shared static daily/story
// datasets are verified unchanged before being read through the temporary root.
export async function historicalModuleRoot(t,commit,root){
 const base=await mkdtemp(join(tmpdir(),'bq-ui-old-modules-'));t.after(()=>rm(base,{recursive:true,force:true}));
 const paths=execFileSync('git',['ls-tree','-r','--name-only',commit,'--','src/module/'],{cwd:root,encoding:'utf8'}).trim().split('\n').filter(Boolean);
 for(const path of paths){const file=join(base,path);await mkdir(dirname(file),{recursive:true});await writeFile(file,execFileSync('git',['show',commit+':'+path],{cwd:root,maxBuffer:12*1024*1024}));}
 assert.equal(execFileSync('git',['diff',commit,'--name-only','--','docs/inhalte/','docs/lizenzen/advent-nussknacker.json'],{cwd:root,encoding:'utf8'}).trim(),'','shared daily/story data must be byte-identical to the pinned baseline');await symlink(join(root,'docs'),join(base,'docs'),'dir');return join(base,'src/module');
}

// A versioned semantic projection for exactly the approved UI corrections.
// Unaffected rendered words retain order; reshaped sections retain every old
// fact token and existing logical field/action, with explicit control adapters.
export async function correctionSnapshot(page,{baseline=false,grantComposite=false,profileComposite=false}={}){
 if(!profileComposite&&await page.locator('[data-focused-setting="settings"]').count()&&await page.locator('[data-profile-edit],[data-profile-back]').count()){
  const original=await page.locator('#pProfileForm').count()?'profile':await page.locator('#pSchoolForm').count()?'school':'overview',snapshots={};
  snapshots[original]=await correctionSnapshot(page,{baseline,profileComposite:true});
  const overview=async()=>{if(await page.locator('[data-profile-back]').count())await page.locator('[data-profile-back]').click();await page.locator('[data-profile-edit="profile"]').waitFor();};
  await overview();if(!snapshots.overview)snapshots.overview=await correctionSnapshot(page,{baseline,profileComposite:true});
  for(const kind of ['profile','school'])if(!snapshots[kind]){await overview();await page.locator('[data-profile-edit="'+kind+'"]').click();await page.locator(kind==='profile'?'#pProfileForm':'#pSchoolForm').waitFor();snapshots[kind]=await correctionSnapshot(page,{baseline,profileComposite:true});}
  await overview();if(original!=='overview'){await page.locator('[data-profile-edit="'+original+'"]').click();await page.locator(original==='profile'?'#pProfileForm':'#pSchoolForm').waitFor();}
  const facts={},fields=new Map(),actions=new Map();for(const snap of Object.values(snapshots)){for(const [region,bag]of Object.entries(snap.facts)){const dest=facts[region]||(facts[region]={});for(const [word,n]of Object.entries(bag))dest[word]=(dest[word]||0)+n;}for(const field of snap.fields)fields.set(field.key,field);for(const action of snap.actions)actions.set(JSON.stringify(action),action);}
  return {issues:Object.values(snapshots).flatMap(x=>x.issues),untouched:snapshots.overview.untouched,facts,fields:[...fields.values()],actions:[...actions.values()]};
 }
 if(!grantComposite&&await page.locator('[data-grant-form]').count()){
  const overview=await correctionSnapshot(page,{baseline,grantComposite:true});
  await page.locator('[data-grant-form]').click();await page.locator('#pGrantForm').waitFor();
  const form=await correctionSnapshot(page,{baseline,grantComposite:true});
  await page.locator('#pGrantForm [data-grant-cancel]').click();await page.locator('[data-grant-form]').waitFor();
  assert.ok(form.facts['UI015-grants'],'real separate form contributes every original grant fact');
  assert.equal(overview.fields.filter(x=>x.key.startsWith('pGrant')).length,0,'overview never contains the old combined form');
  return {...overview,issues:[...overview.issues,...form.issues],facts:{...overview.facts,'UI015-grants':form.facts['UI015-grants']},fields:[...overview.fields,...form.fields.filter(x=>x.key.startsWith('pGrant'))],actions:[...overview.actions,...form.actions.filter(x=>x.key.startsWith('UI015-grants|'))]};
 }
 return page.evaluate(({baseline,h04About,h04Concept,e1Help})=>{
 const norm=s=>String(s||'').replace(/\s+/g,' ').trim(),grade={RS:'Requires support (RS)',C:'Consolidating (C)',M:'Meeting expectations (M)',E:'Extending (E)'},regions=new Map(),add=(name,e)=>{if(e)regions.set(e,name);};
 for(const id of['pManualFocus','pAllUnlocks'])add('UI004-hierarchy-'+id,document.getElementById(id));
 add('UI025-daily',document.querySelector('#pDailyExplain'));add('K03-feedback',document.querySelector('#pContentFeedback'));
 add('UI010-013-016-017-evaluations',document.getElementById('pStandardCatalog'));add('UI005-overview',document.querySelector('#pWhere'));add('UI001-004-007-practice',document.querySelector('.pfmode'));add('UI006-evaluation-summary',document.querySelector('.pfmode')?.previousElementSibling);add('UI009-sheets',document.querySelector('#pPracticeSheets'));add('UI010-013-016-017-evaluations',document.querySelector('#pEvaluations'));add('UI014-profile',document.querySelector('#pProfileForm'));add('K01-personal-summary',document.querySelector('[data-psec="settings"]'));add('K01-personal-summary',document.querySelector('[data-school-empty-card]'));add('UI027-K02-extras',document.querySelector('[data-psec="extras"]'));add('UI015-grants',document.querySelector('#pGrantForm'));
 document.querySelectorAll('[data-parent-quest]').forEach(e=>add('UI021-024-quest-'+e.dataset.parentQuest,e));document.querySelectorAll('[data-psrow]').forEach(e=>add('UI011-013-evaluation-'+e.dataset.psrow,e));
 const region=e=>{for(let p=e;p;p=p.parentElement)if(regions.has(p))return regions.get(p);return 'untouched';};
 const reachable=e=>{for(let p=e;p&&p!==document.body;p=p.parentElement){if(p.hasAttribute('hidden')){if(!p.matches('[data-psdetrow]'))return false;if(!document.querySelector('[data-psdet="'+p.dataset.psdetrow+'"]'))return false;continue;}if(getComputedStyle(p).display==='none'||getComputedStyle(p).visibility==='hidden')return false;}return true;};
 // Teil1 replaces only these explicit duplicate/body locations. Their new
 // destinations are tested in eltern-styleguide-teil1, C1 and F2–F5; all
 // other words/fields/actions retain the original strict comparison below.
 const removed=e=>!!e.closest('#pSummary,.poverview-details,#pSchool,[data-psec="concept"],[data-psec="support"],#pWhere .psubject-status')||!!(document.querySelector('#pBack')&&e.closest('#aboutBody > details.pcard:not(.ppreview)'));
 const revisedFAQ=e=>!!e.closest('[data-faq="selection"],[data-faq="locked"],[data-faq="goal"],[data-faq="support"]')&&!e.closest('summary');
 const revisedIntro=e=>!!e.closest('.ppreview > p,.ppreview > .bq-stack > p,.ppreview > .bq-disclosure__body > p');
 const teil1=!!window.__uiFunctionBytes?.parentConceptHTML;
 const teil2=!!window.__uiFunctionBytes?.schoolEvaluationFrameHTML;
 const teil3=!!window.__uiFunctionBytes?.personalSettingsPageHTML;
 const revisedAdvice=e=>{const q=e.closest('[data-parent-quest]')?.dataset.parentQuest;return ['numbers','round','combos','wordprob','detective'].includes(q)&&!!e.closest('.phpart.trip > ul > li:not(:last-child)')||['wordprob','combos'].includes(q)&&!!e.closest('.phpart.way > p:first-of-type');};
 const addedOverviewFooter=e=>!!e.closest('#pWhere > p.bq-muted:last-child')&&!e.closest('.pother');

 const normalizeTeil1=(value,e)=>{
  if(e.id==='pSetBack'&&value==='‹ Übersicht')value='← Zurück';
  const focused=document.querySelector('[data-focused-setting]')?.dataset.focusedSetting,name=window.__step2.read('name','');
  if(e.matches('#aboutBody > h1.psubjtitle')&&focused==='backup'&&value==='Sicherung & Daten'){const last=window.__step2.read('lastBackup',null);value='💾 Sicherung & Daten · '+(last?last.split('-').reverse().join('.'):'noch nie gesichert');}
  if(e.matches('#aboutBody > h1.psubjtitle')&&focused==='grants'&&value==='Zugriff & Freigaben')value='🔐 Zugriff & Freigaben';
  if(e.matches('#aboutBody > h1 + p.small')&&focused==='settings'&&value==='Einstellungen für '+name+' › Persönliche Einstellungen')value='Einstellungen für '+name;
  if(e.matches('#aboutBody > h1 + p.small')&&focused==='grants'&&value==='Einstellungen für '+name+' · nur mit Konto')value='Einstellungen für '+name;
  if(e.matches('.psection-title')){const scope=e.closest('[data-psec]')?.dataset.psec,labels={backup:['Sicherung & Daten','💾 Sicherung & Daten'],grants:['Zugriff & Freigaben (nur mit Konto)','🔐 Zugriff & Freigaben'],family:['Familie (nur mit Konto)','👪 Familie'],devices:['Meine Geräte (nur mit Konto)','📱 Meine Geräte']}[scope];if(labels&&value===labels[0])value=labels[1];}
  if(e.matches('#pFamilyChildren .bq-table-row > span > span.bq-muted')&&/^· Benutzername /.test(value))value='('+value.slice('· Benutzername '.length)+')';
  if(e.matches('[data-psec="extras"] > .psec-body > p:first-child')&&value==='Was '+name+' neben den Aufgaben bekommt, meist zur Auswahl nach einer Runde mit Stern („Choose your treat“).')value='Was Ihr Kind neben den Aufgaben bekommt, meist nach einer Runde mit Stern. Explain it to me steht für Sie auf der Übersicht.';

  if(teil3&&e.matches('[data-psec="extras"] fieldset.bq-radio-group > legend')){if(norm(e.textContent)!=='So spannend dürfen sie höchstens sein:')issues.push('exact Part3 story-limit caption');if(value==='So spannend dürfen sie höchstens sein:')value='Geschichten dürfen höchstens so spannend sein:';}
  if(e.id==='kBack'&&value==='‹ Zurück')value='← Zurück';
  if(e.closest('[data-faq="evaluation"] > .bq-inline-body > p:first-child')){if(value==='Unter')value='';value=value.replace('› „Evaluation übernehmen“','› Evaluation übernehmen');}
  if(e.closest('.phelpq .pfoot'))value=value.replace(/^Quelle:/,'Grundlage:');
  if(e.closest('.pbasis'))value=value.replace('Noch keine Aufgaben in dieser Quest.','Noch nicht geübt.');
  if(e.closest('#pGlance h2,#pDailyExplain h2'))value=value.replace(/^[14] · /,'');
  if(e.closest('#pContentFeedback h2'))value=/^3 · Was /.test(value)?'Was deinem Kind gefällt':value.replace(/^3 · /,'');
  if(e.id==='pBack'&&value==='‹ Übersicht')value='← Alle Fächer';
  if(e.id==='pHelpBack'&&value==='‹ Übersicht')value='← Zurück';
  if(e.matches('h1')&&document.querySelector('#pHelpBack')&&value==='Hilfe')value='❓ Hilfe';
  if(e.closest('#pFirstSteps li > a')||e.matches('a[data-phelp-concept]'))value=value.replace(/ ›$/,'');
  if(e.matches('#pFirstSteps [data-evaluation-new]')&&value==='Evaluations')value='Evaluation übernehmen';
  if(e.matches('[data-all-unlocks]')&&value==='Alle Fächer: Evaluations & Aufgabensteuerung › Quests freigeben ›')value='Alle Fächer: Quests freigeben ›';
  if(teil2&&e.matches('[data-eval-action="open"]')){if(norm(e.textContent)!=='Evaluation übernehmen')issues.push('exact Part2 evaluation-start copy');if(value==='Evaluation übernehmen')value='Evaluation hinzufügen';}
  if(teil2&&e.closest('[data-native-check="pSchoolWeak"]')&&value==='Nur mit C oder RS')value='Nur Consolidating (C) / Requires support (RS)';
  if(e.matches('#pSchoolEvaluation > form > h2')&&value==='3 · Evaluation übernehmen')value='Evaluation übernehmen';
  return value;
 };
 // Part2 copy projections are exact, ID-scoped and validated before the
 // historical token comparison. They preserve all unrelated facts and fields.
 const normalizePart2=(value,e)=>{
  if(!teil2)return value;
  const child=window.__step2.read('name','');
  const rows=[
   ['#pAllUnlocks > .bq-disclosure__body > p:first-of-type',`Zum Start sind die ersten Quests jedes Fachs freigegeben, damit ${child} sofort üben kann. Weitere Quests geben Sie frei, wenn sie in der Schule drankommen oder ${child} neugierig ist. Was in der Klasse noch nicht dran war, können Sie sperren.`,'Zum Start sind die ersten Quests jedes Fachs frei. Weitere geben Sie frei, wenn sie in der Schule drankommen oder Ihr Kind neugierig ist.','unlock introduction'],
   ['#pPracticeSheets > p:last-child',`Neue Blätter: auf der Startseite von ${child} („📄 Practice sheet“) oder bei einer Quest in der Fachansicht.`,'Neue Blätter entstehen auf der Startseite des Kindes unter „Practice sheet“ oder bei einer Quest in der Fachansicht.','worksheet footer'],
   ['[data-practice-panel] > p','Learning goals sind alle bewerteten Standards einer Evaluation. Standards mit M übt Big Quest nicht extra.','Learning goals entstehen aus Evaluations. Standards mit M übt Big Quest nicht extra.','rated-standard definition']
  ];
  for(const [selector,current,previous,label]of rows)if(e.matches(selector)&&(label!=='rated-standard definition'||value.startsWith('Learning goals')&&window.__step2.schoolData()?.tasks.some(t=>!t.pending&&!t.manual?.withdrawn))){if(norm(e.textContent)!==current)issues.push('exact Part2 '+label);return value===current?previous:value;}
  return value;
 };
 const issues=[],facts={},outside=[],seen=new Set(),deviceFields=[...document.querySelectorAll('.kgeraete > li > span.small,[data-device-time]')],deviceTimes=window.__uiDeviceFrame?.expected||[];
 if(deviceFields.length&&!Number.isFinite(window.__uiDeviceFrame?.at))issues.push('missing device render revision');
 if(document.querySelector('[data-psec="devices"]')&&deviceFields.length!==deviceTimes.length)issues.push('complete real device timestamp fields');
 for(let i=0;i<deviceFields.length;i++)if(!reachable(deviceFields[i])||norm(deviceFields[i].textContent)!==norm(deviceTimes[i]?.text))issues.push('exact real device timestamp field '+i);
 const first=document.querySelector('#pFirstSteps li:first-child p');
 if(first&&reachable(first)){const old='Legen Sie Ihr Kind an. Erstellen Sie den Start-QR-Code und scannen Sie ihn mit dem Gerät Ihres Kindes – oder geben Sie dort Benutzername und Startcode ein. Weitere Kinder legen Sie genauso an; bei Bedarf laden Sie den zweiten Elternteil ein.',current='Legen Sie Ihr Kind an. Übt es auf einem eigenen Gerät, scannen Sie dort den Start-QR-Code – oder geben Sie Benutzername und Startcode ein. Übt es auf diesem Gerät, tippen Sie „Auf diesem Gerät anmelden“. Weitere Kinder legen Sie genauso an; bei Bedarf laden Sie den zweiten Elternteil ein.';const teil1Current=current.replace('scannen Sie dort den Start-QR-Code','öffnen Sie dort den Start-QR-Code').replace('Startcode ein. Übt es auf diesem Gerät','Startcode ein; übt es auf diesem Gerät');if(norm(first.textContent)!==(baseline?old:teil1?teil1Current:current))issues.push('UI028 / Teil1 exact approved first-step copy');}
 // L6 exact presentation adapter: validate both complete versions of the
 // changed header before comparing its retained selected-child fact.
 const header=document.querySelector('#aboutBody .bq-parent-header'),l6=!!header?.querySelector('.bq-parent-bar .bq-parent-flag'),headerParts=header?[...header.querySelectorAll('.bq-parent-bar,.bq-parent-title,#pMenuPopup,#pKidPopup')]:[];
 // Exclude only the verified profile action. Keep direct text nodes in the exact menu comparison.
 const popup=header?.querySelector('#pMenuPopup'),menuCopy=popup?.cloneNode(true);
 const ownName=header?.querySelector('#kOwnName'),ownAction=header?.querySelector('#kMeinProfil');
 if(ownName||ownAction){
  const username=window.__step2?.kontoIch()?.anmeldename;
  const valid=username&&ownName&&ownAction&&header.querySelectorAll('#kOwnName').length===1&&header.querySelectorAll('#kMeinProfil').length===1
   &&ownName.tagName==='P'&&ownName.className==='bq-muted'&&ownName.parentElement===popup?.parentElement&&norm(ownName.textContent)===norm(username)
   &&popup?.firstElementChild===ownAction&&ownAction.tagName==='BUTTON'&&ownAction.type==='button'&&ownAction.className==='bq-button bq-button--secondary bq-parent-item'
   &&ownAction.getAttributeNames().sort().join(',')==='class,id,type'&&!ownAction.children.length&&norm(ownAction.textContent)===norm('Mein Profil · '+username);
  if(valid)menuCopy.firstElementChild.remove();
  else issues.push('exact authorized own-profile header and action');
  if(ownName)headerParts.push(ownName);
 }
 if(header){const name=norm(header.querySelector('.bq-parent-child')?.textContent),menu=norm(menuCopy?.textContent),bar=norm(header.querySelector('.bq-parent-bar')?.textContent);if(bar!==(l6?'☰HilfeAbmelden':'Elternbereich ·'+name+'Hilfe☰'))issues.push('L6 exact header bar');if(menu!==(l6?'Evaluations & Aufgabensteuerung⚙ EinstellungenÜber Big Quest':'Evaluations & Aufgabensteuerung⚙ EinstellungenSpracheDeutschEnglishÜber Big QuestAbmelden'))issues.push('L6 exact chapter menu');if(l6&&norm(header.querySelector('.bq-parent-title')?.textContent)!=='👪 ElternbereichKind'+name)issues.push('L6 exact selected-child row');}
 const weakControl=document.querySelector('[data-native-check="pSchoolWeak"]');if(teil2&&weakControl&&weakControl.textContent!=='Nur mit C oder RS')issues.push('exact approved Page5 weak-filter copy');
 const listChild=document.querySelector('[data-eval-list-child]'),selectedChild=header?.querySelector('.bq-parent-child'),selectedLabel=norm(selectedChild?.querySelector(':scope > span:first-child')?.textContent||selectedChild?.textContent);if(teil2&&listChild&&norm(listChild.textContent)!==selectedLabel)issues.push('exact selected-child copy beside the Page5 Back link');
 const sort=document.querySelector('#pEvaluations [data-psf="sort"]');if(teil2&&sort)issues.push('Part2 expressly removed Sort control');if(sort&&(JSON.stringify([...sort.options].map(e=>[e.value,e.textContent]))!==JSON.stringify([['date','Datum (neueste zuerst)'],['subject','Fach'],['level','Einstufung (schwächste zuerst)']])||norm(sort.closest('label').firstChild.textContent)!=='Sortieren'))issues.push('exact historical Sort control before approved5.1 removal');
 const steps=document.querySelector('#pEvaluations ol.bq-step-cards'),stepBefore=['· Text einfügen','· Big Quest ersetzt Namen auf diesem Gerät. Sie erlauben den Versand je Evaluation.','', '· erst dann wird gespeichert'],stepAfter=['Text der Evaluation aus Toddle einfügen.','Namen ersetzt Big Quest selbst. Mit Ihrer Erlaubnis geht der Text an Claude.','Big Quest ordnet das Fach zu und zeigt jeden Standard mit Stufe und der Quest, die es übt.','Erst jetzt wird gespeichert. Fokus und „Practise Today“ passen sich an.'];
 if(steps){const cards=[...steps.children];if(cards.length!==4)issues.push('four complete introduction cards');cards.forEach((card,i)=>{if(norm(card.querySelector('p')?.textContent)!==(teil2?stepAfter:stepBefore)[i])issues.push('exact approved step-card copy '+i);});}
 const walker=document.createTreeWalker(document.querySelector('#app'),NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){const n=walker.currentNode,e=n.parentElement;if(!norm(n.textContent)||!reachable(e)||e.closest('script,style,option,svg,.sr,.sr-only,.pslabels,[aria-hidden="true"],[data-bq-ordinal]'))continue;
  // SG-CR-007. Keep the approved readings and help copy exact, including
  // the stable internal issue identity. Every other node stays in order.
  if(e.matches('#kSync')){
    const value=norm(n.textContent);
    if(baseline?/^🔄 Letzter Abgleich: (gerade eben|vor \d+ Min\.)$/.test(value):/^(?:Auf diesem Gerät gespeichert\. Wir versuchen es später erneut\. · )?Zuletzt geprüft um (?:[01]\d|2[0-3]):[0-5]\d$/.test(value)){
      outside.push('SG007_CONFIRMED');continue;
    }
  }
  const problem=e.closest('.pissue[data-issue]');
  if(problem){
    const code=problem.dataset.issue;
    if(e.closest('summary')){
      if(!baseline&&/BQ-\d{4}/.test(n.textContent))issues.push('Visible technical identifier');
      const heading=norm(n.textContent).replace(/^BQ-\d{4} · /,'');
      if(baseline&&!norm(n.textContent).startsWith(code+' · '))issues.push('Original issue mismatch');
      outside.push(code+' '+(!baseline&&code==='BQ-3001'&&heading==='Lernstand noch nicht vollständig geprüft'?'Lernstand konnte nicht geladen werden':heading));
      continue;
    }
    if(!baseline&&code==='BQ-3001'&&e.matches('p')){
      const approved=new Map([
        ['Big Quest konnte die Prüfung nicht abschließen. Die Meldung unter der Kopfzeile nennt den Grund.','Big Quest konnte die Daten Ihrer Kinder gerade nicht aus dem Speicher holen.'],
        ['Der lokale Speicher kann ältere Daten enthalten. „Zuletzt geprüft“ nennt den letzten bestätigten Abgleich. Neue Einträge anderer Geräte können später eintreffen.','Es geht nichts verloren; Ihr Kind kann auf seinem Gerät weiter üben.'],
        ['Versuchen Sie es erneut. Steht dort eine Uhrzeit, wartet Big Quest bis dahin und prüft dann automatisch. Bei fehlendem Zugriff prüfen Sie die Freigabe mit Ihrer Familie. Bei anhaltenden Problemen wenden Sie sich an die Administration.','Prüfen Sie die Internetverbindung, tippen Sie „Erneut versuchen“ oder öffnen Sie Big Quest später noch einmal.']
      ]);
      if(!approved.has(norm(n.textContent)))issues.push('Unexpected help copy');
      outside.push(approved.get(norm(n.textContent)));continue;
    }
  }
  const e1Issue=e.closest('[data-issue="BQ-3002"]');
  if(e1Issue&&!e.closest('[data-issue="BQ-3002"] > summary')){if(!seen.has(e1Issue)){const shape=[...(e1Issue.querySelector(':scope > .bq-inline-body')||e1Issue).children].filter(x=>x.tagName!=='SUMMARY'&&reachable(x)).map(x=>[x.tagName,norm(x.textContent)]);if(JSON.stringify(shape)!==JSON.stringify(e1Help[baseline?'before':'after']))issues.push('E1 exact entire approved empty parent help copy/structure; no hidden row/history exemption');outside.push('APPROVED_E1_CURRENT_HELP_COPY');seen.add(e1Issue);}continue;}
  if(e.matches('#pLearnMore > .bq-row > span.bq-muted')){if(baseline||norm(n.textContent)!=='Anwenderhandbuch')issues.push('Nachtrag B3 exact approved handbook subtitle');continue;}
  if(e.matches('[data-grant-replacement-note]')){if(norm(e.textContent)!=='Gibt es für dieselbe Person schon eine laufende Freigabe, ersetzt die neue sie.')issues.push('Part3 exact Guide replacement explanation');continue;}
  if(e.closest('[data-account-page-back]')){const a=e.closest('[data-account-page-back]'),family=document.querySelector('[data-account-page="family"]');if(a.getAttribute('href').split('?')[0]!==a.dataset.accountPageBack||norm(a.textContent)!==(family?'‹ Einstellungen':'‹ Übersicht'))issues.push('Part3 exact persistent account Back');continue;}
  if(e.matches('[data-account-title]')){const family=document.querySelector('[data-account-page="family"]');if(norm(e.textContent)!==(family?'👪 Familie':'⚙️ Einstellungen'))issues.push('Part3 exact persistent account title');continue;}
  if(e.matches('[data-account-scope]')){if(norm(e.textContent)!=='gilt für alle Kinder und Geräte · nur mit Konto')issues.push('Part3 exact persistent account scope');continue;}
  if(e.closest('[data-profile-edit],[data-profile-back]')){const a=e.closest('[data-profile-edit],[data-profile-back]'),back=a.hasAttribute('data-profile-back'),text=norm(a.textContent),target=back?'#eltern/einstellungen/kind':'#eltern/einstellungen/kind/'+(a.dataset.profileEdit==='profile'?'profil':'schule');if(a.getAttribute('href').split('?')[0]!==target||!(back?['‹ Zurück','‹ Back']:a.matches('[data-school-empty-card] [data-profile-edit="school"]')?['Schule und Klasse ändern','Change school and class']:['Ändern','Change']).includes(text))issues.push('Part3 exact new profile navigation only');continue;}
  if(e.closest('[data-grant-form],[data-grant-cancel]')){const a=e.closest('[data-grant-form],[data-grant-cancel]'),form=a.hasAttribute('data-grant-form'),text=norm(a.textContent),target=form?'#eltern/einstellungen/freigaben/erteilen':'#eltern/einstellungen/freigaben';if(a.getAttribute('href').split('?')[0]!==target||!(form?['Freigabe erteilen','Grant access']:['‹ Zurück','‹ Back','Abbrechen','Cancel']).includes(text))issues.push('Part3 exact new grant navigation only');continue;}
  const backupSummary=e.closest('[data-psec="backup"]:not([data-focused-setting]) > .psec-body > p:first-child');
  if(backupSummary&&backupSummary.querySelector('strong')){if(!seen.has(backupSummary)){const name=window.__step2.read('name',''),last=window.__step2.read('lastBackup',null),date=last?last.split('-').reverse().join('.'):null,expected='Lernstand von '+name+': '+(date||'noch nie gesichert');if(norm(backupSummary.textContent)!==expected)issues.push('Part3 exact Guide backup summary and actual child/date');outside.push('Letzte Sicherung: '+(date||'noch nie'));seen.add(backupSummary);}continue;}
  const backupDescription=e.closest('[data-focused-setting="backup"] > p:first-of-type');
  if(backupDescription&&norm(backupDescription.textContent).startsWith('Sichert den Lernstand von ')){if(!seen.has(backupDescription)){const name=window.__step2.read('name',''),expected='Sichert den Lernstand von '+name+' als Datei: Antworten, Sterne, Abzeichen, Übungsblätter, Einstellungen und Aufnahmen. Bewahren Sie die Datei zum Beispiel in „Dateien“ auf oder schicken Sie sie sich selbst. Sichern Sie am besten auf dem Gerät, auf dem Ihr Kind übt, in Big Quest vom Home-Bildschirm.';if(norm(backupDescription.textContent)!==expected)issues.push('Part3 exact complete Guide backup description');outside.push('Sichert den Lernstand dieses Kindes als Datei: Antworten, Sterne, Abzeichen, Übungsblätter, Einstellungen und Aufnahmen. Bewahren Sie sie z. B. in „Dateien“ auf oder schicken Sie sie sich selbst. Bitte dort sichern, wo Ihr Kind übt: auf seinem Gerät in Big Quest vom Home-Bildschirm, nicht in Safari.');seen.add(backupDescription);}continue;}
  if(removed(e))continue;
  if(e.matches('[data-eval-list-child]'))continue; // Exact repeated selected-child fact validated against the visible retained parent header.
  if(e.closest('#pEvaluations label')?.contains(sort)||steps?.contains(e)&&e.closest('p'))continue;

  if(revisedFAQ(e)||revisedIntro(e)||revisedAdvice(e)||addedOverviewFooter(e)){
   if(teil1){const group=e.closest('[data-faq]')?.dataset.faq||(revisedAdvice(e)?'advice-'+e.closest('[data-parent-quest]').dataset.parentQuest:addedOverviewFooter(e)?'overview-footer':'coming-intro'),bag=facts['TEIL1-current-'+group]||(facts['TEIL1-current-'+group]={});for(const token of norm(n.textContent).toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu)||[])bag[token]=(bag[token]||0)+1;}
   continue;
  }
  const headerPart=headerParts.find(x=>x.contains(e));if(headerPart){if(!seen.has(header)){outside.push('L6_HEADER '+norm(header.querySelector('.bq-parent-child')?.textContent));seen.add(header);}continue;}
  if(norm(n.textContent)==='gilt nur für dieses Kind'&&(e.closest('#pSettingsChildGroup > summary')||e.matches('#aboutBody > section.pcard > p.small')&&e.previousElementSibling?.matches('h2')&&norm(e.previousElementSibling.textContent)==='Einstellungen für '+window.__step2.read('name',''))){continue;}
  if(e.matches('#pPracticeBack')===false&&e.matches('p.small')&&e.previousElementSibling?.matches('h1')&&e.previousElementSibling.previousElementSibling?.querySelector('#pPracticeBack')){const name=window.__step2.read('name',''),expected=l6?'Gilt nur für '+name+'.':name+' · gilt nur für dieses Kind';if(norm(e.textContent)!==expected)issues.push('L6 exact named practice scope');if(!seen.has(e)){outside.push('L6_PRACTICE_SCOPE '+name);seen.add(e);}continue;}
  const closedRule=e.closest('[data-concept-anchor="goals"] + p + ul > li:nth-child(4)');
  if(closedRule){if(!seen.has(closedRule)){const text=norm(closedRule.textContent);if(!h04Concept.some(x=>text===norm(x[baseline?'before':'after'])))issues.push('H04 exact entire Peter-approved concept line including no-time sentence');outside.push('APPROVED_H04_CONCEPT_CLOSED');seen.add(closedRule);}continue;}
  const closedInfo=e.closest('[data-concept-anchor="goals"] + p + ul > li:nth-child(3)');
  if(closedInfo){if(!seen.has(closedInfo)){const text=norm(closedInfo.textContent),expected=h04About.find(x=>text===norm(x[baseline?'before':'after']));if(!expected)issues.push('H04 exact entire approved aboutClosed paragraph');outside.push('APPROVED_H04_ABOUT_CLOSED');seen.add(closedInfo);}continue;}
  const colorParagraph=e.closest('[data-faq="colors"] > p,[data-faq="colors"] > .bq-inline-body > p');if(colorParagraph){if(!seen.has(colorParagraph)){const w=document.createTreeWalker(colorParagraph,NodeFilter.SHOW_TEXT),parts=[];while(w.nextNode())if(reachable(w.currentNode.parentElement))parts.push(w.currentNode.textContent);outside.push(norm(parts.join('')));seen.add(colorParagraph);}continue;}
  const emptyHeading=e.closest('.pfmode > .bq-focus-heading'),noEvaluation=!window.__step2?.schoolData()?.tasks.some(t=>!t.pending&&!t.manual?.withdrawn);if(baseline&&noEvaluation&&emptyHeading&&[...emptyHeading.parentElement.querySelectorAll(':scope > .bq-focus-heading')].indexOf(emptyHeading)>0){if(emptyHeading.nextElementSibling?.matches('.pv-row'))issues.push('NV-SYS03 only a genuinely empty goal group heading may be omitted');continue;}
  const repeatedStep=e.closest('#pFirstSteps .pfirststeps > li > a.ptopic small');if(repeatedStep){const title=repeatedStep.closest('li').querySelector(':scope > div > b')?.textContent;if(norm(repeatedStep.textContent)!==norm(title))issues.push('NV02 only a truly repeated step heading may be collapsed');continue;}
  if(first?.contains(e)){if(!seen.has(first)){outside.push('APPROVED_UI028_FIRST_STEP');seen.add(first);}continue;}
  if(e.matches('h2')&&e.closest('[data-psec="extras"]')&&norm(e.textContent)==='Extras'){if(!baseline)issues.push('UI027 duplicate embedded Extras');continue;}
  let value=e.closest('#pStandardCatalog > summary')?'APPROVED_MAPPING_CATALOGUE_TITLE':norm(n.textContent);if(e.matches('#pGlance > p')&&e.firstChild===n)value=value.replace(/^[^\p{L}\p{N}]+/u,'');if(e.matches('[data-sync-details]'))value=value.replace(/ ›$/,'');if(e.closest('.pissue > summary'))value=value.replace(/^(BQ-\d+)\s*·\s*/,'$1 ');if(deviceFields.includes(e))value=deviceTimes[deviceFields.indexOf(e)]?.stable||value;if(baseline&&e.closest('[data-locked-quest]'))value=value.replace(/^🔒\s*/,'');
  value=normalizePart2(normalizeTeil1(value,e),e);
  if(!baseline&&e.closest('[data-issue="BQ-1001"]'))value=value.replace('der Hinweis zur Datenaktualisierung steht','der aktuelle BQ-1001-Hinweis steht');
  if(!baseline&&e.closest('details'))value=value.replace('Siehe „Zugang verloren“ unter „Meldungen und Lösungen“.','Siehe BQ-2001 unter „Meldungen und Lösungen“.');
  // UI007 merges the old duplicate active Learning-goal label into the source badge.
  if(baseline&&e.closest('.pfmode > .pv-row')&&/^Learning goal(?: ·|$)/.test(value)&&!value.includes('Evaluation'))value=value.replace(/^Learning goal(?: · )?/,'');
  const code=value.match(/^(\d+\s*×\s*)?(RS|C|M|E)$/);if(code&&e.matches('.bq-rating-outline,.bq-badge--assessment'))value=(code[1]||'')+grade[code[2]];
  const key=region(e);if(key==='untouched')outside.push(value);else{const bag=facts[key]||(facts[key]={});for(const token of value.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu)||[])bag[token]=(bag[token]||0)+1;}
 }
 const fields=[];
 for(const e of document.querySelectorAll('#app input,#app select,#app textarea')){
  if(e.matches('#pEvaluations [data-psf="sort"]'))continue; // Exact5.1 control removal, validated above; no other field exemption.
  if(e.name==='storyCapChoice')continue;
  const proxy=e.id?document.querySelector('[data-native-check="'+e.id+'"]'):null,editor=e.name==='source'?e.closest('[data-eval-consent]')?.querySelector('[data-source-review]'):null,radio=e.id==='storyCap'?document.querySelector('[name="storyCapChoice"]'):null,emoji=e.id==='ppEmoji'?document.querySelector('[data-select-field="ppEmoji"]'):null;
  const view=proxy||editor||radio||emoji||e,logical=reachable(view);if(!logical&&!reachable(e))continue;
  const key=e.name==='reminderDay'?'reminderDay':e.dataset.focusQuest?'focus:'+e.dataset.focusQuest:e.dataset.psf?'filter:'+e.dataset.psf:e.dataset.docCriterion!==undefined?'criterion:'+e.dataset.docCriterion:e.dataset.docRating!==undefined?'rating:'+e.dataset.docRating:e.dataset.docStandard!==undefined?'standard:'+e.dataset.docStandard:e.dataset.docOverride?'override:'+e.dataset.docOverride:e.id||e.name||e.type;
  let label=norm(e.getAttribute('aria-label')||[...e.labels||[]].map(l=>l.textContent).join(' '));if(proxy)label=norm(proxy.getAttribute('aria-label'));if(e.id==='pGrantSchool'&&label==='Evaluations · die übernommenen Bewertungen der Lehrkraft')label='Evaluations';if(editor)label=norm(editor.getAttribute('aria-label'));if(e.id==='ppEmoji')label='Emoji';if(e.id==='storyCap')label=norm(radio?.closest('fieldset')?.querySelector('legend')?.textContent||label);if(teil3&&e.id==='storyCap'&&radio?.closest('[data-psec="extras"]')&&label==='So spannend dürfen sie höchstens sein:')label='Geschichten dürfen höchstens so spannend sein:';
  if(editor&&(editor.getAttribute('role')!=='textbox'||editor.getAttribute('aria-multiline')!=='true'||norm(editor.innerText)!==norm(e.value)||!editor.checkVisibility()))issues.push('UI016 visible editable logical source field and exact sink');
  if(radio){const xs=[...document.querySelectorAll('[name="storyCapChoice"]')];if(JSON.stringify(xs.map(x=>x.value))!==JSON.stringify(['1','2','3'])||xs.filter(x=>x.checked).length!==1||xs.find(x=>x.checked)?.value!==e.value)issues.push('K02 same three values and selected backing field');}
  if(proxy&&(proxy.getAttribute('role')!=='checkbox'||proxy.getAttribute('aria-checked')!==String(e.checked)||proxy.disabled!==e.disabled))issues.push('UI015 canonical check and backing state');
  const fieldLabel={ppLast:['Nachnamefreiwillig','Nachname (freiwillig)'],psClass:['Klassefreiwillig','Klasse (freiwillig)'],psSchool:['Schulefreiwillig','Schule (freiwillig)']}[e.id];if(fieldLabel&&label===fieldLabel[0])label=fieldLabel[1];
  let options=e.tagName==='SELECT'?[...e.options].map(x=>[x.value,x.textContent,x.disabled]):null;
  if(teil2&&e.matches('select[name="doc-area"]')){
   for(const [value,current,previous]of [['learner','Me as a Learner','Lernen'],['events','Events','Veranstaltungen']]){const option=options.find(x=>x[0]===value);if(!option||option[1]!==current)issues.push('exact Part2 subject display '+value);else option[1]=previous;}
  }
  if(teil2&&e.matches('[data-psf="period"]')){
   const approved=[['year','Dieses Schuljahr',false],['8w','Letzte 8 Wochen',false],['all','Alle',false]];
   if(JSON.stringify(options)!==JSON.stringify(approved)||label!=='ZeitraumDieses SchuljahrLetzte 8 WochenAlle')issues.push('exact Part2 period display order and captions');
   else{options=[['all','Alles',false],['8w','Letzte 8 Wochen',false],['year','Dieses Schuljahr',false]];label='ZeitraumAllesLetzte 8 WochenDieses Schuljahr';}
  }
  fields.push({key,type:e.type,label,value:e.type==='password'?'PASSWORD':e.value,checked:e.type==='checkbox'?e.checked:null,disabled:e.disabled,required:e.required,options,visible:view.checkVisibility()});
 }
 const actions=[];
 for(const e of document.querySelectorAll('#app button,#app a[href],#app summary[data-psdet]')){if(!reachable(e)||removed(e)||revisedFAQ(e)||e.matches('[data-account-page-back],[data-profile-edit],[data-profile-back],[data-grant-form],[data-grant-cancel],[data-native-check],[data-select-field]')||e.closest('[aria-hidden="true"]'))continue;const attrs=[...e.attributes].filter(a=>a.name==='id'||a.name==='href'&&!e.hasAttribute('data-focus-setting')&&!e.matches('#pHelp,#pPractice,#pSettings,#pAbout,#pBack,#pHelpBack,#pSetBack,#pPracticeBack,#pEvaluations [data-practice-go],[data-evaluation-new]')||a.name.startsWith('data-')&&!['data-check-bound','data-select-bound','data-pressed','data-exit-bound','data-profile-target'].includes(a.name)).map(a=>[a.name==='data-pmore'&&e.matches('a.psubject-retained')?'data-psubj':a.name,a.name==='data-pseval'||a.name==='data-pseval-choice'||a.name==='data-eval-history'?'DYNAMIC_ID':a.name==='data-kweg'?deviceTimes.find(d=>d.key===a.value)?.stableKey||a.value:(a.name==='href'&&e.matches('[data-help-go="catalog"]')?'APPROVED_MAPPING_CATALOGUE_DESTINATION':a.value).replace(/([?&]kind=)[^&]+/,'$1CHILD').replace(/^p_[A-Z0-9]+$/,'SYNTHETIC_ACCOUNT')]).sort();const subject=e.dataset.psubj||(e.matches('a.psubject-retained')?e.dataset.pmore:null),subjectName=subject?(e.querySelector('.pname strong')?.textContent||e.textContent):null;const key=subject?region(e)+'|SUBJECT:'+subject:region(e)+'|'+JSON.stringify(attrs.length?attrs:[['text',norm(e.textContent)]]);if(e.matches('a[data-focus-setting]')){const paths={backup:'sicherung',family:'familie',grants:'freigaben',settings:'kind'};if(e.getAttribute('href').split('?')[0]!=='#eltern/einstellungen/'+paths[e.dataset.focusSetting])issues.push('NV10 actual existing settings destination');}const copy=e.cloneNode(true);copy.querySelectorAll('[aria-hidden="true"]').forEach(x=>x.remove());const firstStep=e.matches('#pFirstSteps .pfirststeps > li > a')?(e.querySelector('b')?.textContent||e.textContent):null;const otherSubject=['learner','events'].includes(e.dataset.psubj)?e.querySelector('.pname strong')?.textContent||e.textContent:null;actions.push({key,label:normalizeTeil1(subject?norm(subjectName):e.hasAttribute('data-psdet')?'APPROVED_NATIVE_DETAILS':norm(firstStep||otherSubject||e.getAttribute('aria-label')||copy.textContent),e),disabled:!!e.disabled,visible:e.checkVisibility()||!!(e.id==='kKontoLoeschen'&&e.closest('details#pDeleteMyAccount.bq-plain-disclosure')?.querySelector(':scope > summary'))});}
 return {issues,untouched:norm(outside.join(' ')),facts,fields,actions};
 },{baseline,h04About,h04Concept,e1Help});}

export function assertCorrectionRetention(before,after,state){
 assert.deepEqual(before.issues,[],state+' baseline component preconditions');assert.deepEqual(after.issues,[],state+' current logical field/control checks');assert.equal(after.untouched,before.untouched,state+' untouched words and numbers stay ordered');
 for(const [region,bag]of Object.entries(before.facts)){assert.ok(after.facts[region],state+' retained component '+region);for(const[token,count]of Object.entries(bag))assert.ok((after.facts[region][token]||0)>=count,state+' retained rendered fact '+region+': '+token+' ('+(after.facts[region][token]||0)+'/'+count+')');}
 const indexed=xs=>{const out=new Map();for(const x of xs){const a=out.get(x.key)||[];a.push(x);out.set(x.key,a);}return out;},fields=indexed(after.fields);
 for(const old of before.fields){const candidates=fields.get(old.key)||[];assert.ok(candidates.length,state+' retained logical field '+old.key);const actual=candidates.find(x=>JSON.stringify({...x,visible:undefined})===JSON.stringify({...old,visible:undefined}));assert.ok(actual,state+' exact existing logical field '+old.key);if(old.visible)assert.equal(actual.visible,true,state+' existing visible field '+old.key);}
 const actions=indexed(after.actions);for(const old of before.actions){const candidates=actions.get(old.key)||[];const found=candidates.findIndex(x=>x.label===old.label&&x.disabled===old.disabled&&(!old.visible||x.visible));assert.ok(found>=0,state+' retained rendered action '+old.key+' '+old.label);candidates.splice(found,1);}
}
