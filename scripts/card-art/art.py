# Card art for the scorekeeper's "Look up a card": art.py icon|color|face,... threads WxHxSamples outdir
from scenes import *
import kit
P={ # sky top, horizon, floor, rim light, enamel
'red':('#5e0612','#f0482e','#8f1420','#ff8a5a','#e01f2d'),'orange':('#7a2405','#ff9a2e','#a5400d','#ffc04a','#f07a12'),'gold':('#5a2a04','#ffc53d','#94590c','#fff0a0','#f2b01e'),
'green':('#04351f','#3fcf7f','#0d6b3c','#b6ffb0','#1ea85b'),'sky':('#0a4f86','#8fe0ff','#1f86b8','#d8f7ff','#1ba3e0'),'blue':('#07143f','#3f7bff','#12307f','#7ad0ff','#2a5bd7'),
'purple':('#22084d','#9a4be8','#45158a','#ff9af0','#7b3fc9'),'pink':('#4a062c','#ff6fa8','#96164f','#ffd0a0','#e0358b'),'ink':('#07080d','#4a5468','#15181f','#9fc4ff','#2b303c')}
SUIT={'♠':'#15171d','♣':'#15171d','♥':'#e01f3a','♦':'#e01f3a'}
def mix(a,b,t):
    q=lambda h:[int(h[i:i+2],16) for i in(1,3,5)]
    return '#'+''.join('%02x'%round(x*(1-t)+y*t) for x,y in zip(q(a),q(b)))
def white():return mat('#fdf8ee',.3,coat=.6)
def enamel(c):return mat(c,.22,coat=1)
def suitpts(s):
    if s=='♥':return [heart()]
    if s=='♦':return [[(0,1.05),(.75,0),(0,-1.05),(-.75,0)]]
    stem=[(-.12,-.2),(.12,-.2),(.2,-.75),(.42,-1.0),(-.42,-1.0),(-.2,-.75)]
    if s=='♠':return [[(x*.92,-y*.85+.1) for x,y in heart()][::-1],stem]
    r=lambda cx,cy:[(cx+.42*math.cos(R(a)),cy+.42*math.sin(R(a))) for a in range(0,360,10)]
    return [r(0,.48),r(-.43,-.18),r(.43,-.18),r(0,0),stem]
def suit(s,size,loc,m=None,d=.12,rot=(90,0,0)):
    m=m or enamel(SUIT[s]);return [shape(p,d,m,(loc[0],loc[1]-.002*i,loc[2]),rot,.03*size,size) for i,p in enumerate(suitpts(s))]
OKC=set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz+−-×÷½$?!–±")
def face3(f,size,loc,m,d=.09,edge=None,b=.035):
    """The card's own number or letters, solid, with its suit after it. Marks the font lacks are left to the frame."""
    if f=='QU':f='Qu'
    s=f[-1] if f and f[-1] in SUIT else '';t=f[:-1] if s else f
    if s and not t:suit(s,size*.62,(loc[0],loc[1]+.03,loc[2]),white(),d*1.2);suit(s,size*.52,(loc[0],loc[1]-.04,loc[2]),None,d*1.6);return True
    if not t or any(c not in OKC for c in t):return False
    n=len(t)+(1.0 if s else 0);k=size*(1 if n<2 else .86 if n<3 else .66 if n<4 else .52);x=loc[0]-(.36*k if s else 0)
    text(t,k*1.4,d,m,(x,loc[1],loc[2]),(90,0,0),b)
    if edge:text(t,k*1.4,d*.6,edge,(x,loc[1]+d*1.2,loc[2]),(90,0,0),b*(2.3 if '8' in t or t=='3' else 3.2))
    if s:
        suit(s,k*.44,(x+k*(.36+.36*len(t)),loc[1]+.02,loc[2]),white(),.1)
        suit(s,k*.36,(x+k*(.36+.36*len(t)),loc[1]-.03,loc[2]),None,.12)
    return True
def rr(w,h,r,n=8):
    p=[]
    for cx,cy,a0 in ((w-r,h-r,0),(-w+r,h-r,90),(-w+r,-h+r,180),(w-r,-h+r,270)):
        for j in range(n+1):a=R(a0+90*j/n);p.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    return p
def empty(loc,rot=(0,0,0),s=1):
    e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);e.location=loc;e.rotation_euler=[R(a) for a in rot];e.scale=(s,s,s) if isinstance(s,(int,float)) else s;return e
def into(e,fn):
    a=set(bpy.data.objects);fn();
    for o in set(bpy.data.objects)-a:
        if not o.parent:o.parent=e
def card3(loc,rot,col,f='',s=1,back=False):
    e=empty(loc,rot,s)
    def b():
        shape(rr(.62,.88,.1),.03,GOLD(),bevel=.018);shape(rr(.57,.83,.08),.05,enamel(col),bevel=.012)
        if back:
            shape(rr(.4,.64,.05),.06,mat('#f6d98a',.3,1),bevel=.008);shape(rr(.36,.6,.05),.068,enamel(col),bevel=.006)
            shape([(0,.38),(.24,0),(0,-.38),(-.24,0)],.08,GOLD(),bevel=.012);shape([(0,.2),(.13,0),(0,-.2),(-.13,0)],.1,enamel(col),bevel=.008)
        else:shape(rr(.47,.73,.06),.064,white(),bevel=.006)
        if f:face3(f,.72 if back else .8,(0,-.06,0),enamel(col) if not back else white(),.05,b=.024)
    into(e,b);return e
def stage(c,kind='floor',amp=0):
    t,b,g,rim,_=P[c];world(t,b,.8)
    if kind=='floor':ground(mat(g,.22,coat=.7,bump=.04),0,0)
    if kind=='snow':ground(mat('#e8f4ff',.6,sss=.4,bump=.5,bscale=30),0,.5,1.0)
    if kind=='grass':
        ground(mat('#2f7a2a',.85,bump=.8,bscale=20,col2='#6aa53a'),-.03,.1);gm=[mat(x,.7,sss=.2) for x in ('#4c9a30','#377a24','#7dbb45')]
        for _ in range(420):
            x,y=random.uniform(-2.6,2.6),random.uniform(-1.9,4);h=random.uniform(.1,.3);l=random.uniform(-.09,.09);tube([(x,y,-.03),(x+l*.4,y,h*.6),(x+l,y,h)],.014,random.choice(gm),[1,.7,.05])
        for x,y,s in ((-3.4,8,1.5),(2.8,9,1.8),(.2,11,2)):ell((x,y,1),(s*1.3,s,s),mat('#4f9a3c',.9,bump=1,bscale=3))
    if kind=='sea':ground(mat('#0b6f9e',.08,coat=1,bump=.35,bscale=3,trans=.15),.12,.5,.7)
    if kind=='sand':ground(mat('#d9a55a',.9,bump=.7,bscale=26,col2='#e8bd78'),0,.35,1.4)
    if kind=='dirt':ground(mat('#6b3c1a',.9,bump=.9,bscale=14,col2='#8f5a25'),0,.14)
    if kind=='wood':ground(mat('#8a4d22',.3,coat=.7,bump=.25,bscale=5,col2='#a8652f',cscale=3),0,0)
    if kind=='cloud':
        ground(mat(g,.3,coat=.4),-.1,0);cl=mat(mix(P[c][1],'#ffffff',.55),.9,sss=.6,bump=.3,bscale=5)
        for _ in range(48):ell((random.uniform(-2.4,2.4),random.uniform(.2,2.4),random.uniform(-.05,.4)),random.uniform(.22,.5),cl,seg=24)
    if kind=='road':
        ground(mat('#4c9a30',.9,bump=.8,bscale=20),-.02,.1);box((0,6,0),(3.4,30,.06),mat('#33363d',.7,bump=.5,bscale=40),bevel=0)
        for y in range(-3,14,2):box((0,y,.035),(.12,1,.01),mat('#ffe9a0',.6),bevel=0)
        for x,y,s in ((-3.4,8,1.5),(3.2,9,1.8)):ell((x,y,.6),(s*1.3,s,s),mat('#4f9a3c',.9,bump=1,bscale=3))
    if kind not in('grass','road','sea'):bokeh([P[c][3],P[c][1],'#ffffff'],44,e=6)
    light((-3,-4.4,5),560,2,'#fff6ea',(0,0,1.8));light((3,2.5,3.5),700,2,rim,(0,0,1.8));light((-3,3,2.4),420,2,P[c][1],(0,0,1.8));light((-1.4,-8,3.2),150,3.5,'#ffffff',(0,0,1.8))
    camera()
def coinpile(n=26,m=None):
    m=m or GOLD()
    for i in range(n):
        x=random.uniform(-1.7,1.7);y=random.uniform(.1,1.7);r=random.uniform(.22,.3);rot=(random.uniform(-28,28),random.uniform(-28,28),0);l=(x,y,.05+random.random()*.24);cyl(l,r,.07,m,rot,.018);tor(l,r*.93,.03,m,rot)
def sparks(n=6,col='#fff3c4',e=3.5,r=1.3):
    m=mat(col,.3,emit=e)
    for i in range(n):
        a=2*math.pi*(i+.3)/n;s=random.uniform(.08,.17);shape([(math.cos(R(90+45*j))*(s if j%2==0 else s*.22),math.sin(R(90+45*j))*(s if j%2==0 else s*.22)) for j in range(8)],.01,m,(r*.92*math.cos(a),-.6,1.9+r*math.sin(a)*.95),bevel=.004)
def star(n,r1,r2,ph=90):return [((r1 if i%2==0 else r2)*math.cos(R(ph+180*i/n)),(r1 if i%2==0 else r2)*math.sin(R(ph+180*i/n))) for i in range(2*n)]
def arc(r,a0,a1,m,t=.1,c=(0,0,1.9),y=0,head=True,ts=1):
    pts=[(c[0]+r*math.cos(R(a0+(a1-a0)*i/16)),c[1]+y,c[2]+r*math.sin(R(a0+(a1-a0)*i/16))) for i in range(17)];tube(pts,t,m)
    if head:
        sg=1 if a1>a0 else -1;a=a1;d=Vector((-math.sin(R(a))*sg,0,math.cos(R(a))*sg));p=Vector(pts[-1])+d*t*1.2
        o=cone(tuple(p),t*2.6,0,t*4.2,m,bevel=.02);o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
def poly3(pts,faces,m,loc,s=1,rot=(0,0,0),flat=True,bevel=.012):
    me=bpy.data.meshes.new('p');me.from_pydata([(a*s,b*s,c*s) for a,b,c in pts],[],faces);o=bpy.data.objects.new('p',me);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=[R(a) for a in rot];o.data.materials.append(m)
    bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT')
    if bevel:x=o.modifiers.new('b','BEVEL');x.width=bevel;x.segments=2
    return o
def gem3(c,loc,s=1,rot=(12,0,14)):
    n=10;m=mat(c,.03,trans=.55,ior=1.7,coat=1,emit=.1);T=[(.55*math.cos(2*math.pi*i/n),.55*math.sin(2*math.pi*i/n),.42) for i in range(n)];M=[(math.cos(2*math.pi*(i+.5)/n),math.sin(2*math.pi*(i+.5)/n),.08) for i in range(n)];B=[(.5*math.cos(2*math.pi*i/n),.5*math.sin(2*math.pi*i/n),-.5) for i in range(n)]
    v=T+M+B+[(0,0,-1.05)];f=[tuple(range(n))]
    for i in range(n):
        j=(i+1)%n;f+=[(i,j,n+i),(j,n+j,n+i),(n+i,n+j,2*n+j),(n+i,2*n+j,2*n+i),(2*n+i,2*n+j,3*n)]
    return poly3(v,f,m,loc,s,rot)
def crown3(loc,s,jew,rot=(8,0,0)):
    e=empty(loc,rot,s);G=GOLD()
    def b():
        n=8;me=[];pr=[]
        N=96;vs=[];fs=[]
        for i in range(N):
            a=2*math.pi*i/N;t=abs(((i/N*n)%1)*2-1);h=.35+.62*(t**1.4)
            for r,z in ((.8,0),(.8+.17*h,h),(.75+.17*h,h),(.74,0)):vs.append((r*math.cos(a),r*math.sin(a),z))
        for i in range(N):
            j=(i+1)%N
            for k in range(4):fs.append((i*4+k,j*4+k,j*4+(k+1)%4,i*4+(k+1)%4))
        m=bpy.data.meshes.new('c');m.from_pydata(vs,[],fs);o=bpy.data.objects.new('c',m);bpy.context.collection.objects.link(o);fin(o,G)
        tor((0,0,.02),.8,.07,G);tor((0,0,.24),.83,.035,G);lathe([(0,.62),(.4,.56),(.66,.36),(.73,.0)],mat(jew,.75,sheen=1,bump=.2,bscale=30))
        jm=mat(jew,.05,coat=1,trans=.3,emit=.15);wh=mat('#fff8ec',.15,coat=1)
        for i in range(n):
            a=2*math.pi*i/n;ell((.97*math.cos(a),.97*math.sin(a),1.03),.085,wh,seg=24);a2=a+math.pi/n;ell((.85*math.cos(a2),.85*math.sin(a2),.13),(.08,.08,.09),jm,seg=24)
            ell((.85*math.cos(a),.85*math.sin(a),.13),.045,wh,seg=16)
    into(e,b);return e
