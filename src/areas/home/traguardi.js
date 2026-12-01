/* Traguardi della pagina Oggi: piccoli premi per lezioni fatte, capitoli chiusi e giorni di fila.
   Si calcolano dai progressi che già esistono; in archivio resta solo quali sono stati festeggiati,
   così un traguardo raggiunto non si perde se la serie di giorni si interrompe. */
import {store} from "../../core/store.js";

const ELENCO=[
  {id:"lez1",e:"🎓",t:"Prima lezione",k:"lezioni",n:1},
  {id:"gio3",e:"🔥",t:"Tre giorni di fila",k:"giorni",n:3},
  {id:"lez5",e:"📘",t:"Cinque lezioni",k:"lezioni",n:5},
  {id:"cap1",e:"🏅",t:"Primo capitolo finito",k:"capitoli",n:1},
  {id:"gio7",e:"📅",t:"Una settimana di fila",k:"giorni",n:7},
  {id:"lez10",e:"📚",t:"Dieci lezioni",k:"lezioni",n:10},
  {id:"cap3",e:"🥉",t:"Tre capitoli finiti",k:"capitoli",n:3},
  {id:"gio14",e:"⚡",t:"Due settimane di fila",k:"giorni",n:14},
  {id:"lez25",e:"🧭",t:"Venticinque lezioni",k:"lezioni",n:25},
  {id:"gio30",e:"🌟",t:"Un mese di fila",k:"giorni",n:30},
  {id:"cap7",e:"🥈",t:"Metà dei capitoli",k:"capitoli",n:7},
  {id:"lez50",e:"🏰",t:"Cinquanta lezioni",k:"lezioni",n:50},
  {id:"gio100",e:"💎",t:"Cento giorni di fila",k:"giorni",n:100},
  {id:"cap14",e:"👑",t:"Tutto il percorso",k:"capitoli",n:14}
];
const UNITA={lezioni:["lezione","lezioni"],giorni:["giorno","giorni"],capitoli:["capitolo","capitoli"]};

/* valori: {lezioni, giorni, capitoli} → {presi:[...], nuovi:[...], prossimo:{...,v}} */
export function traguardi(valori){
  const salvati=store.get("scuola.traguardi",{});
  const presi=[],nuovi=[];
  for(const t of ELENCO){
    if(salvati[t.id])presi.push(t);
    else if(valori[t.k]>=t.n){presi.push(t);nuovi.push(t);salvati[t.id]=new Date().toISOString().slice(0,10)}
  }
  if(nuovi.length)store.set("scuola.traguardi",salvati);
  /* il prossimo traguardo di ogni tipo (lezioni, giorni, capitoli), nell'ordine dell'elenco */
  const prossimi=["lezioni","giorni","capitoli"].map(k=>ELENCO.find(t=>t.k===k&&!presi.includes(t))).filter(Boolean)
    .sort((a,b)=>ELENCO.indexOf(a)-ELENCO.indexOf(b)).map(p=>({...p,v:Math.min(valori[p.k]||0,p.n)}));
  return {presi,nuovi,prossimo:prossimi[0]||null,prossimi};
}

export function vetrina({presi,prossimi=[]}){
  const medaglie=presi.slice(-6).map(t=>`<span class="hm-med" title="${t.t}" aria-label="${t.t}">${t.e}</span>`).join("");
  /* su telefono si vede solo il primo (home.css), su PC tutti e tre riempiono la scheda */
  const pr=prossimi.map(p=>`<div class="hm-pross"><span class="hm-med muto" aria-hidden="true">${p.e}</span>
     <span class="hm-pt"><span><b>${p.t}</b> <span class="muted">${p.v}/${p.n} ${UNITA[p.k][p.n===1?0:1]}</span></span>
     <span class="bar"><i style="width:${p.v/p.n*100}%"></i></span></span></div>`).join("");
  return `<div class="hm-trag"><h2>Traguardi${presi.length?` <span class="muted">${presi.length}/${ELENCO.length}</span>`:""}</h2>
    ${medaglie?`<div class="hm-meds">${medaglie}</div>`:""}${pr}</div>`;
}

/* Un traguardo appena raggiunto si festeggia una volta, con una medaglia che compare e svanisce. */
export function festeggia(el,{nuovi}){
  if(!nuovi.length)return;
  const t=nuovi[nuovi.length-1];
  const d=document.createElement("div");
  d.className="hm-festa";d.setAttribute("role","status");
  d.innerHTML=`<div class="hm-festa-box"><span class="hm-festa-e" aria-hidden="true">${t.e}</span><span class="muted">Nuovo traguardo</span><b>${t.t}</b>${nuovi.length>1?`<span class="muted">e altri ${nuovi.length-1}</span>`:""}</div>`;
  const via=()=>{d.classList.add("via");setTimeout(()=>d.remove(),300)};
  d.addEventListener("click",via);
  el.appendChild(d);
  setTimeout(via,3800);
}
