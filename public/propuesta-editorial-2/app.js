{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],mx=n=>'$'+n.toLocaleString('es-MX'),quieto=matchMedia('(prefers-reduced-motion:reduce)');
const im=(n,a='')=>`<img src="img/${n}.webp" alt="${a}" loading="lazy">`;
/* Secuencias: cuadros, duración (ms), cuadro al que regresa el rebote y lugar del lienzo sobre la imagen (%) */
const SEC={"llega":{"n":89,"t":"avif"},"cn":{"n":20,"ms":1250,"b":9,"c":[-1.83,-2.21,102.74,104.67]},"cl":{"n":20,"ms":1250,"b":9,"c":[-1.83,-2.21,102.74,104.67]},"mix":{"n":18,"ms":1000,"b":7,"c":[-2.54,-2.32,104.84,103.82]},"vaso":{"n":44},"giro":{"n":128,"t":"avif","ms":1500,"b":60}};
/* Precios y productos. Las imágenes se cambian por fotos en img/ */
const P={naranja:{t:'Caja Naranja',c:'naranja',n:10,p:520,a:650,i:'cn',fz:'min(21cqw,24cqh)',d:'10 sobres sabor naranja.'},
limon:{t:'Caja Limón',c:'limón',n:10,p:520,a:650,i:'cl',fz:'min(27cqw,26cqh)',d:'10 sobres sabor limón amarillo.'},
mix:{t:'3 Pack Mix',c:'mix',n:6,p:336,a:420,i:'mix',fz:'min(38cqw,28cqh)',d:'6 sobres para probar los dos sabores.'},
arma:{t:'Arma tu caja',c:'la tuya',n:10,p:520,i:'sn',fz:'min(21cqw,24cqh)',d:'10 sobres, mitad y mitad o como quieras. Precio de muestra.'}};
const info=k=>P[k]||{...P.arma,t:'Mi caja: '+[...k.slice(1)].filter(x=>x==='n').length+' naranja, '+[...k.slice(1)].filter(x=>x==='l').length+' limón'};
const pro=k=>{const p=P[k],ar=k==='arma';return`<article class="pr" data-k="${k}"><div class="fo ${ar?'fila':k==='mix'?'an':''}">${ar?[...'nlnln'].map((c,i)=>im('s'+c).replace('<img',`<img style="--i:${i}"`)).join(''):sq(p.i,p.i)}</div><h3><a href="#producto-${k}">${ar?p.t:p.c}</a></h3><div class="f"><p><b>${mx(p.p)}</b>${p.a?`<s>${mx(p.a)}</s>`:''}<br>${p.n} sobres</p>${ar?`<a class="btn" href="#producto-arma">Armarla</a>`:`<button class="btn" type="button" data-add="${k}" aria-label="Agregar ${p.t}">Agregar</button>`}</div></article>`};

