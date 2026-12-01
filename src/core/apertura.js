/* Animazione d'apertura: una volta per sessione, circa tre secondi e mezzo. Il pedone-logo entra da sinistra,
   salta di lettera in lettera sulla scritta «Chess.o», atterra sulla «o», la butta giù e prende il suo posto.
   Un tocco la salta; con «riduci movimento» non parte. Usa solo le Web Animations del browser. */
import {logoUrl} from "./logo.js";

export function apertura(){
  let vista=false;
  try{vista=sessionStorage.getItem("chesso.apertura")==="1";sessionStorage.setItem("chesso.apertura","1")}catch(e){}
  if(vista||matchMedia("(prefers-reduced-motion: reduce)").matches||!Element.prototype.animate)return;
  const d=document.createElement("div");
  d.className="ap";d.setAttribute("aria-hidden","true");
  d.innerHTML=`<div class="ap-c"><b class="ap-t">${[..."Chess."].map(l=>`<span>${l}</span>`).join("")}<span class="ap-o">o</span></b><img class="ap-p" src="${logoUrl()}" alt=""></div>`;
  document.body.appendChild(d);
  let finito=false;
  const via=()=>{if(finito)return;finito=true;d.classList.add("via");setTimeout(()=>d.remove(),280)};
  d.addEventListener("pointerdown",via);
  setTimeout(via,4000); /* rete di sicurezza: l'apertura non resta mai sopra la pagina */
  requestAnimationFrame(()=>requestAnimationFrame(()=>anima(d).then(()=>setTimeout(via,550)).catch(via)));
}

async function anima(d){
  const c=d.querySelector(".ap-c"),p=d.querySelector(".ap-p"),lettere=[...d.querySelectorAll(".ap-t span")];
  const o=lettere[lettere.length-1],base=c.getBoundingClientRect();
  const P=p.offsetWidth;
  /* punto d'appoggio sopra ogni lettera: centro orizzontale, bordo alto del corpo della lettera */
  const sopra=el=>{const r=el.getBoundingClientRect();return {x:r.left-base.left+r.width/2-P/2,y:r.top-base.top+r.height*.3-P*.88}};
  const pos=lettere.map(sopra);
  const ro=o.getBoundingClientRect();
  const fine={x:ro.left-base.left+ro.width/2-P/2,y:ro.bottom-base.top-ro.height*.21-P*.88}; /* la base del pedone sulla riga di base delle lettere */
  const salto=(da,a,ms)=>p.animate([
    {transform:`translate(${da.x}px,${da.y}px) scale(1,1)`},
    {transform:`translate(${da.x}px,${da.y}px) scale(1.12,.86)`,offset:.12},
    {transform:`translate(${(da.x+a.x)/2}px,${Math.min(da.y,a.y)-P*.75}px) scale(.94,1.08)`,offset:.55},
    {transform:`translate(${a.x}px,${a.y}px) scale(1.12,.86)`,offset:.9},
    {transform:`translate(${a.x}px,${a.y}px) scale(1,1)`}
  ],{duration:ms,easing:"ease-in-out",fill:"forwards"}).finished;
  const schiaccia=el=>el.animate([{transform:"scaleY(1)"},{transform:"scaleY(.82)"},{transform:"scaleY(1)"}],{duration:200,easing:"ease-out"});
  /* entrata da sinistra, poi un saltello per lettera */
  let da={x:-P*1.6,y:pos[0].y+P*.3};
  p.style.opacity="1";
  for(let i=0;i<lettere.length-1;i++){
    await salto(da,pos[i],i===0?420:270);
    schiaccia(lettere[i]);
    da=pos[i];
  }
  /* sulla «o»: atterra, la «o» cade e il pedone scende al suo posto */
  await salto(da,pos[lettere.length-1],330);
  o.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:"translate(14px,140px) rotate(55deg)",opacity:0}],{duration:620,easing:"cubic-bezier(.5,0,.9,.6)",fill:"forwards"});
  await p.animate([
    {transform:`translate(${pos[lettere.length-1].x}px,${pos[lettere.length-1].y}px) scale(1,1)`},
    {transform:`translate(${fine.x}px,${fine.y}px) scale(1.1,.88)`,offset:.75},
    {transform:`translate(${fine.x}px,${fine.y}px) scale(1,1)`}
  ],{duration:420,easing:"cubic-bezier(.5,0,.6,1)",fill:"forwards"}).finished;
}
