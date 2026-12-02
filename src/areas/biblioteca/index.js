/* Area «Biblioteca»: solo consultazione. Ogni argomento ha una pagina con spiegazione ed esempi.
   #biblioteca            panoramica: ricerca e sezioni
   #biblioteca/s/<sez>    una sezione
   #biblioteca/a/<id>     pagina di un argomento
   #biblioteca/salvati    argomenti salvati, visti e studiati
   #biblioteca/preferiti  le aperture preferite (linee da sapere a memoria); il ripasso è in #aperture/ripasso
   #biblioteca/partite/…  ultima sezione: le partite dei maestri (codice in ../partite/) */
import {iconaSezione} from "./icone.js";
import {blocchi} from "./testo.js";
import {svgPosizione} from "./mini.js";
import {moto} from "../../core/moto-icone.js";
import {store} from "../../core/store.js";
import {LENTE} from "../../core/icons.js";
import {nomeLivello,pips} from "../../core/livelli.js";
import {SEZIONI,trovaSezione} from "./sezioni.js";
import {carica,giaPronti,studiati,salvati,recenti,novitaViste,segnaNovitaViste} from "./dati.js";
import {paginaArgomento} from "./argomento.js";
import {scheda,animaSchede as anima_,esc} from "./schede.js";
import "./biblioteca.css";
import * as partite from "../partite/index.js";
import {montaPreferiti} from "../aperture/index.js";

let pulizia=[];
const pulisci=f=>pulizia.push(f);
const animaSchede=(r,D)=>anima_(r,D,pulisci);
export async function mount(el,ctx){
  const [pagina,id,dove]=(ctx.sub||"").split("/");
  /* le partite dei maestri: ultima sezione della Biblioteca */
  if(pagina==="partite"){conPartite=true;return partite.mount(el,{sub:(ctx.sub||"").split("/").slice(1).join("/")})}
  if(pagina==="partita")return location.replace("#biblioteca/partite/p/"+id);
  if(pagina==="mappa"||pagina==="argomenti")return location.replace(id?"#biblioteca/s/"+id:"#biblioteca");
  let D=giaPronti();
  if(!D)el.innerHTML=`<section class="bib"><p class="muted carica">Apro la biblioteca…</p></section>`;
  if(!D)try{D=await carica()}catch(e){el.innerHTML=`<section class="bib"><h1>Biblioteca</h1><p class="muted">Impossibile caricare la biblioteca. Controlla la connessione e riprova.</p></section>`;return}
  if(!el.isConnected)return;
  if(pagina==="a"&&D.per[id]&&trovaSezione(D.per[id].sez))return pulisci(await paginaArgomento(el,D.per[id],D,dove));
  if(pagina==="s"&&trovaSezione(id))return sezione(el,D,trovaSezione(id));
  if(pagina==="salvati")return miei(el,D);
  if(pagina==="preferiti")return preferiti(el,D);
  panoramica(el,D);
}
let conPartite=false;
export function unmount(){if(conPartite){conPartite=false;partite.unmount()}pulizia.forEach(f=>{try{f()}catch(e){}});pulizia=[]}

const fatti=(D,s)=>{const st=studiati();return D.A.filter(a=>a.sez===s.id&&st.includes(a.id)).length};
const perLivello=(x,y)=>x.livello-y.livello||x.titolo.localeCompare(y.titolo,"it");