/* ---------- Secuencias: renders 3D cuadro por cuadro. Se cargan al acercarse y corren una vez ---------- */
const lim=t=>Math.max(0,Math.min(1,t)),suave=t=>t*t*(3-2*t),carga=s=>{const i=new Image();i.src=s;return i.decode().then(()=>i)},guarda={};
const ahorra=()=>quieto.matches||navigator.connection?.saveData;
const trae=(d,al)=>{if(guarda[d]){if(al)guarda[d].todo.then(o=>o&&al(o));return guarda[d]}const o=guarda[d]={f:[],n:SEC[d].n,listos:0};o.todo=Promise.all([...Array(o.n)].map((_,i)=>carga(`img/${d}/${String(i).padStart(2,'0')}.${SEC[d].t||'webp'}`).then(m=>{o.f[i]=m;o.listos++;al?.(o)}))).then(()=>o).catch(()=>{delete guarda[d];return null});return o};
/* El giro de la portada: baja primero 1 de cada 4 cuadros (con eso ya puede girar) y luego el resto */
const baja=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});
const traeGiro=al=>{const o=guarda.giro={f:[],n:SEC.giro.n,listos:0,base:false},tanda=l=>Promise.all(l.map(i=>baja(`img/giro/${String(i).padStart(2,'0')}.avif`).then(m=>{o.f[i]=m;o.listos++}))),t=[...Array(o.n).keys()],a=t.filter(i=>i%4===0||i===o.n-1);o.todo=tanda(a).then(()=>{o.base=true;prepara(o,0,1);al(o);return tanda(t.filter(i=>!a.includes(i)))}).then(()=>o).catch(()=>{if(!o.base)delete guarda.giro;return null});return o};
/* Decodifica por adelantado los cuadros que siguen */
const prepara=(o,k,s)=>{const h=performance.now();o.d??=[];for(let j=0;j<16;j++){const i=k+s*j,m=o.f[i];if(m&&!(o.d[i]>h-2500)){o.d[i]=h;m.decode?.().catch(()=>{})}}};
const pinta=(cv,o,k)=>{let i=Math.max(0,Math.min(o.n-1,Math.round(k)));while(i>=0&&!o.f[i])i--;const m=o.f[i];if(!m||cv.k===i&&cv.d===o)return;if(cv.width!==m.naturalWidth){cv.width=m.naturalWidth;cv.height=m.naturalHeight}const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);c.drawImage(m,0,0);cv.k=i;cv.d=o};
/* La bola: un cuadro nítido a la vez, sin mezclar. Entre cuadros gira menos de 3° y hay uno nuevo en cada refresco de pantalla; con pocos cuadros los espejos parpadean. Los siguientes se decodifican por adelantado */
const gira=(cv,o,k)=>{if(o.listos<o.n||cv.d===o&&cv.k===Math.round(k))return;const s=cv.d===o&&k<cv.k?-1:1;pinta(cv,o,k);for(let j=2;j<15;j++)o.f[cv.k+s*j]?.decode?.().catch(()=>{});const c=cv.getContext('2d'),h=cv.height*.065,g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');c.globalCompositeOperation='destination-out';c.fillStyle=g;c.fillRect(0,0,cv.width,h);c.globalCompositeOperation='source-over'};
const corre=(ms,fn)=>new Promise(r=>{const t0=performance.now(),p=t=>{const q=lim((t-t0)/ms);fn(q);q<1?requestAnimationFrame(p):r()};requestAnimationFrame(p)});
/* <span class="sq" data-s="cn">: imagen final nítida + lienzo encima mientras se mueve */
const sq=(s,img,al='')=>{const c=SEC[s].c;return`<span class="sq" data-s="${s}"><img src="img/${img}.webp" alt="${al}" loading="lazy">${c?`<canvas aria-hidden="true" style="left:${c[0]}%;top:${c[1]}%;width:${c[2]}%;height:${c[3]}%"></canvas>`:'<canvas aria-hidden="true"></canvas>'}</span>`};
async function mueve(e,modo){if(!e||e.va||ahorra())return;const o=await trae(e.dataset.s).todo;if(!o||e.va||!e.isConnected)return;e.va=true;const cv=e.lastElementChild,n=o.n-1,b=SEC[e.dataset.s].b||0,pin=e.dataset.s==='giro'?gira:pinta;pin(cv,o,modo==='entra'?0:n);e.classList.add('va-sq');
await corre(modo==='entra'?SEC[e.dataset.s].ms:900,q=>pin(cv,o,modo==='entra'?q*n:q<.38?n-(n-b)*suave(q/.38):b+(n-b)*(q-.38)/.62));await e.firstElementChild.decode?.().catch(()=>{});e.classList.remove('va-sq');e.va=false}
const cerca=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;const e=x.target;cerca.unobserve(e);if(ahorra())return;trae(e.dataset.s).todo.then(o=>{if(!o||e.vista||!e.isConnected)return;(e.dataset.s==='giro'?gira:pinta)(e.lastElementChild,o,0);e.classList.add('va-sq');e.lista=true})}),{rootMargin:'900px 0px'});
const llega=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;const e=x.target;llega.unobserve(e);e.vista=true;if(e.matches('.sq')){cortina.then(()=>{if(e.lista)mueve(e,'entra')})}else if(!quieto.matches)cuenta(e)}),{threshold:.55});
/* Lo que se anima al aparecer: se guarda ANTES de verse (.esp) y se suelta al entrar (.ya). Así nada se ve, se esconde y vuelve a salir */
const ESP='.fila,.pas .fo,.dn .fo,.des,.nut li,.mito div,#g-r,.g3 details',suelta=e=>{e.classList.remove('esp');e.classList.add('ya');/* al terminar se quita: si no, volver a la ruta la repetiría */Promise.allSettled(e.getAnimations({subtree:true}).map(a=>a.finished)).then(()=>e.classList.remove('ya'))};
/* Mientras el telón tapa, nada arranca: se perdería la mitad */
let cortina=Promise.resolve();
const asoma=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting||x.boundingClientRect.bottom<0){asoma.unobserve(x.target);cortina.then(()=>suelta(x.target))}}),{threshold:.2,rootMargin:'0px 0px -8% 0px'});
const vigila=r=>{if(!quieto.matches)r.querySelectorAll(ESP).forEach(e=>{if(!e.dataset.ok){e.dataset.ok=1;if(e.matches('li,details'))e.style.setProperty('--o',[...e.parentNode.children].indexOf(e)%6);e.classList.add('esp');asoma.observe(e)}});r.querySelectorAll('.sq[data-s]:not([data-ok])').forEach(e=>{if(e.closest('#pos'))return;e.dataset.ok=1;cerca.observe(e);llega.observe(e)});r.querySelectorAll('[data-cuenta]').forEach(e=>{if(!e.dataset.ok){e.dataset.ok=1;llega.observe(e)}})};
const cuenta=e=>{const z=+e.dataset.cuenta,a=z?0:9;corre(800,q=>e.textContent=Math.round(a+(z-a)*(1-(1-q)**3)))};
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const p=e.target.closest('.pr,#pos');if(!p||p.contains(e.relatedTarget))return;const s=p.querySelector('.sq');if(s&&(s.vista||p.id==='pos'))mueve(s,'salta')});

