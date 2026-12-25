// WhatsApp da escola, só números com 55. Vazio = os botões abrem o Instagram.
const ZAP="5535991675827";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const link=(a,m)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(m)}`:"https://www.instagram.com/escoladeboxesauloblade/";a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>link(a,a.dataset.zap));
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;

// horário, sempre no fuso de Pouso Alegre; ?t=2026-12-28T18:30 simula
const H=[null,[9,20],[6,21],[9,20],[6,21],[9,20],[6,12]],DIAS=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const FER="1-1 4-21 5-1 9-7 10-12 11-2 11-15 11-20 12-25".split(" "),MOV="2027-2-8 2027-2-9 2027-3-26 2027-5-27 2028-2-28 2028-2-29 2028-4-14 2028-6-15".split(" ");
const feriado=d=>{const m=d.getMonth()+1+"-"+d.getDate();return FER.includes(m)||MOV.includes(d.getFullYear()+"-"+m)};
function agora(){const q=new URLSearchParams(location.search).get("t"),d=q?new Date(q):new Date(new Date().toLocaleString("en-US",{timeZone:"America/Sao_Paulo"}));return isNaN(d)?new Date():d}
$("#semana").innerHTML=[1,2,3,4,5,6].map((d,i)=>`<li data-d="${d}" style="--a1:${H[d][0]};--b1:${H[d][1]};--i:${i}"><b>${DIAS[d][0].toUpperCase()+DIAS[d].slice(1)}</b><div class="tr"><i></i></div><span>${H[d][0]}h às ${H[d][1]}h</span></li>`).join("")+`<li><b>Domingo</b><div class="tr"></div><span>Fechado</span></li>`;
function hora(){const d=agora(),h=d.getHours()+d.getMinutes()/60,x=H[d.getDay()],fer=feriado(d),ab=!fer&&x&&h>=x[0]&&h<x[1];let t,u;
if(fer){t="Hoje é feriado";u="Confirme o horário no WhatsApp"}else if(ab){t="Aberto agora";u=`Até as ${x[1]}h`}else{t="Fechado agora";if(x&&h<x[0])u=`Abre hoje às ${x[0]}h`;else{const n=new Date(d);let k=0;do{n.setDate(n.getDate()+1);k++}while(!H[n.getDay()]||feriado(n));u=`Abre ${k==1?"amanhã":DIAS[n.getDay()]+(k>6?`, dia ${n.getDate()},`:"")} às ${H[n.getDay()][0]}h`}}
$("#st").textContent=t;$("#st2").textContent=u;$("#st").classList.toggle("aberta",!!ab);
$$("#semana li[data-d]").forEach(l=>{const on=+l.dataset.d==d.getDay()&&!fer;l.classList.toggle("hoje",on);l.querySelector("u")?.remove();if(on&&ab){const m=document.createElement("u");m.style.setProperty("--h",h);l.querySelector(".tr").append(m)}})}
hora();setInterval(hora,30000);
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.15});$$(".ver").forEach(e=>io.observe(e));

// a lâmina: o pano é um polígono; cada risco o divide em dois e a parte menor cai
const PN=$("#pano"),SV=$("#corte"),RG=$$("#regras li"),RS=$("#res"),BT=$("#cortar"),NS="http://www.w3.org/2000/svg",TOTAL=RG.length;
let W=0,A=0,resto=null,n=0,id=0,vivo=null,risco=null,ini=null;
const el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
const area=P=>Math.abs(P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2);
const meio=P=>P.reduce((s,p)=>[s[0]+p[0]/P.length,s[1]+p[1]/P.length],[0,0]);
function divide(P,a,b){const lado=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),X=[],Y=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],s=lado(p),t=lado(q);(s>=0?X:Y).push(p);if(s*t<0){const k=s/(s-t),m=[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k];X.push(m);Y.push(m)}});return[X,Y]}
function peca(P){const i="k"+id++,g=el("g",{},SV),c=el("clipPath",{id:i},g);el("polygon",{points:P.join(" ")},c);el("use",{href:"#tecido"},el("g",{"clip-path":`url(#${i})`},g));SV.append(risco);g.style.transformBox="view-box";const m=meio(P);g.style.transformOrigin=`${m[0]}px ${m[1]}px`;return g}
function cobre(){W=PN.clientWidth;A=PN.clientHeight;n=0;ini=null;SV.innerHTML="";SV.setAttribute("viewBox",`0 0 ${W} ${A}`);
const d=el("defs",{},SV),t=el("g",{id:"tecido"},d);el("rect",{width:W,height:A,fill:"#070707"},t);const s=el("svg",{viewBox:$("#blade").getAttribute("viewBox"),x:W*.06,y:A*.1,width:W*.88,height:A*.8},t);s.innerHTML=$("#blade").innerHTML;
risco=el("path",{fill:"#fff",stroke:"#1b74c5","stroke-width":1.5},SV);resto=[[0,0],[W,0],[W,A],[0,A]];vivo=peca(resto);PN.classList.add("on");PN.classList.remove("fim");RG.forEach(l=>l.classList.remove("v"));BT.textContent="Cortar por mim";RS.textContent=`Faltam ${TOTAL} cortes.`}
const fio=(a,b,g=5)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,x=-dy/l*g/2,y=dx/l*g/2,m=[a[0]+dx*.6,a[1]+dy*.6];return`M${a}L${m[0]+x} ${m[1]+y}L${b}L${m[0]-x} ${m[1]-y}Z`};
function cai(g,P,nx,ny){if(calmo){g.remove();return}const r=(P[0][0]+nx*90)%2>1?1:-1,giro=(nx>0?1:-1)*(12+Math.abs(nx)*22)*(r||1);
g.animate([{transform:"none"},{transform:`translate(${nx*26}px,${ny*20-4}px) rotate(${giro*.18}deg)`,offset:.22,easing:"cubic-bezier(.5,0,.9,.5)"},{transform:`translate(${nx*110}px,${A*1.1+120}px) rotate(${giro}deg)`,opacity:1,offset:.9},{transform:`translate(${nx*120}px,${A*1.2+150}px) rotate(${giro*1.1}deg)`,opacity:0}],{duration:950,fill:"forwards"}).onfinish=()=>g.remove()}
function corta(a,b){if(n>=TOTAL)return;const l=Math.hypot(b[0]-a[0],b[1]-a[1]);let[X,Y]=divide(resto,a,b);const T=area(resto),mX=area(X),mY=area(Y);
risco.setAttribute("d",fio([a[0]-(b[0]-a[0])/l*40,a[1]-(b[1]-a[1])/l*40],[b[0]+(b[0]-a[0])/l*40,b[1]+(b[1]-a[1])/l*40],7));risco.getAnimations().forEach(x=>x.cancel());calmo?risco.setAttribute("d",""):risco.animate([{opacity:1},{opacity:0}],{duration:380,fill:"forwards"});
if(Math.min(mX,mY)<T*.05){RS.textContent="Passou raspando. Corte mais pelo meio.";return}
if(mX>mY)[X,Y]=[Y,X];n++;const c1=meio(X),c2=meio(Y);let nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;if((c1[0]-c2[0])*nx+(c1[1]-c2[1])*ny<0){nx=-nx;ny=-ny}
vivo.remove();vivo=peca(Y);const solta=peca(X);cai(solta,X,nx,ny);resto=Y;
if(n==TOTAL){cai(vivo,Y,-nx,-ny);PN.classList.add("fim");BT.textContent="Pôr o pano de novo";RS.textContent="Não existe atalho. Existe treino.";link($("#pedido"),"Olá! Passei a lâmina no site e li as regras da parede: não existe atalho. Quero marcar uma aula na Escola de Boxe Saulo Blade.")}
else{if(!calmo)vivo.animate([{transform:`translate(${-nx*9}px,${-ny*9}px)`},{transform:"none"}],{duration:350,easing:"cubic-bezier(.16,1,.3,1)"});const f=TOTAL-n;RS.textContent=f>1?`Faltam ${f} cortes.`:"Falta 1 corte."}
RG[n-1].classList.add("v")}
const pos=e=>{const r=PN.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
PN.addEventListener("pointerdown",e=>{if(e.button||n>=TOTAL)return;ini=pos(e);risco.getAnimations().forEach(x=>x.cancel());risco.setAttribute("d","");try{PN.setPointerCapture(e.pointerId)}catch{}});
PN.addEventListener("pointermove",e=>{if(ini)risco.setAttribute("d",fio(ini,pos(e)))});
PN.addEventListener("pointerup",e=>{if(!ini)return;const a=ini,b=pos(e);ini=null;if(Math.hypot(b[0]-a[0],b[1]-a[1])<36){risco.setAttribute("d","");RS.textContent="Risque de um lado ao outro.";return}corta(a,b)});
PN.addEventListener("pointercancel",()=>{ini=null;risco.setAttribute("d","")});PN.addEventListener("dragstart",e=>e.preventDefault());
BT.addEventListener("click",()=>{if(n>=TOTAL)return cobre();const m=meio(resto),g=[-22,38,-58,12,74][n]*Math.PI/180,x=Math.cos(g)*W*.6,y=Math.sin(g)*W*.6;corta([m[0]-x,m[1]-y],[m[0]+x,m[1]+y])});
addEventListener("resize",()=>{if(PN.clientWidth!=W&&n<TOTAL)cobre()});cobre();
