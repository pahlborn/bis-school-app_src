"""Read original PNGs; verify exact geometry/text and per-pixel approved paints.
No original is changed. Rectangles restrict where a measured paint model applies;
no rectangle exempts its pixels from the color test.
"""
import json,sys,re,math
from pathlib import Path
import numpy as np
from PIL import Image
# Two independently rounded 8-bit premultiplied foreground/background terms
# can differ from their combined floating expression by less than two levels.
ROUNDING=2.0
base=Path(sys.argv[1])
initial=json.loads((base/'metadata.json').read_text())
supplement_path=base/'subject-supplement/metadata.json'
pairs=[(base,p) for p in initial['pairs'] if p['scene']!='subject']
if supplement_path.exists():
    pairs += [(supplement_path.parent,p) for p in json.loads(supplement_path.read_text())['pairs']]
else:
    pairs += [(base,p) for p in initial['pairs'] if p['scene']=='subject']
def rgb(s):return np.array([float(x) for x in re.findall(r'[\d.]+',s)[:3]])
def background(e,lookup):
    own=e['background']
    if own not in ('rgba(0, 0, 0, 0)','transparent'):return rgb(own)
    path=e['path'].rsplit('>',1)[0]
    return background(lookup[path],lookup) if path!=e['path'] and path in lookup else page_bg
def blend_ok(a,b,fg,bg,nfg,nbg):
    delta=fg-bg;den=np.dot(delta,delta)
    if den==0:return np.max(np.abs(a-bg),axis=1)<=ROUNDING
    alpha=np.clip(((a-bg)@delta)/den,0,1)
    return (np.max(np.abs(a-(bg+alpha[:,None]*delta)),axis=1)<=ROUNDING)&(np.max(np.abs(b-(nbg+alpha[:,None]*(nfg-nbg))),axis=1)<=ROUNDING)
def colors_ok(a,b,fg,bg,nfg,nbg):
    ok=blend_ok(a,b,fg,bg,nfg,nbg)
    # Fixed colored emoji/borders blend with a changing background. This checks
    # the complete measured RGB delta and alpha, not arbitrary colors in a box.
    delta=nbg-bg;den=np.dot(delta,delta)
    if den:
        alpha=np.clip(((b-a)@delta)/den,0,1)
        ok |= np.max(np.abs((b-a)-alpha[:,None]*delta),axis=1)<=ROUNDING
    return ok
def in_rect(e,x,y):return (x>=math.floor(e['x']))&(x<math.ceil(e['x']+e['width']))&(y>=math.floor(e['y']))&(y<math.ceil(e['y']+e['height']))
results=[]
counter_model=None
for folder,p in pairs:
    page_bg=np.array([15.,22.,38.] if p['theme']=='dark' else [250.,241.,217.])
    a=p['originals']['before'];b=p['originals']['after'];ea=a['snapshot']['elements'];eb=b['snapshot']['elements']
    shape_keys=['path','tag','text','x','y','width','height','fontFamily','fontSize','fontWeight','lineHeight','padding','borderWidth','borderRadius']
    geometry=[{'path':x['path'],'key':k,'before':x[k],'after':y[k]} for x,y in zip(ea,eb) for k in shape_keys if x[k]!=y[k]]
    if len(ea)!=len(eb):geometry.append({'elementCounts':[len(ea),len(eb)]})
    ia=np.array(Image.open(folder/a['file']).convert('RGB')).astype(float);ib=np.array(Image.open(folder/b['file']).convert('RGB')).astype(float)
    assert ia.shape==ib.shape
    yy,xx=np.where(np.any(ia!=ib,axis=2));pa=ia[yy,xx];pb=ib[yy,xx];accepted=np.zeros(len(xx),dtype=bool)
    la={e['path']:e for e in ea};lb={e['path']:e for e in eb};models=[]
    for x,y in zip(ea,eb):
        fg=rgb(x['color']);nfg=rgb(y['color']);bg=background(x,la);nbg=background(y,lb)
        if np.array_equal(fg,nfg) and np.array_equal(bg,nbg):continue
        # All computed changes must be the exact upstream Info pair or the
        # approved Info→success pair. Canonical ink/muted text stays unchanged.
        allowed_fg=[([51,65,92],[74,63,42]),([51,65,92],[23,102,58]),([213,224,255],[179,245,203])]
        allowed_bg=[([243,246,252],[239,229,207]),([243,246,252],[238,247,239]),([42,57,90],[23,57,41])]
        assert np.array_equal(fg,nfg) or any(np.array_equal(fg,o) and np.array_equal(nfg,n) for o,n in allowed_fg),(p['scene'],x['path'],'unexpected foreground',fg,nfg)
        assert np.array_equal(bg,nbg) or any(np.array_equal(bg,o) and np.array_equal(nbg,n) for o,n in allowed_bg),(p['scene'],x['path'],'unexpected background',bg,nbg)
        mask=in_rect(x,xx,yy)
        ids=np.where(mask&~accepted)[0]
        accepted[ids] |= colors_ok(pa[ids],pb[ids],fg,bg,nfg,nbg)
        # Rounded background edge uses the same measured parent paint.
        parent=x['path'].rsplit('>',1)[0]
        outer=background(la[parent],la) if parent in la else page_bg
        nouter=background(lb[parent],lb) if parent in lb else outer
        if not np.array_equal(bg,nbg):accepted[ids] |= blend_ok(pa[ids],pb[ids],bg,outer,nbg,nouter)
        models.append((x,fg,bg,nfg,nbg))
        if counter_model is None and x['x']>0 and x['y']>0:counter_model=(x,fg,bg,nfg,nbg)
    failures=[{'x':int(xx[i]),'y':int(yy[i]),'before':pa[i].astype(int).tolist(),'after':pb[i].astype(int).tolist()} for i in np.where(~accepted)[0][:12]]
    results.append({'scene':p['scene'],'width':p['width'],'theme':p['theme'],'before':str((folder/a['file']).relative_to(base)),'after':str((folder/b['file']).relative_to(base)),'changedPixels':len(xx),'unacceptedPixels':int(np.sum(~accepted)),'geometryTextDifferences':geometry,'firstUnaccepted':failures,'models':len(models)})
# Counterexamples operate only on in-memory values, never PNGs.
wrong_hue_rejected=not bool(colors_ok(np.array([[51.,65.,92.]]),np.array([[255.,0.,255.]]),np.array([51.,65.,92.]),np.array([243.,246.,252.]),np.array([74.,63.,42.]),np.array([239.,229.,207.]))[0])
# A perfectly approved color transition is insufficient outside an affected rect.
ce,cfg,cbg,cnfg,cnbg=counter_model
assert bool(colors_ok(np.array([cbg]),np.array([cnbg]),cfg,cbg,cnfg,cnbg)[0]),'same color checker accepts approved paint'
outside_geometry_rejected=not bool(in_rect(ce,np.array([0]),np.array([0]))[0])
report={'pairs':results,'counterexamples':{'inBoxWrongHueRejected':wrong_hue_rejected,'outsideBoxApprovedColorsRejected':outside_geometry_rejected},'summary':{'pairs':len(results),'changedPixels':sum(r['changedPixels'] for r in results),'unacceptedPixels':sum(r['unacceptedPixels'] for r in results),'geometryTextDifferences':sum(len(r['geometryTextDifferences']) for r in results)}}
(base/'pixel-verification.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report['summary']))
sys.exit(bool(report['summary']['unacceptedPixels'] or report['summary']['geometryTextDifferences'] or not all(report['counterexamples'].values())))
