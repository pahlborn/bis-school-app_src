import json
lines=[json.loads(line[2:].replace('\\#','#')) for line in open('codex.full.log') if line.startswith('# {')]
assert len(lines)==32,len(lines)
pairs=set()
for i in range(0,len(lines),2):
 before,after=lines[i:i+2]
 pairs.add((before['width'],before['lang'],before['n']))
 assert before['route']=='#eltern/fach/maths' and after['route']=='#eltern'
 assert before['focus']==after['enterTarget']=='pBack'
 assert not before['open'] and not after['open']
 assert all(before[k]==after[k] for k in ('width','lang','n','ids','count','sheetNo','closed','restored'))
 assert before['count']==len(before['ids'])==(before['n']==3)+(before['lang']=='en')
 if before['n']==3: assert before['closed'] and before['restored']=='pWorksheet-numbers'
assert len(pairs)==16
print('16/16 DE/US × 390/1280 × n=0..3, including 4 verified dialog closures')
