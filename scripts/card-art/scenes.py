from kit import *
GOLD=lambda:mat('#f2b632',.22,1,bump=.05,bscale=40)
def heart(n=80):
    p=[]
    for i in range(n):
        t=2*math.pi*i/n;p.append((16*math.sin(t)**3/16,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/16))
    return p
def freeze():
    world('#0d3f9a','#8fd0ff',.7);ground(mat('#e8f4ff',.6,sss=.4,bump=.5,bscale=30),0,.5,1.0)
    ice=mat('#bfe6ff',.06,trans=1,ior=1.31,bump=.12,bscale=7);frost=mat('#f4fbff',.5,sss=.5,bump=.6,bscale=35);core=mat('#4fb4ff',.1,trans=.7,emit=.35)
    C=(0,0,1.75)
    import mathutils
    for k in range(6):
        a=math.pi/3*k+math.pi/6;d=Vector((math.cos(a),0,math.sin(a)));q=Vector((-d.z,0,d.x))
        def bar(p,v,L,r,m):
            o=cone(tuple(p+v*L/2),r,r*.55,L,m,v=6,bevel=.015);o.rotation_euler=v.to_track_quat('Z','Y').to_euler();
            for f in o.data.polygons:f.use_smooth=False
            t=cone(tuple(p+v*(L+r*.6)),r*.55,0,r*1.3,m,v=6,bevel=.004);t.rotation_euler=v.to_track_quat('Z','Y').to_euler()
            for f in t.data.polygons:f.use_smooth=False
        c=Vector(C);bar(c,d,1.22,.15,ice)
        bar(c+d*.02+Vector((0,.0,0)),d,1.0,.05,core)
        for t,L in ((.5,.46),(.85,.34)):
            for s in (1,-1):
                v=(d*math.cos(R(58))+q*s*math.sin(R(58))).normalized();bar(c+d*t,v,L,.085,ice)
    o=cyl(C,.36,.3,ice,(90,30,0),.05,6);ell(C,.17,mat('#d8f2ff',.05,trans=.6,emit=1.2))
    for x,y,s,t in ((-1.25,.5,.5,14),(-.95,.1,.32,-12),(1.2,.4,.55,-14),(.9,-.05,.3,16),(1.5,.9,.8,-6),(-1.65,1,.9,8)):
        o=cone((x,y,s*.75),s*.33,0,s*2.1,ice,(0,t,20*x),v=6,bevel=.02)
        for f in o.data.polygons:f.use_smooth=False
    fl=mat('#ffffff',.4,emit=1.2)
    for _ in range(110):ell((random.uniform(-2.4,2.4),random.uniform(-3,5),random.uniform(0,4.5)),random.uniform(.008,.03),fl,seg=8)
    for x in (-3.4,-2.2,2.4,3.6,.6,-.8):
        for j in range(4):cone((x,7+abs(x)*.3,.6+j*.62),1.0-j*.22,.1,1.0,mat('#bcd9f2',.8,bump=.6,bscale=8,col2='#2f6e8e'),bevel=0)
    light((-3,-4,5),420,2,'#eaf6ff');light((3,3,4),700,2,'#3f8dff',C);light((-3,3,1),300,2,'#a6f0ff',C);light((0,-6,2),70,4)
    camera()
