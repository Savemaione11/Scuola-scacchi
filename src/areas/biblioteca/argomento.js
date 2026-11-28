/* Pagina di studio di un argomento: testo, esempi sulla scacchiera (da risolvere o da sfogliare),
   collegamenti con gli altri argomenti, lezione della Scuola e puzzle sul tema. */
import {Chess} from "chess.js";
import {Board} from "../../core/board.js";
import {Sound} from "../../core/sound.js";
import {it} from "../../core/notation.js";
import {nomeLivello,pips} from "../../core/livelli.js";
import {avviso} from "../../core/avviso.js";
import {TUTTE} from "../scuola/curriculum.js";
import {disponibile} from "../scuola/lessons/index.js";
import {giocaPosizione} from "../gioca/api.js";
import {trovaPartita} from "./partite.js";
import {trovaSezione} from "./sezioni.js";
import {caricaPosizioni,studiato,salvato,alterna,visto} from "./dati.js";
import {anima} from "./mini.js";

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const unitaDi=a=>{const u=TUTTE.find(x=>x.id===a.id||x.nome===a.unita||x.nome===a.titolo);return u&&disponibile(u.id)?u:null};
const NOMI_TEMA={mateIn1:"Matto in una",mateIn2:"Matto in due",mateIn3:"Matto in tre",mateIn5:"Matto lungo",fork:"Doppio attacco",pin:"Inchiodatura",skewer:"Infilata",discoveredAttack:"Attacco di scoperta",
  deflection:"Deviazione",attraction:"Attrazione",clearance:"Sgombero",interference:"Interferenza",sacrifice:"Sacrificio",promotion:"Promozione",advancedPawn:"Pedone avanzato",quietMove:"Mossa tranquilla",
  pawnEndgame:"Finale di pedoni",rookEndgame:"Finale di Torre",endgame:"Finale",crushing:"Colpo decisivo",advantage:"Vantaggio",equality:"Salvare la patta",hangingPiece:"Pezzo in presa",capturingDefender:"Eliminare il difensore",
  intermezzo:"Mossa intermedia",trappedPiece:"Pezzo intrappolato",backRankMate:"Matto del corridoio",xRayAttack:"Raggio X",smotheredMate:"Matto soffocato",exposedKing:"Re esposto",attackingF2F7:"Attacco a f7",bishopEndgame:"Finale d'Alfiere",
  knightEndgame:"Finale di Cavallo",queenEndgame:"Finale di Donna",defensiveMove:"Difesa",zugzwang:"Zugzwang",middlegame:"Mediogioco",opening:"Apertura",long:"Calcolo lungo",veryLong:"Calcolo molto lungo"};

/* Il testo: paragrafi, con le case (e4, Cf3, …) che si accendono sulla scacchiera. */
const conCase=t=>esc(t).replace(/(^|[^\wÀ-ÿ])([RDTAC]?x?)([a-h][1-8])(?![\w])/g,(m,pre,pz,sq)=>`${pre}<button type="button" class="bk-sq" data-sq="${sq}">${pz}${sq}</button>`);
const paragrafi=t=>String(t||"").split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean);

