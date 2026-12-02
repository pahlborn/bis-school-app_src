// Paket 3, Schritt 3: scoped restore checkpoints. Account, grant and school-source
// records are deliberately outside the backup replacement surface.
import {mergeStarLedger} from './sterne.mjs';
import {mergeTreeLedger} from './wissensbaum.mjs';
import {higherRank,legacyRankFor,RANK_POLICY} from './titel.mjs';
export const RESTORE_FIELDS=Object.freeze({
 learning:['attempts','ev','due','total','badges','tried','treeLedger','treeStage','rankSeen','rankPolicy','name','lastName','birthday','mySchool','sheets','sheetNo','starLedger'],
 private:['emoji','bdayParty','focusMode','focusManual','unlocked','locked','topicRequests','storyCap','extras','greetDay','mysteryDone','kidLang','contentFeedback','jokeRejected'],
 school:['gaps']
});
export function birthdayOnly(value){const m=/^(?:\d{4}-)?(\d{2})-(\d{2})$/.exec(String(value||''));if(!m)return null;const month=+m[1],day=+m[2],d=new Date(Date.UTC(2024,month-1,day));return month>=1&&month<=12&&day>=1&&d.getUTCMonth()===month-1?m[1]+'-'+m[2]:null;}
export function restoreField(key){for(const [field,keys]of Object.entries(RESTORE_FIELDS))if(keys.includes(key)||field==='learning'&&key.startsWith('best_')||field==='private'&&(/^(chk_|advent)/).test(key))return field;return null;}
const rsObject=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
function rsSafe(x,depth=0){if(depth>30)return false;if(x===null||typeof x==='string'||typeof x==='boolean')return true;if(typeof x==='number')return Number.isFinite(x);if(Array.isArray(x))return x.length<=20000&&x.every(v=>rsSafe(v,depth+1));return rsObject(x)&&Object.keys(x).length<=5000&&Object.entries(x).every(([k,v])=>!['__proto__','prototype','constructor'].includes(k)&&rsSafe(v,depth+1));}
const rsDay=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x);
const rsStrings=x=>Array.isArray(x)&&x.every(v=>typeof v==='string');
function rsValue(key,v){
 if(key==='birthday')return typeof v==='string'&&birthdayOnly(v)===v;
 if(key==='attempts')return Array.isArray(v)&&v.every(a=>rsObject(a)&&rsDay(a.day)&&typeof a.skill==='string'&&[1,2,3].includes(a.level)&&Number.isInteger(a.attempt)&&typeof a.ok==='boolean');
 if(key==='ev')return rsObject(v)&&Object.values(v).every(rows=>Array.isArray(rows)&&rows.every(r=>Array.isArray(r)&&[3,4].includes(r.length)&&(r.length===3||typeof r[3]==='boolean')&&rsDay(r[0])&&[1,2,3].includes(r[1])&&[0,1].includes(r[2])));
 if(key==='due')return Array.isArray(v)&&v.every(d=>rsObject(d)&&typeof d.id==='string'&&Number.isInteger(d.box)&&rsDay(d.at)&&rsObject(d.q));
 if(key==='sheets')return Array.isArray(v)&&v.every(s=>rsObject(s)&&typeof s.id==='string'&&rsDay(s.day)&&Array.isArray(s.items)&&s.items.every(rsObject));
 if(key==='badges')return rsObject(v)&&Object.values(v).every(n=>Number.isSafeInteger(n)&&n>=0);
 if(['total','sheetNo','treeStage'].includes(key)||key.startsWith('best_'))return Number.isSafeInteger(v)&&v>=0;
 if(['tried','focusManual','unlocked','locked','jokeRejected'].includes(key))return rsStrings(v);
 if(key.startsWith('chk_'))return Array.isArray(v)&&v.every(n=>typeof n==='boolean');
 if(key.startsWith('advent'))return Array.isArray(v)&&v.every(n=>Number.isInteger(n)&&n>=1&&n<=24);
 if(key==='extras')return rsObject(v)&&Object.entries(v).every(([k,on])=>['story','joke','word','mystery','explain'].includes(k)&&typeof on==='boolean');
 if(key==='storyCap')return [1,2,3].includes(v);
 if(key==='focusMode')return ['auto','manual'].includes(v);
 if(key==='kidLang')return ['de','en'].includes(v);
 if(key==='rankPolicy')return ['knowledge.v1','legacy.v1'].includes(v);
 if(key==='rankSeen')return ['Explorer','Investigator','Scientist','Professor','Legend'].includes(v);
 if(['bdayParty','greetDay','mysteryDone'].includes(key))return typeof v==='string'&&(!v||rsDay(v));
 if(['name','lastName','emoji'].includes(key))return typeof v==='string'&&v.length<=200;
 if(key==='mySchool')return rsObject(v)&&[1,2,3,4,5,6].includes(+v.grade);
 if(['treeLedger','starLedger','contentFeedback','topicRequests','gaps'].includes(key))return rsObject(v);
 return false;
}
export function restoreStateValid(field,state){
 if(!Object.hasOwn(RESTORE_FIELDS,field)||!rsObject(state)||!rsSafe(state)||JSON.stringify(state).length>4*1024*1024)return false;
 return Object.entries(state).every(([key,v])=>restoreField(key)===field&&rsValue(key,v));
}
export function backupRestoreStates(data){
 const states={learning:{},private:{},school:{}};
 for(const [key,raw]of Object.entries(data||{})){const field=restoreField(key);if(!field)continue;if(typeof raw!=='string')throw Error('backup value');let v=JSON.parse(raw);if(key==='birthday')v=birthdayOnly(v);if(v!==null)states[field][key]=v;}
 for(const [field,state]of Object.entries(states))if(!restoreStateValid(field,state))throw Error('backup state');
 return states;
}
export function restoreProjection(current,incoming,field){
 if(!restoreStateValid(field,incoming))throw Error('Invalid restore checkpoint');
 const old=JSON.parse(JSON.stringify(current||{})),out=JSON.parse(JSON.stringify(old));
 for(const key of Object.keys(out))if(restoreField(key)===field)delete out[key];Object.assign(out,JSON.parse(JSON.stringify(incoming)));
 if(field==='learning'){
  out.badges={};for(const k of new Set([...Object.keys(old.badges||{}),...Object.keys(incoming.badges||{})]))out.badges[k]=Math.max(+old.badges?.[k]||0,+incoming.badges?.[k]||0);
  out.treeStage=Math.max(+old.treeStage||0,+incoming.treeStage||0);
  out.total=Math.max(+old.total||0,+incoming.total||0);out.starLedger=mergeStarLedger(old.starLedger,incoming.starLedger);out.treeLedger=mergeTreeLedger(old.treeLedger,{...incoming.treeLedger,legacyStage:Math.max(+incoming.treeLedger?.legacyStage||0,out.treeStage)});
  const rank=v=>v.rankPolicy===RANK_POLICY?v.rankSeen:higherRank(v.rankSeen,legacyRankFor(v.total));out.rankSeen=higherRank(rank(old),rank(incoming));out.rankPolicy=RANK_POLICY;
  out.tried=[...new Set([...(old.tried||[]),...(incoming.tried||[])])];
  out._days=[...new Set([...(old._days||[]),...Object.values(incoming.ev||{}).flat().map(r=>r[0]),...(incoming.sheets||[]).filter(s=>s.items?.some(i=>i.res)).map(s=>s.day)])].sort();
  out.attempts ||= [];out.ev ||= {};out.due ||= [];out.sheets ||= [];out.sheetNo ||= 0;
 }else if(field==='private')out.jokeRejected=[...new Set([...(old.jokeRejected||[]),...(incoming.jokeRejected||[])])];
 if(out.birthday)out.birthday=birthdayOnly(out.birthday);return out;
}

