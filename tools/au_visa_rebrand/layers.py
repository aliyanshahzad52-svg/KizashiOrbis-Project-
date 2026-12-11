from common import *
from PIL import Image, ImageDraw, ImageFont, ImageFilter
BEBAS='bebas.ttf'; OSW='oswald500.ttf'
BOX=(10,79,158)     # OrbisNexa royal blue (RGB)
L1=('75% PROCESSED IN',72.9,548,902)
L2a=('90%',71.5); L2b=(' FINALISED',71.5); L2=('90% FINALISED',71.5,548,1022)
B1=('47 DAYS OR LESS',41.4,548,915,955,6)
B2=('WITHIN 3 MONTHS',36.5,549,1034,1071,6.5)
Q=['PAKISTAN  ·  OUTSIDE AUSTRALIA  ·  HIGHER EDUCATION (SUBCLASS 500)',
   'Home Affairs FOI data, Jul 2024 – Sep 2025, via Tern (Dec 2026)',
   'Past processing times, not a guaranteed decision date']
QS=15.5; QY=[1096,1116,1136]

def _txt(text,size,anchor_xy,font=BEBAS,fill=255,stroke=0.6):
    im=Image.new('L',(W,H),0); d=ImageDraw.Draw(im)
    f=ImageFont.truetype(font,round(size*4)/4)
    d.text(anchor_xy,text,font=f,fill=fill,anchor='rs',stroke_width=0)
    a=np.array(im).astype(np.float32)/255
    if stroke>0:  # slight embolden to match the reference weight
        a=np.maximum(a,cv2.dilate(a,np.ones((2,2),np.uint8))*0.55)
    return a

def tw(text,size,font=BEBAS):
    f=ImageFont.truetype(font,round(size*4)/4); b=f.getbbox(text); return b[2]-b[0]

# static masks
A_L1=_txt(*L1[:1],L1[1],(L1[2],L1[3]))
x90=L2[2]-tw('90% FINALISED',L2[1])
A_L2=_txt('90% FINALISED',L2[1],(L2[2],L2[3]))
split_x=x90+tw('90%',L2[1])+4
A_L2a=A_L2.copy(); A_L2a[:,int(split_x):]=0
A_L2b=A_L2-A_L2a
def box(spec):
    t,sz,r,y0,y1,pad=spec
    w=tw(t,sz); l=r-w-2*pad
    ta=_txt(t,sz,(r-pad,y1-6),stroke=0.3)
    return l,r,y0,y1,ta
BX1=box(B1); BX2=box(B2)
A_Q=[]
for t,y in zip(Q,QY):
    A_Q.append(_txt(t,QS,(548,y),font=OSW,stroke=0))

def ease(x): x=min(max(x,0),1); return 1-(1-x)**3
def interp(tab,i):
    ks=sorted(tab)
    if i<=ks[0]: return tab[ks[0]]
    if i>=ks[-1]: return tab[ks[-1]]
    for a,b in zip(ks,ks[1:]):
        if a<=i<=b: return tab[a]+(tab[b]-tab[a])*(i-a)/(b-a)
P1={194:0.0,195:.08,196:.53,197:.69,198:.79,199:.84,200:.88,201:.92,202:.94,203:.96,204:.97,205:.98,206:.99,207:1.0}
O90={198:0,199:.1,200:.3,201:.45,202:.58,203:.68,204:.76,205:.82,206:.87,207:.91,208:.94,209:.97,210:1}
S90={198:6,199:5,200:3.5,201:2.5,202:1.5,203:.8,204:.3,205:0}
OFI={201:0,202:.1,203:.25,204:.43,205:.55,206:.67,207:.75,208:.81,209:.86,210:.9,211:.95,212:1}
SFI={201:6,202:4,203:3,204:2,205:1.3,206:.7,207:.3,208:0}

def blur(a,s):
    if s<0.3: return a
    return cv2.GaussianBlur(a,(0,0),s)

def box_layer(bx,i,start):
    """bar grows in height over start-5..start-1, then width per P1 from start."""
    l,r,y0,y1,ta=bx
    col=np.zeros((H,W,3),np.float32); a=np.zeros((H,W),np.float32)
    k=i-start+194
    if i<start-5: return col,a
    if i<start:
        hf=min(1,(i-(start-5)+1)/4); cy=(y0+y1)/2; hh=(y1-y0)*hf/2
        a[int(cy-hh):int(cy+hh),int(l):int(l)+5]=1
        col[a>0]=BOX[::-1]; return col,a
    p=interp(P1,k); xr=l+max(5,(r-l)*p)
    a[y0:y1,int(l):int(np.ceil(xr))]=1
    a[y0:y1,int(xr)]=xr-int(xr)
    col[...]=np.array(BOX[::-1],np.float32)
    t=ta.copy(); t[:,int(np.ceil(xr)):]=0
    col=col*(1-t[...,None])+255*t[...,None]
    return col*a[...,None],a

