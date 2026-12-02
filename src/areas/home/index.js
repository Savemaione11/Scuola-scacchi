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
  const mese=new Date().toLocaleDateString("it-IT",{month:"short"}).replace(".","");
  const {n:giorni,giorni:elenco}=serie();
  const prossima=prossimaUnita(progress);
  const unita=prossima?TUTTE.find(u=>u.id===prossima.id):null;
  const vf=unita?null:verificaPronta(progress);
  const passo=unita?store.get("scuola.passo."+unita.id,0):0;
  const fatte=progress.done.length,tot=TUTTE.length;
  const cap=unita?CAPITOLI.find(c=>c.n===unita.cap):null;
  const capFatte=cap?cap.u.filter(([,id])=>progress.done.includes(id)).length:0;
  const tr=traguardi({lezioni:fatte,giorni,capitoli:CAPITOLI.filter(c=>c.u.every(([,id])=>progress.done.includes(id))).length});
  const azione=unita?(passo>0?"Riprendi la lezione":"Inizia la lezione"):vf?"Inizia la verifica":"Vai all'Allenamento";
  const href=unita?"#scuola/"+unita.id:vf?"#scuola/"+vf.id:"#allenamento";
  const titolo=unita?unita.nome:vf?vf.titolo:"Hai finito tutte le lezioni";
  const dove=unita?`Lezione ${unita.num} · ${unita.capitolo}`:vf?`Capitolo ${vf.cap} · ${vf.capitolo}`:"Ripassa e allenati per non perdere la mano";
  el.innerHTML=`<div class="og">
   <header class="og-testa">
    <div class="og-cal" title="${data}"><span>${mese}</span><b>${new Date().getDate()}</b></div>
    <div class="og-ciao"><h1>${saluto}${nome?`, ${esc(nome)}`:""}</h1></div>
    <div class="og-serie${giorni>1?" accesa":""}" title="Giorni consecutivi in cui hai aperto l'app">
     <span class="og-serie-n">${FIAMMA}<b data-conta>${giorni}</b></span><span class="og-serie-t">${giorni===1?"giorno":"giorni"}<br>di fila</span>
     <span class="og-sett" aria-hidden="true">${settimana(elenco).map(x=>`<i class="${x.on?"on":""}${x.oggi?" oggi":""}">${x.on?FIAMMA:""}<small>${x.l}</small></i>`).join("")}</span>
    </div>
   </header>
   ${primoPasso(fatte)}
   <div class="og-griglia">
    <div class="og-col">
     <section class="og-ora" aria-labelledby="ogT">
      <p class="og-k">${unita&&passo>0?"Dove eri rimasto":"La prossima lezione"}</p>
      <h2 id="ogT">${esc(titolo)}</h2>
      <p class="og-dove">${esc(dove)}</p>
      ${cap?`<div class="og-cap" title="Lezioni del capitolo completate"><span class="og-case" aria-hidden="true">${cap.u.map((_,i)=>`<i${i<capFatte?' class="on"':""}></i>`).join("")}</span><span>${capFatte} di ${cap.u.length}</span></div>`:""}
      <a class="btn pri big" href="${href}">${azione}</a>
     </section>
     <section class="og-piano" aria-labelledby="ogP">
      <div class="og-ph"><h2 id="ogP">Il piano di oggi</h2>${scelta("tmenu",vociTempo(store.get("scuola.minuti",30)),String(store.get("scuola.minuti",30)))}</div>
      <ol class="og-lista" id="piano"></ol>
      <p class="og-nota muted">${fatte} di ${tot} lezioni${due?` · <a href="#allenamento/ripasso">${due} ripass${due===1?"o":"i"} da fare</a>`:""}${partiteRiga()}</p>
     </section>
    </div>
    <section class="og-puz" id="hmPuz"><p class="muted carica">Carico il puzzle del giorno…</p></section>
   </div>
   ${pianoHtml()}</div>`;
  festeggia(el,tr);
  const pianoEl=el.querySelector("#piano");
  const mostra=()=>{
    const blocchi=componiSessione(store.get("scuola.minuti",30),{lezioneFinita:!unita,passo,unita:unita||undefined});
    pianoEl.innerHTML=blocchi.map(x=>`<li><a href="${x.href}"><span class="tx"><b>${esc(x.titolo)}</b><span>${esc(x.nota)}</span></span><span class="og-min">${x.min} min</span></a></li>`).join("");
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
    if(e==="regole"&&!testFatto())x={em:"🎯",t:"Il test d'ingresso",n:"12 puzzle senza aiuti trovano il tuo punto di partenza. Poi lezioni ed esercizi si adattano a te.",h:"#allenamento/ingresso",b:"Fai il test"};
    else if(e==="gioco"&&!partiteGiocate()&&!fatte)x={em:"⚔️",t:"Una partita contro il computer",n:"Dalla revisione capisco i tuoi punti deboli e ti propongo le lezioni giuste.",h:"#gioca",b:"Gioca"};
  }catch(err){x=null}
  return x?`<a class="og-primo" href="${x.h}"><span class="hm-primo-t"><small>Il tuo primo passo</small><b>${x.t}</b><span class="muted">${x.n}</span></span><span class="btn pri">${x.b}</span></a>`:"";
}
/* Il piano personale: i tre punti deboli del momento e, per ciascuno, tre passi brevi (vedi piano.js). */
function pianoHtml(){
  let lista=[];try{lista=pianoPersonale(3)}catch(e){lista=[]}
  const testa=`<h2 id="ogPP">Il tuo piano personale</h2>`;
  if(!lista.length)return `<section class="og-pp" aria-labelledby="ogPP">${testa}
   <p class="og-pp-vuoto">Il piano nasce dai tuoi errori: risolvi qualche puzzle o <a href="#gioca">gioca una partita</a> e rivedila, e qui troverai i tuoi tre punti deboli con un percorso breve per ciascuno. <a href="#allenamento/allenati">Puzzle su misura</a></p></section>`;
  const passo=(x,p,i)=>`<li><a href="${p.href}" data-k="${esc(x.tema+":"+i)}"${p.fatto?' class="fatto"':""}><span class="og-pp-n" aria-hidden="true">${p.fatto?"✓":i+1}</span><span class="tx"><b>${esc(p.t)}</b><span>${esc(p.nota)}</span></span><span class="og-min">${p.fatto?"fatto":p.min+" min"}</span></a></li>`;
  return `<section class="og-pp" aria-labelledby="ogPP">${testa}
   <div class="og-pp-g">${lista.map((x,n)=>`<article class="og-pp-c">
    <p class="og-k">Punto debole ${n+1}</p>
    <h3>${esc(x.nome)}</h3>
    <p class="og-pp-p">${x.perche.map(esc).join("<br>")}</p>
    <ol class="og-pp-l">${x.passi.map((p,i)=>passo(x,p,i)).join("")}</ol>
   </article>`).join("")}</div></section>`;
}
/* una riga sulle partite rivedute: la precisione dell'ultima e il confronto con la media */
function partiteRiga(){
  let a=[];try{a=andamento(6).filter(x=>x.precisione!=null)}catch(e){a=[]}
  if(!a.length)return "";
  const u=a[a.length-1],prima=a.slice(0,-1),m=prima.length?Math.round(prima.reduce((s,x)=>s+x.precisione,0)/prima.length):null;
  const conf=m==null?"":u.precisione>m+2?` (meglio della tua media, ${m}%)`:u.precisione<m-2?` (sotto la tua media, ${m}%)`:"";
  return `<br>Ultima partita: <a href="#revisione/partita/${encodeURIComponent(u.id)}">${u.precisione}% di precisione</a>${conf}`;
}
const MINUTI=[10,15,20,30,45,60,90,120];
const vociTempo=m=>(MINUTI.includes(m)?MINUTI:[...MINUTI,m].sort((a,b)=>a-b)).map(x=>({v:String(x),nome:x+" minuti"}));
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
  box.innerHTML=`<div class="og-pzh"><h2>Puzzle del giorno</h2><span class="og-tema">${esc(p.titolo||"Trova la mossa")}</span></div><div class="boardbox" id="hmPb"></div>
   <p id="hmPm">Muove il <b>${turno}</b>. Trova la mossa migliore.</p><a class="og-altri" href="#allenamento">Altri puzzle</a>`;
  const b=new Board(box.querySelector("#hmPb"),{fen:p.fen,orient:g0.turn()});
  const msg=box.querySelector("#hmPm");
  const chiudi=(ok,ora)=>{b.interactive=false;store.set("scuola.puzzleGiorno",{giorno:oggi(),ok});box.classList.add(ok?"ok":"ko");if(ora)box.classList.add("ora");msg.innerHTML=(ok?"<b>Giusto.</b> ":"<b>Non questa.</b> La mossa era "+esc(p.soluzione.slice(0,2)+"–"+p.soluzione.slice(2,4))+". ")+esc(p.spiegazione||"")};
  /* già risolto oggi: si mostra la posizione dopo la mossa, in silenzio e senza animazione */
  if(fatto&&fatto.giorno===oggi()){const u=p.soluzione,m=b.game.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||"q"});if(m)b.last=[m.from,m.to];b.render();chiudi(fatto.ok);return}
  b.interactive=true;b.render();
  b.onMove=(from,to)=>{if(!b.interactive)return;const uci=from+to;b.play(uci+(b.game.get(from)&&b.game.get(from).type==="p"&&(to[1]==="8"||to[1]==="1")?"q":""));chiudi(giuste.includes(uci),true)};
}
