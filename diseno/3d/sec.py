# Secuencias animadas. Uso: python3 sec.py llega|cn|cl|mix|vaso calidad muestras cuadros(ej. 0,5,9 o 0-29) salida
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
import lib
e,Q,S,F,OUT=sys.argv[1],float(sys.argv[2]),int(sys.argv[3]),sys.argv[4],sys.argv[5]
F=list(range(int(F.split('-')[0]),int(F.split('-')[1])+1)) if '-' in F else [float(x) if '.' in x else int(x) for x in F.split(',')]
os.makedirs(OUT,exist_ok=True);rad=math.radians
if not os.path.exists(ENV):bpy.ops.wm.read_factory_settings(use_empty=True);make_env(ENV)
def R(w,h):return reset(int(w*Q),int(h*Q),S)
cl=lambda t:max(0,min(1,t));tr=lambda t,a,b:cl((t-a)/(b-a));sal=lambda t:1-(1-t)**3;ez=lambda t:t*t*(3-2*t);mz=lambda a,b,t:a+(b-a)*t
reb=lambda t:0 if t<=0 else 1 if t>=1 else 1+2.2*(t-1)**3+1.2*(t-1)**2   # sale con un rebote corto
def out(i):render(f'{OUT}/{i:02d}.png' if isinstance(i,int) else f'{OUT}/{i:04.1f}.png')   # cuadros intermedios: 19.5
if e=='llega':   # 50 cuadros: gira despacio (máx. 5° por cuadro para que los espejos no parpadeen), le cae la bolsa, se hunde y se acomoda en la pose cruda
    N=50;R(900,1000);luces();d=disco();b=bolsa();cam((0,-9.2,.55),(0,0,.27),88)
    for i in F:
        t=i/(N-1);g=math.sin(tr(t,0,.74)*pi/2);c=tr(t,.40,.60);a=tr(t,.60,1);am=math.exp(-4.2*a)*(1-a);on=math.sin(a*pi*3.2)*am if a>0 else 0
        d.rotation_euler=(rad(4+9*on),rad(mz(3,-9,ez(tr(t,.5,.75)))-5*on),rad(-10-115*(1-g)));d.location=(0,0,-.13*on)
        ap=(1-.42*math.cos(a*pi*3)*am) if a>0 else 1.12
        b.hide_render=c<=0;b.location=(.26,-.12,1.10+2.0*(1-c*c)-.16*(1-ap if ap<1 else 0)-.13*on);b.scale=(1+.5*(1-ap),1+.5*(1-ap),ap);b.rotation_euler=(rad(8),rad(mz(-20,15,c)-7*on),rad(-50*(1-c)));out(i)
if e in('cn','cl'):   # 20 cuadros: la caja gira y los sobres saltan uno por uno
    N=20;R(1000,1150);luces();c=caja(e[1]);c.location=(0,0,-2.05);cam((0,-15,2.6),(0,0,.12),92);ss=[o for o in c.children if o.name.startswith('sobre')];z=[(s.location.z,s.rotation_euler.y) for s in ss]
    for i in F:
        t=i/(N-1);c.rotation_euler=(0,0,rad(-24+62*(1-sal(tr(t,0,.8)))))
        for k,s in enumerate(ss):q=reb(tr(t,.18+.09*[2,0,3,1,4][k%5],.60+.09*[2,0,3,1,4][k%5]));s.location.z=mz(1.92,z[k][0],q);s.rotation_euler.y=z[k][1]*q
        out(i)
if e=='mix':   # 18 cuadros: abanico
    N=18;R(1200,1050);luces();ss=[sobre('nl'[i%2],i+1) for i in range(6)];[setattr(x,'scale',(.98,)*3) for x in ss];cam((0,-15,.3),(0,0,0),82)
    for f in F:
        t=f/(N-1)
        for i,s in enumerate(ss):
            q=reb(tr(t,.05+.04*abs(i-2.5),.78+.04*abs(i-2.5)));a=(i-2.5)*11.5;x=i-2.5;s.rotation_euler=(rad(-4+3*(i%3)),rad(a*q),rad(-10+5*(i%3)));s.location=(x*mz(.03,.80,q),.30*(i%2)-.05*i,-abs(x)*.16*q)
        out(f)