def eyes(x,y,z,s=1):
    for k in(1,-1):
        ell((k*x,y,z),(.115*s,.07*s,.14*s),mat('#1c0f0a',.05,coat=1));ell((k*x-.035*s,y-.07*s,z+.06*s),.032*s,mat('#ffffff',.1,emit=2));ell((k*x+.03*s,y-.065*s,z-.05*s),.016*s,mat('#ffffff',.1,emit=1))
def wings(z=2.2,x0=.72,k=1):
    fe=mat('#fff4ea',.45,sss=.2,coat=.15);fg=mat('#ffe3b0',.45,sss=.2);lf=[(.16*math.sin(R(a))*(1.0-.28*math.cos(R(a))),.5*math.cos(R(a))) for a in range(0,360,10)]
    for s in(1,-1):
        for row,(n,L,y) in enumerate(((7,1.15,.42),(6,.85,.33),(5,.55,.24))):
            for i in range(n):
                a=66-i*19+row*5;LL=k*L*(1-.075*i);d=Vector((math.cos(R(a))*s,0,math.sin(R(a))));c=Vector((s*(x0+.03*i),y+i*.014,z-i*.1))+d*LL*.5
                o=shape(lf,.012,fg if row==1 else fe,tuple(c),(90,s*(90-a),0),.022);o.scale=(1.0-.04*i,LL,1)
# ---------------- the pictures. c = color name, f = the mark on the card
def number(c,f):
    stage(c);
    warm=c in('gold','orange')
    if not face3(f,1.55,(0,0,1.85),enamel('#0f9a4c' if f[0]=='+' else '#d3122c') if warm else GOLD(),.18,GOLD() if warm else enamel(P[c][4])):shape(star(5,1.0,.45),.2,GOLD(),(0,0,1.85),bevel=.09);shape(star(5,1.12,.52),.12,enamel('#ffffff'),(0,.2,1.85),bevel=.08)
    coinpile(16);sparks(5)
def zero(c,f):
    stage(c);face3(f,1.6,(0,0,1.85),white(),.2,enamel(P[c][4]));G=GOLD()
    for i,(rx,rz) in enumerate(((68,20),(68,-20))):tor((0,0,1.85),1.32,.035,G,(rx,0,0)).rotation_euler=(R(rx),R(rz),0)
    for a in(20,150):ell((1.3*math.cos(R(a)),-.4,1.85+.5*math.sin(R(a))),.09,G)
def bolt(c,f):
    storm_like(c);face3('7',1.35,(-.12,0,1.75),enamel('#ff2b36'),.2,GOLD());b=mat('#ffd21c',.25,emit=1.8);Z=[(.12,1.0),(-.42,.02),(-.06,.06),(-.3,-.95),(.44,.24),(.1,.2),(.46,1.0)];shape(Z,.1,b,(.75,-.5,2.05),bevel=.05,scale=.85)
def storm_like(c):
    stage(c);cd=mat('#4a4456',.95,sss=.3,bump=.5,bscale=4)
    for _ in range(46):ell((random.uniform(-2.4,2.4),random.uniform(1.6,3.4),random.uniform(3.0,3.9)),random.uniform(.3,.6),cd,seg=24)
def clover(c,f):
    stage(c,'grass');g=enamel('#21b04f')
    for i in range(4):
        a=45+90*i;o=puff(heart(),.16,g,(.52*math.cos(R(a)),.1,2.0+.52*math.sin(R(a))),.46);o.rotation_euler=(0,R(90-a),0)
    tube([(0,.1,2.0),(.05,.1,1.4),(.25,.1,.9),(.2,.1,.2)],.06,g);face3('13',.95,(0,-.32,1.95),GOLD(),.1,enamel('#0b5a2a'))
    coinpile(14)
def plus(c,f):
    stage(c);card3((-.28,.35,1.75),(0,-10,8),P[c][4],s=1.12,back=True);q=GOLD();g=enamel('#2fd06b' if c!='green' else '#ffffff')
    if f and f not in'+' and face3(f,1.05,(.28,-.35,1.75),g if f[0]=='+' else white(),.15,q):
        if f[0]!='+':
            for r in(0,90):box((-.72,-.55-.0004*r,2.62),(.52,.16,.17),g,(0,r,0),.05)
    else:
        for r in(0,90):box((.2,-.4-.0004*r,1.8),(1.35,.32,.42),g,(0,r,0),.09);
        for r in(0,90):box((.2,-.28-.0004*r,1.8),(1.55,.2,.6),q,(0,r,0),.09)
    sparks(5)
def fan(c,f):
    stage(c);n=3 if f in('3','7','QU','−1') else 4
    fs=[f]*n
    if c=='purple' and f=='4':fs=list('1234')
    if c=='purple' and f=='3':fs=list('123')
    if f=='K':fs=['10','J','Q','K']
    if f=='3+2':fs=['9♠','9♥','9♦','4♣'];
    if f=='S':fs=['4','11','23','38']
    if f=='7':fs=['7♠','7♥','7♦'] if c=='green' else ['7♠','7♥','2']
    if f=='9':fs=['9♠','9♥','9♦','9♣']
    if f=='▬':fs=['']*4
    if f=='A':fs=['A♠','A♥','A♦','A♣']
    cols=['#d92d3a','#2a5bd7','#1f9d57','#f2b21c'] if f=='▬' else [P[c][4]]*4;n=len(fs)
    for i in range(n):
        a=(i-(n-1)/2)*(27 if n==3 else 21);r=2.05;card3((r*math.sin(R(a)),.35-.13*i,-.1+r*math.cos(R(a))),(0,a,0),cols[i],fs[i],.86)
    sparks(4)
def swap(c,f):
    stage(c);a=GOLD();b=enamel(P[c][4]);arc(1.05,20,165,a,.13);arc(1.05,200,345,b,.13)
    if len(f)<3 and f not in'⇄⇅±':card3((0,.1,1.9),(0,0,0),P[c][4],f,.78)
    else:card3((-.24,.2,1.95),(0,-14,6),'#d92d3a','',.62,True);card3((.24,-.05,1.85),(0,14,-6),'#2a5bd7','',.62,True)
def hand(c,f):
    stage(c);g=mat('#fffaf2',.55,sss=.3,coat=.15);card3((.08,.16,2.52),(0,8,0),P[c][4],f,.88)
    ell((0,-.12,1.05),(.52,.26,.5),g)
    for i,(x,L) in enumerate(((-.42,.62),(-.14,.72),(.15,.7),(.42,.58))):tube([(x*.9,-.1,1.2),(x*1.05,-.42,1.45),(x*1.08,-.44,1.45+L*.45),(x*1.02,-.24,1.45+L*.75)],.135,g,[1,1,1,.85]);ell((x*1.02,-.25,1.45+L*.74),.125,g)
    tube([(-.42,-.1,1.0),(-.8,-.2,1.2),(-.9,-.25,1.5),(-.78,-.22,1.72)],.15,g,[1,1,1,.8]);ell((-.78,-.22,1.71),.125,g)
    cyl((0,-.08,.45),.42,.55,g,bevel=.1);tor((0,-.08,.62),.45,.08,enamel(P[c][4]));tor((0,-.08,.2),.47,.09,GOLD())
def burst(c,f):
    stage(c)
    for i,(r1,r2,m,y) in enumerate(((1.38,.92,mat('#c4171e',.4,coat=.5),.5),(1.16,.76,mat('#ff7a12',.4,coat=.5),.34),(.95,.62,mat('#ffd42a',.35,coat=.6),.18))):shape(star(12,r1,r2,90+7*i),.06,m,(0,y,1.85),bevel=.04)
    if not face3(f,1.0,(0,-.1,1.85),white(),.14,enamel('#7d0a12')):
        for r in(45,-45):box((0,-.12-.0007*r,1.85),(1.2,.2,.3),enamel('#c4171e'),(0,r,0),.07)
    ms=[mat(x,.35,emit=.4) for x in('#ff7a12','#ffd42a','#c4171e')]
    for _ in range(34):
        a=random.uniform(0,6.28);r=random.uniform(1.15,1.9);poly3([(0,0,.6),(.5,0,-.3),(-.4,.4,-.3),(-.2,-.5,-.3)],[(0,1,2),(0,2,3),(0,3,1),(1,3,2)],random.choice(ms),(r*math.cos(a),random.uniform(-.8,.5),1.85+r*math.sin(a)),random.uniform(.05,.13),(random.uniform(0,360),)*3,bevel=0)
def half(c,f):
    stage(c);G=GOLD();z=[(0,1),(.12,.6),(-.12,.2),(.12,-.2),(-.12,-.6),(0,-1)]
    for s in(1,-1):
        arcp=[(s*math.cos(R(a)),math.sin(R(a))) for a in(range(-80,81,8))];p=(z+arcp) ;e=empty((s*.24,.25,1.85),(0,s*9,0),1.12);into(e,lambda:(shape(p,.16,G,bevel=.035),shape([(x*.8+s*.05,y*.8) for x,y in p],.21,enamel(P[c][4]),bevel=.02)))
    face3(f,1.0,(0,-.35,1.85),white(),.13,enamel('#3a0508'));sparks(5)
def snow(c,f):freeze()
def heart_(c,f):
    stage(c,'cloud');puff(heart(),.5,mat('#ff1f55' if c!='green' else '#17b85a',.06,coat=1,trans=.35,sss=.3,ior=1.6),(0,0,1.95),1.0);tube([(x*1.03,0,z*1.03) for x,z in heart()],.075,GOLD(),cyclic=True).location=(0,.02,1.95)
    if f!='♥':face3(f,.8,(0,-.56,1.98),white(),.06)
    wings();sparks(5)
def double(c,f):
    if c=='gold':times2();return
    stage(c);face3(f,1.5,(0,0,1.95),GOLD(),.18,enamel(P[c][4]));coinpile();sparks(5)
def skip(c,f):
    stage(c);w=white();e=enamel('#e01f2d' if c!='red' else '#ffffff');tor((0,0,1.9),.92,.2,e,(90,0,0));box((0,0,1.9),(1.85,.3,.34),e,(0,45,0),.1);tor((0,.0,1.9),1.14,.04,GOLD(),(90,0,0));
    if f not in'⊘':card3((.72,-.62,1.18),(0,10,0),P[c][4],f,.62)
    card3((-.2,.6,1.9),(0,-12,0),P[c][4],'',.9,True)
    sparks(4)
def drawtwo(c,f):
    stage(c)
    if c=='blue' and f=='2':
        gem3('#2a7bff',(-.5,.1,1.95),.72,(14,-12,10));gem3('#2a7bff',(.55,-.2,1.55),.72,(14,14,40));sparks(5);return
    card3((-.42,.35,1.95),(0,-12,6),P[c][4],'',1.12,True);card3((.36,-.1,1.65),(0,10,-6),P[c][4],f if f!='!' else '?',1.12);sparks(5)
def wheel(c,f):
    stage(c,'cloud' if c!='ink' else 'floor');cs=['#d92d3a','#f2b21c','#1f9d57','#2a5bd7'];C=(0,0,1.9)
    for i in range(8):
        w=[(0,0)]+[(math.cos(R(a)),math.sin(R(a))) for a in range(45*i+2,45*i+44,4)];shape([(x*1.0+.02*math.cos(R(45*i+22)),y*1.0+.02*math.sin(R(45*i+22))) for x,y in w],.14,enamel(cs[i%4]),C,bevel=.03)
    tor(C,1.12,.1,GOLD(),(90,0,0))
    for i in range(16):ell((1.12*math.cos(R(22.5*i)),-.1,1.9+1.12*math.sin(R(22.5*i))),.05,mat('#fff6d8',.2,emit=1.2),seg=16)
    cyl((0,-.1,1.9),.46,.2,GOLD(),(90,0,0),.04);cyl((0,-.16,1.9),.38,.2,white(),(90,0,0),.03)
    if not face3(f,.52,(0,-.3,1.9),enamel('#23262d'),.04,b=.016):shape(star(5,.3,.13),.08,GOLD(),(0,-.3,1.9),bevel=.02)
    sparks(6,r=1.45)
