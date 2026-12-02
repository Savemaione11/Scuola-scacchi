/* Partite dei maestri: l'ultima sezione della Biblioteca (la monta biblioteca/index.js).
   #biblioteca/partite              ricerca e le epoche in riquadri grandi
   #biblioteca/partite/<epoca>      le partite di un'epoca, con l'introduzione al periodo
   #biblioteca/partite/temi         partite modello per tema · /tema/<argomento>
   #biblioteca/partite/p/<id>       una partita da sfogliare, con commenti, «Perché questa mossa», «Indovina le mosse», analisi e «Gioca da qui»
   I vecchi indirizzi #partite/... portano qui (main.js). */
import {LENTE} from "../../core/icons.js";
import {Chess} from "chess.js";
import {Board} from "../../core/board.js";
import {Sound} from "../../core/sound.js";
import {it} from "../../core/notation.js";
import {creaSpiegatore,analizzaPartita,giocaPosizione} from "../gioca/api.js";
import {carica,trovaPartita,EPOCHE,epocaDi,trovaSezione,schedaPartita,animaSchede as anima_,esc} from "../biblioteca/api.js";
import "../biblioteca/biblioteca.css";
import {avviaIndovina,record} from "./indovina.js";
import {htmlArticolo,avviaArticolo} from "../biblioteca/argomento.js";
import {menu as tendina} from "../../core/menu.js";
import "./partite.css";
import {iconaSezione} from "../biblioteca/icone.js";
import {moto} from "../../core/moto-icone.js";

let pulizia=[];
const pulisci=f=>pulizia.push(f);
const animaSchede=(r,D)=>anima_(r,D,pulisci);
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const anni=e=>!e.da?`fino al ${e.a}`:e.a>3000?`dal ${e.da} a oggi`:`${e.da}–${e.a}`;
const dellEpoca=(D,e)=>D.partite.filter(p=>epocaDi(p.anno)?.id===e.id).sort((a,b)=>a.anno-b.anno);

export async function mount(el,ctx){
  const [pagina,id]=(ctx.sub||"").split("/");
  el.innerHTML=`<section class="bib"><p class="muted carica">Apro l'archivio delle partite…</p></section>`;
  let D;
  try{D=await carica()}catch(e){el.innerHTML=`<section class="bib"><h1>Partite</h1><p class="muted">Impossibile caricare le partite. Controlla la connessione e riprova.</p></section>`;return}
  if(!el.isConnected)return;
  if(pagina==="p"&&trovaPartita(id))return vediPartita(el,trovaPartita(id),D);
  if(pagina==="temi")return temi(el,D);
  if(pagina==="tema"&&D.per[id])return tema(el,D,D.per[id]);
  const e=EPOCHE.find(x=>x.id===pagina);
  if(e)return epoca(el,D,e);
  panoramica(el,D);
}
export function unmount(){pulizia.forEach(f=>{try{f()}catch(e){}});pulizia=[]}

/* ---------- Guscio: epoche a sinistra (PC) o striscia scorrevole (telefono) ---------- */
function guscio(el,D,attivo,corpo,{striscia=true}={}){
  try{sessionStorage.removeItem("biblioteca.da")}catch(e){}
  const voci=[["","📜","Tutte le epoche",D.partite.length],...EPOCHE.map(e=>[e.id,e.emoji,e.nome,dellEpoca(D,e).length]),["temi","🗂️","Per tema",temiConPartite(D).length]];
  el.innerHTML=`<section class="bib bk pt">
    <nav class="bk-side" aria-label="Epoche"><a href="#biblioteca" class="bk-su" style="--sc:var(--c-oliva)"><i aria-hidden="true"${moto("←")}>←</i><span>Biblioteca</span></a><p class="bk-sg">Partite dei maestri</p>${voci.map(([id,em,nome,n])=>`<a href="#biblioteca/partite${id?"/"+id:""}" class="${attivo===id?"on":""}" style="--sc:var(--c-oro)"${attivo===id?' aria-current="page"':""}><i aria-hidden="true"${moto(em)}>${em}</i><span>${esc(nome)}</span><small>${n}</small></a>`).join("")}</nav>
    <div class="bk-main">${striscia?`<nav class="bk-strip" aria-label="Epoche"><a href="#biblioteca" style="--sc:var(--c-oliva)">← Biblioteca</a>${voci.map(([id,em,nome])=>`<a href="#biblioteca/partite${id?"/"+id:""}" class="${attivo===id?"on":""}" style="--sc:var(--c-oro)">${esc(id?nome:"Tutte")}</a>`).join("")}</nav>`:""}${corpo}</div>
    <div class="bk-pop" aria-hidden="true"></div></section>`;
  const on=el.querySelector(".bk-strip .on");if(on)on.scrollIntoView({inline:"center",block:"nearest"});
  return el.querySelector(".bk-main");
}

