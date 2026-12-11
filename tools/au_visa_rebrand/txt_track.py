# Track the stats text block (translation, scale, blur) on frames 183-253 and
# estimate the flash whitening; then build per-frame removal masks.
import cv2, numpy as np, json
R='../au/ref/fr/f%04d.png'
ref=cv2.imread(R%240)
t0=cv2.cvtColor(ref[845:908,300:552],cv2.COLOR_BGR2GRAY).astype(np.float32)
base_mean=float(cv2.imread(R%240)[300:1280].mean())
out={}
for i in range(183,254):
    f=cv2.imread(R%i)
    g=cv2.cvtColor(f[740:1020,120:720],cv2.COLOR_BGR2GRAY).astype(np.float32)
    best=(-1,)
    if g.std()>2:
        for sg in [0,1.5,3,5,8,12]:
            tb=cv2.GaussianBlur(t0,(0,0),sg) if sg else t0
            for s in np.arange(0.95,1.08,0.01):
                tt=cv2.resize(tb,None,fx=s,fy=s)
                r=cv2.matchTemplate(g,tt,cv2.TM_CCOEFF_NORMED);_,mx,_,ml=cv2.minMaxLoc(r)
                if mx>best[0]: best=(mx,float(s),sg,ml[0]+120+tt.shape[1],ml[1]+740+tt.shape[0])
    w=float(np.clip((f[300:1280].mean()-base_mean)/(255-base_mean),0,1))
    out[i]=dict(score=best[0],s=best[1] if len(best)>1 else 1,sig=best[2] if len(best)>1 else 0,
                x=best[3] if len(best)>1 else 552,y=best[4] if len(best)>1 else 908,w=w)
    print(i,{k:round(v,3) for k,v in out[i].items()})
json.dump(out,open('txt_track.json','w'))
