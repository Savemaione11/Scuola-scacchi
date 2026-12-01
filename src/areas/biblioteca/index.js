/* Area «Biblioteca»: solo consultazione. Ogni argomento ha una pagina con spiegazione ed esempi.
   #biblioteca            panoramica: ricerca e sezioni
   #biblioteca/s/<sez>    una sezione
   #biblioteca/a/<id>     pagina di un argomento
   #biblioteca/salvati    argomenti salvati, visti e studiati
   #biblioteca/partite/…  ultima sezione: le partite dei maestri (codice in ../partite/) */
import {iconaSezione} from "./icone.js";
import {LENTE} from "../../core/icons.js";
import {nomeLivello,pips} from "../../core/livelli.js";
import {SEZIONI,trovaSezione} from "./sezioni.js";
import {carica,studiati,salvati,recenti,novitaViste,segnaNovitaViste} from "./dati.js";
import {paginaArgomento} from "./argomento.js";
import {blocchi} from "./testo.js";
import {cercaTutto,rispostaBreve} from "./cerca.js";
import {svgPosizione} from "./mini.js";
import {scheda,animaSchede as anima_,esc} from "./schede.js";
import "./biblioteca.css";
import * as partite from "../partite/index.js";

let pulizia=[];
const pulisci=f=>pulizia.push(f);
const animaSchede=(r,D)=>anima_(r,D,pulisci);
export async function mount(el,ctx){
  const [pagina,id,dove]=(ctx.sub||"").split("/");
  /* le partite dei maestri: ultima sezione della Biblioteca */
  if(pagina==="partite"){conPartite=true;return partite.mount(el,{sub:(ctx.sub||"").split("/").slice(1).join("/")})}
  if(pagina==="partita")return location.replace("#biblioteca/partite/p/"+id);
  if(pagina==="mappa"||pagina==="argomenti")return location.replace(id?"#biblioteca/s/"+id:"#biblioteca");
  el.innerHTML=`<section class="bib"><p class="muted carica">Apro la biblioteca…</p></section>`;
  let D;
  try{D=await carica()}catch(e){el.innerHTML=`<section class="bib"><h1>Biblioteca</h1><p class="muted">Impossibile caricare la biblioteca. Controlla la connessione e riprova.</p></section>`;return}
  if(!el.isConnected)return;
  if(pagina==="a"&&D.per[id]&&trovaSezione(D.per[id].sez))return pulisci(await paginaArgomento(el,D.per[id],D,dove));
  if(pagina==="s"&&trovaSezione(id))return sezione(el,D,trovaSezione(id));
  if(pagina==="salvati")return miei(el,D);
  panoramica(el,D);
}
let conPartite=false;
export function unmount(){if(conPartite){conPartite=false;partite.unmount()}pulizia.forEach(f=>{try{f()}catch(e){}});pulizia=[]}

const conta=(D,s)=>D.A.filter(a=>a.sez===s.id).length;
const fatti=(D,s)=>{const st=studiati();return D.A.filter(a=>a.sez===s.id&&st.includes(a.id)).length};
const perLivello=(x,y)=>x.livello-y.livello||x.titolo.localeCompare(y.titolo,"it");

/* ---------- Guscio: menu delle sezioni a sinistra (PC) o striscia scorrevole (telefono) ---------- */
function guscio(el,D,attivo,corpo,{striscia=true,indice=false}={}){
  try{sessionStorage.removeItem("biblioteca.da")}catch(e){}
  const voce=(href,em,nome,n,on,c)=>`<a href="${href}" class="${on?"on":""}" style="--sc:var(--c-${c||"oliva"})"${on?' aria-current="page"':""}><i aria-hidden="true">${em}</i><span>${esc(nome)}</span>${n!=null?`<small>${n}</small>`:""}</a>`;
  const side=`<nav class="bk-side" aria-label="Sezioni della biblioteca">
     ${voce("#biblioteca","🏠","Panoramica",null,attivo==="home")}
     ${voce("#biblioteca/salvati","🔖","I miei argomenti",salvati().length||null,attivo==="salvati")}
     <p class="bk-sg">Argomenti</p>
     ${SEZIONI.map(s=>voce("#biblioteca/s/"+s.id,s.emoji,s.nome,conta(D,s),attivo===s.id,s.c)).join("")}
     <p class="bk-sg">Partite</p>
     ${voce("#biblioteca/partite","📜","Partite dei maestri",D.partite.length,false,"oro")}
   </nav>`;
  const strip=striscia?`<nav class="bk-strip" aria-label="Sezioni">${[["#biblioteca","🏠","Panoramica","home"],...SEZIONI.map(s=>["#biblioteca/s/"+s.id,s.emoji,s.nome,s.id,s.c]),["#biblioteca/partite","📜","Partite","partite","oro"]]
     .map(([h,e,n,id,c])=>`<a href="${h}" class="${attivo===id?"on":""}" style="--sc:var(--c-${c||"oliva"})">${esc(n)}</a>`).join("")}</nav>`:"";
  el.innerHTML=`<section class="bib bk${indice?" bk-indice":""}">${indice?"":side}<div class="bk-main">${strip}${corpo}</div><div class="bk-pop" aria-hidden="true"></div></section>`;
  const on=el.querySelector(".bk-strip .on");if(on)on.scrollIntoView({inline:"center",block:"nearest"});
  return el.querySelector(".bk-main");
}

