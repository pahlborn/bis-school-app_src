import json,re
s=json.load(open('aa/proof/final.json'))
for w in [390,1024]:
 for l in ['de','en']:
  a,b=[s[f'{j}-{w}-{l}'] for j in [0,1]]
  assert not a['errors'] and not b['errors']
  for k in a.keys()-{'errors'}:
   x,y=a[k],b[k]
   assert x['state']==y['state']==[k=='focus',l,'mia','Mia',['alt','demo'],[['2026-07-31','2025-08-01'],['2026-08-01']]]
   assert y['attr'][-1]==0
   if k.startswith('ar'):
    code='BQ-500'+str(min(3,int(k[2:])-10))
    assert y['text']==code+' · '+x['text'] and y['attr'][0]==code
   if k in ['manual','conflict','b12']:assert x['text']==y['text']
   if k=='st2':
    assert x['period']==x['reset']=='all' and y['period']==y['reset']=='year' and y['final']==y['text']
    assert all(v in y['all'] for v in ['2026-11-05','2026-08-01','2026-07-31','2025-08-01'])
    assert '2026-07-31' not in y['text'] and '2026-08-01' in y['text'] and '2026-08-01' not in y['recent']
    assert re.sub(r'\n\n4 (von 4 Aufgaben|of 4 assignments)\n','',x['all'])==y['all']
   if k=='st4':assert 'Addition & Subtraction' not in y['text'] and x['text'].endswith(y['text']) or ('Addition & Subtraction' not in y['text'] and len(y['attr'][2])==2)
   if k in ['st5','st8']:assert re.sub(r'\n\n(Kind|Child): Mia\n','',x['text'])==y['text'] and 'Mia · Evaluations' in y['text']
   if k=='st7':assert x['text'].replace('→ Learning goal\n','')==y['text'] and x['attr'][1]==y['attr'][1]=='C'
   if k in ['st6','focus']:assert y['text'].split('\n\n')[-1] in x['text'] and ('Manuell' in y['text'] or 'Manual' in y['text'])==(k=='focus') and '4 ·' not in y['text']
   if k=='b17':assert x['attr'][2][0][1]==y['attr'][2][0][1] and ('Das Konzept lesen' if l=='de' else 'Read about the Big Quest concept') in y['text']
   if k=='st0':assert x['text'].count('ⓘ')==3 and 'ⓘ' not in y['text'] and x['attr'][2][0]==y['attr'][2][0]
   if k=='b11':assert y['pFirstSteps'] and y['pLearnMore'] and all(e[-1]==False for e in y['attr'][2] if e[0] in ['pFirstSteps','pLearnMore'])
print('OK')
