/* Schede (riquadri) della Biblioteca e delle Partite: argomento, partita, miniature pigre e anteprima al passaggio del mouse.
   Le usa anche l'area Partite (attraverso api.js). */
import {nomeLivello,pips} from "../../core/livelli.js";
import {trovaSezione,epocaDi} from "./sezioni.js";
import {trovaPartita} from "./partite.js";
import {studiato,salvato} from "./dati.js";
import {miniatura,anima,pigro} from "./mini.js";
import {Z} from "../../core/scala.js";

export const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

export function scheda(a,D,{grande=false}={}){
  const s=trovaSezione(a.sez),pv=D.anteprime.arg[a.id]||{};
  const th=pv.p&&!pv.p.art?`<div class="bk-th" data-mini="${a.id}"></div>`:`<div class="bk-th art" aria-hidden="true"><span>${s.emoji}</span></div>`;
  return `<a class="bk-card${grande?" big":""}${studiato(a.id)?" done":""}" href="#biblioteca/a/${a.id}" data-id="${a.id}" style="--sc:var(--c-${s.c})">
    ${th}<span class="bk-flags">${a.num&&grande?`<em class="bk-n" title="Posto nel percorso della sezione">${a.num}</em>`:""}${salvato(a.id)?`<em title="Salvato"><svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" fill="currentColor"/></svg></em>`:""}${studiato(a.id)?`<em class="ok" title="Studiato">✓</em>`:""}</span>
    <span class="bk-cb"><b>${esc(a.titolo)}</b><span class="bk-lv">${pips(a.livello)} ${nomeLivello(a.livello)}</span></span></a>`;
}
export function schedaPartita(p){
  const e=epocaDi(p.anno),chi=`${p.bianco} – ${p.nero}`;
  return `<a class="bk-card gm" href="#biblioteca/partite/p/${p.id}" data-g="${p.id}" style="--sc:var(--c-oro)">
    <div class="bk-th" data-mini="g:${p.id}"></div>
    <span class="bk-cb"><b>${esc(p.titolo)}</b>${p.titolo===chi?"":`<span class="bk-who">${esc(chi)}</span>`}<span class="bk-lv">${esc(p.luogo)}, ${p.anno}</span></span></a>`;
}
/* Miniature pigre + finestra di anteprima al passaggio del mouse. `pulisci` riceve le funzioni da chiamare all'uscita. */
export function animaSchede(radice,D,pulisci){
  pulisci(pigro(radice,box=>{const k=box.dataset.mini,p=k.startsWith("g:")?D.anteprime.par[k.slice(2)]:D.anteprime.arg[k]?.p;if(p)box.innerHTML=miniatura(p)}));
  if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
  const pop=radice.closest(".bk")?.querySelector(".bk-pop")||radice.querySelector(".bk-pop");if(!pop)return;
  let t=null,ferma=null,card=null;
  const chiudi=()=>{clearTimeout(t);if(ferma)ferma();ferma=null;card=null;pop.classList.remove("on")};
  const apri=c=>{
    const a=c.dataset.id&&D.per[c.dataset.id],g=c.dataset.g&&trovaPartita(c.dataset.g);
    let p,testo;
    if(a){const s=trovaSezione(a.sez),pv=D.anteprime.arg[a.id]||{};p=pv.p;
      const n=(pv.pos?.length||0)+(pv.lic?.length||0);
      testo=`<span class="bk-pk">${esc(s.nome)}</span><b>${esc(a.titolo)}</b><span class="bk-lv">${pips(a.livello)} ${nomeLivello(a.livello)}</span>
        <p>${esc(a.descrizione)}</p><span class="bk-pn">${n?`<em>${n} da risolvere</em>`:""}${studiato(a.id)?"<em class=ok>Studiato</em>":""}</span>`}
    else if(g){p=D.anteprime.par[g.id];testo=`<span class="bk-pk">${esc(g.luogo)}, ${g.anno}</span><b>${esc(g.titolo)}</b><span class="bk-who">${esc(g.bianco)} – ${esc(g.nero)}</span><p>${esc(g.intro)}</p>`}
    else return;
    pop.style.setProperty("--sc",getComputedStyle(c).getPropertyValue("--sc"));
    pop.innerHTML=`${p?`<div class="bk-pb"></div>`:""}<div class="bk-pt">${testo}</div>`;
    if(p)ferma=anima(pop.querySelector(".bk-pb"),p);
    const z=Z(),q=c.getBoundingClientRect(),r={left:q.left/z,right:q.right/z,top:q.top/z,height:q.height/z},iw=innerWidth/z,ih=innerHeight/z,W=Math.min(360,iw-24);pop.style.width=W+"px";pop.classList.add("on");
    const H=pop.offsetHeight,x=r.right+12+W<iw?r.right+12:r.left-12-W>0?r.left-12-W:Math.max(12,r.left+(r.width-W)/2);
    const y=Math.min(Math.max(12,r.top+(r.height-H)/2),ih-H-12);pop.style.left=x+"px";pop.style.top=y+"px";
  };
  const su=e=>{const c=e.target.closest?.(".bk-card");if(!c||c===card)return;chiudi();card=c;t=setTimeout(()=>apri(c),380)};
  const via=e=>{const c=e.target.closest?.(".bk-card");if(c&&!c.contains(e.relatedTarget))chiudi()};
  radice.addEventListener("pointerover",su);radice.addEventListener("pointerout",via);
  addEventListener("scroll",chiudi,{passive:true,capture:true});
  pulisci(()=>{chiudi();removeEventListener("scroll",chiudi,{capture:true})});
}
