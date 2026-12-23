{
const $=s=>document.querySelector(s),mx=n=>'$'+n.toLocaleString('es-MX');
const N='#f47a24',L='#f6d92b',I='#1b1016';
/* Ilustraciones provisionales: se cambian por fotos de producto */
const sobre=(x,y,r,c,s=1,k='')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g class="${k}"><path d="M4 0h112l-3 18 3 14v336l-3 14 3 18H4l3-18-3-14V32l3-14z" fill="${c}"/><path d="M4 32h112v28c-40 26-70-14-112 12z" fill="#fff" opacity=".9"/><path d="M4 300c36-28 74 22 112-10v78H4z" fill="#e50e7d"/><image href="img/logo.png" x="-12" y="120" width="144" height="112" transform="rotate(-90 60 176)"/><path d="M4 0h112l-3 18 3 14v336l-3 14 3 18H4l3-18-3-14V32l3-14z" fill="url(#br)" stroke="${I}" stroke-width="5" stroke-linejoin="round"/><path d="M8 32h104M8 368h104" stroke="${I}" stroke-width="2.5" stroke-dasharray="4 4"/></g></g>`;
const cara=(x,y,s,k,f="feliz")=>`<use class="cara" href="#${f}" x="${x}" y="${y}" width="${s}" height="${s}" style="--k:${k}"/>`;
const caja=(cs,c)=>`<svg viewBox="0 0 320 320" aria-hidden="true">${cs.map((k,i)=>sobre(58+i*(180/cs.length),i%2?26:12,-5+i*(10/cs.length),k,.36)).join('')}<path d="M34 112l18-22h216l18 22z" fill="${I}"/><path d="M34 112h252v186H34z" fill="${c}"/><path d="M34 236c60-34 90 26 150-4 40-18 70-8 102 6v60H34z" fill="#fff" opacity=".9"/><image href="img/logo.png" x="82" y="122" width="156" height="121"/><path d="M34 112h252v186H34z" fill="url(#br)" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>${cara(236,240,46,'#fdec7c')}</svg>`;
const pack=()=>`<svg viewBox="0 0 320 320" aria-hidden="true">${[[22,50,-10,N],[66,36,-6,N],[108,28,-2,L],[150,26,2,N],[194,28,6,L],[238,36,10,L]].map(([x,y,r,c])=>sobre(x,y,r,c,.58)).join('')}</svg>`;
const P={naranja:{t:'Caja Naranja',n:10,p:520,a:650,bg:'#ffd9b8',d:'10 fiestas, 10 sobres. Sabor naranja.',art:()=>caja([N,N,N,N],N)},
limon:{t:'Caja Limón Amarillo',n:10,p:520,a:650,bg:'#fff3a6',d:'10 fiestas, 10 sobres. Sabor limón amarillo.',art:()=>caja([L,L,L,L],L)},
mix:{t:'3 Pack Mix de Sabores',n:6,p:336,a:420,bg:'#ffc4df',d:'6 sobres de naranja y limón para probar los dos.',art:pack}};
const precio=p=>`<strong>${mx(p.p)}</strong><s>${mx(p.a)}</s><span>Ahorras ${mx(p.a-p.p)}</span>`;
const ficha=(k,p,x='')=>`<article class="rv" style="--r:${{naranja:-2,limon:1,mix:2}[k]}deg"><div class="art" data-k="${k}" style="background:${p.bg}">${p.art()}</div><div class="d"><h3><a href="#producto-${k}">${p.t}</a></h3><p>${p.d}</p>${x}<div class="pre">${precio(p)}</div><button class="btn mag" type="button" data-add="${k}">Agregar</button></div></article>`;
$('#lista').innerHTML=Object.entries(P).map(([k,p])=>ficha(k,p)).join('');

/* Cartel de portada */
{const t=[],K=['#fdec7c','#ffc9c4','#a9ecdf'];for(let r=-1;r<5;r++)for(let c=-1;c<5;c++){const x=c*205,y=r*205,o=(r+c)&1;t.push(`<rect x="${x}" y="${y}" width="206" height="206" fill="${o?'#12c5d8':'#ff2d95'}"/>`+cara(x+22,y+22,162,K[(r*2+c+9)%3]))}
$('#cartel').innerHTML=`<rect width="700" height="700" fill="#12c5d8"/><g transform="rotate(-24 350 350) translate(-60 -40)">${t.join('')}</g>
<ellipse cx="370" cy="664" rx="270" ry="26" fill="${I}" opacity=".45"/><g class="cae">${sobre(110,120,-13,N,1.28,'fl')}</g><g class="cae b2">${sobre(478,62,11,L,1.28,'fl d')}</g><g class="cae b3">
<g transform="translate(238 268)"><path d="M0 0h250l-30 390H30z" fill="#fff" opacity=".45"/><path d="M8 82c60-22 80 20 130 2 40-14 70-8 105-2l-24 300H32z" fill="url(#jugo)"/>
<g stroke="#fff" stroke-width="5" fill="#fff" fill-opacity=".45" stroke-linejoin="round"><rect x="48" y="62" width="70" height="70" rx="12" transform="rotate(-14 83 97)"/><rect x="134" y="74" width="66" height="66" rx="12" transform="rotate(18 167 107)"/><rect x="88" y="150" width="62" height="62" rx="12" transform="rotate(8 119 181)"/></g>
<g fill="#fff" opacity=".8"><circle cx="70" cy="262" r="8"/><circle cx="170" cy="240" r="6"/><circle cx="142" cy="312" r="9"/><circle cx="92" cy="334" r="5"/></g>
<path d="M24 24l22 320" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/><path d="M0 0h250l-30 390H30z" fill="none" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>
<g transform="translate(196 -52)"><circle cx="50" cy="50" r="54" fill="${N}" stroke="${I}" stroke-width="8"/><circle cx="50" cy="50" r="40" fill="#ffd08a"/><path d="M50 12v76M12 50h76M23 23l54 54M77 23L23 77" stroke="${N}" stroke-width="6"/></g></g></g>`}

$('#pasos').innerHTML=[['Los agentes especiales','3 aminoácidos en cada sobre.','#f7a83f'],['Antes','Llévalo contigo: cabe en la bolsa y se prepara en un vaso.','#c3a4ff'],['Durante','El alcohol te hace orinar más, y con eso se van agua y minerales.','#28c6b1'],['Después','Rehidrátate con electrolitos y vitaminas.','#ff8fbd'],['Y al entrenar','También va con ejercicio y días de mucho calor.','#e8e227']].map(([t,d,c],i)=>`<li class="rv" style="--c:${c};--r:${i%2?2:-2}deg"><img src="img/icono-${[1,2,4,3,5][i]}.webp" alt="" loading="lazy"><h3>${t}</h3><p>${d}</p></li>`).join('');

$('#ops').innerHTML=[['Flavio','No tenía muchas expectativas, probé otras opciones más económicas y no se comparan con Holy Moly, vale la pena tenerlos para cualquier evento.','#fdec7c'],['Arturo','Tomé Holy Moly antes de unos drinks, me desvelé y al otro día se los juro que me sentía súper bien, ¡sin duda lo recomiendo!','#a9ecdf'],['Jhosh','Lo tomé antes de ir a una fiesta, ¿y qué les digo? No me dio CRUDA. ¡Gracias, Holy Moly!','#ffc9c4']].map(([n,t,k])=>`<figure class="rv"><svg viewBox="0 0 200 200" style="--k:${k}" aria-hidden="true"><use href="#feliz"/></svg><div><blockquote>${t}</blockquote><figcaption>${n}</figcaption></div></figure>`).join('');

/* Estado */
let car={},nar=6,cant=1,previo=6,gente=8;
const dlg=$('#dlg'),info=k=>P[k]||{t:'Mi caja: '+k.slice(1).split('-').map((v,i)=>v+(i?' limón':' naranja')).join(' y '),p:520,bg:'#b5f1f7',art:()=>caja([N,L,N,L],'#12c5d8')};
function mix(){$('#q-n').textContent=nar;$('#q-l').textContent=10-nar;document.querySelectorAll('[data-mix]').forEach(b=>b.disabled=nar+ +b.dataset.mix<0||nar+ +b.dataset.mix>10);
$('#caja').innerHTML=`<svg viewBox="0 0 620 470" role="img" aria-label="Caja con ${nar} sobres de naranja y ${10-nar} de limón">${[...Array(10)].map((_,i)=>sobre(42+i*53,i%2?34:16,-4+i*.9,i<nar?N:L,.5,(i<nar)!==(i<previo)?'nuevo':'')).join('')}<path d="M16 170h588v276H16z" fill="#e50e7d"/><path d="M16 370c110-60 190 40 310-4 110-40 190-10 278 14v66H16z" fill="#fff"/><image href="img/logo.png" x="190" y="176" width="240" height="186"/><path d="M16 170h588v276H16z" fill="url(#br)" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>${cara(40,352,78,'#fdec7c')}${cara(502,352,78,'#a9ecdf')}</svg>`}
function pintar(){const e=Object.entries(car),t=e.reduce((s,[k,q])=>s+info(k).p*q,0);$('#n').textContent=e.reduce((s,x)=>s+x[1],0);
$('#items').innerHTML=e.length?e.map(([k,q])=>{const p=info(k);return`<div class="li"><div style="background:${p.bg}">${p.art()}</div><div><b>${p.t}</b><div class="f"><div class="st"><button type="button" data-q="${k}" data-v="-1" aria-label="Quitar uno">−</button><output>${q}</output><button type="button" data-q="${k}" data-v="1" aria-label="Agregar uno">+</button></div>${mx(p.p*q)}</div></div></div>`}).join('')+`<div class="tot"><p><span>Total</span><span>${mx(t)}</span></p><p>Envío sin costo</p><button class="btn mag" type="button" id="pagar">Ir a pagar</button><p class="nota" id="pn" role="status"></p></div>`:`<div class="vac"><svg viewBox="0 0 200 200" aria-hidden="true"><use href="#feliz"/></svg><p>Todavía no hay sobres aquí.</p><a class="btn" href="#tienda" data-c>Ver productos</a></div>`}
const quieto=matchMedia('(prefers-reduced-motion:reduce)');
const mas=(k,q=1)=>{car[k]=(car[k]||0)+q;if(car[k]<1)delete car[k];pintar()};
/* Agregar: un sobre vuela del botón al carrito y luego se abre el panel */
function volar(btn,lista){lista.forEach(([k,q])=>mas(k,q));const fin=()=>{const b=$('#n');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');setTimeout(()=>dlg.open||dlg.showModal(),quieto.matches?0:260)};
if(quieto.matches||!btn.animate)return fin();const a=btn.getBoundingClientRect(),z=$('#abrir').getBoundingClientRect(),e=document.createElement('div');
e.style.cssText=`position:fixed;z-index:9;pointer-events:none;width:46px;left:${a.left+a.width/2-23}px;top:${a.top-60}px`;e.innerHTML=`<svg viewBox="-8 -8 136 416">${sobre(0,0,0,lista[0][0]==='limon'?L:N)}</svg>`;document.body.append(e);
const x=z.left+z.width/2-a.left-a.width/2,y=z.top-a.top+20;
e.animate([{transform:'scale(.6)'},{transform:`translate(${x*.35}px,${Math.min(y*.6,0)-90}px) rotate(200deg) scale(1.1)`,offset:.45},{transform:`translate(${x}px,${y}px) rotate(520deg) scale(.25)`}],{duration:650,easing:'cubic-bezier(.4,0,.5,1)'}).finished.finally(()=>{e.remove();fin()})}
const elegido=()=>$('#pr-m').checked?'mix':$('#sa-l').checked?'limon':'naranja';
function prod(){const k=elegido(),p=P[k];$('#fs').hidden=k==='mix';$('#p-t').textContent=p.t;$('#p-p').innerHTML=precio(p);$('#foto').style.background=p.bg;$('#foto').innerHTML=p.art();$('#c').textContent=cant;$('#cm').disabled=cant<2}
$('#cm').onclick=()=>{cant--;prod()};$('#cp').onclick=()=>{cant++;prod()};
$('#fp').onchange=prod;$('#fp').onsubmit=e=>{e.preventDefault();volar(e.submitter||$("#fp button.btn"),[[elegido(),cant]]);cant=1;prod()};
$('#abrir').onclick=()=>dlg.showModal();$('#cerrar').onclick=()=>dlg.close();$('#add-mix').onclick=e=>volar(e.currentTarget,[[`m${nar}-${10-nar}`,1]]);
document.addEventListener('click',e=>{const b=e.target.closest('[data-add],[data-mix],[data-q],[data-c],#pagar');if(!b)return;const d=b.dataset;
if(d.add)volar(b,[[d.add,1]]);else if(d.mix){previo=nar;nar+=+d.mix;mix()}else if(d.q)mas(d.q,+d.v);else if('c' in d)dlg.close();else $('#pn').textContent='Es una maqueta: el pago se conecta en la etapa de compra.'});
/* Safari aún no cierra al tocar fuera con closedby */
if(!('closedBy' in HTMLDialogElement.prototype))dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left)dlg.close()});

/* ---------- Tienda ---------- */
function tienda(f=''){const l=Object.entries(P).filter(([k])=>!f||(f==='ambos'?k==='mix':k===f||k==='mix'));
$('#todo').innerHTML=l.map(([k,p])=>ficha(k,p,`<small>${p.n} sobres · ${mx(p.p/p.n)} por sobre</small>`)).join('')+(!f||f==='ambos'?`<article class="rv"><div class="art" style="background:#b5f1f7">${caja([N,L,N,L],'#12c5d8')}</div><div class="d"><h3><a href="#arma">Arma tu caja</a></h3><p>10 sobres con los sabores que tú elijas.</p><small>Precio de muestra</small><div class="pre"><strong>$520</strong></div><a class="btn" href="#arma">Armarla</a></div></article>`:'')}
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-f]').forEach(o=>o.setAttribute('aria-pressed',o===b));const f=()=>tienda(b.dataset.f);
if(!document.startViewTransition||quieto.matches)return f();const t=document.documentElement;t.classList.add('filtra');document.startViewTransition(f).finished.finally(()=>t.classList.remove('filtra'))});
/* La combinación más barata que alcanza para todos */
function combo(n){let m=null;for(let a=0;a<=4;a++)for(let b=0;b<=7;b++){const s=10*a+6*b,p=a*P.naranja.p+b*P.mix.p;if(s>=n&&(!m||p<m.p))m={a,b,s,p}}return m}
function fiesta(){const g=$('#gente'),c=combo(gente);$('#g-n').textContent=gente;$('#gente-n').setAttribute('aria-valuetext',gente+' personas');
while(g.children.length>gente)g.lastChild.remove();const K=['#fdec7c','#ffc9c4','#a9ecdf','#fff'];while(g.children.length<gente){const i=g.children.length;g.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 200 200" style="--k:${K[(i*3+(i/10|0))%4]}"><use href="#feliz"/></svg>`)}
const t=[c.a&&`${c.a} caja${c.a>1?'s':''}`,c.b&&`${c.b} pack${c.b>1?'s':''} mix`].filter(Boolean).join(' + '),r=c.s-gente;$('#g-r').innerHTML=`<b>${t}: ${mx(c.p)}</b>${c.s} sobres, ${r?`te sobra${r>1?'n':''} ${r}`:'justo los que necesitas'}`}
$('#gente-n').oninput=e=>{gente=+e.target.value;fiesta()};
$('#g-add').onclick=e=>{const c=combo(gente);volar(e.currentTarget,[['naranja',Math.ceil(c.a/2)],['limon',c.a>>1],['mix',c.b]].filter(x=>x[1]))};

