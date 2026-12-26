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
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