/* ---------- Portada: al abrir, la bola baja girando y le cae la bolsa; al bajar la página, se vuelve sagrada ---------- */
$$('.pal').forEach(e=>{e.innerHTML=e.dataset.p.split('|').map((w,j)=>`<span class="${'ab'[j]}">${[...w].map((l,i)=>`<i style="--i:${i}">${l}</i>`).join('')}</span>`).join('')});
const hero=$('#hero'),pista=$('#pista'),bo=$('#bola'),cv=$('#bola canvas'),luz=$('#luz'),lx=luz.getContext('2d');let pos=0,meta=0,raf=0,vel=0,hoy=null,intro=false,viaje=0,giro=null,brillo=0,vuelta=0;
/* Reflejos de la bola disco: solo se mueven cuando ella gira */
const RE=[...Array(64)].map((_,i)=>{const h=k=>(Math.sin((i+1)*k)*43758.5453%1+1)%1;return{a:h(12.9898)*6.283,y:h(78.233),s:.55+h(37.719)*.9}});
function reflejos(){const w=luz.clientWidth,h=luz.clientHeight;if(!w)return;const d=Math.min(devicePixelRatio,1.5);if(luz.width!==Math.round(w*d)){luz.width=Math.round(w*d);luz.height=Math.round(h*d)}lx.setTransform(d,0,0,d,0,0);lx.clearRect(0,0,w,h);if(brillo<=0)return;const m=Math.max(w*.017,11);
for(const r of RE){const a=r.a+vuelta,c=Math.cos(a);if(c<.08)continue;const x=w/2+Math.sin(a)*w*.6,y=h*(r.y*1.05)+Math.sin(a)**2*h*.07,k=m*r.s;lx.save();lx.globalAlpha=brillo*Math.min(1,c*1.6);lx.fillStyle='#fff';lx.transform(.55+.6*c,Math.sin(a)*(r.y-.5)*.9,0,1,x,y);lx.beginPath();lx.roundRect(-k/2,-k/2,k,k,k*.16);lx.fill();lx.restore()}}
function estado(){const e=pos>(hero.dataset.e==='santa'?.4:.5)?'santa':'cruda';if(hero.dataset.e===e)return;hero.dataset.e=e;$('#vuelta').textContent=e==='santa'?'Otra vuelta':'Dale la vuelta';campo()}
/* La bola vive en un solo lienzo que nunca se oculta ni cambia de tamaño: cambiar de capa la hacía parpadear */
cv.width=648;cv.height=720;const bx=cv.getContext('2d'),tapa=bx.createLinearGradient(0,0,0,47);tapa.addColorStop(0,'#000');tapa.addColorStop(1,'#0000');
const bola=(o,k)=>{k=Math.max(0,Math.min(o.n-1,Math.round(k)));let i=k;for(let d=1;!o.f[i]&&d<o.n;d++)i=o.f[k-d]?k-d:k+d;const m=o.f[i];if(!m||bo.o===o&&bo.k===i)return;const s=bo.o===o&&k<bo.k?-1:1;bx.clearRect(0,0,648,720);bx.drawImage(m,0,0,648,720);if(o.n>2){bx.globalCompositeOperation='destination-out';bx.fillStyle=tapa;bx.fillRect(0,0,648,47);bx.globalCompositeOperation='source-over'}bo.o=o;bo.k=i;prepara(o,i,s)};
/* Quieta: la foto nítida aparece encima; la animación sigue pintada debajo, así que quitarla no deja hueco */
const nitida=async()=>{const n=pos===0?'q0':pos===1?'q1':'';if(bo.q===n)return;bo.q=n;bo.classList.remove('q0','q1');if(!n)return;try{await $(n==='q0'?'#rc':'#rs').decode()}catch{return}if(bo.q===n)bo.classList.add(n)};
function dibuja(){if(intro)return;if(giro?.base){bola(giro,pos*(giro.n-1));bo.classList.add('viva')}else if(hoy?.v==='inicio')cuadros();vuelta=2+5.9*(.1*suave(pos)+.9*pos);brillo=.42;reflejos();estado();if(bo.classList.contains('viva'))nitida()}
const dos=()=>Promise.all([baja('img/cruda.webp'),baja('img/santa.webp')]).then(f=>{giro={n:2,listos:2,base:true,f};dibuja();lanza()}).catch(()=>{});
const cuadros=()=>{if(giro)return;$('#rs').loading='eager';if(ahorra()){giro={};dos()}else{giro=traeGiro(()=>{if(hoy?.v==='inicio'&&!intro){dibuja();lanza()}});giro.todo.then(o=>{if(!o&&!giro.base)dos()})}};
const paso=t=>{if(!giro?.base){raf=0;cuadros();return}const dt=Math.min(40,t-vel);vel=t;const av=(meta-pos)*(1-Math.exp(-dt/55)),mx_=dt/950;pos+=Math.max(-mx_,Math.min(mx_,av));if(Math.abs(meta-pos)<.0015)pos=meta;dibuja();raf=pos===meta?0:requestAnimationFrame(paso)};
const lanza=()=>{if(!raf){vel=performance.now();raf=requestAnimationFrame(paso)}};
const tope=()=>Math.max(0,pista.offsetHeight-hero.offsetHeight),avance=()=>{const T=tope();return T?lim((scrollY/T-.05)/.83):meta};
addEventListener('scroll',()=>{if(hoy?.v!=='inicio')return;if(tope()){meta=avance();if(meta)cuadros();if(meta!==pos)lanza()}},{passive:true});
/* El botón y el arrastre mueven la misma pista que el scroll */
function viaja(a){cuadros();const T=tope();if(quieto.matches){pos=meta=a;return dibuja()}if(!T){meta=a;return lanza()}const y0=scrollY,y1=a*T,id=++viaje,d=1150*Math.max(.4,Math.abs(y1-y0)/T);corre(d,q=>{if(id===viaje)scrollTo({top:y0+(y1-y0)*suave(q),behavior:'instant'})})}
for(const t of['wheel','touchstart','keydown'])addEventListener(t,()=>viaje++,{passive:true});
$('#vuelta').onclick=()=>viaja(meta>.5?0:1);
let ar=null;bo.addEventListener('pointerdown',e=>{if(intro)return;viaje++;ar={x:e.clientX,y:Math.min(scrollY,tope()),p:meta,m:0};cuadros();bo.setPointerCapture(e.pointerId)});
bo.addEventListener('pointermove',e=>{if(!ar)return;const d=Math.abs(e.clientX-ar.x),T=tope();ar.m=Math.max(ar.m,d);if(T&&!quieto.matches&&d>5)scrollTo({top:Math.max(0,Math.min(T,ar.y+(ar.p>.5?-1:1)*d/(bo.clientWidth*.75)*T)),behavior:'instant'})});
bo.addEventListener('pointerup',()=>{if(!ar)return;const a=ar;ar=null;viaja(a.m<6||quieto.matches?(a.p>.5?0:1):meta>.5?1:0)});bo.addEventListener('pointercancel',()=>ar=null);
hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!quieto.matches&&!intro)bo.style.setProperty('--ld',((e.clientX/innerWidth-.5)*7).toFixed(1)+'deg')});
addEventListener('resize',()=>{if(hoy?.v==='inicio'){meta=avance();lanza()}});

