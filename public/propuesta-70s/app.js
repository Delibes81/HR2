{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],mx=n=>'$'+n.toLocaleString('es-MX');
const M='#ffffff',Y='#ffc21a',O='#ff6b1a',R='#e5127d',V='#34103b';
const quieto=matchMedia('(prefers-reduced-motion:reduce)');
let alto=false;const despertar=[]; /* botón "Pausar movimiento" del pie */

/* ---------- Dibujo: sobres, arcos y franjas (se cambian por fotos cuando lleguen) ---------- */
const sobre=(k,x,y,h,r=0)=>`<use href="#s-${k==='l'?'l':'n'}" x="${x}" y="${y}" width="${h/4.2}" height="${h}" transform="rotate(${r} ${x+h/8.4} ${y+h/2})"/>`;
const ramo=(l,h=300)=>`<svg viewBox="0 0 300 290" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${l.map((k,i)=>{const m=i-(l.length-1)/2;return sobre(k,150-h/8.4+m*(l.length>3?36:58),30+Math.abs(m)*16,h,m*(l.length>3?6:9))}).join('')}</svg>`;
const P={naranja:{t:'Caja Naranja',n:10,p:520,a:650,d:'10 sobres sabor naranja.',l:['n','n','n'],c:[O,Y,M,R],f:O},
limon:{t:'Caja Limón',n:10,p:520,a:650,d:'10 sobres sabor limón amarillo.',l:['l','l','l'],c:[Y,O,R,V],f:Y},
mix:{t:'3 Pack Mix',n:6,p:336,a:420,d:'6 sobres para probar los dos sabores.',l:['n','l','n','l','n','l'].slice(0,6),c:[R,V,O,Y],f:R}};
const info=k=>P[k]||{t:'Mi caja: '+[...k.slice(1)].filter(x=>x==='n').length+' naranja y '+[...k.slice(1)].filter(x=>x==='l').length+' limón',p:520,l:['n','l','n'],c:[V,R,O,Y]};
const arco=p=>`<i style="--c:${p.c[1]}"></i><i style="--c:${p.c[2]}"></i><i style="--c:${p.c[3]}"></i>${ramo(p.l)}`;
const aros=(cx,cy,rs,cs)=>rs.map((r,i)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cs[i%cs.length]}"/>`).join('');

/* La cinta que sale del sobre: el mismo trazo cuatro veces, cada vez más delgado */
const cinta=(d,g)=>[[V,1],[R,.76],[O,.5],[Y,.24]].map(([c,k])=>`<path class="trazo" pathLength="1" d="${d}" stroke="${c}" stroke-width="${g*k}"/>`).join('');
$('#cin-d').innerHTML=cinta('M1152 300C1130 470 1335 440 1335 575S1190 715 1060 690 850 730 830 960',150)+`<g class="nace">${sobre('n',1106,-110,470,16)}</g>`;
$('#cin-m').innerHTML=cinta('M322 520C318 580 372 575 354 625S262 660 262 800',62)+`<g class="nace">${sobre('n',296,330,215,12)}</g>`;

/* ---------- Titulares líquidos ----------
   Cada letra es una lista de puntos (letras.js). Las orillas de cada renglón son olas
   compartidas con el vecino, y el puntero empuja la ola. */
$$('.liq').forEach(el=>{const L=LETRAS[el.dataset.l],cv=document.createElement('canvas'),x=cv.getContext('2d');cv.setAttribute('aria-hidden','true');el.append(cv);
let W=0,H=0,ver=false,id=0,px=.5,py=.5,f=0,meta=0,ult=0;
const pinta=t=>{const s=t/1000,n=L.length,A=H*.052,h=(H-A*2.6)/n,g=h*.085,ox=W*.018;
const ola=(u,k)=>A*(Math.sin(u*5+.5+k*.4+s*.7)+.42*Math.sin(u*10.5+k*.8-s*.5))+f*A*1.5*Math.exp(-((u-px)**2)/.028)*Math.sin((k/n-py)*3.2);
x.clearRect(0,0,W,H);x.fillStyle=el.dataset.c;
L.forEach((cs,k)=>{x.beginPath();for(const p of cs){for(let i=0;i<p.length;i+=2){const u=p[i]/1000,v=p[i+1]/1000,a=k*h+ola(u,k),b=(k+1)*h-g+ola(u,k+1),X=ox+u*(W-ox*2)+ox*Math.sin((k+v)*2.1+s*.6),Z=A*1.3+a+(b-a)*v;i?x.lineTo(X,Z):x.moveTo(X,Z)}x.closePath()}x.fill()})};
const paso=t=>{id=0;if(!ver)return;if(t-ult>24){f+=(meta-f)*.09;pinta(t);ult=t}if(!quieto.matches&&!alto)id=requestAnimationFrame(paso)};
const mueve=()=>{if(ver&&!id)id=requestAnimationFrame(paso)};despertar.push(mueve);
new ResizeObserver(([e])=>{const r=e.contentRect,d=Math.min(devicePixelRatio||1,2);if(!r.width)return;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);pinta(ult||900);mueve()}).observe(el);
new IntersectionObserver(([e])=>{ver=e.isIntersecting;mueve()}).observe(el);
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();px=(e.clientX-r.left)/r.width;py=(e.clientY-r.top)/r.height;meta=1});el.addEventListener('pointerleave',()=>meta=0)});

