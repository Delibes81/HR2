import os,bpy,math,random,numpy as np
from mathutils import Vector,Matrix,noise
pi=math.pi
D=os.path.dirname(os.path.abspath(__file__))+'/'
def hexc(h,a=1):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c)+(a,)
def reset(w,h,samples=64,env=True):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.samples=samples;c.use_denoising=True;c.device='CPU';c.film_transparent_glass=True;c.max_bounces=12;c.transmission_bounces=10;c.transparent_max_bounces=12
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.film_transparent=True;s.view_settings.view_transform='Standard';s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.use_persistent_data=True
    W=bpy.data.worlds.new('w');s.world=W;W.use_nodes=True;n=W.node_tree.nodes;t=n.new('ShaderNodeTexEnvironment');t.image=bpy.data.images.load(ENV);W.node_tree.links.new(t.outputs[0],n['Background'].inputs[0]);n['Background'].inputs[1].default_value=1.0
    return s
def make_env(p):
    H,Wd=512,1024;y,x=np.mgrid[0:H,0:Wd];u=x/Wd;v=y/H
    def C(h):return np.array(hexc(h)[:3])
    im=np.ones((H,Wd,3))*C('#cdb6f5')*.55
    im=im*(1-(v[...,None]>.55)*.55)
    def box(cu,cv,w,h,col,k,soft=.012):
        d=np.minimum(abs(u-cu),1-abs(u-cu));m=1/(1+np.exp((d-w/2)/soft))*1/(1+np.exp((abs(v-cv)-h/2)/soft));im[:]=im*(1-m[...,None])+m[...,None]*np.array(col)*k
    W1=(1,1,1)
    box(.12,.30,.16,.34,W1,5.5);box(.42,.24,.07,.42,W1,4);box(.62,.4,.1,.3,C('#ff5a2b'),2.4);box(.86,.42,.1,.36,C('#f655a6'),2.6);box(.28,.45,.05,.3,C('#e6f01e'),2.2);box(.5,.06,.8,.08,W1,3);box(.75,.7,.2,.1,C('#e6f01e'),1.2);box(.2,.72,.2,.12,C('#ff5a2b'),1);box(.0,.55,.04,.3,C('#4b0a14'),.3);box(.52,.55,.05,.4,C('#4b0a14'),.2)
    a=np.ones((H,Wd,4),np.float32);a[...,:3]=im[::-1];i=bpy.data.images.new('e',Wd,H,float_buffer=True);i.pixels.foreach_set(a.ravel());i.filepath_raw=p;i.file_format='HDR';i.save()
ENV=D+'env.hdr'
def mat(name,col='#ffffff',rough=.4,metal=0,trans=0,ior=1.45,coat=0,img=None,emis=0,sss=0,bump=None):
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;p=nt.nodes['Principled BSDF'];I=p.inputs;I['Base Color'].default_value=hexc(col);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal;I['Transmission Weight'].default_value=trans;I['IOR'].default_value=ior;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.04;I['Subsurface Weight'].default_value=sss
    if sss:I['Subsurface Radius'].default_value=(.1,.05,.05)
    if img:
        t=nt.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(img);nt.links.new(t.outputs[0],I['Base Color'])
    if emis:I['Emission Color'].default_value=hexc(col);I['Emission Strength'].default_value=emis
    return m
def mesh(name,v,f,m=None,uv=None,smooth=True):
    d=bpy.data.meshes.new(name);d.from_pydata([tuple(p) for p in v],[],f);d.validate();o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o)
    if uv:
        l=d.uv_layers.new()
        for lp in d.loops:l.data[lp.index].uv=uv[lp.vertex_index]
    if smooth:
        for p in d.polygons:p.use_smooth=True
    if m:d.materials.append(m)
    return o
def grid(fn,nu,nv,name,m,uvfn=None,closeu=False,smooth=True):
    v=[];uv=[]
    for j in range(nv+1):
        for i in range(nu+(0 if closeu else 1)):
            v.append(fn(i/nu,j/nv));uv.append(uvfn(i/nu,j/nv) if uvfn else(i/nu,j/nv))
    w=nu if closeu else nu+1;f=[(j*w+i,j*w+(i+1)%w,(j+1)*w+(i+1)%w,(j+1)*w+i) for j in range(nv) for i in range(nu)]
    return mesh(name,v,f,m,uv,smooth)
def tube(pts,r,m,closed=False,name='tube'):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=8;c.use_fill_caps=True;s=c.splines.new('POLY');s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts):p.co=(*q,1)
    s.use_cyclic_u=closed;s.use_smooth=True;o=bpy.data.objects.new(name,c);bpy.context.collection.objects.link(o);c.materials.append(m);return o
