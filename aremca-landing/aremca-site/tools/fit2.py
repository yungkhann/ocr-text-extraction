import numpy as np, cv2, pickle
from pyproj import Transformer
from scipy.optimize import minimize
from topo import kz_rings
m=(cv2.imread('mask.png',0)>0).astype(np.uint8)
H,W=m.shape
up=np.zeros_like(m); up[1:]=m[:-1]
lf=np.zeros_like(m); lf[:,1:]=m[:,:-1]
edge=((m==1)&((up==0)|(lf==0))).astype(np.uint8)*255
dt=cv2.distanceTransform(255-edge,cv2.DIST_L2,5)
ring=np.array(kz_rings()[0])
t=Transformer.from_crs('EPSG:4326','EPSG:3857',always_xy=True)
x,y=map(np.array,t.transform(ring[:,0],ring[:,1]))
# outward normals (image coords: y down => use -y)
X0,Y0=x,-y
area=0.5*np.sum(X0*np.roll(Y0,-1)-np.roll(X0,-1)*Y0)
tx_=np.roll(X0,-1)-np.roll(X0,1); ty_=np.roll(Y0,-1)-np.roll(Y0,1)
nx,ny=(ty_,-tx_) if area>0 else (-ty_,tx_)
# smooth normals
k=15; ker=np.ones(k)/k
nx=np.convolve(np.r_[nx[-k:],nx,nx[:k]],ker,'same')[k:-k]; ny=np.convolve(np.r_[ny[-k:],ny,ny[:k]],ker,'same')[k:-k]
nl=np.hypot(nx,ny)+1e-12; nx/=nl; ny/=nl
sel=(ny< -0.35)|(nx< -0.35)   # facing up (north) or left (west)
print('selected',sel.sum(),'of',len(sel))
xm,ym=x.mean(),y.mean(); xs=(x-xm)[sel]; ys=(y-ym)[sel]
def tf(par,x,y):
    s,asp,tx,ty,rot=par
    c,sn=np.cos(rot),np.sin(rot)
    return (c*x-sn*y)*s*asp+tx, -(sn*x+c*y)*s+ty
def cost(par):
    X,Y=tf(par,xs,ys)
    Xi=np.clip(np.round(X),0,W-1).astype(int); Yi=np.clip(np.round(Y),0,H-1).astype(int)
    return np.mean(np.minimum(dt[Yi,Xi],30))
res,_=pickle.load(open('fit.pkl','rb'))
p=res['mercator'][1]; p0=[p[1],p[0]/p[1],p[2],p[3],p[4]]
best=None
for dx in [-6,0,6]:
  for dy in [-6,0,6]:
    q=list(p0); q[2]+=dx; q[3]+=dy
    o=minimize(cost,q,method='Nelder-Mead',options={'maxiter':8000,'xatol':1e-7,'fatol':1e-6})
    if best is None or o.fun<best.fun: best=o
print('cost',best.fun,'aspect',best.x[1],'rot deg',np.degrees(best.x[4]))
pickle.dump(dict(par=best.x,xm=xm,ym=ym),open('fit2.pkl','wb'))
# overlay
im=cv2.imread('kzsrc.jpg')
X,Y=tf(best.x,x-xm,y-ym)
pts=np.stack([X,Y],1).astype(np.int32)
cv2.polylines(im,[pts],True,(255,0,255),2)
cv2.imwrite('overlay.jpg',im)
for nm,(a,b,c,d) in {'ov_w':(0,600,700,1100),'ov_n':(1100,150,1700,500),'ov_e':(2000,500,2576,1000),'ov_s':(1100,1200,1700,1650)}.items():
    cv2.imwrite(nm+'.png',im[b:d,a:c])
