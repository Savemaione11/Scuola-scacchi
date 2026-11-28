/* Mappa concettuale: righe = sezioni, colonne = livelli. Toccando un argomento si vedono
   i prerequisiti (da dove parte) e gli argomenti che apre (dove porta); toccandolo di nuovo si apre. */
import {NOMI_LIVELLO} from "../../core/livelli.js";
import {studiato} from "./dati.js";

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

export function disegnaMappa(box,D,{sezioni}){
  const ids=new Set(sezioni.map(s=>s.id)),A=D.A.filter(a=>ids.has(a.sez));
  const liv=[...new Set(A.map(a=>a.livello))].sort((a,b)=>a-b),sola=sezioni.length===1;
  box.innerHTML=`<div class="bk-mapw"><div class="bk-map${sola?" one":""}" style="--cols:${liv.length}">
     <svg class="bk-lines" aria-hidden="true"></svg>
     <div class="bk-mh"></div>${liv.map(l=>`<div class="bk-mh">${esc(NOMI_LIVELLO[l])}</div>`).join("")}
     ${sezioni.map(s=>`<div class="bk-ml" style="--sc:var(--c-${s.c})"><i aria-hidden="true">${s.emoji}</i><span>${esc(s.nome)}</span></div>${liv.map(l=>`<div class="bk-mc" style="--sc:var(--c-${s.c})">${A.filter(a=>a.sez===s.id&&a.livello===l).sort((x,y)=>x.titolo.localeCompare(y.titolo,"it")).map(a=>
       `<button type="button" class="bk-mn${studiato(a.id)?" done":""}" data-id="${a.id}">${studiato(a.id)?"✓ ":""}${esc(a.titolo)}</button>`).join("")}</div>`).join("")}`).join("")}
   </div></div>
   <div class="bk-minfo" hidden></div>
   <p class="bk-leg"><span><i class="pre"></i>parte da</span><span><i class="post"></i>porta a</span><span><i class="ok"></i>studiato</span></p>`;
  const map=box.querySelector(".bk-map"),svg=box.querySelector(".bk-lines"),info=box.querySelector(".bk-minfo");
  let sel=null;
  const centro=(b,lato)=>{const r=b.getBoundingClientRect(),m=map.getBoundingClientRect();return [lato==="d"?r.right-m.left:lato==="s"?r.left-m.left:r.left-m.left+r.width/2,r.top-m.top+r.height/2]};
  const curva=(a,b,cl)=>{const na=map.querySelector(`[data-id="${a}"]`),nb=map.querySelector(`[data-id="${b}"]`);if(!na||!nb)return "";
    const avanti=D.per[a].livello<D.per[b].livello,[x1,y1]=centro(na,avanti?"d":"c"),[x2,y2]=centro(nb,avanti?"s":"c"),dx=Math.max(30,Math.abs(x2-x1)/2);
    return `<path class="${cl}" d="M${x1} ${y1}C${x1+(avanti?dx:0)} ${y1+(avanti?0:20)} ${x2-(avanti?dx:0)} ${y2-(avanti?0:20)} ${x2} ${y2}"/>`};
  const linee=()=>{svg.setAttribute("width",map.scrollWidth);svg.setAttribute("height",map.scrollHeight);
    let h="";
    if(sola&&!sel)A.forEach(a=>a.prerequisiti.forEach(p=>{if(ids.has(D.per[p]?.sez))h+=curva(p,a.id,"faint")}));
    if(sel){const a=D.per[sel];a.prerequisiti.forEach(p=>h+=curva(p,sel,"pre"));a.dopo.forEach(d=>h+=curva(sel,d,"post"))}
    svg.innerHTML=h};
  const scegli=id=>{sel=id;const a=id&&D.per[id];
    map.classList.toggle("focus",!!a);
    map.querySelectorAll(".bk-mn").forEach(b=>{const x=b.dataset.id;b.classList.toggle("sel",x===id);b.classList.toggle("pre",!!a&&a.prerequisiti.includes(x));b.classList.toggle("post",!!a&&a.dopo.includes(x))});
    if(a){const fuori=[...a.prerequisiti,...a.dopo].filter(x=>!ids.has(D.per[x]?.sez)).map(x=>D.per[x]).filter(Boolean);
      info.hidden=false;info.innerHTML=`<div><b>${esc(a.titolo)}</b><p>${esc(a.descrizione)}</p>${fuori.length?`<p class="muted">Collegato anche a: ${fuori.map(x=>`<a href="#biblioteca/a/${x.id}">${esc(x.titolo)}</a>`).join(", ")}</p>`:""}</div><a class="btn pri" href="#biblioteca/a/${a.id}">Apri</a>`}
    else info.hidden=true;
    linee()};
  map.addEventListener("click",e=>{const b=e.target.closest(".bk-mn");if(!b){scegli(null);return}
    if(sel===b.dataset.id){location.hash="#biblioteca/a/"+sel;return}scegli(b.dataset.id)});
  const ro=new ResizeObserver(()=>linee());ro.observe(map);
  requestAnimationFrame(linee);
  return ()=>ro.disconnect();
}