/* ---------- Inicio ---------- */
$('#arcos').innerHTML=Object.entries(P).map(([k,p])=>`<article class="sb"><a class="arco" href="#producto-${k}" style="--a:${p.c[0]}" tabindex="-1" aria-hidden="true">${arco(p)}</a><div class="d"><div><h3><a href="#producto-${k}">${p.t}</a></h3><p>${p.d}</p></div><p class="pre">${mx(p.p)}<s>${mx(p.a)}</s></p><button class="btn" type="button" data-add="${k}">Agregar</button></div></article>`).join('');

/* Sol, luna, amanecer: tres estados mezclados según el avance del scroll */
const CIELO=[{f:O,x:.76,y:.66,s:1,c:[R,'#f23a52',Y,'#ffdf70',M]},{f:V,x:.78,y:.48,s:.82,c:['#56205f','#8c2274',R,Y,M]},{f:M,x:.82,y:.98,s:1.65,c:[Y,'#ff9a1a',O,R,V]}];
$('#astro').innerHTML=[0,1,2,3,4].map(i=>`<i style="inset:${i*9.4}%"></i>`).join('');
const rgb=h=>[1,3,5].map(i=>parseInt((h.length<7?'#ffffff':h).slice(i,i+2),16)),entre=(a,b,t)=>a+(b-a)*t,tono=(a,b,t)=>{const p=rgb(a),q=rgb(b);return`rgb(${p.map((v,i)=>Math.round(entre(v,q[i],t)))})`};
function cielo(){const s=$('#cielo'),r=s.getBoundingClientRect();if(!r.height||r.bottom<0||r.top>innerHeight)return;
const p=Math.max(0,Math.min(1.999,-r.top/(r.height-innerHeight)*2)),i=p|0,q=p-i,t=q*q*(3-2*q),a=CIELO[i],b=CIELO[i+1],m=innerWidth<760,X=m?.5:entre(a.x,b.x,t),Z=entre(a.y,b.y,t)+(m?.12:0)+Math.sin(q*Math.PI)*.34;
$('#esc').style.background=tono(a.f,b.f,t);$('#astro').style.transform=`translate(${X*innerWidth}px,${Z*innerHeight}px) scale(${entre(a.s,b.s,t)})`;[...$('#astro').children].forEach((e,k)=>e.style.background=tono(a.c[k],b.c[k],t))}
let pend=0;const alMover=()=>{if(!pend)pend=requestAnimationFrame(()=>{pend=0;cielo()})};addEventListener('scroll',alMover,{passive:true});addEventListener('resize',alMover);

$('#voces').innerHTML=[['No tenía muchas expectativas, probé otras opciones más económicas y no se comparan con Holy Moly.','Flavio'],['Me desvelé y al otro día se los juro que me sentía súper bien, ¡sin duda lo recomiendo!','Arturo'],['Lo tomé antes de ir a una fiesta, ¿y qué les digo? No me dio CRUDA. ¡Gracias, Holy Moly!','Jhosh']].map(([t,n],i,l)=>`<figure role="group" aria-roledescription="testimonio" aria-label="${i+1} de ${l.length}"><blockquote>${t}</blockquote><figcaption>${n}</figcaption></figure>`).join('');
const pasar=d=>{const v=$('#voces'),n=v.children.length,i=Math.round(v.scrollLeft/v.clientWidth);v.scrollTo({left:((i+d+n)%n)*v.clientWidth,behavior:quieto.matches?'instant':'smooth'})};
$('#voces').onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();pasar(d)}};

