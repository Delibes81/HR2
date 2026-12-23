{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],mx=n=>'$'+n.toLocaleString('es-MX'),quieto=matchMedia('(prefers-reduced-motion:reduce)');
const im=(n,c='',a='')=>`<img src="img/${n}.webp" class="${c}" alt="${a}" loading="lazy">`;
/* Cada producto tiene su color en todo el sitio. Las imágenes se cambian por fotos en img/ */
const P={naranja:{t:'Caja Naranja',c:'naranja',n:10,p:520,a:650,i:'cn',f:'--lila',x:'--vino',k:'--coral',d:'10 sobres sabor naranja.'},
limon:{t:'Caja Limón',c:'limón',n:10,p:520,a:650,i:'cl',f:'--vino',x:'--acido',k:'--rosa',d:'10 sobres sabor limón amarillo.'},
mix:{t:'3 Pack Mix',c:'mix',n:6,p:336,a:420,i:'mix',f:'--rosa',x:'--vino',k:'--acido',d:'6 sobres para probar los dos sabores.'},
arma:{t:'Arma tu caja',c:'la tuya',n:10,p:520,i:'sn',f:'--coral',x:'--vino',k:'--acido',d:'10 lugares. Tú pones los sabores. Precio de muestra.'}};
const info=k=>P[k]||{...P.arma,t:'Mi caja: '+[...k.slice(1)].filter(x=>x==='n').length+' naranja, '+[...k.slice(1)].filter(x=>x==='l').length+' limón'};
const col=p=>`--f:var(${p.f});--c:var(${p.x})`,claro=p=>p.f==='--vino'?' cl':'';
const pro=(k,w,x='')=>{const p=P[k],ar=k==='arma';return`<article class="t pro peg ${k==='mix'?'an':''} ${ar?'arcaja':''}" data-k="${k}" style="${col(p)};${w}"><div class="in"><h3 class="no gr"><a href="#producto-${k}">${p.c}</a></h3><div class="fi ab"><p class="pr">${mx(p.p)}${p.a?`<s>${mx(p.a)}</s>`:''}<small>${p.n} sobres${x}</small></p>${ar?`<a class="btn" href="#producto-arma" style="--ho:var(--acido)">Armarla</a>`:`<button class="btn${claro(p)}" type="button" data-add="${k}" style="--ho:var(--acido)">Agregar</button>`}</div></div>${ar?`<div class="obj">${[...'nlnnlnllnl'].map(c=>im('s'+c)).join('')}</div>`:im(p.i,'obj')}</article>`};

