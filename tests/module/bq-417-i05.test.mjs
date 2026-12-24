import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {withoutI05} from '../bq-417-i05-inversen.mjs';
import {withoutI04,invertI04Functions} from '../bq-417-i04-inversen.mjs';

test('R62 · only the approved explanation and row status restore I04',()=>{
  const text=readFileSync(new URL('../../index.html',import.meta.url),'utf8');
  const fn=text.match(/^function syncRejectionsHTML[(].*?^}/ms)[0];
  const key='syncRejectionsHTML';
  const original=withoutI05('index.html',text);
  const old=withoutI05(key,fn);
  assert.ok(old!==fn&&original===text.replace(fn,()=>old));
  assert.ok(withoutI04('index.html',text)===withoutI04('index.html',original));
  assert.ok(invertI04Functions({[key]:fn})[key]===old);
  for(const sample of ['Hier sehen Sie, was nicht übernommen wurde.','This shows what wasn’t accepted.',
    'Beim Abgleich zurückgewiesen.','Rejected during sync.','Time not recorded.','Saved history.',
    'There are no unread rejections','Ob noch offen oder bereits behoben, ist unbekannt.']){
    assert.equal(fn.split(sample).length,2);
    for(const [name,current] of [[key,fn],['index.html',text]]){
      const mutated=current.replace(sample,sample+'!');
      assert.ok(withoutI05(name,mutated)===mutated,sample);
      if(name===key)assert.ok(invertI04Functions({[key]:mutated})[key]===mutated);
      else assert.ok(withoutI04(name,mutated)===mutated);
    }
  }
});
