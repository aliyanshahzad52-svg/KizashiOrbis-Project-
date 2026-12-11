import cv2, numpy as np, json
REF='/tmp/claude-0/-home-user-KizashiOrbis-Project-/58419071-33a5-5774-82e8-3e5c766ce9cc/scratchpad/au/ref/fr/f%04d.png'
W,H=720,1280
STEADY=(360.0,91.5,0.57,0.0)
TRANS3=[(176,187,181),(246,256,250),(295,305,301),(349,358,353),(401,410,406)]
TRANS=[(a,b) for a,b,c in TRANS3]
LX0,LY0=104,0          # logo LaMa crop
TX0,TY0=96,700         # text LaMa crop
def rd(i): return cv2.imread(REF%i)

# old logo RGBA from the white end card (template crop [540:712,108:612], centre 360,626)
_e=cv2.imread(REF%620)[540:730,108:612].astype(np.float32)
_bg=255.0
OLD_A=np.clip((_bg-_e).max(2)/70.0,0,1)
OLD_C=np.where(OLD_A[...,None]>0.02,_bg-(_bg-_e)/np.maximum(OLD_A[...,None],1e-3),_bg)
OLD_C=np.clip(OLD_C,0,255)
OCX,OCY=(612-108)/2.0,(712-540)/2.0   # tracked centre (template crop was 540:712)   # centre inside template

def warp_layer(col,alpha,cx,cy,s,sig,tcx,tcy,shape=(H,W)):
    """Place layer (template centre tcx,tcy) scaled by s at (cx,cy), blur sig."""
    M=np.float32([[s,0,cx-s*tcx],[0,s,cy-s*tcy]])
    a=cv2.warpAffine(alpha.astype(np.float32),M,(shape[1],shape[0]),flags=cv2.INTER_LINEAR)
    c=cv2.warpAffine((col*alpha[...,None]).astype(np.float32),M,(shape[1],shape[0]),flags=cv2.INTER_LINEAR)
    if sig>0.3:
        k=int(sig*3)*2+1
        a=cv2.GaussianBlur(a,(k,k),sig); c=cv2.GaussianBlur(c,(k,k),sig)
    return c,a   # premultiplied colour, alpha

def logo_params():
    tr=json.load(open('/tmp/claude-0/-home-user-KizashiOrbis-Project-/58419071-33a5-5774-82e8-3e5c766ce9cc/scratchpad/au/track2.json'))
    tr={r[0]:r[1:] for r in tr}
    good={}
    for i in range(1,537):
        sc,s,sg,cx,cy=tr[i]
        if sc>0.6 and sg<=7 and abs(cx-360)<60 and s>0.47: good[i]=(cx,cy,s,sg)
    def steady(p): return abs(p[0]-360)<1.2 and abs(p[1]-91.5)<1.6 and abs(p[2]-.57)<.006
    P={}
    for i in range(1,537):
        if i<=6: P[i]=None; continue
        if i in (7,8): P[i]={7:(359.5,64.0,0.57,4.0),8:(359.5,68.0,0.57,2.5)}[i]; continue
        if i in good: P[i]=good[i]; continue
        prv=max([k for k in good if k<i],default=None); nxt=min([k for k in good if k>i],default=None)
        if not any(a<=i<=b for a,b in TRANS): P[i]=STEADY
        else:
            pk=[c for a,b,c in TRANS3 if a<=i<=b][0]
            k=prv if i<=pk else nxt
            cx,cy,s,sg=good[k]; P[i]=(cx,cy,s,max(sg,8.0))
    CURVE={-4:(347.0,-80.0,0.69,10.0),-3:(346.0,-50.0,0.67,9.0),-2:(344.8,-22.1,0.65,7.0),-1:(341.8,4.2,0.63,5.0),
           0:(337.7,41.5,0.61,4.0),1:(340.7,69.7,0.59,2.0),2:(348.7,78.7,0.59,1.5)}
    for k0,lo in [(187,183),(256,252),(305,302),(358,355)]:
        for i in range(lo,k0+3): P[i]=CURVE[i-k0]
    return P
