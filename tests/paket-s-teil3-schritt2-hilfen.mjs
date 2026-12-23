import assert from 'node:assert/strict';
import {invertSettingsFile} from './settings-inversen.mjs';
import{readFile}from'node:fs/promises';import{root}from'./paket-s-teil3-schritt1-hilfen.mjs';
import{execFileSync}from'node:child_process';

// Every matched slot has its canonical role assigned independently. A clean
// document consumes the exact protected CSS at the same host width and theme;
// legacy app selectors cannot contaminate the expected font, box or spacing.
const groups=[
 ['header','.bq-parent-header',[
  ['root',':scope','bq-card bq-parent-header'],['bar','.bq-parent-bar','bq-parent-bar'],['title','.bq-parent-title','bq-parent-title'],['titleText','.bq-parent-title h2',''],['child','#pKidTrigger','bq-button bq-parent-child bq-parent-trigger'],['singleChild','#pKid','bq-parent-child'],['kidRow','.bq-parent-kid','bq-parent-kid'],['spacer','.bq-parent-spacer','bq-parent-spacer'],['help','#pHelp','bq-button bq-button--secondary'],['menuTrigger','#pMenu','bq-button bq-button--icon bq-parent-trigger'],['menu','#pMenuPopup','bq-parent-popup bq-parent-menu'],['practice','#pPractice','bq-button bq-button--secondary bq-parent-item'],['settings','#pSettings','bq-button bq-button--secondary bq-parent-item'],['languageChoice','[data-plang]','bq-button bq-button--secondary bq-parent-flag'],['ownProfile','#kMeinProfil','bq-button bq-button--secondary bq-parent-item'],['ownName','#kOwnName','bq-muted'],['about','#pAbout','bq-button bq-button--secondary bq-parent-item'],['logout','#parentClose','bq-button bq-button--secondary'],['kids','#pKidPopup','bq-parent-popup bq-parent-children'],['kidOption','[data-parent-child]','bq-button bq-button--secondary bq-parent-item']]],
 ['familyList','#pFamilyChildren',[['root',':scope','bq-card bq-stack'],['child','[data-family-child]','bq-button bq-button--secondary']]],
 ['familyForm','.bq-family-form',[
  ['root',':scope','bq-stack bq-family-form'],['field','label','bq-field bq-dialog-field'],['caption','label > strong',''],['first','#kKindName','bq-input'],['username','#kKindLogin','bq-input'],['hint','label > span.bq-muted','bq-muted'],['error','#kKindLoginErr','bq-error-text'],['rules','label > small','bq-muted'],['actions',':scope > .bq-actions','bq-actions'],['create','#kKindGo','bq-button bq-button--primary']]],
 ['exit','.bq-exit-question',[['root',':scope','bq-question bq-exit-question'],['title',':scope > h3',''],['text',':scope > p',''],['actions',':scope > .bq-actions','bq-actions'],['continue','[data-parent-exit-continue]','bq-button bq-button--primary'],['cancel','[data-parent-exit-cancel]','bq-button bq-button--secondary']]],
 ['licence','[data-about="lizenzen"]',[['root',':scope','bq-inline-disclosure'],['summary',':scope > summary',''],['body',':scope > div','bq-inline-body']]],
 ['dataCard','[data-backup-data]',[['root',':scope','bq-card bq-stack'],['actions',':scope > .bq-actions','bq-actions']]],
 ['dataExport','#pDataExport',[['root',':scope','bq-card bq-stack'],['text',':scope > p','']]],
 ['about','[data-parent-about]',[['root',':scope','']]],
 ['description','[data-parent-about] + .bq-card',[['root',':scope','bq-card'],['text',':scope > p','']]],
 ['aboutVersion','[data-about-version]',[['root',':scope','bq-card'],['paragraph',':scope > p:not(.small)',''],['retainedVersionNote',':scope > p.small','bq-muted'],['label','p > strong',''],['update','#checkUpdate','bq-inline-link'],['info','[data-help="version"]','bq-button bq-button--icon bq-button--text']]],
 ['aboutLinks','.bq-about-links',[['root',':scope','bq-about-links'],['actions',':scope > .bq-actions','bq-actions'],['action','button,a','bq-button bq-button--text']]],
 ['quiet','.bq-quiet-lines',[['root',':scope','bq-quiet-lines'],['line',':scope > p',''],['link','a','bq-inline-link']]]
];
export async function canonicalStep2Slots(page){
 const arrows=(await readFile(root+'styleguide/stand-7/stand7.css','utf8')).split('\n').filter(line=>line.startsWith('.bq :is(.bq-inline-disclosure,'));
 if(arrows.length!==3)throw Error('Stand 7 disclosure reference changed');
 // Stand 8 E3 at 7d766684, lines 838 and 886. Apply the reference rules to the isolated comparison only.
 const css=await readFile(root+'styleguide/bausteine.css','utf8')+'\n'+arrows.join('\n')+'\n.bq .bq-parent-bar{flex-wrap:wrap}'+
   '\n.bq .e8 small{display:block;color:var(--bq-muted);font-size:0.91em;line-height:1.55;margin-top:5px}';
 return page.evaluate(async({css,groups})=>{
 const f=document.createElement('iframe');f.style.cssText='position:absolute;left:-20000px;top:0;width:'+innerWidth+'px;height:900px';document.body.append(f);const d=f.contentDocument;d.open();d.write('<!doctype html><html><head></head><body class="bq bq-stack"></body></html>');d.close();for(const a of document.documentElement.attributes)d.documentElement.setAttribute(a.name,a.value);const style=d.createElement('style');style.textContent=css;d.head.append(style);
 const properties=['display','boxSizing','fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textTransform','color','backgroundColor','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopColor','borderRadius','boxShadow','paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft','rowGap','columnGap','alignItems','justifyContent','gridTemplateColumns','flexWrap','minWidth','minHeight','maxWidth','textAlign','after:content','after:fontSize','after:fontWeight','after:marginLeft','after:transform'],read=e=>{const view=e.ownerDocument.defaultView,s=view.getComputedStyle(e),after=view.getComputedStyle(e,'::after');return Object.fromEntries(properties.map(k=>[k,k.startsWith('after:')?after[k.slice(6)]:s[k]]));},rows=[];
 try{for(const[name,selector,slots]of groups)for(const actualRoot of document.querySelectorAll('#aboutBody '+selector+',#loginBody '+selector+',dialog[open] '+selector)){
  if(!actualRoot.checkVisibility())continue;const reference=actualRoot.cloneNode(true),pairs=[];
  for(const[role,query,classes]of slots){const actual=query===':scope'?[actualRoot]:[...actualRoot.querySelectorAll(query)],expected=query===':scope'?[reference]:[...reference.querySelectorAll(query)];if(actual.length!==expected.length)throw Error('canonical slot structure differs');for(let i=0;i<actual.length;i++){expected[i].className=name==='dataExport'&&actualRoot.closest('[data-backup-data]')?(role==='root'?'bq-disclosure bq-disclosure--flush':role==='body'?'bq-disclosure__body':classes):classes;if(actual[i].checkVisibility())pairs.push({role:name+'/'+role,actual:actual[i],reference:expected[i]});}}
  // Match the inherited host width; the app shell and guide frame intentionally
  // differ. No app screenshot or product style is altered by this probe.
  reference.style.width=actualRoot.getBoundingClientRect().width+'px';const host=d.createElement('div');if(actualRoot.closest('.e8'))host.className='e8';host.style.display=getComputedStyle(actualRoot.parentElement).display;d.body.append(host);host.append(reference);await d.fonts.ready;
  for(const p of pairs){const actual=read(p.actual),expected=read(p.reference),different=Object.fromEntries(properties.filter(k=>actual[k]!==expected[k]).map(k=>[k,{actual:actual[k],expected:expected[k]}]));rows.push({role:p.role,text:p.actual.textContent.trim().slice(0,90),actual,expected,different,valid:!Object.keys(different).length});}host.remove();
 }}finally{f.remove();}return{rows,differences:rows.filter(x=>!x.valid),valid:rows.length>0&&rows.every(x=>x.valid)};
 },{css,groups});}