/* ---------- Portada: la bola disco gira de cruda a sagrada ---------- */
$$('.pal').forEach(e=>{e.innerHTML=e.dataset.p.split('|').map((w,j)=>`<span class="${'ab'[j]}">${[...w].map((l,i)=>`<i style="--i:${i}">${l}</i>`).join('')}</span>`).join('')});
const N=26,hero=$('#hero'),cv=$('#bola canvas'),cx=cv.getContext('2d'),fr=[];let pos=0,meta=0,raf=0,vel=0,listo=false,tocado=false;
const carga=s=>{const i=new Image();i.src=s;return i.decode().then(()=>i)};
function dibuja(){const k=Math.round(pos*(N-1)),im=pos<=.002?fr.a:pos>=.998?fr.z:fr[k];if(!im)return;cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0,cv.width,cv.height);const e=pos>.46?'santa':'cruda';if(hero.dataset.e!==e){hero.dataset.e=e;$('#vuelta').textContent=e==='santa'?'Otra vuelta':'Dale la vuelta';if(hoy?.v==='inicio')campo()}}
const paso=t=>{const dt=Math.min(40,t-vel);vel=t;const d=meta-pos,v=dt/1150;pos=Math.abs(d)<=v?meta:pos+Math.sign(d)*v;dibuja();raf=pos===meta?0:requestAnimationFrame(paso)};
const gira=m=>{meta=m;if(!listo)return;if(quieto.matches){pos=m;return dibuja()}if(!raf){vel=performance.now();raf=requestAnimationFrame(paso)}};
Promise.all([carga('img/cruda.webp'),carga('img/santa.webp'),...[...Array(N)].map((_,i)=>carga(`img/giro/${String(i).padStart(2,'0')}.webp`))]).then(([a,z,...f])=>{fr.push(...f);fr.a=a;fr.z=z;cv.width=a.naturalWidth;cv.height=a.naturalHeight;listo=true;dibuja();$('#bola img').style.visibility='hidden';if(!quieto.matches)setTimeout(()=>{if(!tocado&&hoy?.v==='inicio'&&scrollY<200)gira(1)},900)}).catch(()=>{});
$('#vuelta').onclick=()=>{tocado=true;gira(meta?0:1)};
let ar=null;const bo=$('#bola');bo.addEventListener('pointerdown',e=>{if(!listo)return;tocado=true;ar={x:e.clientX,p:pos,m:0};bo.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);raf=0});
bo.addEventListener('pointermove',e=>{if(!ar)return;const d=e.clientX-ar.x;ar.m=Math.max(ar.m,Math.abs(d));pos=Math.max(0,Math.min(1,ar.p+(ar.p>.5?-1:1)*Math.abs(d)/(bo.clientWidth*.75)));dibuja()});
for(const t of['pointerup','pointercancel'])bo.addEventListener(t,()=>{if(!ar)return;const tap=ar.m<6,p=ar.p;ar=null;gira(tap?(p>.5?0:1):pos>.5?1:0)});

/* ---------- Muro de carteles ---------- */
$('#muro').innerHTML=pro('naranja','--w:4;--h:5;--mw:1')+pro('limon','--w:4;--h:5;--mw:1')+pro('mix','--w:4;--h:5')
+`<a class="t vaso peg" href="#que-es" style="--f:var(--acido);--w:5;--h:7;--mh:3;--rr:-1.4deg"><div class="in"><h3 class="ti gr">agua fría, un sobre, <span class="gu">mucho hielo</span></h3><small class="ab" style="text-decoration:underline;text-underline-offset:4px">Cómo se prepara</small></div>${im('vaso','obj')}</a>
<figure class="t cita peg" style="--f:var(--coral);--k:var(--vino);--w:4;--h:4;--mh:2"><div class="in"><blockquote class="cu">Probé otras opciones más económicas y no se comparan con Holy Moly.</blockquote><small>Flavio</small></div></figure>
<div class="t salud peg" style="--f:var(--vino);--c:var(--lila);--w:3;--h:7;--mw:1;--mh:2" aria-hidden="true"><b>salud</b></div>
<a class="t arm peg" href="#producto-arma" style="--f:var(--lila);--w:4;--h:3;--mw:1;--mh:2"><div class="in"><h3 class="ti gr">arma tu caja</h3><p class="pz">$520, 10 sobres</p></div><div class="ra">${[...'nlnnlnllnl'].map((c,i)=>`<img src="img/s${c}.webp" alt="" loading="lazy" style="--i:${i}">`).join('')}</div></a>
<a class="t peg" href="#que-es" style="--f:var(--vino);--w:7;--h:6;--mh:2;--rr:-1deg"><div class="in lin"><h3 class="oc">Todo lo que trae un sobre</h3><p class="l1">Sodio Potasio Magnesio</p><p class="l2">Vitamina C, B12, B6, Zinc, Calcio</p><p class="l3">Yodo, Fósforo, Manganeso, Vitaminas A, B1, B2, B9, D3 y E</p><p class="ab">9 vitaminas, 8 minerales, 3 aminoácidos y 0 azúcar</p></div></a>
<a class="t not peg" href="#blog-mitos" style="--f:var(--rosa);--w:5;--h:6;--gi:-4deg"><div class="in"><h3 class="ti gr">el taco <span class="gu">milagroso</span> y otros mitos</h3></div>${im('taco','obj')}</a>
<figure class="t cita peg" style="--f:var(--acido);--k:var(--coral);--w:4;--h:4"><div class="in"><blockquote class="cu">Me desvelé y al otro día se los juro que me sentía súper bien.</blockquote><small>Arturo</small></div></figure>
<a class="t tir peg" href="#blog-resaca" style="--f:var(--lila);--w:4;--h:4"><div class="in"><h3 class="ti cu">Resaca: el karma líquido después de la diversión</h3></div>${im('tirada','obj')}</a>
<a class="t wa peg" href="https://wa.me/525596314008" style="--f:var(--coral);--w:4;--h:4;--gi:8deg"><div class="in"><h3 class="ti tm">¿Dudas? Escríbenos por WhatsApp</h3></div>${im('hielo','obj')}</a>`;

