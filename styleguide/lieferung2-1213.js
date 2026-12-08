window.bqL2_1213=(()=>{
"use strict";
/* Teil B · Kinderseiten 12 und 13, Vorlage v197.
   Nur statische Beispieldaten, keine App-Aktivität oder Übertragung. */
const BADGES = [
 { name:"Problem Solver", count:16, metal:"gold", key:"problem-solver" },
 { name:"Brave Spark", count:7, metal:"silver", key:"brave-spark" },
 { name:"Amazing Attitude", count:5, metal:"silver", key:"amazing-attitude" },
 { name:"Curiosity Champion", count:3, metal:"bronze", key:"curiosity-champion" },
 { name:"Mission Finisher", metal:"bronze", key:"mission-finisher" }
];
/* Wofür jedes Abzeichen zählt (Peter 08.12.2026); entspricht den Auslösern der App. */
const REASONS = [
 { name:"Problem Solver", key:"problem-solver", text:"You solved one of the hardest questions." },
 { name:"Brave Spark", key:"brave-spark", text:"You took on a challenge – even when it was tricky." },
 { name:"Creative Cookie", key:"creative-cookie", text:"You found another way to make a number." },
 { name:"Amazing Attitude", key:"amazing-attitude", text:"You thought about what went well – your Glow." },
 { name:"Mission Finisher", key:"mission-finisher", text:"You finished every task on a practice sheet." },
 { name:"Unplugged Hero", key:"unplugged-hero", text:"You did something fun without a screen." },
 { name:"Curiosity Champion", key:"curiosity-champion", text:"You finished your first round in a new quest." },
 { name:"Practice Pro", key:"practice-pro", text:"You practiced on 10 different days." }
];
const reason = key => REASONS.find(r=>r.key===key).text;
const details = [
 { key:"curiosity-champion", text:reason("curiosity-champion"), times:"3 times", value:3, max:5, next:"2 more for Silver" },
 { key:"brave-spark", text:reason("brave-spark"), times:"7 times", value:7, max:15, next:"8 more for Gold" },
 { key:"problem-solver", text:reason("problem-solver"), times:"16 times", next:"Gold! You keep showing it." }
];
function reasonList(){
 return '<div class="bq-stack bq-badge-reasons">'+REASONS.map(r=>'<p class="bq-badge-reason" data-l2-badge-reason="'+r.key+'">'+badgeChip({name:r.name,metal:'bronze',key:r.key})+'<span>'+r.text+'</span></p>').join('')+'</div>';
}
function badgeChip(b,{interactive=false,count=false,state=""}={}){
 const content='<span>'+b.name+'</span>'+(count&&b.count?'<span class="bq-achievement-count">×'+b.count+'</span>':'');
 const cls='bq-achievement-chip bq-achievement-chip--'+b.metal;
 return interactive?'<button type="button" class="bq-button '+cls+'" data-l2-badge="'+b.key+'" aria-pressed="'+(state==='selected')+'"'+(state==='disabled'?' disabled':state==='focus'||state==='active'?' data-state="'+state+'"':'')+'>'+content+'</button>'
  :'<span class="'+cls+'">'+content+'</span>';
}
function levelProgress(d,metal){
 return '<progress class="bq-achievement-progress bq-achievement-progress--'+metal+'" aria-label="'+d.times+' · '+d.next+'" value="'+d.value+'" max="'+d.max+'"></progress>';
}
function detailBadge(d,ui){
 const b=BADGES.find(x=>x.key===d.key);
 const title=b.metal.charAt(0).toUpperCase()+b.metal.slice(1);
 return '<article class="bq-card bq-achievement-detail" data-l2-badge-detail="'+b.key+'">'
  +'<div>'+badgeChip(b)+'</div><strong class="bq-achievement-level bq-achievement-level--'+b.metal+'">'+title+'</strong><p>'+d.text+'</p><strong>'+d.times+'</strong>'
  +(d.max?levelProgress(d,b.metal):'')+'<p class="bq-muted">'+d.next+'</p></article>';
}
function stepLabel(n,label){
 return '<h2 class="bq-step-label"><span>'+n+'</span> '+label+'</h2>';
}
function awardCard(title,b,text,ui){
 return ui.card('','<strong>'+title+'</strong><div>'+badgeChip(b,{count:true})+'</div><p>'+text+'</p>','bq-award-card');
}
function page12(ui){
 return '<div class="bq sg-preview bq-stack bq-child-page" data-bq-page="12"><h1>My badges</h1>'
   +'<section class="bq-badge-stage">'+stepLabel(1,'Startseite: erreichte Abzeichen')
   +ui.card('🏅 My badges','<div class="bq-achievement-list" role="group" aria-label="My badges">'+BADGES.map(b=>badgeChip(b,{interactive:true,count:true})).join('')+'</div><p class="bq-muted">Tap a badge to see what it is for.</p>')
   +'</section><section class="bq-badge-stage">'+stepLabel(2,'Antippen: wofür und wie weit')+'<div class="bq-achievement-grid">'+details.map(d=>detailBadge(d,ui)).join('')+'</div></section>'
   +'<section class="bq-badge-stage">'+stepLabel(3,'Nach der Runde: neues Abzeichen oder neue Stufe')
   +'<div class="bq-award-grid">'+awardCard('New badge – Bronze!',{...BADGES[3],count:0},'You finished your first round in a new quest.',ui)
   +awardCard('Silver!',{...BADGES[1],count:5},'You took on a challenge 5 times.',ui)+'</div></section>'
   +'<section class="bq-badge-stage">'+stepLabel(4,'Wofür: alle acht Abzeichen')+ui.card('',reasonList())+'</section></div>';
}
function practiceTile(withName=true,state=''){
 let title='Practice your skills – jump in'+(withName?', [Name]':'')+'!';
 return '<button type="button" class="bq-button bq-practice-tile" data-demo-action'+(state==='disabled'?' disabled':state==='focus'||state==='active'?' data-state="'+state+'"':'')+'>'
   +'<span class="bq-practice-icon" aria-hidden="true">🎯</span><span class="bq-practice-copy"><strong>'+title+'</strong><span>8 questions picked just for you</span></span><span class="bq-practice-play" aria-hidden="true">▶️</span></button>';
}
function page13(ui){
 return '<div class="bq sg-preview bq-stack bq-child-page" data-bq-page="13"><h1>Practice your skills</h1>'
    +'<section class="bq-badge-stage">'+stepLabel('·','Mit eingetragenem Namen')+practiceTile(true)+'</section>'
    +'<section class="bq-badge-stage">'+stepLabel('·','Ohne eingetragenen Namen')+practiceTile(false)+'</section></div>';
}
function catalog1213(ui){
 const ex=(name,code,markup)=>'<section class="bq-card sg-example"><h2>'+name+'</h2><code>'+code+'</code>'+markup+'</section>';
 const badgeExamples=BADGES.slice(0,3).map(b=>badgeChip(b,{interactive:true,count:true})).join('')
   +badgeChip(BADGES[3],{interactive:true,count:true,state:'selected'})
   +badgeChip(BADGES[3],{interactive:true,state:'active'})
   +badgeChip(BADGES[3],{interactive:true,state:'focus'})
   +badgeChip(BADGES[3],{interactive:true,state:'disabled'});
 return ex('Abzeichen · Stufen und Zustände','.bq-achievement-chip · .bq-achievement-chip--bronze / --silver / --gold','<div class="bq-achievement-list" role="group" aria-label="Abzeichen">'+badgeExamples+'</div>')
   +ex('Abzeichen · Beschreibung und Fortschritt','.bq-achievement-detail · .bq-achievement-progress',details.map(d=>detailBadge(d,ui)).join(''))
   +ex('Abzeichen · wofür (alle acht)','.bq-badge-reason',reasonList())
   +ex('Abzeichen · neue Stufe','.bq-award-card',awardCard('New badge – Bronze!',{...BADGES[3],count:0},'You finished your first round in a new quest.',ui)+awardCard('Silver!',{...BADGES[1],count:5},'You took on a challenge 5 times.',ui))
   +ex('Practice your skills · Kachel','.bq-practice-tile',practiceTile(true)+practiceTile(false)+practiceTile(false,'focus')+practiceTile(false,'active')+practiceTile(false,'disabled'));
}
/* Das Beispiel zeigt alle Vorlagendetails gleichzeitig. Antippen markiert lokal
   den gewählten Chip und hebt das bereits vorhandene Detail hervor; keine
   neuen Beschreibungen für die zwei nur in der Liste gezeigten Abzeichen. */
function handle1213(t){
 if(!t.hasAttribute('data-l2-badge')||t.disabled)return false;
 const sample=t.closest('[data-bq-page="12"]')||t.closest('.sg-example');
 if(!sample)return true;
 const pressed=t.getAttribute('aria-pressed')!=='true';
 sample.querySelectorAll('[data-l2-badge]').forEach(b=>b.setAttribute('aria-pressed',String(pressed&&b===t)));
 const target=sample.querySelector('[data-l2-badge-detail="'+t.dataset.l2Badge+'"]');
 sample.querySelectorAll('[data-l2-badge-detail]').forEach(d=>d.classList.toggle('bq-achievement-detail--selected',pressed&&d===target));
 return true;
}
return {page12,page13,catalog1213,handle1213};
})();
