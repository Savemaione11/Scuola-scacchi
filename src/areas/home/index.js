/* Area «Oggi» (id interno «home»): l'unica pagina che dice cosa fare adesso.
   Lezione da fare o riprendere, piano per il tempo disponibile, puzzle del giorno e settimana.
   Le altre aree si raggiungono solo dal menu, così ogni cosa ha un posto solo. */
import "./home.css";
import "./oggi-pc.css";
import {store} from "../../core/store.js";
import {Board} from "../../core/board.js";
import {Chess} from "chess.js";
import {img3d} from "../../core/icons.js";
import {TUTTE,CAPITOLI} from "../scuola/curriculum.js";
import {traguardi,vetrina,festeggia} from "./traguardi.js";
import {prossimaUnita,componiSessione,verificaPronta} from "../scuola/index.js";
import {disponibile} from "../scuola/lessons/index.js";
import {scelta} from "../../core/menu.js";
import {collegaFen} from "../../core/anteprima.js";
import {partiteGiocate} from "../gioca/api.js";
import {testFatto,puzzleDelGiorno as caricaGiorno} from "../allenamento/api.js";
import {apriGiorno,statoGiorno,seguiGiorno,turnoHtml} from "../allenamento/giorno.js";
import {pianoPersonale,segnaPasso} from "./piano.js";