export async function paginaArgomento(el,a,D){
  visto(a.id);try{sessionStorage.setItem("biblioteca.da",a.id)}catch(e){}
  const s=trovaSezione(a.sez),pv=D.anteprime.arg[a.id]||{},u=unitaDi(a);
  const tema=a.temi.find(t=>!["middlegame","opening"].includes(t));
  const prima=a.prerequisiti.map(id=>D.per[id]).filter(Boolean),dopo=a.dopo.map(id=>D.per[id]).filter(Boolean);
  const vicini=D.A.filter(x=>x.sez===a.sez&&x.id!==a.id&&!a.prerequisiti.includes(x.id)&&!a.dopo.includes(x.id)).sort((x,y)=>Math.abs(x.livello-a.livello)-Math.abs(y.livello-a.livello)).slice(0,6);
  const nodo=(x,cl="")=>{const sx=trovaSezione(x.sez);return `<a class="bk-node ${cl}${studiato(x.id)?" done":""}" href="#biblioteca/a/${x.id}" style="--sc:var(--c-${sx.c})"><i aria-hidden="true">${sx.emoji}</i><span>${esc(x.titolo)}</span>${studiato(x.id)?"<em>✓</em>":""}</a>`};
  const testo=paragrafi(a.spiegazione);

  el.innerHTML=`<section class="bib bk-topic" style="--sc:var(--c-${s.c})">
   <nav class="bk-crumb"><a href="#biblioteca">Biblioteca</a><span aria-hidden="true">›</span><a href="#biblioteca/s/${s.id}">${s.emoji} ${esc(s.nome)}</a></nav>
   <div class="bk-tg">
    <header class="ahead bk-th1"><div><h1>${esc(a.titolo)}</h1>
      <div class="bk-meta"><span class="bk-lv">${pips(a.livello)} ${nomeLivello(a.livello)}</span>
       <button class="bk-tog" id="studiato" aria-pressed="${studiato(a.id)}">${studiato(a.id)?"✓ Studiato":"○ Segna come studiato"}</button>
       <button class="bk-tog" id="salva" aria-pressed="${salvato(a.id)}">${salvato(a.id)?"🔖 Salvato":"🔖 Salva per dopo"}</button></div>
      <p class="bk-lead">${esc(a.descrizione)}</p></div></header>
    <div class="bk-read">
      ${testo.length?testo.map((p,i)=>`<p${i===0?' class="first"':""}>${conCase(p)}</p>`).join(""):`<p class="muted">La spiegazione di questo argomento è in preparazione. Intanto puoi partire dagli esempi e dagli argomenti collegati.</p>`}
    </div>
    <aside class="bk-lab" id="lab" aria-label="Esempi sulla scacchiera"></aside>
    <div class="bk-links">
      <div class="bk-go">
       ${u?`<a class="bk-act" href="#scuola/${u.id}"><i aria-hidden="true">📘</i><b>Fai la lezione</b><small>Spiegazione guidata ed esercizi nella Scuola</small></a>`:""}
       ${tema?`<a class="bk-act" href="#allenamento/tema/${encodeURIComponent(tema)}"><i aria-hidden="true">🧩</i><b>Allenati sul tema</b><small>Puzzle: ${esc(NOMI_TEMA[tema]||tema)}</small></a>`:""}
       <a class="bk-act" href="#biblioteca/s/${s.id}"><i aria-hidden="true">${s.emoji}</i><b>Tutta la sezione</b><small>${esc(s.nome)}</small></a>
      </div>
      <h2 class="bk-h2">🕸️ Dove si colloca</h2>
      <div class="bk-flow">
       <div class="bk-col"><h3>Parte da</h3>${prima.length?prima.map(x=>nodo(x)).join(""):`<p class="muted">Nessun prerequisito: si può partire da qui.</p>`}</div>
       <div class="bk-col me"><h3>Stai studiando</h3><span class="bk-node cur" style="--sc:var(--c-${s.c})"><i aria-hidden="true">${s.emoji}</i><span>${esc(a.titolo)}</span></span></div>
       <div class="bk-col"><h3>Porta a</h3>${dopo.length?dopo.map(x=>nodo(x)).join(""):`<p class="muted">È un punto d'arrivo.</p>`}</div>
      </div>
      ${vicini.length?`<h2 class="bk-h2">${s.emoji} Nella stessa sezione</h2><div class="bk-near">${vicini.map(x=>nodo(x)).join("")}</div>`:""}
    </div>
   </div></section>`;
  const $=q=>el.querySelector(q);
  $("#studiato").onclick=e=>{const on=alterna("studiati",a.id);e.currentTarget.setAttribute("aria-pressed",on);e.currentTarget.textContent=on?"✓ Studiato":"○ Segna come studiato";if(on)avviso("Segnato come studiato")};
  $("#salva").onclick=e=>{const on=alterna("salvati",a.id);e.currentTarget.setAttribute("aria-pressed",on);e.currentTarget.textContent=on?"🔖 Salvato":"🔖 Salva per dopo"};

  /* ---------- Il laboratorio: esempi sulla scacchiera ---------- */
  const lab=$("#lab"),pul=[];
  const P=pv.pos?.length?await caricaPosizioni():{};
  if(!el.isConnected)return ()=>{};
  const esempi=[
    ...(pv.pos||[]).map(id=>P[id]).filter(Boolean).map(x=>({tipo:"pos",fen:x.fen,sol:String(x.soluzione||"").split(/[ ,]+/).filter(Boolean),giuste:x.mosse_giuste||[],titolo:x.titolo,spieg:x.spiegazione,esito:x.esito})),
    ...(pv.lic||[]).map(x=>({tipo:"pos",fen:x.f,sol:x.m,giuste:[],titolo:NOMI_TEMA[x.t]||"Trova la mossa migliore"})),
    ...(pv.par||[]).map(trovaPartita).filter(Boolean).map(p=>({tipo:"par",p}))
  ];
  if(!esempi.length&&pv.p)esempi.push({tipo:"demo",p:pv.p});
  if(!esempi.length){lab.innerHTML=`<div class="bk-empty"><span aria-hidden="true">${s.emoji}</span><p>Per questo argomento non ci sono ancora esempi sulla scacchiera.${u?" Li trovi nella lezione della Scuola.":""}</p></div>`;lab.classList.add("vuoto")}
  else{
    const etichetta=(x,i)=>x.tipo==="par"?`📜 ${esc(x.p.bianco.split(" ").pop())} ${x.p.anno}`:x.tipo==="demo"?"♟️ Esempio":`🧩 ${esempi.slice(0,i+1).filter(y=>y.tipo==="pos").length}`;
    lab.innerHTML=`<div class="bk-lh"><h2>♟️ Sulla scacchiera</h2><small>${esempi.some(x=>x.tipo==="pos")?"Prova a risolvere, poi guarda la soluzione":esempi.some(x=>x.tipo==="par")?"Sfoglia le mosse della partita":"Guarda l'esempio"}</small></div>
      ${esempi.length>1?`<div class="bk-tabs" role="tablist">${esempi.map((x,i)=>`<button role="tab" data-i="${i}" aria-selected="${i===0}">${etichetta(x,i)}</button>`).join("")}</div>`:""}
      <div class="boardbox" id="lb"></div><div id="lx"></div>`;
    let ferma=null;
    const apri=i=>{if(ferma)ferma();ferma=null;
      lab.querySelectorAll(".bk-tabs button").forEach(b=>b.setAttribute("aria-selected",String(+b.dataset.i===i)));
      const x=esempi[i];ferma=x.tipo==="pos"?problema(lab,x):x.tipo==="par"?partita(lab,x.p):demo(lab,x.p)};
    lab.querySelector(".bk-tabs")?.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b){apri(+b.dataset.i);b.scrollIntoView({inline:"nearest",block:"nearest"})}});
    apri(0);pul.push(()=>ferma&&ferma());
  }
  /* le case citate nel testo si accendono sulla scacchiera degli esempi */
  const accendi=sq=>{const b=lab.querySelector(`.sq[data-sq="${sq}"]`);lab.querySelectorAll(".sq.bk-ref").forEach(x=>x.classList.remove("bk-ref"));if(b)b.classList.add("bk-ref")};
  const read=$(".bk-read");
  read.addEventListener("pointerover",e=>{const b=e.target.closest(".bk-sq");if(b)accendi(b.dataset.sq)});
  read.addEventListener("pointerout",e=>{if(e.target.closest(".bk-sq"))accendi(null)});
  read.addEventListener("click",e=>{const b=e.target.closest(".bk-sq");if(!b)return;accendi(b.dataset.sq);const r=lab.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)lab.scrollIntoView({behavior:"smooth",block:"center"});setTimeout(()=>accendi(null),2500)});
  return ()=>pul.forEach(f=>f());
}

/* Un esempio da risolvere: si muove sulla scacchiera, con aiuto e soluzione. */
function problema(lab,x){
  const box=lab.querySelector("#lb"),info=lab.querySelector("#lx");
  const lato=x.fen.split(" ")[1]==="b"?"b":"w",chi=lato==="w"?"il Bianco":"il Nero";
  const board=new Board(box,{fen:x.fen,orient:lato});board.interactive=true;
  let i=0,fatto=false,timer=null;
  const msg=(cl,t)=>{info.querySelector(".fb").className="fb "+cl;info.querySelector(".fb").innerHTML=t};
  info.innerHTML=`<p class="bk-xt"><b>${esc(x.titolo||"Trova la mossa migliore")}</b></p><div class="fb info">Muove ${chi}. Trova la mossa migliore${x.esito==="patta"?" per salvare la partita":""}.</div>
    <div class="bk-ctl"><button class="btn" id="aiuto">💡 Aiuto</button><button class="btn" id="sol">👁️ Soluzione</button><button class="btn" id="ric">↺ Da capo</button><button class="btn" id="gioca">⚔️ Gioca da qui</button></div><div class="bk-sp" id="sp"></div>`;
  const fine=()=>{fatto=true;board.interactive=false;board.render();msg("ok","✓ Risolto!");if(x.spieg)info.querySelector("#sp").innerHTML=`<p>${esc(x.spieg)}</p>`};
  const risposta=()=>{if(i>=x.sol.length){fine();return}timer=setTimeout(()=>{board.play(x.sol[i]);i++;if(i>=x.sol.length)fine();else msg("info","Bene! Continua.")},450)};
  board.onMove=(from,to,mv)=>{
    if(fatto)return;const uci=from+to+(mv.promotion?mv.promotion:"");const att=x.sol[i]||"";
    const g=new Chess(board.game.fen());g.move({from,to,promotion:mv.promotion||"q"});
    const giusta=uci.slice(0,4)===att.slice(0,4)||(i===0&&x.giuste.some(m=>m.slice(0,4)===uci.slice(0,4)))||g.in_checkmate();
    if(!giusta){board.flashSq(to,"flashbad");msg("bad","Non è questa. Riprova, oppure chiedi un aiuto.");return}
    board.play(uci);i++;
    if(g.in_checkmate()||uci.slice(0,4)!==att.slice(0,4)){fine();return}
    risposta();
  };
  info.querySelector("#aiuto").onclick=()=>{if(fatto||!x.sol[i])return;board.hl=[x.sol[i].slice(0,2)];board.render();msg("info","Il pezzo da muovere è evidenziato.")};
  info.querySelector("#sol").onclick=()=>{if(fatto)return;clearTimeout(timer);board.interactive=false;
    const passo=()=>{if(i>=x.sol.length){fine();msg("info","Ecco la soluzione.");return}board.play(x.sol[i]);i++;timer=setTimeout(passo,700)};passo()};
  info.querySelector("#ric").onclick=()=>{clearTimeout(timer);i=0;fatto=false;board.setFen(x.fen);board.hl=[];board.interactive=true;board.render();msg("info",`Muove ${chi}. Trova la mossa migliore.`);info.querySelector("#sp").innerHTML=""};
  info.querySelector("#gioca").onclick=()=>giocaPosizione(board.game.fen());
  return ()=>clearTimeout(timer);
}

/* Una partita d'esempio: si sfoglia dal momento commentato, con le note. */
function partita(lab,p){
  const box=lab.querySelector("#lb"),info=lab.querySelector("#lx");
  const g=new Chess(),fens=[g.fen()],ucis=[],sans=[];
  for(const m of p.mosse.split(" ")){const r=g.move(m);if(!r)break;ucis.push(r.from+r.to);sans.push(r.san);fens.push(g.fen())}
  const note=Object.keys(p.note||{}).map(Number).sort((a,b)=>a-b);
  let pos=note.find(n=>n>=8)??0;
  const board=new Board(box,{fen:fens[pos]});
  info.innerHTML=`<p class="bk-xt"><b>${esc(p.titolo)}</b><br><small class="muted">${p.titolo.includes(p.bianco.split(" ").pop())?"":`${esc(p.bianco)} – ${esc(p.nero)} · `}${esc(p.luogo)}, ${p.anno}</small></p>
    <div class="bk-ctl"><button class="btn" id="ind" aria-label="Mossa precedente">←</button><span class="bk-mv" id="mv"></span><button class="btn pri" id="av" aria-label="Mossa successiva">→</button>${note.length>1?`<button class="btn" id="nota">★ Nota seguente</button>`:""}</div>
    <div class="comment" id="cm"></div>
    <div class="bk-ctl"><a class="btn" href="#biblioteca/partita/${p.id}">📜 Partita completa</a></div>`;
  const disegna=suono=>{board.game=new Chess(fens[pos]);board.last=pos?[ucis[pos-1].slice(0,2),ucis[pos-1].slice(2,4)]:null;board.render();
    if(suono&&pos)Sound.play("move");
    info.querySelector("#mv").textContent=pos?`${Math.ceil(pos/2)}.${pos%2?"":".."} ${it(sans[pos-1])}`:"Inizio";
    const c=info.querySelector("#cm");c.textContent=p.note?.[pos]||(pos?"":p.intro);c.hidden=!c.textContent};
  info.querySelector("#ind").onclick=()=>{pos=Math.max(0,pos-1);disegna()};
  info.querySelector("#av").onclick=()=>{pos=Math.min(sans.length,pos+1);disegna(true)};
  const n=info.querySelector("#nota");if(n)n.onclick=()=>{pos=note.find(x=>x>pos)??note[0];disegna(true)};
  disegna();return ()=>{};
}

/* Un diagramma dimostrativo che si ripete da solo. */
function demo(lab,p){
  const box=lab.querySelector("#lb");box.classList.add("bk-demo");
  lab.querySelector("#lx").innerHTML=p.m?.length?`<p class="muted bk-xt">Le mosse si ripetono da sole.</p>`:"";
  return anima(box,p,1100);
}
