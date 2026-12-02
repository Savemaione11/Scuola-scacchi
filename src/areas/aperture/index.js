/* Area «Aperture» dell'Allenamento: solo Esplora (albero completo del catalogo) e il ripasso delle linee preferite.
   Le spiegazioni delle aperture stanno nelle voci della Biblioteca; l'elenco dei preferiti in #biblioteca/preferiti
   (montaPreferiti). I vecchi indirizzi #aperture/scheda/<id> e #aperture/preferiti portano lì. */
import {Chess} from "chess.js";
import {Board} from "../../core/board.js";
import {store} from "../../core/store.js";
import {it} from "../../core/notation.js";
import "./aperture.css";
import {caricaCatalogo,nomePosizione,seguiti,ideaPer,schedaPer,ECO,cerca,famiglie,nodo} from "./catalogo.js";
import {menu} from "./menu.js";
import {scelta,impostaScelta} from "../../core/menu.js";
import * as R from "./repertorio.js";
import * as S from "./srs.js";
import {giocaPosizione,Motore} from "../gioca/api.js";

const BASE=import.meta.env.BASE_URL;
let el=null,timers=[],keyH=null,schedeCache=null,motore=null;
const later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const epdDi=g=>g.fen().split(" ").slice(0,4).join(" ");
const KC="aperture.carte",KD="aperture.deviazioni";
/* Stockfish per giudicare le risposte alle deviazioni (si avvia al primo uso, si chiude uscendo dall'area). */
const punti=l=>l.matto!=null?(l.matto>0?10000-l.matto:-10000-l.matto):l.cp;
const prova=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
function analizzaDev(fen){
  if(!motore)motore=new Motore();
  return prova(motore.analizza(fen,{depth:12,multipv:4}),20000).catch(()=>null);
}
/* perdita in centesimi di pedone della mossa dell'utente rispetto alla migliore; null se il motore non risponde */
async function giudicaDev(fen,uci,a){
  try{
    if(!a||!a.linee.length||!motore)return null;
    const best=a.linee[0],mia=a.linee.find(x=>x.mosse[0]===uci);
    if(mia)return {loss:punti(best)-punti(mia),best:best.mosse[0]};
    const g=new Chess(fen);g.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]});
    const r2=await prova(motore.analizza(g.fen(),{depth:12}),20000);
    if(!r2||!r2.linee.length)return null;
    return {loss:punti(best)+punti(r2.linee[0]),best:best.mosse[0]};
  }catch(e){return null}
}

/** «1.e4 e5 2.Cf3» in notazione italiana */
function testoMosse(mosse,da=0){
  return mosse.map((s,i)=>{const p=da+i;return (p%2===0?`${p/2+1}.`:(i===0?`${(p+1)/2}...`:""))+it(s)}).join(" ");
}
function replay(mosse,n=mosse.length){
  const g=new Chess();let last=null;
  for(let i=0;i<n;i++){const m=g.move(mosse[i]);last=[m.from,m.to]}
  return {g,last};
}
async function schede(){
  if(!schedeCache)schedeCache=await fetch(BASE+"dati/aperture/schede.json").then(r=>r.json());
  return schedeCache;
}

