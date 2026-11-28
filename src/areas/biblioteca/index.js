/* Area «Biblioteca». #biblioteca = indice; #biblioteca/partite = archivio; #biblioteca/partita/<id> = una partita. */
import {Chess} from "chess.js";
import {Board} from "../../core/board.js";
import {Sound} from "../../core/sound.js";
import {it} from "../../core/notation.js";
import {PARTITE,trovaPartita,caricaDati} from "./partite.js";
import {TUTTE} from "../scuola/curriculum.js";
import {disponibile} from "../scuola/lessons/index.js";
import {creaSpiegatore,analizzaPartita,giocaPosizione} from "../gioca/api.js";
import "./biblioteca.css";
import {scelta} from "../../core/menu.js";
import {nomeLivello,pips} from "../../core/livelli.js";

let pulizia=[];
export async function mount(el,ctx){
  const [pagina,id]=(ctx.sub||"").split("/");
  await caricaDati();
  if(pagina==="partita"&&trovaPartita(id)){vediPartita(el,trovaPartita(id));return}
  if(pagina==="partite"){elenco(el);return}
  if(pagina==="argomenti"){argomenti(el);return}
  indice(el);
}
export function unmount(){pulizia.forEach(f=>{try{f()}catch(e){}});pulizia=[]}

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function indice(el){
  el.innerHTML=`<section class="bib">
   <header class="bhead"><p class="eyebrow">Biblioteca</p><h1>Imparare dai grandi</h1>
   <p class="lead">Partite storiche mossa per mossa, con il «perché» di ogni scelta, e la mappa di tutto ciò che c’è da imparare.</p></header>
   <div class="bgrid">
    <a class="bcard live" href="#biblioteca/partite"><b>Partite storiche</b><span>${PARTITE.length} partite celebri, commentate, con il pulsante «?» che spiega ogni mossa</span><i>Apri l'archivio</i></a>
    <a class="bcard live" href="#biblioteca/argomenti"><b>Mappa degli argomenti</b><span>Tutto lo scibile scacchistico per livello e filone, con il collegamento alle lezioni</span><i>Esplora la mappa</i></a>
   </div>
   <p class="bsoon">In arrivo: classici di pubblico dominio, video selezionati e glossario.</p></section>`;
}

async function argomenti(el){
  let A=[];try{A=await (await fetch(import.meta.env.BASE_URL+'dati/biblioteca/argomenti.json')).json()}catch(e){}
  const nomeUnita=a=>{const u=TUTTE.find(x=>x.id===a.id||x.nome===a.unita);return u&&disponibile(u.id)?u:null};
  const livelli=[...new Set(A.map(a=>a.livello))].sort((a,b)=>a-b);
  el.innerHTML=`<section class="bib"><p><a class="back" href="#biblioteca">&larr; Biblioteca</a></p>
   <header class="bhead"><h1>Mappa degli argomenti</h1><p class="lead">Tutto ciò che c’è da imparare, per livello. Toccando un argomento con la lezione pronta la apri.</p></header>
   ${A.length?`<div class="bfilt">${scelta("lv",[{v:"t",nome:"Tutti i livelli"},...livelli.map(l=>({v:String(l),nome:nomeLivello(l)}))],"t")}${scelta("pr",[{v:"0",nome:"Tutti gli argomenti"},{v:"1",nome:"Solo con lezione pronta"}],"0")}</div><div id="mappa"></div>`:`<p class="muted">Impossibile caricare la mappa. Riprova più tardi.</p>`}
   </section>`;
  if(!A.length)return;
  const disegna=()=>{const Lv=el.querySelector("#lv").dataset.v,L=Lv==="t"?null:+Lv,P=el.querySelector("#pr").dataset.v==="1";
    el.querySelector("#mappa").innerHTML=livelli.filter(l=>L===null||l===L).map(l=>{const voci=A.filter(a=>a.livello===l&&(!P||nomeUnita(a)));
      return voci.length?`<h2 class="mapl">${nomeLivello(l)}</h2><div class="plist">${voci.map(a=>{const u=nomeUnita(a);
      return `<${u?`a href="#scuola/${u.id}"`:"div"} class="pcard${u?"":" off"}"><b>${esc(a.titolo)}</b><span class="muted">${esc(a.filone)}</span><span class="intro">${esc(a.descrizione)}</span><span class="tags">${u?"<em>Lezione pronta</em>":"<em>In arrivo</em>"}</span></${u?"a":"div"}>`}).join("")}</div>`:""}).join("")||`<p class="muted">Nessun argomento con questi filtri.</p>`};
  el.querySelector(".bfilt").addEventListener("change",disegna);disegna();
}

function elenco(el){
  el.innerHTML=`<section class="bib"><p><a class="back" href="#biblioteca">&larr; Biblioteca</a></p>
   <header class="bhead"><h1>Partite storiche</h1><p class="lead">Scegli una partita e sfogliala mossa per mossa. Premi «?» su qualsiasi mossa per capirne il perché.</p></header>
   <div class="plist">${PARTITE.map(p=>`<a class="pcard" href="#biblioteca/partita/${p.id}">
     <span class="lv">${pips(p.livello)} ${nomeLivello(p.livello)}</span><b>${esc(p.titolo)}</b>
     <span class="who">${esc(p.bianco)} – ${esc(p.nero)}</span><span class="muted">${esc(p.luogo)}, ${p.anno}</span>
     <span class="intro">${esc(p.intro)}</span>
     <span class="tags">${p.temi.map(t=>`<em>${esc(t)}</em>`).join("")}</span></a>`).join("")}</div></section>`;
}

