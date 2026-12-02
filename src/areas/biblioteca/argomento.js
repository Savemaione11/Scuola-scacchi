/* Pagina di un argomento della Biblioteca: testo ed esempi sulla scacchiera (da risolvere o da sfogliare).
   In fondo, solo due passi pratici: la lezione della Scuola (se c'è) e i puzzle sul tema. */
import {Chess} from "chess.js";
import {Board} from "../../core/board.js";
import {Sound} from "../../core/sound.js";
import {it} from "../../core/notation.js";
import {nomeLivello,pips} from "../../core/livelli.js";
import {avviso} from "../../core/avviso.js";
import {TUTTE} from "../scuola/curriculum.js";
import {disponibile} from "../scuola/lessons/index.js";
import {trovaPartita} from "./partite.js";
import {trovaSezione} from "./sezioni.js";
import {studiato,salvato,alterna,visto} from "./dati.js";
import {anima,svgPosizione} from "./mini.js";
import {blocchi,leggiDiagramma} from "./testo.js";
import {percorsiDi} from "./percorsi.js";
import {schedaDi,htmlInPratica,collegaInPratica,linkEsplora} from "./apertura.js";

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const unitaDi=a=>{const u=TUTTE.find(x=>x.id===a.id||x.nome===a.unita||x.nome===a.titolo);return u&&disponibile(u.id)?u:null};
const NOMI_TEMA={discoveredCheck:"Scacco di scoperta",castling:"Arrocco",pillsburysMate:"Matto di Pillsbury",operaMate:"Matto dell'Opera",epauletteMate:"Matto a spalline",cornerMate:"Matto nell'angolo",swallowstailMate:"Coda di rondine",triangleMate:"Matto a triangolo",morphysMate:"Matto di Morphy",blindSwineMate:"Maiali ciechi",killBoxMate:"Matto a scatola",vukovicMate:"Matto di Vuković",balestraMate:"Matto a balestra",queenRookEndgame:"Donna e Torre",short:"Combinazioni brevi",master:"Partite di maestri",superGM:"Partite di campioni",finaliEssenziali:"Finali essenziali",cambioTorri:"Cambiare le Torri",pianoCarlsbad:"Piano Carlsbad",difesaPeggiore:"Difesa difficile",calcoloMisto:"Calcolo misto",mateIn1:"Matto in una",mateIn2:"Matto in due",mateIn3:"Matto in tre",mateIn4:"Matto in quattro",mateIn5:"Matto lungo",doubleCheck:"Scacco doppio",enPassant:"Presa al varco",underPromotion:"Sottopromozione",anastasiaMate:"Matto di Anastasia",arabianMate:"Matto arabo",hookMate:"Matto ad uncino",bodenMate:"Matto di Boden",dovetailMate:"Matto di Cozio",doubleBishopMate:"Matto dei due Alfieri",kingsideAttack:"Attacco sul lato di Re",queensideAttack:"Attacco sul lato di Donna",fork:"Doppio attacco",pin:"Inchiodatura",skewer:"Infilata",discoveredAttack:"Attacco di scoperta",
  deflection:"Deviazione",attraction:"Attrazione",clearance:"Sgombero",interference:"Interferenza",sacrifice:"Sacrificio",promotion:"Promozione",advancedPawn:"Pedone avanzato",quietMove:"Mossa tranquilla",
  pawnEndgame:"Finale di pedoni",rookEndgame:"Finale di Torre",endgame:"Finale",crushing:"Colpo decisivo",advantage:"Vantaggio",equality:"Salvare la patta",hangingPiece:"Pezzo in presa",capturingDefender:"Eliminare il difensore",
  intermezzo:"Mossa intermedia",trappedPiece:"Pezzo intrappolato",backRankMate:"Matto del corridoio",xRayAttack:"Raggio X",smotheredMate:"Matto soffocato",exposedKing:"Re esposto",attackingF2F7:"Attacco a f7",bishopEndgame:"Finale d'Alfiere",
  knightEndgame:"Finale di Cavallo",queenEndgame:"Finale di Donna",defensiveMove:"Difesa",zugzwang:"Zugzwang",middlegame:"Mediogioco",opening:"Apertura",teoriaMossa:"Mossa di teoria",riconosciApertura:"Che apertura è?",teoriaLinea:"Gioca la linea",erroreApertura:"Punisci l’errore",long:"Calcolo lungo",veryLong:"Calcolo molto lungo"};