/* ---------- Tienda ---------- */
$('#ana').innerHTML=Object.keys(P).map(k=>pro(k,'',`, ${mx(P[k].p/P[k].n)} cada uno`)).join('');
let caja='nnnnnnllll',car={},cant=1,gente=8,pinta=null,cual='naranja',hoy=null;
function combo(n){let m=null;for(let a=0;a<=4;a++)for(let b=0;b<=7;b++){const s=10*a+6*b,p=a*520+b*336;if(s>=n&&(!m||p<m.p))m={a,b,s,p}}return m} /* la compra más barata que alcanza */
function fiesta(){const c=combo(gente),r=c.s-gente;$('#g-n').textContent=gente;$('#gente-n').setAttribute('aria-valuetext',gente+' personas');$('#g-r').innerHTML=`<h3>Para ${gente===1?'ti':'los '+gente}</h3>${c.a?`<p class="l"><span>${c.a} caja${c.a>1?'s':''} de 10</span><span>${mx(c.a*520)}</span></p>`:''}${c.b?`<p class="l"><span>${c.b} pack${c.b>1?'s':''} mix de 6</span><span>${mx(c.b*336)}</span></p>`:''}<p class="l"><span>${r?`Te sobra${r>1?'n':''}`:'Justos'}</span><span>${r||c.s} sobre${(r||c.s)>1?'s':''}</span></p><p class="l to"><span>Total</span><span>${mx(c.p)}</span></p><button class="btn" type="button" id="g-add">Agregar todo</button>`}
$('#gente-n').oninput=e=>{gente=+e.target.value;fiesta()};

