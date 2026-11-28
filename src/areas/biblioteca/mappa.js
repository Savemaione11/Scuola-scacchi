/* Mappa dello scibile, fatta di «palline» grandi e scritte leggibili (niente linee che si incrociano).
   - Vista generale: le categorie come palline, raggruppate per gruppi di argomenti. Si tocca una categoria per aprirla.
   - Vista di una categoria: gli argomenti come palline, divise per livello (dal più facile al più difficile).
     Toccando una pallina si evidenziano quelle collegate («prima» in azzurro, «dopo» in oro) e sotto compare
     una scheda con la descrizione, i collegamenti e il pulsante «Apri». */
import {SEZIONI,trovaSezione} from "./sezioni.js";
import {nomeLivello,pips} from "../../core/livelli.js";
import {studiato} from "./dati.js";

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const IT=(a,b)=>a.titolo.localeCompare(b.titolo,"it");

/* Gruppi della vista generale: servono a capire a colpo d'occhio dove andare. */
const GRUPPI=[
  {nome:"Per cominciare",d:"Regole, aperture e storia del gioco",sez:["fondamenti","aperture","storia"]},
  {nome:"Tattica e calcolo",d:"Vedere e calcolare le combinazioni",sez:["tattica","matti","calcolo"]},
  {nome:"Strategia",d:"Piani, pedoni, case e pezzi",sez:["piani","pedoni","case","pezzi","centro"]},
  {nome:"Attacco e finali",d:"Dall'attacco al Re fino al finale",sez:["attacco","finali"]},
  {nome:"Maestri e mente",d:"Le partite dei grandi e la gestione della partita",sez:["maestri","mente"]}
];

const palla=(emoji,nome,{sc,href,id,fatto,pct,sub,grande})=>{
  const tag=href?`a href="${href}"`:`button type="button" data-id="${id}"`,chiudi=href?"a":"button";
  return `<${tag} class="bk-b${grande?" big":""}${fatto?" done":""}" style="--sc:var(--c-${sc});--p:${pct||0}%">
    <span class="bk-bc"><i aria-hidden="true">${fatto?"✓":emoji}</i></span><span class="bk-bt">${esc(nome)}</span>${sub?`<small>${sub}</small>`:""}<em class="bk-btag"></em></${chiudi}>`;
};

export function disegnaMappa(box,D,{sezione=null,incorporata=false}={}){
  const s=sezione;
  if(!s){
    const per=Object.fromEntries(SEZIONI.map(x=>[x.id,x]));
    box.innerHTML=`<p class="bk-hint">Scegli una categoria. Dentro vedrai tutti gli argomenti, dal più facile al più difficile, e come si collegano tra loro.</p>
      ${GRUPPI.map(g=>`<section class="bk-grp"><h2>${esc(g.nome)}</h2><p class="muted">${esc(g.d)}</p><div class="bk-balls">${g.sez.map(id=>{
        const x=per[id],n=D.A.filter(a=>a.sez===id),f=n.filter(a=>studiato(a.id)).length;
        return palla(x.emoji,x.nome,{sc:x.c,href:"#biblioteca/mappa/"+id,grande:true,pct:Math.round(f/n.length*100),sub:`${n.length} argomenti${f?` · ${f} studiati`:""}`})}).join("")}</div></section>`).join("")}`;
    return ()=>{};
  }

  const A=D.A.filter(a=>a.sez===s.id),liv=[...new Set(A.map(a=>a.livello))].sort((a,b)=>a-b);
  box.innerHTML=`${incorporata?"":`<p><a class="btn bk-cmback" href="#biblioteca/mappa">← Tutte le categorie</a></p>`}
    <p class="bk-hint">Tocca una pallina: si illuminano gli argomenti che vengono <b class="pre">prima</b> e quelli che vengono <b class="post">dopo</b>. Per aprirla, premi «Apri».</p>
    ${liv.map(l=>{const g=A.filter(a=>a.livello===l).sort(IT);return `<section class="bk-lvl"><h3>${pips(l)} ${esc(nomeLivello(l))} <small>${g.length}</small></h3>
      <div class="bk-balls">${g.map(a=>palla(s.emoji,a.titolo,{sc:s.c,id:a.id,fatto:studiato(a.id)})).join("")}</div></section>`}).join("")}
    <div class="bk-sheet" hidden></div>`;
  const sheet=box.querySelector(".bk-sheet");
  let sel=null;
  const chip=x=>{const sx=trovaSezione(x.sez),qui=x.sez===s.id;
    return qui?`<button type="button" class="bk-chip" data-go="${x.id}" style="--sc:var(--c-${sx.c})">${esc(x.titolo)}</button>`
      :`<a class="bk-chip" href="#biblioteca/a/${x.id}" style="--sc:var(--c-${sx.c})">${sx.emoji} ${esc(x.titolo)}</a>`};
  const scegli=id=>{
    sel=id;const a=id&&D.per[id];
    box.classList.toggle("bk-has",!!a);
    box.querySelectorAll(".bk-b").forEach(b=>{const x=b.dataset.id,pre=!!a&&a.prerequisiti.includes(x),post=!!a&&a.dopo.includes(x);
      b.classList.toggle("sel",x===id);b.classList.toggle("pre",pre);b.classList.toggle("post",post);
      b.querySelector(".bk-btag").textContent=x===id?"scelto":pre?"prima":post?"dopo":""});
    if(!a){sheet.hidden=true;return}
    const prima=a.prerequisiti.map(x=>D.per[x]).filter(Boolean),dopo=a.dopo.map(x=>D.per[x]).filter(Boolean);
    sheet.hidden=false;
    sheet.innerHTML=`<div class="bk-sh1"><div><b>${esc(a.titolo)}</b><span class="bk-lv">${pips(a.livello)} ${esc(nomeLivello(a.livello))}</span></div><button type="button" class="bk-x" data-x aria-label="Chiudi">×</button></div>
      <p>${esc(a.descrizione)}</p>
      <div class="bk-rel"><div><span class="pre">Parte da</span>${prima.length?prima.map(chip).join(""):`<em class="muted">niente: si può cominciare da qui</em>`}</div>
       <div><span class="post">Porta a</span>${dopo.length?dopo.map(chip).join(""):`<em class="muted">è un punto d'arrivo</em>`}</div></div>
      <a class="btn pri bk-open" href="#biblioteca/a/${a.id}">Apri l'argomento</a>`;
    if(matchMedia("(max-width:900px)").matches)sheet.scrollIntoView({block:"nearest",behavior:"smooth"});
  };
  box.addEventListener("click",e=>{
    const b=e.target.closest(".bk-b[data-id]");if(b){scegli(sel===b.dataset.id?null:b.dataset.id);return}
    const c=e.target.closest("[data-go]");if(c){scegli(c.dataset.go);box.querySelector(`.bk-b[data-id="${c.dataset.go}"]`)?.scrollIntoView({block:"center",behavior:"smooth"});return}
    if(e.target.closest("[data-x]"))scegli(null);
  });
  return ()=>{};
}
