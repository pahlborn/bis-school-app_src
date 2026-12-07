// Presentation state only. No account data, answers or form values are captured.
const readingAttrs=['id','data-parent-quest','data-faq','data-issue','data-psec','data-concept-anchor','data-sheetid'];
export function readingPath(el,root){
  const path=[];
  for(let n=el;n&&n!==root;n=n.parentElement){
    const attr=readingAttrs.find(a=>n.hasAttribute(a));
    if(attr){path.unshift({attr,value:n.getAttribute(attr),index:[...root.querySelectorAll('['+attr+']')].filter(x=>x.getAttribute(attr)===n.getAttribute(attr)).indexOf(n)});break;}
    path.unshift({tag:n.tagName,index:[...n.parentElement.children].filter(x=>x.tagName===n.tagName).indexOf(n)});
  }
  return path;
}
export function readingNode(root,path){
  let n=root;
  for(const step of path||[]){
    n=step.attr?[...root.querySelectorAll('['+step.attr+']')].filter(x=>x.getAttribute(step.attr)===step.value)[step.index||0]:[...n.children].filter(x=>x.tagName===step.tag)[step.index];
    if(!n)return null;
  }
  return n;
}
// Closed details can retain measurable descendant boxes in Chromium. They are
// not reading anchors: only that details element's own summary is visible.
function readingVisible(el,root){for(let p=el.parentElement;p&&p!==root;p=p.parentElement)if(p.tagName==='DETAILS'&&!p.open){const summary=[...p.children].find(c=>c.tagName==='SUMMARY');if(!summary?.contains(el))return false;}return true;}
export function readingState(root, win) {
  const nodes=[...root.querySelectorAll('details,summary,h2,h3,h4,p,li,[data-reading]')];
  const top=Math.max(0,root.querySelector('.phdr')?.getBoundingClientRect().bottom||0)+8;
  const visible=nodes.filter(el=>readingVisible(el,root)).map((el,i)=>({el,i,r:el.getBoundingClientRect()})).filter(x=>x.r.height>0 && x.r.bottom>top && x.r.top<win.innerHeight);
  const anchor=visible.filter(x=>x.el.tagName!=='DETAILS' && x.r.top<=top+50).sort((a,b)=>Math.abs(a.r.top-top)-Math.abs(b.r.top-top)||a.r.height-b.r.height)[0]||visible[0];
  return {details:[...root.querySelectorAll('details')].map(d=>({path:readingPath(d,root),open:d.open})),y:win.scrollY,
    anchor:anchor?{path:readingPath(anchor.el,root),offset:(anchor.r.top-top)/Math.max(1,anchor.r.height)}:null};
}
export function restoreReading(root, win, saved, translate=false) {
  if(!saved)return;
  for(const d of saved.details||[]){const node=readingNode(root,d.path);if(node?.tagName==='DETAILS')node.open=d.open;}
  const el=readingNode(root,saved.anchor?.path);
  if(translate && saved.anchor && el && el.getBoundingClientRect().height){const r=el.getBoundingClientRect(),top=Math.max(0,root.querySelector('.phdr')?.getBoundingClientRect().bottom||0)+8;win.scrollTo(0,win.scrollY+r.top-top-saved.anchor.offset*r.height);}
  else win.scrollTo(0,saved.y||0);
}
// Deliberately allowlist technical identifiers. Never echo server text, names, credentials or raw payloads.
export function syncRejectionDetails(storage, allowedAreas=new Set()) {
  let list;try{list=JSON.parse(storage.getItem('bq_abgleichVerworfen')||'[]');}catch(e){return [];}
  if(!Array.isArray(list))return [];
  const reasons={
    unterschrift:['The signature could not be verified.','Die Signatur konnte nicht geprüft werden.'],
    'eintrag-passt-nicht':['The entry did not match the expected content or assignment.','Der Eintrag passt nicht zum erwarteten Inhalt oder zur Zuordnung.'],
    entschluesseln:['The entry could not be decrypted.','Der Eintrag konnte nicht entschlüsselt werden.'],
    'geraet-fremd':['The entry belongs to a different device.','Der Eintrag gehört zu einem anderen Gerät.'],
    'nicht-mitglied':['Membership did not permit this entry.','Die Mitgliedschaft erlaubt diesen Eintrag nicht.'],
    'rolle-darf-nicht':['The role did not permit this entry.','Die Rolle erlaubt diesen Eintrag nicht.'],
    'bereich-falsch':['The entry was assigned to a different area.','Der Eintrag war einem anderen Bereich zugeordnet.'],
    'nach-entfernung':['The entry was made after the device was removed.','Der Eintrag entstand nach dem Entfernen des Geräts.'],
    'geraet-nicht-angemeldet':['The device was not registered for this entry.','Das Gerät war für diesen Eintrag nicht angemeldet.']
  };
  const safe=(v,re)=>typeof v==='string'&&re.test(v)?v:null;
  return list.filter(v=>v&&typeof v==='object'&&allowedAreas.has(v.bereich)).slice().reverse().map(v=>({
    reason:Object.hasOwn(reasons,v.grund)?v.grund:'unknown',
    explanation:Object.hasOwn(reasons,v.grund)?reasons[v.grund]:['The stored reason is not recognized. Ask the admin to inspect the existing rejection record.','Der gespeicherte Grund ist nicht bekannt. Bitten Sie den Admin, den vorhandenen Ablehnungseintrag zu prüfen.'],
    action:['unterschrift','geraet-fremd','nach-entfernung','geraet-nicht-angemeldet'].includes(v.grund)?['Ask the admin to check the source device and its signing permission. Do not remove the security check.','Bitten Sie den Admin, das Quellgerät und dessen Signierberechtigung zu prüfen. Die Sicherheitsprüfung bleibt bestehen.']:
      v.grund==='entschluesseln'?['Ask the admin to check the account keys and the entry’s intended area. Do not delete the local learning record.','Bitten Sie den Admin, die Kontoschlüssel und den vorgesehenen Bereich des Eintrags zu prüfen. Löschen Sie den lokalen Lernstand nicht.']:
      ['nicht-mitglied','rolle-darf-nicht','bereich-falsch'].includes(v.grund)?['Ask the parent responsible for the child and the admin to check the membership, grant, and intended area.','Bitten Sie den zuständigen Elternteil und den Admin, Mitgliedschaft, Freigabe und vorgesehenen Bereich zu prüfen.']:
      ['Ask the admin to inspect the existing entry’s format and assignment before another attempt.','Bitten Sie den Admin, Format und Zuordnung des vorhandenen Eintrags vor einem weiteren Versuch zu prüfen.'],
    at:typeof v.am==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?Z$/.test(v.am)&&Number.isFinite(Date.parse(v.am))&&new Date(v.am).toISOString().slice(0,19)===v.am.slice(0,19)?new Date(v.am).toISOString():null,
    area:safe(v.bereich,/^(?:(?:kind:(?:lern|privat)|schule|eltern:allg|person|familie):)?p_[0-9A-HJKMNP-TV-Z]{26}$/),
    type:['answer','profile_set','person_set','device_added','device_removed','school_evaluation','list_set'].includes(v.typ)?v.typ:null,
    // Only the defined opaque event/device ID formats, no arbitrary backend text.
    id:safe(v.id,/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)
  }));
}

