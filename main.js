{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const liga=(a,t)=>{a.href="https://wa.me/5535997510553?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Prime Fisic e quero saber como começar a treinar."));
$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// o pingo quica de novo com o mouse ou o toque
const lg=$(".topo__l"),pin=$(".pin"),t0=performance.now(),quica=()=>{if(performance.now()-t0<3400||pin.classList.contains("de-novo"))return;pin.classList.add("de-novo");setTimeout(()=>pin.classList.remove("de-novo"),820)};lg.onpointerenter=quica;lg.onclick=quica;
// o pingo pula de coluna em coluna
const col=$$(".col"),bola=$(".bola"),meio=c=>c.offsetLeft+c.offsetWidth/2;let at=col[0];
const poe=()=>{bola.style.transform=`translateX(${meio(at)}px)`};
const vai=c=>{const a=meio(at),b=meio(c),h=Math.min(100,46+Math.abs(b-a)*.12);at=c;col.forEach(x=>x.setAttribute("aria-pressed",x==c));poe();
if(!calmo)bola.animate([{transform:`translate(${a}px,0) scale(1.150,.8)`,easing:"cubic-bezier(.2,.6,.5,1)"},{transform:`translate(${(a+b)/2}px,${-h}px) scale(.96,1.050)`,offset:.45,easing:"cubic-bezier(.5,0,.8,.5)"},{transform:`translate(${b}px,0) scale(.96,1.060)`,offset:.75},{transform:`translate(${b}px,8px) scale(1.220,.72)`,offset:.84,easing:"ease-out"},{transform:`translate(${b}px,0)`}],{duration:620});
$("[data-esc]").textContent=c.textContent;liga($("[data-envia]"),`Olá! Vi o site da Prime Fisic e quero saber sobre ${c.dataset.m}. Como faço para começar?`)};
col.forEach(c=>c.onclick=()=>vai(c));vai(at);addEventListener("resize",poe);document.fonts?.ready.then(poe);
// horário de Itajubá
const S=[5.5,22],H={0:null,1:S,2:S,3:S,4:S,5:S,6:[8,12]},N=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],f=h=>(h|0)+"h"+(h%1?"30":"");
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,h=H[d],on=!!h&&t>=h[0]&&t<h[1];let s;
if(on)s=`até as ${f(h[1])} de hoje`;else if(h&&t<h[0])s=`abre hoje às ${f(h[0])}`;else{let k=1;while(!H[(d+k)%7])k++;const n=(d+k)%7;s=`abre ${k==1?"amanhã":N[n]} às ${f(H[n][0])}`}
const e=on?"Aberta agora":"Fechada agora";document.body.classList.toggle("on",on);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;$$(".sem li").forEach(l=>l.classList.toggle("hj",+l.dataset.d==d))};
hora();setInterval(hora,6e4);
// cada bloco entra uma vez
const sobe=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(sobe)}),{threshold:.15,rootMargin:"0px 0px -5% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-68px 0px 0px"}).observe(lg)}
