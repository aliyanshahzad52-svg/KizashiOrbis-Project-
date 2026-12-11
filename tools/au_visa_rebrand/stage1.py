import sys,os
from common import *
import onnxruntime as ort
sess=ort.InferenceSession('/tmp/claude-0/-home-user-KizashiOrbis-Project-/58419071-33a5-5774-82e8-3e5c766ce9cc/scratchpad/models/lama_fp32.onnx')
def lama(img,mask):
    x=img[...,::-1].transpose(2,0,1)[None].astype(np.float32)/255
    y=sess.run(None,{'image':x,'mask':mask[None,None].astype(np.float32)})[0][0].transpose(1,2,0)[...,::-1]
    return np.clip(y,0,255).astype(np.uint8)
os.makedirs('fill',exist_ok=True)
which=sys.argv[1]
if which=='logo':
    P=logo_params(); json.dump({k:v for k,v in P.items()},open('logo_params.json','w'))
    for i in range(7,537):
        out='fill/L%04d.png'%i
        if os.path.exists(out) or P[i] is None: continue
        f=rd(i)
        if f[0:200].std()<2: continue
        cx,cy,s,sg=P[i]
        _,a=warp_layer(OLD_C,OLD_A,cx,cy,s,sg,OCX,OCY)
        m=(a>0.01).astype(np.uint8); m=cv2.dilate(m,np.ones((13,13),np.uint8))
        crop=f[LY0:LY0+512,LX0:LX0+512]; mc=m[LY0:LY0+512,LX0:LX0+512]
        if mc.sum()==0: continue
        cv2.imwrite(out,lama(crop,mc)); cv2.imwrite('fill/M%04d.png'%i,mc*255)
        print(i,flush=True)
if which=='text':
    from layers import grpB_shift
    tt=json.load(open('txt_track.json'))
    f240=rd(240).astype(int)
    wt=(f240.min(2)>200).astype(np.uint8)
    mA=np.zeros((H,W),np.uint8); mB=mA.copy(); mC=mA.copy()
    mA[846:907,130:556]|=wt[846:907,130:556]; mA[913:958,366:552]=1
    mB[967:1027,130:556]|=wt[967:1027,130:556]
    mC[1031:1074,356:552]=1
    k=np.ones((9,9),np.uint8); mA,mB,mC=[cv2.dilate(m,k) for m in (mA,mB,mC)]
    for i in range(184,251):
        t=tt[str(i)]
        if t['w']>0.97: continue
        dx,dy,s,sg=t['x']-552,t['y']-908,t['s'],t['sig']
        l2x,l2y,b2x=grpB_shift(i,tt)
        sh=lambda m,x,y: cv2.warpAffine(m.astype(np.float32),np.float32([[1,0,x],[0,1,y]]),(W,H))
        m=np.maximum.reduce([mA.astype(np.float32),sh(mB,l2x,l2y),sh(mC,b2x,l2y)])
        M=np.float32([[s,0,552+dx-s*552],[0,s,908+dy-s*908]])
        mm=cv2.warpAffine(m,M,(W,H))
        if sg>0: mm=cv2.GaussianBlur(mm,(0,0),sg)
        mm=(mm>0.02).astype(np.uint8)
        f=rd(i); crop=f[TY0:TY0+512,TX0:TX0+512]; mc=mm[TY0:TY0+512,TX0:TX0+512]
        cv2.imwrite('fill/T%04d.png'%i,lama(crop,mc)); cv2.imwrite('fill/TM%04d.png'%i,mc*255)
        print(i,flush=True)