// The authorized account-profile addition is verified against the acting account before any historical projection.
export async function step2OwnProfile(page,{de=true}={}){return page.evaluate(de=>{
 const account=window.__step2?.kontoIch?.(),menu=document.querySelector('#pMenuPopup'),items=[...document.querySelectorAll('#kMeinProfil')],headers=[...document.querySelectorAll('#kOwnName')];
 const norm=s=>String(s||'').replace(/\s+/g,' ').trim(),name=norm(window.__step2?.read?.('displayName','')),user=account?.anmeldename||'',label=(de?'Mein Profil':'My profile'),headerLabel=name?name+' ('+user+')':user,action=items[0],header=headers[0];
 const kid=window.__step2?.selectedId?.(),href='#eltern/einstellungen/profil'+(kid?'?kind='+encodeURIComponent(kid):'');
 // VIS-021 removes only the parent label. Keep the profile action and the exact label for other roles.
 const ownName=account?.art==='parent'?headers.length===0:headers.length===1&&
   header.tagName==='P'&&header.className==='bq-muted'&&header.parentElement===menu.parentElement&&norm(header.textContent)===norm(headerLabel);
 const valid=account?items.length===1&&ownName&&menu?.firstElementChild===action&&action.tagName==='A'&&action.getAttribute('href')===href&&action.className==='bq-button bq-button--secondary bq-parent-item'&&
   JSON.stringify([...action.attributes].map(a=>a.name).sort())===JSON.stringify([...(action.getAttribute('aria-current')==='page'?['aria-current']:[]),'class','data-e8-menu','href','id'])&&action.children.length===0&&norm(action.textContent)===norm(label):items.length===0&&headers.length===0;
 return{required:!!account,valid,label:account?label:null,firstId:account?'kMeinProfil':'pPractice'};
 },de);}