/* 89 cuadros: casi todos van al doble de fino; los últimos, ya quietos, no */
async function abre(){const r=document.documentElement;if(!r.classList.contains('abre')){dibuja();return}
if(ahorra()||hoy.v!=='inicio'||scrollY>20){r.classList.remove('abre');dibuja();return}
intro=true;const o=trae('llega'),D=1650;for(let i=0;i<38&&o.listos<o.n;i++)await new Promise(s=>setTimeout(s,70));
const hay=o.listos===o.n,fin=()=>{intro=false;meta=avance();delete guarda.llega;dibuja();if(meta!==pos)lanza()};
if(hay){bola(o,0);bo.classList.add('viva')}setTimeout(cuadros,250);r.classList.add('baja');bo.animate([{transform:'translateY(-118%)'},{transform:'translateY(0)'}],{duration:950,easing:'cubic-bezier(.16,.9,.3,1)'});
let g=false;await corre(D,q=>{if(hay){const k=q*49;bola(o,k<41?k*2:82+(k-41)*.75)}vuelta=2*Math.sin(Math.min(1,q/.74)*Math.PI/2);brillo=.42*Math.min(1,q/.3);reflejos();
if(q>.2)r.classList.add('l1');if(q>.6&&!g){g=true;r.classList.add('l2');if(!hay)return;$$('.p1 .a i').forEach((l,i)=>l.animate([{translate:'0 0'},{translate:`0 ${9-Math.abs(i-2)*2}%`,offset:.25},{translate:'0 -2.5%',offset:.6},{translate:'0 0'}],{duration:520,easing:'ease-out',delay:Math.abs(i-2)*22}))}});
r.classList.remove('abre');fin();setTimeout(()=>r.classList.remove('baja','l1','l2'),900)}

/* ---------- Preparación: el scroll sirve el vaso ---------- */
const va=$('#va'),vc=$('#va canvas');let vp=0,vm=0,vr=0,vo=null;
const vaPinta=()=>{if(vo?.listos){va.classList.add('viva');pinta(vc,vo,vp*(vo.n-1))}va.dataset.p=vp<.16?1:vp<.62?2:3};
const vaPaso=()=>{vp+=(vm-vp)*.2;if(Math.abs(vm-vp)<.002)vp=vm;vaPinta();vr=vp===vm?0:requestAnimationFrame(vaPaso)};
const vaMide=()=>{const b=va.getBoundingClientRect(),T=b.height-va.firstElementChild.offsetHeight;if(quieto.matches||navigator.connection?.saveData){va.dataset.p=3;return}if(b.top<innerHeight&&b.bottom>0){vm=lim(T<40?(innerHeight*.75-b.top)/(innerHeight*.75-20):(parseFloat(getComputedStyle(va.firstElementChild).top)-b.top)/T/.9);if(!vr)vr=requestAnimationFrame(vaPaso)}};
addEventListener('scroll',()=>{if(hoy?.v==='inicio')vaMide()},{passive:true});
new IntersectionObserver((l,ob)=>{if(l[0].isIntersecting&&!ahorra()){ob.disconnect();vo=trae('vaso',()=>vaPinta());vaMide()}},{rootMargin:'1400px 0px'}).observe(va);

$('#tres').innerHTML=['naranja','limon','mix'].map(pro).join('');$('#ana').innerHTML=Object.keys(P).map(pro).join('');