def wheelfour(c,f):
    stage(c)
    for i,(k,a) in enumerate((('#d92d3a',-33),('#f2b21c',-11),('#1f9d57',11),('#2a5bd7',33))):card3((1.7*math.sin(R(a)),.4-.13*i,.3+1.7*math.cos(R(a))),(0,a,0),k,'',1.0,True)
    face3('+4',1.1,(0,-.75,1.75),white(),.14,enamel('#23262d'));sparks(5)
def mask(c,f):
    if f=='Q♠':return skull(c,f)
    stage(c)
    if c=='pink':# the robber: a hooded pawn on a sandy hex
        ground(mat('#e2b265',.9,bump=.6,bscale=20),.13,.1);d=mat('#30323b',.45,coat=.5);lathe([(0,0),(.75,0),(.78,.12),(.55,.25),(.42,.7),(.36,1.15),(.3,1.3),(0,1.35)],d,(0,0,.1));ell((0,0,1.8),.52,d);puff([(x*1.0,z*.55) for x,z in [(math.cos(R(a)),math.sin(R(a))) for a in range(0,360,8)]],.12,white(),(0,-.45,1.88),.42);
        for s in(1,-1):ell((s*.17,-.58,1.88),(.08,.04,.09),mat('#111217',.1,coat=1))
        tor((0,0,1.35),.36,.07,enamel('#d92d3a'));o=ell((.85,-.1,.55),(.42,.36,.45),mat('#a8793c',.8,bump=.7,bscale=20));tor((.85,-.1,.95),.14,.05,GOLD());text('$',.42,.02,GOLD(),(.85,-.46,.55),(90,0,0),.01);return
    M=[(-1.1,.32),(-.55,.42),(0,.2),(.55,.42),(1.1,.32),(1.0,-.18),(.62,-.5),(.25,-.36),(0,-.08),(-.25,-.36),(-.62,-.5),(-1.0,-.18)]
    def sm(p,k=6):
        n=len(p);o=[]
        for i in range(n):
            a,b,c_,d=[Vector((*p[(i+j)%n],0)) for j in(-1,0,1,2)]
            for t in range(k):
                t/=k;v=.5*((2*b)+(c_-a)*t+(2*a-5*b+4*c_-d)*t*t+(3*b-a-3*c_+d)*t**3);o.append((v.x,v.y))
        return o
    oval=lambda s:[(s*.5+.24*math.cos(R(a)),.03+.13*math.sin(R(a))+.05*math.cos(R(a))*s) for a in range(0,360,12)]
    shape(sm(M)[::-1],.07,white() if c!='red' else enamel('#ffffff'),(0,0,1.85),bevel=.04,scale=1.12,holes=(oval(1),oval(-1)));shape([(x*1.07,y*1.1) for x,y in sm(M)[::-1]],.03,GOLD(),(0,.09,1.85),bevel=.03,scale=1.12,holes=(oval(1),oval(-1)))
    for s in(1,-1):tube([(s*.57+.28*math.cos(R(a)),-.06,1.885+.16*math.sin(R(a))+.05*math.cos(R(a))*s) for a in range(0,360,20)],.022,GOLD(),cyclic=True)
    fc=[enamel(P[c][4]),mat(P[c][1],.5),GOLD()];lf=[(.11*math.sin(R(a)),.5*math.cos(R(a))) for a in range(0,360,12)]
    for i in range(9):
        a=(i-4)*13;d=Vector((math.sin(R(a)),0,math.cos(R(a))));L=.95-.05*abs(i-4);o=shape(lf,.012,fc[i%3],tuple(Vector((0,.14+.01*i,2.05))+d*L*.75),(90,a,0),.02);o.scale=(1.2,L,1)
    gem3(P[c][4] if c!='ink' else '#e01f2d',(0,-.12,2.18),.15,(80,0,0));sparks(4)
def shield(c,f):
    stage(c);S=[(0,1.05),(.45,.92),(.95,.85),(.93,.1),(.72,-.55),(0,-1.2),(-.72,-.55),(-.93,.1),(-.95,.85),(-.45,.92)];
    shape(S[::-1],.14,mat('#dfe6f0',.2,1),(0,.12,1.9),bevel=.08,scale=1.12);shape(S[::-1],.2,GOLD(),(0,.05,1.9),bevel=.05,scale=.98);shape(S[::-1],.24,enamel(P[c][4]),(0,0,1.9),bevel=.04,scale=.85)
    if not face3(f,.95,(0,-.22,1.95),GOLD(),.07):
        for r in(0,90):box((0,-.2,1.95),(1.0,.12,.22),GOLD(),(0,r,0),.04)
    for x,z in((-.8,2.62),(.8,2.62),(0,.78)):ell((x,-.12,z),.075,mat('#dfe6f0',.2,1))
    sparks(4)
def eye(c,f):
    stage(c);card3((-.15,.5,1.8),(0,-7,0),P[c][4] if c!='ink' else '#7b3fc9',f,1.2);G=GOLD()
    tor((.5,-.5,1.5),.6,.085,G,(90,0,0));cyl((.5,-.5,1.5),.57,.05,mat('#ffffff',.0,trans=1,ior=1.12),(90,0,0),.02);d=Vector((.62,0,-.78)).normalized();a=Vector((.5,-.5,1.5))+d*.68;o=cyl(tuple(a+d*.42),.085,.8,mat('#5a2c12',.3,coat=1),bevel=.04);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();o=cyl(tuple(a+d*.03),.1,.12,G);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();sparks(4)
def versus(c,f):
    stage(c)
    if c=='orange':
        def tr():
            for s,k in((-1,'#d92d3a'),(1,'#2a5bd7')):
                X=s*.55
                for i in range(13):box((X,i*.36-2,.06),(.78,.16,.07),mat('#6b3c1a',.8),bevel=.02)
                for x in(-.26,.26):box((X+x,.2,.15),(.07,4.4,.1),mat('#c9d2de',.2,1),bevel=.01)
                for y in(-1.0,.35):
                    box((X,y,.66),(.74,1.2,.74),enamel(k),bevel=.1);box((X,y,1.06),(.82,1.28,.12),GOLD(),bevel=.04)
                    for q in(-.32,0,.32):box((X,y+q,.75),(.77,.2,.26),mat('#fff2b8',.2,emit=1),bevel=.03)
                    for q in(-.35,.35):
                        for w in(-.3,.3):cyl((X+w,y+q,.27),.15,.08,mat('#2b303c',.4,.6),(0,90,0),.02)
                box((X,-1.62,.75),(.5,.04,.26),mat('#fff2b8',.2,emit=1),bevel=.02)
        into(empty((0,1.0,.85),(26,0,-32),.92),tr);sparks(4);return
    b=mat('#ffd21c',.25,emit=1.8);Z=[(.12,1.0),(-.42,.02),(-.06,.06),(-.3,-.95),(.44,.24),(.1,.2),(.46,1.0)];l,r=(f,f) if len(f)==1 and f not in'!=' else ('','')
    if f=='K':l,r='K♠','K♥'
    if f=='8':l,r='8','8'
    if c=='sky' and f=='2':l,r='1','2'
    card3((-.76,.2,1.85),(0,-13,14),'#d92d3a',l,1.0,not l);card3((.76,.2,1.85),(0,13,-14),'#2a5bd7',r,1.0,not r);shape(Z,.12,b,(.02,-.4,1.85),bevel=.04,scale=.95);sparks(4)
def lock(c,f):
    stage(c);G=GOLD();box((0,0,1.45),(1.5,.6,1.25),G,bevel=.16);tube([(-.48,0,1.9),(-.48,0,2.55),(-.3,0,2.88),(0,0,3.0),(.3,0,2.88),(.48,0,2.55),(.48,0,1.9)],.13,mat('#e6ebf2',.15,1));cyl((0,-.3,1.55),.34,.06,enamel(P[c][4]),(90,0,0));cyl((0,-.34,1.6),.12,.06,mat('#14161c',.4),(90,0,0));box((0,-.34,1.42),(.1,.06,.3),mat('#14161c',.4),bevel=.02)
    for x in(-.6,.6):
        for z in(.98,1.92):ell((x,-.3,z),.07,mat('#fff1c0',.2,1))
    sparks(5)
def blade(m1,G,jew):
    shape([(-.14,0),(.14,0),(.14,1.75),(0,2.1),(-.14,1.75)],.03,m1,(0,0,0),bevel=.045);shape([(-.03,.1),(.03,.1),(.03,1.6),(-.03,1.6)],.12,mat('#9fb0c6',.25,1),(0,0,0),bevel=.01)
    tube([(-.62,0,.08),(-.4,0,-.06),(0,0,-.02),(.4,0,-.06),(.62,0,.08)],.085,G);ell((-.62,0,.1),.11,G);ell((.62,0,.1),.11,G);cyl((0,0,-.36),.075,.55,mat('#6b1d14',.6,bump=.4));
    for z in(-.2,-.32,-.44,-.56):tor((0,0,z),.08,.018,G)
    ell((0,0,-.72),.14,G);ell((0,-.1,-.02),.1,mat(jew,.05,coat=1,emit=.2))
def sword(c,f):
    stage(c);s=f if f in SUIT else ''
    e=empty((-.42,.35,.98),(0,28,0),1.12) if f!='♞' else empty((-.42,-.45,.9),(0,-20,0),.8);into(e,lambda:blade(mat('#eef3fa',.12,1),GOLD(),P[c][4] if c!='ink' else '#e01f2d'))
    if s:(suit(s,.8,(.05,-.3,1.8),mat('#20242e',.12,coat=1),.2),suit(s,.92,(.05,-.12,1.8),GOLD(),.12),face3(f[:-1],.7,(.05,-.62,1.78),GOLD(),.06))
    elif f=='♞':
        K=[(-.6,-1.05),(.6,-1.05),(.6,-.84),(.45,-.74),(.5,-.3),(.55,.1),(.46,.5),(.24,.82),(.06,.94),(.04,1.16),(-.12,.94),(-.3,.8),(-.5,.5),(-.84,.12),(-.88,-.06),(-.74,-.2),(-.56,-.13),(-.4,-.02),(-.12,.02),(-.1,-.12),(-.32,-.42),(-.44,-.74),(-.6,-.84)]
        n=len(K);S=[]
        for i in range(n):
            p,q,u,v=[Vector((*K[(i+j)%n],0)) for j in(-1,0,1,2)]
            for t in(0,.25,.5,.75):w=.5*((2*q)+(u-p)*t+(2*p-5*q+4*u-v)*t*t+(3*q-p-3*u+v)*t**3);S.append((w.x,w.y))
        sv=mat('#eef2f8',.25,.7,coat=.8);puff(S[::-1],.34,sv,(.2,.2,1.95),1.05,(-.1,0));shape(S[::-1],.1,GOLD(),(.2,.3,1.95),bevel=.1,scale=1.06);ell((-.1,-.27,2.5),(.085,.06,.1),mat('#14161c',.05,coat=1));ell((-.13,-.325,2.53),.024,mat('#ffffff',.1,emit=2));ell((-.6,-.02,2.0),(.035,.03,.03),mat('#14161c',.3))
        for q in range(6):o=ell((.74-.075*q-.0*q,.0,1.72+.235*q),(.2,.17,.17),mat('#2a5bd7',.45,coat=.5),(0,-20,0))
        lathe([(0,0),(.78,0),(.8,.1),(.66,.2),(.6,.3),(0,.3)],GOLD(),(.2,.2,.7));tube([(-.62,-.02,2.12),(-.28,-.15,2.22),(-.1,-.15,2.6),(.1,-.1,2.9)],.03,enamel('#c4122f'))
    else:face3(f,1.3,(.05,-.3,1.75),white(),.14,GOLD())
    sparks(5)
def crown(c,f):
    stage(c);j='#c4122f' if c!='red' else '#2a5bd7'
    if f in('N','') or f not in('',) and not face3(f,1.2,(0,0,1.35),GOLD() if c not in('gold',) else enamel('#c4122f'),.17,enamel(P[c][4]) if c!='gold' else GOLD()):crown3((0,.1,1.35),1.1,j,(14,0,0))
    elif f=='N':crown3((0,.1,1.35),1.1,j,(14,0,0))
    else:crown3((0,.05,2.18),.62,j,(12,0,0))
    sparks(5);coinpile(20)
def gem(c,f):
    stage(c);s=f[-1] if f and f[-1] in SUIT else ''
    if s=='♦':
        shape([(0,1.2),(.85,0),(0,-1.2),(-.85,0)],.16,GOLD(),(0,.14,1.9),bevel=.1);poly3([(0,0,1.12),(.78,0,0),(0,0,-1.12),(-.78,0,0),(0,-.42,.5),(.35,-.42,0),(0,-.42,-.5),(-.35,-.42,0),],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7),(0,3,2,1)],mat('#ff1f45',.04,trans=.4,coat=1,ior=1.7,emit=.1),(0,0,1.9));face3(f[:-1],.62,(0,-.5,1.9),white(),.04,b=.02)
    else:
        gem3({'pink':'#ff2f92','blue':'#2a7bff','sky':'#35c4ff','purple':'#9a3dff','green':'#1fd06a','gold':'#ffb51e'}[c],(0,.1,2.3),.82)
        if f not in'◆':face3(f,.75,(0,-.9,1.05),GOLD(),.09,enamel(P[c][4]))
    for i in range(14):gem3(random.choice(['#ff2f92','#2a7bff','#1fd06a','#ffb51e']),(random.uniform(-1.6,1.6),random.uniform(.2,1.5),.14),random.uniform(.12,.22),(random.uniform(0,60),random.uniform(0,60),0))
    sparks(6)
