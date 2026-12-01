/* Area «Aperture»: galleria per tipologia, schede dettagliate, explorer, preferiti e ripasso. */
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
  "":"Scegli con quale colore giochi e apri la scheda di un'apertura: trovi l'idea, perché sceglierla, i punti di forza e deboli e la partita spiegata mossa per mossa. Dal pulsante «Aggiungi ai preferiti» la salvi per ripassarla.",
  esplora:"Muovi i pezzi sulla scacchiera o tocca una continuazione: il nome dell'apertura si aggiorna da solo. Con la ricerca vai dritto a una variante. Dal pulsante «Aggiungi ai preferiti» salvi la linea.",
  preferiti:"I preferiti sono l'elenco delle linee che vuoi sapere a memoria. In ogni posizione tengono una sola mossa tua. Aggiungi linee dalle schede o da Esplora, poi premi «Ripassa ora» per allenarti.",
  ripasso:"Rigiochi le tue linee mossa per mossa: l'avversario risponde da solo, tu trovi la mossa dei preferiti. Ogni tanto l'avversario esce dalla tua linea con un'altra mossa nota: allora la risposta la trovi tu e Stockfish la giudica (e puoi aggiungerla ai preferiti). Le mosse che sai tornano sempre più di rado, quelle sbagliate già al prossimo ripasso."
};
export function mount(root,ctx){
  el=root;
  const [vista0,arg]=(ctx.sub||"").split("/");
  const vista=vista0==="repertorio"?"preferiti":vista0;
  /* dentro una scheda restano solo il titolo dell'apertura e «Indietro»: tab e intestazione tornano nelle liste */
  el.innerHTML=vista==="scheda"?`<section><div id="ap"><p class="lead carica">Carico l'apertura…</p></div></section>`:`<section><h1>Aperture</h1>
    <nav class="ap-tabs">${[["","Scopri"],["esplora","Esplora"],["preferiti","Preferiti"]].map(([v,t])=>`<a href="#aperture${v?"/"+v:""}" class="${(vista||"")===v||(v==="preferiti"&&vista==="ripasso")?"on":""}">${t}</a>`).join("")}</nav>
    ${AIUTO[vista||""]?`<details class="info"><summary>Come funziona</summary><div><p>${AIUTO[vista||""]}</p></div></details>`:""}
    <div id="ap"><p class="lead carica">Carico le aperture…</p></div></section>`;
  const box=el.querySelector("#ap");
  Promise.all([caricaCatalogo(),schede()]).then(([cat,sc])=>{
    if(!el)return;
    cat.schede=sc.schede;
    if(vista==="scheda")vistaScheda(box,cat,sc,arg);
    else if(vista==="esplora")vistaEsplora(box,cat,arg);
    else if(vista==="preferiti"||vista==="repertorio")vistaRepertorio(box,cat);
    else if(vista==="ripasso")vistaRipasso(box,cat,arg==="tutto");
    else vistaScopri(box,cat,sc);
  }).catch(e=>{box.innerHTML=`<p class="lead">Non riesco a caricare i dati delle aperture (${esc(e.message)}). Controlla la connessione e ricarica.</p>`});
}
export function unmount(){timers.forEach(clearTimeout);timers=[];if(motore){motore.chiudi();motore=null};if(keyH)window.removeEventListener("keydown",keyH);keyH=null;el=null}

