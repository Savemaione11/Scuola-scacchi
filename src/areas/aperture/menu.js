/* Menu a comparsa: un solo pulsante che apre un elenco di azioni. Si chiude con un clic fuori o con Esc. */
import {Z} from "../../core/scala.js";
let aperto=null;
function chiudi(){if(aperto){aperto.m.remove();aperto.b.setAttribute("aria-expanded","false");aperto=null}}
document.addEventListener("click",e=>{if(aperto&&!aperto.m.contains(e.target)&&e.target!==aperto.b&&!aperto.b.contains(e.target))chiudi()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")chiudi()});

export const chiudiMenu=chiudi;
/* posizione fissa rispetto alla finestra: l'elenco non resta tagliato dai riquadri con scorrimento */
function posiziona(m,btn){
  const z=Z(),q=btn.getBoundingClientRect(),bb={left:q.left/z,right:q.right/z,top:q.top/z,bottom:q.bottom/z},iw=innerWidth/z,fondo=innerHeight/z-(document.getElementById("bottomnav")?.offsetHeight||0)-8;
  m.style.cssText="position:fixed;top:0;left:0;right:auto;bottom:auto";
  const w=m.offsetWidth,h=m.offsetHeight,sotto=fondo-bb.bottom-6,su=h>sotto&&bb.top-8>sotto;
  m.style.left=Math.max(8,Math.min(bb.left+w>iw-8?bb.right-w:bb.left,iw-w-8))+"px";
  m.style.top=(su?Math.max(8,bb.top-6-h):bb.bottom+6)+"px";
  m.style.maxHeight=Math.max(120,su?bb.top-14:sotto)+"px";m.style.overflowY="auto";
}
addEventListener("scroll",e=>{if(aperto&&!aperto.m.contains(e.target))posiziona(aperto.m,aperto.b)},true);
addEventListener("resize",()=>{if(aperto)posiziona(aperto.m,aperto.b)});

/** voci: [{t:"testo", f:()=>{}, href?:"#…", sep?:true}] oppure una funzione che le restituisce al momento dell'apertura. */
export function menu(btn,voci){
  btn.setAttribute("aria-haspopup","menu");btn.setAttribute("aria-expanded","false");
  btn.addEventListener("click",e=>{
    e.stopPropagation();
    if(aperto&&aperto.b===btn){chiudi();return}
    chiudi();
    const m=document.createElement("div");m.className="ap-menu";m.setAttribute("role","menu");
    for(const v of (typeof voci==="function"?voci():voci)){
      if(v.sep){const s=document.createElement("hr");m.appendChild(s);continue}
      const x=document.createElement(v.href?"a":"button");x.setAttribute("role","menuitem");x.textContent=v.t;
      if(v.href)x.href=v.href;else x.type="button";
      x.addEventListener("click",()=>{chiudi();if(v.f)v.f()});
      m.appendChild(x);
    }
    const host=btn.parentElement;host.classList.add("ap-host");host.appendChild(m);
    btn.setAttribute("aria-expanded","true");aperto={m,b:btn};
    posiziona(m,btn);
    m.querySelector("a,button")?.focus();
  });
}