$('#pausa').onclick=e=>{alto=!alto;document.documentElement.toggleAttribute('data-pausa',alto);e.target.setAttribute('aria-pressed',alto);despertar.forEach(f=>f())};

/* ---------- Pinta tu caja ---------- */
let caja='nnnnnnllll',car={},cant=1,gente=8,pinta=null;
$('#franjas').innerHTML=[...Array(10)].map((_,i)=>`<button type="button" data-i="${i}"><img src="img/logo.png" width="560" height="434" alt=""></button>`).join('');
function franjas(){$$('#franjas button').forEach((b,i)=>{const l=caja[i]==='l';b.setAttribute('aria-pressed',l);b.setAttribute('aria-label',`Sobre ${i+1}: ${l?'limón amarillo':'naranja'}`)});const l=[...caja].filter(c=>c==='l').length;$('#cuenta').textContent=!l?'10 de naranja':l===10?'10 de limón':`${10-l} de naranja y ${l} de limón`}
const pon=(i,c)=>{if(caja[i]===c)return;caja=caja.slice(0,i)+c+caja.slice(i+1);franjas()};
$('#franjas').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;pinta=caja[i]==='l'?'n':'l';pon(i,pinta);b.releasePointerCapture?.(e.pointerId)});
addEventListener('pointermove',e=>{if(!pinta)return;const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('#franjas [data-i]');if(b)pon(+b.dataset.i,pinta)});
for(const t of['pointerup','pointercancel'])addEventListener(t,()=>pinta=null);
$('#franjas').addEventListener('click',e=>{if(e.detail)return;const b=e.target.closest('[data-i]');if(b)pon(+b.dataset.i,caja[b.dataset.i]==='l'?'n':'l')}); /* teclado */

/* ---------- Carrito ---------- */
const dlg=$('#dlg');
const orden=k=>P[k]?k:'m'+[...k.slice(1)].sort().reverse().join('');
function pintar(){const e=Object.entries(car),t=e.reduce((s,[k,q])=>s+info(k).p*q,0);$('#n').textContent=e.reduce((s,x)=>s+x[1],0);
$('#items').innerHTML=e.length?e.map(([k,q])=>{const p=info(k);return`<div class="li"><div class="arco" style="--a:${p.c[0]}">${arco(p)}</div><div><h3>${p.t}</h3><div class="f"><div class="st"><button type="button" data-q="${k}" data-v="-1" aria-label="Quitar uno">−</button><output>${q}</output><button type="button" data-q="${k}" data-v="1" aria-label="Agregar uno">+</button></div>${mx(p.p*q)}</div></div></div>`}).join('')+`<div class="tot"><p><span>Total</span><span>${mx(t)}</span></p><p>Envío sin costo</p><button class="btn" type="button" id="pagar">Ir a pagar</button><p class="nota" id="pn" role="status"></p></div>`
:`<div class="vac"><svg viewBox="0 0 200 100" aria-hidden="true">${aros(100,100,[100,76,52,28],[V,R,O,Y])}</svg><p class="big">Aquí todavía no sale el sol.</p><a class="btn" href="#tienda">Ir a la tienda</a></div>`}
const mas=(k,q)=>{k=orden(k);car[k]=(car[k]||0)+q;if(car[k]<1)delete car[k];pintar()};
const agrega=l=>{l.forEach(([k,q])=>mas(k,q));const b=$('#n');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');if(!dlg.open)dlg.showModal()};
$('#abrir').onclick=()=>dlg.showModal();$('#cerrar').onclick=()=>dlg.close();$('#add-mix').onclick=()=>agrega([['m'+caja,1]]);
if(!('closedBy' in HTMLDialogElement.prototype))dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left)dlg.close()});
$('#abre-nav').onclick=()=>$('#nav').showModal();$('#cierra-nav').onclick=()=>$('#nav').close();
document.addEventListener('click',e=>{const b=e.target.closest('[data-add],[data-q],[data-p],#pagar');if(!b)return;const d=b.dataset;
if(d.add)agrega([[d.add,1]]);else if(d.q){mas(d.q,+d.v)}else if(d.p)pasar(+d.p);else $('#pn').textContent='Es una maqueta: el pago se conecta en la etapa de compra.'});

