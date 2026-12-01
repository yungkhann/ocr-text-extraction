import numpy as np, cv2
from pyproj import Transformer
from scipy.optimize import minimize
from topo import kz_rings
m=cv2.imread('mask.png',0)>0
cnts,_=cv2.findContours(m.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
edge=np.zeros(m.shape,np.uint8); cv2.drawContours(edge,cnts,-1,255,1)
dt=cv2.distanceTransform(255-edge,cv2.DIST_L2,5)
H,W=m.shape
ring=np.array(kz_rings()[0])[::3]
projs={'platecarree':'EPSG:4326','mercator':'EPSG:3857',
 'lcc_45_50':'+proj=lcc +lat_1=45 +lat_2=51 +lat_0=48 +lon_0=67','lcc_kz':'+proj=lcc +lat_1=45 +lat_2=51 +lat_0=48 +lon_0=68',
 'albers':'+proj=aea +lat_1=45 +lat_2=51 +lat_0=48 +lon_0=67','utm42':'EPSG:32642','utm43':'EPSG:32643','laea':'+proj=laea +lat_0=48 +lon_0=67',
 'lcc_kz_3857?':'EPSG:2502'}
def prep(p):
    if p=='EPSG:4326': return ring[:,0].copy(), ring[:,1].copy()
    t=Transformer.from_crs('EPSG:4326',p,always_xy=True); x,y=t.transform(ring[:,0],ring[:,1]); return np.array(x),np.array(y)
# only use points on west/north-facing edges (shadow free): approximate by using all, robust loss
def cost(par,x,y):
    sx,sy,tx,ty,rot=par
    c,s=np.cos(rot),np.sin(rot)
    X=(c*x - s*y)*sx+tx; Y=-(s*x + c*y)*sy+ty
    Xi=np.clip(X,0,W-1).astype(int); Yi=np.clip(Y,0,H-1).astype(int)
    d=dt[Yi,Xi]
    return np.mean(np.minimum(d,40)**1)
res={}
for name,p in projs.items():
    try: x,y=prep(p)
    except Exception as e: print(name,e); continue
    xm,ym=x.mean(),y.mean(); x=x-xm; y=y-ym
    sx=2540/(x.max()-x.min()); sy=1390/(y.max()-y.min())
    best=None
    for r0 in [0]:
        p0=[sx,sy,1290,910,r0]
        o=minimize(cost,p0,args=(x,y),method='Nelder-Mead',options={'maxiter':6000,'xatol':1e-6,'fatol':1e-5})
        o=minimize(cost,o.x,args=(x,y),method='Nelder-Mead',options={'maxiter':6000})
        if best is None or o.fun<best.fun: best=o
    res[name]=(best.fun,best.x,xm,ym)
    print(f'{name:14s} cost={best.fun:.2f} sx/sy={best.x[0]/best.x[1]:.3f} rot={np.degrees(best.x[4]):.2f}')
import pickle; pickle.dump((res,projs),open('fit.pkl','wb'))