/* ---------- Guscio: menu delle sezioni a sinistra (PC) o striscia scorrevole (telefono) ---------- */
function guscio(el,D,attivo,corpo,{striscia=true,indice=false}={}){
  try{sessionStorage.removeItem("biblioteca.da")}catch(e){}
  const voce=(href,em,nome,n,on,c)=>`<a href="${href}" class="${on?"on":""}" style="--sc:var(--c-${c||"oliva"})"${on?' aria-current="page"':""}><i aria-hidden="true"${moto(em)}>${em}</i><span>${esc(nome)}</span>${n!=null?`<small>${n}</small>`:""}</a>`;
  const side=`<nav class="bk-side" aria-label="Sezioni della biblioteca">
     ${voce("#biblioteca","🏠","Panoramica",null,attivo==="home")}
     ${voce("#biblioteca/salvati","🔖","I miei argomenti",salvati().length||null,attivo==="salvati")}
     ${voce("#biblioteca/preferiti","⭐","Aperture preferite",lineePreferite()||null,attivo==="preferiti")}
     <p class="bk-sg">Argomenti</p>
     ${SEZIONI.map(s=>voce("#biblioteca/s/"+s.id,s.emoji,s.nome,null,attivo===s.id,s.c)).join("")}
     <p class="bk-sg">Partite</p>
     ${voce("#biblioteca/partite","📜","Partite dei maestri",null,false,"oro")}
   </nav>`;
  const strip=striscia?`<nav class="bk-strip" aria-label="Sezioni">${[["#biblioteca","🏠","Panoramica","home"],...SEZIONI.map(s=>["#biblioteca/s/"+s.id,s.emoji,s.nome,s.id,s.c]),["#biblioteca/partite","📜","Partite","partite","oro"]]
     .map(([h,e,n,id,c])=>`<a href="${h}" class="${attivo===id?"on":""}" style="--sc:var(--c-${c||"oliva"})">${esc(n)}</a>`).join("")}</nav>`:"";
  el.innerHTML=`<section class="bib bk${indice?" bk-indice":""}">${indice?"":side}<div class="bk-main">${strip}${corpo}</div><div class="bk-pop" aria-hidden="true"></div></section>`;
  const on=el.querySelector(".bk-strip .on");if(on)on.scrollIntoView({inline:"center",block:"nearest"});
  return el.querySelector(".bk-main");
}

/* ---------- Panoramica: (sul telefono) il tasto della ricerca unica, «riprendi da qui» (solo l'ultimo argomento aperto) e le sezioni in riquadri grandi ---------- */
function panoramica(el,D){
  const st=studiati(),rec=recenti().map(id=>D.per[id]).filter(a=>a&&trovaSezione(a.sez)).slice(0,1);
  /* «Continua a leggere»: l'ultima voce aperta; chi non ha ancora letto nulla trova la voce consigliata per iniziare */
  const cont=rec[0]||D.per["percorso-valutazione-conversione"]||(D.nuove&&D.nuove[0])||D.A[0],sC=trovaSezione(cont.sez),diaC=(blocchi(cont.spiegazione||"").find(b=>b.t==="dia")||{}).x;
  const nSal=salvati().length,nPref=lineePreferite()||0;
  const riga=(h,t,d,ic="")=>`<a class="ix-r" href="${h}"><span class="ix-p" aria-hidden="true">${ic}</span><span class="ix-t">${esc(t)}</span><span class="ix-d">${esc(d)}</span></a>`;
  const main=guscio(el,D,"home",`
   <div class="ix-top">
   <header class="ix-testa"><h1>Biblioteca</h1>
    <button type="button" class="rc-apri ix-cerca">${LENTE}<span>Cerca o fai una domanda</span></button>
    ${st.length?`<p class="ix-conta">${st.length} argoment${st.length===1?"o":"i"} studiat${st.length===1?"o":"i"}</p>`:""}
   </header>
   <a class="ix-cont" href="#biblioteca/a/${cont.id}">
    <span class="ix-contb" aria-hidden="true">${diaC?svgPosizione(diaC.fen,null,diaC.lato):iconaSezione(sC?sC.id:"salvati")}</span>
    <span class="ix-contt"><small>${rec[0]?"Continua a leggere":"Inizia da qui"}${sC?" · "+esc(sC.nome):""}</small><b>${esc(cont.titolo)}</b>${cont.descrizione?`<em>${esc(cont.descrizione)}</em>`:""}</span>
   </a>
   </div>
   <div id="scaffali" class="ix">
    <h2 class="ix-h2" id="ix-consulta">Consulta</h2>
    <nav class="ix-lista" aria-labelledby="ix-consulta">
     ${SEZIONI.map(s=>riga("#biblioteca/s/"+s.id,s.nome,s.b,iconaSezione(s.id))).join("")}
     ${riga("#biblioteca/partite","Partite dei maestri","Dai romantici a oggi",iconaSezione("maestri"))}
     ${riga("#biblioteca/salvati","I miei argomenti",nSal?`${nSal} voc${nSal===1?"e salvata":"i salvate"}`:"Le voci che salvi",iconaSezione("salvati"))}
     ${riga("#biblioteca/preferiti","Aperture preferite",nPref?`${nPref} line${nPref===1?"a salvata":"e salvate"}`:"Le linee che salvi",iconaSezione("preferiti"))}
    </nav>
   </div>`,{striscia:false,indice:true});
  animaSchede(main,D);
}