const AIUTO={
  esplora:"Muovi i pezzi sulla scacchiera o tocca una continuazione: il nome dell'apertura si aggiorna da solo e, lungo la linea principale, ogni mossa ha la sua spiegazione. Con la ricerca vai dritto a una variante. Dal pulsante «Aggiungi ai preferiti» salvi la linea: la ritrovi in Biblioteca › Aperture preferite.",
  ripasso:"Rigiochi le tue linee mossa per mossa: l'avversario risponde da solo, tu trovi la mossa dei preferiti. Ogni tanto l'avversario esce dalla tua linea con un'altra mossa nota: allora la risposta la trovi tu e Stockfish la giudica (e puoi aggiungerla ai preferiti). Le mosse che sai tornano sempre più di rado, quelle sbagliate già al prossimo ripasso."
};
export function mount(root,ctx){
  el=root;
  const [vista0,arg]=(ctx.sub||"").split("/");
  /* le schede e l'elenco dei preferiti sono passati in Biblioteca */
  if(vista0==="scheda"){location.replace(arg?"#biblioteca/a/ap-"+encodeURIComponent(arg):"#aperture");return}
  if(vista0==="preferiti"||vista0==="repertorio"){location.replace("#biblioteca/preferiti");return}
  const vista=vista0==="ripasso"?"ripasso":"esplora";
  el.innerHTML=`<section>${vista==="ripasso"?`<div class="ap-barra"><a class="back" href="#biblioteca/preferiti">&larr; Aperture preferite</a><h1 class="ap-mtit">Ripasso delle aperture</h1><span></span></div>`:`<h1>Esplora le aperture</h1>`}
    ${AIUTO[vista]?`<details class="info"><summary>Come funziona</summary><div><p>${AIUTO[vista]}</p></div></details>`:""}
    <div id="ap"><p class="lead carica">Carico le aperture…</p></div></section>`;
  const box=el.querySelector("#ap");
  Promise.all([caricaCatalogo(),schede()]).then(([cat,sc])=>{
    if(!el)return;
    cat.schede=sc.schede;
    if(vista==="ripasso")vistaRipasso(box,cat,arg==="tutto");
    else vistaEsplora(box,cat,vista0==="esplora"?arg:"");
  }).catch(e=>{box.innerHTML=`<p class="lead">Non riesco a caricare i dati delle aperture (${esc(e.message)}). Controlla la connessione e ricarica.</p>`});
}
/** Elenco dei preferiti dentro un'altra pagina (Biblioteca). Restituisce la funzione di pulizia. */
export function montaPreferiti(box){
  el=box;
  box.innerHTML=`<p class="lead carica">Carico i preferiti…</p>`;
  Promise.all([caricaCatalogo(),schede()]).then(([cat,sc])=>{if(el!==box)return;cat.schede=sc.schede;vistaRepertorio(box,cat)})
    .catch(e=>{box.innerHTML=`<p class="lead">Non riesco a caricare i dati delle aperture (${esc(e.message)}). Controlla la connessione e ricarica.</p>`});
  return unmount;
}
/** Aggiunge una linea ai preferiti e scrive l'esito in fb (usato dalle voci della Biblioteca). */
export function aggiungiPreferito(fb,col,mosse,nome){const rep=R.leggi();const r=R.aggiungi(rep,{colore:col,mosse,nome});esito(fb,r,rep,col,mosse,nome);return r}
export function unmount(){timers.forEach(clearTimeout);timers=[];if(motore){motore.chiudi();motore=null};if(keyH)window.removeEventListener("keydown",keyH);keyH=null;el=null}

/* Aperture che si giocano con il Nero (difese e sistemi da Nero); tutte le altre sono con il Bianco. */
const CON_IL_NERO=new Set(["petrov","siciliana","francese","caro_kann","scandinava","pirc","alekhine","slava","nimzo","indiana_re","grunfeld","philidor","olandese","indiana_donna","benoni","benko","najdorf","drago","marshall","berlinese","winawer","indiana_re_classica","leningrado","grunfeld_cambi","nimzo_rubinstein","gdd_accettato","caro_avanzamento"]);
export const colDi=s=>CON_IL_NERO.has(s.id)?"b":"w";

