"""Direkter Wortlautabgleich. Aufruf: python3 r02.py Elterntexte-R02.md ueh-r02.json worker-anzeigen.json anzeigen.json ergebnis.json"""
import math as trig
import datetime as dt, json, re, sys, collections, html, hashlib
from pathlib import Path
from html.parser import HTMLParser
def now():return dt.datetime.now(dt.timezone.utc).isoformat(timespec='milliseconds')
def digest(s):return hashlib.sha256(s).hexdigest()
def trim(x):return ' '.join(x.split())
def plain(x):return trim(html.unescape(re.sub(r'<br\s*/?>',' ',re.sub(r'</?(?:b|i|em|strong)>','',x))))
def numbers(x):return re.findall(r'\d+',x)
class Canon(HTMLParser):
    def __init__(self):
        super().__init__()
        self.events=[]
    def handle_starttag(self,k,attrs):self.events.append(('start',k,sorted(attrs)))
    def handle_endtag(self,k):
        if k not in ('br',):self.events.append(('end',k))
    def handle_data(self,s):
        if s.strip():self.events.append(('text',s))
def canonical(s):
    p=Canon()
    p.feed(s)
    p.close()
    return p.events
inputs=[Path(x).read_bytes() for x in sys.argv[1:5]]
out={'start':now(),'data':'synthetisch · Anzeigenexport und Originalaufgaben','sha256':dict(zip(['R02','Aufgaben','Worker','Prüfstand'],map(digest,inputs))), 'Sprachen':{}}
doc,data,worker,combined=inputs
blob=hashlib.sha1(b'blob '+str(len(doc)).encode()+b'\0'+doc).hexdigest()
assert blob=='db52ecb8773917c9c2375d13ec958405bd8c0adb'
assert digest(data)=='ea8cf932e476ca704bd78be6b9cd9125f737c13ff0e8e688092ed02ab6a48f52'
assert digest(worker)=='02f039d2ddbd9db9c427ff57c0830e06488b33378f833ea8fd4c5ba9b935c670'
ref={}
for line in doc.decode().splitlines():
    if not re.match(r'^\| \d\d \|',line):continue
    nr,ids,task,de,en,counter=[x.strip() for x in line.strip('|').split('|')]
    us=en.split('<br><br>')
    german=de.split('<br><br>')
    assert len(us)==len(german)
    for i,(u,g) in enumerate(zip(us,german),1):
        key=nr+'.'+str(i)
        assert key not in ref
        ref[key]={'en':u,'de':g}
raw={row['id']:row for row in json.loads(data)}
assert set(raw)==set(ref) and len(ref)==112
def rows(s):
    a=json.loads(s)
    assert len(a)==416 and len({o['name'] for o in a})==416
    return {o['name']:o for o in a}