def three():
    world('#a11208','#ff8a1e',.8);ground(mat('#b3300f',.3,coat=.5,bump=.1),.1,.0)
    paper=mat('#fff6e4',.35,coat=.4);back=mat('#c22a12',.3,coat=.7);gold=GOLD()
    for i,(x,y,z,ry,rz,rx) in enumerate(((-.86,.55,1.74,-17,15,-5),(0,-.25,2.0,0,-5,4),(.86,.55,1.7,17,-15,5))):
        e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e)
        def rr(w,h,r,n=8):
            p=[]
            for cx,cy,a0 in ((w-r,h-r,0),(-w+r,h-r,90),(-w+r,-h+r,180),(w-r,-h+r,270)):
                for j in range(n+1):a=R(a0+90*j/n);p.append((cx+r*math.cos(a),cy+r*math.sin(a)))
            return p
        obs=[shape(rr(.62,.88,.1),.03,gold,bevel=.018),shape(rr(.57,.83,.08),.05,back,bevel=.012),shape(rr(.47,.73,.06),.064,paper,bevel=.006),text(str(i+1),1.15,.05,mat('#c22a12',.2,coat=1),(0,-.05,0),bevel=.028)]
        for o in obs:o.parent=e
        e.location=(x,y,z);e.rotation_euler=(R(rx),R(ry),R(rz))
    tr=mat('#ffcf5a',.3,emit=3)
    for k,(r,z0) in enumerate(((1.55,.55),(1.35,.3),(1.75,.85))):
        pts=[(r*math.cos(R(a)),r*.55*math.sin(R(a))+.2,z0+(a+10)/210*1.6) for a in range(-10,200,14)];n=len(pts);tube(pts,.03,tr,[.1+1.3*math.sin(math.pi*i/(n-1)) for i in range(n)])
    bokeh(['#ffb13b','#ff6a2b','#ffe08a'],60,e=8)
    for _ in range(40):ell((random.uniform(-1.8,1.8),random.uniform(-1.5,1.5),random.uniform(0,3.6)),random.uniform(.01,.03),tr,seg=8)
    light((-3,-5,4.5),800,2.4,'#fff6ea',(0,0,1.8));light((3,2.5,3.5),700,2,'#ff7a2b');light((-3,3,2),420,2,'#ffd24a');light((0,-6,1.5),90,4)
    camera()
def second():
    world('#3d0326','#ff5f8e',.7);ground(mat('#8e123f',.25,coat=.6,bump=.05),-.1,.0)
    gem=mat('#ff1f55',.06,coat=1,trans=.35,sss=.3,ior=1.6);gold=GOLD();H=heart()
    puff(H,.5,gem,(0,0,1.95),1.0)
    tube([(x*1.03,.0,z*1.03) for x,z in H],.075,gold,cyclic=True).location=(0,.02,1.95)
    fe=mat('#fff4ea',.45,sss=.2,coat=.15);fg=mat('#ffd9b8',.45,sss=.2)
    leaf=[(.16*math.sin(R(a))*(1.0-.28*math.cos(R(a))),.5*math.cos(R(a))) for a in range(0,360,10)]
    for s in (1,-1):
        for row,(n,L,y) in enumerate(((7,1.15,.42),(6,.85,.33),(5,.55,.24))):
            for i in range(n):
                a=66-i*19+row*5;LL=L*(1-.075*i);d=Vector((math.cos(R(a))*s,0,math.sin(R(a))))
                c=Vector((s*(.72+.03*i),y+i*.014,2.25-i*.1))+d*LL*.5
                o=shape(leaf,.012,fg if row==1 else fe,tuple(c),(90,s*(90-a),0),.022);o.scale=(1.0-.04*i,LL,1)
    st=mat('#fff3c4',.3,emit=4)
    def star(loc,s):shape([(math.cos(R(90+45*i))*(s if i%2==0 else s*.22),math.sin(R(90+45*i))*(s if i%2==0 else s*.22)) for i in range(8)],.01,st,loc,bevel=.004)
    for l,s in (((-.95,-.6,2.85),.17),((1.0,-.6,2.75),.12),((.62,-.8,1.15),.1),((-.7,-.7,1.05),.13)):star(l,s)
    # soft clouds under it
    cl=mat('#ffd9e6',.9,sss=.6,bump=.3,bscale=5)
    for _ in range(46):ell((random.uniform(-2.2,2.2),random.uniform(.1,2.2),random.uniform(-.05,.42)),random.uniform(.22,.5),cl,seg=24)
    bokeh(['#ff9ec0','#ffd6a0','#ff5f8e'],50,e=6)
    light((-2.6,-4,5),480,1.6,'#fff2f0',(0,0,1.8));light((3,2.5,3.5),700,2,'#ff5fa8');light((-3,3,2),400,2,'#ffb060');light((0,-6,2),70,4)
    camera()
