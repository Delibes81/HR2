{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],mx=n=>'$'+n.toLocaleString('es-MX'),quieto=matchMedia('(prefers-reduced-motion:reduce)');
const im=(n,a='')=>`<img src="img/${n}.webp" alt="${a}" loading="lazy">`;
/* Precios y productos. Las imágenes se cambian por fotos en img/ */
const P={naranja:{t:'Caja Naranja',c:'naranja',n:10,p:520,a:650,i:'cn',fz:'min(21cqw,24cqh)',d:'10 sobres sabor naranja.'},
limon:{t:'Caja Limón',c:'limón',n:10,p:520,a:650,i:'cl',fz:'min(27cqw,26cqh)',d:'10 sobres sabor limón amarillo.'},
mix:{t:'3 Pack Mix',c:'mix',n:6,p:336,a:420,i:'mix',fz:'min(38cqw,28cqh)',d:'6 sobres para probar los dos sabores.'},
arma:{t:'Arma tu caja',c:'la tuya',n:10,p:520,i:'sn',fz:'min(21cqw,24cqh)',d:'10 sobres, mitad y mitad o como quieras. Precio de muestra.'}};
const info=k=>P[k]||{...P.arma,t:'Mi caja: '+[...k.slice(1)].filter(x=>x==='n').length+' naranja, '+[...k.slice(1)].filter(x=>x==='l').length+' limón'};
const pro=k=>{const p=P[k],ar=k==='arma';return`<article class="pr" data-k="${k}"><div class="fo ${ar?'fila':k==='mix'?'an':''}">${ar?[...'nlnln'].map(c=>im('s'+c)).join(''):im(p.i)}</div><h3><a href="#producto-${k}">${ar?p.t:p.c}</a></h3><div class="f"><p><b>${mx(p.p)}</b>${p.a?`<s>${mx(p.a)}</s>`:''}<br>${p.n} sobres</p>${ar?`<a class="btn" href="#producto-arma">Armarla</a>`:`<button class="btn" type="button" data-add="${k}" aria-label="Agregar ${p.t}">Agregar</button>`}</div></article>`};

/* ---------- Portada: la bola está quieta hasta que alguien la toca ---------- */
$$('.pal').forEach(e=>{e.innerHTML=e.dataset.p.split('|').map((w,j)=>`<span class="${'ab'[j]}">${[...w].map((l,i)=>`<i style="--i:${i}">${l}</i>`).join('')}</span>`).join('')});
const N=26,hero=$('#hero'),cv=$('#bola canvas'),cx=cv.getContext('2d'),fr=[];let pos=0,meta=0,raf=0,vel=0,listo=false,pide=null,hoy=null;
const carga=s=>{const i=new Image();i.src=s;return i.decode().then(()=>i)};
function estado(){const e=pos>.46?'santa':'cruda';if(hero.dataset.e===e)return;hero.dataset.e=e;$('#vuelta').textContent=e==='santa'?'Otra vuelta':'Dale la vuelta';campo()}
function dibuja(){const m=pos<=.002?fr.a:pos>=.998?fr.z:fr[Math.round(pos*(N-1))];if(m){cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(m,0,0,cv.width,cv.height)}estado()}
const paso=t=>{const dt=Math.min(40,t-vel);vel=t;const d=meta-pos,v=dt/1150;pos=Math.abs(d)<=v?meta:pos+Math.sign(d)*v;dibuja();raf=pos===meta?0:requestAnimationFrame(paso)};
/* Los cuadros del giro pesan 730 KB: se piden solo cuando alguien se acerca a la bola */
const cuadros=()=>pide??=Promise.all([carga('img/cruda.webp'),carga('img/santa.webp'),...(quieto.matches?[]:[...Array(N)].map((_,i)=>carga(`img/giro/${String(i).padStart(2,'0')}.webp`)))]).then(([a,z,...f])=>{fr.push(...f);fr.a=a;fr.z=z;cv.width=a.naturalWidth;cv.height=a.naturalHeight;listo=true;dibuja();$('#bola img').style.visibility='hidden'}).catch(()=>{pide=null});
const gira=m=>{meta=m;cuadros().then(()=>{if(!listo)return;if(quieto.matches){pos=meta;return dibuja()}if(!raf){vel=performance.now();raf=requestAnimationFrame(paso)}})};
$('#vuelta').onclick=()=>gira(meta?0:1);for(const e of[$('#vuelta'),$('#bola')])for(const t of['pointerenter','focus'])e.addEventListener(t,cuadros,{once:true});
let ar=null;const bo=$('#bola');bo.addEventListener('pointerdown',e=>{ar={x:e.clientX,p:pos,m:0};cuadros();bo.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);raf=0});
bo.addEventListener('pointermove',e=>{if(!ar)return;const d=e.clientX-ar.x;ar.m=Math.max(ar.m,Math.abs(d));if(!listo||quieto.matches)return;pos=Math.max(0,Math.min(1,ar.p+(ar.p>.5?-1:1)*Math.abs(d)/(bo.clientWidth*.75)));dibuja()});
bo.addEventListener('pointerup',()=>{if(!ar)return;const p=ar.p,tap=ar.m<6||!listo||quieto.matches;ar=null;gira(tap?(p>.5?0:1):pos>.5?1:0)});
bo.addEventListener('pointercancel',()=>{if(!ar)return;ar=null;if(listo)gira(pos>.5?1:0)});