// A device-local reading receipt, scoped to the current grown-up. It contains
// only the stored record's identity fields, never an event, payload or credential.
// Time/ID/reason are part of the identity: a new rejection at a full history cap
// must reappear even when the number of saved records has not changed.
function syncRejectionIdentity(v){return JSON.stringify(['bereich','kennung','id','grund','typ','am'].map(k=>typeof v[k]==='string'?v[k]:null));}
function syncRejectionReceipts(storage,actor){
  if(!actor)return [];
  try{const v=JSON.parse(storage.getItem('bq2_'+actor+'__syncRejectionsRead')||'[]');return Array.isArray(v)?v.filter(x=>typeof x==='string'):[];}catch(e){return [];}
}
export function unreadSyncRejections(storage,actor,list){
  const remaining=new Map();for(const id of syncRejectionReceipts(storage,actor))remaining.set(id,(remaining.get(id)||0)+1);
  return list.filter(v=>{const id=syncRejectionIdentity(v),n=remaining.get(id)||0;if(!n)return true;remaining.set(id,n-1);return false;});
}
export function acknowledgeSyncRejections(storage,actor,list){
  if(!actor)return false;
  const old=syncRejectionReceipts(storage,actor),counts=new Map();for(const id of old)counts.set(id,(counts.get(id)||0)+1);
  const current=new Map();for(const v of list){const id=syncRejectionIdentity(v);current.set(id,(current.get(id)||0)+1);}
  for(const[id,n]of current)counts.set(id,Math.max(n,counts.get(id)||0));
  try{storage.setItem('bq2_'+actor+'__syncRejectionsRead',JSON.stringify([...counts].flatMap(([id,n])=>Array(n).fill(id))));return true;}catch(e){return false;}
}
