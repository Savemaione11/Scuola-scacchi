/* Area «Aperture»: galleria per tipologia, schede dettagliate, explorer, repertorio e ripasso. */
import {Chess} from "chess.js";
import {Board} from "../../core/board.js";
import {store} from "../../core/store.js";
import {it} from "../../core/notation.js";
import "./aperture.css";
import {caricaCatalogo,nomePosizione,seguiti,ideaPer,cerca,famiglie,nodo} from "./catalogo.js";
import * as R from "./repertorio.js";
import * as S from "./srs.js";

const BASE=import.meta.env.BASE_URL;
let el=null,timers=[],keyH=null,schedeCache=null;
const later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const epdDi=g=>g.fen().split(" ").slice(0,4).join(" ");
const KC="aperture.carte";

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

export function mount(root,ctx){
  el=root;
  const [vista,arg]=(ctx.sub||"").split("/");
  el.innerHTML=`<section><div class="eyebrow">Allenati</div><h1>Aperture</h1>
    <nav class="ap-tabs">${[["","Scopri"],["esplora","Esplora"],["repertorio","Repertorio"],["ripasso","Ripasso"]].map(([v,t])=>`<a href="#aperture${v?"/"+v:""}" class="${(vista||"")===v||(v===""&&vista==="scheda")?"on":""}">${t}</a>`).join("")}</nav>
    <div id="ap"><p class="lead">Carico le aperture…</p></div></section>`;
  const box=el.querySelector("#ap");
  Promise.all([caricaCatalogo(),schede()]).then(([cat,sc])=>{
    if(!el)return;
    if(vista==="scheda")vistaScheda(box,cat,sc,arg);
    else if(vista==="esplora")vistaEsplora(box,cat,arg);
    else if(vista==="repertorio")vistaRepertorio(box,cat);
    else if(vista==="ripasso")vistaRipasso(box,cat,arg==="tutto");
    else vistaScopri(box,cat,sc);
  }).catch(e=>{box.innerHTML=`<p class="lead">Non riesco a caricare i dati delle aperture (${esc(e.message)}). Controlla la connessione e ricarica.</p>`});
}
export function unmount(){timers.forEach(clearTimeout);timers=[];if(keyH)window.removeEventListener("keydown",keyH);keyH=null;el=null}

