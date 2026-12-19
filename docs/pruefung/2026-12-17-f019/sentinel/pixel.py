"""Vergleiche die aufgezeichneten Ergebnisse und die tatsächlich beobachteten Dialogpixel."""
import hashlib,io,json,sys,tarfile,datetime,platform
from pathlib import Path
from PIL import Image,ImageChops
base=Path(sys.argv[1] if len(sys.argv)>1 else '.')
read=lambda fn:json.loads((base/fn).read_text())
hashof=lambda b:hashlib.sha256(b).hexdigest()
png={}
with tarfile.open(base/'dialoge.tar.xz') as t:
    for m in t:
        b=t.extractfile(m).read()
        png[hashof(b)]=Image.open(io.BytesIO(b)).convert('RGB')
log={'time':datetime.datetime.now(datetime.timezone.utc).isoformat(),'python':platform.python_version(),'pillow':Image.__version__}
for name,source,count in [('lauf','vergleich',16),('bild','bild',8),('zuwachs','zuwachs',4)]:
    rows=read(name+'.json')
    assert rows['script']==hashof((base/(source+'.mjs')).read_bytes())
    assert len(rows['cases'])==count*2
    pairs={}
    for i in range(count):
        x,y=rows['cases'][i],rows['cases'][i+count]
        a,b=x['result'],y['result']
        if name=='zuwachs':
            assert a==b
            pairs[a['lang']+'-'+a['build']]='gleich'
            continue
        token=x['token']
        assert x['id']=='vor' and y['id']=='final' and y['token']==token
        if token.endswith('-test'):
            # Das Ereignisprotokoll enthält Zufalls-IDs. Nutzdaten und Zeit sind Teil des Vergleichs.
            for obj in [a,b]:
                for step in ['start','opened']:
                    obj[step].pop('raw')
        h1,h2=a['dialog'].pop('png'),b['dialog'].pop('png')
        assert a==b,token
        if h1==h2:
            pairs[token]='gleich'
            continue
        left,right=png[h1],png[h2]
        assert left.size==right.size
        d=ImageChops.difference(left,right)
        x0,y0,x1,y1=d.getbbox()
        pix=[(i,j,left.getpixel((i,j)),right.getpixel((i,j))) for j in range(y0,y1) for i in range(x0,x1) if left.getpixel((i,j))!=right.getpixel((i,j))]
        pairs[token]={'size':left.size,'vor':h1,'final':h2,'deltas':pix}
    log[name]=pairs
print(json.dumps(log,ensure_ascii=False,indent=2))
