// Paket 3, step 1: shared parent presentation data, without storage or a clock.
export const PARENT_PRACTICE_NAME = 'Practise Today';
export const BQ_SUPPORT_EMAIL = '';
export function parentQuestCounts(items, isOpen) {
  const all = [...new Set(items)];
  return {free:all.filter(isOpen).length,total:all.length};
}
export function parentNoticeOrder(notices) {
  const order = ['new','child','backup','sheets'];
  return notices.filter(n=>n.always && n.html).concat(order.flatMap(kind=>notices.filter(n=>!n.always && n.kind===kind && n.html)).slice(0,2));
}
export function parentQuestBadge(quest, ledger, played) {
  if((ledger?.extending||[]).includes(quest))return {kind:'extending',date:ledger?.extendingSince?.[quest]||null};
  if((ledger?.secure||[]).includes(quest))return {kind:'secure',date:ledger?.secureSince?.[quest]||null};
  return {kind:played?'growing':'new',date:null};
}
export function parentWeakestFamily(attempts, quest) {
  const groups=new Map();
  for(const a of attempts) {
    if(a.skill!==quest || a.attempt!==1 || !a.family)continue;
    const g=groups.get(a.family)||{family:a.family,n:0,right:0,example:null};
    g.n++;if(a.ok&&!a.help)g.right++;
    if(!a.ok && a.qid)g.example=a;
    groups.set(a.family,g);
  }
  return [...groups.values()].filter(g=>g.n>=3 && g.right/g.n<.5).sort((a,b)=>a.right/a.n-b.right/b.n||b.n-a.n||a.family.localeCompare(b.family))[0]||null;
}
// Metadata for an optional report. Never include a child name, answers or storage.
export function parentSupportMail({code,version,device,browser,date}, address=BQ_SUPPORT_EMAIL) {
  if(!address)return null;
  const subject=`Big Quest ${code}`;
  const body=`${code}\nBig Quest: ${version}\nDevice: ${device}\nBrowser: ${browser}\nDate: ${date}\n\nWhat happened?\n`;
  return `mailto:${encodeURIComponent(address)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