/* Il testo: paragrafi, con le case (e4, Cf3, …) che si accendono sulla scacchiera. */
const grassetto=h=>h.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const caseCliccabili=h=>h.replace(/(^|[^\wÀ-ÿ])([RDTAC]?x?)([a-h][1-8])(?![\w])/g,(m,pre,pz,sq)=>`${pre}<button type="button" class="bk-sq" data-sq="${sq}">${pz}${sq}</button>`);
/* [testo](id-della-voce) = rimando a un'altra voce della Biblioteca */
const conCase=t=>grassetto(esc(t)).split(/(\[[^\]]+\]\((?:p:)?[a-z0-9_-]+\))/).map(x=>{const m=x.match(/^\[([^\]]+)\]\(((?:p:)?[a-z0-9_-]+)\)$/);return m?`<a class="bk-link" href="${m[2].startsWith("p:")?"#biblioteca/partite/p/"+m[2].slice(2):"#biblioteca/a/"+m[2]}">${m[1]}</a>`:caseCliccabili(x)}).join("");
/* Il testo si scrive a blocchi (vedi testo.js): paragrafi, titoli «## », riquadri «> » e «!> », elenchi «- »
   e diagrammi «@ FEN | mosse {commento} | didascalia». */
export const titoloId=(t,i)=>"s"+i+"-"+t.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40);
function htmlTesto(B){
  let primo=true,nd=0;const out=[];
  B.forEach((b,i)=>{
    if(b.t==="h")out.push(`<h2 class="bk-sh" id="${titoloId(b.x,i)}">${esc(b.x)}</h2>`);
    else if(b.t==="p"){out.push(`<p${primo?' class="first"':""}>${conCase(b.x)}</p>`);primo=false}
    else if(b.t==="ul")out.push(`<ul class="bk-ul">${b.x.map(l=>`<li>${conCase(l)}</li>`).join("")}</ul>`);
    else if(b.t==="warn"&&b.li)out.push(`<aside class="bk-box warn"><b>${esc(b.x)}</b><ul class="bk-ul">${b.li.map(l=>`<li>${conCase(l)}</li>`).join("")}</ul></aside>`);
    else if(b.t==="box"||b.t==="warn"){const m=b.x.match(/^([^:.]{2,32}):\s*(.*)$/s);
      out.push(`<aside class="bk-box ${b.t}"><b>${esc(m?m[1]:b.t==="warn"?"Attenzione":"Da ricordare")}</b><p>${conCase((m?m[2]:b.x).replace(/^./,c=>c.toUpperCase()))}</p></aside>`)}
    else if(b.t==="dia"){const d=b.x,ctl=d.mosse.length?`<div class="bk-ctl"><button class="btn" data-k="-1" aria-label="Mossa precedente">←</button><span class="bk-mv"></span><button class="btn" data-k="1" aria-label="Mossa successiva">→</button></div><p class="bk-fn"></p>`:"";
      const tab=d.varianti?`<div class="bk-var" role="tablist" aria-label="Varianti a confronto">${d.varianti.map((v,k)=>`<button class="btn${k?"":" pri"}" role="tab" aria-selected="${!k}" data-v="${k}">${esc(v.length?it(v[0].san):"Variante "+(k+1))}</button>`).join("")}</div>`:"";
      const sol=`${tab}<p class="bk-fc">${conCase(d.didascalia)}</p>${ctl}`;
      out.push(`<div class="bk-figw"><figure class="bk-fig${d.domanda?" domanda":""}" data-d="${nd++}"><div class="bk-fb"></div><figcaption>${d.domanda?`<p class="bk-q"><b>Tocca ${d.lato==="w"?"al Bianco":"al Nero"}.</b> Qual è la mossa giusta? Pensaci prima di guardare.</p><button class="btn bk-sol" type="button">Mostra la soluzione</button><div class="bk-solw" hidden>${sol}</div>`:sol}</figcaption></figure></div>`)}
  });
  return out.join("");
}
/* Descrizione breve di una mossa, per il riquadro sotto i tasti: «Il Bianco muove il Cavallo in f3.» */
const NOME_PEZZO={K:"il Re",Q:"la Donna",R:"la Torre",B:"l'Alfiere",N:"il Cavallo",P:"il pedone"},PROMO={Q:"la Donna",R:"la Torre",B:"l'Alfiere",N:"il Cavallo"};
function descrivi(san,prima){
  const chi=(prima.split(" ")[1]==="w")?"Il Bianco":"Il Nero";
  const fine=/#$/.test(san)?" e dà scacco matto":/\+$/.test(san)?" e dà scacco":"";
  if(/^O-O-O/.test(san))return `${chi} arrocca lungo${fine}.`;
  if(/^O-O/.test(san))return `${chi} arrocca corto${fine}.`;
  const m=san.match(/^([KQRBN])?([a-h]?[1-8]?)(x)?([a-h][1-8])(?:=([QRBN]))?[+#]?$/);
  if(!m)return "";
  const nome=NOME_PEZZO[m[1]||"P"],casa=m[4],promo=m[5]?` e promuove a ${PROMO[m[5]]}`:"";
  if(m[3])return `${chi} prende in ${casa} con ${nome}${promo}${fine}.`;
  return `${chi} muove ${nome} in ${casa}${promo}${fine}.`}
/* Un diagramma nel testo: parte dalla posizione iniziale e si sfoglia con le frecce, mossa per mossa; sotto i tasti
   c'è una breve descrizione della mossa (il commento dell'autore, se c'è). Non si ripete da solo. */
function diagramma(fig,d){
  let s=leggiDiagramma(d),n=s.pos.length;
  const box=fig.querySelector(".bk-fb"),mv=fig.querySelector(".bk-mv"),fn=fig.querySelector(".bk-fn");
  let i=0,t=null,visibile=false,auto=false,rif=null,tRif=null;
  const draw=()=>{box.innerHTML=svgPosizione(s.pos[i].fen,s.pos[i].ultima,d.lato,rif);
    if(mv){mv.textContent=i?s.pos[i].num+" "+it(s.pos[i].san):"Posizione iniziale";fn.textContent=s.pos[i].nota||(i?descrivi(s.pos[i].san,s.pos[i-1].fen):"");fn.hidden=!fn.textContent;
      fig.querySelector('[data-k="-1"]').disabled=!i;fig.querySelector('[data-k="1"]').disabled=i>=n-1;
      }};
  const ferma=()=>{clearTimeout(t);t=null};
  const passo=()=>{ferma();if(!auto||!visibile)return;
    t=setTimeout(()=>{i=i+1<n?i+1:0;draw();passo()},i===n-1?6500:3000)};
  fig.addEventListener("click",e=>{
    if(e.target.closest(".bk-sol")){const w=fig.querySelector(".bk-solw");w.hidden=false;e.target.closest(".bk-sol").remove();fig.classList.remove("domanda");
      i=Math.min(1,n-1);draw();return}
    const tb=e.target.closest("[data-v]");
    if(tb){fig.querySelectorAll("[data-v]").forEach(x=>{const on=x===tb;x.classList.toggle("pri",on);x.setAttribute("aria-selected",on)});
      s=leggiDiagramma(d,+tb.dataset.v);n=s.pos.length;i=Math.min(1,n-1);auto=false;ferma();draw();return}
    const b=e.target.closest("[data-k]");if(!b)return;
    auto=false;ferma();i=Math.max(0,Math.min(n-1,i+ +b.dataset.k));draw()});
  /* una mossa o una casa citata nel testo: se è una mossa del diagramma lo porta lì, altrimenti cerchia la casa */
  fig.mostra=(pezzo,cattura,sq)=>{auto=false;ferma();clearTimeout(tRif);rif=null;
    /* con il pezzo indicato (Cf3) cerca quella mossa; con la sola casa (f3) qualsiasi mossa che arriva lì */
    const re=pezzo?new RegExp("^"+pezzo+"[a-h1-8]?"+(cattura?"x":"x?")+sq+"[+#]?$"):new RegExp("(^|[^a-h1-8])"+(cattura?"x":"")+sq+"[+#]?$");
    let k=-1;for(let j=1;j<n;j++)if(re.test(s.pos[j].san)){k=j;break}
    if(k>0)i=k;else{rif=sq;tRif=setTimeout(()=>{rif=null;draw()},2600)}
    draw();return k>0};
  draw();
  const io="IntersectionObserver" in window?new IntersectionObserver(v=>{visibile=v[0].isIntersecting;if(visibile)passo();else ferma()},{threshold:.4}):null;
  if(io)io.observe(fig);else{visibile=true;passo()}
  return ()=>{ferma();io&&io.disconnect()};
}

/* Lo stesso testo a blocchi, con i diagrammi animati, fuori dalla pagina dell'argomento (introduzione delle epoche in Partite).
   Senza scacchiera degli esempi accanto, le case citate restano testo semplice. Restituisce la funzione che ferma i diagrammi. */
export function htmlArticolo(testo){return htmlTesto(blocchi(testo))}
export function avviaArticolo(el,testo){
  const dia=blocchi(testo).filter(b=>b.t==="dia").map(b=>b.x);
  el.querySelectorAll(".bk-sq").forEach(b=>b.replaceWith(document.createTextNode(b.textContent)));
  const pul=[...el.querySelectorAll(".bk-fig")].map(f=>diagramma(f,dia[+f.dataset.d]));
  return ()=>pul.forEach(f=>f());
}

export async function paginaArgomento(el,a,D,dove){
  visto(a.id);try{sessionStorage.setItem("biblioteca.da",a.id)}catch(e){}
  const s=trovaSezione(a.sez),pv=D.anteprime.arg[a.id]||{},u=unitaDi(a);
  const tema=a.temi.find(t=>!["middlegame","opening"].includes(t))||(a.temi.includes("opening")?(/trappol|gambett/.test(a.id)?"erroreApertura":"teoriaMossa"):null)||((pv.pos?.length||pv.lic?.length)?(a.id==="patta"?"stalemate":"mateIn1"):undefined);
  const B=blocchi(a.spiegazione),dia=B.filter(b=>b.t==="dia").map(b=>b.x);
  const titoli=B.map((b,i)=>b.t==="h"?[titoloId(b.x,i),b.x]:null).filter(Boolean);
  /* voce su un'apertura: in fondo «In pratica» (perché, forza/debolezze, linee da esplorare o mettere nei preferiti) */
  const ap=a.apertura?await schedaDi(a.apertura):{s:null};
  if(!el.isConnected)return ()=>{};
  if(ap.s)titoli.push(["in-pratica","In pratica"]);
  /* se i titoli hanno già il loro numero («1. Valutare») si usa quello e gli altri restano senza: niente «2. 1.» */
  const propri=titoli.some(([,t])=>/^\d+\.\s/.test(t));

  el.innerHTML=`<section class="bib bk-topic" style="--sc:var(--c-${s.c})">
   <nav class="bk-crumb"><a href="#biblioteca">Biblioteca</a><span aria-hidden="true">›</span><a href="#biblioteca/s/${s.id}">${esc(s.nome)}</a></nav>
   <div class="bk-tg">
    <header class="ahead bk-th1"><div><h1>${esc(a.titolo)}</h1>
      <div class="bk-meta"><span class="bk-lv">${pips(a.livello)} ${nomeLivello(a.livello)}</span>
       <button class="bk-tog" id="studiato" aria-pressed="${studiato(a.id)}">${studiato(a.id)?"Studiato":"Segna come studiato"}</button>
       <button class="bk-tog" id="salva" aria-pressed="${salvato(a.id)}">${salvato(a.id)?"Salvato":"Salva per dopo"}</button></div>
      <p class="bk-lead">${esc(a.descrizione)}</p></div></header>
    <div class="bk-read${propri?" num-propri":""}">
      ${titoli.length>=2?`<nav class="bk-toc" aria-label="Indice della voce"><b>Indice</b><ol>${titoli.map(([id,t],i)=>{const n=propri?(t.match(/^(\d+)\.\s+/)||[])[1]:String(i+1),tt=propri?t.replace(/^\d+\.\s+/,""):t;
        return `<li><a href="#biblioteca/a/${a.id}/${id}" data-to="${id}"><span class="bk-tn${n?"":" vuoto"}" aria-hidden="true">${n||""}</span>${esc(tt)}</a></li>`}).join("")}</ol></nav>`:""}
      ${B.length?htmlTesto(B):`<p class="muted">La spiegazione di questo argomento è in preparazione. Intanto puoi partire dagli esempi e dagli argomenti collegati.</p>`}
      ${ap.s?htmlInPratica(ap.s,ap.tutte):""}
    </div>
    <aside class="bk-lab" id="lab" aria-label="Esercizi ed esempi"></aside>
    ${percorsiDi(a.id).map(p=>{const k=p.voci.indexOf(a.id),nx=D.per[p.voci[k+1]];return `<div class="bk-links bk-perc"><h2 class="bk-h2">Percorso «${esc(p.titolo)}»</h2><div class="bk-go">${nx?`<a class="bk-act" href="#biblioteca/a/${nx.id}"><i aria-hidden="true">›</i><b>Prossima: ${esc(nx.titolo)}</b><small>Voce ${k+2} di ${p.voci.length}</small></a>`:`<p class="muted">Ultima voce del percorso: l'hai completato.</p>`}</div></div>`}).join("")}
    ${u||tema||ap.s?`<div class="bk-links"><h2 class="bk-h2">Mettilo in pratica</h2><div class="bk-go">
       ${ap.s?`<a class="bk-act" href="${linkEsplora(ap.s.m)}"><i aria-hidden="true">🌳</i><b>Esplora l'apertura</b><small>Mossa per mossa sulla scacchiera, nell'Allenamento</small></a><a class="bk-act" href="#allenamento/aperture/puzzle/${encodeURIComponent(ap.s.id)}"><i aria-hidden="true">🧩</i><b>Puzzle su questa apertura</b><small>Mosse di teoria, linee da giocare e trappole</small></a><a class="bk-act" href="#biblioteca/preferiti"><i aria-hidden="true">⭐</i><b>Le tue aperture preferite</b><small>Le linee salvate e il ripasso</small></a>`:""}
       ${u?`<a class="bk-act" href="#scuola/${u.id}"><i aria-hidden="true">🎓</i><b>Fai la lezione</b><small>Dieci passi guidati nella Scuola</small></a>`:""}
       ${tema?`<a class="bk-act" href="#allenamento/tema/${encodeURIComponent(tema)}"><i aria-hidden="true">🧩</i><b>Esercizi sul tema</b><small>Puzzle: ${esc(NOMI_TEMA[tema]||tema)}</small></a>`:""}
      </div></div>`:""}
   </div></section>`;
  const $=q=>el.querySelector(q),pul=[];
  el.querySelectorAll(".bk-fig").forEach(f=>pul.push(diagramma(f,dia[+f.dataset.d])));
  /* il salto dall'indice cambia anche l'indirizzo (#biblioteca/a/<voce>/<paragrafo>), così il paragrafo si può condividere */
  el.querySelector(".bk-toc")?.addEventListener("click",e=>{const x=e.target.closest("[data-to]");if(!x)return;e.preventDefault();
    try{history.replaceState(null,"","#biblioteca/a/"+a.id+"/"+x.dataset.to)}catch(er){}
    el.querySelector("#"+CSS.escape(x.dataset.to))?.scrollIntoView({behavior:"smooth",block:"start"})});
  if(dove)setTimeout(()=>{const h=el.querySelector("#"+CSS.escape(dove));if(h)h.scrollIntoView({block:"start"})},80);
  if(ap.s)collegaInPratica(el,ap.s);
  $("#studiato").onclick=e=>{const on=alterna("studiati",a.id);e.currentTarget.setAttribute("aria-pressed",on);e.currentTarget.textContent=on?"Studiato":"Segna come studiato";if(on)avviso("Segnato come studiato")};
  $("#salva").onclick=e=>{const on=alterna("salvati",a.id);e.currentTarget.setAttribute("aria-pressed",on);e.currentTarget.textContent=on?"Salvato":"Salva per dopo"};

  /* ---------- Scacchiera laterale: solo partite da sfogliare (gli esercizi stanno in Allenamento e nei Puzzle) ---------- */
  /* Una sola impaginazione per tutte le voci, su PC come sul telefono: una colonna di lettura, con i diagrammi
     dentro il testo, tutti della stessa misura, e le partite d'esempio in fondo. */
  const lab=$("#lab");
  const esempi=[
    ...(pv.par||[]).map(trovaPartita).filter(Boolean).map(p=>({tipo:"par",p}))
  ];
  if(!esempi.length&&pv.p)esempi.push({tipo:"demo",p:pv.p});
  if(!esempi.length||(dia.length&&!esempi.some(x=>x.tipo!=="demo"))){lab.hidden=true;el.querySelector(".bk-tg").classList.add("solo")}
  else{
    const etichetta=(x,i)=>x.tipo==="par"?`${esc(x.p.bianco.split(" ").pop())} ${x.p.anno}`:"Esempio";
    lab.innerHTML=`
      ${esempi.length>1?`<div class="bk-tabs" role="tablist">${esempi.map((x,i)=>`<button role="tab" data-i="${i}" aria-selected="${i===0}">${etichetta(x,i)}</button>`).join("")}</div>`:""}
      <div class="boardbox" id="lb"></div><div id="lx"></div>`;
    let ferma=null;
    const apri=i=>{if(ferma)ferma();ferma=null;
      lab.querySelectorAll(".bk-tabs button").forEach(b=>b.setAttribute("aria-selected",String(+b.dataset.i===i)));
      const x=esempi[i];ferma=x.tipo==="par"?partita(lab,x.p):demo(lab,x.p)};
    lab.querySelector(".bk-tabs")?.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b){apri(+b.dataset.i);b.scrollIntoView({inline:"nearest",block:"nearest"})}});
    apri(0);pul.push(()=>ferma&&ferma());
    /* le partite d'esempio stanno in fondo al testo, con un titolo, nello stesso riquadro dei diagrammi */
    const rd=$(".bk-read");
    if(esempi.every(x=>x.tipo==="demo")){
      /* l'anteprima diventa un diagramma come gli altri, dopo il primo paragrafo: si sfoglia con le frecce, niente ripetizione */
      if(ferma)ferma();ferma=null;lab.hidden=true;lab.innerHTML="";
      const d=daAnteprima(esempi[0].p);
      if(d){const w=document.createElement("div");w.innerHTML=htmlTesto([{t:"dia",x:d}]);const fig=w.firstElementChild;
        const p1=rd.querySelector("p");if(p1)p1.after(fig);else rd.prepend(fig);pul.push(diagramma(fig.querySelector(".bk-fig"),d))}}
    else{const h=document.createElement("h2");h.className="bk-h2 bk-ex";h.textContent=esempi.length>1?"Le partite d'esempio":"La partita d'esempio";
      rd.after(lab);lab.before(h);lab.classList.add("bk-esempi")}
  }
  /* una mossa o una casa citata nel testo si mostra sul diagramma più vicino (nella stessa sezione); senza diagrammi, sulla scacchiera degli esempi */
  const PEZZO={R:"K",D:"Q",T:"R",A:"B",C:"N"};
  const vicino=b=>{const l=[...read.querySelectorAll(".bk-fig,h2.bk-sh,.bk-sq")],k=l.indexOf(b);
    for(let j=k+1;j<l.length;j++){if(l[j].matches("h2"))break;if(l[j].matches(".bk-fig"))return l[j]}
    for(let j=k-1;j>=0;j--){if(l[j].matches("h2"))break;if(l[j].matches(".bk-fig"))return l[j]}
    return null};
  /* le case citate nel testo si accendono sulla scacchiera degli esempi */
  const accendi=sq=>{const b=lab.querySelector(`.sq[data-sq="${sq}"]`);lab.querySelectorAll(".sq.bk-ref").forEach(x=>x.classList.remove("bk-ref"));if(b)b.classList.add("bk-ref")};
  const read=$(".bk-read");
  /* senza scacchiera laterale, una mossa citata lontano da ogni diagramma resta testo semplice */
  if(lab.hidden)el.querySelectorAll(".bk-sq").forEach(b=>{if(!vicino(b))b.replaceWith(document.createTextNode(b.textContent))});
  read.addEventListener("pointerover",e=>{const b=e.target.closest(".bk-sq");if(b&&!vicino(b))accendi(b.dataset.sq)});
  read.addEventListener("pointerout",e=>{if(e.target.closest(".bk-sq"))accendi(null)});
  read.addEventListener("click",e=>{const b=e.target.closest(".bk-sq");if(!b)return;
    const f=vicino(b),m=b.textContent.match(/^([RDTAC]?)(x?)([a-h][1-8])$/);
    if(f&&m&&f.mostra){f.mostra(PEZZO[m[1]]||"",m[2],m[3]);const r=f.getBoundingClientRect();if(r.top<80||r.bottom>innerHeight-20)f.scrollIntoView({behavior:"smooth",block:"center"});return}
    accendi(b.dataset.sq);const r=lab.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)lab.scrollIntoView({behavior:"smooth",block:"center"});setTimeout(()=>accendi(null),2500)});
  return ()=>pul.forEach(f=>f());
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
    <div class="bk-ctl"><button class="btn" id="ind" aria-label="Mossa precedente">←</button><span class="bk-mv" id="mv"></span><button class="btn" id="av" aria-label="Mossa successiva">→</button>${note.length>1?`<button class="btn" id="nota">Prossimo commento →</button>`:""}</div>
    <div class="comment" id="cm"></div>
    <div class="bk-ctl"><a class="btn" href="#biblioteca/partite/p/${p.id}">Partita completa</a></div>`;
  const disegna=suono=>{board.game=new Chess(fens[pos]);board.last=pos?[ucis[pos-1].slice(0,2),ucis[pos-1].slice(2,4)]:null;board.render();
    if(suono&&pos)Sound.play("move");
    info.querySelector("#mv").textContent=pos?`${Math.ceil(pos/2)}.${pos%2?"":".."} ${it(sans[pos-1])}`:"Posizione iniziale";
    const c=info.querySelector("#cm");c.textContent=p.note?.[pos]||(pos?"":p.intro);c.hidden=!c.textContent};
  info.querySelector("#ind").onclick=()=>{pos=Math.max(0,pos-1);disegna()};
  info.querySelector("#av").onclick=()=>{pos=Math.min(sans.length,pos+1);disegna(true)};
  const n=info.querySelector("#nota");if(n)n.onclick=()=>{pos=note.find(x=>x>pos)??note[0];disegna(true)};
  disegna();return ()=>{};
}

/* Un diagramma dimostrativo che si ripete da solo. */
/* l'anteprima di una voce (posizione + mosse in coordinate) nel formato dei diagrammi del testo */
function daAnteprima(p){
  try{const g=new Chess(p.f),mosse=[];
    for(const u of (p.m||[])){const r=g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||"q"});if(!r)break;mosse.push({san:r.san})}
    return {fen:p.f,mosse,didascalia:"",lato:p.f.split(" ")[1]==="b"&&!mosse.length?"b":"w"}}catch(e){return null}
}
function demo(lab,p){
  const box=lab.querySelector("#lb");box.classList.add("bk-demo");
  lab.querySelector("#lx").innerHTML=p.m?.length?`<p class="muted bk-xt">Le mosse si ripetono da sole.</p>`:"";
  return anima(box,p,1100);
}