def times2():
    world('#2b0a5e','#a13fe0',.85);ground(mat('#4a1690',.25,coat=.6),-.05,0)
    gold=mat('#ffb51e',.27,1);dark=mat('#c4122f',.25,coat=1)
    text('×2',2.15,.2,gold,(0,0,1.95),(90,0,0),.06);text('×2',2.15,.13,dark,(0,.26,1.95),(90,0,0),.16)
    def coin(loc,rot,r=.34):
        cyl(loc,r,.08,gold,rot,.018);o=tor(loc,r*.8,.022,gold,rot)
        o.location=loc;t=tor(loc,r*.97,.03,gold,rot)
    for i in range(30):
        x=random.uniform(-1.6,1.6);y=random.uniform(-.7,1.6);coin((x,y,.05+random.random()*.28*(1.4-abs(x)*.6)),(random.uniform(-28,28),random.uniform(-28,28),random.uniform(0,90)),random.uniform(.24,.33))
    for l,r in (((-1.2,-.5,2.9),(60,30,0)),((1.25,.3,3.0),(100,-30,20)),((1.3,-.9,1.1),(70,-40,0)),((-1.35,-.3,1.0),(110,35,0))):coin(l,r,.24)
    bokeh(['#fff0b0','#ffb52b'],70,e=9)
    light((-3,-4,5),520,2,'#fff6e0',(0,0,1.8));light((3,2.5,3.5),700,2,'#ff7ad0');light((-3,3,2.5),500,2,'#8a9bff');light((0,-3,6),200,3);light((-1.5,-8,3.4),260,3.5,'#fff0cc',(0,0,1.9))
    camera()
def fox():
    world('#ffcf7a','#e2742a',.75);ground(mat('#6b3c1a',.9,bump=.9,bscale=14,col2='#8f5a25'),0,.12)
    o1='#e2560f';w='#fff3e2';dk='#3a1c12'
    Mo,Mw,Md=mat(o1,.8),mat(w,.8),mat(dk,.8);Ho,Hw,Hd=hairmat(o1),hairmat(w),hairmat(dk)
    def F(o,h,n=5000,L=.07,c=14):return fur(o,h,n,L,c)
    F(ell((0,.12,.72),(.52,.46,.72),Mo),Ho,7000)                       # body
    F(ell((0,-.24,.78),(.32,.2,.5),Mw),Hw,4000,.09)                    # chest
    F(ell((0,-.12,1.78),(.66,.56,.54),Mo),Ho,9000)                     # head
    for s in (1,-1):
        F(ell((s*.32,-.38,1.6),(.32,.28,.25),Mw),Hw,4000,.07)          # cheeks
        F(cone((s*.42,-.02,2.36),.25,.03,.62,Mo,(0,s*16,0),.05),Ho,3500,.05)
        F(cone((s*.415,-.12,2.33),.15,.02,.44,Md,(6,s*16,0),.05),Hd,1500,.04)
        ell((s*.25,-.6,1.86),(.115,.07,.14),mat('#1c0f0a',.05,coat=1));ell((s*.25-.035,-.67,1.92),.032,mat('#ffffff',.1,emit=2));ell((s*.25+.03,-.665,1.81),.016,mat('#ffffff',.1,emit=1))
        F(ell((s*.3,-.3,.16),(.17,.24,.15),Md),Hd,2000,.04)            # paws
        F(ell((s*.42,.0,.4),(.25,.36,.36),Mo),Ho,3000)
    F(ell((0,-.62,1.58),(.2,.26,.15),Mw),Hw,3000,.04)                  # muzzle
    ell((0,-.88,1.65),(.085,.06,.065),mat('#160b08',.12,coat=1))
    # tail
    for i,(x,y,z,r) in enumerate(((.5,.45,.35,.2),(.72,.42,.5,.26),(.9,.36,.75,.31),(1.0,.3,1.05,.32),(1.0,.26,1.35,.28))):F(ell((x,y,z),r,Mo),Ho,2600,.12)
    F(ell((.95,.24,1.62),(.21,.2,.24),Mw),Hw,2600,.12)
    # an acorn between the paws
    ell((0,-.62,.2),(.13,.13,.17),mat('#c98a3a',.25,coat=.8));ell((0,-.62,.3),(.15,.15,.09),mat('#6e4320',.7,bump=1,bscale=40));cyl((0,-.62,.41),.018,.09,mat('#4a2c14'))
    lm=[mat(c,.55,sss=.2) for c in ('#d9501c','#f0902a','#c4301a','#f2c23a')]
    def leaf(l,r,s):
        p=[]
        for i in range(40):
            t=2*math.pi*i/40;rad=.55+.32*abs(math.cos(2.5*t))+.1*math.cos(t*5);p.append((rad*math.sin(t),rad*math.cos(t)))
        shape(p,.004,random.choice(lm),l,r,.006,s)
    for _ in range(190):leaf((random.uniform(-2.6,2.6),random.uniform(-1.8,3.5),.07+random.random()*.08),(random.uniform(-25,25),random.uniform(-25,25),random.uniform(0,360)),random.uniform(.09,.17))
    for _ in range(16):leaf((random.uniform(-1.8,1.8),random.uniform(.7,2.6),random.uniform(.6,3.6)),(random.uniform(0,180),random.uniform(0,90),random.uniform(0,360)),random.uniform(.06,.11))
    tm=mat('#5a3219',.9,bump=1,bscale=6,col2='#3a1f10')
    for x,y in ((-1.9,3.2),(2.1,3.8),(-.9,6.5),(3.6,7),(-3.6,6),(1.0,8)):cyl((x,y,3),.28+.05*abs(x),8,tm,(0,random.uniform(-4,4),0),0)
    bokeh(['#ffd777','#ff9d3a','#fff0b5'],80,e=6)
    light((-2.4,-5,4.4),700,1.8,'#fff2e0',(0,0,1.4));light((2.6,2.6,3.6),900,1.6,'#ffb050');light((-3,2.5,2.6),500,2,'#ffd890');light((0,-6,1.6),60,4)
    camera(at=1.02,z=1.7,lens=70);bpy.context.scene.camera.location.x=.2
