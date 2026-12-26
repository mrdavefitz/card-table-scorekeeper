# Card art kit: small lit 3D scenes, path traced (Cycles).
import bpy, math, random, sys
from mathutils import Vector
R=math.radians
def srgb(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); random.seed(7)
def mat(col,rough=.45,metal=0,coat=0,trans=0,emit=0,sss=0,bump=0,bscale=12,ior=1.45,col2=None,cscale=4,sheen=0,aniso=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF']
    b.inputs['Base Color'].default_value=srgb(col);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.08;b.inputs['Transmission Weight'].default_value=trans;b.inputs['IOR'].default_value=ior
    b.inputs['Sheen Weight'].default_value=sheen
    if sss: b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(.3,.15,.08);b.inputs['Subsurface Scale'].default_value=.3
    if emit: b.inputs['Emission Color'].default_value=srgb(col);b.inputs['Emission Strength'].default_value=emit
    if bump or col2:
        t=n.new('ShaderNodeTexCoord')
    if bump:
        no=n.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=bscale;no.inputs['Detail'].default_value=6;bu=n.new('ShaderNodeBump');bu.inputs['Strength'].default_value=bump;bu.inputs['Distance'].default_value=.05
        l.new(t.outputs['Object'],no.inputs['Vector']);l.new(no.outputs['Fac'],bu.inputs['Height']);l.new(bu.outputs['Normal'],b.inputs['Normal'])
    if col2:
        no=n.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=cscale;no.inputs['Detail'].default_value=5;ra=n.new('ShaderNodeValToRGB')
        ra.color_ramp.elements[0].position=.38;ra.color_ramp.elements[1].position=.62;ra.color_ramp.elements[0].color=srgb(col);ra.color_ramp.elements[1].color=srgb(col2)
        l.new(t.outputs['Object'],no.inputs['Vector']);l.new(no.outputs['Fac'],ra.inputs['Fac']);l.new(ra.outputs['Color'],b.inputs['Base Color'])
    return m
def fin(o,m,smooth=True,bevel=0,sub=0):
    if m:o.data.materials.clear();o.data.materials.append(m)
    if smooth and o.type=='MESH':
        for p in o.data.polygons:p.use_smooth=True
    if bevel:
        x=o.modifiers.new('b','BEVEL');x.width=bevel;x.segments=4;x.limit_method='ANGLE';x.angle_limit=R(35)
        if not smooth: pass
        else:
            w=o.modifiers.new('wn','WEIGHTED_NORMAL')
    if sub: x=o.modifiers.new('s','SUBSURF');x.levels=x.render_levels=sub
    return o
def ell(loc,s,m,rot=(0,0,0),seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,location=loc,rotation=[R(a) for a in rot]);o=bpy.context.object
    o.scale=(s,)*3 if isinstance(s,(int,float)) else s;return fin(o,m)
def cyl(loc,r,h,m,rot=(0,0,0),bevel=.02,v=64):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=h,location=loc,rotation=[R(a) for a in rot]);return fin(bpy.context.object,m,True,bevel)
def cone(loc,r1,r2,h,m,rot=(0,0,0),bevel=.03,v=48):
    bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r1,radius2=r2,depth=h,location=loc,rotation=[R(a) for a in rot]);return fin(bpy.context.object,m,True,bevel)
def box(loc,s,m,rot=(0,0,0),bevel=.04):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=[R(a) for a in rot]);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False);return fin(o,m,True,bevel)
def tor(loc,r,t,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=96,minor_segments=24,location=loc,rotation=[R(a) for a in rot]);return fin(bpy.context.object,m)
def lathe(prof,m,loc=(0,0,0),rot=(0,0,0),steps=96):
    me=bpy.data.meshes.new('l');o=bpy.data.objects.new('l',me);bpy.context.collection.objects.link(o)
    v=[(r*math.cos(2*math.pi*i/steps),r*math.sin(2*math.pi*i/steps),z) for i in range(steps) for r,z in prof];k=len(prof)
    f=[(i*k+j,((i+1)%steps)*k+j,((i+1)%steps)*k+j+1,i*k+j+1) for i in range(steps) for j in range(k-1)]
    me.from_pydata(v,[],f);me.validate();o.location=loc;o.rotation_euler=[R(a) for a in rot];fin(o,m);
    x=o.modifiers.new('w','WELD');x.merge_threshold=.0005;x=o.modifiers.new('s','SUBSURF');x.levels=x.render_levels=1;return o
