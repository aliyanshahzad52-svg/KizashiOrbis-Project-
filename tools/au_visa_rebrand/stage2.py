import sys, os, subprocess
from layers import *
SRC='/root/.claude/uploads/58419071-33a5-5774-82e8-3e5c766ce9cc/2a5c50ae-SwoyanmaharjanOfficial_ssspin.io_1796927705.mp4'
OUT=sys.argv[1]; RANGE=None
if len(sys.argv)>2: RANGE=[int(x) for x in sys.argv[2].split(',')]
LP=logo_params(); TT=json.load(open('txt_track.json'))

# new top logo (hi-res, with soft white glow for legibility on dark footage)
HI=2.0; NEWH=112.0
_c,_a=logo_rgba(int(NEWH*HI)); _C,_A=with_glow(_c,_a,pad=40,grow=11,sig=9,strength=0.7)
TOP_C=_C/np.maximum(_A[...,None],1e-4); TOP_A=_A; TOP_CX,TOP_CY=_A.shape[1]/2,_A.shape[0]/2
# end-card logo
END_H=300.0; END_CY=500.0
_c,_a=logo_rgba(int(END_H)); END_C=_c/np.maximum(_a[...,None],1e-4); END_A=_a
END_CX0,END_CY0=_a.shape[1]/2,_a.shape[0]/2
def png(p):
    im=cv2.imread(p,cv2.IMREAD_UNCHANGED).astype(np.float32)
    im=cv2.resize(im,None,fx=0.5,fy=0.5,interpolation=cv2.INTER_AREA)
    return im[...,:3]/np.maximum(im[...,3:]/255,1e-4), im[...,3]/255
CONTACT=[(png('n1.png'),747,574),(png('n2.png'),815,579),(png('addr.png'),895,585)]

def feather(m):
    return cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),1.5)

def over(out,c_pm,a):
    return c_pm+out*(1-a[...,None])

def place(col,alpha,cx,cy,s,sig,tcx,tcy):
    return warp_layer(col,alpha,cx,cy,s,sig,tcx,tcy)

def frame(i):
    F=rd(i).astype(np.float32); out=F.copy()
    # ---------------------------------------------------------------- stats
    if os.path.exists('fill/T%04d.png'%i):
        fl=cv2.imread('fill/T%04d.png'%i).astype(np.float32); m=feather(cv2.imread('fill/TM%04d.png'%i,0))
        sub=out[TY0:TY0+512,TX0:TX0+512]; out[TY0:TY0+512,TX0:TX0+512]=fl*m[...,None]+sub*(1-m[...,None])
    if 184<=i<=250:
        t=TT[str(i)]; w=t['w']
        if w<0.97:
            l2x,l2y,b2x=grpB_shift(i,TT)
            c,a=text_layer(i,'A')
            for g,(sx,sy) in (('B',(l2x,l2y)),('C',(b2x,l2y))):
                cg,ag=text_layer(i,g)
                if ag.max()==0: continue
                Ms=np.float32([[1,0,sx],[0,1,sy]])
                cg=cv2.warpAffine(cg,Ms,(W,H)); ag=cv2.warpAffine(ag,Ms,(W,H))
                c=cg+c*(1-ag[...,None]); a=ag+a*(1-ag)
            s=t['s']; M=np.float32([[s,0,t['x']-s*552],[0,s,t['y']-s*908]])
            c=cv2.warpAffine(c,M,(W,H)); a=cv2.warpAffine(a,M,(W,H))
            if t['sig']>0.3: c=cv2.GaussianBlur(c,(0,0),t['sig']); a=cv2.GaussianBlur(a,(0,0),t['sig'])
            c=c*(1-w)+255*w*a[...,None]
            out=over(out,c,a)
    # ---------------------------------------------------------------- top logo
    if 7<=i<=536 and os.path.exists('fill/L%04d.png'%i):
        fl=cv2.imread('fill/L%04d.png'%i).astype(np.float32); m=feather(cv2.imread('fill/M%04d.png'%i,0))
        B=out.copy(); sub=B[LY0:LY0+512,LX0:LX0+512]
        B[LY0:LY0+512,LX0:LX0+512]=fl*m[...,None]+sub*(1-m[...,None])
        cx,cy,s,sg=LP[i]
        oc,oa=warp_layer(OLD_C,OLD_A,cx,cy,s,sg,OCX,OCY)
        T=(oc-B*oa[...,None])[0:260]; D=(out-B)[0:260]
        den=(T*T).sum(); op=float(np.clip((D*T).sum()/den,0,1)) if den>1 else 0.0
        out=B
        if op>0.01:
            k=(s/0.57)/HI
            nc,na=warp_layer(TOP_C,TOP_A,cx,cy,k,sg*1.0,TOP_CX,TOP_CY)
            out=over(out,nc*op,na*op)
        frame.op[i]=op
    # ---------------------------------------------------------------- end card
    if i>=537:
        bgc=F[8:40,8:40].reshape(-1,3).mean(0)
        B=np.empty_like(F); B[:]=bgc
        tr=TR2.get(i)
        op=0.0
        if tr and tr[0]>0.5:
            sc,s,sg,cx,cy=tr
            oc,oa=warp_layer(OLD_C,OLD_A,cx,cy,s,sg,OCX,OCY)
            T=oc-B*oa[...,None]; D=F-B; den=(T*T).sum()
            op=float(np.clip((D*T).sum()/den,0,1)) if den>1 else 0.0
            sgn=sg
        else: sgn=0
        out=B
        if op>0.01:
            nc,na=warp_layer(END_C,END_A,360,END_CY,1.0,sgn,END_CX0,END_CY0)
            # shine sweep like the reference (frames ~580-596)
            if 578<=i<=598:
                p=(i-578)/20; x0=360-200+p*400
                yy,xx=np.mgrid[0:H,0:W]; band=np.exp(-((xx-x0)+(yy-END_CY)*0.35)**2/(2*28**2))
                nc=nc+(255*na[...,None]-nc)*(band*0.55)[...,None]
            out=over(out,nc*op,na*op)
        for (cc,ca),yc,st in CONTACT:
            p=ease((i-st)/12)
            if p<=0: continue
            h,w=ca.shape; x0=int(round(360-w/2)); y0=int(round(yc-h/2+(1-p)*16))
            sl=out[y0:y0+h,x0:x0+w]
            out[y0:y0+h,x0:x0+w]=cc*(ca*p)[...,None]+sl*(1-(ca*p)[...,None])
        frame.op[i]=op
    return np.clip(out,0,255).astype(np.uint8)
frame.op={}
TR2={r[0]:r[1:] for r in json.load(open('/tmp/claude-0/-home-user-KizashiOrbis-Project-/58419071-33a5-5774-82e8-3e5c766ce9cc/scratchpad/au/track2.json'))}

if RANGE:
    os.makedirs('prev',exist_ok=True)
    for i in RANGE: cv2.imwrite('prev/o%04d.png'%i,frame(i))
    print({k:round(v,2) for k,v in frame.op.items()})
    sys.exit()
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s','720x1280','-r','30',
    '-i','-','-i',SRC,'-map','0:v','-map','1:a','-vf','scale=1080:1920:flags=lanczos',
    '-c:v','libx264','-preset','slow','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k',
    '-movflags','+faststart','-shortest',OUT],stdin=subprocess.PIPE)
for i in range(1,629):
    ff.stdin.write(frame(i).tobytes())
    if i%50==0: print(i,flush=True)
ff.stdin.close(); ff.wait()
json.dump(frame.op,open('ops.json','w'))
