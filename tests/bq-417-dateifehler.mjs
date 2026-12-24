import assert from 'node:assert/strict';

// 040–042 · Independent expected copy for the three synthetic file failures.
const errors={
  'BQ-5001':{de:'Das ist keine Sicherung von Big Quest.',en:'This is not a Big Quest backup.'},
  'BQ-5002':{de:'Diese Sicherung gehört zu einem anderen Kind.',en:'This backup belongs to a different child.'},
  'BQ-5003':{de:'Die Datei ist beschädigt oder wurde verändert.',en:'The file is damaged or was changed.'},
};

export function checkBackupNotice(actual,code,lang){
  const copy=errors[code]?.[lang];
  assert.ok(copy,'known backup file error and language');
  assert.deepEqual(actual,{code,visible:true,role:'status',text:code+' · '+copy},
    'parent · synthetic restore · '+lang+' · '+code);
}

export async function assertBackupNotice(page,code,lang){
  // Await completion, then report the first incorrect result immediately.
  await page.locator('#pRestoreFile:enabled').waitFor({state:'attached'});
  const notice=page.locator('#pBackupMsg');
  checkBackupNotice(await notice.evaluate(e=>({
    code:e.dataset.backupError,
    visible:e.checkVisibility({opacityProperty:true,visibilityProperty:true}),
    role:e.getAttribute('role'),
    text:e.innerText.trim(),
  })),code,lang);
}