// Copies for export only. Stored events/signatures retain their original bytes.
export function birthdayPublicEvent(event){const copy=JSON.parse(JSON.stringify(event));if(copy.type==='profile_set'&&copy.payload?.field==='birthday')copy.payload.value=birthdayOnly(copy.payload.value);if(['snapshot','restore_state'].includes(copy.type)&&copy.payload?.state?.birthday)copy.payload.state.birthday=birthdayOnly(copy.payload.state.birthday);return copy;}

// Existing backup audio format, decoded before any state is replaced. The app
// records at most three items. Old files may omit the redundant byte-size field.
export function backupAudioRows(audio){
 if(!Array.isArray(audio)||audio.length>3)throw Error('backup audio count');const ids=new Set();
 return audio.map(r=>{
  if(!rsObject(r)||typeof r.id!=='string'||!r.id||r.id.length>200||ids.has(r.id)||!Number.isSafeInteger(r.created)||r.created<0||!Number.isSafeInteger(r.durationMs)||r.durationMs<0||typeof r.mime!=='string'||r.mime.length>200||!/^audio\/[a-z0-9.+-]+(?:\s*;\s*codecs=[a-z0-9., +"-]+)?$/i.test(r.mime)||typeof r.base64!=='string'||!r.base64.length||r.base64.length>128*1024*1024||!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(r.base64))throw Error('backup audio');
  const binary=atob(r.base64);if(btoa(binary)!==r.base64||r.size!==undefined&&(!Number.isSafeInteger(r.size)||r.size!==binary.length))throw Error('backup audio bytes');ids.add(r.id);
  return {id:r.id,created:r.created,durationMs:r.durationMs,mime:r.mime,bytes:Uint8Array.from(binary,c=>c.charCodeAt(0))};
 });
}