/* ---------- Carrito ---------- */
const dlg=$('#dlg'),orden=k=>P[k]?k:'m'+[...k.slice(1)].sort().reverse().join('');
function pintar(){const e=Object.entries(car),t=e.reduce((s,[k,q])=>s+info(k).p*q,0);$('#n').textContent=e.reduce((s,x)=>s+x[1],0);
$('#items').innerHTML=e.length?e.map(([k,q])=>{const p=info(k);return`<div class="it"><span style="${col(p)}">${im(p.i)}</span><div><h3>${p.t}</h3><div class="f"><div class="st"><button type="button" data-q="${k}" data-v="-1" aria-label="Quitar uno">−</button><output>${q}</output><button type="button" data-q="${k}" data-v="1" aria-label="Agregar uno">+</button></div>${mx(p.p*q)}</div></div></div>`}).join('')+`<p class="l"><span>Envío</span><span>Sin costo</span></p><p class="l to"><span>Total</span><span>${mx(t)}</span></p><button class="btn" type="button" id="pagar">Ir a pagar</button><p id="pn" role="status" style="font:500 15px/1.4 var(--ui);margin-top:10px"></p>`:`<div class="vac">${im('tirada')}<p>Aquí no hay nada. Como tu refri el domingo.</p><a class="btn" href="#tienda">Ver la tienda</a></div>`}
const mas=(k,q)=>{k=orden(k);car[k]=(car[k]||0)+q;if(car[k]<1)delete car[k];pintar()};
function agrega(l,de,k='sn'){l.forEach(([k,q])=>mas(k,q));const b=$('#n'),fin=()=>{b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');if(!dlg.open)dlg.showModal()};if(!de||quieto.matches)return fin();
const a=de.getBoundingClientRect(),z=b.getBoundingClientRect(),i=new Image();i.className='vuela';i.src=`img/${k}.webp`;i.alt='';document.body.append(i);const x0=a.left+a.width/2-22,y0=a.top-90,x1=z.left-10,y1=z.top-60;
i.animate([{transform:`translate(${x0}px,${y0+70}px) rotate(0) scale(.4)`},{transform:`translate(${x0}px,${y0-20}px) rotate(-14deg) scale(1)`,offset:.3},{transform:`translate(${x1}px,${y1}px) rotate(200deg) scale(.15)`}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)'}).finished.finally(()=>{i.remove();fin()})}
$('#abrir').onclick=()=>dlg.showModal();$('#cerrar').onclick=()=>dlg.close();$('#abre-nav').onclick=()=>$('#nav').showModal();$('#cierra-nav').onclick=()=>$('#nav').close();
if(!('closedBy' in HTMLDialogElement.prototype))dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left)dlg.close()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-add],[data-q],[data-ll],#pagar,#g-add');if(!b)return;const d=b.dataset;
if(d.add)agrega([[d.add,1]],b,d.add==='limon'?'sl':'sn');else if(d.q)mas(d.q,+d.v);else if(d.ll){caja=d.ll;ranuras()}else if(b.id==='g-add'){const c=combo(gente);agrega([['naranja',Math.ceil(c.a/2)],['limon',c.a>>1],['mix',c.b]].filter(x=>x[1]),b)}else $('#pn').textContent='Es una maqueta: el pago se conecta en la etapa de compra.'});

/* ---------- Producto ---------- */
$('#ops').innerHTML=Object.entries(P).map(([k,p])=>`<label><input type="radio" name="pro" id="o-${k}" value="${k}">${p.t}</label>`).join('');
$('#ran').innerHTML=[...Array(10)].map((_,i)=>`<button type="button" data-i="${i}"><img alt=""></button>`).join('');
function ranuras(){$$('#ran button').forEach((b,i)=>{const l=caja[i]==='l';b.setAttribute('aria-pressed',l);b.setAttribute('aria-label',`Sobre ${i+1}: ${l?'limón':'naranja'}`);b.firstChild.src=`img/s${caja[i]}.webp`});const l=[...caja].filter(c=>c==='l').length;$('#cuenta').textContent=`Tu caja: ${10-l} de naranja y ${l} de limón`}
const pon=(i,c)=>{if(caja[i]!==c){caja=caja.slice(0,i)+c+caja.slice(i+1);ranuras()}};
$('#ran').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;pinta=caja[i]==='l'?'n':'l';pon(i,pinta);b.releasePointerCapture?.(e.pointerId)});addEventListener('pointermove',e=>{if(!pinta)return;const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('#ran [data-i]');if(b)pon(+b.dataset.i,pinta)});for(const t of['pointerup','pointercancel'])addEventListener(t,()=>pinta=null);
$('#ran').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b&&!e.detail)pon(+b.dataset.i,caja[b.dataset.i]==='l'?'n':'l')});
const FZ={naranja:'min(23cqw,40cqh)',limon:'min(31cqw,44cqh)',mix:'min(46cqw,50cqh)',arma:'min(24cqw,40cqh)'};
function prod(anima){const p=P[cual];$('#o-'+cual).checked=true;$('#p-t').textContent=p.t;$('#p-d').textContent=`${p.d} Polvo de electrolitos, vitaminas y aminoácidos para disolver en agua natural con mucho hielo.`;$('#f-arma').hidden=cual!=='arma';$('#p-p').innerHTML=`${mx(p.p*cant)}${p.a?`<s>${mx(p.a*cant)}</s>`:''}<small>${mx(p.p/p.n)} por sobre. Envío sin costo.</small>`;$('#c').textContent=cant;$('#p-b').textContent=`Agregar ${mx(p.p*cant)}`;$('#cm').disabled=cant<2;
const s=$('#pos');if(s.dataset.k===cual)return;s.dataset.k=cual;const d=document.createElement('div');d.className='ca';d.style.cssText=col(p)+`;--k:var(${p.k});--fz:${FZ[cual]}`;d.innerHTML=`<b aria-hidden="true">${p.c}</b>${cual==='arma'?`<img src="img/mix.webp" alt="Seis sobres de Holy Moly en abanico">`:`<img src="img/${p.i}.webp" alt="${p.t}, modelo provisional del empaque">`}`;const v=[...s.children];s.append(d);const lim=()=>v.forEach(x=>x.remove());
if(anima&&!quieto.matches)d.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:480,easing:'cubic-bezier(.7,0,.2,1)'}).finished.then(lim,lim);else lim()}
$('#ops').onchange=e=>{cual=e.target.value;cant=1;prod(true);history.replaceState(null,'','#producto-'+cual);hoy=leer()};$('#cm').onclick=()=>{cant--;prod()};$('#cp').onclick=()=>{cant++;prod()};
$('#fp').onsubmit=e=>{e.preventDefault();agrega([[cual==='arma'?'m'+caja:cual,cant]],e.submitter,cual==='limon'?'sl':'sn');cant=1;prod()};