/* ---------- Scopri: due sezioni separate, «Con il Bianco» e «Con il Nero» ---------- */
/* Aperture che si giocano con il Nero (difese e sistemi da Nero); tutte le altre sono con il Bianco. */
const CON_IL_NERO=new Set(["petrov","siciliana","francese","caro_kann","scandinava","pirc","alekhine","slava","nimzo","indiana_re","grunfeld","philidor","olandese","indiana_donna","benoni","benko","najdorf","drago","marshall","berlinese","winawer","indiana_re_classica","leningrado","grunfeld_cambi","nimzo_rubinstein","gdd_accettato","caro_avanzamento"]);
const colDi=s=>CON_IL_NERO.has(s.id)?"b":"w";
function vistaScopri(box,cat,sc){
  const KS="aperture.scopri.colore";
  let col=store.get(KS,"w")==="b"?"b":"w";
  box.innerHTML=`<div class="ap-seg" role="tablist" aria-label="Colore">
      <button type="button" role="tab" data-c="w"><span class="ap-pz w" aria-hidden="true"></span>Con il Bianco<small></small></button>
      <button type="button" role="tab" data-c="b"><span class="ap-pz b" aria-hidden="true"></span>Con il Nero<small></small></button>
    </div>
    <div id="scc"></div>
    <p class="ap-nota">Non trovi la tua? In <a href="#aperture/esplora">Esplora</a> ci sono tutte le ${cat.voci.length.toLocaleString("it")} varianti del catalogo, con il nome italiano.</p>`;
  box.querySelectorAll(".ap-seg button").forEach(b=>{b.querySelector("small").textContent=sc.schede.filter(x=>colDi(x)===b.dataset.c).length+" aperture"});
  const disegna=()=>{
    box.querySelectorAll(".ap-seg button").forEach(b=>{const on=b.dataset.c===col;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
    const mie=sc.schede.filter(x=>colDi(x)===col);
    const cats=Object.entries(sc.categorie).filter(([k])=>mie.some(x=>x.cat===k));
    const dest=box.querySelector("#scc");
    dest.innerHTML=`<div class="ap-filtri"><span class="ap-fl">Tipologia</span>${scelta("flt",[["","Tutte le tipologie"],...cats].map(([k,t])=>({v:k,nome:t})),"")}</div>
    ${cats.map(([k,t])=>{
      const l=mie.filter(x=>x.cat===k);
      return `<section class="ap-cat" data-k="${k}"><h2>${t}</h2><p class="ap-catd">${DESCR[k]||""}</p><div class="ap-griglia">${l.map(x=>`
        <a class="ap-card" href="#aperture/scheda/${x.id}">
          <div class="ap-mini" data-m="${esc(x.m)}"></div>
          <div class="ap-cbody"><b>${esc(x.t)}</b>${x.slogan?`<span class="ap-slogan">${esc(x.slogan)}</span>`:""}<span class="ap-cm">${testoMosse(x.m.split(" "))}</span>
          <span class="ap-tags">${x.approfondisce?`<i class="ap-appr">Approfondimento</i>`:""}${x.stile.map(y=>`<i>${esc(y)}</i>`).join("")}<i class="ap-diff" title="Difficoltà">${"●".repeat(x.diff)}${"○".repeat(3-x.diff)}</i></span></div></a>`).join("")}</div></section>`}).join("")}`;
    dest.querySelectorAll(".ap-mini").forEach(m=>{const r=replay(m.dataset.m.split(" "));const b=new Board(m,{fen:r.g.fen(),orient:col});b.last=r.last;b.render()});
    dest.querySelector("#flt").addEventListener("change",e=>{const k=e.currentTarget.dataset.v;
      dest.querySelectorAll(".ap-cat").forEach(x=>x.hidden=!!k&&x.dataset.k!==k)});
  };
  box.querySelector(".ap-seg").onclick=e=>{const b=e.target.closest("button[data-c]");if(!b||b.dataset.c===col)return;col=b.dataset.c;store.set(KS,col);disegna()};
  disegna();
}
const DESCR={
  aperte:"1.e4 e5: entrambi occupano il centro con il pedone di Re. Partite aperte, sviluppo rapido e tattica.",
  semiaperte:"1.e4 con una risposta diversa da 1...e5: il Nero crea squilibrio fin dalla prima mossa.",
  chiuse:"1.d4 d5: lotta lenta per il centro, piani strategici e strutture di pedoni.",
  indiane:"1.d4 Cf6: il Nero controlla il centro con i pezzi e lo attacca più tardi.",
  gambetti:"Si offre materiale in cambio di sviluppo, iniziativa e attacco.",
  fianco:"Il centro si controlla da lontano, con pedoni laterali e fianchetti."
};

/* ---------- Scheda di un'apertura ---------- */
function vistaScheda(box,cat,sc,id){
  const s=sc.schede.find(x=>x.id===id);
  if(!s){box.innerHTML=`<p class="lead">Scheda non trovata. <a href="#aperture">Torna alle aperture</a>.</p>`;return}
  const princ=s.m.split(" ");
  const nomeCat=sc.categorie[s.cat];
  const fig=sc.schede.filter(x=>x.approfondisce===s.id);
  const lista=v=>`<ul>${v.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
  const righe=(a,cl)=>a.map((v,i)=>`<div class="ap-var ${cl}"><b>${esc(v.t)}</b><span class="ap-cm">${testoMosse(v.m.split(" "))}</span><span>${esc(v.d)}</span><button type="button" class="ap-vedi" data-g="${cl?"t":"v"}${i}">Vedi sulla scacchiera</button></div>`).join("");
  /* se la Biblioteca ha l'articolo completo di questa apertura, si offre il collegamento */
  const cercaArticolo=()=>fetch(BASE+"dati/biblioteca/argomenti.json").then(r=>r.json()).then(L=>{const a=L.find(x=>x.apertura===s.id);const p=box.querySelector("#apBib");
    if(a&&p){p.innerHTML=`<a href="#biblioteca/a/${a.id}">📖 Studiala a fondo in Biblioteca: idee, piani, strutture ed errori tipici &rarr;</a>`;p.hidden=false}}).catch(()=>{});
  box.innerHTML=`<div class="ap-barra"><a class="back" href="#aperture">&larr; Indietro</a><h1 class="ap-mtit">${esc(s.t)}</h1><span></span></div><div class="lesson ap-scheda"><div class="ap-sticky"><div class="boardbox" id="bd"></div>
     <div class="underboard"><span class="ap-nav"><button class="btn" id="pb" aria-label="Mossa indietro">&larr;</button><button class="btn" id="pp" aria-label="Pausa" hidden>&#10074;&#10074;</button><button class="btn" id="pf" aria-label="Mossa avanti">&rarr;</button><span class="ap-host"><button class="btn" id="mn" aria-label="Altre azioni">&#8943;</button></span></span></div>
     <div class="ap-riga2">${scelta("lsel",[{v:"",nome:"Linea principale"},...s.varianti.map((v,i)=>({v:"v"+i,nome:v.t,gruppo:"Varianti"})),...s.trappole.map((v,i)=>({v:"t"+i,nome:v.t,gruppo:"Trappole"}))],"")}
       <button type="button" class="ap-stella" id="rp" aria-pressed="false" aria-label="Aggiungi ai preferiti" title="Aggiungi ai preferiti"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2 6.3 20.3l1.2-6.4L2.8 9.5l6.4-.8z"/></svg></button></div></div>
   <div class="panel ap-idea">
     <div class="ap-top"><div class="comment ap-spiega" id="sp"></div><div id="fb"></div>
       <div class="ap-tabs2" role="tablist">${[["pan","Panoramica"],["piani","Piani"],["str","Struttura"],["var","Varianti ("+s.varianti.length+")"],...(s.trappole.length?[["trap","Trappole ("+s.trappole.length+")"]]:[]),...(fig.length?[["app","Approfondimenti ("+fig.length+")"]]:[])].map(([k,t],i)=>`<button type="button" role="tab" data-t="${k}" class="${i?"":"on"}">${t}</button>`).join("")}</div></div>
     <section class="ap-tp" data-p="pan">
       <span class="kind">${esc(nomeCat)}</span>
       ${s.slogan?`<p class="ap-slogan grande">${esc(s.slogan)}</p>`:""}
       <p class="ap-cm">${testoMosse(princ)}</p>
       <span class="ap-tags">${s.stile.map(x=>`<i>${esc(x)}</i>`).join("")}<i class="ap-diff">Difficoltà ${"●".repeat(s.diff)}${"○".repeat(3-s.diff)}</i></span>
       <p class="ap-nota" id="apBib" hidden></p>
       <h3 class="ap-h">In breve</h3><p>${esc(s.idea)}</p>
       ${s.perche?`<h3 class="ap-h">Perché sceglierla</h3><p>${esc(s.perche)}</p>`:""}
       ${s.forza?`<div class="ap-pro"><div class="pro"><h3>Punti di forza</h3>${lista(s.forza)}</div><div class="contro"><h3>Punti deboli</h3>${lista(s.deboli)}</div></div>`:""}
       <div class="callout"><b>Per chi è.</b> ${esc(s.per)}</div>
       ${s.celebri?`<p class="ap-nota">${esc(s.celebri)}</p>`:""}
       ${s.approfondisce?`<p class="ap-nota"><a href="#aperture/scheda/${s.approfondisce}">&larr; Torna alla scheda generale: ${esc((sc.schede.find(x=>x.id===s.approfondisce)||{}).t||"")}</a></p>`:""}
     </section>
     <section class="ap-tp" data-p="piani" hidden><div class="ap-due"><div><h3>Con il Bianco</h3>${lista(s.bianco)}</div><div><h3>Con il Nero</h3>${lista(s.nero)}</div></div></section>
     <section class="ap-tp" data-p="str" hidden><h3 class="ap-h">Struttura tipica</h3><p>${esc(s.strutture)}</p></section>
     <section class="ap-tp" data-p="var" hidden><div class="ap-righe">${righe(s.varianti,"")}</div></section>
     ${s.trappole.length?`<section class="ap-tp" data-p="trap" hidden><div class="ap-righe">${righe(s.trappole,"trap")}</div></section>`:""}
     ${fig.length?`<section class="ap-tp" data-p="app" hidden><div class="ap-righe">${fig.map(x=>`<a class="ap-var" href="#aperture/scheda/${x.id}"><b>${esc(x.t)}</b><span>${esc(x.slogan||"")}</span></a>`).join("")}</div></section>`:""}
   </div></div>`;
  const apri=k=>{box.querySelectorAll(".ap-tabs2 button").forEach(b=>b.classList.toggle("on",b.dataset.t===k));box.querySelectorAll(".ap-tp").forEach(x=>x.hidden=x.dataset.p!==k)};
  box.querySelectorAll(".ap-tabs2 button").forEach(b=>b.onclick=()=>apri(b.dataset.t));
  cercaArticolo();
  const board=new Board(box.querySelector("#bd"),{});
  let linea=princ,ply=s.spiega?0:princ.length,titolo="Linea principale",desc="";
  const trova=g=>g[0]==="v"?s.varianti[+g.slice(1)]:s.trappole[+g.slice(1)];
  let draw=function(){
    const {g,last}=replay(linea,ply);board.setFen(g.fen());board.last=last;board.render();
    const sp=box.querySelector("#sp");
    if(linea===princ&&s.spiega)sp.innerHTML=ply?`<b>${Math.ceil(ply/2)}${ply%2?".":"..."} ${it(linea[ply-1])}</b> ${esc(s.spiega[ply-1])}`:`<b>Mossa per mossa.</b> Premi la freccia &rarr; per vedere come nasce la ${esc(s.t)}: ogni mossa ha la sua spiegazione.`;
    else sp.innerHTML=desc?`<b>${esc(titolo)}.</b> ${esc(desc)} <span class="ap-cm">${testoMosse(linea.slice(0,ply))}</span>`:`<span class="ap-cm">${testoMosse(linea.slice(0,ply))}</span>`;
  }
  /* Riproduzione automatica: una mossa ogni 3 secondi, dalla posizione iniziale. */
  let tim=null;const pp=box.querySelector("#pp");
  const ferma=()=>{if(tim){clearInterval(tim);tim=null}pp.hidden=true};
  const avvia=()=>{ferma();if(ply>=linea.length)ply=0;draw();pp.hidden=false;pp.innerHTML="&#10074;&#10074;";pp.setAttribute("aria-label","Pausa");
    tim=setInterval(()=>{if(ply>=linea.length){ferma();return}ply++;draw();if(ply>=linea.length)ferma()},3000);timers.push(tim)};
  pp.onclick=()=>{if(tim){clearInterval(tim);tim=null;pp.innerHTML="&#9654;";pp.setAttribute("aria-label","Riprendi")}else{if(ply>=linea.length)ply=0;draw();pp.innerHTML="&#10074;&#10074;";pp.setAttribute("aria-label","Pausa");
    tim=setInterval(()=>{if(ply>=linea.length){ferma();return}ply++;draw();if(ply>=linea.length)ferma()},3000);timers.push(tim)}};
  const scegli=g=>{
    ferma();
    if(!g){linea=princ;ply=s.spiega?0:princ.length;titolo="Linea principale";desc="";impostaScelta(box.querySelector("#lsel"),"");draw()}
    else{const v=trova(g);linea=v.m.split(" ");ply=0;titolo=v.t;desc=v.d;impostaScelta(box.querySelector("#lsel"),g);avvia()}
  };
  box.querySelector("#lsel").addEventListener("change",e=>scegli(e.currentTarget.dataset.v));
  box.querySelectorAll(".ap-vedi").forEach(b=>b.onclick=()=>{scegli(b.dataset.g);box.querySelector("#bd").scrollIntoView({behavior:"smooth",block:"center"})});
  box.querySelector("#pb").onclick=()=>{ferma();ply=Math.max(0,ply-1);draw()};
  box.querySelector("#pf").onclick=()=>{ferma();ply=Math.min(linea.length,ply+1);draw()};
  keyH=e=>{if(/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==="ArrowLeft"){ferma();ply=Math.max(0,ply-1);draw()}if(e.key==="ArrowRight"){ferma();ply=Math.min(linea.length,ply+1);draw()}};
  window.addEventListener("keydown",keyH);
  const col=colDi(s),stella=box.querySelector("#rp");
  const corr=()=>ply?linea.slice(0,ply):linea;
  const nei=()=>R.leggi().linee.filter(l=>l.colore===col&&corr().length&&corr().every((m,i)=>l.mosse[i]===m));
  const aggStella=()=>{const on=nei().length>0;stella.classList.toggle("on",on);stella.setAttribute("aria-pressed",on);const t=on?"Togli dai preferiti":"Aggiungi ai preferiti";stella.setAttribute("aria-label",t);stella.title=t};
  stella.onclick=()=>{const rep=R.leggi(),mm=corr(),fb=box.querySelector("#fb"),gia=nei();
    if(gia.length){gia.forEach(l=>R.rimuovi(rep,l.id));R.salva(rep);fb.innerHTML=`<div class="fb info">Tolta dai preferiti.</div>`;aggStella();return}
    const r=R.aggiungi(rep,{colore:col,mosse:mm,nome:s.t+(titolo!=="Linea principale"?": "+titolo:"")});
    esito(fb,r,rep,col,mm,s.t);aggStella()};
  menu(box.querySelector("#mn"),()=>[
    {t:"Riproduci la linea",f:avvia},{t:"Torna all'inizio",f:()=>{ferma();ply=0;draw()}},{t:"Vai alla fine",f:()=>{ferma();ply=linea.length;draw()}},
    {t:"Capovolgi la scacchiera",f:()=>{board.orient=board.orient==="w"?"b":"w";draw()}},{sep:true},
    {t:"Esplora da questa posizione",href:"#aperture/esplora/"+linea.slice(0,ply).join(",")},
    {t:"Gioca da questa posizione",f:()=>{const {g}=replay(linea,ply||linea.length);giocaPosizione(g.fen(),{titolo:s.t+(titolo!=="Linea principale"?": "+titolo:""),colore:col})}}]);
  const draw0=draw;draw=function(){draw0();aggStella()};
  draw();
}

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
    const spiega=idea?`<div class="ap-idea"><div class="ap-sez">L'idea${idea.k.length<mosse.length?` (${esc(idea.t)})`:""}</div><p>${esc(idea.idea)}</p>
        <details class="ap-det" open><summary>Piani</summary><ul>${idea.piani.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>
        ${idea.insidie?.length?`<details class="ap-det"><summary>Attenzione</summary><ul>${idea.insidie.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`:""}</div>`
      :sch?`<div class="ap-idea"><div class="ap-sez">${esc(sch.t)}</div><p>${esc(sch.idea)}</p></div>`:"";
    box.querySelector("#info").innerHTML=`
      <div class="ap-nome">${v?esc(v.it):"Posizione iniziale"}</div>
      <p class="ap-eco">${v?`${v.codice}${v.it!==v.en?` · ${esc(v.en)}`:""}`:"Scegli una mossa qui sotto o muovi un pezzo sulla scacchiera."}${mosse.length&&!n?" · fuori dal catalogo: qui la teoria finisce":""}</p>
      ${v&&ECO[v.codice[0]]?`<p class="ap-eco">${esc(ECO[v.codice[0]])}</p>`:""}
      <div class="ap-linea">${mosse.map((x,i)=>`${i%2===0?`<span class="n">${i/2+1}.</span>`:""}<button data-i="${i+1}">${it(x)}</button>`).join("")}</div>
      ${fig.length?`<div class="ap-sez">Continuazioni note</div><div class="ap-next">${fig.slice(0,12).map(f=>`<button data-s="${esc(f.san)}"><b>${it(f.san)}</b><small>${esc(nomeDi(f))||`${f.n} varianti`}</small></button>`).join("")}</div>`:""}
      ${spiega}
      ${sch&&idea?`<p class="ap-nota"><a href="#aperture/scheda/${sch.id}">Leggi la scheda completa: ${esc(sch.t)} &rarr;</a></p>`:sch?`<p class="ap-nota"><a href="#aperture/scheda/${sch.id}">Perché sceglierla, punti di forza e deboli: scheda completa &rarr;</a></p>`:""}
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
      <p>Scegli un'apertura e un colore: prendo dal catalogo le linee principali fino alla decima semimossa, con una sola mossa tua in ogni posizione e le risposte più frequenti dell'avversario. Le linee singole si aggiungono dalle schede o da Esplora.</p>
      <div class="ap-form">${scelta("fam",fam.map(f=>({v:f.nome,nome:f.nome})),(fam.find(f=>f.nome==="Partita Italiana")||fam[0]||{}).nome)}
      ${scelta("col",[{v:"w",nome:"con il Bianco"},{v:"b",nome:"con il Nero"}],"w")}
      <button class="btn pri" id="gen">Aggiungi</button></div><div id="fb"></div></details>
    ${sez("w")}${sez("b")}`;
  const sd=store.get("aperture.senzaDeviazioni",false);
  menu(box.querySelector("#mt"),[{t:"Ripassa tutte le linee, anche quelle non in scadenza",href:"#aperture/ripasso/tutto"},{t:sd?"Riattiva le deviazioni dell'avversario":"Ripassa senza deviazioni dell'avversario",f:()=>{store.set("aperture.senzaDeviazioni",!sd);vistaRepertorio(box,cat)}},{t:"Scopri altre aperture",href:"#aperture"}]);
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
  if(!rep.linee.length){box.innerHTML=`<div class="ap-vuoto vuoto"><span class="ve" aria-hidden="true">⭐</span><p>Non hai ancora preferiti. Aggiungi qualche linea da <a href="#aperture">Scopri</a> o costruiscili in <a href="#aperture/preferiti">Preferiti</a>, poi torna qui.</p></div>`;return}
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
      <div class="actions"><a class="btn pri" href="#aperture/preferiti">Torna ai preferiti</a></div></div>`;
  }
  linea();
}
