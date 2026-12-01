/* Animazione d'apertura: una volta per sessione, circa tre secondi e mezzo. Il pedone-logo entra da sinistra,
   rimbalza di lettera in lettera sulla scritta «Chess.o» (il punto lo scavalca), fa due saltelli sulla «o»,
   la butta giù e prende il suo posto. Un tocco la salta; con «riduci movimento» non parte.
   Tutto è calcolato prima come un'unica linea del tempo (Web Animations del browser), così non ci sono pause
   tra un salto e l'altro: tre livelli separati per il moto orizzontale (costante), quello verticale
   (sale rallentando e scende accelerando, come un rimbalzo vero) e lo schiacciamento del pedone. */
import {logoUrl} from "./logo.js";

const SALE="cubic-bezier(.33,1,.68,1)",SCENDE="cubic-bezier(.32,0,.67,0)",MORBIDO="cubic-bezier(.23,1,.32,1)";

export function apertura(){
  let vista=false;
  try{vista=sessionStorage.getItem("chesso.apertura")==="1";sessionStorage.setItem("chesso.apertura","1")}catch(e){}
  if(vista||matchMedia("(prefers-reduced-motion: reduce)").matches||!Element.prototype.animate)return;
  const d=document.createElement("div");
  d.className="ap";d.setAttribute("aria-hidden","true");
  d.innerHTML=`<div class="ap-c"><b class="ap-t">${[..."Chess."].map(l=>`<span>${l}</span>`).join("")}<span class="ap-o">o</span></b>`+
    `<span class="ap-x"><span class="ap-y"><img class="ap-p" src="${logoUrl()}" alt=""></span></span></div>`;
  document.body.appendChild(d);
  let finito=false;
  const via=()=>{if(finito)return;finito=true;d.classList.add("via");setTimeout(()=>d.remove(),280)};
  d.addEventListener("pointerdown",via);
  setTimeout(via,5000); /* rete di sicurezza: l'apertura non resta mai sopra la pagina */
  const parti=()=>requestAnimationFrame(()=>{try{const T=anima(d);setTimeout(via,T+550)}catch(e){via()}});
  /* aspetta il carattere dei titoli, altrimenti le lettere si spostano a metà salto */
  (document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,600))]):Promise.resolve()).then(parti);
}

function anima(d){
  const c=d.querySelector(".ap-c"),bx=d.querySelector(".ap-x"),by=d.querySelector(".ap-y"),p=d.querySelector(".ap-p");
  const tutte=[...d.querySelectorAll(".ap-t span")],o=tutte[tutte.length-1];
  const tappe=tutte.filter(s=>s.textContent!=="."&&s!==o); /* C h e s s: il punto si scavalca */
  const base=c.getBoundingClientRect(),P=p.offsetWidth;
  /* il pedone appoggia la base (a 0,88 della sua altezza) sulla cima del corpo della lettera */
  const sopra=el=>{const r=el.getBoundingClientRect();return {x:r.left-base.left+r.width/2-P/2,y:r.top-base.top+r.height*.3-P*.88}};
  const ro=o.getBoundingClientRect();
  const so=sopra(o);
  const fine={x:so.x,y:ro.bottom-base.top-ro.height*.21-P*.88}; /* al posto della «o», sulla riga di base */

  const X=[],Y=[],S=[];let t=0;
  const stato={x:-P*1.8,y:sopra(tappe[0]).y+P*.2};
  X.push({t:0,v:stato.x});Y.push({t:0,v:stato.y,e:SALE});S.push({t:0,v:[1,1]});
  const lettere=[]; /* [elemento, momento dell'atterraggio, forza] */
  const salto=(a,dur,alto,contatto=55)=>{
    const apice=Math.min(stato.y,a.y)-alto;
    S.push({t:t,v:[1.12,.86]},{t:t+dur*.14,v:[.9,1.12]},{t:t+dur*.5,v:[1,1]},{t:t+dur*.86,v:[.94,1.07]});
    X.push({t:t+dur,v:a.x});
    Y.push({t:t+dur*.5,v:apice,e:SCENDE},{t:t+dur,v:a.y,e:SALE});
    t+=dur;
    S.push({t:t,v:[1.2,.78]},{t:t+contatto,v:[1.1,.9]});
    X.push({t:t+contatto,v:a.x});Y.push({t:t+contatto,v:a.y,e:SALE});
    stato.x=a.x;stato.y=a.y;t+=contatto;
    return t-contatto;
  };
  /* entrata e una lettera alla volta */
  tappe.forEach((el,i)=>{const at=salto(sopra(el),i===0?480:300,P*(i===0?.9:.55));lettere.push([el,at,i===0?.8:.86])});
  /* scavalca il punto: salto più lungo e più alto fino alla «o» */
  lettere.push([o,salto(so,440,P*.95),.86]);
  /* due saltelli sul posto */
  lettere.push([o,salto(so,230,P*.32,40),.9]);
  lettere.push([o,salto(so,230,P*.32,40),.9]);
  /* l'ultimo salto: sale, ricade con forza e la «o» vola via mentre lui scende al suo posto */
  const caduta=t+380*.62;
  salto(fine,380,P*.7,70);
  /* piccolo rimbalzo di assestamento */
  const r=t;
  Y.push({t:r+130,v:fine.y-P*.12,e:SCENDE},{t:r+260,v:fine.y,e:MORBIDO});
  X.push({t:r+260,v:fine.x});
  S.push({t:r+40,v:[.96,1.05]},{t:r+130,v:[1,1]},{t:r+260,v:[1.08,.93]},{t:r+400,v:[1,1]});
  const T=r+400;
  X.push({t:T,v:fine.x});Y.push({t:T,v:fine.y});

  const kf=(arr,fn)=>arr.sort((a,b)=>a.t-b.t).map(k=>({offset:Math.min(1,k.t/T),transform:fn(k.v),easing:k.e||"ease-in-out"}));
  const op={duration:T,fill:"forwards"};
  bx.animate(kf(X,v=>`translateX(${v}px)`).map(k=>({...k,easing:"linear"})),op);
  by.animate(kf(Y,v=>`translateY(${v}px)`),op);
  p.animate(kf(S,v=>`scale(${v[0]},${v[1]})`),op);
  p.style.opacity="1";
  /* le lettere cedono un poco sotto il peso, ognuna nel suo momento */
  for(const [el,at,f] of lettere)el.animate([{transform:"scaleY(1)"},{transform:`scale(${2-f},${f})`,offset:.35},{transform:"scaleY(1)"}],{duration:240,delay:at,easing:MORBIDO});
  o.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:"translate(0,6px) rotate(-8deg)",opacity:1,offset:.12},{transform:`translate(18px,${P*2.4}px) rotate(70deg)`,opacity:0}],
    {duration:700,delay:caduta,easing:"cubic-bezier(.5,0,.9,.55)",fill:"forwards"});
  return T;
}