actual=rows(combined)
old=rows(worker)
changed=[i for i in actual if old.get(i)!=actual[i]]
out['UnterschiedeZumWorker']=changed
single=[]
for language in ('en','de'):
    de=language=='de'
    tally=collections.Counter()
    variants=collections.Counter()
    seen=set()
    worlds=set()
    observations=[]
    for key in ref:
        for slot in ('q','q2'):
            if not raw[key].get(slot):continue
            q=raw[key][slot]
            name=f'U01-{key}-{language}-{slot}'
            o=actual[name]
            assert [o['id'],o['slot'],o['lang']]==[key,slot,language]
            assert o['status']==('In Entwicklung' if de else 'In development')
            tally['Status']+=1
            worlds.add(q['world'])
            seen.add(key[:2])
            text=o['visible']
            assert not re.search('Gegenprobe|undefined|NaN|Show me how|<script',text)
            # Originalfälle mit ungesichertem Kontext sowie andere Zerlegung.
            expected=None if (key=='22.4' or key=='02.1' and slot=='q') else ('16.1' if key=='16.2' else key)
            assert expected==o['selected']
            observations.append([key,slot,expected,digest(text.encode())[:16]])
            if expected is None:
                assert o['count']==0 and text and not set(o).intersection({'first','text','answer','task'})
                assert not re.search('305|6:50|Erste Antwort:|First answer:|Lösung:|Solution:',text)
                tally['Allgemein']+=1
                continue
            assert o['count']==1
            variants[expected]+=1
            literal=ref[expected][language]
            assert o['text']==literal and text.count(literal)==1,(name,literal,o['text'])
            assert literal.startswith('„' if de else '“') and '?' in literal
            tally['R02Wortgleich']+=1
            tally['Einstieg']+=1
            if 'Woran Sie es erkennen' in text or 'What to look for' in text:
                tally['EigeneTransferfrage']+=1
            original=plain(q['prompt'])
            math=int(key[:2])<=37
            if de and math and trim(o['task'])!=original:
                assert numbers(original)==numbers(o['task']),(name,original,o['task'])
                tally['DEAufgabentitelÜbertragen']+=1
            else:
                assert trim(o['task'])==original,(name,original,o['task'])
                tally['Originaltitel']+=1
            assert text.startswith(o['task'])
            def fmt(s):return re.sub(r'(\d),(?=\d{3}\b)',r'\1.',s) if de and math else s
            def joined(items,sep=' → '):return sep.join(fmt(i) for i in items)
            if q['kind']=='mc':
                a=q['options']
                wrong=fmt(a[(q['answer']+1)%len(a)])
                right=fmt(a[q['answer']])
                assert joined(a,' · ') in text,name
            elif q['kind']=='order':
                a=q['items']
                items=[a[i] for i in q['correct']]
                wrong=joined(list(reversed(items)))
                right=joined(items)
                assert joined(a,' · ') in text
                if q.get('slots'):assert joined(q['slots']) in text
            else:
                assert q['kind']=='type'
                wrong=str(int(q['answer'])+1)
                right=str(q['answer'])
            tally[q['kind']]+=1
            assert o['first']==wrong and o['answer']==right and wrong!=right,(name,o['first'],wrong,o['answer'],right)
            first=('Erste Antwort: ' if de else 'First answer: ')+wrong
            answer=('Lösung: ' if de else 'Solution: ')+right
            assert text.index(first)<text.index(literal)<text.index(answer)
            tally['BelegteErstwahlUndLösung']+=1
            if key=='16.2':
                assert ('andere Zerlegung' if de else 'another') in o['task']
                assert a[3 if slot=='q2' else 0] in o['task'] and 'km' in o['task']
                target=600 if slot=='q2' else 1000
                sums=[sum(map(int,numbers(option))) for option in a]
                assert sums.count(target)==2 and len([option for i,option in enumerate(a) if sums[i]==target and option not in o['task']])==1
                assert right not in o['task'] and sums[q['answer']]==target
            pic=o.get('picture','')
            if key in ('01.1','01.2'):
                assert pic.count('<line ')==62
                hands=re.findall('<line x1="100" y1="100" x2="([^"]*)" y2="([^"]*)"',pic)
                assert len(hands)==2
                pts=sorted((trig.hypot(float(x)-100,100-float(y)),trig.atan2(float(x)-100,100-float(y))%(2*trig.pi)/(2*trig.pi)) for x,y in hands)
                firstAngle=round(720*pts[0][1])%720
                secondAngle=round(60*pts[1][1])%60
                assert firstAngle%60==secondAngle
                hour=firstAngle//60 or 12
                phrase={30:'half past '+str(hour),45:'quarter to '+str(hour%12+1)}
                assert right in (f'{hour}:{secondAngle:02}',phrase.get(secondAngle))
                tally['UhrzeigerGeometrischGeprüft']+=1
            orig=q.get('visual','')
            if orig:
                if de and key in ('17.1','18.1','19.1','20.1'):
                    assert numbers(orig)==numbers(pic)
                    tally['DETextbildÜbertragen']+=1
                else:
                    assert canonical(orig)==canonical(pic)[:len(canonical(orig))],name
                    tally['OriginalbildOderKontext']+=1
            elif pic:
                assert key=='04.1'
                assert ''.join(re.findall('>([0-9])</td>',pic))==str(q['coach']['n'])
                tally['ErgänzteStellenwerttafel']+=1
    assert len(seen)==74 and len(worlds)==24 and len(observations)==208
    assert len(variants)==110 and sum(variants.values())==206
    out['Sprachen'][language]={'Zählung':dict(tally),'Fälle':len(seen),'Quests':len(worlds),'Varianten':len(variants),'ohnePositivbeleg':sorted(set(ref)-set(variants)),'nurEinPositivbeleg':sorted(k for k in variants if variants[k]==1),'Spalten':['Eingabe','Probe','R02','SHA256 der sichtbaren Ausgabe, erste 16 Stellen'],'Belege':observations}
    print(language,tally)
assert not changed,changed
out['ende']=now()
Path(sys.argv[5]).write_text(json.dumps(out,ensure_ascii=False,separators=(',',':'))+'\n')
