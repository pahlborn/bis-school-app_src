import json,sys
for r in json.load(open(sys.argv[1]))['cases']:
 t=r['trace']; base=next((x['t'] for x in t if x['event']=='before-close'),t[0]['t'])
 print(r['lang'],r['mode'],r['status'],[(round(x["t"]-base,1),x['event'],x.get('key',''),x['focus']) for x in t if x['t']>=base and x['event'] in ['keydown','close','focusin','after-enter','result']])