def parent(objs,name='g'):
    e=bpy.data.objects.new(name,None);bpy.context.collection.objects.link(e)
    for o in objs:o.parent=e
    return e
def cam(loc,target,lens=70):
    c=bpy.data.cameras.new('c');c.lens=lens;o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=o;return o
def light(loc,target,size,power,col='#ffffff'):
    l=bpy.data.lights.new('l','AREA');l.size=size;l.energy=power;l.color=hexc(col)[:3];o=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;return o
def render(p):
    bpy.context.scene.render.filepath=p;bpy.ops.render.render(write_still=True)
# ---- objetos (cámara mira hacia +Y, Z arriba) ----
def sobre(k,seed=1):
    m=mat('s'+k,rough=.27,img=D+f't_{k}.png',coat=.25);m.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=.18
    H=3.05;W=1.0
    def sf(sg):
        def fn(u,v):
            x=u*2-1;z=(v-.5)*H;e=min(v,1-v);cr=.045
            env=0 if e<cr else min(1,((e-cr)/.13))**.6
            wd=W/2*(1-.055*env);th=.235*env*max(0,1-abs(x)**2.4)**.62
            y=th*sg
            if e<cr:y+=.012*math.sin(e*H*2*pi/.032)*sg*.5
            if e==0:z+=(1 if v>.5 else -1)*.028*(1-abs((u*14)%1*2-1))
            k1=math.exp(-((e-cr)/.10)**2) if e>=cr else 0
            n=noise.noise(Vector((x*3.2+seed*7,z*.55,sg*3+seed)));n2=noise.noise(Vector((x*6+seed*3,z*1.6+2,seed)))
            y+=sg*(k1*.10*n*(1-abs(x)**6)+env*.022*n2*(1-abs(x)**4))
            y+=.03*math.sin(z*.9+seed)
            return(x*wd,y,z)
        return fn
    a=grid(sf(-1),70,220,'sf',m);b=grid(sf(1),70,220,'sb',m,uvfn=lambda u,v:(1-u,v))
    for f in b.data.polygons:f.flip()
    return parent([a,b],'sobre')
def caja(k,n=5):
    m=mat('bx',rough=.38,img=D+f'b_{k}.png',coat=.15);c='#f8a71f' if k=='n' else '#e2e312';side=mat('bs',c,rough=.42,coat=.1);ins=mat('bi','#4b0a14',rough=.6);W,H,Hb,Dp,t=2.9,2.9,3.5,1.25,.045;o=[]
    def slab(p,m2,uv=None):
        o1=mesh('sl',p,[(0,1,2,3)],m2,uv,False);md=o1.modifiers.new('s','SOLIDIFY');md.thickness=t;md.offset=0;b=o1.modifiers.new('b','BEVEL');b.width=.018;b.segments=3;o.append(o1)
    x,y=W/2,Dp/2
    slab([(-x,-y,0),(x,-y,0),(x,-y,H),(-x,-y,H)],m,[(0,0),(1,0),(1,1),(0,1)])
    slab([(-x,y,0),(x,y,0),(x,y,Hb),(-x,y,Hb)],ins)
    for s in(-1,1):slab([(s*x,-y,0),(s*x,y,0),(s*x,y,Hb),(s*x,-y,H)],side)
    slab([(-x,-y,0),(x,-y,0),(x,y,0),(-x,y,0)],side)
    for i in range(n):
        s=sobre(k,i+2);s.scale=(.6,.6,.6);s.location=(-1.10+i*(2.2/(n-1)),-.14+.24*(i%2),3.0+.16*((i*7)%3)/2);s.rotation_euler=(math.radians(-3+5*(i%2)),math.radians([-4,2,-1,3,5][i%5]),math.radians([6,-8,3,-5,8][i%5]));o.append(s)
    return parent(o,'caja')