function vediPartita(el,p){
  const g=new Chess(),fens=[g.fen()],sans=[],ucis=[],cattura=[];
  for(const m of p.mosse.split(" ")){const r=g.move(m);sans.push(r.san);ucis.push(r.from+r.to+(r.promotion||""));cattura.push(!!r.captured);fens.push(g.fen())}
  const pgn=`[White "${p.bianco}"]\n[Black "${p.nero}"]\n[Site "${p.luogo}"]\n[Date "${p.anno}.??.??"]\n\n${p.mosse} *`;
  let pos=0;
  el.innerHTML=`<section class="bib game">
   <p><a class="back" href="#biblioteca/partite">&larr; Partite storiche</a></p>
   <div class="lesson">
    <div><div class="boardbox" id="bb"></div>
     <div class="underboard"><span id="turno" class="turn"></span>
      <span class="ctrl"><button class="btn" id="ini" aria-label="Inizio">&#8676;</button><button class="btn" id="ind" aria-label="Mossa precedente">&larr;</button><button class="btn pri" id="avanti" aria-label="Mossa successiva">&rarr;</button><button class="btn" id="fine" aria-label="Fine">&#8677;</button></span></div></div>
    <div class="sidecol">
     <div class="panel"><span class="kind">${nomeLivello(p.livello)}</span><h2>${esc(p.titolo)}</h2>
      <p class="muted" style="margin:0 0 6px">${esc(p.bianco)} – ${esc(p.nero)} · ${esc(p.luogo)}, ${p.anno}</p>
      <p>${esc(p.intro)}</p>
      <div class="moves" id="mv" role="group" aria-label="Mosse"></div>
      <div class="comment" id="cm" aria-live="polite"></div>
      <div class="actions"><button class="btn why" id="perche" disabled aria-label="Perché questa mossa?"><b>?</b> Perché questa mossa</button>
       <button class="btn" id="analizza">Analizza con Stockfish</button><button class="btn" id="gioca">Gioca da qui</button></div>
      <div class="whybox" id="box"></div>
     </div></div></div></section>`;
  const $=s=>el.querySelector(s);
  const board=new Board($("#bb"),{fen:fens[0],onRender:b=>{const t=b.game.turn();$("#turno").innerHTML=`<i style="background:${t==="w"?"#fbfaf6":"#1b1d1c"}"></i>Muove il ${t==="w"?"Bianco":"Nero"}`}});
  const sp=creaSpiegatore();pulizia.push(()=>sp.chiudi());
  sp.collega($("#perche"),$("#box"),()=>pos>0?{fen:fens[pos-1],uci:ucis[pos-1]}:null);
  function disegna(suono){
    board.game=new Chess(fens[pos]);board.last=pos?[ucis[pos-1].slice(0,2),ucis[pos-1].slice(2,4)]:null;board.arrows=[];board.hl=[];board.render();
    if(suono&&pos)Sound.play(cattura[pos-1]?"capture":"move");
    let h="";sans.forEach((s,i)=>{if(i%2===0)h+=`<span class="n">${i/2+1}.</span>`;h+=`<button class="${i+1===pos?"on":""}" data-p="${i+1}">${it(s)}${p.note[i+1]?" ★":""}</button>`});
    $("#mv").innerHTML=h;$("#mv").querySelectorAll("button").forEach(b=>b.onclick=()=>{pos=+b.dataset.p;disegna(true)});
    const on=$("#mv .on");if(on)on.scrollIntoView({block:"nearest"});
    $("#cm").textContent=pos?(p.note[pos]||""):"Premi → o la freccia della tastiera per avanzare. Le mosse con ★ hanno un commento.";
    $("#cm").hidden=pos>0&&!p.note[pos];
    $("#perche").disabled=pos===0;$("#box").innerHTML="";
    $("#avanti").disabled=pos>=sans.length;$("#ind").disabled=pos===0;
  }
  $("#ini").onclick=()=>{pos=0;disegna()};$("#ind").onclick=()=>{pos=Math.max(0,pos-1);disegna()};
  $("#avanti").onclick=()=>{pos=Math.min(sans.length,pos+1);disegna(true)};$("#fine").onclick=()=>{pos=sans.length;disegna()};
  $("#analizza").onclick=()=>analizzaPartita(pgn);
  $("#gioca").onclick=()=>giocaPosizione(fens[pos]);
  const tasti=e=>{if(/INPUT|TEXTAREA/.test(document.activeElement?.tagName))return;
    if(e.key==="ArrowRight"){pos=Math.min(sans.length,pos+1);disegna(true);e.preventDefault()}
    else if(e.key==="ArrowLeft"){pos=Math.max(0,pos-1);disegna();e.preventDefault()}};
  document.addEventListener("keydown",tasti);pulizia.push(()=>document.removeEventListener("keydown",tasti));
  disegna();
}
