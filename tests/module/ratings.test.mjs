// #446 addendum. Synthetic local profiles, real catalog items and isolated account transport.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {contentVoteState,createContentFeedbackUI,FEEDBACK_TEXT} from '../../src/module/inhaltsfeedback.mjs';
import {JOKE_LIST,jokeNext} from '../../src/module/witze.mjs';
import {STORY_LIST} from '../../src/module/geschichten.mjs';
import {newEvent,checkEvent} from '../../src/module/ereignisse.mjs';
import {derive} from '../../src/module/ableitung.mjs';
import {makeSnapshot,stateFrom} from '../../src/module/schnappschuss.mjs';
import {titleApp,TITLE_PRE} from './titel-fixtures.mjs';
import {styledFixture} from '../paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite} from '../app-hilfen.mjs';

const joke=JOKE_LIST.find(j=>j.lang==='en'),story=STORY_LIST[0];
const entries=[{kind:'joke',item:joke.id,value:'down'},{kind:'story',item:story.id,value:'up'},
  ...Array.from({length:6},(_,i)=>({kind:'word',item:String(i+1),value:i%2?'down':'up'}))];
const change={...entries[0],value:'up'};
const apply=(state,vote)=>contentVoteState(state.votes,state.rejected,vote);
const local=votes=>votes.reduce(apply,{votes:{},rejected:[]});
const id=v=>v.kind+':'+v.item;
const now=Date.parse('2026-12-15T12:00:00Z');
const events=votes=>votes.map((payload,i)=>{
  const e=newEvent({type:'content_vote',payload,at:new Date(now-30000+i*1000).toISOString(),
    author:'p_student',device:i%2?'d_a':'d_b'},{rand:n=>new Uint8Array(n).fill(i+1)});
  assert.deepEqual(checkEvent(e),[]);return e;
});

test('local and replayed votes retain original order on repeats, move changes and release only the selected joke',async()=>{
  const votes=[...entries,entries[0],change,entries[1]];
  const saved=local(entries);
  assert.deepEqual(Object.keys(apply(saved,entries[0]).votes),entries.map(id));
  assert.deepEqual(saved.rejected,[joke.id]);
  const next=apply({...saved,rejected:[joke.id,'other']},change);
  assert.deepEqual(next.rejected,['other']);assert.deepEqual(saved.rejected,[joke.id]);
  assert.equal(Object.keys(next.votes).at(-1),id(change));assert.equal(Object.keys(next.votes).length,8);
  assert.deepEqual(apply(next,entries[0]).rejected,['other',joke.id]);
  assert.notEqual(jokeNext('en',null,[joke.id],()=>0,next.rejected).joke.id,joke.id,'seen rotation is preserved');
  const log=events(votes),expected=local(votes),full=derive([...log].reverse().concat(log),{now});
  const snap=await makeSnapshot(log.slice(0,8),{now,author:'p_parent',device:'d_parent'});
  const resumed=await stateFrom(log.slice(8),snap,{now});
  for(const state of [full,resumed.state]){
    assert.deepEqual(Object.keys(state.contentFeedback),Object.keys(expected.votes));
    assert.deepEqual(state.contentFeedback,expected.votes);
    assert.deepEqual(state.jokeRejected,[]);
  }
});

