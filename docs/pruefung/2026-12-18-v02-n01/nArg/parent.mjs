import {randomBytes} from 'node:crypto';
import {githubNachbau} from '../ui010d/tests/module/github-nachbau.mjs';
import {githubSpeicher} from '../ui010d/src/module/github.mjs';
import {startcodeAusstellen,ersteAnmeldung} from '../ui010d/src/module/konto.mjs';
import {kindAnlegen,abgleichMitVerbindungen,verbindungen} from '../ui010d/src/module/einladung.mjs';
import {newEvent} from '../ui010d/src/module/ereignisse.mjs';

import {derive} from '../ui010d/src/module/ableitung.mjs';
import {isDeepStrictEqual as same} from 'node:util';
import assert from 'node:assert/strict';
const DAY='2026-12-12';
export const repo='example/synthetic-bq-426';
const areaKinds=['kind:lern','kind:privat','schule','eltern:allg'];
// Synthetische Familie. Die Schreiber und der Browser haben getrennte Geräte.
// Zwei echte verschlüsselte Serverstände, je eine Änderung pro Kind und Bereich.
export async function family() {
  const token = randomBytes(30).toString('hex');
  const password = randomBytes(22).toString('hex') + '!Dc4';
  const login = 'example.adult';
  const server = await githubNachbau({token, repos:[repo]});
  const root = githubSpeicher({repo, token, basis:server.basis});
  const tool = root.geraet('d_SyntheticRegister');
  let t = Date.now() - 3500000, seq = 0;
  const now = () => t += 2500;
  const redeem = invite => ersteAnmeldung({zugang:tool, code:invite.code, passwort:password, now:now()});

  function device(account) {
    const mem = new Map(), id = 'd_Device' + (++seq), zugang = root.geraet(id);
    const ablage = {getItem:k => mem.get(k) ?? null, setItem:(k,v) => mem.set(k,String(v))};
    const save = (k,v) => ablage.setItem(k,JSON.stringify(v));
    save('bq2_evDevice', id);
    const childLog = pid => JSON.parse(ablage.getItem('bq2_' + pid + '__events') || '[]');
    function write(type,payload,pid) {
      const e = newEvent({type, payload, author:account.kennung, device:id, at:new Date(now()).toISOString()});
      if (type === 'person_set') {
        const all = JSON.parse(ablage.getItem('bq2_personEvents') || '{}');
        all[account.kennung] = (all[account.kennung] || []).concat(e);
        save('bq2_personEvents', all);
      }
      else save('bq2_' + pid + '__events', childLog(pid).concat(e));
      return e;
    }
    async function sync() {
      const r = await abgleichMitVerbindungen({ablage, zugang, konten:[account], now:now(), heute:DAY});
      assert.ok(Object.values(r.bericht.bereiche).every(b => !b.fehler && !b.verworfen.length));
    }
    return {ablage, zugang, childLog, write, sync};
  }

  try {
    const admin = await redeem(await startcodeAusstellen({
      zugang:tool, anmeldename:'example.admin', art:'admin', now:now()
    }));
    const parent = await redeem(await startcodeAusstellen({
      zugang:tool, aussteller:admin, anmeldename:login, art:'parent', now:now()
    }));
    const p = device(parent);
    await p.sync();
    p.write('person_set', {field:'parentLang',value:'en'});
    await p.sync();
    const kids = [], writers = [];
    for (let i=0; i<1; i++) {
      const account = await redeem(await kindAnlegen({zugang:p.zugang, ablage:p.ablage, konto:parent,
        anmeldename:'example.pupil.'+i, anzeigename:'Example '+i, now:now()}));
      const kid = device(account);
      writers.push(kid);
      kids.push(account.kennung);
      await kid.sync();
      await p.sync();
      await kid.sync();
    }
    await p.sync();
    assert.equal(verbindungen({ablage:p.ablage, konto:parent, now:now()}).kinder.length, 1);
    const {anmAbschluss,anmPflichtbereiche}=await import('../ui010d/src/module/anmeldung.mjs');
    const t0=now(),config={ablage:p.ablage,konto:parent,now:t0};
    const {bericht}=await abgleichMitVerbindungen({ablage:p.ablage,zugang:p.zugang,konten:[parent],now:t0,heute:DAY});
    const check=verworfen=>anmAbschluss({...config,bericht:{...bericht,verworfen}});
    console.log("synthetic 1 child",new Date(t0).toISOString(),anmPflichtbereiche(config).size,"clean",check([]),"reject required",check([{bereich:'kind:lern:'+kids[0]}]),"reject unrelated",check([{bereich:'kind:lern:p_External'}]));
  }finally{await server.schliessen()}
}
await family()
