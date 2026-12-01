import numpy as np, cv2, pickle, json
from PIL import Image
from scipy import ndimage
from topo import kz_rings
src=cv2.imread('kzsrc.jpg')                      # BGR
B,G,R=[src[...,i].astype(int) for i in range(3)]
H,W=B.shape
fit=pickle.load(open('fit3.pkl','rb')); sx,sy,tx,ty=fit['p']; xm,ym=fit['xm'],fit['ym']
RE=6378137.0
def ll2img(lon,lat):
    x=RE*np.radians(lon); y=RE*np.log(np.tan(np.pi/4+np.radians(lat)/2))
    return (x-xm)*sx+tx, -(y-ym)*sy+ty
def img2ll(X,Y):
    x=(X-tx)/sx+xm; y=-(Y-ty)/sy+ym
    return np.degrees(x/RE), np.degrees(2*np.arctan(np.exp(y/RE))-np.pi/2)
# ---- logos
navy=((B>R+30)&(B>G+15)).astype(np.uint8)
n,lab,st,cen=cv2.connectedComponentsWithStats(navy,8)
logos=[i for i in range(1,n) if st[i,4]>300 and st[i,2]>=55 and st[i,3]>=55]
info=[]
for i in logos:
    x0,y0,w,h,a=st[i]; cx,cy=x0+w/2,y0+h/2
    lon,lat=img2ll(cx,cy); info.append(dict(cx=float(cx),cy=float(cy),w=int(w),h=int(h),lon=float(lon),lat=float(lat)))
    print(f'logo at px ({cx:.0f},{cy:.0f}) size {w}x{h}  ->  {lat:.3f}N {lon:.3f}E')
json.dump(info,open('logos.json','w'))
# ---- polygon interior in image space
poly=np.zeros((H,W),np.uint8)
for r in kz_rings():
    r=np.array(r); X,Y=ll2img(r[:,0],r[:,1]); cv2.fillPoly(poly,[np.stack([X,Y],1).round().astype(np.int32)],255)
