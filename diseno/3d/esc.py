import sys;sys.path.insert(0,'.')
from lib import *
import lib,os
esc=sys.argv[1].split(',');Q=float(sys.argv[2]);S=int(sys.argv[3])
if not os.path.exists(ENV):bpy.ops.wm.read_factory_settings(use_empty=True);make_env(ENV)
def R(w,h):return reset(int(w*Q),int(h*Q),S)
rad=math.radians
def tortilla():
    m=mat('tort','#f4b63a',rough=.6,sss=.08);nt=m.node_tree;p=nt.nodes['Principled BSDF'];L=nt.links.new;c=nt.nodes.new('ShaderNodeTexCoord');n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.6;n.inputs['Detail'].default_value=6;k=nt.nodes.new('ShaderNodeValToRGB');e=k.color_ramp.elements;e[0].position=.36;e[0].color=hexc('#b8661a');e[1].position=.56;e[1].color=hexc('#ffc24a');L(c.outputs['Object'],n.inputs['Vector']);L(n.outputs[0],k.inputs[0]);L(k.outputs[0],p.inputs['Base Color'])
    n2=nt.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=22;b=nt.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=.25;L(c.outputs['Object'],n2.inputs['Vector']);L(n2.outputs[0],b.inputs['Height']);L(b.outputs[0],p.inputs['Normal']);return m
def cubo(loc,rot,s=.5):
    bpy.ops.mesh.primitive_cube_add(size=s,location=loc,rotation=rot);c=bpy.context.object;b=c.modifiers.new('b','BEVEL');b.width=s*.16;b.segments=6
    for p in c.data.polygons:p.use_smooth=True
    c.data.materials.append(bpy.data.materials.get('ice') or mat('ice','#ffffff',rough=.05,trans=1,ior=1.31));return c
def vasito(loc,h,r0,r1,col,lleno=.7,t=.035,th=.12):
    g=mat('gl','#ffffff',rough=.0,trans=1,ior=1.45);pr=[(0,0),(r0,0),(r1,h),(r1-t,h),(r0-t+(r1-r0)*th/h,th),(0,th)];o=[]
    a=grid(lambda u,v:(lambda q,i:(lambda f,A,B:((A[0]+(B[0]-A[0])*f)*math.cos(2*pi*u),(A[0]+(B[0]-A[0])*f)*math.sin(2*pi*u),A[1]+(B[1]-A[1])*f))(q-i,pr[i],pr[i+1]))(v*5,min(4,int(v*5))),96,60,'vaso',g,closeu=True);o.append(a)
    e=a.modifiers.new('e','EDGE_SPLIT');e.split_angle=rad(40)
    z1=th+(h-th)*lleno;rr=lambda z:r0-t+(r1-r0)*z/h-.006
    lq=mat('lq'+col,col,rough=.06,trans=.12,ior=1.33,emis=.32,sss=.0);P2=[(0,th+.008),(rr(th),th+.008),(rr(z1),z1),(0,z1)]
    b=grid(lambda u,v:(lambda q,i:(lambda f,A,B:((A[0]+(B[0]-A[0])*f)*math.cos(2*pi*u),(A[0]+(B[0]-A[0])*f)*math.sin(2*pi*u),A[1]+(B[1]-A[1])*f))(q-i,P2[i],P2[i+1]))(v*3,min(2,int(v*3))),96,30,'liq',lq,closeu=True);e=b.modifiers.new('e','EDGE_SPLIT');e.split_angle=rad(40);o.append(b)
    p=parent(o,'v');p.location=loc;return p