def flag(c,f):
    stage(c,'snow' if c=='sky' else 'grass');cyl((-.78,0,1.6),.05,3.0,GOLD());ell((-.78,0,3.12),.11,GOLD());N=40;vs=[];fs=[]
    for i in range(N+1):
        x=1.75*i/N;y=.13*math.sin(i*.33)*min(1,i/10)
        for j in range(21):vs.append((x,y,1.15*(j/20-.5)-.06*math.sin(i*.2)*i/N))
    for i in range(N):
        for j in range(20):a=i*21+j;fs.append((a,a+21,a+22,a+1))
    me=bpy.data.meshes.new('f');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('f',me);bpy.context.collection.objects.link(o);o.location=(-.74,0,2.4);fin(o,mat(P[c][4] if c!='green' else '#e0312d',.6,sheen=.6));o.modifiers.new('s','SOLIDIFY').thickness=.03
    face3(f,.72,(.12,-.22,2.4),white(),.03,b=.018)
def swords(c,f):
    stage(c,'wood' if c=='red' else 'floor')
    for s in(1,-1):e=empty((s*-.62,-.1*s,1.05),(0,s*33,0),1.0);into(e,lambda:blade(mat('#eef3fa',.12,1),GOLD(),'#e01f2d' if s>0 else '#2a5bd7'))
    if f in('J','3'):face3(f,1.05,(0,-.5,2.0),white(),.12,GOLD())
    else:# a tricorn hat over the crossing
        h=mat('#23252f',.6,sheen=.5);H=[(-1.0,.1),(-.8,.42),(-.45,.5),(-.25,.78),(0,.86),(.25,.78),(.45,.5),(.8,.42),(1.0,.1),(.6,-.1),(0,-.18),(-.6,-.1)]
        puff(H[::-1],.26,h,(0,-.4,2.4),.95,(0,.2));tube([(x*.95,-.46,2.4+y*.95) for x,y in H],.035,GOLD(),cyclic=True);w=white();k=mat('#101118',.4);ell((0,-.7,2.72),(.17,.08,.16),w);box((0,-.7,2.56),(.18,.1,.12),w,bevel=.03)
        for q in(1,-1):ell((q*.065,-.78,2.72),(.045,.03,.05),k)
    sparks(4)
def head(kind,c):
    """A furry animal head and shoulders."""
    stage(c,'dirt');o1,w,dk={'tiger':('#f08a1c','#fff3e2','#1f1712'),'cat':('#8b8f9c','#ffffff','#3a3d48'),'cow':('#fdf6ea','#f7b8a8','#2a2320')}[kind];Mo,Mw,Md=mat(o1,.8),mat(w,.8),mat(dk,.8);F=lambda o,h,n=5000,L=.07:fur(o,h,n,L)
    F(ell((0,.15,.7),(.75,.5,.8),Mo),Mo,8000);F(ell((0,-.1,1.85),(.82,.62,.7),Mo),Mo,11000)
    F(ell((0,-.28,.62),(.46,.3,.55),Mw),Mw,4000,.06)
    for s in(1,-1):
        F(ell((s*.7,-.3,.95),(.2,.24,.42),Mo,(28,0,s*-14)),Mo,3000);F(ell((s*.66,-.56,1.22),(.23,.2,.22),Mo),Mo,2500);F(ell((s*.4,-.4,.14),(.3,.36,.18),Mo),Mo,2500)
        for q in(-1,0,1):cone((s*.66+q*.11,-.78,1.3),.035,.0,.15,white(),(60,0,0))
        for q in range(2):tube([(s*.9,-.2,.95-q*.2),(s*.78,-.5,.98-q*.2),(s*.6,-.56,.95-q*.2)],.04,Md,[1,.9,.1])
        F(ell((s*.3,-.55,1.62),(.3,.25,.23),Mw),Mw,3500)
        if kind=='tiger':F(ell((s*.62,.0,2.45),(.24,.14,.24),Mo),Mo,2500);ell((s*.62,-.12,2.45),(.13,.06,.14),Mw)
        for q in range(3):
            if kind=='tiger':tube([(s*.8,-.35+q*.02,1.95-q*.2),(s*.62,-.58,1.92-q*.18),(s*.5,-.66,1.88-q*.15)],.055,Md,[1,.9,.1])
    if kind=='tiger':
        for x in(-.18,0,.18):tube([(x*1.2,-.45,2.5),(x,-.6,2.32),(x*.8,-.68,2.12)],.05,Md,[1,.9,.1])
    ell((0,-.8,1.72),(.12,.07,.08),mat('#c4405a' if kind=='tiger' else '#160b08',.15,coat=1));eyes(.3,-.66,1.98,1.05)
def claws(c,f):
    head('tiger',c);r=enamel('#c4122f');lathe([(0,.42),(.35,.38),(.55,.2),(.66,0)],r,(0,.0,2.42));o=tor((0,-.02,2.42),.62,.1,r);
    for s in(1,-1):tor((s*.74,-.25,1.62),.12,.03,GOLD(),(90,0,0))
def fish(c,f):
    if f=='S':
        stage(c,'wood');cyl((0,.1,.2),1.35,.12,mat('#15171d',.2,coat=1),bevel=.05);m=mat('#ff7a4a',.25,coat=1,sss=.4);w=mat('#ffd9c4',.3,coat=.8)
        for i in range(3):
            e=empty((-.55+i*.55,.05-.14*i,1.05+.05*i),(20,24,-14),1.05);into(e,lambda:(box((0,0,0),(.75,.26,1.35),m,bevel=.11),[box((0,-.125,-.5+.25*j),(.72,.02,.045),w,(0,18,0),.01) for j in range(5)]))
        lf=mat('#3fae3a',.5,sss=.3)
        for x in(-1,1.0):ell((x,.3,.55),(.35,.1,.4),lf,(0,x*30,0))
        return
    stage(c,'sea');t=mat('#19b58a',.2,.35,coat=1,bump=.5,bscale=16,col2='#2fd3c0');tube([(-.55,.1,-.2),(-.6,.1,.6),(-.15,.1,1.15),(.25,.1,1.75),(.05,.1,2.3)],.36,t,[1.35,1.2,.95,.65,.32])
    for s in(1,-1):
        o=puff([(0,0),(.35,.12),(.8,.62),(1.0,1.0),(.62,.86),(.3,.8),(.05,.4)],.1,mat('#27d8b0',.2,.2,coat=1,trans=.2),(.05,.05,2.2),1.0,(.45,.5));o.scale.x=s
        for k in range(4):tube([(.05,-.02,2.28),(.05+s*(.3+.12*k),-.09,2.65+.05*k),(.05+s*(.4+.16*k),-.05,2.95+.03*k)],.016,GOLD())
    w=mat('#eafaff',.2,trans=.4,coat=1)
    for _ in range(70):a=random.uniform(0,6.28);r=random.uniform(.5,1.4);ell((-.5+r*math.cos(a)*.9,.1+r*.4*math.sin(a),.2+random.random()*1.1*(1.5-r)),random.uniform(.03,.1),w,seg=16)
    for i in range(3):o=ell((.9+.3*i,-.5,.35+.1*(i%2)),.12,mat('#fff4ec',.1,coat=1))
def skull(c,f):
    if f=='Q♠':
        stage(c);suit('♠',1.05,(0,0,1.75),mat('#191c25',.1,coat=1),.22);suit('♠',1.17,(0,.16,1.75),GOLD(),.12);text('Q',1.0,.07,GOLD(),(0,-.4,1.78),(90,0,0),.03);crown3((0,.0,2.62),.55,'#5b2fd0',(8,0,0));sparks(5);return
    if f=='A':
        stage(c,'wood')
        for i,q in enumerate(('K','8','A')):card3((-.72+.66*i,.4-.35*i,2.5-.52*i),(0,-6+6*i,0),'#c4122f' if q=='A' else '#4a5468',q,.86)
        arc(1.0,75,10,enamel('#e01f2d'),.07,c=(.05,-.1,2.0));return
    stage(c);b=mat('#f2ead8',.5,sss=.3,bump=.15,bscale=6);k=mat('#0c0c11',.6)
    ell((0,.05,1.9),(.78,.72,.72),b);box((0,-.2,1.28),(.78,.6,.5),b,bevel=.16);ell((.42,-.32,1.58),(.26,.24,.2),b);ell((-.42,-.32,1.58),(.26,.24,.2),b)
    for s in(1,-1):ell((s*.29,-.6,1.88),(.2,.14,.22),k);ell((s*.29,-.72,1.86),.05,mat('#ff3b30',.2,emit=7))
    shape([(0,.16),(.1,-.08),(-.1,-.08)],.1,k,(0,-.7,1.6),bevel=.02)
    for i in range(5):box((-.28+.14*i,-.5,1.15),(.115,.1,.24),mat('#fffaf0',.25,coat=.6),bevel=.03)
    crown3((0,.02,2.38),.72,'#c4122f' if f!='Q♠' else '#5b2fd0',(6,6,0))
    if f!='SK':face3(f,.55,(0,-.95,.72),GOLD(),.06,enamel('#0f1015'))
    else:
        for s in(1,-1):
            tube([(-1.1*s,.3,.47),(1.1*s,.35,1.13)],.1,b);[ell((q*s*1.13+k*.05*q,.3,(.8+q*.34)+k*.085),.13,b) for q in(1,-1) for k in(1,-1)]
    sparks(3)
def chest(c,f):
    stage(c,'sand' if c=='gold' else 'wood');w=mat('#8a4a1f',.45,coat=.4,bump=.5,bscale=6,col2='#6b3514');G=GOLD();box((0,.2,.62),(2.0,1.1,1.0),w,bevel=.06)
    for x in(-.92,0,.92):box((x,.2,.63),(.16,1.16,1.06),G,bevel=.03)
    box((0,.2,1.12),(2.08,1.16,.1),G,bevel=.03);e=empty((0,.75,1.15),(-62,0,0));
    def lid():
        o=cyl((0,-.55,0),.56,2.0,w,(0,90,0),.03)
        for x in(-.92,0,.92):cyl((x,-.55,0),.6,.16,G,(0,90,0),.03)
    into(e,lid);box((0,-.4,.98),(.34,.1,.4),G,bevel=.05);cyl((0,-.46,1.0),.07,.05,mat('#111111',.5),(90,0,0))
    for i in range(60):
        x=random.uniform(-.85,.85);y=random.uniform(-.2,.6);l=(x,y,1.2+.35*(1-abs(x))*random.random());rot=(random.uniform(-50,50),random.uniform(-50,50),0);cyl(l,.17,.05,G,rot,.012)
    for k,x in(('#ff1f45',-.45),('#1fd06a',.1),('#2a7bff',.55)):gem3(k,(x,-.1,1.62),.2,(20,20*x,0))
    if f in('3','6'):card3((-.3,.1,2.2),(0,-12,0),P[c][4],'',.8,True);card3((.35,.0,2.15),(0,12,0),P[c][4],f,.8)
    elif f=='A♥':
        for i,q in enumerate(('A♥','K♣','Q♦','J♠')):card3((-.72+.48*i,.15-.08*i,2.15),(0,-15+10*i,0),'#c4122f',q,.6)
    point((0,-.2,1.9),40,'#ffd35a',.2);sparks(5)
def kraken(c,f):
    stage(c,'sea');m=mat('#8a35d8',.25,coat=1,sss=.3,bump=.15,bscale=8);s_=mat('#f0b8ff',.4,coat=.5);ell((0,.3,1.75),(.78,.66,.95),m);eyes(.3,-.32,1.55,1.5)
    for i,(x,h,b) in enumerate(((-1.35,2.3,-.35),(-.95,1.3,.5),(-.45,.75,-.4),(.45,.8,.4),(.98,1.4,-.5),(1.35,2.5,.35))):
        p=[(x*.45,0,.3),(x*.9,-.35,.25+h*.25),(x*1.05,-.4,.2+h*.6),(x*1.0,-.35,.2+h*.9),(x*1.0+b*.6,-.35,.2+h*1.02),(x+b*.75,-.4,h*.95),(x+b*.45,-.42,h*.86)];tube(p,.2,m,[1.2,1.1,.9,.7,.5,.35,.12])
        for q in range(4):t=.3+q*.16;ell((x*1.03,-.56,.25+h*t),.06-.007*q,s_,seg=16)
