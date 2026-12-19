import {record} from './Basis-S02.mjs';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(process.argv[2]+'/index.html','utf-8');
const parts=[['function issueSummary(','\n'],['function kontoLetzterSync(','/* Refresh sync labels'],['function parentSyncReason(','function parentLoadingAuffrischen('],['function parentLoadingHTML(','async function kontoKindStart(']];
const source=parts.map(([start,end])=>{
 const a=html.indexOf(start),b=html.indexOf(end,a);
 if(a<0||b<=a)throw Error('Missing source anchor '+start);
 return html.slice(a,b);
}).join('\n');
const now=Date.parse('2026-12-18T18:04:00Z');
const DateFixture=class extends Date{static now(){return now;}};
record('Methodik','Isolierte Ausgabe der Originalfunktionen ohne Browser oder Abgleich, definierte Eingabefälle. Zeit UTC.');
for(const lang of ['en','de'])for(const [test,error,reauth]of [['unconfirmed'],['saved'],['pending-upload'],['working'],['timeout','frist'],['delayed','limit'],['service','dienst'],['offline','offline'],['partial','unvollstaendig'],['access','zugang'],['removed','zugang','entfernt'],['renewed','zugang','erneuert']]){
 const kontoStatus={letzter:test==='unconfirmed'?0:now,stand:error?'teilweise':test==='working'?'laeuft':'bestaetigt',fehler:error,wartenBis:error==='limit'?now+120000:0,neu:test==='pending-upload'};
 const input={Date:DateFixture,PL:()=>lang,parentAccess:true,kontoStatus,parentLoadNotice:error?{state:'error'}:null,kontoNeuAnmelden:()=>reauth,kontoKindPendingHinweise:()=>[],scopedRejectionCount:()=>0,pad:n=>String(n).padStart(2,'0'),esc:x=>x,BQ_SUPPORT_EMAIL:null};
 const data=runInNewContext(source+'\n;({header:kontoZeileHTML(),notice:parentLoadingHTML(),article:parentLoadingHelpHTML()})',input);
 const action=data.notice.match(/data-parent-load-retry>([^<]+)<\/button>/)?.[1]||null;
 record('DisplayOnly',{lang,test,action,header:data.header,notice:data.notice,articleNamesSignIn:/sign in|log in|anmeld|melden Sie sich/i.test(data.article)});
}
