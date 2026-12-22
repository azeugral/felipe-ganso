(()=>{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
/* capas do LP: a da frente tomba, como quem passa disco na caixa da loja */
const pe=matchMedia('(orientation:portrait)').matches,suf=pe||innerWidth<1100?'-p':'';
const lados=pe?[['.esq',['tigre','rosa','siouxsie','bode','borboleta','bathory','lirios','pantera']]]:[['.esq',['tigre','lirios','bathory','borboleta']],['.dir',['rosa','siouxsie','bode','pantera']]];
const url=n=>`img/capas/${n}${suf}.webp`,ez='cubic-bezier(.16,.84,.32,1)';
const caixas=lados.map(([s,l])=>({f:$(s+' .frente'),t:$(s+' .tras'),l,i:0}));
const prepara=c=>{c.t.src=url(c.l[(c.i+1)%c.l.length]);return c.t.decode().then(()=>1,()=>0)};
let visivel=true,ocupado=false,vez=0;
const hero=$('.hero');new IntersectionObserver(e=>{visivel=e[0].isIntersecting;hero.classList.toggle('fora',!visivel)}).observe(hero);
async function troca(){
  if(!visivel||document.hidden||ocupado)return;ocupado=true;
  const c=caixas[vez++%caixas.length];
  if(await prepara(c)){
    const o={duration:1300,easing:'cubic-bezier(.5,.02,.2,1)',fill:'forwards'};
    c.f.style.zIndex=2;c.t.style.zIndex=1;
    const b=c.t.animate([{transform:'translateY(-3%) scale(.94)',opacity:.35},{transform:'none',opacity:1}],{...o,easing:ez});
    const a=c.f.animate([{transform:'none',opacity:1},{transform:'rotateX(-52deg) translateY(4%)',opacity:1,offset:.6},{transform:'rotateX(-86deg) translateY(8%)',opacity:0}],o);
    await a.finished;c.i=(c.i+1)%c.l.length;[c.f,c.t]=[c.t,c.f];c.f.style.zIndex=2;c.t.style.zIndex=1;a.cancel();b.cancel();c.t.style.opacity=0;c.f.style.opacity=1;
    c.t.style.removeProperty('opacity');c.t.style.visibility='hidden';c.f.style.visibility='visible';
  }
  ocupado=false}
const mostra=c=>{c.t.style.visibility='visible'};
if(suf)caixas.forEach(c=>c.f.src=url(c.l[0]));
caixas.forEach(c=>{c.t.style.visibility='hidden'});
if(!calmo){const t0=troca;setInterval(()=>{const c=caixas[vez%caixas.length];if(visivel&&!document.hidden&&!ocupado){prepara(c).then(()=>{mostra(c);t0()})}},pe?4200:2900)}
/* imagens abaixo da dobra entram logo depois da abertura */
const solta=()=>{$$('[data-src]').forEach(e=>{e.src=e.dataset.src;e.removeAttribute('data-src')})};
addEventListener('load',()=>setTimeout(solta,1500));['pointerdown','scroll','keydown'].forEach(e=>addEventListener(e,solta,{once:true,passive:true}));
const nav=$('.nav');addEventListener('scroll',()=>nav.classList.toggle('desceu',scrollY>30),{passive:true});
const ob=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');ob.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});$$('.sobe').forEach(e=>ob.observe(e));
/* menu */
const menu=$('#menu'),abre=$('.abre');const fm=v=>{menu.hidden=!v;abre.setAttribute('aria-expanded',v);abre.textContent=v?'Fechar':'Menu';document.body.style.overflow=v?'hidden':''};
abre.onclick=()=>fm(menu.hidden);menu.onclick=e=>{if(e.target.closest('a'))fm(false)};
/* grade */
const grade=$('.grade'),obras=$$('.obra');let vis=obras;
const corta=()=>{vis.forEach((o,i)=>o.classList.toggle('resto',i>=12));$('#mais').parentElement.hidden=grade.classList.contains('tudo')||vis.length<=12};corta();
$('#mais').onclick=()=>{grade.classList.add('tudo');corta()};
$$('.filtros button').forEach(b=>b.onclick=()=>{$$('.filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));vis=obras.filter(o=>{const s=!b.dataset.f||o.dataset.e.split(' ').includes(b.dataset.f);o.hidden=!s;o.classList.remove('entra');return s});void grade.offsetWidth;vis.forEach(o=>o.classList.add('entra'));corta()});
/* ampliar */
const luz=$('#luz'),li=$('img',luz),lc=$('figcaption',luz);let at=0,volta;
const poe=i=>{at=(i+vis.length)%vis.length;const o=vis[at];li.src=o.dataset.g;li.alt=o.dataset.t;lc.textContent=o.dataset.t};
const fecha=()=>{luz.hidden=true;document.body.style.overflow='';volta&&volta.focus({preventScroll:true})};
obras.forEach(o=>o.onclick=()=>{volta=o;poe(vis.indexOf(o));luz.hidden=false;document.body.style.overflow='hidden';$('.fecha').focus()});
$('.fecha').onclick=fecha;$('.ant').onclick=()=>poe(at-1);$('.prox').onclick=()=>poe(at+1);luz.onclick=e=>{if(e.target===luz)fecha()};
addEventListener('keydown',e=>{if(luz.hidden){if(e.key==='Escape'&&!menu.hidden)fm(false);return}if(e.key==='Escape')fecha();if(e.key==='ArrowLeft')poe(at-1);if(e.key==='ArrowRight')poe(at+1);if(e.key==='Tab'){const f=$$('button',luz),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
let tx;luz.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});luz.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)poe(at+(d<0?1:-1))});
/* pedido */
const form=$('#form'),ideia=$('#ideia');const vai=(t,est)=>{ideia.value=t;if(est){const r=$(`[name=estilo][value="${est}"]`);if(r)r.checked=true}form.classList.add('vis');form.scrollIntoView({behavior:calmo?'auto':'smooth',block:'start'})};
$('#assim').onclick=()=>{const t=vis[at].dataset.t;fecha();vai(`Quero uma tattoo no estilo da peça "${t}".`)};
$$('[data-quero]').forEach(b=>b.onclick=()=>vai(`Quero a arte disponível "${b.dataset.quero}".`,'Old school'));$('[data-piercing]').onclick=()=>vai('Quero marcar um piercing.','Piercing');
const nome=$('#nome'),erro=$('#erro');nome.oninput=()=>{erro.hidden=true;nome.removeAttribute('aria-invalid')};
form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),v=k=>(d.get(k)||'').trim();if(!v('nome')){erro.hidden=false;nome.setAttribute('aria-invalid','true');nome.focus();return}
const m=[`Olá, Felipe! Sou *${v('nome')}* e quero um orçamento.`,''];[['Estilo','estilo'],['Cobertura','cob'],['Local','local'],['Tamanho','tam'],['Horário','disp'],['Ideia','ideia']].forEach(([r,k])=>{if(v(k))m.push(`*${r}:* ${v(k)}`)});m.push('','(pedido enviado pelo site)');
window.open('https://wa.me/5521983270750?text='+encodeURIComponent(m.join('\n')),'_blank','noopener')};
})();