for e in esc:
    if e in('cruda','santa','spin','tirada'):
        R(900,1000);luces();d=disco(.10 if e=='tirada' else 0);cam((0,-9.2,.55),(0,0,.27),88);d.rotation_euler=(rad(4),rad(-9),rad(-10))
        if e=='cruda':b=bolsa();b.location=(.26,-.12,1.10);b.rotation_euler=(rad(8),rad(15),0);render(D+'o_cruda.png')
        if e=='santa':h=halo();h.location=(.12,0,1.36);h.rotation_euler=(rad(17),rad(9),0);d.rotation_euler=(rad(-3),rad(6),rad(12));render(D+'o_santa.png')
        if e=='tirada':
            d.rotation_euler=(rad(18),rad(-62),rad(-24));b=bolsa();b.scale=(.8,)*3;b.location=(1.0,-.5,-.62);b.rotation_euler=(rad(20),rad(28),0);rn=random.Random(5);mr=bpy.data.materials['mir']
            for i in range(26):
                x,y=rn.uniform(-1.7,1.5),rn.uniform(-1.5,-.3);q=mesh('t',[(-.055,-.055,0),(.055,-.055,0),(.055,.055,0),(-.055,.055,0)],[(0,1,2,3)],mr,smooth=False);q.location=(x,y,-.98+rn.random()*.04);q.rotation_euler=(rn.uniform(-.5,.5),rn.uniform(-.5,.5),rn.random()*6);m=q.modifiers.new('s','SOLIDIFY');m.thickness=.025
            cam((0,-9.2,1.9),(0,0,-.12),84);render(D+'o_tirada.png')
        if e=='spin':
            N=26;b=bolsa();h=halo();a,z=int(sys.argv[4]),int(sys.argv[5]);ez=lambda t:t*t*(3-2*t)
            for i in range(a,z):
                t=i/(N-1);r=ez(t);d.rotation_euler=(rad(4-7*r),rad(-9+15*r),rad(-10-338*r if 1 else 0));q=min(1,t/.42);b.location=(.26+.9*q*q,-.12,1.10+1.9*q*q);b.rotation_euler=(rad(8),rad(15+80*q),rad(60*q));b.hide_render=q>=1
                w=max(0,(t-.55)/.45);k=1-(1-w)**3;h.hide_render=w<=0;h.location=(.12,0,1.36+1.5*(1-k));h.rotation_euler=(rad(17+40*(1-k)),rad(9),0);render(D+f'spin/{i:02d}.png')
    if e in('sn','sl'):R(420,1200);luces();s=sobre(e[1]);s.rotation_euler=(0,0,rad(-14));cam((0,-14,.0),(0,0,0),108);render(D+f'o_{e}.png')
    if e in('cn','cl'):R(1000,1150);luces();c=caja(e[1]);c.rotation_euler=(0,0,rad(-24));c.location=(0,0,-2.05);cam((0,-15,2.6),(0,0,.12),92);render(D+f'o_{e}.png')
    if e=='mix':
        R(1200,1050);luces()
        for i in range(6):
            s=sobre('nl'[i%2],i+1);a=(i-2.5)*13;s.rotation_euler=(rad(-4+3*(i%3)),rad(a),rad(-10+5*(i%3)));x=(i-2.5);s.location=(x*.62,.35*(i%2)-.05*i,-abs(x)*.16)
        cam((0,-15,.3),(0,0,0),92);render(D+'o_mix.png')
    if e=='vaso':
        R(900,1200);luces();vasito((0,0,-1.75),3.3,.78,1.05,'#ff7a1a',.80)
        for l,r in(((-.28,-.3,1.0),(.4,.3,.2)),((.34,-.18,1.12),(.2,.6,.9)),((.02,.3,1.32),(.7,.2,.4)),((-.36,.1,1.42),(.3,.9,.1)),((.3,-.42,.62),(.5,.1,.7))):cubo(l,r,.56)
        s=sobre('n',4);s.scale=(.78,)*3;s.rotation_euler=(rad(4),rad(24),rad(-12));s.location=(1.0,.35,1.15);cam((0,-14,1.9),(0.1,0,.12),92);render(D+'o_vaso.png')
    if e=='hielo':
        R(1000,700);luces();cubo((-.75,0,0),(.4,.3,.5),1.1);cubo((.55,.2,-.05),(.2,.7,.2),1.15);cubo((.0,-.2,.75),(.6,.2,.9),.95);cam((0,-12,1.6),(0,0,.25),95);render(D+'o_hielo.png')
    if e=='tragos':
        R(1000,1150);luces();cs=['#ff5a2b','#e6f01e','#f655a6','#b78cff','#ff5a2b','#e6f01e'];k=0
        for f in range(3):
            for i in range(3-f):vasito(((i-(2-f)/2)*1.02+.04*f,(-.03)*f,-1.75+f*1.17),1.15,.36,.47,cs[(k*2+f)%6],.72);k+=1
        cam((0,-14,1.3),(0,0,.0),92);render(D+'o_tragos.png')
    if e=='taco':
        R(1100,900);luces();sh=tortilla();rn=random.Random(2)
        def T(u,v):
            a=pi*u;r=v*1.7;x=r*math.cos(a);z=r*math.sin(a);return x,z
        for sg in(-1,1):
            g=grid(lambda u,v:(T(u,v)[0]*(1+.012*math.sin(u*40)),sg*(.09+.34*min(1,max(0,T(u,v)[1]/1.7))**.8+.05*noise.noise(Vector((u*7,v*3,sg)))),T(u,v)[1]*(1+.015*math.sin(u*31)) ),90,30,'t',sh);m=g.modifiers.new('s','SOLIDIFY');m.thickness=.07
        mm=[mat('lec','#7fc241',rough=.4),mat('jit','#e8311f',rough=.2,coat=.6),mat('car','#6d3018',rough=.6),mat('ceb','#ffffff',rough=.4)]
        for i in range(150):
            a=rn.uniform(.10,.90)*pi;r=1.7*rn.uniform(.93,1.10);k=rn.choice([0,0,1,2,2,3]);loc=(r*math.cos(a),rn.uniform(-.24,.24),r*math.sin(a))
            if k==0:
                o=grid(lambda u,v:((u-.5)*.5,.10*math.sin(u*14)*(.5+v),(v-.5)*.36+.05*math.sin(u*19)),20,8,'l',mm[0]);o.location=loc;m=o.modifiers.new('s','SOLIDIFY');m.thickness=.015
            else:
                bpy.ops.mesh.primitive_cube_add(size=[0,.22,.26,.13][k],location=loc);o=bpy.context.object;b=o.modifiers.new('b','BEVEL');b.width=.035;b.segments=3;o.data.materials.append(mm[k])
            o.rotation_euler=(rn.random()*3,rn.random()*3,rn.random()*3)
        h=halo();h.location=(0,0,2.42);h.rotation_euler=(rad(18),rad(-8),0);h.scale=(1.05,)*3;cam((-2.2,-13,2.4),(0,0,1.12),88);render(D+'o_taco.png')
    if e in('agua','mezcla'):
        R(700,1000);luces();vasito((0,0,-1.75),3.3,.78,1.05,'#a9e4ff' if e=='agua' else '#ff7a1a',.80)
        if e=='mezcla':
            c=mat('cuch','#f4f0ff',rough=.08,metal=1);tube([(-.25+.22*i,-.1,-.2+.98*i) for i in(0,1,2,2.55)],.055,c)
        cam((0,-14,1.9),(0,0,.12),92);render(D+f'o_{e}.png')