def bell():
    world('#0b1240','#5a3fa8',.8);ground(mat('#2b2a6e',.35,coat=.4,bump=.1),-.05,0)
    gold=mat('#ffb92b',.14,1);red=mat('#c4122f',.35,sheen=.6,coat=.3)
    prof=[(0,1.5),(.12,1.5),(.3,1.44),(.43,1.28),(.49,1.02),(.54,.72),(.64,.45),(.82,.24),(.98,.12),(1.0,.05),(.96,0),(.88,.04),(.74,.16),(.56,.38),(.44,.7),(.38,1.1),(0,1.3)]
    lathe(prof,gold,(0,0,1.0),(0,-14,0))
    e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);e.location=(0,0,1.0);e.rotation_euler=(0,R(-14),0)
    for o in (tor((0,0,.17),.93,.028,gold),tor((0,0,.52),.625,.022,gold),tor((0,0,1.18),.47,.02,gold),tor((0,0,1.66),.17,.05,gold,(90,0,0)),ell((.12,0,-.05),.19,gold),cyl((.08,0,.2),.035,.5,gold)):o.parent=e
    for i in range(12):
        a=2*math.pi*i/12;o=ell((.75*math.cos(a),.75*math.sin(a),.34),.035,gold,seg=16);o.parent=e
    for s in (1,-1):
        o=tor((s*.3,-.1,1.56),.2,.075,red,(90,0,0));o.scale=(1.25,.8,.9);o.rotation_euler=(R(90),R(-s*18),0);o.parent=e
        t=tube([(s*.05,-.12,1.5),(s*.18,-.42,1.3),(s*.3,-.55,1.05),(s*.44,-.72,.8)],.06,red,[1,1.1,1.2,.9]);t.scale=(1,1,1);t.parent=e
    o=ell((0,-.16,1.55),(.11,.1,.1),red);o.parent=e
    ring=mat('#ffe27a',.3,emit=2.5)
    for s in (1,-1):
        for k,r in enumerate((1.25,1.5)):
            a0=8 if s>0 else 172;pts=[(r*math.cos(R(a0+s*a))*1,.1,1.55+r*math.sin(R(a0+s*a))) for a in range(-22,30,6)];n=len(pts);tube(pts,.028,ring,[.2+math.sin(math.pi*i/(n-1)) for i in range(n)])
    st=mat('#fff5cc',emit=5)
    for _ in range(90):ell((random.uniform(-5,5),random.uniform(6,10),random.uniform(.6,7)),random.uniform(.01,.045),st,seg=8)
    ell((-1.35,8,4.0),.5,mat('#fff2c4',.8,emit=2.2))
    cl=mat('#8f86d8',.9,sss=.5,bump=.3,bscale=5)
    for _ in range(50):ell((random.uniform(-2.6,2.6),random.uniform(.6,3),random.uniform(-.1,.3)),random.uniform(.22,.5),cl,seg=24)
    light((-3,-4,5),520,2,'#fff4e0',(0,0,1.7));light((3,2.5,3.5),800,2,'#8a6bff');light((-3,3,2.5),500,2,'#4fa8ff');light((0,-6,2),120,5)
    camera()