def whale(c,f):
    stage(c,'sea');w=mat('#f4f8fc',.35,coat=.6,sss=.2);b=mat('#c9d8e6',.4,coat=.5);e=empty((0,.2,1.45),(0,-26,0),1.0)
    def q():
        ell((-.15,0,0),(1.15,.62,.62),w);ell((-.3,-.03,-.16),(.98,.58,.5),b);tube([(.6,0,.05),(1.05,0,.2),(1.3,0,.5),(1.35,0,.75)],.36,w,[1,.7,.4,.25])
        for s in(1,-1):ell((1.35+.0,s*.3,.85),(.2,.4,.07),w,(s*-18,0,0));ell((1.38+s*.26,0,.86),(.34,.14,.07),w,(0,s*-28,0))
        ell((-.35,-.62,-.32),(.35,.08,.17),w,(0,30,0));ell((-.8,-.5,.02),.06,mat('#111111',.05,coat=1));tube([(-1.22,-.2,-.14),(-.95,-.5,-.18),(-.6,-.6,-.12)],.018,mat('#8aa0b5',.5))
    into(e,q);s=mat('#dff4ff',.1,trans=.5,emit=.3)
    for i in range(80):t=random.random();a=random.choice((1,-1));ell((-.55+a*t*.5+random.uniform(-.05,.05),.2,2.2+1.0*math.sin(t*2.6)*.9),random.uniform(.03,.075),s,seg=12)
    for _ in range(50):ell((random.uniform(-1.5,1.4),random.uniform(-.6,.4),random.uniform(.1,.5)),random.uniform(.04,.13),s,seg=12)
def hat(c,f):
    stage(c);m=mat('#4a1fa8',.7,sheen=1,bump=.15,bscale=25);G=GOLD();lathe([(1.35,.0),(1.3,.05),(.8,.1),(.72,.2),(.55,.8),(.36,1.35),(.24,1.7)],m,(0,0,.85),(8,0,0));tube([(0,.12,2.5),(.06,.1,2.75),(.28,.05,2.95),(.6,0,2.92)],.245,m,[1,.8,.5,.06]);o=tor((0,-.02,1.1),.7,.075,G,(8,0,0));
    for x,z,s in((0,1.75,.24),(-.36,1.35,.11),(.4,1.45,.13),(.1,2.35,.09)):shape(star(5,s,s*.42),.03,mat('#ffd84a',.25,.6,emit=.7),(x,-.62+(z-1.2)*.28,z),(76,0,0),.02)
    box((0,-.74,1.1),(.3,.08,.24),G,bevel=.03);sparks(7,r=1.4)
def jester(c,f):
    stage(c);cs=['#d92d3a','#f2b21c','#2a5bd7'] if c!='purple' else ['#7b2fe0','#f2b21c','#1fae5a'];G=GOLD()
    if f=='☺':
        ell((0,0,1.9),(.95,.5,.95),enamel('#ffcf2a'));eyes(.34,-.42,2.1,1.3);tube([(-.5,-.42,1.7),(-.25,-.5,1.45),(0,-.52,1.38),(.25,-.5,1.45),(.5,-.42,1.7)],.05,mat('#5a1408',.4));o=tor((0,.02,1.9),1.05,.08,G,(90,0,0));sparks(5);return
    for i,(p,k) in enumerate((([(-.3,0,1.6),(-.75,-.05,2.25),(-1.15,-.1,2.3),(-1.35,-.15,1.85)],0),([(.3,0,1.6),(.75,-.05,2.25),(1.15,-.1,2.3),(1.35,-.15,1.85)],2),([(0,.05,1.6),(0,.05,2.4),(.12,0,2.85),(.45,-.1,2.8)],1))):
        tube(p,.42,mat(cs[k],.55,sheen=.8,coat=.2),[1.15,.95,.55,.1]);ell(p[-1],.17,G);ell((p[-1][0],p[-1][1]-.14,p[-1][2]-.06),(.09,.05,.025),mat('#1a1208',.5))
    tor((0,-.05,1.38),.62,.17,GOLD());n=9
    for i in range(n):
        a=R(200+140*i/(n-1));o=cone((.72*math.cos(a),.62*math.sin(a),1.12),.2,0,.5,mat(cs[i%3],.5,coat=.3),(180,0,0),v=4);ell((.72*math.cos(a),.62*math.sin(a),.86),.07,G)
    if f in('JK',):shape(star(5,.26,.11),.05,mat('#fff2b0',.2,.5,emit=.8),(0,-.72,1.4),bevel=.02)
    elif f=='J':ell((0,-.76,1.4),.13,mat('#ff2f92',.05,coat=1,emit=.2))
    sparks(5)
def coin(c,f):
    stage(c);m=GOLD() if c!='sky' else mat('#e6edf5',.2,1)
    if c=='pink' and f=='+1':m=mat('#e08a6a',.25,1)
    C=(0,0,1.95);cyl(C,1.0,.16,m,(90,0,0),.04);tor((0,-.06,1.95),.92,.07,m,(90,0,0));cyl((0,-.04,1.95),.8,.14,enamel(P[c][4]) if c not in('gold','sky') else mat('#c98a12' if c=='gold' else '#9fb3c8',.3,1),(90,0,0),.02)
    for i in range(32):ell((.92*math.cos(R(11.25*i)),-.13,1.95+.92*math.sin(R(11.25*i))),.03,m,seg=12)
    face3(f,.85,(0,-.14,1.95),m if c not in('gold','sky') else mat('#fff1bd' if c=='gold' else '#ffffff',.2,1),.05,b=.03);coinpile(34,m)
    for x,z,r in((-1.25,2.75,30),(1.25,2.9,-30),(1.35,1.15,50)):cyl((x,-.3,z),.2,.06,m,(70,r,0),.015)
    sparks(4)
def dragon(c,f):
    stage(c,'dirt');m=mat('#22a85a',.35,coat=.5,bump=.5,bscale=18);b=mat('#ffe08a',.5,coat=.3);G=mat('#ffb51e',.4,coat=.5);ell((0,.2,.85),(.72,.6,.85),m);ell((0,-.18,.8),(.5,.35,.68),b)
    for z in(.45,.65,.85,1.05):tube([(-.36,-.42,z),(0,-.54,z-.04),(.36,-.42,z)],.02,G)
    ell((0,-.1,1.95),(.66,.56,.52),m);ell((0,-.55,1.75),(.42,.36,.28),m);eyes(.32,-.56,2.08,1.1)
    for s in(1,-1):
        ell((s*.14,-.88,1.85),.04,mat('#0a2a14',.5));cone((s*.3,.05,2.6),.12,.01,.5,b,(0,s*16,0));cone((s*.2,-.8,1.5),.05,0,.13,white(),(180,0,0))
        o=puff([(0,0),(.5,.75),(.85,.95),(1.15,.7),(1.05,.25),(.8,.35),(.7,-.02),(.45,.12),(.3,-.25)],.07,mat('#7ee08a',.4,sss=.4,coat=.4),(s*.45,.5,1.2),1.0,(.5,.35));o.scale.x=s
        ell((s*.42,-.45,.2),(.24,.34,.17),m);ell((s*.62,-.3,.95),(.14,.3,.14),m,(-30,0,s*20))
    for i in range(5):cone((0,.35+.1*i,2.45-.33*i),.12,0,.28,G,(-40-10*i,0,0),v=4)
def potion(c,f):
    stage(c);g=mat('#dff0ff',.0,trans=1,ior=1.25);l=mat('#b23dff',.05,trans=.35,emit=.8,coat=1);lathe([(0,0),(.55,.02),(.85,.3),(.92,.7),(.72,1.12),(.32,1.42),(.26,1.75),(.38,1.86),(.36,1.9),(.22,1.8)],g,(0,0,.45));lathe([(0,.06),(.5,.08),(.78,.33),(.84,.7),(.74,.92),(0,.92)],l,(0,0,.45));cyl((0,0,2.42),.23,.4,mat('#b98249',.8,bump=.8,bscale=20),bevel=.05);tor((0,0,1.98),.3,.05,GOLD())
    for i in range(16):ell((random.uniform(-.5,.5),random.uniform(-.7,-.2),random.uniform(.8,1.3)),random.uniform(.03,.08),mat('#f3c8ff',.1,emit=1.5),seg=12)
    text('Zz',.62,.04,mat('#fff0b0',.3,emit=1.2),(.75,-.2,2.75),(90,0,0),.02);puff([(math.cos(R(a)),math.sin(R(a))) for a in range(40,320,8)]+[(.45*math.cos(R(a))+.35,.72*math.sin(R(a))) for a in range(300,60,-8)],.12,mat('#ffe27a',.35,.5,emit=.4),(0,-.92,1.1),.3,(-.4,0));sparks(5)
def wand(c,f):
    stage(c)
    ok=f not in('W','★') and face3(f,1.25,(.38,-.75,1.4),white(),.14,GOLD());d=Vector((.62,0,.78)).normalized();b=Vector((-.95,-.4,.65));o=cyl(tuple(b+d*.75),.055,1.55,mat('#20222b',.2,coat=1) if c!='ink' else white());o.rotation_euler=d.to_track_quat('Z','Y').to_euler();
    for t in(.0,1.5):
        o=cyl(tuple(b+d*t),.075,.2,GOLD());o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    p=b+d*(1.95 if not ok else 1.9);s=.62 if not ok else .42;puff(star(5,1,.48),.2,mat('#ffd42a',.2,.4,coat=1,emit=.35),tuple(p),s,(0,0))
    cs=[mat(x,.3,emit=1.6) for x in('#ff4a6a','#ffd42a','#3fe08a','#5ab4ff')]
    for i in range(70):a=random.uniform(-.4,4.2);r=.2+a*.28;ell((p.x+r*math.cos(a+1.2),random.uniform(-.8,.2),p.z+r*.8*math.sin(a+1.2)-.1*a),random.uniform(.015,.05),random.choice(cs),seg=10)
    sparks(6)
def petal(C,r0,r1,h,span,ang,m,curl=.18):
    vs=[];fs=[];nu,nv=12,10
    for j in range(nv+1):
        v=j/nv;w=span*(.55+.45*math.sin(math.pi*min(1,v*.75+.12)))*(1 if v<.8 else 1-((v-.8)/.2)**2*.55);r=r0+(r1-r0)*(v**.7)+curl*max(0,v-.72)*2.2;z=h*v-curl*max(0,v-.8)*1.6
        for i in range(nu+1):a=R(ang+w*(i/nu-.5));vs.append((r*math.cos(a),r*math.sin(a),z+.05*math.cos(math.pi*(i/nu-.5))*v))
    for j in range(nv):
        for i in range(nu):k=j*(nu+1)+i;fs.append((k,k+1,k+nu+2,k+nu+1))
    me=bpy.data.meshes.new('p');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('p',me);bpy.context.collection.objects.link(o);o.location=C;fin(o,m);x=o.modifiers.new('s','SOLIDIFY');x.thickness=.03;x=o.modifiers.new('u','SUBSURF');x.levels=x.render_levels=1;return o
def bloom(e,m,m2):
    def b():
        ell((0,0,.42),(.12,.12,.34),m2)
        for n,r0,r1,h,sp,cu in((3,.06,.17,.86,170,.02),(3,.1,.32,.88,150,.1),(4,.14,.5,.84,125,.2),(5,.18,.68,.74,105,.32),(5,.2,.84,.58,100,.42)):
            for i in range(n):petal((0,0,0),r0,r1,h,sp,360*i/n+n*37+r1*90,m if r1>.3 else m2,cu)
    into(e,b)
def rose(c,f):
    stage(c);m=mat('#f01c4e',.5,sss=.25,sheen=.5,coat=.15);m2=mat('#b80c34',.5,sss=.25,sheen=.5);bloom(empty((0,0,1.4),(34,0,0),1.15),m,m2);g=mat('#1e7a34',.5)
    tube([(0,.1,1.5),(.05,.1,1.0),(-.03,.05,.5),(0,0,-.1)],.06,g);lf=mat('#2f9a45',.45,coat=.4,sss=.2)
    for q,z in((1,1.0),(-1,.68)):puff([(0,0),(.25,.26),(.6,.26),(1.0,.05),(.6,-.2),(.25,-.18)],.05,lf,(q*.02,.05,z),.9,(.45,0)).scale.x=q
    crown3((0,.35,2.62),.45,'#ff2f92',(6,0,0));sparks(5)