/* ---------- Panoramica: ricerca + epoche ---------- */
function panoramica(el,D){
  const main=guscio(el,D,"",`
   <header class="ahead bk-sec" style="--sc:var(--c-oro)"><i class="bk-ico" aria-hidden="true">${iconaSezione("maestri")}</i><div><h1>Partite dei maestri</h1><p>Le partite più belle, dai romantici a oggi, per epoca e per tema.</p></div></header>
   <header class="bk-hero pt-cerca"><label class="bk-search">${LENTE}<input id="q" type="search" placeholder="Cerca un giocatore, un luogo o un anno" autocomplete="off"></label></header>
   <div id="ris"></div>
   <div class="bk-tiles big" id="epoche">${EPOCHE.map(e=>{const a=D.per[e.arg],n=dellEpoca(D,e).length;
     return `<a href="#biblioteca/partite/${e.id}" style="--sc:var(--c-oro)"><b>${esc(e.nome)} <em class="pt-anni">${anni(e)}</em></b><span>${esc(a?a.descrizione:"")}</span><small>${n} ${n===1?"partita":"partite"}</small></a>`}).join("")}</div>`);
  const q=main.querySelector("#q"),ris=main.querySelector("#ris"),ep=main.querySelector("#epoche");
  q.addEventListener("input",()=>{const t=norm(q.value.trim());
    if(t.length<2){ris.innerHTML="";ep.hidden=false;return}
    const v=D.partite.filter(p=>norm(`${p.titolo} ${p.bianco} ${p.nero} ${p.luogo} ${p.anno}`).includes(t)).sort((a,b)=>a.anno-b.anno);
    ep.hidden=true;
    ris.innerHTML=v.length?`<h2 class="bk-rt">Partite <small>${v.length}</small></h2><div class="bk-grid">${v.map(schedaPartita).join("")}</div>`:`<p class="muted">Nessuna partita per «${esc(q.value)}».</p>`;
    animaSchede(ris,D)});
}

