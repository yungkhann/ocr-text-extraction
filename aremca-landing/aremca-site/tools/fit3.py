import numpy as np, cv2, pickle
from PIL import Image
from pyproj import Transformer
from scipy.optimize import minimize
from topo import kz_rings
a=np.asarray(Image.open('kzsrc.jpg')).astype(int)
r,g,b=a[...,0],a[...,1],a[...,2]
mx,mn=a.max(2),a.min(2)
light=(mn>205)&((mx-mn)<30)
shadow=(b>=g-4)&(r<175)&(r-b<45)
navy=(b>r+30)&(b>g+15)
top=(~light)&(~shadow)|navy
top[:15,:]=0;top[-15:,:]=0;top[:,:15]=0;top[:,-15:]=0
top=cv2.morphologyEx(top.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
n,lab,st,_=cv2.connectedComponentsWithStats(top,8); k=1+np.argmax(st[1:,4]); m=(lab==k).astype(np.uint8)
cnts,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
fm=np.zeros_like(m); cv2.drawContours(fm,cnts,-1,1,-1); cv2.imwrite('mask2.png',fm*255)
edge=np.zeros_like(m); cv2.drawContours(edge,cnts,-1,255,1)
dt=cv2.distanceTransform(255-edge,cv2.DIST_L2,5)
H,W=m.shape
ring=np.array(kz_rings()[0])
t=Transformer.from_crs('EPSG:4326','EPSG:3857',always_xy=True)
x,y=map(np.array,t.transform(ring[:,0],ring[:,1])); xm,ym=x.mean(),y.mean(); x-=xm; y-=ym
def tf(p,x,y):
    sx,sy,tx,ty=p; return x*sx+tx, -y*sy+ty
def cost(p):
    X,Y=tf(p,x,y); Xi=np.clip(np.round(X),0,W-1).astype(int); Yi=np.clip(np.round(Y),0,H-1).astype(int)
    return np.mean(np.minimum(dt[Yi,Xi],25)**2)
old=pickle.load(open('fit2.pkl','rb'))['par']; s,asp,tx,ty,_=old
best=None
for f in [0.97,0.99,1.0]:
  for dx in [-8,0,8]:
    for dy in [-8,0,8]:
      o=minimize(cost,[s*asp*f,s*f,tx+dx,ty+dy],method='Nelder-Mead',options={'maxiter':6000,'xatol':1e-8,'fatol':1e-6})
      if best is None or o.fun<best.fun: best=o
X,Y=tf(best.x,x,y); Xi=np.clip(np.round(X),0,W-1).astype(int); Yi=np.clip(np.round(Y),0,H-1).astype(int)
d=dt[Yi,Xi]; print('rms',np.sqrt(best.fun),'median',np.median(d),'p90',np.percentile(d,90),'sx/sy',best.x[0]/best.x[1])
pickle.dump(dict(p=best.x,xm=xm,ym=ym),open('fit3.pkl','wb'))
im=cv2.imread('kzsrc.jpg'); cv2.polylines(im,[np.stack([X,Y],1).astype(np.int32)],True,(255,0,255),2)
crops=[(0,600,700,1100),(1100,150,1700,500),(2000,500,2576,1000),(1100,1200,1700,1650)]
tiles=[cv2.resize(im[b_:d_,a_:c_],(576,int((d_-b_)*576/(c_-a_)))) for a_,b_,c_,d_ in crops]
hh=max(x_.shape[0] for x_ in tiles); tiles=[cv2.copyMakeBorder(x_,0,hh-x_.shape[0],0,4,cv2.BORDER_CONSTANT) for x_ in tiles]
cv2.imwrite('ov_grid2.png',np.vstack([np.hstack(tiles[:2]),np.hstack(tiles[2:])]))