def paws(c,f):
    if f=='F':# a hand of cards above, the foot face down below
        stage(c);[card3((-.7+.47*i,.4-.1*i,2.2),(0,-18+12*i,0),P[c][4],q,.72) for i,q in enumerate(('9♣','J♥','4♠','K♦'))];[card3((-.3+.1*i,-.5-.05*i,.95+.03*i),(0,90+4*i,0),'#d92d3a','',.62,True) for i in range(4)];return
    stage(c,'cloud')
    for s,k,q,dog in((-1,'#f2a23a','#ffeccc',0),(1,'#8a5a36','#f3dcc0',1)):
        Mo,Mw,Md=mat(k,.8),mat(q,.8),mat(mix(k,'#201008',.55),.8);X=s*.68;fur(ell((X,.1,.85),(.48,.4,.7),Mo),Mo,6000,.06);fur(ell((X,-.12,.8),(.3,.25,.5),Mw),Mw,3000,.05);fur(ell((X,-.05,1.75),(.6,.5,.54),Mo),Mo,8000,.06)
        for t in(1,-1):
            fur(ell((X+t*.16,-.46,1.56),(.2,.18,.16),Mw),Mw,2200,.045);fur(ell((X+t*.24,-.35,.35),(.17,.2,.15),Mo),Mo,1500,.05)
            if dog:fur(ell((X+t*.58,-.05,1.68),(.15,.12,.42),Md,(0,t*-16,0)),Md,2600,.06)
            else:
                fur(cone((X+t*.36,0,2.25),.22,.02,.46,Mo,(0,t*16,0)),Mo,1500,.05);cone((X+t*.36,-.09,2.22),.13,.01,.32,mat('#ff9ab0',.5),(0,t*16,0))
                for w in(-.05,.04):tube([(X+t*.2,-.62,1.56+w),(X+t*.62,-.66,1.58+w*3)],.008,white())
            e=X+t*.23;ell((e,-.5,1.86),(.09,.06,.115),mat('#1c0f0a',.05,coat=1));ell((e-.03,-.56,1.91),.026,mat('#ffffff',.1,emit=2))
        ell((X,-.64,1.66),(.1 if dog else .07,.06,.07 if dog else .05),mat('#1a100c' if dog else '#ff7f98',.12,coat=1));crown3((X,-.02,2.2),.34,'#ff2f92' if s<0 else '#2a5bd7',(8,s*6,0))
    puff(heart(),.1,mat('#ff2f5a',.08,coat=1),(0,-.65,2.75),.2);sparks(5)
def plate(c):
    stage(c,'wood');cyl((0,.1,.16),1.45,.1,mat('#1a1d26',.18,coat=1),bevel=.05);tor((0,.1,.2),1.4,.05,GOLD())
def roll(loc,s=1,rot=(90,0,0),fill='#ff7a3a'):
    e=empty(loc,rot,s)
    def b():
        cyl((0,0,0),.5,.62,mat('#14231a',.55,coat=.3,bump=.6,bscale=20),bevel=.03);cyl((0,0,.015),.44,.64,mat('#fffdf6',.6,sss=.4,bump=.9,bscale=16),bevel=.05);cyl((0,0,.05),.2,.62,mat(fill,.35,sss=.5,coat=.5),bevel=.03);cyl((.12,.06,.055),.09,.62,mat('#6fc24a',.4,sss=.4),bevel=.02)
        rc=mat('#fffef9',.5,sss=.4)
        for _ in range(60):a=random.uniform(0,6.28);r=random.uniform(.24,.42);ell((r*math.cos(a),r*math.sin(a),.335),(.05,.026,.024),rc,(0,0,random.uniform(0,180)),12)
    into(e,b);return e
def maki(c,f):
    plate(c);roll((-.52,.0,.95),1.05,(72,0,0));roll((.55,.05,.95),1.05,(72,0,0));roll((0,-.02,1.95),1.05,(74,0,0))
def rice(loc,s=1):
    ell(loc,(.72*s,.42*s,.3*s),mat('#fffdf6',.6,sss=.4,bump=1,bscale=14));rc=mat('#fffef9',.5,sss=.4)
    for _ in range(150):a=random.uniform(0,6.28);b=random.uniform(-.6,.9);ell((loc[0]+.72*s*math.cos(a)*math.cos(b),loc[1]+.42*s*math.sin(a)*math.cos(b),loc[2]+.3*s*math.sin(b)),(.06,.03,.028),rc,(random.uniform(0,90),random.uniform(0,90),random.uniform(0,180)),10)
def nigiri(c,f):
    plate(c);
    for (x,y,z,k) in((-.05,.25,1.75,'#ff6a3a'),(.05,-.35,.62,'#ff8a4a')):
        rice((x,y,z),1.12)
        tube([(x-.98,y,z+.1),(x-.6,y,z+.34),(x,y,z+.42),(x+.6,y,z+.34),(x+.98,y,z+.08)],.2,mat(k,.25,coat=1,sss=.5),[.8,1.25,1.4,1.25,.7]).scale=(1,1,1)
        for q in range(6):xx=x-.62+.25*q;tube([(xx-.07,y-.27,z+.22),(xx,y-.2,z+.55),(xx+.09,y+.02,z+.66)],.018,mat('#ffe2d0',.4,coat=.6))
        if z>1:box((x,y,z+.12),(.2,1.12,1.02),mat('#14231a',.55,coat=.3),bevel=.03).scale=(1,1,1)
def tempura(c,f):
    plate(c);m=mat('#f0a83a',.6,coat=.3,bump=1.2,bscale=9,col2='#d9862a');t=mat('#ff5a3a',.3,coat=1)
    for x,y,a in((-.5,.2,-14),(.05,-.1,4),(.6,.15,20)):
        e=empty((x,y,.45),(0,a,0),1.0)
        def b():
            tube([(0,0,0),(.05,0,.6),(-.02,0,1.2),(0,0,1.75)],.23,m,[.85,1.15,1.1,.6])
            for _ in range(46):z=random.uniform(0,1.6);q=random.uniform(0,6.28);ell((.24*math.cos(q),.24*math.sin(q),z),random.uniform(.05,.1),m,seg=12)
            for s in(1,-1):ell((s*.13,0,2.0),(.1,.05,.27),t,(0,s*24,0))
        into(e,b)
    cyl((1.0,-.7,.32),.34,.22,white(),bevel=.05);cyl((1.0,-.7,.42),.28,.05,mat('#4a2008',.1,coat=1))
def dumpling(c,f):
    plate(c);m=mat('#fbeed2',.4,sss=.5,coat=.5,col2='#f0d3a0',cscale=2)
    for x,y,z,s in((-.62,.3,.85,.95),(.62,.3,.85,.95),(0,-.35,.62,1.05),(0,.4,1.75,.9)):
        o=ell((x,y,z),(.72*s,.38*s,.46*s),m)
        for i in range(9):a=R(20+17.5*i);px=x+.7*s*math.cos(a);pz=z+.46*s*math.sin(a);tube([(px*1.0,y-.12*s,pz-.05),(px+.03,y-.02,pz+.09*s),(px+.05,y+.12*s,pz-.03)],.06*s,m)
    st=mat('#eef4ff',.9,emit=.2)
def wasabi(c,f):
    plate(c);m=mat('#9ad84a',.7,sss=.5,bump=.6,bscale=18);r=mat('#7f9a4a',.8,bump=1.4,bscale=9,col2='#5f7a34');g=mat('#3fae3a',.45,coat=.4,sss=.3);lf=[(0,0),(.4,.18),(.62,.5),(.5,.85),(.12,1.0),(0,.9),(-.12,1.0),(-.5,.85),(-.62,.5),(-.4,.18)]
    e=empty((.55,.35,1.35),(0,24,0),1.1)
    def b():
        tube([(0,0,-.95),(0,0,-.3),(.03,0,.35),(0,0,.75)],.34,r,[.55,.95,1.05,.8])
        for q in range(9):tor((0,0,-.75+.17*q),.24+.09*math.sin(q*.45),.035,r)
        for a_,L in((-38,.75),(-14,1.0),(12,.95),(36,.7)):
            d=Vector((math.sin(R(a_)),0,math.cos(R(a_))));p=Vector((0,0,.7))+d*L*.6;tube([(0,0,.65),tuple(p)],.05,mat('#a9d86a',.5));o=puff(lf[::-1],.05,g,tuple(p),.5,(0,.5));o.rotation_euler=(0,R(a_),0)
    into(e,b);lathe([(0,.62),(.12,.58),(.3,.42),(.55,.2),(.66,.04),(.6,0)],m,(-.5,-.35,.22))
    for x,y in((-1.05,.45),(-.8,.55),(-.55,.6)):ell((x,y,.35),(.26,.18,.07),mat('#ff9ab0',.35,sss=.5,coat=.5),(30,0,x*30))
    sparks(4)
def pudding(c,f):
    plate(c);m=mat('#ffd05a',.25,coat=.8,sss=.6);k=mat('#7a3410',.08,coat=1,trans=.15);lathe([(0,0),(.98,0),(1.02,.08),(.74,1.15),(.68,1.22),(0,1.22)],m,(0,.1,.22));lathe([(0,.14),(.6,.13),(.72,.05),(.72,-.05),(.66,-.06),(0,.02)],k,(0,.1,1.42))
    for i in range(12):a=2*math.pi*i/12;L=.25+.35*random.random();tube([(.68*math.cos(a),.1+.68*math.sin(a),1.44),(.76*math.cos(a),.1+.76*math.sin(a),1.38-L*.3),(.84*math.cos(a),.1+.84*math.sin(a),1.38-L)],.07,k,[1,1,1.2]);
    w=mat('#fffaf0',.4,sss=.5)
    for i in range(4):tor((0,.1,1.62+.1*i),.3-.075*i,.1,w)
    ell((0,.1,2.18),.2,mat('#e01f2d',.05,coat=1,sss=.3));tube([(0,.1,2.35),(.08,.1,2.6),(.25,.1,2.75)],.018,mat('#2f6a22'))
def sticks(c,f):
    plate(c);roll((0,-.1,1.55),1.15,(82,0,0));m=enamel('#c4122f')
    for s in(1,-1):
        a=Vector((s*.62,-.2,1.55));b=Vector((s*.28+.75,-.35,3.6));d=(b-a);o=cone(tuple((a+b)/2),.05,.085,d.length,m,v=24);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();o=cyl(tuple(a+d*.8),.092,.12,GOLD());o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    rice((-.95,.4,.5),.55)
def stop(c,f):
    stage(c,'road' if c=='red' and f=='!' else 'floor');O=[(math.cos(R(22.5+45*i)),math.sin(R(22.5+45*i))) for i in range(8)];col='#d91f2c' if c in('red','sky') else '#22252e'
    cyl((0,.2,.7),.06,1.6,mat('#c9d2de',.25,1));shape(O,.08,white(),(0,.05,2.0),bevel=.03,scale=1.12);shape(O,.12,enamel(col),(0,0,2.0),bevel=.02,scale=1.0)
    if f in('!','6','8'):
        if f=='!':box((0,-.12,2.0),(1.25,.1,.32),white(),bevel=.04)
        else:face3(f,1.0,(0,-.12,2.0),white(),.05)
    else:face3(f,.85,(0,-.12,2.0),white(),.05)
def limit(c,f):
    stage(c,'road');cyl((0,.2,.7),.06,1.6,mat('#c9d2de',.25,1));C=(0,.05,2.0);cyl(C,1.1,.1,white(),(90,0,0));tor((0,-.02,2.0),.95,.13,enamel('#d91f2c' if c=='red' else '#8a909c'),(90,0,0))
    if c=='red':text('50',.95,.03,enamel('#17191f'),(0,-.06,2.0),(90,0,0),.015)
    else:
        text('50',.95,.02,enamel('#8a909c'),(0,-.05,2.0),(90,0,0),.012);box((0,-.12,2.0),(1.9,.08,.2),enamel('#1ea85b'),(0,-45,0),.03);box((0,-.12,2.0),(1.9,.08,.05),white(),(0,-45,0),.01)
def tire3(loc,s,flat=False,rim=None):
    e=empty(loc,(0,0,-22),s)
    def b():
        r=mat('#1b1c21',.6,bump=.3,bscale=40);o=tor((0,0,0),.75,.27,r,(90,0,0));
        if flat:o.scale=(1.08,1,1);x=o.modifiers.new('d','CAST') if False else None
        for i in range(30):a=2*math.pi*i/30;q=box((1.0*math.cos(a),0,1.0*math.sin(a)),(.07,.36,.12),r,bevel=.02);q.rotation_euler=(0,-a,0)
        m=rim or mat('#dfe6f0',.15,1);cyl((0,0,0),.52,.3,m,(90,0,0),.04);cyl((0,-.14,0),.42,.06,mat('#59616e',.3,1),(90,0,0),.02);cyl((0,-.2,0),.14,.12,m,(90,0,0),.03)
        for i in range(5):a=2*math.pi*i/5+.3;q=box((.29*math.cos(a),-.18,.29*math.sin(a)),(.42,.08,.12),m,bevel=.03);q.rotation_euler=(0,-a,0)
    into(e,b);return e