/* Riquadro «Novità» in alto a destra: le ultime voci aggiunte, in piccolo; si chiude e torna solo con voci nuove. */
function novita(D){
  const viste=novitaViste(),v=(D.nuove||[]).filter(a=>!viste.includes(a.id));
  if(!v.length)return "";
  return `<aside class="bk-news" aria-label="Novità della biblioteca"><div class="bk-news-h"><b>Novità</b><button type="button" class="bk-news-x" aria-label="Segna le novità come viste" title="Segna come viste">×</button></div>
   <ul>${v.slice(0,3).map(a=>{const s=trovaSezione(a.sez);return `<li><a href="#biblioteca/a/${a.id}" title="${esc(a.titolo)}${s?" · "+esc(s.nome):""}"><span>${esc(a.titolo)}</span></a></li>`}).join("")}</ul>
   ${v.length>3?`<p class="bk-news-m">e altre ${v.length-3}</p>`:""}</aside>`;
}

/* ---------- Sezione ---------- */
function sezione(el,D,s){
  const v=D.A.filter(a=>a.sez===s.id).sort((x,y)=>x.num-y.num),liv=[...new Set(v.map(a=>a.livello))];
  const n=fatti(D,s);
  const main=guscio(el,D,s.id,`
   <header class="ahead bk-sec" style="--sc:var(--c-${s.c})"><i class="bk-ico" aria-hidden="true">${iconaSezione(s.id)}</i><div><h1>${esc(s.nome)}</h1><p>${esc(s.d)}</p>
    <div class="bk-meter"><span><b>${n}</b> di ${v.length} studiati</span><i style="--p:${Math.round(n/v.length*100)}%"></i></div></div></header>
   ${liv.length>1?`<div class="bk-bar"><div class="bk-chips" id="lv"><button data-l="t" class="on">Tutti</button>${liv.map(l=>`<button data-l="${l}">${nomeLivello(l)}</button>`).join("")}</div></div>`:""}
   <div id="vista"></div>`);
  main.style.setProperty("--sc",`var(--c-${s.c})`);
  let L="t";
  const disegna=()=>{const box=main.querySelector("#vista");
    box.innerHTML=`<div class="bk-grid">${v.filter(a=>L==="t"||a.livello===+L).map(a=>scheda(a,D,{grande:true})).join("")}</div>`;
    animaSchede(box,D)};
  main.querySelector("#lv")?.addEventListener("click",e=>{const b=e.target.closest("[data-l]");if(!b)return;L=b.dataset.l;main.querySelectorAll("#lv button").forEach(x=>x.classList.toggle("on",x===b));disegna()});
  disegna();
}

/* ---------- Aperture preferite: le linee salvate dalle voci sulle aperture o da Esplora, con il ripasso ---------- */
function lineePreferite(){try{return (store.get("aperture.repertorio",{linee:[]}).linee||[]).length}catch(e){return 0}}
function preferiti(el,D){
  const main=guscio(el,D,"preferiti",`<header class="ahead bk-sec" style="--sc:var(--c-acqua)"><i class="bk-ico" aria-hidden="true">${iconaSezione("preferiti")}</i><div><h1>Aperture preferite</h1>
    <p>Le linee da sapere a memoria, una mossa tua per posizione.</p></div></header>
   <div id="apPref"></div>`);
  pulisci(montaPreferiti(main.querySelector("#apPref")));
}

/* ---------- I miei argomenti ---------- */
function miei(el,D){
  const sal=salvati().map(id=>D.per[id]).filter(Boolean),st=studiati().map(id=>D.per[id]).filter(Boolean),rec=recenti().map(id=>D.per[id]).filter(Boolean);
  const blocco=(em,t,v,vuoto)=>`<h2 class="bk-rt">${t} <small>${v.length}</small></h2>${v.length?`<div class="bk-grid">${v.map(a=>scheda(a,D,{grande:true})).join("")}</div>`:`<p class="muted">${vuoto}</p>`}`;
  const main=guscio(el,D,"salvati",`<header class="ahead bk-sec" style="--sc:var(--c-oliva)"><i class="bk-ico" aria-hidden="true">${iconaSezione("salvati")}</i><div><h1>I miei argomenti</h1></div></header>
   ${blocco("🔖","Salvati per dopo",sal,"Nessuno, per ora.")}
   ${blocco("⏯️","Visti di recente",rec,"Nessuno, per ora.")}
   ${blocco("✓","Studiati",st,"Nessuno, per ora.")}`);
  animaSchede(main,D);
}

/* Chiamata all'avvio, quando l'app è ferma: legge gli argomenti, così la Biblioteca compare subito e tutta insieme */
export function prepara(){return carica().catch(()=>{})}