/* ---------- Panoramica: ricerca, «riprendi da qui» (solo l'ultimo argomento aperto) e le sezioni in riquadri grandi ---------- */
function panoramica(el,D){
  const st=studiati(),rec=recenti().map(id=>D.per[id]).filter(a=>a&&trovaSezione(a.sez)).slice(0,1);
  const ev=D.per["percorso-valutazione-conversione"]||(D.nuove&&D.nuove[0])||D.A[0],sE=trovaSezione(ev.sez),diaE=(blocchi(ev.spiegazione).find(b=>b.t==="dia")||{}).x;
  const riga=(h,t,d,n,x="",ic="")=>`<a class="ix-r" href="${h}"><span class="ix-p" aria-hidden="true">${ic}</span><span class="ix-t">${esc(t)}</span><span class="ix-d">${esc(d)}</span><span class="ix-n">${n}${x}</span></a>`;
  const main=guscio(el,D,"home",`
   <header class="ix-testa"><h1>Biblioteca</h1>
    <label class="bk-search">${LENTE}<input id="q" type="search" placeholder="Cerca: inchiodatura, Lucena, pedone isolato" autocomplete="off" aria-label="Cerca nella biblioteca"></label>
    <p class="ix-conta">${D.A.length} argomenti in ${SEZIONI.length} sezioni, più ${D.partite.length} partite dei maestri${st.length?` · ${st.length} studiati`:""}</p>
   </header>
   <nav class="ix-rapidi" aria-label="Scorciatoie"><a href="#biblioteca/partite">${iconaSezione("maestri")}<span>Partite dei maestri</span></a><a href="#biblioteca/salvati">${iconaSezione("salvati")}<span>I miei argomenti</span></a></nav>
   <div id="ris" aria-live="polite"></div>
   <div id="scaffali" class="ix">
    <a class="ix-ev" href="#biblioteca/a/${ev.id}">
     ${diaE?`<div class="ix-evb" aria-hidden="true">${svgPosizione(diaE.fen,null,diaE.lato)}</div>`:""}
     <div class="ix-evt"><p class="ix-k">In evidenza${sE?" · "+esc(sE.nome):""}</p><h2>${esc(ev.titolo)}</h2><p>${esc(ev.descrizione)}</p><span class="ix-vai">Leggi la voce</span></div>
    </a>
    <nav class="ix-lista" aria-label="Sezioni">
     ${SEZIONI.map(s=>{const n=conta(D,s),f=fatti(D,s);return riga("#biblioteca/s/"+s.id,s.nome,s.d,n,f?` <small>${f} studiati</small>`:"",iconaSezione(s.id))}).join("")}
     ${riga("#biblioteca/partite","Partite dei maestri","Le partite più belle, dai romantici a oggi, per epoca e per tema; puoi anche indovinare le mosse.",D.partite.length," <small>partite</small>",iconaSezione("maestri"))}
     ${riga("#biblioteca/salvati","I miei argomenti","Quelli salvati, visti di recente e studiati.",salvati().length||"","",iconaSezione("salvati"))}
    </nav>
   </div>`,{striscia:false,indice:true});
  animaSchede(main,D);
  const q=main.querySelector("#q"),ris=main.querySelector("#ris"),sc=main.querySelector("#scaffali");
  /* voci, passaggi e partite insieme; la ricerca resta quando torni indietro */
  const ultima=()=>{try{return sessionStorage.getItem("biblioteca.q")||""}catch(e){return ""}};
  const cerca=()=>{const v=q.value.trim();try{sessionStorage.setItem("biblioteca.q",v)}catch(e){}
    if(v.length<2){ris.innerHTML="";sc.hidden=false;return}
    const R=cercaTutto(D,v);sc.hidden=true;
    if(!R.voci.length&&!R.partite.length){ris.innerHTML=`<p class="muted">Niente per «${esc(v)}». Prova con meno parole o con un nome: Lucena, inchiodatura, Carlsbad.</p>`;return}
    const passi=R.passi.slice(1,7),rb=rispostaBreve(R);
    ris.innerHTML=`${rb?`<section class="ix-risp"><p class="ix-k">Risposta breve</p><p class="ix-rt">${esc(rb.testo)}</p>
        <a class="ix-vai" href="#biblioteca/a/${rb.da.a.id}${rb.da.id?"/"+rb.da.id:""}">Da «${esc(rb.da.a.titolo)}»${rb.da.titolo?` › ${esc(rb.da.titolo)}`:""}: ${rb.da.id?"leggi il passaggio":"leggi la voce"}</a></section>`:""}
      ${R.voci.length?`<h2 class="bk-rt">Voci utili</h2><div class="ix-passi">${R.voci.slice(0,5).map(a=>`<a class="ix-passo" href="#biblioteca/a/${a.id}"><b>${esc(a.titolo)}</b><small>${esc(a.descrizione)}</small></a>`).join("")}</div>`:""}
      ${passi.length?`<h2 class="bk-rt">Altri passaggi</h2><div class="ix-passi">${passi.map(x=>`<a class="ix-passo" href="#biblioteca/a/${x.a.id}/${x.id}"><b>${esc(x.a.titolo)} <span aria-hidden="true">›</span> ${esc(x.titolo)}</b><small>${esc(x.riga)}</small></a>`).join("")}</div>`:""}
      ${R.voci.length>5?`<details class="info ix-tutte"><summary>Tutte le voci (${R.voci.length})</summary><div class="bk-grid">${R.voci.slice(5,40).map(x=>scheda(x,D)).join("")}</div></details>`:""}
      ${R.partite.length?`<h2 class="bk-rt">Partite <small>${R.partite.length}</small></h2><div class="ix-passi">${R.partite.slice(0,8).map(p=>`<a class="ix-passo" href="#biblioteca/partite/p/${p.id}"><b>${esc(p.titolo)}</b><small>${esc(p.bianco)} – ${esc(p.nero)} · ${esc(p.luogo)}, ${p.anno}</small></a>`).join("")}${R.partite.length>8?`<a class="ix-passo tutte" href="#biblioteca/partite"><b>Tutte le partite dei maestri</b></a>`:""}</div>`:""}`;
    animaSchede(ris,D)};
  q.addEventListener("input",cerca);
  const u=ultima();if(u){q.value=u;cerca()}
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

/* ---------- I miei argomenti ---------- */
function miei(el,D){
  const sal=salvati().map(id=>D.per[id]).filter(Boolean),st=studiati().map(id=>D.per[id]).filter(Boolean),rec=recenti().map(id=>D.per[id]).filter(Boolean);
  const blocco=(em,t,v,vuoto)=>`<h2 class="bk-rt">${t} <small>${v.length}</small></h2>${v.length?`<div class="bk-grid">${v.map(a=>scheda(a,D,{grande:true})).join("")}</div>`:`<p class="muted">${vuoto}</p>`}`;
  const main=guscio(el,D,"salvati",`<header class="ahead bk-sec" style="--sc:var(--c-oliva)"><i class="bk-ico" aria-hidden="true">${iconaSezione("salvati")}</i><div><h1>I miei argomenti</h1></div></header>
   ${blocco("🔖","Salvati per dopo",sal,"Nessun argomento salvato. Dentro ogni argomento c'è il pulsante «Salva».")}
   ${blocco("⏯️","Visti di recente",rec,"Non hai ancora aperto nessun argomento.")}
   ${blocco("✓","Studiati",st,"Quando finisci un argomento, segnalo come studiato: lo ritrovi qui.")}`);
  animaSchede(main,D);
}
