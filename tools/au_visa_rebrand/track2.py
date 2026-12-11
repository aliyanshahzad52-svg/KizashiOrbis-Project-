import cv2,numpy as np,json
e=cv2.imread('ref/fr/f0620.png')[540:712,108:612]
tg=cv2.cvtColor(e,cv2.COLOR_BGR2GRAY).astype(np.float32)
res=[]
def fit(g,ss,sig):
    best=(-1,)
    for sg in sig:
        tb=cv2.GaussianBlur(tg,(0,0),sg/0.57) if sg>0 else tg
        for s in ss:
            t=cv2.resize(tb,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
            r=cv2.matchTemplate(g,t,cv2.TM_CCOEFF_NORMED)
            _,mx,_,ml=cv2.minMaxLoc(r)
            if mx>best[0]: best=(mx,float(s),float(sg),ml[0]+t.shape[1]/2,ml[1]+t.shape[0]/2)
    return best
for i in range(1,629):
    f=cv2.imread('ref/fr/f%04d.png'%i)
    if i<=536:
        g=cv2.cvtColor(f[0:240],cv2.COLOR_BGR2GRAY).astype(np.float32)
    else:
        g=cv2.cvtColor(f[380:900],cv2.COLOR_BGR2GRAY).astype(np.float32)
    if g.std()<1.5: res.append([i,0,0,0,0,0]); continue
    b=fit(g,np.arange(0.48,0.70,0.01) if i<=536 else np.arange(0.9,1.1,0.01),[0,1,2,3.5,5,7,10])
    if i>536: b=(b[0],b[1],b[2],b[3],b[4]+380)
    res.append([i]+[round(float(v),3) for v in b])
json.dump(res,open('track2.json','w'))
for r in res:
    if r[1]<0.97 or r[3]>0: print(r)