def tick(loc,s=1):shape([(-.5,.05),(-.32,.22),(-.1,-.02),(.38,.55),(.55,.4),(-.08,-.38)][::-1],.12,enamel('#1ed06a'),loc,bevel=.05,scale=s)
def tire(c,f):
    stage(c,'road');
    if c=='red':
        e=tire3((0,0,1.0),1.05);e.scale=(1.15,1.05,.82);n=mat('#dfe6f0',.15,1);o=cyl((.7,-.7,.55),.05,.8,n,(0,60,-30));o=cyl((1.02,-.88,.74),.14,.05,n,(0,60,-30));p=mat('#eef4ff',.8,sss=.4)
        for i in range(12):ell((-1.0-.07*i,-.3,.45+.09*i),.09+.02*i,p,seg=16)
        shape([(0,.55),(.55,-.4),(-.55,-.4)],.08,enamel('#ffc21c'),(0,-.2,2.55),bevel=.08);text('!',.75,.03,enamel('#17191f'),(0,-.36,2.5),(90,0,0),.02)
    else:
        tire3((0,0,1.55),1.25,rim=GOLD() if c=='blue' else None)
        if c=='green':tick((.65,-.7,2.3),1.0)
        else:shape(star(5,.42,.19),.1,mat('#ffd42a',.2,.5,emit=.4),(0,-.55,1.55),bevel=.04);sparks(6)
def gas(c,f):
    stage(c,'road');m=enamel('#d91f2c' if c!='blue' else '#2a5bd7');box((-.1,0,1.45),(1.3,.55,1.75),m,bevel=.14);box((-.1,-.27,1.45),(.95,.06,1.3),enamel('#a8121c' if c!='blue' else '#173a9a'),bevel=.05)
    for r in(48,-48):box((-.1,-.3,1.45),(1.4,.05,.12),m,(0,r,0),.03)
    tube([(-.5,0,2.3),(-.45,0,2.62),(.1,0,2.62),(.18,0,2.3)],.075,m);tube([(.35,0,2.25),(.6,0,2.5),(.95,0,2.75)],.09,mat('#ffc21c',.3,coat=.6));cyl((.35,0,2.3),.15,.16,GOLD())
    if c=='red':
        e=empty((-.1,-.5,1.5),s=.75);into(e,lambda:(cyl((0,0,0),.62,.08,white(),(90,0,0)),box((-.22,-.1,.12),(.55,.05,.07),enamel('#d91f2c'),(0,42,0),.02),text('E',.4,.02,enamel('#d91f2c'),(-.32,-.07,-.25),(90,0,0),.01),text('F',.4,.02,enamel('#17191f'),(.32,-.07,-.25),(90,0,0),.01)))
    elif c=='green':tick((.0,-.55,1.5),1.1)
    else:shape(star(5,.42,.19),.1,mat('#ffd42a',.2,.5,emit=.4),(-.1,-.45,1.5),bevel=.04);sparks(6)
    if c!='red':
        for i in range(4):ell((1.02+.03*i,-.05,2.5-.32*i),(.06,.06,.1),mat('#ffb51e',.05,coat=1,trans=.4))
def car(loc,rot,col,s=1):
    e=empty(loc,rot,s);m=enamel(col)
    def b():
        box((0,0,.42),(2.0,.95,.42),m,bevel=.16);box((-.08,0,.82),(1.1,.82,.5),m,bevel=.2);box((-.08,-.03,.84),(.95,.84,.32),mat('#12202e',.05,coat=1),bevel=.08)
        for x in(-.62,.62):
            for y in(-.45,.45):cyl((x,y,.24),.25,.18,mat('#1b1c21',.6),(90,0,0),.05);cyl((x,y*1.12,.24),.13,.18,mat('#dfe6f0',.15,1),(90,0,0),.02)
        for y in(-.3,.3):ell((1.0,y,.48),(.06,.13,.1),mat('#fff6d0',.1,emit=2.5))
        box((1.02,0,.28),(.08,.9,.12),mat('#dfe6f0',.15,1),bevel=.03)
    into(e,b);return e
def crash(c,f):
    stage(c,'road')
    if c=='red':
        shape(star(11,1.5,.95),.05,mat('#ff7a12',.4,coat=.4),(0,1.0,1.7),bevel=.05);shape(star(11,1.15,.72,100),.05,mat('#ffd42a',.4,coat=.4),(0,.85,1.7),bevel=.05);car((-.62,0,.75),(0,-24,-24),'#d91f2c',.85);car((.72,.1,.65),(0,20,204),'#2a5bd7',.85);sm=mat('#5a5f6a',.9,sss=.3)
        for i in range(18):ell((random.uniform(-.4,.4),.3,1.9+.09*i),random.uniform(.13,.28),sm,seg=16)
    else:car((0,0,.35),(0,-6,-50),'#d91f2c',1.05);shape(star(5,.62,.28),.12,mat('#ffd42a',.2,.5,emit=.4),(0,.3,2.45),bevel=.05);sparks(7,r=1.4)
def light_(c,f):
    stage(c,'road');cyl((0,.2,.5),.08,1.4,mat('#59616e',.3,1));box((0,0,1.95),(.95,.6,2.3),mat('#22252e',.35,coat=.6),bevel=.16)
    for z,k,e in((2.68,'#6b1a1a',0),(1.95,'#6b5312',0),(1.22,'#22ff7a',3.2)):ell((0,-.26,z),(.29,.14,.29),mat(k,.15,coat=1,emit=e));tube([(.33*math.cos(R(a)),-.42,z+.33*math.sin(R(a))) for a in range(10,171,16)],.05,mat('#22252e',.35,coat=.6))
    point((0,-1.0,1.25),60,'#3fff8f',.2)
    if c=='blue':shape(star(5,.42,.19),.1,mat('#ffd42a',.2,.5,emit=.5),(.85,-.4,2.6),bevel=.04);wings(2.1,.5,.8);sparks(5)
def wrench(c,f):
    stage(c,'road');m=mat('#dfe6f0',.16,1);W=[(math.cos(R(a))*.42,1.15+math.sin(R(a))*.42) for a in range(-60,60,10)]+[(.12,1.36),(.12,1.05),(-.12,1.05),(-.12,1.36)]+[(math.cos(R(a))*.42,1.15+math.sin(R(a))*.42) for a in range(125,240,10)]+[(-.16,.75),(-.16,-1.0),(0,-1.2),(.16,-1.0),(.16,.75)];W2=[(math.cos(R(a))*.42,1.15+math.sin(R(a))*.42) for a in range(-60,65,10)]
    shape(([(.2,1.52),(.13,1.1),(-.13,1.1),(-.2,1.52)]+[(math.cos(R(a))*.42,1.15+math.sin(R(a))*.42) for a in range(120,245,10)]+[(-.16,-1.0),(0,-1.2),(.16,-1.0)]+[(math.cos(R(a))*.42,1.15+math.sin(R(a))*.42) for a in range(-65,65,10)])[::-1],.12,m,(-.05,-.1,1.8),(90,34,0),.04)
    e=empty((.05,.1,1.8),(0,-34,0));into(e,lambda:(cyl((0,0,.6),.07,1.2,m),cyl((0,0,-.55),.17,1.0,enamel('#d91f2c'),bevel=.06),box((0,0,1.25),(.2,.06,.16),m,bevel=.02)));tick((.75,-.7,1.0),.8);sparks(4)
def bird(c,f):
    stage(c,'dirt');k=mat('#1c2233',.4,sheen=.6,coat=.3);d=mat('#2f3f6b',.35,coat=.5);ell((0,.15,1.25),(.55,.62,.72),k,(-14,0,0));ell((0,-.12,2.1),(.42,.44,.42),k);cone((0,-.68,2.05),.15,.0,.62,mat('#e8a21c',.3,coat=.6),(98,0,0));eyes(.22,-.42,2.22,.95)
    lf=[(.17*math.sin(R(a)),.5*math.cos(R(a))) for a in range(0,360,12)]
    for s in(1,-1):
        for i in range(8):
            for j in range(3):a=100+i*9;L=.95-.16*j-.03*i;q=Vector((s*math.cos(R(a-60)),0,math.sin(R(a-60)-1.35)));o=shape(lf,.02,k if (i+j)%2 else d,(s*(.5+.035*i),-.1+.05*j+.05*i,1.42-.05*i-.12*j),(90,s*(14+4*i),0),.02);o.scale=(1,L,1)
        for q in(-.12,0,.12):tube([(s*.22,-.1,.55),(s*.22+q*.6,-.35,.36),(s*.22+q,-.55,.32)],.035,mat('#e8a21c',.4))
    cyl((0,-.3,.24),.13,2.6,mat('#6b4320',.8,bump=1,bscale=8),(0,90,0));sparks(3)
def cross(c,f):
    stage(c);m=enamel('#e01f2d')
    for r in(45,-45):box((0,-.05-.0008*r,1.9),(2.2,.34,.52),m,(0,r,0),.13);box((0,.12,1.9),(2.4,.2,.72),GOLD() if c!='green' else white(),(0,r,0),.1)
    if f=='OUT':text('OUT',.62,.08,white(),(0,-.42,1.88),(90,0,0),.03)
    sparks(4)
def medal(c,f):
    stage(c);rb=mat(P[c][4] if c not in('gold','ink') else '#d91f2c',.6,sheen=.6)
    for s in(1,-1):shape([(-.2,0),(.2,0),(.2,1.25),(-.2,1.25)],.03,rb,(s*.18,.12+.04*s,2.2),(90,s*26,0),.01);shape([(-.05,0),(.05,0),(.05,1.25),(-.05,1.25)],.05,white(),(s*.18,.11+.04*s,2.2),(90,s*26,0),.004)
    G=GOLD();C=(0,-.05,1.55);shape(star(20,1.0,.9),.12,G,C,bevel=.04);tor((0,-.16,1.55),.76,.055,G,(90,0,0));cyl((0,-.1,1.55),.74,.14,enamel(P[c][4]) if c!='gold' else enamel('#c4122f'),(90,0,0),.02);face3(f,.82,(0,-.22,1.55),mat('#fff1bd',.2,1),.05,b=.028);sparks(6,r=1.35)
def bolt13(c,f):
    stage(c);b=mat('#ffc814',.22,.2,coat=1,emit=.7);Z=[(.12,1.0),(-.42,.02),(-.06,.06),(-.3,-.95),(.44,.24),(.1,.2),(.46,1.0)];shape(Z,.16,b,(-.05,.3,1.9),bevel=.07,scale=1.45);shape(Z,.06,white(),(-.05,.42,1.9),bevel=.16,scale=1.45);face3(f,1.05,(0,-.3,1.8),white(),.13,enamel(P[c][4]));sparks(6)
def column(c,f):
    stage(c);n=3;r={'15':['13','14','15'],'5':['3','4','5'],'A':['A','10','K'],'6':['8♠','7♥','6♠'],'9':['5♠','4♦',''],'4':['9','J','4']}.get(f,[f]*3)
    if f=='5' and c=='blue':
        ground(mat('#e2b265',.9,bump=.6,bscale=20),.13,.1);h=[(-1.05,.72),(-.62,.98),(-.18,1.42),(.3,1.55),(.62,2.05),(1.05,2.4)];h=[(-1.0,.55),(-.45,.86),(-.45,1.5),(.1,1.82),(.1,2.46),(.65,2.78)]
        for i in range(5):
            (x0,z0),(x1,z1)=h[i],h[i+1];o=box(((x0+x1)/2,.3-.16*i,(z0+z1)/2),(.56,.3,.24),enamel('#2a7bff'),(0,-math.degrees(math.atan2(z1-z0,x1-x0)),0),.05)
        for i,(x,z) in enumerate(h):cyl((x,.38-.16*i,z),.13,.34,GOLD(),(90,0,0),.03)
        sparks(5);return
    if f=='9':r=['5♠','4♦']
    if f=='+10':r=['W','O','R','D']
    if f=='+10':
        for i,q in enumerate(r):card3((-.72+.48*i,.2-.08*i,2.1-.25*(i%2)),(0,-9+6*i,0),P[c][4],q,.55)
        face3('+10',.75,(0,-.75,.95),GOLD(),.08,enamel('#0b4a2a'));sparks(4);return
    n=len(r)
    for i,q in enumerate(r):card3(((-.66+.66*i) if n==3 else -.42+.84*i,.5-.34*i,2.45-.5*i if n==3 else 2.2-.55*i),(0,-6+6*i,0),P[c][4],q,.84 if n==3 else 1.0)
    sparks(4)
