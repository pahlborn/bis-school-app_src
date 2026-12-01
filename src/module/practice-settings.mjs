// Existing content bank metadata, not a curriculum for additional grades.
export const PRACTICE_CONTENT_GRADE = 3;
export const PRACTICE_GROUPS = Object.freeze({
  numbers:{en:'Numbers & arithmetic',de:'Zahlen und Rechnen',quests:['numbers','round','combos','wordprob']},
  data:{en:'Data',de:'Daten',quests:['detective']},
  multiplying:{en:'Multiplication & fractions',de:'Malnehmen und Brüche',quests:['times','fractions']},
  measuring:{en:'Measuring & geometry',de:'Messen und Geometrie',quests:['area','elapsed','mass']}
});
export function practiceHierarchy(subjects, worlds, studios, {archived=()=>false}={}) {
  return subjects.map(subject=>{
    const items=subject.items.flatMap((id,position)=>{
      const studio=id.startsWith('studio:'), entry=studio?studios[id.slice(7)]:worlds[id];
      if(!entry||archived(entry))return [];
      const group=subject.key==='maths'?Object.entries(PRACTICE_GROUPS).find(([,g])=>g.quests.includes(id))?.[0]:null;
      return [{id,position,kind:studio?'studio':'quest',canFocus:!studio&&typeof entry.build==='function',name:entry.name,
        start:studio||!entry.preview,alwaysFree:studio||['learner','events'].includes(subject.key),grade:PRACTICE_CONTENT_GRADE,group:group||null}];
    });
    const groupIds=[...new Set(items.map(i=>i.group))];
    return {...subject,grade:PRACTICE_CONTENT_GRADE,items,groups:groupIds.map(id=>({id,label:id?PRACTICE_GROUPS[id]:null,items:items.filter(i=>i.group===id)}))};
  });
}
export function practiceSelectionCount(items, selected) {
  const ids=items.filter(i=>i.kind==='quest').map(i=>i.id),on=ids.filter(selected).length;
  return {on,total:ids.length,studios:items.filter(i=>i.kind==='studio').length,state:!on?'off':on===ids.length?'on':'mixed'};
}
export function practiceNotice({requested=false,development=false,isNew=false}={}) {
  return requested?'child':development?'development':isNew?'new':null;
}
export function practiceFallback(items, assessment, available) {
  const open=items.filter(i=>i.canFocus&&available(i.id)),rows=open.map(i=>({i,a:assessment(i.id)}));
  if(!rows.some(r=>Math.max(r.a?.n||0,r.a?.evidenceN||0)>0))return open.filter(i=>i.start).map(i=>i.id);
  const weak=['rs','c'].flatMap(level=>rows.filter(r=>r.a?.level===level&&!r.a?.schoolBase).map(r=>r.i.id));
  if(weak.length)return weak;
  return rows.some(r=>Math.max(r.a?.n||0,r.a?.evidenceN||0)>0)?[]:open.filter(i=>i.start).map(i=>i.id);
}