/* ---------- Qué es ---------- */
$('#bebe').innerHTML=`<g class="cae">${sobre(58,60,-13,N,1.12)}</g><g class="cae b2">${sobre(330,34,13,L,1.12)}</g>${cara(90,196,340,'#fdec7c')}<path d="M112 452c-50-10-74-60-44-96M408 452c50-10 74-60 44-96" fill="none" stroke="${I}" stroke-width="42" stroke-linecap="round"/><path d="M112 452c-50-10-74-60-44-96M408 452c50-10 74-60 44-96" fill="none" stroke="#fdec7c" stroke-width="25" stroke-linecap="round"/>`;
$('#fijo').innerHTML=`<svg class="vaso" id="vaso" data-p="0" viewBox="0 0 400 520" role="img" aria-label="Vaso donde se prepara Holy Moly paso a paso"><defs><clipPath id="vc"><path d="M100 150h200l-24 320H124z"/></clipPath></defs>
<ellipse cx="205" cy="474" rx="150" ry="15" fill="${I}" opacity=".25"/><path d="M100 150h200l-24 320H124z" fill="#fff" opacity=".6"/>
<g clip-path="url(#vc)"><g class="agua"><path d="M80 214c40-14 70 12 120 2s80-12 120 0v270H80z" fill="#8fe3f2"/></g><g class="jugo"><path d="M80 214c40-14 70 12 120 2s80-12 120 0v270H80z" fill="url(#jugo)"/></g></g>
<g class="cuch"><g class="gira"><path d="M196 70v300" stroke="${I}" stroke-width="17" stroke-linecap="round"/><path d="M196 70v300" stroke="#e50e7d" stroke-width="8" stroke-linecap="round"/><ellipse cx="196" cy="392" rx="20" ry="31" fill="#e50e7d" stroke="${I}" stroke-width="5"/></g></g>
${[[136,196,-12],[206,186,14],[168,250,6]].map(([x,y,g])=>`<g class="hielo"><rect x="${x}" y="${y}" width="58" height="58" rx="11" transform="rotate(${g} ${x+29} ${y+29})" fill="#fff" fill-opacity=".6" stroke="#fff" stroke-width="5"/></g>`).join('')}
<g class="polvo" fill="#f4691c">${[[204,150,6],[194,170,5],[212,178,7],[200,196,5],[188,208,6],[216,210,5],[204,228,7],[180,236,4],[222,240,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
<path d="M122 172l19 262" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/><path d="M100 150h200l-24 320H124z" fill="none" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>
<g class="sob">${sobre(170,20,0,N,.5)}</g></svg>`;
const PREP=[['Sirve agua natural','Bien fría. Mineral o con gas no: hace espuma y cambia el sabor.','#d8f6fa'],['Vacía un sobre completo','Naranja o limón amarillo, el que se te antoje.','#ffe3c9'],['Revuelve sin prisa','Hasta que el polvo se disuelva por completo.','#fff3a6'],['Échale mucho hielo','Y listo: antes, durante o después de la fiesta.','#ffc4df']];
$('#prep').innerHTML=PREP.map(([t,d],i)=>`<li data-i="${i+1}"><h3>${t}</h3><p>${d}</p></li>`).join('');
const ojo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=e.target.dataset.i;$('#vaso').dataset.p=i;$('#fijo').style.background=PREP[i-1][2]}}),{rootMargin:innerWidth>760?'-55% 0px -40% 0px':'-66% 0px -30% 0px'});
document.querySelectorAll('#prep li').forEach(l=>ojo.observe(l));
for(const g of['vit','min'])$('#b-'+g).innerHTML=NUTRI[g].map(([s,n],i)=>`<button type="button" data-n="${g}-${i}" aria-label="${n}" aria-pressed="false">${s}</button>`).join('');
function nutri(c){const[g,i]=c.split('-'),[s,n,d]=NUTRI[g][i];document.querySelectorAll('[data-n]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===c));const f=$('#ficha');f.classList.remove('cambia');void f.offsetWidth;f.classList.add('cambia');f.innerHTML=`<strong>${s}</strong><h3>${n}</h3><p>${d}</p>`}
document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>nutri(b.dataset.n));nutri('min-0');
$('#equipo').innerHTML=EQUIPO.map(([n,r,k])=>`<div><svg viewBox="0 0 200 200" style="--k:${k}" aria-hidden="true"><use href="#feliz"/></svg><h3>${n}</h3><p>${r}</p></div>`).join('');
$('#faqs').innerHTML=DUDAS.map(([q,a],i)=>`<details${i?'':' open'}><summary>${q}</summary><p>${a}</p></details>`).join('');

/* ---------- Blog ---------- */
const vasito=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0h110l-14 170H14z" fill="#fff" opacity=".6"/><path d="M5 60h100l-9 110H14z" fill="${c}"/><path d="M0 0h110l-14 170H14z" fill="none" stroke="${I}" stroke-width="8" stroke-linejoin="round"/></g>`;
const ARTE={resaca:`<rect width="800" height="500" fill="#5b2d8f"/><circle cx="660" cy="110" r="62" fill="#fff3a6"/><circle cx="632" cy="96" r="56" fill="#5b2d8f"/><g fill="#fff3a6"><circle cx="90" cy="80" r="6"/><circle cx="190" cy="150" r="4"/><circle cx="520" cy="60" r="5"/><circle cx="740" cy="230" r="5"/><circle cx="60" cy="250" r="4"/></g>${cara(230,110,340,'#cfe89a','mal')}<g transform="translate(300 40) rotate(-6)"><path d="M10 70c0-60 190-60 190 0l-14 60H24z" fill="#12c5d8" stroke="${I}" stroke-width="9" stroke-linejoin="round"/><path d="M82 26h44l10-26H72z" fill="#fff" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><path d="M46 62c12-14 30-20 48-20" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/></g><path d="M-10 430c140-50 260 20 420-6s290-30 400 6v80H-10z" fill="#e50e7d" stroke="${I}" stroke-width="9"/>`,
mitos:`<rect width="800" height="500" fill="#f47a24"/><ellipse cx="400" cy="440" rx="350" ry="24" fill="${I}" opacity=".25"/><g transform="translate(70 170)"><path d="M0 40h170v170c0 40-170 40-170 0z" fill="#fff" stroke="${I}" stroke-width="9"/><path d="M170 80c70-8 70 100 0 92" fill="none" stroke="${I}" stroke-width="20"/><path d="M170 80c70-8 70 100 0 92" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="85" cy="42" rx="85" ry="20" fill="#5a2c12" stroke="${I}" stroke-width="9"/><path d="M50 0c-22-32 22-44 0-80M104 0c-22-32 22-44 0-80" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><use href="#mal" x="35" y="86" width="100" height="100" style="--k:#fff"/></g>
<g transform="translate(300 210)"><path d="M10 200C10 20 250 20 250 200z" fill="#7bbf3a" stroke="${I}" stroke-width="9" stroke-linejoin="round" transform="translate(6 -26)"/><g fill="#e5312b" stroke="${I}" stroke-width="7"><circle cx="70" cy="72" r="24"/><circle cx="136" cy="48" r="26"/><circle cx="204" cy="78" r="24"/></g><path d="M0 214C0 40 246 40 246 214z" fill="#ffd35c" stroke="${I}" stroke-width="9" stroke-linejoin="round"/><use href="#mal" x="70" y="104" width="100" height="100" style="--k:#ffe9a8"/></g>
<g transform="translate(590 170)"><path d="M0 60h130v200c0 14-130 14-130 0z" fill="#ffc23a" stroke="${I}" stroke-width="9" stroke-linejoin="round"/><path d="M130 100h44v110h-44" fill="none" stroke="${I}" stroke-width="16" stroke-linejoin="round"/><path d="M-10 66c-16-46 40-56 46-38 14-34 70-26 70 4 40-14 52 40 22 42-8 24-34 14-40 4-14 26-44 14-46-2-20 20-48 10-52-10z" fill="#fff" stroke="${I}" stroke-width="9" stroke-linejoin="round"/><use href="#mal" x="18" y="118" width="94" height="94" style="--k:#ffe08a"/></g>`,
tragos:`<rect width="800" height="500" fill="#12c5d8"/><path d="M0 390h800v110H0z" fill="#1f7a72"/><path d="M0 390h800" stroke="${I}" stroke-width="9"/>${[[40,0],[230,-6],[425,7],[620,14]].map(([x,g],i)=>`<g transform="rotate(${g} ${x+70} 300)">${cara(x,70,140,['#fdec7c','#a9ecdf','#ffc9c4','#cfe89a'][i],i>1?'mal':'feliz')}${vasito(x+18,226,.97,['#ffc23a','#f47a24','#ff5aa5','#c3a4ff'][i])}</g>`).join('')}`};
const dib=k=>`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ARTE[k]}</svg>`;
const tarj=(k,i=0)=>{const n=NOTAS[k];return`<a class="rv" href="#blog-${k}" style="--r:${i%2?2:-1.5}deg"><div class="im" data-k="${k}">${dib(k)}</div><div class="d"><h3>${n.t}</h3><p>${n.s}</p><small>${n.a} · ${n.m} min de lectura</small></div></a>`};
$('#n-ini').innerHTML=$('#n-todo').innerHTML=Object.keys(NOTAS).map(tarj).join('');
function nota(k){const n=NOTAS[k];$('#nota').innerHTML=`<header class="port"><div class="w"><div><a class="vol" href="#blog">← Todo el blog</a><h1 tabindex="-1">${n.t}</h1><p class="meta">${n.a} · ${n.m} min de lectura</p></div><div class="im" id="n-im">${dib(k)}</div></div></header>
<div class="w" style="padding-block:clamp(36px,5vw,72px)"><div class="nota-t">${n.h}<div class="inv"><b>¿Listo para la próxima?</b><a class="btn mag" href="#tienda">Ir a la tienda</a></div></div></div>
<section class="b" style="background:#ffe3f0;border-block:3px solid var(--ink)"><div class="w"><h2>Sigue leyendo</h2><div class="notas">${Object.keys(NOTAS).filter(x=>x!==k).map(tarj).join('')}</div></div></section>`}
$('#cinta').innerHTML=Array(4).fill('Antes, durante o después<svg viewBox="0 0 200 200"><use href="#feliz"/></svg>¿Estás crudito?<svg viewBox="0 0 200 200" style="--k:#ffc9c4"><use href="#feliz"/></svg>').join('');
/* Las caritas de la portada dan la vuelta al tocarlas */
$('#cartel').addEventListener('click',e=>e.target.closest('.cara')?.classList.toggle('vuelta'));

/* ---------- Rutas ----------
   #inicio #tienda #producto-naranja #que-es #blog #blog-mitos, y #arma que baja al armador de caja.
   En la página final son direcciones reales: /tienda, /tienda/caja-naranja, /que-es, /blog/... */
const leer=()=>{const h=location.hash.slice(1)||'inicio';let m;
if((m=h.match(/^producto-(\w+)$/))&&P[m[1]])return{h,v:'producto',k:m[1],n:'tienda'};if((m=h.match(/^blog-(\w+)$/))&&NOTAS[m[1]])return{h,v:'nota',k:m[1],n:'blog'};
if(['tienda','que-es','blog'].includes(h))return{h,v:h,n:h};return{h,v:'inicio',n:'inicio',a:h==='arma'}};
let hoy=null,clic=false;const altura={};try{history.scrollRestoration='manual'}catch{}
addEventListener('scroll',()=>{if(hoy)altura[hoy.h]=scrollY},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;clic=true;const s=document.documentElement.style;s.setProperty('--x',(e.clientX||innerWidth/2)+'px');s.setProperty('--y',(e.clientY||innerHeight/2)+'px');if(dlg.open)dlg.close();if(a.getAttribute('href')===location.hash||(!location.hash&&a.hash==='#inicio')){clic=false;hoy.a?$('#mix').scrollIntoView():scrollTo({top:0})}});
/* La foto del producto y la portada de la nota viajan entre lista y detalle */
const foto=(r,k)=>r.v==='producto'?$('#foto'):r.v==='nota'?$('#n-im'):document.querySelector(`[data-v="${r.v}"] [data-k="${k}"]`);
function ir(){const de=hoy,a=leer(),nuevo=clic||!de;clic=false;const k=a.k||de?.k,mismo=de&&k&&!(de.k&&a.k);
const poner=()=>{hoy=a;document.querySelectorAll('[data-v]').forEach(v=>v.hidden=v.dataset.v!==a.v);document.querySelectorAll('[data-r]').forEach(l=>l.dataset.r===a.n?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));
if(a.v==='producto'){$(a.k==='mix'?'#pr-m':'#pr-c').checked=true;if(a.k!=='mix')$(a.k==='limon'?'#sa-l':'#sa-n').checked=true;cant=1;prod()}
if(a.v==='nota')nota(a.k);
if(a.a)$('#mix').scrollIntoView({behavior:'instant'});else scrollTo({top:nuevo?0:altura[a.h]||0,behavior:'instant'});
if(de&&!a.a)document.querySelector(`[data-v="${a.v}"] h1`)?.focus({preventScroll:true})};
if(!de||!document.startViewTransition||quieto.matches)return poner();
const x=mismo&&foto(de,k);if(x)x.style.viewTransitionName='foto';let y;
document.startViewTransition(()=>{if(x)x.style.viewTransitionName='';poner();y=x&&foto(a,k);if(y)y.style.viewTransitionName='foto'}).finished.finally(()=>{if(y)y.style.viewTransitionName=''})}
addEventListener('hashchange',ir);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({car,nar,gente}));
const ini=d=>{car=d?.car||{};previo=nar=d?.nar??6;gente=d?.gente??8;$('#gente-n').value=gente;mix();pintar();prod();tienda();fiesta();ir()};
hot?.ready?hot.ready(ini):ini(hot?.data);
}