def storm():
    world('#0b1628','#4c6f96',.7);ground(mat('#1c2c3c',.12,coat=.8,bump=.25,bscale=3),0,.05)
    cl=mat('#8d9db4',.95,sss=.5,bump=.5,bscale=4);cd=mat('#3e4b63',.95,sss=.4,bump=.5,bscale=4)
    import itertools
    def cloud(cx,cy,cz,s,m,n=46):
        for _ in range(n):
            a=random.uniform(0,2*math.pi);r=random.random()**.5;x=r*math.cos(a);y=r*math.sin(a);h=(1-r*r)**.5
            ell((cx+x*1.35*s,cy+y*.7*s,cz+random.uniform(-.12,.75)*h*s),random.uniform(.24,.42)*s*(.7+.4*h),m,seg=28)
    cloud(0,.1,2.5,1.0,cl,70);cloud(-1.7,2.2,3.1,1.3,cd);cloud(1.9,2.6,3.0,1.4,cd);cloud(0,4.5,3.9,2,cd)
    bolt=mat('#ffc814',.25,emit=1.9)
    P=[(.12,1.0),(-.42,.02),(-.06,.06),(-.3,-.95),(.44,.24),(.1,.2),(.46,1.0)]
    shape(P,.1,bolt,(.02,-.42,1.42),bevel=.05,scale=.98);shape(P,.04,mat('#ffffff',emit=5),(.02,-.4,1.42),bevel=.09,scale=.98)
    rain=mat('#bfe0ff',.05,trans=.9,emit=.25)
    for _ in range(150):
        x,y,z=random.uniform(-2,2),random.uniform(-1.6,3),random.uniform(.05,2.4);o=ell((x,y,z),(.009,.009,random.uniform(.06,.16)),rain,(0,8,0),seg=8)
    for _ in range(16):
        x,y=random.uniform(-1.6,1.6),random.uniform(-1.4,1.4);tor((x,y,.045),random.uniform(.08,.24),.008,mat('#cfe8ff',.05,emit=.3)).scale.z=.4
    # a toy bike wheel blown over at the front
    point((0,-.9,1.4),160,'#ffd84a',.2);point((0,.4,2.0),90,'#a9c8ff',.3)
    light((-3,-4,5),330,2,'#d9e8ff',(0,0,2.2));light((3,2.5,4),600,2,'#5b8cff',(0,0,2.4));light((-3,3,3),350,2,'#9fc0ff',(0,0,2.4))
    camera(at=1.6,z=1.7)