for(const lang of ['de','en'])test(lang+' · recent six across kinds, text, disabled extras, legacy exclusions and read-only access',()=>{
  let state={},allowed=true,off=[];
  const ui=createContentFeedbackUI({store:{get:(k,d)=>state[k]??d},parentLanguage:()=>lang,visible:k=>!off.includes(k),
    canParentRead:()=>allowed,escape:s=>s.replaceAll('<','&lt;'),jokes:JOKE_LIST,stories:STORY_LIST,
    words:Array.from({length:6},(_,i)=>({day:i+1,word:'Word-'+(i+1)}))});
  const T=FEEDBACK_TEXT[lang];
  state.jokeRejected=[joke.id];
  assert.ok(ui.parentHTML().includes(T.empty));
  assert.ok(ui.parentHTML().includes(lang==='de'?'3 · Bewertungen':'3 · Ratings'));
  for(const n of [0,1,6,8]){
    const votes=local(entries.slice(0,n)).votes;
    state.contentFeedback=votes;
    const html=ui.parentHTML('Mia');
    assert.ok(html.includes(lang==='de'?'Was Mia gefällt – und was nicht':'What Mia likes and dislikes'));
    assert.equal(html.includes(T.recent),n!==0);assert.equal(html.includes(T.hidden),false);
    assert.equal((html.match(/class="bq-interest"/g)||[]).length,Math.min(n,6));
    assert.equal(html.includes(joke.q),n===1||n===6);
    assert.equal(html.includes(story.title[lang]),n===6);
    assert.doesNotMatch(html,/<details|<button|<select|<summary/);
    if(n===6){assert.match(html,/Word-4.*Word-3.*Word-2.*Word-1/);assert.ok(html.includes(T.liked)&&html.includes(T.disliked));}
    assert.deepEqual(Object.keys(state.contentFeedback),entries.slice(0,n).map(id));
  }
  state.contentFeedback=local([...entries,change]).votes;
  const text=ui.parentHTML('<Mia>');assert.ok(text.includes('&lt;Mia>'));assert.equal(text.indexOf('👍')<text.indexOf('Word-6'),true);
  assert.equal(text.split(joke.q).length,2);
  off=['word'];assert.ok(ui.parentHTML().includes(story.title[lang]));assert.ok(!ui.parentHTML().includes('Word-6'));
  off=['joke','story','word'];assert.equal(ui.parentHTML(),'');off=[];allowed=false;assert.equal(ui.parentHTML(),'');
});

for(const bauart of ['live','test'])test(bauart+' · repeated real thumb click writes nothing, change survives reopening',()=>{
  const S=titleApp({},{bauart,seite:true}),box=S.$('#treatBody');
  box.innerHTML=S.holen('contentFeedbackHTML')('joke',joke.id);S.holen('bindContentFeedback')(box);
  const tap=v=>S.klick(`#treatBody [data-content-vote="${v}"]`);
  tap('down');const before=JSON.stringify([...S.ablage]);tap('down');
  assert.equal(JSON.stringify([...S.ablage]),before);
  tap('up');assert.equal(S.holen('store').get('jokeRejected',[]).includes(joke.id),false);
  if(bauart==='test')assert.equal(S.holen('evKindZielLog')(TITLE_PRE).liste().filter(e=>e.type==='content_vote').length,2);
  const reopened=titleApp({},{bauart,seite:true,speicher:Object.fromEntries(S.ablage)});
  assert.equal(reopened.holen('store').get('contentFeedback',{})[id(change)].value,'up');
  assert.equal(reopened.holen('store').get('jokeRejected',[]).includes(joke.id),false);
});

test('synthetic child-to-parent sync moves an older joke into the six once and keeps all eight votes',async t=>{
  const f=await styledFixture(t),child=f.K.page,parent=f.page,card=parent.locator('#pContentFeedback');
  const push=async batch=>{
    for(const payload of batch){
      const written=await child.evaluate(v=>!!window.__step2.eventHook('content_vote',v),payload);
      assert.equal(written,true);
    }
    await child.evaluate(()=>window.__step2.kontoAbgleich());await parent.evaluate(()=>window.__step2.kontoAbgleich());
    await elternSeite(parent,'home');
    await parent.waitForFunction(()=>document.querySelectorAll('#pContentFeedback .bq-interest').length===6);
  };
  await push(entries);
  assert.ok(!(await card.textContent()).includes(joke.q));
  for(const v of [change,entries[0]]){
    await push([v]);
    const first=await card.locator('.bq-interest').first().textContent();
    assert.ok(first.includes(joke.q));assert.ok(first.includes(v.value==='up'?'👍':'👎'));
    assert.equal((await card.textContent()).split(joke.q).length,2);
    const saved=await parent.evaluate(()=>({votes:window.__step2.read('contentFeedback',{}),bans:window.__step2.read('jokeRejected',[])}));
    assert.equal(Object.keys(saved.votes).length,8);assert.equal(saved.bans.includes(joke.id),v.value==='down');
  }
  const last=await card.innerText();await parent.reload();await card.waitFor();assert.equal(await card.innerText(),last);
});
