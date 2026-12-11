from common import *
e=rd(620)[540:730,108:612]; tg=cv2.cvtColor(e,cv2.COLOR_BGR2GRAY).astype(np.float32)
PAD=150
res={}
for rng in [(183,190),(251,259),(302,308),(355,361),(406,411)]:
  for i in range(*rng):
    f=rd(i); g=cv2.cvtColor(f[0:300],cv2.COLOR_BGR2GRAY).astype(np.float32)
    if g.std()<2: continue
    gp=cv2.copyMakeBorder(g,PAD,0,PAD,PAD,cv2.BORDER_REPLICATE)
    best=(-1,)
    for sg in [0,1.5,3,5,7,10]:
      tb=cv2.GaussianBlur(tg,(0,0),sg/0.57) if sg else tg
      for s in np.arange(0.45,0.85,0.02):
        t=cv2.resize(tb,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
        r=cv2.matchTemplate(gp,t,cv2.TM_CCOEFF_NORMED);_,mx,_,ml=cv2.minMaxLoc(r)
        if mx>best[0]: best=(mx,s,sg,ml[0]-PAD+OCX*s,ml[1]-PAD+OCY*s)
    res[i]=[round(float(x),3) for x in best]; print(i,res[i],flush=True)
json.dump(res,open('refit.json','w'))