def tube(pts,r,m,radii=None,cyclic=False):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=8;c.resolution_u=16;c.use_fill_caps=True
    s=c.splines.new('NURBS' if len(pts)>3 else 'POLY');s.points.add(len(pts)-1)
    for i,p in enumerate(pts):s.points[i].co=(*p,1);s.points[i].radius=radii[i] if radii else 1
    if len(pts)>3:s.order_u=3;s.use_endpoint_u=True
    s.use_cyclic_u=cyclic
    o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);c.materials.append(m);return o
def shape(pts,depth,m,loc=(0,0,0),rot=(90,0,0),bevel=.05,scale=1,holes=()):
    c=bpy.data.curves.new('sh','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=depth/2;c.bevel_depth=bevel;c.bevel_resolution=5
    for ps in (pts,*holes):
        s=c.splines.new('POLY');s.points.add(len(ps)-1);s.use_cyclic_u=True
        for i,p in enumerate(ps):s.points[i].co=(p[0]*scale,p[1]*scale,0,1)
    o=bpy.data.objects.new('sh',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=[R(a) for a in rot];c.materials.append(m);return o
def text(t,size,depth,m,loc,rot=(90,0,0),bevel=.03,m2=None):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.font=bpy.data.fonts.load(__file__.rsplit('/',1)[0]+'/fred.ttf',check_existing=True);c.size=size;c.extrude=depth;c.bevel_depth=bevel;c.bevel_resolution=5;c.align_x='CENTER';c.align_y='CENTER';c.resolution_u=16
    o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=[R(a) for a in rot]
    c.materials.append(m);return o
def light(loc,e,size,col='#ffffff',at=(0,0,1.2),spread=None):
    d=bpy.data.lights.new('l','AREA');d.energy=e;d.size=size;d.color=srgb(col)[:3];o=bpy.data.objects.new('l',d);bpy.context.collection.objects.link(o);o.location=loc
    o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    if spread:d.spread=R(spread)
    return o
def point(loc,e,col,r=.1):
    d=bpy.data.lights.new('p','POINT');d.energy=e;d.color=srgb(col)[:3];d.shadow_soft_size=r;o=bpy.data.objects.new('p',d);bpy.context.collection.objects.link(o);o.location=loc;return o
def world(top,bot,strength=.6):
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;w.use_nodes=True;n=w.node_tree.nodes;l=w.node_tree.links;b=n['Background'];b.inputs[1].default_value=strength
    t=n.new('ShaderNodeTexCoord');s=n.new('ShaderNodeSeparateXYZ');r=n.new('ShaderNodeValToRGB');mr=n.new('ShaderNodeMapRange');mr.inputs[1].default_value=-.15;mr.inputs[2].default_value=.45
    r.color_ramp.elements[0].color=srgb(bot);r.color_ramp.elements[1].color=srgb(top)
    l.new(t.outputs['Generated'],s.inputs[0]);l.new(s.outputs['Z'],mr.inputs[0]);l.new(mr.outputs[0],r.inputs[0]);l.new(r.outputs[0],b.inputs[0])
def ground(m,z=0,amp=.15,scale=1.2,size=30,seed=0):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=220,y_subdivisions=220,size=size,location=(0,6,z));o=bpy.context.object;fin(o,m)
    t=bpy.data.textures.new('g','CLOUDS');t.noise_scale=scale;x=o.modifiers.new('d','DISPLACE');x.texture=t;x.strength=amp;x.mid_level=.5;return o
def _bokeh(cols,n,y=(7,16),x=(-5,5),z=(.3,7),e=6,r=(.05,.13)):
    ms=[mat(c,emit=e*.45) for c in cols]
    for _ in range(n):ell((random.uniform(*x),random.uniform(*y),random.uniform(*z)),random.uniform(*r),random.choice(ms),seg=12)
def bokeh(cols,n,**k):_bokeh(cols,n//2,**k)
def fur(o,m,n=9000,length=.09,child=5,comb=(0,-.15,-.75)):
    """Short combed fur, one curve per hair."""
    import numpy as np
    bpy.context.view_layer.update();rng=np.random.default_rng(len(bpy.data.objects))
    me=o.data;M=np.array(o.matrix_world);me.calc_loop_triangles();V=np.array([v.co[:] for v in me.vertices]);N=np.array([v.normal[:] for v in me.vertices]);T=np.array([t.vertices[:] for t in me.loop_triangles])
    W=V@M[:3,:3].T+M[:3,3];NW=N@np.linalg.inv(M[:3,:3]);NW/=np.linalg.norm(NW,axis=1,keepdims=True)
    A=np.linalg.norm(np.cross(W[T[:,1]]-W[T[:,0]],W[T[:,2]]-W[T[:,0]]),axis=1);c=int(n*child);t=rng.choice(len(T),c,p=A/A.sum());b=rng.random((c,2));b=np.where(b.sum(1,keepdims=True)>1,1-b,b);w=np.c_[1-b.sum(1),b]
    p=(W[T[t]]*w[:,:,None]).sum(1);q=(NW[T[t]]*w[:,:,None]).sum(1);q/=np.linalg.norm(q,axis=1,keepdims=True)
    g=np.array(comb);g=g-(q@g)[:,None]*q;L=length*rng.uniform(.65,1.15,(c,1));j=rng.normal(0,.16,(c,3));P=np.stack([p-q*.01,p+L*(.33*q*.8+.18*g+.1*j),p+L*(.62*q*.75+.52*g+.4*j),p+L*(.8*q*.7+1.0*g+.8*j)],1)
    h=bpy.data.hair_curves.new('h');h.add_curves([4]*c);h.position_data.foreach_set('vector',P.astype('f').ravel());h.update_tag()
    a=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT');a.data.foreach_set('value',np.tile(np.array([.0046,.004,.0028,.0006],'f'),c))
    h.materials.append(m);ob=bpy.data.objects.new('h',h);bpy.context.collection.objects.link(ob);return o
def puff(pts,depth,m,loc,scale=1,c=(0,-.05),rings=40):
    """A blown-up glossy solid from an outline."""
    n=len(pts);v=[];f=[]
    for i in range(rings+1):
        a=-math.pi/2+math.pi*i/rings;k=max(1e-4,math.cos(a))**.55
        v+=[(((x-c[0])*k+c[0])*scale,depth*math.sin(a),((z-c[1])*k+c[1])*scale) for x,z in pts]
    f=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(rings) for j in range(n)]
    me=bpy.data.meshes.new('p');me.from_pydata(v,[],f);o=bpy.data.objects.new('p',me);bpy.context.collection.objects.link(o);o.location=loc;fin(o,m)
    x=o.modifiers.new('s','SUBSURF');x.levels=x.render_levels=1;return o
def hairmat(col,col2=None):
    m=mat(col,.55,sss=0,sheen=.4);return m
def camera(z=1.9,at=1.42,dist=9,lens=76,f=.7,focus=None):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=(0,-dist,z)
    o.rotation_euler=(Vector((0,0,at))-Vector(o.location)).to_track_quat('-Z','Y').to_euler();c.lens=lens;c.sensor_fit='VERTICAL';c.sensor_height=36
    c.dof.use_dof=True;c.dof.focus_distance=focus or dist-.4;c.dof.aperture_fstop=f;bpy.context.scene.camera=o
def render(path,w=500,h=700,samples=96):
    s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.device='CPU';c.samples=samples;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.use_adaptive_sampling=True;c.adaptive_threshold=.03
    c.max_bounces=10;c.transmission_bounces=10;c.transparent_max_bounces=16;c.sample_clamp_indirect=6;c.caustics_refractive=False;c.caustics_reflective=False
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.resolution_percentage=100;s.render.threads_mode='FIXED';s.render.threads=THREADS
    s.view_settings.view_transform='Khronos PBR Neutral'
    s.view_settings.exposure=EXPO;s.render.image_settings.file_format='PNG';s.render.filepath=path;bpy.ops.render.render(write_still=True)
THREADS=2
EXPO=-.5
