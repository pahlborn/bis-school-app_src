#!/bin/sh
# U01 · exakt zwei benannte Anzeigehaken zulassen, alte Rechte- und Mutationsproben wiederverwenden.
set -eu
{
  sed '1,/^node --input/d; /^for(const \[area,list\]/,$d' "$(dirname "$0")/schutz.sh"
  cat <<'JS'
import {pinU01,invertU01File,invertU01Functions} from './tests/u01-inversen.mjs';
assert.equal(pinU01.baseline,prior);
assert.deepEqual(Object.keys(pinU01.files).sort(),['index.html',path]);
for(const [file,code] of [['index.html',src],[path,daily]]){
  const old=git('show',prior+':'+file);
  assert.equal(hash(old),pinU01.files[file].beforeSHA256);
  assert.equal(hash(code),pinU01.files[file].afterSHA256);
  assert.ok(git('show',head+':'+file)===code);
  assert.ok(invertU01File(file,code)===old);
  assert.ok(invertU01File('other',code)===code);
  const words=file===path?['function dailyContent(','function explainQuestion(','function explainHTML(','function bindWord(']:
    ['function kontoAbgleich(','function kontoAbgleichLauf(','function parentTaskAccess(','function unavailableParentTask(','function refreshDailyQuestion(','function parentKidAccess(','function showHint(','function startParentPreview(','function endParentPreview(','function glanceActivity(','function parentGoalProof(','function basisHTML(','function renderSheets(','function observeAttempt(','function score(','#kSync{'];
  for(const word of words){
    const changed=code.replace(word,word+' ');
    assert.ok(code!==changed&&invertU01File(file,changed)===changed,word);
  }
  console.log(file,hash(code),'Dateimutationen',words.length);
}
const inStart=`  // Background passes have no foreground loading callback. Update only the visible status.
  if(!signal && parentAccess && state.screen==='about' && state.aboutTab==='sheets'){
    kontoKopfAuffrischen();
    if(parentLoadNotice?.state==='error')parentLoadingAuffrischen();
  }
`;
const undo=(name,code)=>name==='kontoAbgleich'?code.replace(inStart,''):name==='kontoAbgleichLauf'?
 code.replace("if(!notice || !notice.textContent.includes(parentSyncReason(PL()==='de')))", "if(notice && !notice.textContent.includes(parentSyncReason(PL()==='de')))"):code;
for(const [area,list] of Object.entries(protect)){
 const names=list.split(' '),fail=names.filter(name=>{
   const code=fn(name),prev=undo(name,code);
   return !code||!base.includes(prev)||!src.includes(code)||prev!==invertU01Functions({[name]:code})[name];
 });
 assert.deepEqual(fail,[],area+' '+fail);
 console.log(area,names.length,list);
}
for(const [name,word] of [['kontoAbgleich','wartenBis'],['kontoAbgleichLauf','kontoStatus.letzter=Date.now()']]){
  const altered=fn(name).replace(word,word+' ');
  assert.ok(fn(name)!==altered&&!base.includes(undo(name,altered)));
}
console.log('Zwei Anzeigehaken exakt isoliert, veränderte Wartezeit und Bestätigung erkannt');
const all=Object.fromEntries(Object.keys(pinU01.functions).map(name=>[name,fn(name)])),reverted=invertU01Functions(all);
for(const [name,code] of Object.entries(all)){
   const marker='function '+name+'(';
   assert.ok(code&&code.includes(marker)&&src.includes(code),name);
   assert.equal(hash(code),pinU01.functions[name].afterSHA256,name);
   if(base.includes(marker)){
     const rev=reverted[name];
     assert.ok(rev&&base.includes(rev)&&rev.includes(marker)&&rev.endsWith('}'),name);
   }else assert.equal(reverted[name],null,name);
   const one=code.replace(marker,marker+' '),attempt=invertU01Functions({...all,[name]:one});
   assert.deepEqual(attempt,{...reverted,[name]:one},name);
}
console.log('Selektive U01-Funktionsmutationen',Object.keys(all).length,'von',Object.keys(all).length);
JS
  sed -n '/^const entries=/,/^JS$/{ /^JS$/!p; }' "$(dirname "$0")/schutz.sh"
} | node --input-type=module