inner4=cv2.erode(poly,np.ones((9,9),np.uint8))>0
inner14=cv2.erode(poly,np.ones((33,33),np.uint8))>0
shadow=((B>=G-4)&(R<175)&(R-B<45))|((R+G+B)<150)
light=(np.minimum(np.minimum(B,G),R)>238)
valid=inner4&~(shadow&~inner14)&~(light&~inner14)
# ---- remove logos by copying a nearby patch, colour-matched and feathered
clean=src.copy().astype(np.float32)
for L in info:
    cx,cy=int(L['cx']),int(L['cy']); rad=int(max(L['w'],L['h'])/2)+5; P=rad*2+24
    best=None
    for dx,dy in [(90,0),(-90,0),(0,90),(0,-90),(80,80),(-80,80),(80,-80),(-80,-80)]:
        sx_,sy_=cx+dx,cy+dy
        if not valid[sy_-P//2:sy_+P//2,sx_-P//2:sx_+P//2].all(): continue
        # similarity of ring around the hole
        ring_src=src[cy-P//2:cy+P//2,cx-P//2:cx+P//2].astype(float); cand=src[sy_-P//2:sy_+P//2,sx_-P//2:sx_+P//2].astype(float)
        yy,xx=np.mgrid[:P,:P]; rr=np.hypot(xx-P/2,yy-P/2); ringm=(rr>rad)&(rr<P/2)
        sc=np.abs(ring_src[ringm].mean(0)-cand[ringm].mean(0)).sum()+0.3*np.abs(ring_src[ringm].std(0)-cand[ringm].std(0)).sum()
        if best is None or sc<best[0]: best=(sc,cand,ring_src,ringm,rr)
    sc,cand,ring_src,ringm,rr=best
    cand=cand+(ring_src[ringm].mean(0)-cand[ringm].mean(0))
    w=np.clip((rad+8-rr)/10,0,1)[...,None]
    reg=clean[cy-P//2:cy+P//2,cx-P//2:cx+P//2]
    clean[cy-P//2:cy+P//2,cx-P//2:cx+P//2]=reg*(1-w)+cand*w
clean=clean.clip(0,255).astype(np.uint8); cv2.imwrite('kzsrc_clean.png',clean)
c0=info[0]; cy,cx=int(c0['cy']),int(c0['cx'])
cv2.imwrite('clean_check.png',np.hstack([src[cy-70:cy+70,cx-70:cx+70],clean[cy-70:cy+70,cx-70:cx+70]]))
_,(iy,ix)=ndimage.distance_transform_edt(~valid,return_indices=True)
filled=clean[iy,ix]
# ---- warp to equirectangular
PPD=120; lon0,lon1,lat0,lat1=46,88,40,56
OW,OH=(lon1-lon0)*PPD,(lat1-lat0)*PPD
lon=lon0+(np.arange(OW)+.5)/PPD; lat=lat1-(np.arange(OH)+.5)/PPD
LON,LAT=np.meshgrid(lon,lat)
MX,MY=ll2img(LON,LAT)
out=cv2.remap(filled,MX.astype(np.float32),MY.astype(np.float32),cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
blur=cv2.GaussianBlur(out,(0,0),1.6)
out=cv2.addWeighted(out,1.55,blur,-0.55,0)
# ---- mask from 10m polygon, antialiased
S=3; mk=np.zeros((OH*S,OW*S),np.uint8)
for r in kz_rings():
    r=np.array(r); px=((r[:,0]-lon0)*PPD*S); py=((lat1-r[:,1])*PPD*S)
    cv2.fillPoly(mk,[np.stack([px,py],1).round().astype(np.int32)],255,lineType=cv2.LINE_AA)
mk=cv2.resize(mk,(OW,OH),interpolation=cv2.INTER_AREA)
# kill pixels outside mask (keeps jpeg edge clean) - leave color (alpha handles it)
cv2.imwrite('kz_color.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,90,cv2.IMWRITE_JPEG_OPTIMIZE,1])
cv2.imwrite('kz_mask.png',mk,[cv2.IMWRITE_PNG_COMPRESSION,9])
prev=out.copy(); prev[mk<128]=(40,30,20); cv2.imwrite('kz_prev.jpg',cv2.resize(prev,(1680,640)))
# ---- outline rings (10m) for the globe line
json.dump([[[round(p[0],4),round(p[1],4)] for p in r] for r in kz_rings()],open('kz_rings.json','w'),separators=(',',':'))
# ---- logo sprite: average aligned crops at 4x
C=44; acc=[]
for L in info:
    cx,cy=L['cx'],L['cy']
    M=np.float32([[4,0,-(cx-C)*4],[0,4,-(cy-C)*4]])
    up=cv2.warpAffine(src,M,(C*8,C*8),flags=cv2.INTER_CUBIC).astype(float)
    acc.append(up)
up=np.mean(acc,0)
d=up[...,0]-(up[...,1]+up[...,2])/2
alpha=np.clip((d-8)/30,0,1)
alpha=cv2.GaussianBlur(alpha,(0,0),0.8)
yy,xx=np.mgrid[:C*8,:C*8]; rr=np.hypot(xx-C*4,yy-C*4); alpha[rr>C*4-2]=0
halo=cv2.GaussianBlur(cv2.dilate(alpha,np.ones((7,7))),(0,0),4)*0.3
navyc=np.array([96,36,22.])  # BGR of #1c2c6e
rgba=np.zeros((C*8,C*8,4))
a_tot=alpha+halo*(1-alpha)
col=(navyc*alpha[...,None]+np.array([255,252,245.])*(halo*(1-alpha))[...,None])/np.maximum(a_tot,1e-6)[...,None]
rgba[...,:3]=col; rgba[...,3]=a_tot*255
cv2.imwrite('logo.png',rgba.clip(0,255).astype(np.uint8))
print(out.shape)