def disco(caidas=0,seed=3,lentes=True):
    rnd=random.Random(seed);mr=mat('mir','#f4f0ff',rough=.035,metal=1);dk=mat('dk','#5b4a63',rough=.5,metal=.6);o=[];V=[];F=[];n=26
    def P(la,lo,r):return Vector((r*math.cos(la)*math.sin(lo),-r*math.cos(la)*math.cos(lo),r*math.sin(la)))
    for j in range(n):
        a0=-pi/2+pi*j/n;a1=a0+pi/n;am=(a0+a1)/2;k=max(3,round(2*pi*math.cos(am)/(pi/n)));g=.045
        for i in range(k):
            if caidas and rnd.random()<caidas:continue
            l0=2*pi*i/k;l1=2*pi*(i+1)/k;dl=(l1-l0)*g;da=(a1-a0)*g
            q=[P(a0+da,l0+dl,1),P(a0+da,l1-dl,1),P(a1-da,l1-dl,1),P(a1-da,l0+dl,1)];c=sum(q,Vector())/4;nr=c.normalized();ax=Vector((rnd.uniform(-1,1),rnd.uniform(-1,1),rnd.uniform(-1,1))).normalized();R=Matrix.Rotation(rnd.gauss(0,.022),3,ax);q=[R@(p-c)+c*1.012 for p in q]
            b=len(V);V+=q+[p-nr*.03 for p in q];F+=[(b,b+1,b+2,b+3),(b,b+4,b+5,b+1),(b+1,b+5,b+6,b+2),(b+2,b+6,b+7,b+3),(b+3,b+7,b+4,b)]
    o.append(mesh('tiles',V,F,mr,smooth=False));bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=.985);s=bpy.context.object;s.data.materials.append(dk);o.append(s)
    if lentes:
        fr=mat('fr','#ffffff',rough=.12,coat=1);le=mat('le','#2a0410',rough=.03,coat=1);R=1.07
        def se(cx,t,k=1):
            c,s_=math.cos(t),math.sin(t);e=.72;X=math.copysign(abs(c)**e,c)*.345*k;Y=math.copysign(abs(s_)**e,s_)*.215*k;return cx+X,.17+Y+.10*X*(1 if cx>0 else -1)
        for sg in(-1,1):
            cx=.42*sg;o.append(tube([P(se(cx,2*pi*i/96)[1],se(cx,2*pi*i/96)[0],R) for i in range(96)],.062,fr,True));
            o.append(grid(lambda u,v:tuple(P(se(cx,2*pi*u,v)[1],se(cx,2*pi*u,v)[0],R+.035*(1-v*v))),64,12,'lens',le,closeu=True))
            o.append(tube([P(.235-.05*i/20,sg*(.80+.95*i/20),R+.015) for i in range(21)],.045,fr))
        o.append(tube([P(.215+.03*math.sin(pi*i/10),-.085+.17*i/10,R+.02) for i in range(11)],.055,fr))
    return parent(o,'disco')
def bolsa():
    m=mat('bag','#f655a6',rough=.36,sss=.12,coat=.25);cp=mat('cap','#e6f01e',rough=.16,coat=1)
    def fn(u,v):
        a=2*pi*u;pr=[(0,-.16),(.35,-.17),(.62,-.10),(.74,.05),(.70,.20),(.50,.33),(.30,.40),(.21,.46),(.20,.52)];q=v*(len(pr)-1);i=min(int(q),len(pr)-2);t=q-i;t=t*t*(3-2*t) if 0 else t
        p0=pr[max(0,i-1)];p1=pr[i];p2=pr[i+1];p3=pr[min(len(pr)-1,i+2)]
        cr=lambda a_,b,c,d:.5*((2*b)+(-a_+c)*t+(2*a_-5*b+4*c-d)*t*t+(-a_+3*b-3*c+d)*t**3)
        r=cr(p0[0],p1[0],p2[0],p3[0]);z=cr(p0[1],p1[1],p2[1],p3[1]);f=max(0,min(1,(v-.35)/.4));r*=1+f*.13*math.sin(a*13)+.05*(1-f)*math.sin(a*3+1)
        return(r*math.cos(a),r*math.sin(a),z+.03*math.sin(a*2+.5)*(1-v))
    a=grid(fn,260,70,'bag',m,closeu=True);o=[a]
    bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=.27,depth=.17,location=(0,0,.58));c=bpy.context.object;c.data.materials.append(cp);b=c.modifiers.new('b','BEVEL');b.width=.045;b.segments=5
    for p in c.data.polygons:p.use_smooth=True
    o.append(c);return parent(o,'bolsa')
def halo():
    m=mat('halo','#ffd23a',rough=.10,metal=1,coat=.5);return tube([(.62*math.cos(2*pi*i/120),.62*math.sin(2*pi*i/120),0) for i in range(120)],.062,m,True,'halo')
def luces():
    light((-4,-5,5),(0,0,0),3,420);light((5,-3,2),(0,0,0),2.5,190,'#ffd9ec');light((0,5,4),(0,0,0),3,260,'#efe6ff')
