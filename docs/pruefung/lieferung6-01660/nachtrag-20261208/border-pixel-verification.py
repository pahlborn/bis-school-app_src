"""Read-only analysis of original PNG pairs. Never writes or changes image pixels."""
import hashlib,json,math,re,sys
from pathlib import Path
from PIL import Image,ImageChops
folder=Path(sys.argv[1]); metadata_bytes=(folder/'metadata.json').read_bytes();m=json.loads(metadata_bytes)
sha=lambda b:hashlib.sha256(b).hexdigest()
def rgb(value):return tuple(map(int,re.findall(r'\d+',value)[:3]))
def rounded_inside(x,y,r,inset):
    left,top=r['x']+inset,r['y']+inset;right,bottom=r['x']+r['width']-inset,r['y']+r['height']-inset
    radius=max(0,min(float(r['style']['borderRadius'].split('px')[0])-inset,(right-left)/2,(bottom-top)/2))
    if not(left<x<right and top<y<bottom):return False
    dx=max(left+radius-x,0,x-(right-radius));dy=max(top+radius-y,0,y-(bottom-radius))
    return dx*dx+dy*dy<radius*radius if radius else True

def intersects_outer(x,y,r):
    left,top=r['x'],r['y'];right,bottom=left+r['width'],top+r['height'];radius=min(float(r['style']['borderRadius'].split('px')[0]),r['width']/2,r['height']/2)
    if x+1<=left or x>=right or y+1<=top or y>=bottom:return False
    dx=max(left+radius-(x+1),0,x-(right-radius));dy=max(top+radius-(y+1),0,y-(bottom-radius))
    return dx*dx+dy*dy<=radius*radius

def border_band(x,y,r):
    border=float(r['style']['borderTopWidth'].split('px')[0])
    return border>0 and intersects_outer(x,y,r) and not all(rounded_inside(px,py,r,border) for px,py in [(x,y),(x+1,y),(x,y+1),(x+1,y+1)])

def paint_delta(before,after,old,new):
    # Each stored 8-bit channel is rounded once; a difference has <=1 unit error.
    low,high=0.,1.
    for delta,direction in zip((b-a for a,b in zip(before,after)),(b-a for a,b in zip(old,new))):
        if not direction:
            if abs(delta)>1:return False
        else:
            a,b=(delta-1)/direction,(delta+1)/direction
            low=max(low,min(a,b));high=min(high,max(a,b))
    return low<=high+1e-12

def classify(x,y,before_pixel,after_pixel,raster_fields):
    fields=[(before,after) for before,after,snapped in raster_fields if border_band(x,y,snapped)]
    return bool(fields),any(paint_delta(before_pixel,after_pixel,rgb(before['borderColor']),rgb(after['borderColor'])) for before,after in fields)

