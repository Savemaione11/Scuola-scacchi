/* Area «Oggi» (id interno «home»): l'unica pagina che dice cosa fare adesso.
   Lezione da fare o riprendere, piano per il tempo disponibile, puzzle del giorno e settimana.
   Le altre aree si raggiungono solo dal menu, così ogni cosa ha un posto solo. */
import "./home.css";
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
import {andamento,partiteGiocate} from "../gioca/api.js";
import {testFatto} from "../allenamento/api.js";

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
  const vf=unita?null:verificaPronta(progress);
  const passo=unita?store.get("scuola.passo."+unita.id,0):0;
  const fatte=progress.done.length,tot=TUTTE.length;
  const cap=unita?CAPITOLI.find(c=>c.n===unita.cap):null;
  const capFatte=cap?cap.u.filter(([,id])=>progress.done.includes(id)).length:0;
  const tr=traguardi({lezioni:fatte,giorni,capitoli:CAPITOLI.filter(c=>c.u.every(([,id])=>progress.done.includes(id))).length});
  el.innerHTML=`<div class="hm">
   <header class="hm-testa"><h1>${saluto}${nome?", "+esc(nome):""}</h1><p class="muted">${data}</p>
    <div class="pill hm-fuoco${giorni>1?" vivo":""}" title="Giorni consecutivi in cui hai aperto la scuola">${img3d("fuoco","i3d sm")}<span><span data-conta>${giorni}</span> ${giorni===1?"giorno":"giorni"} di fila</span></div></header>
   ${primoPasso(fatte)}
   <div class="hm-griglia">
    <section class="card hm-lez">
     <div class="miniboard boardbox" id="hmMini" aria-hidden="true"></div>
     <div class="hm-corpo">
      <p class="hm-ora">${unita?(passo>0?"Riprendi da qui":"Ora tocca a te"):vf?"Ora tocca a te":"Percorso completato"}</p>
      <h2>${unita?esc(unita.nome):vf?esc(vf.titolo):"Hai finito tutte le lezioni"}</h2>
      <p class="muted">${unita?`Lezione ${unita.num} · ${esc(unita.capitolo)}`:vf?`Capitolo ${vf.cap} · ${esc(vf.capitolo)}: supera la verifica per sbloccare il capitolo dopo`:"Ripassa e allenati per non perdere la mano."}</p>
      ${cap?`<div class="hm-cap" title="Lezioni del capitolo completate"><span class="bar"><i style="width:${capFatte/cap.u.length*100}%"></i></span><span>${capFatte}/${cap.u.length}</span></div>`:""}
      <a class="btn pri big" href="${unita?"#scuola/"+unita.id:vf?"#scuola/"+vf.id:"#allenamento"}">${unita?(passo>0?"Riprendi la lezione":"Inizia la lezione"):vf?"Inizia la verifica":"Vai all'Allenamento"} <span aria-hidden="true">→</span></a>
     </div>
    </section>
    <section class="card hm-puz" id="hmPuz"><p class="muted carica">Carico il puzzle del giorno…</p></section>
    <section class="card hm-serie">
     <div class="hm-sett" aria-label="La tua settimana">${settimana(elenco).map(g=>`<span class="${g.on?"on":""}${g.oggi?" oggi":""}"><i></i>${g.l.toUpperCase()}</span>`).join("")}</div>
     <div class="hm-perc"><span class="bar"><i style="width:${fatte/tot*100}%"></i></span><span><b data-conta>${fatte}</b>/${tot} lezioni${due?` · <a href="#allenamento/ripasso">${due} ripass${due===1?"o":"i"} da fare</a>`:""}</span></div>
     ${vetrina(tr)}
     ${partiteRiga()}
    </section>
    <section class="card hm-all">
     <div class="hm-tempo"><h2>Il tuo piano di oggi</h2>${scelta("tmenu",vociTempo(store.get("scuola.minuti",30)),String(store.get("scuola.minuti",30)))}</div>
     <div class="hm-lista" id="piano"></div>
    </section>
   </div></div>`;
  festeggia(el,tr);
  const mb=new Board(el.querySelector("#hmMini"),{fen:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"});
  if(unita&&disponibile(unita.id))import("../scuola/lessons/index.js").then(m=>m.carica(unita.id)).then(u=>{if(!vivo)return;const c=u.copertina||{};if(c.fen)mb.setFen(c.fen);mb.arrows=c.arrows||[];mb.hl=c.hl||[];mb.render()}).catch(()=>{});
  const pianoEl=el.querySelector("#piano");
  const mostra=()=>{
    const blocchi=componiSessione(store.get("scuola.minuti",30),{lezioneFinita:!unita,passo,unita:unita||undefined});
    pianoEl.innerHTML=blocchi.map((x,i)=>`<a href="${x.href}"><span class="hm-n">${i+1}</span><span class="tx"><b>${esc(x.titolo)}</b><span>${esc(x.nota)}</span></span><span class="muted">${x.min} min</span></a>`).join("");
  };
  el.querySelector("#tmenu").addEventListener("change",e=>{store.set("scuola.minuti",+e.currentTarget.dataset.v);mostra()});
  mostra();
  collegaFen(el);
  puzzleDelGiorno(el.querySelector("#hmPuz"));
}
/* Il primo passo scelto nel benvenuto («Conosco le regole» → test d'ingresso, «Gioco già spesso» → una partita):
   resta in cima a Oggi finché non è fatto. Chi è alle prime armi ha già la prima lezione in evidenza. */
function primoPasso(fatte){
  const e=store.get("profilo.esperienza","");
  let x=null;
  try{
    if(e==="regole"&&!testFatto())x={em:"🎯",t:"Il test d'ingresso",n:"12 puzzle senza aiuti trovano il tuo punto di partenza. Poi lezioni ed esercizi si adattano a te.",h:"#puzzle/ingresso",b:"Fai il test"};
    else if(e==="gioco"&&!partiteGiocate()&&!fatte)x={em:"⚔️",t:"Una partita contro il computer",n:"Dalla revisione capisco i tuoi punti deboli e ti propongo le lezioni giuste.",h:"#gioca",b:"Gioca"};
  }catch(err){x=null}
  return x?`<a class="card hm-primo" href="${x.h}"><span class="hm-primo-e" aria-hidden="true">${x.em}</span><span class="hm-primo-t"><small>Il tuo primo passo</small><b>${x.t}</b><span class="muted">${x.n}</span></span><span class="btn pri">${x.b} <span aria-hidden="true">→</span></span></a>`:"";
}
/* una riga sulle partite rivedute: la precisione dell'ultima e il confronto con la media */
function partiteRiga(){
  let a=[];try{a=andamento(6).filter(x=>x.precisione!=null)}catch(e){a=[]}
  if(!a.length)return "";
  const u=a[a.length-1],prima=a.slice(0,-1),m=prima.length?Math.round(prima.reduce((s,x)=>s+x.precisione,0)/prima.length):null;
  const conf=m==null?"":u.precisione>m+2?` (meglio della tua media, ${m}%)`:u.precisione<m-2?` (sotto la tua media, ${m}%)`:"";
  return `<p class="muted">Ultima partita: <a href="#gioca/rivedi/${encodeURIComponent(u.id)}">${u.precisione}% di precisione</a>${conf}</p>`;
}
const MINUTI=[10,15,20,30,45,60,90,120];
const vociTempo=m=>(MINUTI.includes(m)?MINUTI:[...MINUTI,m].sort((a,b)=>a-b)).map(x=>({v:String(x),nome:x+" minuti"}));
export function unmount(){vivo=false}

async function puzzleDelGiorno(box){
  let lista=[];
  try{lista=await (await fetch(import.meta.env.BASE_URL+"dati/biblioteca/posizioni.json")).json()}catch(e){}
  if(!vivo||!box.isConnected)return;
  lista=lista.filter(p=>p.soluzione&&p.soluzione.split(" ").length===1);
  if(!lista.length){box.innerHTML=`<h2>Puzzle del giorno</h2><p class="muted">Non riesco a caricarlo adesso. <a href="#puzzle">Vai ai puzzle</a>.</p>`;return}
  const p=lista[hashGiorno()%lista.length];
  const fatto=store.get("scuola.puzzleGiorno",null);
  const g0=new Chess(p.fen),turno=g0.turn()==="w"?"Bianco":"Nero";
  const giuste=[p.soluzione.slice(0,4),...(p.mosse_giuste||[]).map(m=>String(m).slice(0,4))];
  box.innerHTML=`<div class="hm-pz"><div class="boardbox" id="hmPb"></div>
   <div class="hm-pzt"><h2>Puzzle del giorno</h2><p class="eyebrow">${esc(p.titolo||"Trova la mossa")}</p><p id="hmPm">Muove il <b>${turno}</b>. Trova la mossa migliore.</p><div class="actions"><a class="btn" href="#puzzle">Altri puzzle</a></div></div></div>`;
  const b=new Board(box.querySelector("#hmPb"),{fen:p.fen,orient:g0.turn()});
  const msg=box.querySelector("#hmPm");
  const chiudi=(ok,ora)=>{b.interactive=false;store.set("scuola.puzzleGiorno",{giorno:oggi(),ok});box.classList.add(ok?"ok":"ko");if(ora)box.classList.add("ora");msg.innerHTML=(ok?"<b>Giusto!</b> ":"<b>Non questa.</b> La mossa era "+esc(p.soluzione.slice(0,2)+"–"+p.soluzione.slice(2,4))+". ")+esc(p.spiegazione||"")};
  if(fatto&&fatto.giorno===oggi()){b.play(p.soluzione);chiudi(fatto.ok);return}
  b.interactive=true;b.render();
  b.onMove=(from,to)=>{if(!b.interactive)return;const uci=from+to;b.play(uci+(b.game.get(from)&&b.game.get(from).type==="p"&&(to[1]==="8"||to[1]==="1")?"q":""));chiudi(giuste.includes(uci),true)};
}
