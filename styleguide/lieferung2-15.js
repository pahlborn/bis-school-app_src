/* Lieferung 2 Teil B · S15 Kinderansicht Maths / Coming up.
 * Offene Quests, Meldung und Rückmeldung sind reine, lokale Beispieldaten.
 */
window.bqL2_15=(()=>{
const openQuests=[
 ['Time &amp; Numbers','Clocks, number lines, place value','6 / 8','time'],
 ['Rounding Road','Nearest 10, 100 and 1,000','8 / 8','round'],
 ['Number Combinations','More than one way to make a number','7 / 8','combination'],
 ['Word Problems','Find the right numbers, step by step','4 / 8','word'],
 ['Data Detective','Read tables, estimate, compare','','data']
];
const lockedQuests=[
 ['Times Tables','Equal groups, arrays, counting in 2s, 5s and 10s',false],
 ['Fractions','Halves, thirds and quarters',false],
 ['Time Passes','How long does it take? Minutes and hours',true],
 ['Area &amp; Perimeter','Count the squares, go around the edge',false],
 ['Mass &amp; Capacity','g and kg, ml and l',false]
];
const stepLabel=(n,text)=>'<h2 class="bq-step-label"><span>'+n+'</span> '+text+'</h2>';
const childQuest=(q)=>'<div class="bq-child-quest bq-child-quest--'+q[3]+'"><div class="bq-child-quest__symbol" aria-hidden="true"></div><div class="bq-child-quest__content"><strong>'+q[0]+'</strong><p class="bq-muted">'+q[1]+'</p></div><div class="bq-child-quest__status">'+(q[2]?'Best<br>'+q[2]:'New!')+'</div></div>';
const report=(ui,name)=>ui.btn('We did this at school!','secondary bq-school-report','data-school-report aria-label="We did this at school! — '+name+'"');
const asked=()=>'<span class="bq-school-asked">✓ Asked</span>';
const lockedQuest=(ui,q)=>'<div class="bq-child-quest bq-child-quest--locked" data-school-row><div class="bq-child-quest__symbol" aria-hidden="true">🔒</div><div class="bq-child-quest__content"><strong data-school-quest>'+q[0]+'</strong><p class="bq-muted">'+q[1]+'</p></div><div class="bq-child-quest__status" data-school-status>'+(q[2]?asked():report(ui,q[0]))+'</div></div>';
const confirmation=(ui,name='Time Passes')=>'<section class="bq-question bq-demo-question bq-school-confirmation" data-school-confirmation><h2>Thanks for telling us! 🙌</h2><p>Your grown-up will see that you already did <strong data-school-name>'+name+'</strong> at school and can turn it on.</p><div class="bq-actions">'+ui.btn('OK','primary','data-school-ok')+'</div></section>';
function page15(ui){
 return '<div class="bq sg-preview bq-stack bq-child-page" data-bq-page="15" data-school-demo><h1>Maths</h1><section class="bq-stack">'+stepLabel(1,'Fach-Seite des Kindes: offene Quests')+'<div class="bq-child-quest-list">'+openQuests.map(childQuest).join('')+'</div></section>'+
 '<section class="bq-stack">'+stepLabel(2,'Darunter: Coming up')+'<h2>🔭 Coming up</h2><p class="bq-muted">These quests open when your grown-up turns them on. Did you already do one at school? Tell us!</p><div class="bq-child-quest-list">'+lockedQuests.map(q=>lockedQuest(ui,q)).join('')+'</div></section>'+
 '<section class="bq-stack">'+stepLabel(3,'Nach dem Antippen')+confirmation(ui)+'</section></div>';
}
function catalog15(ui){
 const ex=(title,code,content)=>'<section class="bq-card sg-example"><h2>'+title+'</h2><code>'+code+'</code>'+content+'</section>';
 return ex('Kinder-Questkarte: Best / New!','.bq-child-quest · .bq-child-quest--time/round/combination/word/data',childQuest(openQuests[0])+childQuest(openQuests[4]))+
 ex('Coming up: Meldung / angefragt','.bq-child-quest--locked · .bq-school-report · .bq-school-asked','<div class="bq-stack" data-school-demo>'+lockedQuest(ui,lockedQuests[0])+lockedQuest(ui,lockedQuests[2])+confirmation(ui)+'</div><div class="sg-state-row">'+ui.btn('We did this at school!','secondary bq-school-report','disabled')+ui.btn('We did this at school!','secondary bq-school-report','data-state="focus"')+ui.btn('We did this at school!','secondary bq-school-report','data-state="active"')+'</div>')+
 ex('Rückmeldung nach Schul-Meldung','.bq-school-confirmation · .bq-question','<div data-school-demo>'+confirmation(ui)+'</div>');
}
function handle15(t){
 if(t.disabled)return false;
 if(t.hasAttribute('data-school-report')){
  const scope=t.closest('[data-school-demo]'), row=t.closest('[data-school-row]');
  if(!scope||!row)return true;
  const name=row.querySelector('[data-school-quest]').textContent;
  const status=row.querySelector('[data-school-status]'); status.innerHTML=asked();
  const note=scope.querySelector('[data-school-confirmation]');
  if(note){
   note.querySelector('[data-school-name]').textContent=name;note.hidden=false;
   note.scrollIntoView({block:'nearest'});note.querySelector('[data-school-ok]').focus({preventScroll:true});
  }
  return true;
 }
 if(t.hasAttribute('data-school-ok')){
  const note=t.closest('[data-school-confirmation]');if(note){
   const scope=note.closest('[data-school-demo]');note.hidden=true;
   const next=scope?.querySelector('[data-school-report]');if(next)next.focus({preventScroll:true});
  }
  return true;
 }
 return false;
}
return {page15,catalog15,handle15};
})();