export async function step2MenuWords(page,{de=true,teacher=false,accounts=true,lieferung6=true}={}){const own=await step2OwnProfile(page,{de});return page.evaluate(({de,teacher,accounts,lieferung6,own})=>{
 if(!lieferung6){ const menu=document.querySelector('#pMenuPopup');if(!menu)return{valid:false,missing:true};const expected=[de?'Evaluations & Aufgabensteuerung':'Evaluations & Practice Settings',...(teacher?[]:[de?'⚙ Einstellungen':'⚙ Settings']),de?'Sprache':'Language','Deutsch','English',de?'Über Big Quest':'About Big Quest',accounts?(de?'Abmelden':'Log out'):(de?'Sperren':'Lock')];const norm=s=>s.replace(/\s+/g,' ').trim(),actual=norm(menu.textContent),wanted=norm(expected.join('')),languages=[...menu.querySelectorAll('[data-plang]')].map(e=>[e.dataset.plang,e.textContent,e.getAttribute('aria-pressed')]);return{actual,expected:wanted,languages,valid:actual===wanted&&JSON.stringify(languages)===JSON.stringify([['de','Deutsch',String(de)],['en','English',String(!de)]])&&menu.querySelectorAll('#pSettings').length===(teacher?0:1)};}
 const menu=document.querySelector('#pMenuPopup');if(!menu)return{valid:false,missing:true};
 const admin=!!document.querySelector('[data-psec="administration"]'),parent=window.__step2?.kontoIch?.()?.art==='parent';
 const selected=window.__step2?.selected?.(),name=selected&&String(window.__step2.read('name','')).trim()||selected;
 const title=de?'Einstellungen für '+name+(/[sxzß]$/i.test(name)?'':'s Bereich'):'Settings for '+name;
 const expected=[...(own.required?[own.label]:[]),...(parent?[de?'Meine Familie':'My family',...(selected?[title]:[])]:[]),de?'Evaluations & Aufgabensteuerung':'Evaluations & Practice Settings',...(teacher||own.required?[]:[de?'⚙ Einstellungen':'⚙ Settings']),de?'Über Big Quest':'About Big Quest',...(admin?['🛠 Administration']:[])];
 const norm=s=>s.replace(/\s+/g,' ').trim(),actual=norm(menu.textContent),wanted=norm(expected.join('')),flag=document.querySelector('.bq-parent-bar [data-plang]'),languages=flag?[flag.dataset.plang,flag.getAttribute('aria-label'),flag.querySelectorAll('svg.bq-flag').length]:[];
 return{actual,expected:wanted,languages,own,valid:own.valid&&actual===wanted&&JSON.stringify(languages)===JSON.stringify([de?'en':'de',de?'English':'Deutsch',1])&&menu.querySelectorAll('#pFamily').length===Number(parent)&&menu.querySelectorAll('#pSettings').length===Number(own.required?!!(parent&&selected):!teacher)&&!menu.querySelector('button')&&document.querySelector('.bq-parent-bar #parentClose')?.textContent===(accounts?(de?'Abmelden':'Log out'):(de?'Sperren':'Lock'))};
 },{de,teacher,accounts,lieferung6,own});}

