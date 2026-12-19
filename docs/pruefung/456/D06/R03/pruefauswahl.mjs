import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const fixtures = new URL('./Faelle.json',import.meta.url);
const cases = JSON.parse(readFileSync(fixtures,'utf8'));
const ids = process.argv.slice(2);
const selected = ids.length ? cases.filter(row=>ids.includes(row.id)) : cases;
if(!selected.length || (ids.length && ids.length!==selected.length)) {
  throw new Error('Use distinct G02 identifiers from Faelle.json.');
}
const quote = s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const pattern = '^(?:'+selected.map(row=>quote(row.test)).join('|')+')$';
const files = [...new Set(selected.map(row=>row.file))];
const result = spawnSync(process.execPath,['--test','--test-concurrency=2','--test-name-pattern='+pattern,...files],{stdio:'inherit'});
if(result.error)throw result.error;
process.exitCode = result.status??1;
