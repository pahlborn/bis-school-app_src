import {test} from 'node:test';
import assert from 'node:assert/strict';
import {checkBackupNotice} from '../bq-417-dateifehler.mjs';

test('040–042 · visible and internal number, language, accessible status and full text agree',()=>{
  for(const [code,en,de] of [
    ['BQ-5001','This is not a Big Quest backup.','Das ist keine Sicherung von Big Quest.'],
    ['BQ-5002','This backup belongs to a different child.','Diese Sicherung gehört zu einem anderen Kind.'],
    ['BQ-5003','The file is damaged or was changed.','Die Datei ist beschädigt oder wurde verändert.'],
  ])for(const [lang,copy] of Object.entries({en,de})){
    const text=code+' · '+copy,notice={visible:true,role:'status',code,text};
    checkBackupNotice(notice,code,lang);
    for(const patch of [{code:'BQ-5099'},{text:text.replace(code,'BQ-5099')},{visible:false},{text:copy},
      {text:code+text},{text:text+'x'},{role:''},{text:code+' · '+(lang==='de'?en:de)}])
      assert.throws(()=>checkBackupNotice({...notice,...patch},code,lang),assert.AssertionError);
  }
});