/** Messaggio dopo «aggiungi ai preferiti», con la possibilità di sostituire in caso di conflitto. */
function esito(fb,r,rep,col,mosse,nome){
  const lato=col==="w"?"del Bianco":"del Nero";
  if(r.stato==="aggiunta"){R.salva(rep);fb.innerHTML=`<div class="fb ok">Linea aggiunta ai preferiti ${lato}. <a href="#aperture/ripasso">Ripassala ora</a>.</div>`}
  else if(r.stato==="gia")fb.innerHTML=`<div class="fb info">Questa linea è già nei preferiti ${lato}.</div>`;
  else if(r.stato==="vuota")fb.innerHTML=`<div class="fb info">Gioca almeno una mossa prima di aggiungere la linea.</div>`;
  else{
    fb.innerHTML=`<div class="fb bad">Nei preferiti ${lato} hai già un'altra mossa in una di queste posizioni (${r.conflitti.map(l=>esc(l.nome||testoMosse(l.mosse))).join("; ")}). In ogni posizione i preferiti tengono una sola mossa tua.
      <div class="actions"><button class="btn" id="sost">Sostituisci con questa linea</button></div></div>`;
    fb.querySelector("#sost").onclick=()=>{const r2=R.aggiungi(rep,{colore:col,mosse,nome},{sostituisci:true});esito(fb,r2,rep,col,mosse,nome)};
  }
}