$('#tres').innerHTML=['naranja','limon','mix'].map(pro).join('');$('#ana').innerHTML=Object.keys(P).map(pro).join('');

/* ---------- Tienda: cuánto pedir para la fiesta ---------- */
let caja='nnnnnlllll',car={},cant=1,gente=8,cual='naranja';
function combo(n){let m=null;for(let a=0;a<=4;a++)for(let b=0;b<=7;b++){const s=10*a+6*b,p=a*520+b*336;if(s>=n&&(!m||p<m.p))m={a,b,s,p}}return m}
function fiesta(){const c=combo(gente),l=(q,t,p)=>q?`<p class="l"><span>${q} ${t}</span><span>${mx(q*p)}</span></p>`:'';$('#g-n').textContent=gente;$('#gente-n').setAttribute('aria-valuetext',gente+(gente>1?' personas':' persona'));$('#g-r').innerHTML=`<h3>${c.s} sobres</h3>${l(c.a,c.a>1?'cajas de 10':'caja de 10',520)}${l(c.b,c.b>1?'packs mix de 6':'pack mix de 6',336)}<p class="l to"><span>Total</span><span>${mx(c.p)}</span></p><button class="btn" type="button" id="g-add">Agregar todo</button>`}
$('#gente-n').oninput=e=>{gente=+e.target.value;fiesta()};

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
$('#ran').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;caja=caja.slice(0,i)+(caja[i]==='l'?'n':'l')+caja.slice(i+1);ranuras()};
function prod(){const p=P[cual];$('#o-'+cual).checked=true;$('#p-t').textContent=p.t;$('#p-d').textContent=p.d;$('#f-arma').hidden=cual!=='arma';$('#p-p').innerHTML=`<b>${mx(p.p*cant)}</b>${p.a?`<s>${mx(p.a*cant)}</s>`:''}<small>${mx(p.p/p.n)} por sobre. Envío sin costo.</small>`;$('#c').textContent=cant;$('#p-b').textContent=`Agregar ${mx(p.p*cant)}`;$('#cm').disabled=cant<2;document.title=p.t+', Holy Moly';
const s=$('#pos');if(s.dataset.k===cual)return;s.dataset.k=cual;s.innerHTML=`<div style="--fz:${p.fz}"><b aria-hidden="true">${p.c}</b><img src="img/${cual==='arma'?'mix':p.i}.webp" alt="${cual==='arma'?'Seis sobres de Holy Moly en abanico':p.t+', modelo provisional del empaque'}"></div>`}
$('#ops').onchange=e=>{cual=e.target.value;cant=1;prod();history.replaceState(null,'','#producto-'+cual);hoy=leer()};$('#cm').onclick=()=>{cant--;prod()};$('#cp').onclick=()=>{cant++;prod()};
$('#fp').onsubmit=e=>{e.preventDefault();agrega([[cual==='arma'?'m'+caja:cual,cant]],e.submitter,cual==='limon'?'sl':'sn');cant=1;prod()};