if e=='vaso':   # 44 cuadros: agua, sobre, color, hielos
    N=44;R(1150,1300);luces();h,r0,r1,t0,th=3.3,.78,1.05,.035,.12;g=mat('gl','#ffffff',rough=0,trans=1,ior=1.45)
    def rev(pr,m,name):
        n=len(pr)-1
        def fn(u,v):q=v*n;i=min(n-1,int(q));f=q-i;A,B=pr[i],pr[i+1];r=A[0]+(B[0]-A[0])*f;return(r*math.cos(2*pi*u),r*math.sin(2*pi*u),A[1]+(B[1]-A[1])*f)
        o=grid(fn,96,60,name,m,closeu=True);x=o.modifiers.new('e','EDGE_SPLIT');x.split_angle=rad(40);return o
    va=rev([(0,0),(r0,0),(r1,h),(r1-t0,h),(r0-t0+(r1-r0)*th/h,th),(0,th)],g,'vaso');va.location.z=-1.75;rr=lambda z:r0-t0+(r1-r0)*z/h-.006
    lq=mat('lq','#ff7a1a',rough=.06,trans=.12,ior=1.33,emis=.32);nt=lq.node_tree;P=nt.nodes['Principled BSDF'];L=nt.links.new;X=nt.nodes.new;co=X('ShaderNodeTexCoord');sp=X('ShaderNodeSeparateXYZ');no=X('ShaderNodeTexNoise');no.inputs['Scale'].default_value=1.5;no.inputs['Detail'].default_value=5;no.inputs['Distortion'].default_value=1.4;mp=X('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.3,1.3,.55)
    ad=X('ShaderNodeMath');ad.operation='MULTIPLY_ADD';ad.inputs[1].default_value=2.6;ma=X('ShaderNodeMapRange');ma.interpolation_type='SMOOTHSTEP';mi=X('ShaderNodeMix');mi.data_type='RGBA';mi.inputs[6].default_value=hexc('#a9e4ff');mi.inputs[7].default_value=hexc('#ff7a1a')
    L(co.outputs['Object'],sp.inputs[0]);L(co.outputs['Object'],mp.inputs[0]);L(mp.outputs[0],no.inputs['Vector']);L(no.outputs[0],ad.inputs[0]);L(sp.outputs['Z'],ad.inputs[2]);L(ad.outputs[0],ma.inputs[0]);L(ma.outputs[0],mi.inputs[0]);L(mi.outputs[2],P.inputs['Base Color']);L(mi.outputs[2],P.inputs['Emission Color'])
    cubos=[]
    def cubo(l,r,s=.56):
        bpy.ops.mesh.primitive_cube_add(size=s,location=l,rotation=r);c=bpy.context.object;b=c.modifiers.new('b','BEVEL');b.width=s*.16;b.segments=6
        for p in c.data.polygons:p.use_smooth=True
        c.data.materials.append(bpy.data.materials.get('ice') or mat('ice','#ffffff',rough=.05,trans=1,ior=1.31));cubos.append((c,Vector(l),Vector(r)))
    for l,r in(((.3,-.42,.62),(.5,.1,.7)),((-.28,-.3,1.0),(.4,.3,.2)),((.34,-.18,1.12),(.2,.6,.9)),((.02,.3,1.32),(.7,.2,.4)),((-.36,.1,1.42),(.3,.9,.1))):cubo(l,r)
    s=sobre('n',4);s.scale=(.9,)*3;po=mat('pol','#ff6a1f',rough=.8,emis=.25);rn=random.Random(4);gr=[]
    for i in range(420):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=rn.uniform(.014,.04));o=bpy.context.object;o.data.materials.append(po);gr.append((o,rn.random(),rn.gauss(0,.055),rn.gauss(0,.055)))
    cam((0.1,-14,2.13),(.2,0,.35),85);liq=None
    A=((.66,-.05,2.62),(rad(4),rad(-128),rad(-10)));Z=((1.0,.35,1.15),(rad(4),rad(24),rad(-12)));B0=((1.9,-.05,3.9),(rad(4),rad(-60),rad(-10)))
    for i in F:
        t=i/(N-1);lv=mz(.66,.80,ez(tr(t,.62,.94)));z1=th+(h-th)*lv
        if liq:bpy.data.objects.remove(liq)
        liq=rev([(0,th+.008),(rr(th),th+.008),(rr(z1),z1),(0,z1)],lq,'liq');liq.location.z=-1.75
        c=tr(t,.19,.60);u=mz(4.3,-.7,c**.85);ma.inputs[1].default_value=u;ma.inputs[2].default_value=u+mz(.5,1.3,c)
        en=ez(tr(t,0,.13));sa=ez(tr(t,.44,.64));vi=math.sin(t*90)*.03*(1 if .15<t<.42 else 0)
        s.location=[mz(mz(B0[0][k],A[0][k],en),Z[0][k],sa)+(.75*math.sin(pi*sa) if k==0 else .5*math.sin(pi*sa) if k==2 else 0)+(vi if k==2 else 0) for k in range(3)];s.rotation_euler=[mz(mz(B0[1][k],A[1][k],en),Z[1][k],sa) for k in range(3)]
        boca=Vector(s.location)+Vector((-1.34*math.sin(rad(52)),0,-1.34*math.cos(rad(52))))*1.02;sup=-1.75+z1
        for o,f,x,y in gr:
            q=(t-.14-f*.26)/.055;o.hide_render=not(0<q<1);o.location=(boca.x-.10*q+x*(1+q),boca.y+y*(1+q),mz(boca.z,sup,q*q))
        for k,(o,l,r) in enumerate(cubos):
            q=tr(t,.58+.055*k,.70+.055*k);re=tr(t,.70+.055*k,.70+.055*k+.10);o.hide_render=q<=0;o.location=l+Vector((0,0,2.6*(1-q*q)-.16*math.sin(pi*re)));o.rotation_euler=[r[j]+(1-q)*(1.4+j) for j in range(3)]
        out(i)
print('fin',e)