/* ---------- Esplora: albero completo del catalogo ---------- */
/** Commento della mossa appena giocata se la linea segue la linea principale di una scheda (la più generale tra quelle che la contengono). */
function mossaSpiegata(cat,mosse){
  if(!mosse.length)return null;
  let best=null;
  for(const x of cat.schede||[]){
    if(!x.spiega)continue;const k=x.m.split(" ");
    if(mosse.length<=k.length&&mosse.every((m,i)=>k[i]===m)&&x.spiega[mosse.length-1]&&(!best||k.length<best.k.length))best={k,testo:x.spiega[mosse.length-1]};
  }
  return best;
}
function vistaEsplora(box,cat,arg){
  const stato=store.get("aperture.esplora",{mosse:[],orient:"w"});
  let mosse=arg?arg.split(",").filter(Boolean):stato.mosse;
  { // controlla che le mosse siano legali (indirizzo scritto a mano)
    const g=new Chess();const ok=[];for(const x of mosse){if(!g.move(x))break;ok.push(x)}mosse=ok;
  }
  let orient=stato.orient;
  box.innerHTML=`<div class="lesson"><div><div class="boardbox" id="bd"></div>
     <div class="underboard"><span class="turn" id="turn"></span><span class="ap-nav"><button class="btn" id="pb" aria-label="Mossa indietro">&larr;</button><span class="ap-host"><button class="btn" id="mn" aria-label="Altre azioni">&#8943;</button></span></span></div></div>
   <div class="panel">
     <input class="ap-cerca" id="q" type="search" placeholder="Cerca un'apertura: siciliana, najdorf, B90, gambetto…" autocomplete="off">
     <div class="ap-ris" id="ris"></div>
     <div id="info"></div>
   </div></div>`;
  const board=new Board(box.querySelector("#bd"),{orient});
  board.interactive=true;
  board.onMove=(from,to)=>{const g=replay(mosse).g;const m=g.move({from,to,promotion:"q"});if(m){mosse=[...mosse,m.san];draw()}};
  function draw(){
    store.set("aperture.esplora",{mosse,orient});
    const {g,last}=replay(mosse);
    board.orient=orient;board.setFen(g.fen());board.last=last;board.render();
    box.querySelector("#turn").innerHTML=`<i style="background:${g.turn()==="w"?"var(--sq-light)":"var(--fg)"}"></i> Tocca al ${g.turn()==="w"?"Bianco":"Nero"}`;
    const v=nomePosizione(cat,mosse,epdDi(g));
    const n=nodo(cat,mosse),fig=seguiti(cat,mosse),idea=ideaPer(cat,mosse),sch=schedaPer(cat,mosse);
    const nomeDi=f=>{const vv=nomePosizione(cat,[...mosse,f.san]);return vv&&(!v||vv.it!==v.it)?vv.it.split(": ").slice(-1)[0]:""};
    /* lungo la linea principale di un'apertura spiegata, ogni mossa ha il suo commento */
    const lm=mossaSpiegata(cat,mosse);
    const spiega=(lm?`<div class="comment ap-spiega"><b>${Math.ceil(mosse.length/2)}${mosse.length%2?".":"..."} ${it(mosse[mosse.length-1])}</b> ${esc(lm.testo)}</div>`:"")+(idea?`<div class="ap-idea"><div class="ap-sez">L'idea${idea.k.length<mosse.length?` (${esc(idea.t)})`:""}</div><p>${esc(idea.idea)}</p>
        <details class="ap-det" open><summary>Piani</summary><ul>${idea.piani.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>
        ${idea.insidie?.length?`<details class="ap-det"><summary>Attenzione</summary><ul>${idea.insidie.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`:""}</div>`
      :sch?`<div class="ap-idea"><div class="ap-sez">${esc(sch.t)}</div><p>${esc(sch.idea)}</p></div>`:"");
    box.querySelector("#info").innerHTML=`
      <div class="ap-nome">${v?esc(v.it):"Posizione iniziale"}</div>
      <p class="ap-eco">${v?`${v.codice}${v.it!==v.en?` · ${esc(v.en)}`:""}`:"Scegli una mossa qui sotto o muovi un pezzo sulla scacchiera."}${mosse.length&&!n?" · fuori dal catalogo: qui la teoria finisce":""}</p>
      ${v&&ECO[v.codice[0]]?`<p class="ap-eco">${esc(ECO[v.codice[0]])}</p>`:""}
      <div class="ap-linea">${mosse.map((x,i)=>`${i%2===0?`<span class="n">${i/2+1}.</span>`:""}<button data-i="${i+1}">${it(x)}</button>`).join("")}</div>
      ${fig.length?`<div class="ap-sez">Continuazioni note</div><div class="ap-next">${fig.slice(0,12).map(f=>`<button data-s="${esc(f.san)}"><b>${it(f.san)}</b><small>${esc(nomeDi(f))||`${f.n} varianti`}</small></button>`).join("")}</div>`:""}
      ${spiega}
      ${sch?`<p class="ap-nota"><a href="#biblioteca/a/ap-${sch.id}">Studiala in Biblioteca: ${esc(sch.t)} &rarr;</a></p>`:""}
      <div class="actions"><span class="ap-host"><button class="btn pri" id="rp"${mosse.length?"":" disabled"}>Aggiungi ai preferiti &#9662;</button></span></div><div id="fb"></div>`;
    box.querySelectorAll("#info .ap-next button").forEach(b=>b.onclick=()=>{mosse=[...mosse,b.dataset.s];draw()});
    box.querySelectorAll("#info .ap-linea button").forEach(b=>b.onclick=()=>{mosse=mosse.slice(0,+b.dataset.i);draw()});
    const add=col=>{const rep=R.leggi();const r=R.aggiungi(rep,{colore:col,mosse,nome:v?v.it:""});esito(box.querySelector("#fb"),r,rep,col,mosse,v?v.it:"")};
    menu(box.querySelector("#rp"),[{t:"Nei preferiti del Bianco",f:()=>add("w")},{t:"Nei preferiti del Nero",f:()=>add("b")}]);
  }
  box.querySelector("#pb").onclick=()=>{mosse=mosse.slice(0,-1);draw()};
  menu(box.querySelector("#mn"),[{t:"Torna all'inizio",f:()=>{mosse=[];draw()}},{t:"Capovolgi la scacchiera",f:()=>{orient=orient==="w"?"b":"w";draw()}}]);
  keyH=e=>{if(/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==="ArrowLeft"&&mosse.length){mosse=mosse.slice(0,-1);draw()}};
  window.addEventListener("keydown",keyH);
  const q=box.querySelector("#q"),ris=box.querySelector("#ris");
  q.oninput=()=>{const l=cerca(cat,q.value,10);
    ris.innerHTML=l.map((v,i)=>`<button data-i="${i}">${esc(v.it)} <small>· ${v.codice} · ${testoMosse(v.mosse)}</small></button>`).join("")||(q.value.trim()?`<p class="ap-eco">Nessuna apertura trovata.</p>`:"");
    ris.querySelectorAll("button").forEach(b=>b.onclick=()=>{mosse=l[+b.dataset.i].mosse.slice();q.value="";ris.innerHTML="";draw()})};
  draw();
}

/* ---------- Repertorio ---------- */
function vistaRepertorio(box,cat){
  const rep=R.leggi(),carte=store.get(KC,{});
  const tutte=R.carte(rep),ora=Date.now();
  const fam=famiglie(cat);
  const riga=l=>{const cs=R.mosseUtente(l).map(x=>carte[l.colore+"|"+x.epd]);const sc=cs.filter(c=>S.scaduta(c,ora)).length;
    const pad=cs.length?cs.reduce((a,c)=>a+S.padronanza(c),0)/cs.length:0;
    return `<div class="ap-riga"><div class="t"><b>${esc(l.nome||"Linea senza nome")}</b><span>${testoMosse(l.mosse)}</span></div>
      <span class="ap-bar" title="Padronanza ${Math.round(pad*100)}%"><i style="width:${Math.round(pad*100)}%"></i></span>
      ${sc?`<span class="ap-badge sc">${sc} da ripassare</span>`:`<span class="ap-badge">in regola</span>`}
      <span class="ap-host"><button class="btn ap-mn" data-l="${l.id}" aria-label="Azioni per questa linea">&#8943;</button></span></div>`};
  const aperte=l=>{const m=new Map();l.forEach(x=>{const f=(x.nome||"Senza nome").split(": ")[0];m.set(f,(m.get(f)||0)+1)});return [...m].map(([f,n])=>`${esc(f)} (${n})`).join(", ")};
  const sez=col=>{const l=rep.linee.filter(x=>x.colore===col);return `<div class="ap-sez">Con il ${col==="w"?"Bianco":"Nero"} · ${l.length} ${l.length===1?"linea":"linee"}</div>
    ${l.length?`<p class="muted ap-scelte">Le tue aperture: ${aperte(l)}</p>`:""}
    ${l.length?`<div class="ap-righe">${l.map(riga).join("")}</div>`:`<div class="ap-vuoto">Nessuna linea con il ${col==="w"?"Bianco":"Nero"}.</div>`}`};
  const dovute=tutte.filter(c=>S.scaduta(carte[c.chiave],ora)).length;
  box.innerHTML=`<div class="ap-stat"><div><b>${rep.linee.length}</b><span>linee</span></div><div><b>${tutte.length}</b><span>mosse da sapere</span></div><div><b>${dovute}</b><span>da ripassare oggi</span></div></div>
    <div class="actions"><a class="btn pri" href="#aperture/ripasso">Ripassa ora</a><span class="ap-host"><button class="btn" id="mt" aria-label="Altri modi di ripassare">&#8943;</button></span></div>
    <details class="ap-det ap-gen"${rep.linee.length?"":" open"}><summary>Costruisci i preferiti in un minuto</summary>
      <p>Scegli un'apertura e un colore: prendo dal catalogo le linee principali fino alla decima semimossa, con una sola mossa tua in ogni posizione e le risposte più frequenti dell'avversario. Le linee singole si aggiungono dalle voci della Biblioteca o da Esplora.</p>
      <div class="ap-form">${scelta("fam",fam.map(f=>({v:f.nome,nome:f.nome})),(fam.find(f=>f.nome==="Partita Italiana")||fam[0]||{}).nome)}
      ${scelta("col",[{v:"w",nome:"con il Bianco"},{v:"b",nome:"con il Nero"}],"w")}
      <button class="btn pri" id="gen">Aggiungi</button></div><div id="fb"></div></details>
    ${sez("w")}${sez("b")}`;
  const sd=store.get("aperture.senzaDeviazioni",false);
  menu(box.querySelector("#mt"),[{t:"Ripassa tutte le linee, anche quelle non in scadenza",href:"#aperture/ripasso/tutto"},{t:sd?"Riattiva le deviazioni dell'avversario":"Ripassa senza deviazioni dell'avversario",f:()=>{store.set("aperture.senzaDeviazioni",!sd);vistaRepertorio(box,cat)}},{t:"Esplora altre aperture",href:"#aperture/esplora"}]);
  box.querySelectorAll(".ap-mn").forEach(b=>{const l=rep.linee.find(x=>x.id===b.dataset.l);
    menu(b,[{t:"Apri in Esplora",href:"#aperture/esplora/"+l.mosse.join(",")},{t:"Elimina dai preferiti",f:()=>{R.rimuovi(rep,l.id);R.salva(rep);vistaRepertorio(box,cat)}}])});
  box.querySelector("#gen").onclick=()=>{
    const f=box.querySelector("#fam").dataset.v,col=box.querySelector("#col").dataset.v;
    const linee=R.generaLinee(cat,f,col,{profondita:10,largo:3});
    let n=0,c=0;
    for(const m of linee){const v=nomePosizione(cat,m);const r=R.aggiungi(rep,{colore:col,mosse:m,nome:v?v.it:f});if(r.stato==="aggiunta")n++;if(r.stato==="conflitto")c++}
    R.salva(rep);vistaRepertorio(box,cat);
    box.querySelector("#fb").innerHTML=`<div class="fb ${n?"ok":"info"}">${n?`Aggiunte ${n} linee di ${esc(f)}.`:"Nessuna linea nuova."}${c?` ${c} linee non aggiunte perché in conflitto con mosse che hai già scelto.`:""}</div>`;
    box.querySelector(".ap-gen").open=true;
  };
}

/* ---------- Ripasso mossa per mossa ---------- */
function vistaRipasso(box,cat,tutto){
  const rep=R.leggi();
  if(!rep.linee.length){box.innerHTML=`<div class="ap-vuoto vuoto"><span class="ve" aria-hidden="true">⭐</span><p>Non hai ancora preferiti. Aggiungi qualche linea dalle voci della Biblioteca o da <a href="#aperture/esplora">Esplora</a>, oppure costruiscili in <a href="#biblioteca/preferiti">Aperture preferite</a>, poi torna qui.</p></div>`;return}
  let carte=store.get(KC,{});
  const ora=Date.now();
  const dovuteDi=l=>R.mosseUtente(l).filter(x=>S.scaduta(carte[l.colore+"|"+x.epd],ora)).length;
  let coda=rep.linee.filter(l=>tutto||dovuteDi(l)>0).sort((a,b)=>dovuteDi(b)-dovuteDi(a)).slice(0,12);
  if(!coda.length){
    const prox=S.prossimaScadenza(Object.values(carte));
    box.innerHTML=`<div class="ap-vuoto">Hai ripassato tutto. ${prox?`Il prossimo ripasso è il ${new Date(prox).toLocaleDateString("it",{weekday:"long",day:"numeric",month:"long"})}.`:""}
      <div class="actions"><a class="btn pri" href="#aperture/ripasso/tutto">Allenati comunque su tutto</a></div></div>`;return}
  const res={ok:0,ko:0,linee:0,dev:0,devOk:0};
  const senzaDev=store.get("aperture.senzaDeviazioni",false);
  box.innerHTML=`<div class="lesson"><div><div class="boardbox" id="bd"></div><div class="underboard"><span class="turn" id="turn"></span><span id="cnt"></span></div></div>
    <div class="panel" id="pn"></div></div>`;
  const board=new Board(box.querySelector("#bd"),{});
  const pn=box.querySelector("#pn");
  let li=0;
  function linea(){
    if(li>=coda.length)return fine();
    const l=coda[li],mio=l.colore==="w"?0:1;
    let ply=0,errori=0;
    const dev=!senzaDev&&Math.random()<0.6?R.deviazione(cat,rep,l):null;
    board.orient=l.colore;board.setFen(new Chess().fen());board.interactive=false;board.arrows=[];
    box.querySelector("#cnt").textContent=`Linea ${li+1} di ${coda.length}`;
    const testa=`<span class="kind">Ripasso</span><h2>${esc(l.nome||"La tua linea")}</h2>
      <div class="ap-miei">${coda.map((_,i)=>`<span class="${i<li?"ok":i===li?"cur":""}"></span>`).join("")}</div>`;
    const msg=(t,cls="info")=>{pn.innerHTML=testa+`<p>Giochi con il <b>${l.colore==="w"?"Bianco":"Nero"}</b>. Trova le mosse dei tuoi preferiti.</p><div class="fb ${cls}">${t}</div><div class="actions" id="act"></div>`};
    /* l'avversario esce dalla linea: la risposta la giudica Stockfish nel browser */
    function devia(l,dev){
      const g=board.game,fen=g.fen(),prima=[...l.mosse.slice(0,dev.ply),dev.san];
      const nome=nomePosizione(cat,prima);
      box.querySelector("#turn").innerHTML=`<i style="background:${g.turn()==="w"?"var(--sq-light)":"var(--fg)"}"></i> Tocca a te`;
      msg(`<b>L'avversario cambia strada</b>: gioca ${it(dev.san)}${nome?` (${esc(nome.it)})`:""}. Non è nella tua linea. Trova la risposta migliore.`);
      const analisi=analizzaDev(fen);
      board.interactive=true;board.arrows=[];board.render();
      board.onMove=async(from,to,mv)=>{
        board.interactive=false;board.play(from+to+(mv.promotion||""));
        msg("Controllo la tua mossa con Stockfish…");
        const uci=from+to+(mv.promotion||"");
        const r=await giudicaDev(fen,uci,await analisi);
        if(!el)return;
        const st=store.get(KD,{n:0,ok:0});st.n++;
        const buona=r&&r.loss<=120;if(buona){st.ok++;res.devOk++}
        res.dev++;store.set(KD,st);
        let testo,cls,aggiungi=null;
        if(!r){testo=`Non riesco a controllare con Stockfish adesso. Hai giocato ${it(mv.san)}.`;cls="info"}
        else{
          const sanB=r.best?new Chess(fen).move({from:r.best.slice(0,2),to:r.best.slice(2,4),promotion:r.best[4]}).san:null;
          if(r.loss<=50){testo=`<b>Ottima risposta.</b> ${it(mv.san)} è tra le migliori secondo Stockfish.`;cls="ok";aggiungi={san:mv.san,t:"Aggiungi la mia risposta ai preferiti"}}
          else if(r.loss<=120){testo=`<b>Giocabile.</b> ${it(mv.san)} va bene, ma Stockfish preferisce ${it(sanB)}.`;cls="ok";aggiungi={san:mv.san,t:"Aggiungi la mia risposta ai preferiti"}}
          else{testo=`<b>Qui si perde terreno.</b> Con ${it(mv.san)} la posizione peggiora; Stockfish gioca ${it(sanB)}.`;cls="bad";aggiungi={san:sanB,t:"Aggiungi la risposta di Stockfish ai preferiti"};
            const mm=new Chess(fen).move({from:r.best.slice(0,2),to:r.best.slice(2,4),promotion:r.best[4]});board.arrows=[[mm.from,mm.to]];board.render()}
        }
        msg(testo,cls);
        const act=pn.querySelector("#act");
        act.innerHTML=`${aggiungi?`<button class="btn" id="ag">${aggiungi.t}</button>`:""}<button class="btn pri" id="nx">${li+1<coda.length?"Linea successiva &rarr;":"Vedi il risultato"}</button>`;
        const ag=act.querySelector("#ag");
        if(ag)ag.onclick=()=>{
          const nuove=[...prima,aggiungi.san],nv=nomePosizione(cat,nuove);
          const rp=R.leggi(),r2=R.aggiungi(rp,{colore:l.colore,mosse:nuove,nome:nv?nv.it:l.nome});
          if(r2.stato==="aggiunta")R.salva(rp);
          ag.disabled=true;ag.textContent=r2.stato==="aggiunta"?"Aggiunta ai preferiti":"Già nei preferiti";
        };
        act.querySelector("#nx").onclick=()=>{li++;linea()};
        box.querySelector("#turn").textContent="Deviazione";
      };
    }
    function passo(){
      if(ply>=l.mosse.length){res.linee++;return finita()}
      const g=board.game;
      box.querySelector("#turn").innerHTML=`<i style="background:${g.turn()==="w"?"var(--sq-light)":"var(--fg)"}"></i> ${ply%2===mio?"Tocca a te":"Risponde l'avversario"}`;
      if(ply%2!==mio){board.interactive=false;
        if(dev&&ply===dev.ply){later(()=>{if(!el)return;const m=g.move(dev.san);g.undo();board.play(m.from+m.to);devia(l,dev)},ply===0?300:550);return}
        later(()=>{if(!el)return;const m=g.move(l.mosse[ply]);g.undo();board.play(m.from+m.to);ply++;passo()},ply===0?300:550);return}
      const atteso=l.mosse[ply],chiave=l.colore+"|"+epdDi(g),dovuta=tutto||S.scaduta(carte[chiave],ora);
      errori=0;board.interactive=true;board.arrows=[];board.render();
      msg(ply<2?"Fai la prima mossa.":"La tua mossa?");
      board.onMove=(from,to,mv)=>{
        if(mv.san===atteso){
          board.interactive=false;board.arrows=[];board.play(from+to);
          if(errori===0){res.ok++;if(dovuta&&!tutto)carte[chiave]=S.esito(carte[chiave],true)}
          store.set(KC,carte);ply++;msg(errori?"Ora sì.":"Giusto!","ok");later(passo,350);
        }else{
          errori++;board.flashSq(to,"flashbad");
          if(errori===1){res.ko++;if(!tutto)carte[chiave]=S.esito(carte[chiave],false);store.set(KC,carte)}
          if(errori>=2){const m=new Chess(g.fen()).move(atteso);board.arrows=[[m.from,m.to]];board.render();msg(`Nei tuoi preferiti qui si gioca <b>${it(atteso)}</b>. Giocala tu.`,"bad")}
          else msg(`${it(mv.san)} non è la mossa dei tuoi preferiti. Riprova.`,"bad");
        }
      };
    }
    function finita(){
      box.querySelector("#turn").textContent="Linea finita";
      const idea=ideaPer(cat,l.mosse)||schedaPer(cat,l.mosse);
      pn.innerHTML=testa+`<div class="fb ok">Linea completata.</div><p class="ap-cm" style="margin-top:12px">${testoMosse(l.mosse)}</p>
        ${idea?`<div class="ap-idea"><div class="ap-sez">Ricorda l'idea · ${esc(idea.t)}</div><p>${esc(idea.idea)}</p></div>`:""}
        <div class="actions"><button class="btn pri" id="nx">${li+1<coda.length?"Linea successiva &rarr;":"Vedi il risultato"}</button></div>`;
      pn.querySelector("#nx").onclick=()=>{li++;linea()};
    }
    passo();
  }
  function fine(){
    const prox=S.prossimaScadenza(Object.values(carte));
    const tot=res.ok+res.ko;
    box.innerHTML=`<div class="panel"><span class="kind">Fine del ripasso</span><h2>${res.linee} ${res.linee===1?"linea ripassata":"linee ripassate"}</h2>
      <div class="ap-stat"><div><b>${tot?Math.round(res.ok/tot*100):0}%</b><span>al primo colpo</span></div><div><b>${res.ok}</b><span>mosse giuste</span></div><div><b>${res.ko}</b><span>da rivedere</span></div>${res.dev?`<div><b>${res.devOk}/${res.dev}</b><span>deviazioni giuste</span></div>`:""}</div>
      <p>${res.ko?"Le mosse sbagliate tornano già nel prossimo ripasso; quelle giuste si allontanano (1, 3, 7, 14, 30 giorni…).":"Le mosse giuste tornano sempre più di rado: 1, 3, 7, 14, 30 giorni e oltre."}
      ${prox&&!tutto?` Prossimo ripasso: ${new Date(prox).toLocaleDateString("it",{weekday:"long",day:"numeric",month:"long"})}.`:""}</p>
      <div class="actions"><a class="btn pri" href="#biblioteca/preferiti">Torna ai preferiti</a></div></div>`;
  }
  linea();
}