def honey():
    world('#1f8cff','#c8ecff',1.1);ground(mat('#3f7d2a',.8,bump=.8,bscale=20,col2='#6aa53a'),-.04,.08)
    pot=mat('#d9772e',.28,coat=1,bump=.12,bscale=5,col2='#b9551c',cscale=2);hon=mat('#ff9d00',.06,trans=.25,sss=.5,coat=1,emit=.12);wood=mat('#c08a4e',.5,bump=.5,bscale=8,col2='#99642f',cscale=6)
    lathe([(0,0),(.55,0),(.78,.12),(.95,.42),(.98,.75),(.88,1.08),(.72,1.26),(.7,1.34),(.8,1.4),(.82,1.5),(.74,1.55),(.64,1.5),(.62,1.3),(0,1.2)],pot,(0,.1,.12))
    cyl((0,.1,1.6),.68,.12,hon,(0,0,0),.05)
    for a,L,r in ((-100,.62,.11),(-72,.34,.09),(-128,.4,.1),(-45,.75,.1),(-150,.22,.08)):
        x,y=.82*math.cos(R(a)),.82*math.sin(R(a))+.1
        k=1.13;tube([(x*.8,y*.8,1.68),(x*1.0,y*1.0,1.68),(x*1.02,y*1.02,1.5),(x*k,y*k-.02,1.5-L*.5),(x*(k+.06),y*(k+.06)-.03,1.5-L)],r,hon,[1,1.1,.9,.85,1.2]);ell((x*(k+.06),y*(k+.06)-.03,1.5-L),(r*1.25,r*1.2,r*1.4),hon)
    # a cream label
    lab=mat('#fff3d2',.6);
    t=text('HONEY',.4,.03,mat('#ffe9b8',.35,coat=.6),(0,-.89,.7),(98,0,0),.012)
    # dipper
    e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);e.location=(.42,-.05,2.25);e.rotation_euler=(R(8),R(-150),0)
    cyl((0,0,-.55),.05,1.3,wood).parent=e
    for i in range(6):cyl((0,0,.12+i*.09),.13+.09*math.sin(math.pi*(i+.7)/6.4),.055,wood,bevel=.018).parent=e
    # bees
    yb=mat('#ffc21c',.6,sheen=.5);bk=mat('#23150c',.5,sheen=.5);wg=mat('#eaf6ff',.1,trans=.85)
    for (x,y,z,s,f) in ((-1.05,-.5,2.55,1,1),(1.15,-.3,2.9,.8,-1),(1.25,-.9,1.25,.75,-1)):
        E=bpy.data.objects.new('b',None);bpy.context.collection.objects.link(E);E.location=(x,y,z);E.scale=(s*f,s,s);E.rotation_euler=(0,R(-12*f),R(-25*f))
        for o in (ell((0,0,0),(.26,.19,.19),yb),ell((-.06,0,0),(.05,.196,.196),bk),ell((-.17,0,0),(.045,.155,.155),bk),ell((.06,0,0),(.03,.19,.19),bk),ell((.25,0,.02),.13,yb),ell((.33,-.075,.05),.032,mat('#120a06',.05,coat=1)),ell((-.02,-.1,.25),(.1,.03,.2),wg,(18,-20,0)),ell((-.02,.1,.25),(.1,.03,.2),wg,(-18,-20,0)),tube([(.32,-.04,.12),(.38,-.06,.2),(.43,-.07,.21),(.45,-.07,.2)],.01,bk)):o.parent=E
    pet=[mat(c,.5,sss=.3) for c in ('#ffffff','#ff9ec0','#c9a0ff')];yc=mat('#ffc21c',.7)
    for _ in range(34):
        x,y=random.uniform(-2.4,2.4),random.uniform(-1.5,4)
        if abs(x)<1.05 and y<1.4 and y>-1.1:continue
        z=random.uniform(.18,.4);tube([(x,y,0),(x,y,z*.5),(x,y,z)],.012,mat('#2f6a22'));p=random.choice(pet);s=random.uniform(.05,.08)
        for i in range(7):a=2*math.pi*i/7;ell((x+s*1.1*math.cos(a),y-.02+s*.4*math.sin(a),z+s*1.1*math.sin(a)*.9),(s*.6,s*.35,s*.6),p,seg=12)
        ell((x,y-.05,z),s*.55,yc,seg=12)
    gm=[mat(c,.7,sss=.2) for c in ('#4c9a30','#377a24','#7dbb45')]
    for _ in range(420):
        x,y=random.uniform(-2.6,2.6),random.uniform(-1.9,4);h=random.uniform(.12,.34);l=random.uniform(-.09,.09);tube([(x,y,-.03),(x+l*.4,y,h*.6),(x+l,y,h)],.014,random.choice(gm),[1,.7,.05])
    for x,y,s in ((-3.4,8,1.5),(2.8,9,1.8),(.2,11,2)):ell((x,y,1),(s*1.3,s,s),mat('#5fa548',.9,bump=1,bscale=3))
    light((-3,-4,5.5),620,1.6,'#fff4d8',(0,0,1.2));light((3,2.5,4),700,2,'#ffe08a');light((-3,3,2.5),350,2,'#bfe4ff');light((0,-6,2),70,4)
    camera(at=1.12,z=2.0,lens=70)
if __name__=='__main__':
    import kit
    kit.THREADS=int(sys.argv[2])
    q=sys.argv[3].split('x')
    for n in sys.argv[1].split(','):
        reset();globals()[n]();render(f'{n}.png',int(q[0]),int(q[1]),int(q[2]))