/* ---------- Titulares: suben letra por letra o palabra por palabra, como en la portada ---------- */
const parte=(h,modo)=>{if(!h||h.dataset.p)return h;h.dataset.p=1;let n=0;const oc=modo==='letra'&&h.matches('h1')?h.innerText.replace(/\s+/g,' ').trim():'',ab=x=>[...x.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(w=>{if(!w)return;if(!w.trim())return f.append(' ');const p=document.createElement('span');p.className='pl';(modo==='letra'?[...w]:[w]).forEach(l=>{const i=document.createElement('i');i.textContent=l;i.style.setProperty('--i',n++);p.append(i)});f.append(p)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')ab(c)});ab(h);if(oc){const v=document.createElement('span');v.setAttribute('aria-hidden','true');v.append(...h.childNodes);const t=document.createElement('span');t.className='oc';t.textContent=oc;h.append(t,v)}return h};
const alza=(h,espera=0,paso=28)=>{if(!h||quieto.matches)return;h.querySelectorAll('.pl i').forEach((l,i)=>l.animate([{transform:'translateY(112%) rotate(7deg)'},{transform:'none'}],{duration:780,delay:espera+i*paso,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}))};
$$('.cab h1').forEach(h=>parte(h,'letra'));

/* ---------- Tienda: cuánto pedir para la fiesta ---------- */
let caja='nnnnnlllll',car={},cant=1,gente=8,cual='naranja';
function combo(n){let m=null;for(let a=0;a<=4;a++)for(let b=0;b<=7;b++){const s=10*a+6*b,p=a*520+b*336;if(s>=n&&(!m||p<m.p))m={a,b,s,p}}return m}
function fiesta(){const c=combo(gente),l=(q,t,p)=>q?`<p class="l"><span>${q} ${t}</span><span>${mx(q*p)}</span></p>`:'';$('#g-n').textContent=gente;$('#gente-n').setAttribute('aria-valuetext',gente+(gente>1?' personas':' persona'));$('#g-r').innerHTML=`<h3>${c.s} sobres</h3>${l(c.a,c.a>1?'cajas de 10':'caja de 10',520)}${l(c.b,c.b>1?'packs mix de 6':'pack mix de 6',336)}<p class="l to"><span>Total</span><span>${mx(c.p)}</span></p><button class="btn" type="button" id="g-add">Agregar todo</button>`}
/* Un sobre por persona, parado sobre la barra */
$('#gen').innerHTML=[...Array(40)].map((_,i)=>`<img src="img/s${i%3===1?'l':'n'}.webp" alt="" loading="lazy" style="--x:${i};--g:${(i*37%11)-5}deg;--h:${(i*53%7)-3}">`).join('');
let antes=0;const junta=()=>{[...$('#gen').children].forEach((e,i)=>{const s=i<gente;if(s===e.classList.contains('on'))return;e.style.transitionDelay=Math.min(260,Math.abs(i-(s?antes:antes-1))*22)+'ms';e.classList.toggle('on',s)});antes=gente};
new IntersectionObserver((l,ob)=>{if(l[0].isIntersecting){ob.disconnect();$('#gen').vista=true;junta()}},{threshold:.4}).observe($('#gen'));
$('#gente-n').oninput=e=>{const p0=combo(gente).p;gente=+e.target.value;fiesta();if($('#gen').vista)junta();if(p0!==combo(gente).p&&!quieto.matches)$('#g-r .to').animate([{transform:'none'},{transform:'scale(1.045)'},{transform:'none'}],{duration:260,easing:'ease-out'})};

/* ---------- Carrito ---------- */
const dlg=$('#dlg'),orden=k=>P[k]?k:'m'+[...k.slice(1)].sort().reverse().join('');
function pintar(){const e=Object.entries(car),t=e.reduce((s,[k,q])=>s+info(k).p*q,0);$('#n').textContent=e.reduce((s,x)=>s+x[1],0);
$('#items').innerHTML=e.length?e.map(([k,q])=>{const p=info(k);return`<div class="it">${im(p.i)}<div><h3>${p.t}</h3><div class="f"><div class="st"><button type="button" data-q="${k}" data-v="-1" aria-label="Quitar uno de ${p.t}">−</button><output>${q}</output><button type="button" data-q="${k}" data-v="1" aria-label="Agregar uno de ${p.t}">+</button></div>${mx(p.p*q)}</div></div></div>`}).join('')+`<p class="l"><span>Envío</span><span>Sin costo</span></p><p class="l to"><span>Total</span><span>${mx(t)}</span></p><button class="btn" type="button" id="pagar">Ir a pagar</button><p id="pn" role="status" style="font-size:16px;margin-top:10px"></p>`:`<div class="vac"><p>Aquí no hay nada. Como tu refri el domingo.</p><a class="btn" href="#tienda">Ver la tienda</a></div>`}
const mas=(k,q)=>{k=orden(k);car[k]=(car[k]||0)+q;if(car[k]<1)delete car[k];pintar()};
function agrega(l,de,k='sn'){l.forEach(([k,q])=>mas(k,q));const b=$('#n'),fin=()=>{b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');if(!dlg.open)dlg.showModal()};if(!de||quieto.matches)return fin();
const a=de.getBoundingClientRect(),z=b.getBoundingClientRect(),i=new Image();i.className='vuela';i.src=`img/${k}.webp`;i.alt='';document.body.append(i);const x0=a.left+a.width/2-22,y0=a.top-90,x1=z.left-10,y1=z.top-60;
i.animate([{transform:`translate(${x0}px,${y0+70}px) rotate(0) scale(.4)`},{transform:`translate(${x0}px,${y0-20}px) rotate(-14deg) scale(1)`,offset:.3},{transform:`translate(${x1}px,${y1}px) rotate(200deg) scale(.15)`}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)'}).finished.finally(()=>{i.remove();fin()})}
$('#abrir').onclick=()=>dlg.showModal();$('#cerrar').onclick=()=>dlg.close();$('#abre-nav').onclick=()=>$('#nav').showModal();$('#cierra-nav').onclick=()=>$('#nav').close();
if(!('closedBy' in HTMLDialogElement.prototype))dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left)dlg.close()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-add],[data-q],#pagar,#g-add');if(!b)return;const d=b.dataset;
if(d.add)agrega([[d.add,1]],b,d.add==='limon'?'sl':'sn');else if(d.q){mas(d.q,+d.v);($(`#items [data-q="${d.q}"][data-v="${d.v}"]`)||$('#cerrar')).focus()}else if(b.id==='g-add'){const c=combo(gente);agrega([['naranja',Math.ceil(c.a/2)],['limon',c.a>>1],['mix',c.b]].filter(x=>x[1]),b)}else $('#pn').textContent='Es una maqueta: el pago se conecta en la etapa de compra.'});

/* ---------- Producto ---------- */
$('#ops').innerHTML=Object.entries(P).map(([k,p])=>`<label><input type="radio" name="pro" id="o-${k}" value="${k}">${{naranja:'Naranja',limon:'Limón',mix:'Mix',arma:'Arma tu caja'}[k]}</label>`).join('');
$('#ran').innerHTML=[...Array(10)].map((_,i)=>`<button type="button" data-i="${i}"><img alt=""></button>`).join('');
function ranuras(){$$('#ran button').forEach((b,i)=>{b.setAttribute('aria-label',`Sobre ${i+1}: ${caja[i]==='l'?'limón':'naranja'}`);b.firstChild.src=`img/s${caja[i]}.webp`});const l=[...caja].filter(c=>c==='l').length;$('#cuenta').textContent=`${10-l} de naranja y ${l} de limón`}
$('#ran').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;caja=caja.slice(0,i)+(caja[i]==='l'?'n':'l')+caja.slice(i+1);ranuras();const f=$$('#pos .aba i')[i];if(f)f.firstChild.src=`img/s${caja[i]}.webp`;if(quieto.matches)return;f?.firstChild.animate([{transform:'translateY(-34%) rotateY(180deg)'},{transform:'translateY(-22%) rotateY(0)',offset:.45},{transform:'none'}],{duration:560,easing:'cubic-bezier(.3,1.1,.5,1)'});b.firstChild.animate([{transform:'translateY(46%) rotateY(180deg)'},{transform:'translateY(-14%) rotateY(0)',offset:.6},{transform:'none'}],{duration:380,easing:'cubic-bezier(.3,1.2,.5,1)'})};
/* El abanico de "Arma tu caja" es la mezcla real de quien compra */
const aba=()=>`<span class="aba" role="img" aria-label="Abanico con tus 10 sobres">${[...caja].map((c,i)=>`<i style="--i:${i}"><img src="img/s${c}.webp" alt=""></i>`).join('')}</span>`;
let pesos=0;const precio=z=>{const e=$('#p-p b'),a=pesos;pesos=z;if(!a||a===z||quieto.matches)return;const y=e.y=(precio.n=(precio.n||0)+1);corre(320,q=>{if(precio.n===y)e.textContent=mx(Math.round((a+(z-a)*(1-(1-q)**3))/4)*4)}).then(()=>{if(precio.n===y)e.textContent=mx(z)})};
function prod(dir=0){const p=P[cual];$('#o-'+cual).checked=true;$('#p-t').textContent=p.t;$('#p-d').textContent=p.d;$('#f-arma').hidden=cual!=='arma';$('#p-p').innerHTML=`<b>${mx(p.p*cant)}</b>${p.a?`<s>${mx(p.a*cant)}</s>`:''}<small>${mx(p.p/p.n)} por sobre. Envío sin costo.</small>`;$('#c').textContent=cant;$('#p-b').textContent=`Agregar ${mx(p.p*cant)}`;$('#cm').disabled=cant<2;document.title=p.t+', Holy Moly';
precio(p.p*cant);const s=$('#pos');if(s.dataset.k===cual)return;s.dataset.k=cual;const sale=dir&&!quieto.matches?s.lastElementChild:null,nue=document.createElement('div');nue.style.setProperty('--fz',p.fz);nue.innerHTML=`<b aria-hidden="true">${p.c}</b>${cual==='arma'?aba():sq(p.i,p.i,p.t+', modelo provisional del empaque')}`;[...s.children].forEach(x=>x!==sale&&x.remove());if(dir)nue.style.animation='none';s.append(nue);parte(nue.firstChild,'letra');if(dir)cambia(sale,nue,dir);const q=nue.querySelector('.sq');if(q)setTimeout(()=>mueve(q,'salta'),dir?520:420)}
/* Cambiar de sabor: uno sale por un lado y el otro entra por el contrario */
function cambia(sale,nue,dir){if(quieto.matches)return;const ob=nue.lastElementChild,ez='cubic-bezier(.16,1,.3,1)';if(sale){sale.setAttribute('aria-hidden','true');sale.animate([{transform:'none'},{transform:`translateX(${-dir*105}%) rotate(${-dir*7}deg)`}],{duration:380,easing:'cubic-bezier(.6,0,.8,.4)',fill:'forwards'}).finished.finally(()=>sale.remove())}
alza(nue.firstChild,180,34);ob.animate([{transform:`translateX(${dir*170}%) rotate(${dir*14}deg)`},{transform:'none'}],{duration:760,delay:130,easing:ez,fill:'backwards'});$('#p-t').animate([{transform:'translateY(18px)',opacity:0},{transform:'none',opacity:1}],{duration:460,easing:ez})}
$('#ops').onchange=e=>{const O=Object.keys(P),a=O.indexOf(cual);cual=e.target.value;cant=1;prod(O.indexOf(cual)>a?1:-1);history.replaceState(null,'','#producto-'+cual);hoy=leer()};$('#cm').onclick=()=>{cant--;prod()};$('#cp').onclick=()=>{cant++;prod()};
$('#fp').onsubmit=e=>{e.preventDefault();agrega([[cual==='arma'?'m'+caja:cual,cant]],e.submitter,cual==='limon'?'sl':'sn');cant=1;prod()};

/* ---------- Qué es ---------- */
const duda=([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`;
$('#faqs').innerHTML=DUDAS.map(duda).join('');$('#faq3').innerHTML=[1,2,3].map(i=>duda(DUDAS[i])).join('');
$('#vin').innerHTML=[['Agua natural','Bien fría y sin gas.','agua'],['Un sobre','Completo.','sn'],['Revuelve','Hasta que el polvo desaparezca.','mezcla'],['Mucho hielo','Y listo.','vaso']].map(([t,d,i])=>`<li><div class="fo m-${i}">${im(i)}</div><h3>${t}</h3><p>${d}</p></li>`).join('');
$('#nut').innerHTML=[['<span data-cuenta="9">9</span> vitaminas',NUTRI.vit.map(([s,n])=>['Vitamina '+s,n.startsWith('Vitamina')?'':n])],['<span data-cuenta="8">8</span> minerales',NUTRI.min.map(([,n])=>[n,''])]].map(([t,l])=>`<div><h3>${t}</h3><ul>${l.map(([a,b])=>`<li>${a}${b?`<span>${b}</span>`:''}</li>`).join('')}</ul></div>`).join('');
$('#cre').innerHTML=EQUIPO.map(([n,r])=>`<li><b>${n}</b><span>${r}</span></li>`).join('');

/* ---------- Blog ---------- */
const V={mitos:'taco',resaca:'tirada',tragos:'tragos'},K=Object.keys(NOTAS);
const min=n=>`<p>${n.m} min de lectura</p>`,chica=k=>`<a href="#blog-${k}" data-k="blog-${k}"><div class="fo m-${V[k]}">${im(V[k])}</div><h3>${NOTAS[k].t}</h3>${min(NOTAS[k])}</a>`;
$('#rev').innerHTML=`<a class="des" href="#blog-${K[0]}" data-k="blog-${K[0]}"><div><h2>${NOTAS[K[0]].t}</h2>${min(NOTAS[K[0]])}</div>${im(V[K[0]])}</a><div class="aire"><div class="w dn">${K.slice(1).map(chica).join('')}</div></div>`;
function nota(k){const n=NOTAS[k];document.title=n.t;$('#nota').innerHTML=`<header class="port" style="view-transition-name:cartel"><div><a class="lk" href="#blog">← Blog</a><h1 tabindex="-1">${n.t}</h1><p>${n.a}, ${n.m} min de lectura</p></div><img src="img/${V[k]}.webp" alt=""></header><div class="w aire"><div class="cue">${n.h}</div></div><div class="w"><div class="uno">${pro('mix')}<div><h2 class="t2" style="font-size:clamp(34px,3.6vw,54px)">Prueba los dos sabores</h2></div></div></div><div class="aire"><div class="w dn">${K.filter(x=>x!==k).map(chica).join('')}</div></div>`;parte($('#nota h1'),'palabra')}

/* ---------- Rutas: #inicio #tienda #producto-naranja|limon|mix|arma #que-es #blog #blog-mitos ---------- */
const leer=()=>{const h=location.hash.slice(1)||'inicio';let m;if((m=h.match(/^producto-(\w+)$/))&&P[m[1]])return{h,v:'producto',k:m[1],n:'tienda'};if((m=h.match(/^blog-(\w+)$/))&&NOTAS[m[1]])return{h,v:'nota',k:m[1],n:'blog'};if(['tienda','que-es','blog'].includes(h))return{h,v:h,n:h};return{h,v:'inicio',n:'inicio'}};
const campo=()=>{if(!hoy)return;let c=hoy.v==='nota'?'#d9c2fa':'#fff';if(hoy.v==='inicio'){const y=70,d=e=>{const b=e.getBoundingClientRect();return b.top<=y+8&&b.bottom>y};c=d(pista)||scrollY<9?(hero.dataset.e==='santa'?'#e6f01e':'#d9c2fa'):d(va)?'#d9c2fa':d($('.foot'))?'#e6f01e':'#fff'}else if(hoy.v==='nota'&&scrollY>420)c='#fff';if(campo.c!==c)document.body.style.setProperty('--campo',campo.c=c)};
let clic=null;const alt={};try{history.scrollRestoration='manual'}catch{}addEventListener('scroll',()=>{if(hoy){alt[hoy.h]=scrollY;campo()}},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;clic=a.closest('.pr,.des,.dn a')||a;$$('dialog[open]').forEach(d=>d.close());if(a.hash===(location.hash||'#inicio')){clic=null;scrollTo({top:0,behavior:quieto.matches?'instant':'smooth'})}});
function poner(a,nuevo,foco){hoy=a;viaje++;document.body.dataset.ruta=a.v;$$('[data-v]').forEach(v=>v.hidden=v.dataset.v!==a.v);$$('[data-r]').forEach(l=>l.dataset.r===a.n?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));campo();const t=$(`[data-v="${a.v}"]`).dataset.t;if(t)document.title=a.v==='inicio'?'Holy Moly editorial ligera':t+', Holy Moly';if(a.v==='producto'){cual=a.k;cant=1;prod()}if(a.v==='nota')nota(a.k);vigila($(`[data-v="${a.v}"]`));scrollTo({top:nuevo?0:alt[a.h]||0,behavior:'instant'});if(foco)$(`[data-v="${a.v}"] h1`)?.focus({preventScroll:true})}
/* Lo que se mueve al llegar a cada ruta. "e" es la espera: con telón, empieza cuando ya va subiendo */
const entra=(a,e)=>{if(quieto.matches||a.v==='inicio')return;const v=$(`[data-v="${a.v}"]`),h=v.querySelector('h1'),s=v.querySelector('.cab .ent');if(a.v==='producto'){alza($('#pos b'),e,34);return}alza(h,e,a.v==='nota'?55:a.v==='que-es'?24:42);s?.animate([{transform:'translateY(26px)',opacity:0},{transform:'none',opacity:1}],{duration:700,delay:e+260,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})};
/* Telón: un solo panel que sube, tapa, y sigue subiendo. Solo se mueve con transform; la página cambia mientras está tapada */
const telon=$('#telon'),TEL={inicio:'holy moly',tienda:'tienda','que-es':'qué es',blog:'blog'};let tapando=0;
async function baraja(a,nuevo,foco){let abre_;cortina=new Promise(r=>abre_=r);const id=++tapando,p=telon.firstElementChild,ez='cubic-bezier(.65,0,.2,1)',vivo=()=>id===tapando;p.textContent=TEL[a.n];delete p.dataset.p;parte(p,'letra');telon.dataset.n=a.n;telon.hidden=false;telon.getAnimations().forEach(x=>x.cancel());alza(p,90,16);
await telon.animate([{transform:'translateY(115%)'},{transform:'none'}],{duration:340,easing:ez,fill:'both'}).finished.catch(()=>{});if(!vivo())return abre_();
poner(a,nuevo,foco);entra(a,150);await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,90)));setTimeout(abre_,170);if(!vivo())return;
await telon.animate([{transform:'none'},{transform:'translateY(-115%)'}],{duration:420,easing:ez,fill:'both'}).finished.catch(()=>{});if(vivo())telon.hidden=true}
/* Con el gesto de regresar del teléfono, el navegador ya anima: no se anima dos veces */
let gesto=false;addEventListener('popstate',e=>{gesto=!!e.hasUAVisualTransition});
function ir(){const a=leer(),o=clic,de=hoy,vuelve=!!o?.matches?.('a.lk')&&(de?.v==='producto'&&a.v==='tienda'||de?.v==='nota'&&a.v==='blog'),nuevo=!hoy||!!o&&!vuelve,foco=!!hoy,ya=gesto;clic=null;gesto=false;
if(!de||quieto.matches||ya){poner(a,nuevo,foco);if(!ya)entra(a,120);return}
if(tapando&&!telon.hidden&&!o){tapando++;telon.hidden=true}
const c=(a.v==='producto'||a.v==='nota')&&o?.matches?.('.pr,.des,.dn a')?(o.querySelector('.fo')||o):null;
if(o&&!c&&!vuelve)return baraja(a,nuevo,foco);
if(!document.startViewTransition){poner(a,nuevo,foco);entra(a,0);return}
const q=$('#nota header');let r=null;if(c){if(q)q.style.viewTransitionName='none';c.style.viewTransitionName='cartel'}
const t=document.startViewTransition(()=>{if(c)c.style.viewTransitionName='';poner(a,nuevo,foco);if(!c&&(de.v==='producto'||de.v==='nota')&&a.v!==de.v){/* de regreso, el cartel vuelve a su tarjeta si está a la vista */const k=$(`[data-v="${a.v}"] [data-k="${de.v==='nota'?de.h:de.k}"]`),f=k&&(k.querySelector('.fo')||k),b=f?.getBoundingClientRect();if(b&&b.bottom>80&&b.top<innerHeight-40){r=f;f.classList.remove('esp');f.style.viewTransitionName='cartel'}}else entra(a,60)});
t.finished.finally(()=>{if(c)c.style.viewTransitionName='';if(r)r.style.viewTransitionName=''});t.ready.catch(()=>{})}
addEventListener('hashchange',ir);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({car,caja,gente}));
const ini=d=>{car=d?.car||{};caja=d?.caja||caja;gente=d?.gente??8;$('#gente-n').value=gente;ranuras();pintar();fiesta();ir();vigila($('.foot'));abre()};hot?.ready?hot.ready(ini):ini(hot?.data);
}