const accepted=execFileSync('git',['show','a4e59f21b408839805c91a66ad90c0059ce2180e:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12*1024*1024});
const legacyDataFunction=s=>s.slice(s.indexOf('function kontoLoeschenInfoHTML(de){'),s.indexOf('function parentSectionSubtitle(',s.indexOf('function kontoLoeschenInfoHTML(de){')));
const legacyDataURL=/const KONTO_LOESCHEN_ANLEITUNG='([^']+)'/.exec(accepted)[1];
const dataHTML=Function('KONTO_LOESCHEN_ANLEITUNG','return ('+legacyDataFunction(accepted).trim()+')')(legacyDataURL);

// The only projection boundaries are the components explicitly replaced by S2.
// Each boundary is checked completely before its words/fields are projected;
// outside them the existing full text/number/field comparison remains exact.
export async function approvedStep2Projection(page,{legacy=false,name,lieferung6=true}={}){
 const current=await readFile(root+'index.html','utf8');if(legacyDataFunction(invertSettingsFile("index.html",current))!==legacyDataFunction(accepted))throw Error('the moved export/delete content or behaviour changed');
 const hasHeader=await page.locator('#aboutBody .phdr').isVisible().catch(()=>false);if(hasHeader&&!legacy){const r=await step2MenuWords(page,{lieferung6});if(!r.valid)throw Error('full replacement menu text/order/state differs: '+JSON.stringify(r));}
 return page.evaluate(({legacy,name,adminURL,data,lieferung6})=>{
  const issues=[],ignore=[],norm=s=>s.replace(/\s+/g,' ').trim(),exact=(role,actual,expected)=>{if(JSON.stringify(actual)!==JSON.stringify(expected))issues.push({role,actual,expected});},plain=html=>{const t=document.createElement('template');t.innerHTML=html;return norm(t.content.textContent);},de=true;
  const header=document.querySelector('#aboutBody .phdr');if(header?.checkVisibility()){
   ignore.push(legacy?'#aboutBody .phdr':'#aboutBody .bq-parent-head');
   if(!legacy){const selected=window.__step2.selected(),name=[window.__step2.read('name',''),window.__step2.read('lastName','')].map(x=>String(x||'').trim()).filter(Boolean).join(' ')||selected||'keine Daten Ihrer Kinder auf diesem Gerät',many=!!header.querySelector('#pKidTrigger');if(lieferung6){exact('header bar',norm(header.querySelector('.bq-parent-bar').textContent),'☰HilfeAbmelden');exact('header child row',norm(header.querySelector('.bq-parent-title').textContent),'👪 Elternbereich'+(selected?'Kind':'')+name+(many?' ▾':''));}else exact('header bar',norm(header.querySelector('.bq-parent-bar').textContent),'Elternbereich ·'+name+(many?' ▾':'')+'Hilfe☰');const clone=header.cloneNode(true);clone.querySelectorAll('.bq-parent-bar,.bq-parent-title,#pKidPopup,#pMenuPopup,#kOwnName,#kSync,.phdr-test,[data-teacher-banner]').forEach(e=>e.remove());exact('unclassified header content',norm(clone.textContent),'');const brand=document.querySelector('#aboutBody .bq-child-brand');if(brand)exact('overview brand',norm(brand.textContent),'Big QuestBe curious. Be brave. Keep growing. 🕯️');}
  }
  const quiet=document.querySelector('#aboutBody .bq-quiet-lines');
  if(quiet){
   const lines=[...quiet.querySelectorAll(':scope > p')].map(e=>norm(e.textContent));
   const entry='Noch keine Evaluation eingetragen. Evaluation übernehmen ›';
   if(legacy||!lieferung6){
    const manual=window.__step2.read('focusMode','auto')==='manual';
    exact('historical quiet lines',lines,[(manual?'🎯 Aufgaben wählen Sie selbst':'🎯 Aufgaben wählt Big Quest automatisch')+' · Anpassen ›',...(lines.length>1?[entry]:[])]);
   }else exact('stand 7 evaluation only',lines,[entry]);
   ignore.push('#aboutBody .bq-quiet-lines');
  }
  const first=document.querySelector('#pFirstSteps');if(first){const caption=first.querySelector('li:nth-child(3) a.ptopic b');exact('evaluation step action',caption?.textContent,legacy?'Evaluations':'Evaluation übernehmen');ignore.push('#pFirstSteps li:nth-child(3) a.ptopic b');}
  const principles=document.querySelector('#pPrinciples');if(principles){exact('original relocated principles',norm(principles.textContent),'📖 Leitgedanken von Big QuestBe curious. Be brave. Keep growing.Big Quest unterstützt Familien beim Üben. Die Entscheidungen bleiben bei Schule, Eltern und Kindern.');ignore.push('#pPrinciples');}else if(name==='help'||name==='help-expanded')exact('principles removed from Help',!!principles,false);
  const oldAbout=document.querySelector('details.psec[data-psec="aboutapp"]');if(oldAbout){if(!legacy)issues.push({role:'old Settings About must be absent'});exact('original About heading',norm(oldAbout.querySelector(':scope > summary').textContent),'ℹ️ Über Big QuestÜber Big Quest, Datenschutz und Version');ignore.push('details.psec[data-psec="aboutapp"]');}
  const family=document.querySelector('#pFamilyChildren');if(family){const marker=family.querySelector(':scope > summary > span');exact('native family disclosure marker',marker?.textContent,'›');exact('family marker decorative',marker?.getAttribute('aria-hidden'),'true');ignore.push('#pFamilyChildren > summary > span');}
  if(['family-name','family-username'].includes(name)){
   const form=document.querySelector('#kKindForm,#kKind2Form');if(!form)issues.push({role:'real family form missing'});else if(!legacy){const wanted='Vorname des KindesBenutzernameMit diesem Benutzernamen meldet sich Ihr Kind an. Sie können ihn ändern.3 bis 20 Zeichen: kleine Buchstaben, Ziffern, Punkt oder Bindestrich.Kind anlegen';exact('complete combined form',norm(form.textContent),wanted);exact('exact combined form fields',[...form.querySelectorAll('input,select,textarea')].map(e=>[e.id,e.maxLength,e.required]),[['kKindName',40,true],['kKindLogin',20,true]]);exact('retained firstname',form.querySelector('#kKindName').value,name==='family-name'?'':'Synthetic Sibling');exact('new exact autofill',form.querySelector('#kKindLogin').value,name==='family-name'?'':'syntheticsibling');}else{exact('original replaced form',norm(form.textContent),name==='family-name'?'Vorname des KindesWeiter':'BenutzernameKind anlegen');if(name==='family-username'){const p=form.previousElementSibling;exact('original username explanation',norm(p.textContent),'Mit diesem Benutzernamen meldet sich Synthetic Sibling an. Sie können ihn ändern – 3 bis 20 Zeichen: kleine Buchstaben, Ziffern, Punkt oder Bindestrich.');ignore.push('h1.psubjtitle + p.small:has(+ #kKind2Form)');}}ignore.push('#kKindForm','#kKind2Form');
  }
  const moved=document.querySelector('#pDataExport');if(moved){
   if(moved.matches('details'))exact('complete historical data entry',norm(moved.textContent),'Daten exportieren und löschen'+plain(data)+'Familie › Daten exportieren und löschen');
   else{
    exact('E3 export information without child',norm(moved.textContent),'Eltern können Daten unter „Sicherung und Daten“ in den Einstellungen für das ausgewählte Kind exportieren. Am Ende dieser Einstellungen können sie auch das Kinderkonto löschen. „Mein Konto löschen“ finden Sie unter „Mein Profil“. Andere Geräte übernehmen die Löschung beim nächsten Abgleich.Ältere verschlüsselte Stände bleiben in der Versionsgeschichte bei GitHub. Ohne Schlüssel sind sie nicht lesbar. Auf Wunsch entfernt der Admin auch diese Stände. Hinweise dazu finden Sie in der Anleitung für den Admin.');
    exact('preserved admin instructions',moved.querySelector('a')?.getAttribute('href'),adminURL);
   }
   ignore.push('#pDataExport');
  }
  const oldProfile='Jedes Feld lässt sich leeren. Alle Daten zusammen löschen Sie unter Familie › 🗑️ Löschen oder unter Über Big Quest › Daten exportieren und löschen.',newProfile='Jedes Feld lässt sich leeren. Alle Daten zusammen löschen Sie unter Familie › 🗑️ Löschen oder unter Sicherung & Daten › Daten exportieren und löschen.';
  return{issues,ignore,profileText:{old:oldProfile,new:newProfile},headerExtras:header?.checkVisibility()?['#kSync','.phdr-test','[data-teacher-banner]'].map(q=>norm(header.querySelector(q)?.textContent||'')):[]};
 },{legacy,name,lieferung6,adminURL:legacyDataURL,data:dataHTML(true)});
}