/* ---------- Per tema: le partite modello raggruppate per argomento di strategia o di finale ---------- */
const diTema=(D,a)=>D.partite.filter(p=>p.argomento===a.id).sort((x,y)=>x.livello-y.livello||x.anno-y.anno);
function temiConPartite(D){
  const ids=[...new Set(D.partite.map(p=>p.argomento).filter(Boolean))];
  return ids.map(id=>D.per[id]).filter(a=>a&&!/^storia-/.test(a.id));
}
function temi(el,D){
  const tutti=temiConPartite(D).sort((a,b)=>a.livello-b.livello||a.titolo.localeCompare(b.titolo,"it"));
  const gruppi={};tutti.forEach(a=>{(gruppi[a.filone||"Altro"]=gruppi[a.filone||"Altro"]||[]).push(a)});
  const ordine=["Strategia","Finali","Calcolo","Tattica","Aperture"].filter(g=>gruppi[g]).concat(Object.keys(gruppi).filter(g=>!["Strategia","Finali","Calcolo","Tattica","Aperture"].includes(g)));
  const main=guscio(el,D,"temi",`
   <header class="ahead bk-sec" style="--sc:var(--c-oro)"><i class="bk-ico" aria-hidden="true">${iconaSezione("maestri")}</i><div><h1>Partite per tema</h1><p>Partite modello, antiche e moderne, scelte per mostrare un'idea. Aprine una e prova a indovinare le mosse.</p></div></header>
   <header class="bk-hero pt-cerca"><label class="bk-search">${LENTE}<input id="q" type="search" placeholder="Cerca un tema, per esempio «pedone isolato»" autocomplete="off"></label></header>
   <div id="elenco">${ordine.map(g=>`<h2 class="bk-rt">${esc(g)} <small>${gruppi[g].length}</small></h2><div class="bk-tiles big" data-g>${gruppi[g].map(a=>{const n=diTema(D,a).length;
     return `<a href="#biblioteca/partite/tema/${a.id}" style="--sc:var(--c-oro)" data-t="${esc(norm(a.titolo))}"><i class="pt-ti" aria-hidden="true">${iconaSezione(a.sez)}</i><b>${esc(a.titolo)}</b><span>${esc((a.descrizione||"").split(/(?<=\.)\s/)[0])}</span><small>${n} ${n===1?"partita":"partite"}</small></a>`}).join("")}</div>`).join("")}</div>`,{striscia:true});
  const q=main.querySelector("#q");
  q.addEventListener("input",()=>{const t=norm(q.value.trim());
    main.querySelectorAll("[data-t]").forEach(a=>{a.hidden=!!t&&!a.dataset.t.includes(t)});
    main.querySelectorAll("[data-g]").forEach(g=>{const h=g.previousElementSibling;const v=[...g.children].some(c=>!c.hidden);g.hidden=!v;if(h)h.hidden=!v})});
}
function tema(el,D,a){
  const v=diTema(D,a);
  const main=guscio(el,D,"temi",`
   <header class="ahead bk-sec" style="--sc:var(--c-oro)"><i class="bk-ico" aria-hidden="true">${iconaSezione(a.sez)}</i><div><h1>${esc(a.titolo)}</h1><p>${esc(a.descrizione||"")}</p></div></header>
   ${a.sez&&D.A.includes(a)?`<p><a href="#biblioteca/a/${a.id}">Leggi l'argomento nella Biblioteca</a></p>`:""}
   <div class="bk-grid">${v.map(schedaPartita).join("")}</div>`);
  animaSchede(main,D);
}

/* ---------- Un'epoca: introduzione al periodo e partite ---------- */
function epoca(el,D,e){
  const a=D.per[e.arg],v=dellEpoca(D,e);
  const testo=String(a?.spiegazione||"").trim();
  const main=guscio(el,D,e.id,`
   <header class="ahead bk-sec" style="--sc:var(--c-oro)"><i class="bk-ico" aria-hidden="true">${iconaSezione("maestri")}</i><div><h1>${esc(e.nome)}</h1><p>${esc(a?a.descrizione:"")} <span class="pt-anni">${anni(e)}</span></p></div></header>
   ${testo?`<details class="info pt-periodo" style="--sc:var(--c-oro)"><summary>Il periodo e le sue idee</summary><div class="bk-read">${htmlArticolo(testo)}</div></details>`:""}
   ${v.length?`<div class="bk-grid">${v.map(schedaPartita).join("")}</div>`:`<p class="muted">Nessuna partita di quest'epoca nell'archivio.</p>`}`);
  animaSchede(main,D);
  const per=main.querySelector(".pt-periodo");if(per)pulisci(avviaArticolo(per,testo));
}

/* ---------- Una partita ---------- */
function vediPartita(el,p,D){
  const g=new Chess(),fens=[g.fen()],sans=[],ucis=[],cattura=[];
  for(const m of p.mosse.split(" ")){const r=g.move(m);if(!r)break;sans.push(r.san);ucis.push(r.from+r.to+(r.promotion||""));cattura.push(!!r.captured);fens.push(g.fen())}
  const pgn=`[White "${p.bianco}"]\n[Black "${p.nero}"]\n[Site "${p.luogo}"]\n[Date "${p.anno}.??.??"]\n\n${p.mosse} *`;
  const e=epocaDi(p.anno);
  /* arrivando da un argomento della Biblioteca, «indietro» riporta lì */
  let da=null;try{da=sessionStorage.getItem("biblioteca.da")}catch(x){}
  const indietro=da&&D.per[da]?{h:"#biblioteca/a/"+da,t:D.per[da].titolo}:e?{h:"#biblioteca/partite/"+e.id,t:e.nome}:{h:"#biblioteca/partite",t:"Partite"};
  const note=p.note||{};
  let pos=0;
  el.innerHTML=`<section class="bib game">
   <nav class="bk-crumb pt-crumb"><a href="#biblioteca">Biblioteca</a><span aria-hidden="true">›</span>${indietro.h.startsWith("#biblioteca/a/")?"":`<a href="#biblioteca/partite">Partite dei maestri</a><span aria-hidden="true">›</span>`}<a href="${indietro.h}">${esc(indietro.t)}</a></nav>
   <div class="lesson">
    <div><div class="boardbox" id="bb"></div>
     <div class="underboard"><span id="turno" class="turn"></span>
      <span class="ctrl"><button class="btn" id="ini" aria-label="Inizio">&#8676;</button><button class="btn" id="ind" aria-label="Mossa precedente">&larr;</button><button class="btn" id="avanti" aria-label="Mossa successiva">&rarr;</button><button class="btn" id="fine" aria-label="Fine">&#8677;</button></span></div></div>
    <div class="sidecol">
     <div class="panel"><span class="kind">${p.anno}</span><h2>${esc(p.titolo)}</h2>
      <p class="muted" style="margin:0 0 6px">${p.titolo===`${p.bianco} – ${p.nero}`?"":`${esc(p.bianco)} – ${esc(p.nero)} · `}${esc(p.luogo)}, ${p.anno}</p>
      <p>${esc(p.intro||"")}</p>
      <div id="vista"><div class="moves" id="mv" role="group" aria-label="Mosse"></div>
      <div class="comment" id="cm" aria-live="polite"></div>
      <div class="actions"><button class="btn why" id="perche" disabled aria-label="Perché questa mossa?"><b>?</b> Perché questa mossa</button>
       <button class="btn pri" id="indovina">Indovina le mosse${record(p.id)?` · ${record(p.id).pt}/${record(p.id).max}`:""}</button>
       ${tendina("Altro",'<button type="button" id="analizza">Analizza la partita</button><button type="button" id="gioca">Gioca da qui</button>',"dx")}</div>
      <div class="whybox" id="box"></div></div><div id="indov" hidden></div>
     </div></div></div></section>`;
  const $=s=>el.querySelector(s);
  const board=new Board($("#bb"),{fen:fens[0],onRender:b=>{const t=b.game.turn();$("#turno").innerHTML=`<i style="background:${t==="w"?"#fbfaf6":"#1b1d1c"}"></i>Muove il ${t==="w"?"Bianco":"Nero"}`}});
  const sp=creaSpiegatore();pulisci(()=>sp.chiudi());
  sp.collega($("#perche"),$("#box"),()=>pos>0?{fen:fens[pos-1],uci:ucis[pos-1]}:null);
  function disegna(suono){
    board.game=new Chess(fens[pos]);board.last=pos?[ucis[pos-1].slice(0,2),ucis[pos-1].slice(2,4)]:null;board.arrows=[];board.hl=[];board.render();
    if(suono&&pos)Sound.play(cattura[pos-1]?"capture":"move");
    let h="";sans.forEach((s,i)=>{if(i%2===0)h+=`<span class="n">${i/2+1}.</span>`;h+=`<button class="${i+1===pos?"on":""}" data-p="${i+1}">${it(s)}${note[i+1]?" ★":""}</button>`});
    $("#mv").innerHTML=h;$("#mv").querySelectorAll("button").forEach(b=>b.onclick=()=>{pos=+b.dataset.p;disegna(true)});
    const on=$("#mv .on");if(on)on.scrollIntoView({block:"nearest"});
    $("#cm").textContent=pos?(note[pos]||""):"Premi → o la freccia della tastiera per avanzare. Le mosse con ★ hanno un commento.";
    $("#cm").hidden=pos>0&&!note[pos];
    $("#perche").disabled=pos===0;$("#box").innerHTML="";
    $("#avanti").disabled=pos>=sans.length;$("#ind").disabled=pos===0;
  }
  $("#ini").onclick=()=>{pos=0;disegna()};$("#ind").onclick=()=>{pos=Math.max(0,pos-1);disegna()};
  $("#avanti").onclick=()=>{pos=Math.min(sans.length,pos+1);disegna(true)};$("#fine").onclick=()=>{pos=sans.length;disegna()};
  let esci=null,ind=false;
  const nav=on=>{ind=on;["#ini","#ind","#avanti","#fine"].forEach(x=>{$(x).disabled=on});$("#vista").hidden=on;$("#indov").hidden=!on;[...$("#vista").parentElement.children].forEach(c=>{if(c.id!=="vista"&&c.id!=="indov")c.hidden=on});if(!on)disegna()};
  $("#indovina").onclick=()=>{
    nav(true);
    esci=avviaIndovina({p,board,panel:$("#indov"),fens,sans,ucis,note,fine:()=>{esci=null;nav(false)}});
    pulisci(()=>{if(esci)esci()});
  };
  $("#analizza").onclick=()=>analizzaPartita(pgn);
  $("#gioca").onclick=()=>giocaPosizione(fens[pos]);
  const tasti=ev=>{if(ind||/INPUT|TEXTAREA/.test(document.activeElement?.tagName))return;
    if(ev.key==="ArrowRight"){pos=Math.min(sans.length,pos+1);disegna(true);ev.preventDefault()}
    else if(ev.key==="ArrowLeft"){pos=Math.max(0,pos-1);disegna();ev.preventDefault()}};
  document.addEventListener("keydown",tasti);pulisci(()=>document.removeEventListener("keydown",tasti));
  disegna();
}