/* ---------- Qué es ---------- */
const duda=([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`;
$('#faqs').innerHTML=DUDAS.map(duda).join('');$('#faq3').innerHTML=[1,2,3].map(i=>duda(DUDAS[i])).join('');
$('#vin').innerHTML=[['Agua natural','Bien fría y sin gas.','agua'],['Un sobre','Completo.','sl'],['Revuelve','Hasta que el polvo desaparezca.','mezcla'],['Mucho hielo','Y listo.','vaso']].map(([t,d,i])=>`<li><div class="fo">${im(i)}</div><h3>${t}</h3><p>${d}</p></li>`).join('');
$('#nut').innerHTML=[['9 vitaminas',NUTRI.vit.map(([s,n])=>['Vitamina '+s,n.startsWith('Vitamina')?'':n])],['8 minerales',NUTRI.min.map(([,n])=>[n,''])]].map(([t,l])=>`<div><h3>${t}</h3><ul>${l.map(([a,b])=>`<li>${a}${b?`<span>${b}</span>`:''}</li>`).join('')}</ul></div>`).join('');
$('#cre').innerHTML=EQUIPO.map(([n,r])=>`<li><b>${n}</b><span>${r}</span></li>`).join('');

/* ---------- Blog ---------- */
const V={mitos:'taco',resaca:'tirada',tragos:'tragos'},K=Object.keys(NOTAS);
const min=n=>`<p>${n.m} min de lectura</p>`,chica=k=>`<a href="#blog-${k}" data-k="blog-${k}"><div class="fo">${im(V[k])}</div><h3>${NOTAS[k].t}</h3>${min(NOTAS[k])}</a>`;
$('#rev').innerHTML=`<a class="des" href="#blog-${K[0]}"><div><h2>${NOTAS[K[0]].t}</h2>${min(NOTAS[K[0]])}</div>${im(V[K[0]])}</a><div class="aire"><div class="w dn">${K.slice(1).map(chica).join('')}</div></div>`;
function nota(k){const n=NOTAS[k];document.title=n.t;$('#nota').innerHTML=`<header class="port" style="view-transition-name:cartel"><div><a class="lk" href="#blog">← Blog</a><h1 tabindex="-1">${n.t}</h1><p>${n.a}, ${n.m} min de lectura</p></div><img src="img/${V[k]}.webp" alt=""></header><div class="w aire"><div class="cue">${n.h}</div></div><div class="w"><div class="uno">${pro('mix')}<div><h2 class="t2" style="font-size:clamp(34px,3.6vw,54px)">Prueba los dos sabores</h2></div></div></div><div class="aire"><div class="w dn">${K.filter(x=>x!==k).map(chica).join('')}</div></div>`}

/* ---------- Rutas: #inicio #tienda #producto-naranja|limon|mix|arma #que-es #blog #blog-mitos ---------- */
const leer=()=>{const h=location.hash.slice(1)||'inicio';let m;if((m=h.match(/^producto-(\w+)$/))&&P[m[1]])return{h,v:'producto',k:m[1],n:'tienda'};if((m=h.match(/^blog-(\w+)$/))&&NOTAS[m[1]])return{h,v:'nota',k:m[1],n:'blog'};if(['tienda','que-es','blog'].includes(h))return{h,v:h,n:h};return{h,v:'inicio',n:'inicio'}};
const campo=()=>{if(hoy)document.body.style.setProperty('--campo',hoy.v==='inicio'?(hero.dataset.e==='santa'?'#e6f01e':'#d9c2fa'):hoy.v==='nota'?'#d9c2fa':'#fff')};
let clic=null;const alt={};try{history.scrollRestoration='manual'}catch{}addEventListener('scroll',()=>{if(hoy)alt[hoy.h]=scrollY},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;clic=a.closest('.pr,.des,.dn a')||a;$$('dialog[open]').forEach(d=>d.close());if(a.hash===(location.hash||'#inicio')){clic=null;scrollTo({top:0,behavior:quieto.matches?'instant':'smooth'})}});
function poner(a,nuevo,foco){hoy=a;document.body.dataset.ruta=a.v;$$('[data-v]').forEach(v=>v.hidden=v.dataset.v!==a.v);$$('[data-r]').forEach(l=>l.dataset.r===a.n?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));campo();const t=$(`[data-v="${a.v}"]`).dataset.t;if(t)document.title=a.v==='inicio'?'Holy Moly editorial ligera':t+', Holy Moly';if(a.v==='producto'){cual=a.k;cant=1;prod()}if(a.v==='nota')nota(a.k);scrollTo({top:nuevo?0:alt[a.h]||0,behavior:'instant'});if(foco)$(`[data-v="${a.v}"] h1`)?.focus({preventScroll:true})}
function ir(){const a=leer(),o=clic,nuevo=!!clic||!hoy,foco=!!hoy;clic=null;if(!hoy||quieto.matches||!document.startViewTransition)return poner(a,nuevo,foco);
const c=(a.v==='producto'||a.v==='nota')&&o?.matches?.('.pr,.des,.dn a')?(o.querySelector('.fo')||o):null,q=$('#nota header');if(c){if(q)q.style.viewTransitionName='none';c.style.viewTransitionName='cartel'}
const t=document.startViewTransition(()=>{if(c)c.style.viewTransitionName='';poner(a,nuevo,foco)});t.finished.finally(()=>{if(c)c.style.viewTransitionName=''});t.ready.catch(()=>{})}
addEventListener('hashchange',ir);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({car,caja,gente}));
const ini=d=>{car=d?.car||{};caja=d?.caja||caja;gente=d?.gente??8;$('#gente-n').value=gente;ranuras();pintar();fiesta();ir()};hot?.ready?hot.ready(ini):ini(hot?.data);
}