/* ---------- Qué es ---------- */
const pasos=[['agua natural','Bien fría. Con gas hace espuma y cambia el sabor.','agua','--lila'],['un sobre','Completo. Naranja o limón, el que se te antoje.','sl','--rosa'],['revuelve','Hasta que el polvo desaparezca.','mezcla','--acido'],['mucho hielo','Y listo, a lo que sigue.','vaso','--lila']].map(([t,d,i,f])=>`<li class="t peg" style="--f:var(${f})"><div class="in"><h3 class="gr">${t}</h3><p>${d}</p></div>${im(i,'obj')}</li>`).join('');$$('.vin').forEach(v=>v.innerHTML=pasos);
const L=[['l1',['min-0','min-1','min-3']],['l2',['vit-6','vit-5','vit-3','min-7','min-2']],['l3',['min-4','min-5','min-6','vit-0','vit-1','vit-2','vit-4','vit-7','vit-8']]],dn=c=>{const[g,i]=c.split('-');return NUTRI[g][i]},co=c=>{const[s,n]=dn(c);return c[0]==='v'?(s.length>1?s:'Vitamina '+s):n};
$('#lin').innerHTML=L.map(([c,l])=>l.map(x=>`<button type="button" class="${c}" data-n="${x}" aria-label="${dn(x)[1]}">${co(x)}</button>`).join('')).join('');
const nutri=c=>{$$('[data-n]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===c));$('#dato').innerHTML=`<b>${dn(c)[1]}</b>${dn(c)[2]}`};$('#lin').onclick=e=>{const b=e.target.closest('[data-n]');if(b)nutri(b.dataset.n)};$('#lin').addEventListener('pointerover',e=>{const b=e.target.closest('[data-n]');if(b&&e.pointerType==='mouse')nutri(b.dataset.n)});nutri('min-0');
$('#cre').innerHTML=EQUIPO.map(([n,r])=>`<li><span>${r}</span><b>${n}</b></li>`).join('');
$('#faqs').innerHTML=DUDAS.map(([q,a],i)=>`<details${i?'':' open'}><summary>${q}</summary><p>${a}</p></details>`).join('');

/* ---------- Blog: cada nota con su voz ---------- */
const V={mitos:['tm','taco','--rosa','--vino'],resaca:['cu','tirada','--lila','--vino'],tragos:['gr','tragos','--vino','--acido']};
$('#rev').innerHTML=Object.entries(NOTAS).map(([k,n])=>`<a class="t peg" href="#blog-${k}" data-k="blog-${k}" style="--f:var(${V[k][2]});--c:var(${V[k][3]})"><div class="in"><h2 class="ti ${V[k][0]}">${n.t}</h2><p>${n.s}</p><small>${n.m} min de lectura</small></div>${im(V[k][1],'obj')}</a>`).join('');
function nota(k){const n=NOTAS[k],[v,i,f,c]=V[k],o=Object.keys(NOTAS).filter(x=>x!==k);$('#nota').innerHTML=`<header class="port" style="--f:var(${f});--c:var(${c});view-transition-name:cartel"><div><a class="lk" href="#blog">← Blog</a><h1 class="${v}" tabindex="-1">${n.t}</h1><p>${n.a}, ${n.m} min de lectura</p></div><img src="img/${i}.webp" alt=""></header><div class="w aire"><div class="cue">${n.h}</div></div><div class="w"><div class="fin">${pro('naranja','')}</div><p class="fl" style="margin-top:26px"><b>Sigue leyendo</b>${o.map(x=>`<a class="lk" href="#blog-${x}">${NOTAS[x].t}</a>`).join('')}</p></div>`}

/* ---------- Rutas: #inicio #tienda #producto-naranja|limon|mix|arma #que-es #blog #blog-mitos ---------- */
const leer=()=>{const h=location.hash.slice(1)||'inicio';let m;if((m=h.match(/^producto-(\w+)$/))&&P[m[1]])return{h,v:'producto',k:m[1],n:'tienda'};if((m=h.match(/^blog-(\w+)$/))&&NOTAS[m[1]])return{h,v:'nota',k:m[1],n:'blog'};if(['tienda','que-es','blog'].includes(h))return{h,v:h,n:h};return{h,v:'inicio',n:'inicio'}};
const campo=()=>document.body.style.setProperty('--campo',hoy.v==='inicio'?(hero.dataset.e==='santa'?'#e6f01e':'#d9c2fa'):$(`[data-v="${hoy.v}"]`).dataset.campo);
let clic=null;const alt={};try{history.scrollRestoration='manual'}catch{}addEventListener('scroll',()=>{if(hoy)alt[hoy.h]=scrollY},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;clic=a.closest('.t')||a;$$('dialog[open]').forEach(d=>d.close());if(a.hash===(location.hash||'#inicio')){clic=null;scrollTo({top:0,behavior:quieto.matches?'instant':'smooth'})}});
function poner(a,nuevo,foco){hoy=a;document.body.dataset.ruta=a.v;$$('[data-v]').forEach(v=>v.hidden=v.dataset.v!==a.v);$$('[data-r]').forEach(l=>l.dataset.r===a.n?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));campo();if(a.v==='producto'){cual=a.k;cant=1;prod()}if(a.v==='nota')nota(a.k);scrollTo({top:nuevo?0:alt[a.h]||0,behavior:'instant'});if(foco)$(`[data-v="${a.v}"] h1`)?.focus({preventScroll:true})}
function ir(){const a=leer(),o=clic,nuevo=!!clic||!hoy,foco=!!hoy;clic=null;if(!hoy||quieto.matches||!document.startViewTransition)return poner(a,nuevo,foco);
const c=o?.matches?.('.t')&&(a.v==='producto'||a.v==='nota')?o:null;if(c)c.style.viewTransitionName='cartel';const t=document.startViewTransition(()=>{if(c)c.style.viewTransitionName='';poner(a,nuevo,foco)});t.finished.finally(()=>{if(c)c.style.viewTransitionName=''});t.ready.catch(()=>{})}
addEventListener('hashchange',ir);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({car,caja,gente}));
const ini=d=>{car=d?.car||{};caja=d?.caja||caja;gente=d?.gente??8;$('#gente-n').value=gente;ranuras();pintar();fiesta();ir()};hot?.ready?hot.ready(ini):ini(hot?.data);
}