results=[];negative_cases=[]
for pair in m['modernComparisons']:
    rows=[next(c for c in m['captures'] if c['file']==pair[key]) for key in ['before','after']]
    data=[(folder/r['file']).read_bytes() for r in rows]
    assert all(sha(b)==r['sha256'] for b,r in zip(data,rows))
    images=[Image.open(folder/r['file']).convert('RGB') for r in rows];assert images[0].size==images[1].size
    a,b=images[0].load(),images[1].load();raster_fields=[];straight_proofs=[]
    for before,after in zip(rows[0]['fieldRects'],rows[1]['fieldRects']):
        assert rows[0]['media']['dpr']==rows[1]['media']['dpr']==1
        snapped=dict(after);snapped['x']=math.floor(after['x']+.5);snapped['y']=math.floor(after['y']+.5);snapped['width']=math.floor(after['x']+after['width']+.5)-snapped['x'];snapped['height']=math.floor(after['y']+after['height']+.5)-snapped['y']
        old,new=rgb(before['borderColor']),rgb(after['borderColor']);cx=math.floor(after['x']+after['width']/2);cy=math.floor(after['y']+after['height']/2);observed=[];positions={}
        for name,edge,vertical in [('top',after['y'],True),('bottom',after['y']+after['height']-1,True),('left',after['x'],False),('right',after['x']+after['width']-1,False)]:
            hits=[]
            for v in range(math.floor(edge)-1,math.ceil(edge)+2):
                px,py=(cx,v) if vertical else (v,cy)
                if 0<=px<images[0].width and 0<=py<images[0].height and a[px,py]==old and b[px,py]==new:hits.append((px,py))
            if hits:
                assert len(hits)==1,('edge paint must identify a unique physical row/column',name,hits)
                px,py=hits[0];positions[name]=py if vertical else px;observed.append({'edge':name,'x':px,'y':py,'before':a[px,py],'after':b[px,py]})
        if len(positions)==4:
            assert float(after['style']['borderTopWidth'].split('px')[0])==1
            derived={'x':positions['left'],'y':positions['top'],'width':positions['right']+1-positions['left'],'height':positions['bottom']+1-positions['top']}
            assert derived=={k:snapped[k] for k in derived},'independently observed edges equal nearest physical-pixel CSS rounding'
            snapped.update(derived)
        raster_fields.append((before,after,snapped));straight_proofs.append({'cssRect':{k:after[k] for k in ['x','y','width','height']},'rasterRect':{k:snapped[k] for k in ['x','y','width','height']},'boundsDerivedFromAllFourOriginalEdges':len(positions)==4,'borderWidth':after['style']['borderTopWidth'],'borderRadius':after['style']['borderRadius'],'verifiedStraightEdges':observed})
    bbox=ImageChops.difference(*images).getbbox();changed=outside=bad_paint=0;failures=[]
    if bbox:
        for y in range(bbox[1],bbox[3]):
            for x in range(bbox[0],bbox[2]):
                if a[x,y]==b[x,y]:continue
                changed+=1
                geometric,painted=classify(x,y,a[x,y],b[x,y],raster_fields)
                if not geometric:
                    outside+=1
                    if len(failures)<5:failures.append({'x':x,'y':y,'reason':'outside actual rounded border band'})
                elif not painted:
                    bad_paint+=1
                    if len(failures)<5:failures.append({'x':x,'y':y,'reason':'not the old-to-new border paint delta'})
    if changed:
        assert all(p['boundsDerivedFromAllFourOriginalEdges'] for p in straight_proofs)
    if changed and not negative_cases:
        before,after,snapped=raster_fields[0];old,new=rgb(before['borderColor']),rgb(after['borderColor'])
        for name,x,y in [('center-interior',snapped['x']+snapped['width']//2,snapped['y']+snapped['height']//2),('outside-fields',0,0)]:
            copies=[im.copy() for im in images];copies[0].putpixel((x,y),old);copies[1].putpixel((x,y),new)
            delta_accepts=paint_delta(copies[0].getpixel((x,y)),copies[1].getpixel((x,y)),old,new)
            geometric,painted=classify(x,y,copies[0].getpixel((x,y)),copies[1].getpixel((x,y)),raster_fields)
            assert delta_accepts and not geometric and not painted
            negative_cases.append({'case':name,'x':x,'y':y,'beforePixel':old,'afterPixel':new,'borderColorDeltaAloneAccepts':delta_accepts,'roundedBorderGeometryRejects':not geometric,'imagesMutatedOnlyInMemory':True,'originalsUnchanged':True})
    assert changed==pair['changedPixels']
    results.append({key:pair[key] for key in ['scene','width','theme','before','after']}|{'changedPixels':changed,'changedOutsideRoundedBorderBand':outside,'changedWithWrongBorderPaintDelta':bad_paint,'failures':failures,'rasterBorderProofs':straight_proofs})
report={'metadataSHA256':sha(metadata_bytes),'analysisScriptSHA256':sha(Path(__file__).read_bytes()),'method':'Each changed pixel square must intersect the physical-pixel-snapped outer rounded CSS rectangle (bounds derived from all four original straight-edge paint locations, independently equal nearest CSS-edge rounding at DPR1), and must not lie wholly within its inner rounded rectangle (actual border width/radius). Its RGB delta must fit the old/new border-color delta with one 8-bit quantization unit per channel. No whole-field or content mask. Images remain original.','negativeCases':negative_cases,'pairs':results,'changedPixels':sum(r['changedPixels'] for r in results),'outsideRoundedBorderBand':sum(r['changedOutsideRoundedBorderBand'] for r in results),'wrongBorderPaintDelta':sum(r['changedWithWrongBorderPaintDelta'] for r in results)}
(folder/'border-pixel-verification.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({key:report[key] for key in ['changedPixels','outsideRoundedBorderBand','wrongBorderPaintDelta']}))
assert report['outsideRoundedBorderBand']==0 and report['wrongBorderPaintDelta']==0