export async function step2AboutWords(page,de){
 // VIS-006 · new heading/link copy, same concept chapter and control.
 const concept=page.locator('[data-parent-about] ~ section.bq-card [data-phelp-concept="principles"]');
 assert.equal(await concept.count(),1);
 const kid=await page.evaluate(()=>window.__step2.selectedId());
 const href='#eltern/konzept/principles'+(kid?'?kind='+encodeURIComponent(kid):'');
 assert.equal(await concept.getAttribute('href'),href,'VIS-006 exact child-scoped chapter');
 const language=de?'DE':'EN',start=accepted.indexOf('const ABOUT_'+language+'=()=>`'),main=accepted.slice(start,accepted.indexOf('<h3>',start)),paragraphs=[...main.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m=>m[1]);
 return page.evaluate(({de,paragraphs})=>{const n=s=>s.replace(/\s+/g,' ').trim(),cards=[...document.querySelectorAll('[data-parent-about] ~ section.bq-card')].filter(e=>!e.dataset.about),actual={title:document.querySelector('[data-parent-about]')?.textContent,description:n(cards[0]?.textContent||''),principles:n(cards[1]?.textContent||''),tasks:n(cards[2]?.querySelector('p')?.textContent||''),versionInfo:[...document.querySelectorAll('[data-about-version] button')].map(e=>[e.dataset.help,e.textContent,e.type,e.getAttribute('aria-label')]),toggles:[...document.querySelectorAll('[data-about-toggle]')].map(e=>[e.dataset.aboutToggle,e.textContent]),data:[...document.querySelectorAll('.bq-about-links a')].map(e=>e.textContent),fields:[...cards.flatMap(e=>[...e.querySelectorAll('input,select,textarea')])].map(e=>e.id)},expected={title:de?'Über Big Quest':'About Big Quest',description:n(paragraphs[0]),principles:de?'Das Konzept von Big QuestBe curious. Be brave. Keep growing.Big Quest unterstützt Familien beim Üben. Die Entscheidungen bleiben bei Schule, Eltern und Kindern.Das Konzept lesen ›':'The Big Quest conceptBe curious. Be brave. Keep growing.Big Quest helps families practice. Decisions stay with the school, parents, and children.Read about the Big Quest concept ›',tasks:n(paragraphs[1]),versionInfo:[['version','ⓘ','button',de?'Informationen zur Big Quest-Version':'Information about the Big Quest version']],toggles:[['privacy',de?'Datenschutz':'Privacy'],['imprint',de?'Impressum':'Legal notice'],['notice',de?'Hinweis zu Big Quest':'Big Quest notice']],data:[de?'Sicherung und Daten ›':'Backup and data ›'],fields:[]};return{actual,expected,valid:JSON.stringify(actual)===JSON.stringify(expected)};},{de,paragraphs});
}