def golf(c,f):
    stage(c,'grass');w=mat('#ffffff',.3,coat=.6,bump=.0);cyl((.4,.4,.03),.36,.05,mat('#0a0f0a',.9));cyl((.4,.4,1.7),.035,3.4,white());N=[(0,0),(1.05,-.32),(0,-.68)];shape(N[::-1],.04,enamel('#e0312d'),(.42,.4,3.15),bevel=.012);o=ell((-.42,-.45,.72),.62,w,seg=64);d=mat('#d8dee6',.5)
    for i in range(260):
        z=1-2*(i+.5)/260;r=(1-z*z)**.5;a=i*2.39996
        if r*math.sin(a)<.35:ell((-.42+.612*r*math.cos(a),-.45+.612*r*math.sin(a),.72+.612*z),.027,d,seg=8)
    face3(f,.85,(-.55,.0,2.25),GOLD(),.09,enamel('#0b4a2a'))
def compass(c,f):
    stage(c,'sand' if c=='red' else 'wood');G=GOLD();C=(0,0,1.8);cyl(C,1.05,.24,G,(82,0,0),.06);cyl((0,-.1,1.81),.9,.1,mat('#fdf3d8',.5),(82,0,0),.01);tor((0,-.17,1.82),.95,.08,G,(82,0,0));tor((0,.1,3.02),.16,.05,G,(82,0,0));cyl((0,.06,2.88),.09,.16,G)
    for i in range(32):a=R(11.25*i);L=.12 if i%4==0 else .06;o=box((.78*math.cos(a),-.17+.0,1.82+.78*math.sin(a)),(L,.02,.025),enamel('#3a2a1a'),bevel=.003);o.rotation_euler=(0,-a,0)
    shape(star(4,.62,.16),.02,mat('#c99a3a',.3,1),(0,-.15,1.82),(82,0,0),.01);a=empty((0,-.24,1.82),(0,32,0));into(a,lambda:(shape([(0,.68),(.13,0),(-.13,0)][::-1],.03,enamel('#e01f2d'),bevel=.012),shape([(0,-.68),(.13,0),(-.13,0)],.03,enamel('#23262d'),bevel=.012),ell((0,-.05,0),.07,G)))
    if c=='red':text('×2',.6,.07,G,(.85,-.8,.7),(90,0,0),.03)
    else:shape(rr(1.0,.5,.05),.02,mat('#f3dfae',.8,bump=.3),(0,.4,.55),(64,8,0),.01)
def mountain(c,f):
    stage(c,'snow');rk=mat('#5b6b86',.8,bump=1.2,bscale=5,col2='#7f8fa8');sn=mat('#ffffff',.6,sss=.4,bump=.3,bscale=9)
    def peak(x,y,h,w):
        n=22;vs=[(x,y,h)];fs=[];rows=9;random.seed(int(x*100+y*10+h*7)+99)
        for r in range(1,rows+1):
            for i in range(n):a=2*math.pi*i/n;q=w*r/rows*(1+random.uniform(-.17,.17));vs.append((x+q*math.cos(a),y+q*math.sin(a)*.8,h*(1-r/rows)+random.uniform(-.06,.06)*h*.6))
        for i in range(n):fs.append((0,1+i,1+(i+1)%n))
        for r in range(rows-1):
            for i in range(n):a=1+r*n+i;b=1+r*n+(i+1)%n;fs.append((a,a+n,b+n,b))
        me=bpy.data.meshes.new('m');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('m',me);bpy.context.collection.objects.link(o);o.data.materials.append(rk);o.data.materials.append(sn)
        for p in o.data.polygons:p.material_index=1 if p.center.z>h*(.58+.12*math.sin(p.center.x*9)) else 0
    peak(0,1.2,2.75,1.7);peak(-1.6,2.4,2.0,1.5);peak(1.7,2.2,2.2,1.5);cyl((0,1.15,2.95),.025,.7,GOLD());shape([(0,0),(.5,-.16),(0,-.34)][::-1],.02,enamel('#e0312d'),(.02,1.1,3.28),bevel=.008)
    face3(f,1.05,(0,-.5,1.3),GOLD(),.12,enamel(P[c][4]))
def bull(c,f):
    stage(c,'grass');w=mat({'sky':'#fdf6ea','gold':'#c9803a','orange':'#e88a3a','red':'#b5452a','purple':'#8a5ac8'}[c],.8);pk=mat('#ffb3a6',.6,sss=.4);dk=mat('#2a2320',.8);fur(ell((0,.35,.75),(.8,.6,.8),w),w,7000,.06);[(fur(ell((q*.6,-.3,.45),(.22,.26,.42),w),w,2500,.05),ell((q*.6,-.38,.1),(.23,.27,.14),mat('#2a2320',.3,coat=.6))) for q in(1,-1)];fur(ell((.62,-.1,1.05),(.2,.3,.3),dk),dk,1500,.05);fur(ell((0,-.05,1.85),(.66,.55,.72),w),w,9000,.055);fur(ell((-.36,-.42,2.05),(.26,.16,.3),dk),dk,2500,.05);ell((0,-.5,1.45),(.5,.32,.32),pk);eyes(.29,-.55,2.02,1.05)
    for s in(1,-1):
        ell((s*.17,-.8,1.48),(.06,.04,.08),mat('#6b2a24',.6));fur(ell((s*.85,.02,2.02),(.32,.12,.17),w,(0,s*14,0)),w,2500,.05);tube([(s*.42,.05,2.4),(s*.68,.02,2.55),(s*.78,0,2.82),(s*.66,-.02,3.05)],.13,mat('#f3e3c0',.35,coat=.5),[1,.85,.6,.1])
    tor((0,-.12,1.18),.48,.06,enamel('#c4122f'),(16,0,0));G=GOLD();cyl((0,-.72,.88),.42,.1,G,(90,0,0));tor((0,-.76,.88),.38,.04,G,(90,0,0));face3(f,.44,(0,-.82,.88),enamel('#5a1408'),.03,b=.012);tube([(-.2,-.8,1.3),(0,-.84,1.24),(.2,-.8,1.3)],.02,mat('#6b2a24',.6))
def flip(c,f):
    stage(c);g=GOLD();arc(1.18,60,-60,g,.1,y=-.1);arc(1.18,240,120,enamel(P[c][4]) if c not in('blue',) else enamel('#e01f2d'),.1,y=-.1);card3((0,0,1.9),(0,0,24),P[c][4],f if f!='±' else '±',1.0);sparks(5)
def kid(c,girl):
    stage(c,'grass');sk=mat('#ffb98a',.5,sss=.25);h=mat('#e8a03a' if girl else '#7a4320',.6,bump=.8,bscale=20);bl=enamel('#2a5bd7' if not girl else '#e0358b')
    lathe([(0,1.2),(.42,1.15),(.52,.9),(.62,.5),(.9,.0),(0,0)] if girl else [(0,1.2),(.42,1.15),(.55,.85),(.55,.0),(0,0)],bl,(0,.1,.0));ell((0,0,1.85),(.62,.56,.6),sk);eyes(.24,-.5,1.92,.95);tube([(-.18,-.55,1.65),(0,-.6,1.58),(.18,-.55,1.65)],.025,mat('#b53a3a',.5));ell((0,-.58,1.76),.06,sk)
    for s in(1,-1):ell((s*.38,-.42,1.72),(.12,.05,.08),mat('#ff9a8a',.6,sss=.4));tube([(s*.42,.05,1.05),(s*.7,-.1,.8),(s*.62,-.4,.7)],.13,bl);ell((s*.6,-.46,.72),.13,sk)
    if girl:
        w=mat('#ffffff',.6,sheen=.5);lathe([(0,.62),(.45,.52),(.68,.18),(.7,-.05)],w,(0,.08,2.05));[cone((s*.72,.0,2.05),.22,.0,.5,w,(0,s*118,0)) for s in(1,-1)];[ell((s*.55,-.12,1.45-.17*i),(.13-.01*i,.12,.12),h) for s in(1,-1) for i in range(4)]
        for i,k in enumerate(('#e01f2d','#f2b21c','#e0358b')):tube([(-.12+.12*i,-.6,.7),(-.16+.16*i,-.62,1.2)],.02,mat('#2f7a2a'));ell((-.16+.16*i,-.62,1.3),(.09,.09,.13),enamel(k))
        box((0,-.5,.5),(.62,.06,.75),w,(-20,0,0),.03)
    else:
        ell((0,.16,2.02),(.72,.52,.5),h);[ell((q*.6,-.12,1.92),(.13,.2,.24),h) for q in(1,-1)];cp=enamel('#23262d');lathe([(0,.35),(.5,.3),(.72,.08),(.66,-.05)],cp,(0,.05,2.32));ell((0,-.42,2.3),(.42,.3,.05),cp);[box((s*.24,-.42,.75),(.1,.06,.9),enamel('#f2b21c'),bevel=.02) for s in(1,-1)];o=tube([(0,-.6,1.12),(.18,-.62,1.0),(-.18,-.62,1.0)],.08,enamel('#e01f2d'))
    if f:face3(f,.5,(1.0,-.6,2.75),GOLD(),.05,enamel(P[c][4]))
def boy(c,f):kid(c,False)
def girl(c,f):kid(c,True)
def wing(c,f):
    stage(c,'cloud');face3(f if f!='S' else '7♦',1.35,(0,-.1,1.95),GOLD(),.18,enamel(P[c][4]));wings(2.2,.7,1.05);sparks(5)
def shovel(c,f):
    stage(c,'dirt');m=mat('#dfe6f0',.2,1);w=mat('#a86a30',.5,bump=.4,bscale=8);e=empty((.25,-.1,.95),(0,26,0),1.05);into(e,lambda:(puff([(-.42,.35),(.42,.35),(.42,-.2),(.25,-.55),(0,-.75),(-.25,-.55),(-.42,-.2)][::-1],.09,m,(0,0,0),1.0,(0,0)),cyl((0,0,1.05),.07,1.5,w),tube([(-.25,0,1.85),(-.25,0,2.05),(.25,0,2.05),(.25,0,1.85)],.06,enamel('#d91f2c')),tube([(-.25,0,1.85),(0,0,1.72),(.25,0,1.85)],.06,enamel('#d91f2c'))))
    d=mat('#6b3c1a',.95,bump=1,bscale=9)
    for _ in range(90):a=random.uniform(0,6.28);r=random.random();ell((-.1+r*1.1*math.cos(a),.3+r*.6*math.sin(a),.32*(1-r)+.08),random.uniform(.08,.2),d,seg=12)
    card3((-.65,-.35,1.0),(0,-20,10),P[c][4],'',.72,True);card3((-1.0,.35,1.55),(0,-38,10),P[c][4],'',.6,True);sparks(4)
def heartsuit(c,f):
    stage(c,'cloud');puff(heart(),.5,mat('#ff1430',.06,coat=1,trans=.3,sss=.3,ior=1.6),(0,-.1,1.95),1.05)
    for x,z,s,y in((-1.15,2.7,.3,.5),(1.2,2.55,.34,.6),(-1.1,1.15,.26,-.2),(1.1,1.2,.24,-.3)):puff(heart(),.16,mat('#ff4a6a',.1,coat=1,sss=.3),(x,y,z),s).rotation_euler=(0,R(x*14),0)
    sparks(5)
def limit10(c,f):
    stage(c);m=mat('#c9935a',.85,bump=.6,bscale=30,sheen=.4);lathe([(0,0),(.75,.02),(1.0,.35),(1.02,.75),(.8,1.2),(.42,1.5),(.35,1.6),(.55,1.85),(.6,1.95),(.4,1.9),(.2,1.7)],m,(0,0,.3));tor((0,0,1.9),.4,.075,mat('#d91f2c',.6,sheen=.5));text('10',.85,.05,GOLD(),(0,-1.02,1.2),(90,0,0),.03);[card3((x,.0,2.6),(0,a,0),P[c][4],'',.4,True) for x,a in((-.35,-22),(.05,4),(.42,24))];sparks(4)
FN={'heart':heart_,'light':light_}
def make(icon,c,f):
    if icon=='golf' and False:pass
    (FN.get(icon) or globals()[icon])(c,f)
def slug(s):return '-'.join('%x'%ord(x) if not (x.isalnum() and x.isascii()) else x for x in s)
if __name__=='__main__':
    items=open(sys.argv[1]).read().split('\n');kit.THREADS=int(sys.argv[2]);q=[int(x) for x in sys.argv[3].split('x')];out=sys.argv[4];import os,traceback
    for it in items:
        if not it.strip():continue
        i,c,f=it.split('|');p=f'{out}/{i}_{c}_{slug(f)}.png'
        if os.path.exists(p):continue
        try:open(p+'.lock','x').close()
        except FileExistsError:continue
        try:reset();make(i,c,f);render(p,*q)
        except Exception:print('FAIL',it);traceback.print_exc()
        os.remove(p+'.lock')