/* ---------- Scopri: due sezioni separate, «Con il Bianco» e «Con il Nero» ---------- */
/* Aperture che si giocano con il Nero (difese e sistemi da Nero); tutte le altre sono con il Bianco. */
const CON_IL_NERO=new Set(["petrov","siciliana","francese","caro_kann","scandinava","pirc","alekhine","slava","nimzo","indiana_re","grunfeld","philidor","olandese","indiana_donna","benoni","benko"]);
const colDi=s=>CON_IL_NERO.has(s.id)?"b":"w";
function vistaScopri(box,cat,sc){
  const KS="aperture.scopri.colore";
  let col=store.get(KS,"w")==="b"?"b":"w";
  box.innerHTML=`<p class="lead">Scegli con quale colore vuoi giocare: le aperture sono divise in due sezioni. Ogni scheda spiega l'idea, i piani di entrambi i colori, le varianti principali e le trappole da conoscere.</p>
    <div class="ap-seg" role="tablist" aria-label="Colore">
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
    dest.innerHTML=`<div class="ap-filtri" id="flt">${[["","Tutte"],...cats].map(([k,t])=>`<button class="chip${k?"":" on"}" data-k="${k}">${t}</button>`).join("")}</div>
    ${cats.map(([k,t])=>{
      const l=mie.filter(x=>x.cat===k);
      return `<section class="ap-cat" data-k="${k}"><h2>${t}</h2><p class="ap-catd">${DESCR[k]||""}</p><div class="ap-griglia">${l.map(x=>`
        <a class="ap-card" href="#aperture/scheda/${x.id}">
          <div class="ap-mini" data-m="${esc(x.m)}"></div>
          <div class="ap-cbody"><b>${esc(x.t)}</b>${x.slogan?`<span class="ap-slogan">${esc(x.slogan)}</span>`:""}<span class="ap-cm">${testoMosse(x.m.split(" "))}</span>
          <span class="ap-tags">${x.stile.map(y=>`<i>${esc(y)}</i>`).join("")}<i class="ap-diff" title="Difficoltà">${"●".repeat(x.diff)}${"○".repeat(3-x.diff)}</i></span></div></a>`).join("")}</div></section>`}).join("")}`;
    dest.querySelectorAll(".ap-mini").forEach(m=>{const r=replay(m.dataset.m.split(" "));const b=new Board(m,{fen:r.g.fen(),orient:col});b.last=r.last;b.render()});
    dest.querySelector("#flt").onclick=e=>{const k=e.target.dataset?.k;if(k===undefined)return;
      dest.querySelectorAll("#flt .chip").forEach(c=>c.classList.toggle("on",c.dataset.k===k));
      dest.querySelectorAll(".ap-cat").forEach(x=>x.hidden=!!k&&x.dataset.k!==k)};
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
  box.innerHTML=`<a class="back" href="#aperture">&larr; ${esc(nomeCat)}</a>
   <h1 class="ap-mtit">${esc(s.t)}</h1>${s.slogan?`<p class="ap-slogan grande ap-mtit">${esc(s.slogan)}</p>`:""}<div class="lesson ap-scheda"><div class="ap-sticky"><div class="boardbox" id="bd"></div>
     <div class="underboard"><span id="lnome"></span><span class="ap-nav"><button class="btn" id="p0" aria-label="Inizio">&#8676;</button><button class="btn" id="pb" aria-label="Indietro">&larr;</button><button class="btn pri" id="pf" aria-label="Avanti">&rarr;</button><button class="btn" id="pe" aria-label="Fine">&#8677;</button><button class="btn" id="fl" aria-label="Capovolgi">&#8645;</button></span></div>
     <div class="ap-linea" id="mv"></div><div class="comment ap-spiega" id="sp"></div></div>
   <div class="panel ap-idea">
     <span class="kind">${esc(nomeCat)}</span><h2>${esc(s.t)}</h2>
     ${s.slogan?`<p class="ap-slogan grande">${esc(s.slogan)}</p>`:""}
     <p class="ap-cm">${testoMosse(princ)}</p>
     <span class="ap-tags">${s.stile.map(x=>`<i>${esc(x)}</i>`).join("")}<i class="ap-diff">Difficoltà ${"●".repeat(s.diff)}${"○".repeat(3-s.diff)}</i></span>
     <h3 class="ap-h">In breve</h3><p>${esc(s.idea)}</p>
     ${s.perche?`<h3 class="ap-h">Perché sceglierla</h3><p>${esc(s.perche)}</p>`:""}
     ${s.forza?`<div class="ap-pro"><div class="pro"><h3>Punti di forza</h3><ul>${s.forza.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
       <div class="contro"><h3>Punti deboli</h3><ul>${s.deboli.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div>`:""}
     <div class="callout"><b>Per chi è.</b> ${esc(s.per)}</div>
     <h3 class="ap-h">I piani</h3>
     <div class="ap-due"><div><h3>Con il Bianco</h3><ul>${s.bianco.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
     <div><h3>Con il Nero</h3><ul>${s.nero.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div>
     <h3>Struttura tipica</h3><p>${esc(s.strutture)}</p>
     <div class="ap-sez">Varianti principali</div><div class="ap-righe">${s.varianti.map((v,i)=>`<button class="ap-var" data-v="${i}"><b>${esc(v.t)}</b><span class="ap-cm">${testoMosse(v.m.split(" "))}</span><span>${esc(v.d)}</span></button>`).join("")}</div>
     ${s.trappole.length?`<div class="ap-sez">Trappole e attenzioni</div><div class="ap-righe">${s.trappole.map((v,i)=>`<button class="ap-var trap" data-t="${i}"><b>${esc(v.t)}</b><span class="ap-cm">${testoMosse(v.m.split(" "))}</span><span>${esc(v.d)}</span></button>`).join("")}</div>`:""}
     ${s.celebri?`<p class="ap-nota">${esc(s.celebri)}</p>`:""}
     <div class="ap-sez">Mettila in pratica</div>
     <div class="actions" style="margin-top:0"><a class="btn pri" id="esp" href="#aperture/esplora">Esplora da questa posizione</a><button class="btn" id="aw">Aggiungi al repertorio del Bianco</button><button class="btn" id="ab">…del Nero</button></div>
     <div id="fb"></div>
   </div></div>`;
  const board=new Board(box.querySelector("#bd"),{});
  let linea=princ,ply=s.spiega?0:princ.length,titolo="Linea principale",desc="";
  function draw(){
    const {g,last}=replay(linea,ply);board.setFen(g.fen());board.last=last;board.render();
    box.querySelector("#lnome").textContent=titolo;
    box.querySelector("#mv").innerHTML=linea.map((x,i)=>`${i%2===0?`<span class="n">${i/2+1}.</span>`:""}<button data-i="${i+1}" class="${i+1===ply?"on":""}">${it(x)}</button>`).join("");
    const sp=box.querySelector("#sp");
    if(linea===princ&&s.spiega)sp.innerHTML=ply?`<b>${Math.ceil(ply/2)}${ply%2?".":"..."} ${it(linea[ply-1])}</b> ${esc(s.spiega[ply-1])}`:`<b>Mossa per mossa.</b> Usa le frecce per vedere come nasce la ${esc(s.t)}: ogni mossa ha la sua spiegazione.`;
    else sp.innerHTML=desc?`<b>${esc(titolo)}.</b> ${esc(desc)}`:"";
    box.querySelector("#esp").href="#aperture/esplora/"+linea.slice(0,ply).join(",");
  }
  const set=(m,t,dd)=>{linea=m;ply=m.length;titolo=t;desc=dd||"";draw();if(innerWidth<860)box.querySelector("#bd").scrollIntoView({behavior:"smooth",block:"center"})};
  box.querySelector("#mv").onclick=e=>{if(e.target.dataset.i){ply=+e.target.dataset.i;draw()}};
  box.querySelector("#lnome").onclick=()=>{if(linea!==princ){box.querySelectorAll(".ap-var").forEach(x=>x.classList.remove("on"));linea=princ;ply=0;titolo="Linea principale";desc="";draw()}};
  box.querySelector("#p0").onclick=()=>{ply=0;draw()};
  box.querySelector("#pb").onclick=()=>{ply=Math.max(0,ply-1);draw()};
  box.querySelector("#pf").onclick=()=>{ply=Math.min(linea.length,ply+1);draw()};
  box.querySelector("#pe").onclick=()=>{ply=linea.length;draw()};
  box.querySelector("#fl").onclick=()=>{board.orient=board.orient==="w"?"b":"w";draw()};
  keyH=e=>{if(e.target.tagName==="INPUT")return;if(e.key==="ArrowLeft"){ply=Math.max(0,ply-1);draw()}if(e.key==="ArrowRight"){ply=Math.min(linea.length,ply+1);draw()}};
  window.addEventListener("keydown",keyH);
  box.querySelectorAll(".ap-var").forEach(b=>b.onclick=()=>{
    const v=b.dataset.v!==undefined?s.varianti[+b.dataset.v]:s.trappole[+b.dataset.t];
    box.querySelectorAll(".ap-var").forEach(x=>x.classList.toggle("on",x===b));
    set(v.m.split(" "),v.t,v.d)});
  const add=col=>{const rep=R.leggi();const mm=linea.slice(0,ply);
    const r=R.aggiungi(rep,{colore:col,mosse:mm,nome:s.t+(titolo!=="Linea principale"?": "+titolo:"")});
    esito(box.querySelector("#fb"),r,rep,col,mm,s.t)};
  box.querySelector("#aw").onclick=()=>add("w");
  box.querySelector("#ab").onclick=()=>add("b");
  draw();
}

/** Messaggio dopo «aggiungi al repertorio», con la possibilità di sostituire in caso di conflitto. */
function esito(fb,r,rep,col,mosse,nome){
  const lato=col==="w"?"del Bianco":"del Nero";
  if(r.stato==="aggiunta"){R.salva(rep);fb.innerHTML=`<div class="fb ok">Linea aggiunta al repertorio ${lato}. <a href="#aperture/ripasso">Ripassala ora</a>.</div>`}
  else if(r.stato==="gia")fb.innerHTML=`<div class="fb info">Questa linea è già nel repertorio ${lato}.</div>`;
  else if(r.stato==="vuota")fb.innerHTML=`<div class="fb info">Gioca almeno una mossa prima di aggiungere la linea.</div>`;
  else{
    fb.innerHTML=`<div class="fb bad">Nel repertorio ${lato} hai già un'altra mossa in una di queste posizioni (${r.conflitti.map(l=>esc(l.nome||testoMosse(l.mosse))).join("; ")}). In ogni posizione il repertorio tiene una sola mossa tua.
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
     <div class="underboard"><span class="turn" id="turn"></span><span class="ap-nav"><button class="btn" id="p0">&#8676; Inizio</button><button class="btn" id="pb">&larr; Indietro</button><button class="btn" id="fl" aria-label="Capovolgi">&#8645;</button></span></div></div>
   <div class="panel">
     <input class="ap-cerca" id="q" type="search" placeholder="Cerca un'apertura: siciliana, najdorf, B90, gambetto…" autocomplete="off">
     <div class="ap-ris" id="ris"></div>
     <div id="info"></div>
   </div></div>`;
  const board=new Board(box.querySelector("#bd"),{orient});
  board.interactive=true;
  board.onMove=(from,to)=>{const g=replay(mosse).g;const m=g.move({from,to,promotion:"q"});if(m){mosse=[...mosse,m.san];draw(true)}};
  function draw(suono){
    store.set("aperture.esplora",{mosse,orient});
    const {g,last}=replay(mosse);
    board.orient=orient;board.setFen(g.fen());board.last=last;board.render();
    if(suono&&last){/* il suono lo fa la scacchiera solo con play(); qui basta il ridisegno */}
    box.querySelector("#turn").innerHTML=`<i style="background:${g.turn()==="w"?"var(--sq-light)":"var(--fg)"}"></i> Tocca al ${g.turn()==="w"?"Bianco":"Nero"}`;
    const v=nomePosizione(cat,mosse,epdDi(g));
    const n=nodo(cat,mosse),fig=seguiti(cat,mosse),idea=ideaPer(cat,mosse);
    const nomeDi=f=>{const vv=nomePosizione(cat,[...mosse,f.san]);return vv&&(!v||vv.it!==v.it)?vv.it.split(": ").slice(-1)[0]:""};
    box.querySelector("#info").innerHTML=`
      <div class="ap-nome">${v?esc(v.it):"Posizione iniziale"}</div>
      <p class="ap-eco">${v?`${v.codice}${v.it!==v.en?` · ${esc(v.en)}`:""}`:"Scegli una mossa qui sotto o muovi un pezzo sulla scacchiera."}${mosse.length&&!n?" · fuori dal catalogo: qui la teoria finisce":""}</p>
      <div class="ap-linea">${mosse.map((x,i)=>`${i%2===0?`<span class="n">${i/2+1}.</span>`:""}<button data-i="${i+1}">${it(x)}</button>`).join("")}</div>
      ${fig.length?`<div class="ap-sez">Continuazioni note</div><div class="ap-seg">${fig.slice(0,12).map(f=>`<button data-s="${esc(f.san)}"><b>${it(f.san)}</b><small>${esc(nomeDi(f))||`${f.n} varianti`}</small></button>`).join("")}</div>`:""}
      ${idea?`<div class="ap-idea"><div class="ap-sez">L'idea${idea.k.length<mosse.length?` (${esc(idea.t)})`:""}</div><p>${esc(idea.idea)}</p>
        <h3>Piani</h3><ul>${idea.piani.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
        ${idea.insidie?.length?`<h3>Attenzione</h3><ul>${idea.insidie.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}</div>`:""}
      <div class="ap-sez">Repertorio</div>
      <div class="actions" style="margin-top:0"><button class="btn" id="aw"${mosse.length?"":" disabled"}>Aggiungi al Bianco</button><button class="btn" id="ab"${mosse.length?"":" disabled"}>Aggiungi al Nero</button></div><div id="fb"></div>`;
    box.querySelectorAll("#info .ap-seg button").forEach(b=>b.onclick=()=>{const m=replay(mosse).g.move(b.dataset.s);mosse=[...mosse,b.dataset.s];board.last=[m.from,m.to];draw(true)});
    box.querySelectorAll("#info .ap-linea button").forEach(b=>b.onclick=()=>{mosse=mosse.slice(0,+b.dataset.i);draw()});
    const add=col=>{const rep=R.leggi();const r=R.aggiungi(rep,{colore:col,mosse,nome:v?v.it:""});esito(box.querySelector("#fb"),r,rep,col,mosse,v?v.it:"")};
    box.querySelector("#aw").onclick=()=>add("w");box.querySelector("#ab").onclick=()=>add("b");
  }
  box.querySelector("#p0").onclick=()=>{mosse=[];draw()};
  box.querySelector("#pb").onclick=()=>{mosse=mosse.slice(0,-1);draw()};
  box.querySelector("#fl").onclick=()=>{orient=orient==="w"?"b":"w";draw()};
  keyH=e=>{if(e.target.tagName==="INPUT")return;if(e.key==="ArrowLeft"&&mosse.length){mosse=mosse.slice(0,-1);draw()}};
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
      <a class="btn" href="#aperture/esplora/${l.mosse.join(",")}">Apri</a><button class="btn" data-del="${l.id}" aria-label="Elimina">Elimina</button></div>`};
  const sez=col=>{const l=rep.linee.filter(x=>x.colore===col);return `<div class="ap-sez">Con il ${col==="w"?"Bianco":"Nero"} · ${l.length} ${l.length===1?"linea":"linee"}</div>
    ${l.length?`<div class="ap-righe">${l.map(riga).join("")}</div>`:`<div class="ap-vuoto">Nessuna linea con il ${col==="w"?"Bianco":"Nero"}.</div>`}`};
  const dovute=tutte.filter(c=>S.scaduta(carte[c.chiave],ora)).length;
  box.innerHTML=`<div class="ap-stat"><div><b>${rep.linee.length}</b><span>linee</span></div><div><b>${tutte.length}</b><span>mosse da sapere</span></div><div><b>${dovute}</b><span>da ripassare oggi</span></div></div>
    <div class="actions"><a class="btn pri" href="#aperture/ripasso">${dovute?"Ripassa ora":"Niente da ripassare"}</a><a class="btn" href="#aperture/ripasso/tutto">Allenati su tutto</a></div>
    <div class="panel" style="margin-top:18px"><h2 style="margin-top:0">Costruisci un repertorio in un minuto</h2>
      <p>Scegli un'apertura e un colore: prendo dal catalogo le linee principali fino alla decima semimossa, con una sola mossa tua in ogni posizione e le risposte più frequenti dell'avversario. Le linee singole si aggiungono da <a href="#aperture">Scopri</a> o da <a href="#aperture/esplora">Esplora</a>.</p>
      <div class="ap-form"><select class="ap-select" id="fam">${fam.map(f=>`<option>${esc(f.nome)}</option>`).join("")}</select>
      <select class="ap-select" id="col"><option value="w">con il Bianco</option><option value="b">con il Nero</option></select>
      <button class="btn pri" id="gen">Aggiungi</button></div><div id="fb"></div></div>
    ${sez("w")}${sez("b")}`;
  const pre=fam.findIndex(f=>f.nome==="Partita Italiana");if(pre>=0)box.querySelector("#fam").selectedIndex=pre;
  box.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{R.rimuovi(rep,b.dataset.del);R.salva(rep);vistaRepertorio(box,cat)});
  box.querySelector("#gen").onclick=()=>{
    const f=box.querySelector("#fam").value,col=box.querySelector("#col").value;
    const linee=R.generaLinee(cat,f,col,{profondita:10,largo:3});
    let n=0,c=0;
    for(const m of linee){const v=nomePosizione(cat,m);const r=R.aggiungi(rep,{colore:col,mosse:m,nome:v?v.it:f});if(r.stato==="aggiunta")n++;if(r.stato==="conflitto")c++}
    R.salva(rep);vistaRepertorio(box,cat);
    box.querySelector("#fb").innerHTML=`<div class="fb ${n?"ok":"info"}">${n?`Aggiunte ${n} linee di ${esc(f)}.`:"Nessuna linea nuova."}${c?` ${c} linee non aggiunte perché in conflitto con mosse che hai già scelto.`:""}</div>`;
  };
}

/* ---------- Ripasso mossa per mossa ---------- */
function vistaRipasso(box,cat,tutto){
  const rep=R.leggi();
  if(!rep.linee.length){box.innerHTML=`<div class="ap-vuoto">Il repertorio è vuoto. Aggiungi qualche linea da <a href="#aperture">Scopri</a> o costruiscine uno in <a href="#aperture/repertorio">Repertorio</a>, poi torna qui.</div>`;return}
  let carte=store.get(KC,{});
  const ora=Date.now();
  const dovuteDi=l=>R.mosseUtente(l).filter(x=>S.scaduta(carte[l.colore+"|"+x.epd],ora)).length;
  let coda=rep.linee.filter(l=>tutto||dovuteDi(l)>0).sort((a,b)=>dovuteDi(b)-dovuteDi(a)).slice(0,12);
  if(!coda.length){
    const prox=S.prossimaScadenza(Object.values(carte));
    box.innerHTML=`<div class="ap-vuoto">Hai ripassato tutto. ${prox?`Il prossimo ripasso è il ${new Date(prox).toLocaleDateString("it",{weekday:"long",day:"numeric",month:"long"})}.`:""}
      <div class="actions"><a class="btn pri" href="#aperture/ripasso/tutto">Allenati comunque su tutto</a></div></div>`;return}
  const res={ok:0,ko:0,linee:0};
  box.innerHTML=`<div class="lesson"><div><div class="boardbox" id="bd"></div><div class="underboard"><span class="turn" id="turn"></span><span id="cnt"></span></div></div>
    <div class="panel" id="pn"></div></div>`;
  const board=new Board(box.querySelector("#bd"),{});
  const pn=box.querySelector("#pn");
  let li=0;
  function linea(){
    if(li>=coda.length)return fine();
    const l=coda[li],mio=l.colore==="w"?0:1;
    let ply=0,errori=0;
    board.orient=l.colore;board.setFen(new Chess().fen());board.interactive=false;board.arrows=[];
    box.querySelector("#cnt").textContent=`Linea ${li+1} di ${coda.length}`;
    const testa=`<span class="kind">Ripasso</span><h2>${esc(l.nome||"La tua linea")}</h2>
      <div class="ap-miei">${coda.map((_,i)=>`<span class="${i<li?"ok":i===li?"cur":""}"></span>`).join("")}</div>`;
    const msg=(t,cls="info")=>{pn.innerHTML=testa+`<p>Giochi con il <b>${l.colore==="w"?"Bianco":"Nero"}</b>. Trova le mosse del tuo repertorio.</p><div class="fb ${cls}">${t}</div><div class="actions" id="act"></div>`};
    function passo(){
      if(ply>=l.mosse.length){res.linee++;return finita()}
      const g=board.game;
      box.querySelector("#turn").innerHTML=`<i style="background:${g.turn()==="w"?"var(--sq-light)":"var(--fg)"}"></i> ${ply%2===mio?"Tocca a te":"Risponde l'avversario"}`;
      if(ply%2!==mio){board.interactive=false;later(()=>{if(!el)return;const m=g.move(l.mosse[ply]);g.undo();board.play(m.from+m.to);ply++;passo()},ply===0?300:550);return}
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
          if(errori>=2){const m=new Chess(g.fen()).move(atteso);board.arrows=[[m.from,m.to]];board.render();msg(`Nel tuo repertorio qui si gioca <b>${it(atteso)}</b>. Giocala tu.`,"bad")}
          else msg(`${it(mv.san)} non è la mossa del tuo repertorio. Riprova.`,"bad");
        }
      };
    }
    function finita(){
      box.querySelector("#turn").textContent="Linea finita";
      const idea=ideaPer(cat,l.mosse);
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
      <div class="ap-stat"><div><b>${tot?Math.round(res.ok/tot*100):0}%</b><span>al primo colpo</span></div><div><b>${res.ok}</b><span>mosse giuste</span></div><div><b>${res.ko}</b><span>da rivedere</span></div></div>
      <p>${res.ko?"Le mosse sbagliate tornano già nel prossimo ripasso; quelle giuste si allontanano (1, 3, 7, 14, 30 giorni…).":"Le mosse giuste tornano sempre più di rado: 1, 3, 7, 14, 30 giorni e oltre."}
      ${prox&&!tutto?` Prossimo ripasso: ${new Date(prox).toLocaleDateString("it",{weekday:"long",day:"numeric",month:"long"})}.`:""}</p>
      <div class="actions"><a class="btn pri" href="#aperture/repertorio">Torna al repertorio</a><a class="btn" href="#aperture">Scopri altre aperture</a></div></div>`;
  }
  linea();
}