def text_layer(i,grp="ABC"):
    """Settled-coordinate premultiplied BGR + alpha for stats frame i."""
    cols=[];als=[]
    # white lines with soft shadow
    wa=np.zeros((H,W),np.float32)
    if i>=184 and 'A' in grp:
        a1=A_L1.copy()
        wa=np.maximum(wa,a1)
    if 'B' in grp:
        o=interp(O90,i); wa=np.maximum(wa,blur(A_L2a,interp(S90,i))*o)
        o=interp(OFI,i); wa=np.maximum(wa,blur(A_L2b,interp(SFI,i))*o)
    qa=np.zeros((H,W),np.float32)
    qo=ease((i-224)/12); qdy=(1-qo)*6
    if qo>0 and 'A' in grp:
        for aq in A_Q:
            M=np.float32([[1,0,0],[0,1,qdy]]); qa=np.maximum(qa,cv2.warpAffine(aq,M,(W,H))*qo)
    c1,b1=box_layer(BX1,i,194); c2,b2=box_layer(BX2,i,211)
    if 'A' not in grp: c1=c1*0; b1=b1*0
    if 'C' not in grp: c2=c2*0; b2=b2*0
    # shadow from everything
    allA=np.maximum.reduce([wa,qa,b1,b2])
    sh=cv2.warpAffine(allA,np.float32([[1,0,1.5],[0,1,2]]),(W,H)); sh=cv2.GaussianBlur(sh,(0,0),2.5)*0.5
    out_c=np.zeros((H,W,3),np.float32); out_a=sh.copy()    # shadow (black)
    def over(c,a):
        nonlocal out_c,out_a
        out_c=c+out_c*(1-a[...,None]); out_a=a+out_a*(1-a)
    over(c1,b1); over(c2,b2)
    wq=np.maximum(wa,qa)
    # chroma glitch on line 1 during entry
    cw=np.repeat(wq[...,None]*255,3,2)
    if 184<=i<=193 and 'A' in grp:
        r=(194-i)*0.5
        sh_r=cv2.warpAffine(A_L1,np.float32([[1,0,r],[0,1,0]]),(W,H))
        sh_b=cv2.warpAffine(A_L1,np.float32([[1,0,-r],[0,1,0]]),(W,H))
        cw[...,2]=np.maximum(cw[...,2],sh_r*255); cw[...,0]=np.maximum(cw[...,0],sh_b*255)
        wq=np.maximum.reduce([wq,sh_r*0.5,sh_b*0.5])
    over(cw,wq)
    return out_c,out_a

# ---------------------------------------------------------------- logo
_lg=cv2.imread('/home/user/KizashiOrbis-Project-/promo/assets/logo.png',cv2.IMREAD_UNCHANGED).astype(np.float32)
LG_C=_lg[...,:3]; LG_A=_lg[...,3]/255
def logo_rgba(height):
    s=height/LG_A.shape[0]
    c=cv2.resize(LG_C*LG_A[...,None],None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
    a=cv2.resize(LG_A,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
    return c,a
def with_glow(c,a,pad,grow,sig,strength):
    h,w=a.shape
    C=np.zeros((h+2*pad,w+2*pad,3),np.float32); A=np.zeros((h+2*pad,w+2*pad),np.float32)
    C[pad:pad+h,pad:pad+w]=c; A[pad:pad+h,pad:pad+w]=a
    g=cv2.GaussianBlur(cv2.dilate(A,np.ones((grow,grow),np.uint8)),(0,0),sig)*strength
    g=np.minimum(g,1)
    outA=A+g*(1-A); outC=C+255*g[...,None]*(1-A[...,None])
    return outC,outA

L2DX={198:-34,200:-34,202:-32,204:-31,206:-31,208:-30,210:-29,212:-26,214:-20,216:-11,218:-7,220:-5,222:-3,224:-2,226:-1,230:-1,232:0}
L2DY={198:12,200:12,202:9,204:4,206:3,208:2,210:1,212:0}
B2DX={212:-28,213:-28,214:-25,216:-13,218:-8,220:-5,222:-4,224:-2,226:-2,228:-1,230:-1,232:0}
def grpB_shift(i,tt):
    """offset of the L2/B2 group relative to the block transform (settled coords)."""
    t=tt[str(i)]; bx,by=t['x']-552,t['y']-908
    if i>=232 or i<198: return 0.0,0.0,0.0
    l2=(interp(L2DX,i)-bx, interp(L2DY,i)-by)
    b2=(interp(B2DX,i)-bx, interp(L2DY,i)-by)
    return l2[0],l2[1],b2[0]