/* ---------- Tienda ---------- */
$('#pisos').innerHTML=Object.entries(P).map(([k,p])=>`<section class="piso" style="--f:${p.f};--ft:${k==='mix'?'#fff':V}"><div class="w"><a class="arco" href="#producto-${k}" style="--a:${k==='mix'?V:M}" tabindex="-1" aria-hidden="true">${arco({...p,c:{naranja:[M,Y,R,V],limon:[M,O,R,V],mix:[V,O,Y,M]}[k]})}</a><div class="tx sb"><h2><a href="#producto-${k}">${p.t}</a></h2><p>${p.d} Sale en ${mx(p.p/p.n)} por sobre.</p><div class="cifra">${mx(p.p)} <s>${mx(p.a)}</s></div><div class="dos"><button class="btn${k==='mix'?' cl':''}" type="button" data-add="${k}">Agregar</button><a class="lk" href="#producto-${k}">Ver detalle</a></div></div></div></section>`).join('')+`<section class="piso" style="--f:${M}"><div class="w"><a class="arco" href="#arma" style="--a:${V}" tabindex="-1" aria-hidden="true">${arco({l:['n','l','n','l','n'],c:[V,R,O,Y]})}</a><div class="tx sb"><h2><a href="#arma">Pinta tu caja</a></h2><p>10 sobres con los sabores que tú elijas. Precio de muestra.</p><div class="cifra">$520</div><a class="btn" href="#arma">Pintarla</a></div></div></section>`;
function combo(n){let m=null;for(let a=0;a<=4;a++)for(let b=0;b<=7;b++){const s=10*a+6*b,p=a*P.naranja.p+b*P.mix.p;if(s>=n&&(!m||p<m.p))m={a,b,s,p}}return m} /* la compra más barata que alcanza */
function fiesta(){const c=combo(gente),r=c.s-gente;$('#g-n').textContent=gente;$('#gente-n').setAttribute('aria-valuetext',gente+' personas');$('#rayas').innerHTML=[...Array(c.s)].map((_,i)=>`<i${i<gente?'':' class="so"'}></i>`).join('');
$('#g-r').innerHTML=`<h3>${[c.a&&`${c.a} caja${c.a>1?'s':''}`,c.b&&`${c.b} pack${c.b>1?'s':''} mix`].filter(Boolean).join(' + ')}: ${mx(c.p)}</h3><p>${c.s} sobres, ${r?`te sobra${r>1?'n':''} ${r}`:'justo los que necesitas'}.</p>`}
$('#gente-n').oninput=e=>{gente=+e.target.value;fiesta()};$('#g-add').onclick=()=>{const c=combo(gente);agrega([['naranja',Math.ceil(c.a/2)],['limon',c.a>>1],['mix',c.b]].filter(x=>x[1]))};

/* ---------- Producto ---------- */
const elegido=()=>$('#pr-m').checked?'mix':$('#sa-l').checked?'limon':'naranja';
function prod(){const k=elegido(),p=P[k],c={naranja:[Y,M,R],limon:[O,R,V],mix:[V,O,Y]}[k];$('#fs').hidden=k==='mix';$('#p-t').textContent=p.t;$('#p-p').innerHTML=`${mx(p.p*cant)} <s>${mx(p.a*cant)}</s><small>Envío sin costo</small>`;$('#c').textContent=cant;$('#cm').disabled=cant<2;
$('#vis').style.setProperty('--f',p.f);if($('#vis').dataset.k!==k){$('#vis').dataset.k=k;$('#vis').innerHTML=`<svg viewBox="0 0 700 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración de sobres de Holy Moly">${aros(350,760,[560,440,320],c)}<g class="nace">${k==='mix'?[0,1,2,3,4,5].map(i=>sobre(i%2?'l':'n',302+(i-2.5)*74,170+Math.abs(i-2.5)*22,430,(i-2.5)*6)).join(''):sobre(k==='limon'?'l':'n',282,90,570,8)}</g></svg>`}}
$('#cm').onclick=()=>{cant--;prod()};$('#cp').onclick=()=>{cant++;prod()};$('#fp').onchange=prod;$('#fp').onsubmit=e=>{e.preventDefault();agrega([[elegido(),cant]]);cant=1;prod()};

