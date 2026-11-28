/* Area «Home»: la pagina d'ingresso. Lezione del giorno, puzzle del giorno, giorni di fila,
   allenamento consigliato e scorciatoie verso le altre aree. */
import "./home.css";
import {store} from "../../core/store.js";
import {Board} from "../../core/board.js";
import {Chess} from "chess.js";
import {img3d} from "../../core/icons.js";
import {nomeLivello} from "../../core/livelli.js";
import {TUTTE,LEVELS} from "../scuola/curriculum.js";
import {prossimaUnita} from "../scuola/index.js";
import {disponibile} from "../scuola/lessons/index.js";
import {proponi} from "../allenamento/api.js";
import {collegaFen} from "../../core/anteprima.js";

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
const hashGiorno=()=>{let h=0;for(const c of oggi())h=(h*31+c.charCodeAt(0))>>>0;return h};

let vivo=false;
export function mount(el){
  vivo=true;
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  const due=Object.values(progress.reviews).filter(r=>r<=Date.now()).length;
  const h=new Date().getHours();
  const saluto=h<5?"Buonanotte":h<13?"Buongiorno":h<18?"Buon pomeriggio":"Buonasera";
  const nome=store.get("profilo.nome","");
  let data=new Date().toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"});data=data[0].toUpperCase()+data.slice(1);
  const {n:giorni,giorni:elenco}=serie();
  const prossima=prossimaUnita(progress);
  const unita=prossima?TUTTE.find(u=>u.id===prossima.id):null;
  const passo=unita?store.get("scuola.passo."+unita.id,0):0;
  const fatte=progress.done.length,tot=LEVELS.reduce((a,l)=>a+l.u.length,0);
  let piano=[];try{piano=proponi(20).slice(0,3)}catch(e){}
  el.innerHTML=`<div class="hm">
   <header class="hm-testa"><div><p class="muted">${data}</p><h1>${saluto}${nome?", "+esc(nome):""}</h1></div>
    <div class="pill" title="Giorni consecutivi in cui hai aperto la scuola">${img3d("fuoco","i3d sm")}<span>${giorni} ${giorni===1?"giorno":"giorni"} di fila</span></div></header>
   <div class="hm-griglia">
    <section class="card hm-lez">
     <div class="miniboard boardbox" id="hmMini" aria-hidden="true"></div>
     <div class="hm-corpo">
      <p class="eyebrow">Lezione del giorno${unita?" · "+nomeLivello(unita.livello):""}</p>
      <h2>${unita?esc(unita.nome):"Percorso completato"}</h2>
      <p class="muted">${unita?(passo>0?"Hai già cominciato: riprendi da dove eri.":"10 passi, circa 10 minuti."):"Hai finito le unità disponibili: ripassa e allenati."}</p>
      <a class="btn pri big" href="${unita?"#scuola/"+unita.id:"#allenamento"}">${unita?(passo>0?"Riprendi la lezione":"Inizia la lezione"):"Vai ad Allenati"}</a>
     </div>
    </section>
    <section class="card hm-puz" id="hmPuz"><p class="muted">Carico il puzzle del giorno…</p></section>
    <section class="card hm-serie">
     <h2>La tua settimana</h2>
     <div class="hm-sett">${settimana(elenco).map(g=>`<span class="${g.on?"on":""}${g.oggi?" oggi":""}"><i></i>${g.l.toUpperCase()}</span>`).join("")}</div>
     <p class="muted">${fatte} unità su ${tot} completate${due?` · <a href="#allenamento">${due} ripass${due===1?"o":"i"} da fare</a>`:""}</p>
    </section>
    <section class="card hm-all">
     <h2>Allenamento consigliato</h2>
     <div class="hm-lista">${piano.length?piano.map(x=>`<a href="${x.href}" data-fen="6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1" data-txt="Un esempio di puzzle"><span class="tx"><b>${esc(x.titolo)}</b><span>${esc(x.nota)}</span></span><span class="muted">${x.min} min</span></a>`).join(""):`<a href="#allenamento" data-fen="6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1" data-txt="Un esempio di puzzle"><span class="tx"><b>Puzzle su misura</b><span>Scelti sui temi che hai provato meno</span></span></a>`}</div>
    </section>
    <section class="hm-vai">
     <a class="card" href="#gioca" data-fen="rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2" data-txt="Una partita contro il computer">${img3d("gioca","i3d sm")}<b>Gioca e analizza</b><span class="muted">Una partita contro il computer</span></a>
     <a class="card" href="#aperture" data-fen="r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4" data-txt="Partita Italiana">${img3d("aperture","i3d sm")}<b>Aperture</b><span class="muted">Scegli cosa giocare</span></a>
     <a class="card" href="#biblioteca" data-fen="r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 0 9" data-txt="Studia per argomento">${img3d("biblioteca","i3d sm")}<b>Biblioteca</b><span class="muted">Studia per argomento</span></a>
    </section>
   </div></div>`;
  const mb=new Board(el.querySelector("#hmMini"),{fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"});
  if(unita&&disponibile(unita.id))import("../scuola/lessons/index.js").then(m=>m.carica(unita.id)).then(u=>{if(!vivo)return;const c=u.copertina||{};if(c.fen)mb.setFen(c.fen);mb.arrows=c.arrows||[];mb.hl=c.hl||[];mb.render()}).catch(()=>{});
  collegaFen(el);
  puzzleDelGiorno(el.querySelector("#hmPuz"));
}
export function unmount(){vivo=false}

async function puzzleDelGiorno(box){
  let lista=[];
  try{lista=await (await fetch(import.meta.env.BASE_URL+"dati/biblioteca/posizioni.json")).json()}catch(e){}
  if(!vivo||!box.isConnected)return;
  lista=lista.filter(p=>p.soluzione&&p.soluzione.split(" ").length===1);
  if(!lista.length){box.innerHTML=`<h2>Puzzle del giorno</h2><p class="muted">Non riesco a caricarlo adesso. <a href="#allenamento">Vai ai puzzle</a>.</p>`;return}
  const p=lista[hashGiorno()%lista.length];
  const fatto=store.get("scuola.puzzleGiorno",null);
  const g0=new Chess(p.fen),turno=g0.turn()==="w"?"Bianco":"Nero";
  const giuste=[p.soluzione.slice(0,4),...(p.mosse_giuste||[]).map(m=>String(m).slice(0,4))];
  box.innerHTML=`<h2>Puzzle del giorno</h2>
   <div class="hm-pz"><div class="boardbox" id="hmPb"></div>
   <div class="hm-pzt"><p class="eyebrow">${esc(p.titolo||"Trova la mossa")}</p><p id="hmPm">Muove il <b>${turno}</b>. Trova la mossa migliore.</p><div class="actions"><a class="btn" href="#allenamento">Altri puzzle</a></div></div></div>`;
  const b=new Board(box.querySelector("#hmPb"),{fen:p.fen,orient:g0.turn()});
  const msg=box.querySelector("#hmPm");
  const chiudi=ok=>{b.interactive=false;store.set("scuola.puzzleGiorno",{giorno:oggi(),ok});msg.innerHTML=(ok?"<b>Giusto!</b> ":"<b>Non questa.</b> La mossa era "+esc(p.soluzione.slice(0,2)+"–"+p.soluzione.slice(2,4))+". ")+esc(p.spiegazione||"")};
  if(fatto&&fatto.giorno===oggi()){b.play(p.soluzione);chiudi(fatto.ok);return}
  b.interactive=true;b.render();
  b.onMove=(from,to)=>{if(!b.interactive)return;const uci=from+to;b.play(uci+(b.game.get(from)&&b.game.get(from).type==="p"&&(to[1]==="8"||to[1]==="1")?"q":""));chiudi(giuste.includes(uci))};
}