const oggi=()=>new Date().toISOString().slice(0,10);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* giorni di fila: registra la visita di oggi e conta a ritroso */
function serie(){
  const giorni=store.get("scuola.giorni",[]);
  if(!giorni.includes(oggi())){giorni.push(oggi());store.set("scuola.giorni",giorni.slice(-400))}
  let n=0;const d=new Date();
  while(giorni.includes(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}
  return {n,giorni};
}
/* ultimi 7 giorni, per i pallini della settimana */
function settimana(giorni){
  const out=[];const d=new Date();d.setDate(d.getDate()-6);
  for(let i=0;i<7;i++){const k=d.toISOString().slice(0,10);out.push({k,on:giorni.includes(k),oggi:k===oggi(),l:d.toLocaleDateString("it-IT",{weekday:"narrow"})});d.setDate(d.getDate()+1)}
  return out;
}
/* la fiamma dei giorni di fila, disegnata come le figurine: contorno scuro, fuoco arancio, cuore giallo */
const FIAMMA=`<svg class="fiamma" viewBox="0 0 24 24" aria-hidden="true"><path class="f-fuori" d="M12 2.5c.8 3.6 5.8 6 5.8 11.3A5.8 5.8 0 0 1 12 19.6a5.8 5.8 0 0 1-5.8-5.8c0-2.8 1.6-4.6 2.5-6.6 1.1 1.6 1.7 2.3 2.3 2.8.4-2.9-.1-5.5 1-7.5z"/><path class="f-dentro" d="M12 18.2a3 3 0 0 1-3-3c0-2 1.9-2.9 3-4.9 1.1 2 3 2.9 3 4.9a3 3 0 0 1-3 3z"/></svg>`;

let vivo=false;
export function mount(el){
  vivo=true;
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  let data=new Date().toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"});data=data[0].toUpperCase()+data.slice(1);
  const mese=new Date().toLocaleDateString("it-IT",{month:"short"}).replace(".","");
  const {n:giorni,giorni:elenco}=serie();
  const prossima=prossimaUnita(progress);
  const unita=prossima?TUTTE.find(u=>u.id===prossima.id):null;
  const vf=unita?null:verificaPronta(progress);
  const passo=unita?store.get("scuola.passo."+unita.id,0):0;
  const fatte=progress.done.length;
  const cap=unita?CAPITOLI.find(c=>c.n===unita.cap):null;
  const capFatte=cap?cap.u.filter(([,id])=>progress.done.includes(id)).length:0;
  const tr=traguardi({lezioni:fatte,giorni,capitoli:CAPITOLI.filter(c=>c.u.every(([,id])=>progress.done.includes(id))).length});
  const azione=unita?(passo>0?"Riprendi":"Inizia"):vf?"Inizia la verifica":"Allenati";
  const href=unita?"#scuola/"+unita.id:vf?"#scuola/"+vf.id:"#allenamento";
  const titolo=unita?unita.nome:vf?vf.titolo:"Hai finito tutte le lezioni";
  const dove=unita?`Lezione ${unita.num} · ${unita.capitolo}`:vf?`Verifica · ${vf.capitolo}`:"Scuola finita";
  el.innerHTML=`<div class="og og-pc">
   <header class="og-testa">
    <div class="og-cal" title="${data}"><span>${mese}</span><b>${new Date().getDate()}</b></div>
    <div class="og-ciao"><h1>Oggi</h1></div>
    <div class="og-serie${giorni>1?" accesa":""}" title="Giorni consecutivi in cui hai aperto l'app">
     <span class="og-serie-n">${FIAMMA}<b data-conta>${giorni}</b></span><span class="og-serie-t">${giorni===1?"giorno":"giorni"}<br>di fila</span>
     <span class="og-sett" aria-hidden="true">${settimana(elenco).map(x=>`<i class="${x.on?"on":""}${x.oggi?" oggi":""}">${x.on?FIAMMA:""}<small>${x.l}</small></i>`).join("")}</span>
    </div>
   </header>
   ${primoPasso(fatte)}
   <div class="og-griglia">
    <div class="og-col">
     <section class="og-ora" aria-labelledby="ogT">
      <p class="og-k">${esc(dove)}</p>
      <h2 id="ogT">${esc(titolo)}</h2>
      <div class="og-ora-giu">
       <a class="btn pri big" href="${href}">${azione}</a>
       ${cap?`<span class="og-case" title="${capFatte} di ${cap.u.length} lezioni del capitolo" role="img" aria-label="${capFatte} di ${cap.u.length} lezioni del capitolo">${cap.u.map((_,i)=>`<i${i<capFatte?' class="on"':""}></i>`).join("")}</span>`:""}
      </div>
     </section>
     <section class="og-piano" aria-labelledby="ogP">
      <div class="og-ph"><h2 id="ogP">Il piano di oggi</h2>${scelta("tmenu",vociTempo(store.get("scuola.minuti",30)),String(store.get("scuola.minuti",30)))}</div>
      <ol class="og-lista" id="piano"></ol>
     </section>
    </div>
    <section class="og-puz" id="hmPuz"><p class="muted carica">Carico il puzzle del giorno…</p></section>
   </div>
   ${pianoHtml()}</div>`;
  scalaOggi(el.querySelector(".og"));
  festeggia(el,tr);
  const pianoEl=el.querySelector("#piano");
  const mostra=()=>{
    const blocchi=componiSessione(store.get("scuola.minuti",30),{lezioneFinita:!unita,passo,unita:unita||undefined});
    pianoEl.innerHTML=blocchi.map(x=>`<li><a href="${x.href}"><span class="tx"><b>${esc(x.titolo)}</b></span><span class="og-min">${x.min} min</span></a></li>`).join("");
  };
  el.querySelector("#tmenu").addEventListener("change",e=>{store.set("scuola.minuti",+e.currentTarget.dataset.v);mostra()});
  mostra();
  el.querySelectorAll(".og-pp [data-k]").forEach(a=>a.addEventListener("click",()=>segnaPasso(a.dataset.k)));
  collegaFen(el);
  puzzleDelGiorno(el.querySelector("#hmPuz"));
}
/* Il primo passo scelto nel benvenuto («Conosco le regole» → test d'ingresso, «Gioco già spesso» → una partita):
   resta in cima a Oggi finché non è fatto. Chi è alle prime armi ha già la prima lezione in evidenza. */
function primoPasso(fatte){
  const e=store.get("profilo.esperienza","");
  let x=null;
  try{
    if(e==="regole"&&!testFatto())x={t:"Il test d'ingresso",h:"#allenamento/ingresso",b:"Fai il test"};
    else if(e==="gioco"&&!partiteGiocate()&&!fatte)x={t:"Una partita contro il computer",h:"#gioca",b:"Gioca"};
  }catch(err){x=null}
  return x?`<a class="og-primo" href="${x.h}"><span class="hm-primo-t"><small>Il tuo primo passo</small><b>${x.t}</b></span><span class="btn pri">${x.b}</span></a>`:"";
}
/* I punti deboli: per ciascuno il nome e tre passi brevi (lezione, puzzle, prova), senza frasi di spiegazione.
   Da dove viene il punto debole resta nel suggerimento al passaggio del mouse. */
function pianoHtml(){
  let lista=[];try{lista=pianoPersonale(3)}catch(e){lista=[]}
  if(!lista.length)return "";
  const passo=(x,p,i)=>`<li><a href="${p.href}" data-k="${esc(x.tema+":"+i)}" title="${esc(p.t)}"${p.fatto?' class="fatto"':""}><b>${esc(p.k)}</b><span class="og-min">${p.fatto?"✓":p.min+" min"}</span></a></li>`;
  return `<section class="og-pp" aria-labelledby="ogPP"><h2 id="ogPP">Punti deboli</h2>
   <div class="og-pp-g">${lista.map(x=>`<article class="og-pp-c">
    <h3 title="${esc(x.perche.join(" · "))}">${esc(x.nome)}</h3>
    <ol class="og-pp-l">${x.passi.map((p,i)=>passo(x,p,i)).join("")}</ol>
   </article>`).join("")}</div></section>`;
}
const MINUTI=[10,15,20,30,45,60,90,120];
const vociTempo=m=>(MINUTI.includes(m)?MINUTI:[...MINUTI,m].sort((a,b)=>a-b)).map(x=>({v:String(x),nome:x+" minuti"}));
export function unmount(){vivo=false}
/* PC: la pagina è disegnata per 1280x720; sugli schermi più grandi cresce tutta insieme (testo, scacchiera, tasti)
   invece di lasciare vuoto sotto o allargare le righe. --og-h = altezza utile in px "disegnati". */
function scalaOggi(og){
  const fai=()=>{
    if(!og.isConnected){removeEventListener("resize",fai);return}
    if(innerWidth<901){og.style.zoom="";og.style.removeProperty("--og-h");og.style.removeProperty("--og-w");return}
    let z=Math.max(1,Math.min(1.4,innerHeight/720,(innerWidth-104)/1176));if(z<1.02)z=1;
    og.style.zoom=z>1?String(z):"";
    og.style.setProperty("--og-h",Math.round(innerHeight/z)+"px");
    og.style.setProperty("--og-w",Math.round(og.getBoundingClientRect().width/z)+"px");
  };
  fai();addEventListener("resize",fai);
}
/* punteggi dei sette livelli dei puzzle di posizione (allenamento/api.js) */
const LIVELLI=[600,900,1100,1350,1650,1950,2250];

/* Puzzle del giorno: in Oggi solo l'anteprima con lo stato e il tasto; si gioca in una finestra sopra la pagina
   (allenamento/giorno.js), con suoni, spiegazione a fine puzzle e lo stesso segno di «fatto» della pagina Allenati. */
async function puzzleDelGiorno(box){
  let g=null;
  try{g=await caricaGiorno()}catch(e){g=null}
  if(!vivo||!box.isConnected)return;
  if(!g){box.innerHTML=`<div class="og-pzh"><h2>Puzzle del giorno</h2></div><p class="muted">Non disponibile. <a href="#allenamento">Puzzle</a></p>`;return}
  const turno=new Chess(g.pz.fen).turn();
  /* difficoltà come caselline (le stesse del capitolo nel blocco blu): il livello viene dal punteggio del puzzle */
  const liv=LIVELLI.indexOf(g.pz.r);
  /* chi muove (pallino pieno, come in Revisione) sta sulla riga del titolo; il tema del puzzle non si dice prima */
  box.innerHTML=`<div class="og-pzh"><h2 id="ogPz">Puzzle del giorno</h2><span class="turn og-pzm" id="hmPm"></span></div>
   <div class="og-pzc">
    <div class="og-pzb" aria-hidden="true"><div class="boardbox" id="hmPb"></div></div>
    <div class="og-pzt">
     ${liv>=0?`<span class="og-case og-pzl" title="Difficoltà ${liv+1} di ${LIVELLI.length}" role="img" aria-label="Difficoltà ${liv+1} di ${LIVELLI.length}">${LIVELLI.map((_,i)=>`<i${i<=liv?' class="on"':""}></i>`).join("")}</span>`:""}
     <p class="og-pzx" id="hmPx" hidden></p>
     <button type="button" class="btn pri" id="hmPg" aria-describedby="hmPm"></button>
    </div>
   </div>`;
  const pb=box.querySelector("#hmPb");
  /* risolto (o visto) oggi: l'anteprima mostra la posizione dopo la mossa giusta */
  const disegna=()=>{
    const b=new Board(pb,{fen:g.pz.fen,orient:turno});
    if(g.fatto){const u=g.pz.mosse[0],m=b.game.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||"q"});if(m)b.last=[m.from,m.to]}
    b.interactive=false;b.render();
  };
  disegna();
  const msg=box.querySelector("#hmPm"),tasto=box.querySelector("#hmPg");
  const stato=()=>{
    const f=g.fatto,s=statoGiorno(g,turno);box.classList.toggle("ok",!!(f&&f.ok));box.classList.toggle("ko",!!(f&&!f.ok));
    msg.innerHTML=!f?turnoHtml(turno):`<b class="pzg-stato ${s.cls}">${s.testo}</b>`;
    tasto.textContent=f?"Rigioca":"Gioca";
    /* dopo averlo giocato, accanto alla scacchiera c'è la spiegazione: prende lo spazio fino al tasto */
    spieg.hidden=!(f&&g.pz.spiegazione);
    if(!spieg.hidden){spieg.textContent=g.pz.spiegazione;spieg.title=g.pz.spiegazione;taglia()}
  };
  const spieg=box.querySelector("#hmPx");
  /* tante righe quante ne stanno nello spazio libero, poi i puntini */
  const taglia=()=>{
    if(spieg.hidden)return;
    spieg.style.webkitLineClamp="";spieg.style.maxHeight="none";spieg.style.display="";
    const h=spieg.parentElement.clientHeight,usato=[...spieg.parentElement.children].filter(x=>x!==spieg&&!x.hidden).reduce((a,x)=>a+x.offsetHeight,0);
    const gap=parseFloat(getComputedStyle(spieg.parentElement).rowGap)||0,righe=Math.floor((h-usato-gap*4)/parseFloat(getComputedStyle(spieg).lineHeight));
    /* se non ci stanno almeno due righe (telefoni stretti) la spiegazione resta solo nella finestra del puzzle */
    spieg.style.webkitLineClamp=String(Math.max(2,righe));spieg.style.maxHeight="";spieg.style.display=righe<2?"none":"";
  };
  if(typeof ResizeObserver==="function")new ResizeObserver(taglia).observe(box);
  stato();
  /* stesso stato di Allenati: si aggiorna appena cambia, anche da un'altra scheda */
  seguiGiorno(box,g,()=>{disegna();stato()});
  const apri=()=>apriGiorno(g);
  /* si gioca solo dal tasto: la scacchiera è un'anteprima e non si clicca */
  tasto.addEventListener("click",apri);
}