/* ---------- Qué es ---------- */
const espiral=(()=>{let d='';for(let i=0;i<=150;i++){const a=i/150*Math.PI*6,r=6+i/150*66;d+=(i?'L':'M')+(100+r*Math.cos(a)).toFixed(1)+' '+(100+r*Math.sin(a)).toFixed(1)}return d})();
$('#vasos').innerHTML=[['Agua natural','Bien fría. Mineral o con gas no: hace espuma y cambia el sabor.',aros(100,100,[100,86],[V,'#ffffff'])],['Un sobre completo','Naranja o limón amarillo.',aros(100,100,[100,86,46,30,14],[V,'#ffffff',O,Y,R])],['Revuelve','Hasta que se disuelva por completo.',aros(100,100,[100,86],[V,Y])+`<path class="remo" d="${espiral}" fill="none" stroke="${O}" stroke-width="12" stroke-linecap="round"/>`],['Mucho hielo','Y listo, a lo que sigue.',aros(100,100,[100,86],[V,O])+[[62,58,-14],[104,72,20],[74,108,8]].map(([x,y,g])=>`<rect x="${x}" y="${y}" width="42" height="42" rx="9" fill="${M}" transform="rotate(${g} ${x+21} ${y+21})"/>`).join('')]].map(([t,d,a])=>`<li class="sb"><svg viewBox="0 0 200 200" aria-hidden="true">${a}</svg><h3>${t}</h3><p>${d}</p></li>`).join('');
$('#rueda').innerHTML=[[0,O],[13,Y],[26,M]].map(([i,c])=>`<i style="inset:${i}%;background:${c}"></i>`).join('')+['vit','min'].map((g,j)=>`<div class="aro" style="--n:${NUTRI[g].length};--radio:${j?'-30.4cqw':'-43.4cqw'}">${NUTRI[g].map(([s,n],i)=>`<button type="button" style="--i:${i}" data-n="${g}-${i}" aria-label="${n}" aria-pressed="false">${s}</button>`).join('')}</div>`).join('')+'<div class="nu" id="nu"></div>';
let giro=0;function nutri(c){const[g,i]=c.split('-'),[s,n,d]=NUTRI[g][i],meta=-i/NUTRI[g].length*360;giro+=((meta-giro)%360+540)%360-180;$('#rueda').style.setProperty('--giro',giro+'deg');$$('[data-n]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===c));$('#nu').innerHTML=`<strong>${s}</strong>`;$('#dato').innerHTML=`<b>${n}</b>${d}`}
$('#rueda').onclick=e=>{const b=e.target.closest('[data-n]');if(b)nutri(b.dataset.n)};nutri('min-0');
$('#gente').innerHTML=EQUIPO.map(([n,r])=>`<li><b>${n}</b><span>${r}</span></li>`).join('');
$('#faqs').innerHTML=DUDAS.map(([q,a],i)=>`<details${i?'':' open'}><summary>${q}</summary><p>${a}</p></details>`).join('');

/* ---------- Blog: cada nota tiene su propio patrón ---------- */
const gota=(r,c,b)=>`<path fill="${c}" d="M${200-r} 170a${r} ${r} 0 0 1 ${2*r} 0V${200+b}a${r*.2} ${r*.2} 0 0 1-${r*.4} 0v-${b*.5}a${r*.2} ${r*.2} 0 0 0-${r*.4} 0v${b*.9}a${r*.2} ${r*.2} 0 0 1-${r*.4} 0v-${b*.75}a${r*.2} ${r*.2} 0 0 0-${r*.4} 0v${b*.35}a${r*.2} ${r*.2} 0 0 1-${r*.4} 0z"/>`;
const OP={resaca:[V,M,`<path fill="${R}" d="M0 0h400v400H0z"/>${gota(150,Y,150)}${gota(112,O,110)}${gota(74,V,74)}${gota(36,M,40)}`],
mitos:[O,V,`<path fill="${V}" d="M0 0h400v400H0z"/>${[0,1,2,3,4].map(j=>[0,1,2,3,4].map(i=>{const x=i*80+40,y=j*80+40,t=(i+j)%2;return`<g transform="rotate(${(i*2+j)%4*90} ${x} ${y})"><path fill="${t?R:O}" d="M${x-40} ${y}a40 40 0 0 1 80 0z"/><path fill="${t?Y:M}" d="M${x-20} ${y}a20 20 0 0 1 40 0z"/></g>`}).join('')).join('')}`],
tragos:[R,'#fff',`<path fill="${V}" d="M0 0h400v400H0z"/>${[190,164,138,112,86,60,34].map((r,i)=>`<circle cx="${200+Math.sin(i*1.05)*i*5.5}" cy="${200+Math.cos(i*1.05)*i*5.5}" r="${r}" fill="${[Y,O,R,V,M,O,R][i]}"/>`).join('')}`]};
const op=k=>`<svg class="op" viewBox="0 0 400 400" aria-hidden="true">${OP[k][2]}</svg>`;
const filas=l=>l.map(k=>{const n=NOTAS[k];return`<a href="#blog-${k}"><div><h3>${n.t}</h3><p>${n.s}</p><small>${n.m} min de lectura</small></div>${op(k)}</a>`}).join('');
$('#l-ini').innerHTML=$('#l-blog').innerHTML=filas(Object.keys(NOTAS));
function nota(k){const n=NOTAS[k];$('#nota').innerHTML=`<header class="port" style="--f:${OP[k][0]};--ft:${OP[k][1]}"><div class="w"><div><a class="lk" href="#blog">← Blog</a><h1 tabindex="-1">${n.t}</h1><p>${n.a} · ${n.m} min de lectura</p></div>${op(k)}</div></header><div class="w aire"><div class="cuerpo">${n.h}</div></div><section class="aire" style="background:var(--sol)"><div class="w"><h2>Sigue leyendo</h2><div class="lista">${filas(Object.keys(NOTAS).filter(x=>x!==k))}</div></div></section>`}

/* ---------- Rutas ----------
   #inicio #tienda #producto-naranja #que-es #blog #blog-mitos, y #arma que baja a "Pinta tu caja" */
const leer=()=>{const h=location.hash.slice(1)||'inicio';let m;if((m=h.match(/^producto-(\w+)$/))&&P[m[1]])return{h,v:'producto',k:m[1],n:'tienda'};if((m=h.match(/^blog-(\w+)$/))&&NOTAS[m[1]])return{h,v:'nota',k:m[1],n:'blog'};if(['tienda','que-es','blog'].includes(h))return{h,v:h,n:h};return{h,v:'inicio',n:'inicio',a:h==='arma'}};
let hoy=null,clic=false,vez=0;const altura={};try{history.scrollRestoration='manual'}catch{}
addEventListener('scroll',()=>{if(hoy)altura[hoy.h]=scrollY},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;clic=true;$$('dialog[open]').forEach(d=>d.close());if(a.hash===(location.hash||'#inicio')){clic=false;hoy.a?$('#arma').scrollIntoView():scrollTo({top:0})}});
function poner(a,nuevo,foco){hoy=a;$$('[data-v]').forEach(v=>{v.hidden=v.dataset.v!==a.v;if(!v.hidden)document.body.style.setProperty('--campo',v.dataset.campo)});$$('[data-r]').forEach(l=>l.dataset.r===a.n?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));
if(a.v==='producto'){$(a.k==='mix'?'#pr-m':'#pr-c').checked=true;if(a.k!=='mix')$(a.k==='limon'?'#sa-l':'#sa-n').checked=true;cant=1;prod()}if(a.v==='nota')nota(a.k);
if(a.a)$('#arma').scrollIntoView({behavior:'instant'});else scrollTo({top:nuevo?0:altura[a.h]||0,behavior:'instant'});if(foco&&!a.a)$(`[data-v="${a.v}"] h1`)?.focus({preventScroll:true});cielo()}
function ir(){const a=leer(),nuevo=clic||!hoy,foco=!!hoy,v=++vez;clic=false;if(!hoy||quieto.matches)return poner(a,nuevo,foco);
const t=$('#telon'),c=[...t.children],ms=430,ret=70;t.style.visibility='visible';
const sube=c.map((i,k)=>i.animate([{transform:'translateY(110%)'},{transform:'none'}],{duration:ms,delay:k*ret,easing:'cubic-bezier(.6,0,.2,1)',fill:'both'}));
sube[3].finished.then(()=>{if(v!==vez)return;poner(a,nuevo,foco);const s=c.map((i,k)=>i.animate([{transform:'none'},{transform:'translateY(-110%)'}],{duration:ms+60,delay:(3-k)*ret,easing:'cubic-bezier(.6,0,.2,1)',fill:'both'}));
s[0].finished.then(()=>{if(v===vez){t.style.visibility='hidden';c.forEach(i=>i.getAnimations().forEach(x=>x.cancel()))}}).catch(()=>{})}).catch(()=>{})}
addEventListener('hashchange',ir);

const hot=window.claude?.hot;hot?.snapshot?.(()=>({car,caja,gente}));
const ini=d=>{car=d?.car||{};caja=d?.caja||caja;gente=d?.gente??8;$('#gente-n').value=gente;franjas();pintar();fiesta();prod();ir()};
hot?.ready?hot.ready(ini):ini(hot?.data);
}
