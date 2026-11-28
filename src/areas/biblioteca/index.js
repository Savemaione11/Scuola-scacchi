/* Area «Biblioteca»: lo scaffale per studiare.
   #biblioteca            panoramica: ricerca, sezioni, scaffali
   #biblioteca/s/<sez>    una sezione (schede o mappa)
   #biblioteca/a/<id>     pagina di studio di un argomento
   #biblioteca/mappa      mappa dello scibile
   #biblioteca/salvati    argomenti salvati e studiati
   #biblioteca/partite    archivio delle partite; #biblioteca/partita/<id> una partita */
import {Chess} from "chess.js";
import {Board} from "../../core/board.js";
import {Sound} from "../../core/sound.js";
import {it} from "../../core/notation.js";
import {trovaPartita} from "./partite.js";
import {creaSpiegatore,analizzaPartita,giocaPosizione} from "../gioca/api.js";
import {nomeLivello,pips} from "../../core/livelli.js";
import {SEZIONI,trovaSezione,EPOCHE,epocaDi} from "./sezioni.js";
import {carica,studiato,salvato,studiati,salvati,recenti} from "./dati.js";
import {miniatura,anima,pigro} from "./mini.js";
import {paginaArgomento,unitaDi} from "./argomento.js";
import {disegnaMappa} from "./mappa.js";
import "./biblioteca.css";

let pulizia=[];
const pulisci=f=>pulizia.push(f);
export async function mount(el,ctx){
  const [pagina,id]=(ctx.sub||"").split("/");
  el.innerHTML=`<section class="bib"><p class="muted">Apro la biblioteca…</p></section>`;
  let D;
  try{D=await carica()}catch(e){el.innerHTML=`<section class="bib"><h1>Biblioteca</h1><p class="muted">Impossibile caricare la biblioteca. Controlla la connessione e riprova.</p></section>`;return}
  if(!el.isConnected)return;
  if(pagina==="partita"&&trovaPartita(id))return vediPartita(el,trovaPartita(id),D);
  if(pagina==="a"&&D.per[id])return pulisci(await paginaArgomento(el,D.per[id],D));
  if(pagina==="s"&&trovaSezione(id))return sezione(el,D,trovaSezione(id));
  if(pagina==="mappa")return mappa(el,D,id);
  if(pagina==="partite")return archivio(el,D,id);
  if(pagina==="salvati")return miei(el,D);
  panoramica(el,D);
}
export function unmount(){pulizia.forEach(f=>{try{f()}catch(e){}});pulizia=[]}

export const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const conta=(D,s)=>D.A.filter(a=>a.sez===s.id).length;
const fatti=(D,s)=>{const st=studiati();return D.A.filter(a=>a.sez===s.id&&st.includes(a.id)).length};
const perLivello=(x,y)=>x.livello-y.livello||x.titolo.localeCompare(y.titolo,"it");

/* ---------- Guscio: menu delle sezioni a sinistra (PC) o striscia scorrevole (telefono) ---------- */
function guscio(el,D,attivo,corpo,{striscia=true}={}){
  try{sessionStorage.removeItem("biblioteca.da")}catch(e){}
  const voce=(href,em,nome,n,on,c)=>`<a href="${href}" class="${on?"on":""}" style="--sc:var(--c-${c||"oliva"})"${on?' aria-current="page"':""}><i aria-hidden="true">${em}</i><span>${esc(nome)}</span>${n!=null?`<small>${n}</small>`:""}</a>`;
  const side=`<nav class="bk-side" aria-label="Sezioni della biblioteca">
     ${voce("#biblioteca","🏠","Panoramica",null,attivo==="home")}
     ${voce("#biblioteca/mappa","🕸️","Mappa dello scibile",null,attivo==="mappa")}
     ${voce("#biblioteca/salvati","🔖","I miei argomenti",salvati().length||null,attivo==="salvati")}
     <p class="bk-sg">Argomenti</p>
     ${SEZIONI.map(s=>voce("#biblioteca/s/"+s.id,s.emoji,s.nome,conta(D,s),attivo===s.id,s.c)).join("")}
     <p class="bk-sg">Archivio</p>
     ${voce("#biblioteca/partite","📜","Partite dei maestri",D.partite.length,attivo==="partite","oro")}
   </nav>`;
  const strip=striscia?`<nav class="bk-strip" aria-label="Sezioni">${[["#biblioteca","🏠","Panoramica","home"],["#biblioteca/mappa","🕸️","Mappa","mappa"],...SEZIONI.map(s=>["#biblioteca/s/"+s.id,s.emoji,s.nome,s.id,s.c]),["#biblioteca/partite","📜","Partite","partite","oro"]]
     .map(([h,e,n,id,c])=>`<a href="${h}" class="${attivo===id?"on":""}" style="--sc:var(--c-${c||"oliva"})">${e} ${esc(n)}</a>`).join("")}</nav>`:"";
  el.innerHTML=`<section class="bib bk">${side}<div class="bk-main">${strip}${corpo}</div><div class="bk-pop" aria-hidden="true"></div></section>`;
  const on=el.querySelector(".bk-strip .on");if(on)on.scrollIntoView({inline:"center",block:"nearest"});
  return el.querySelector(".bk-main");
}

/* ---------- Schede ---------- */
export function scheda(a,D,{grande=false}={}){
  const s=trovaSezione(a.sez),pv=D.anteprime.arg[a.id]||{},u=unitaDi(a);
  const th=pv.p&&!pv.p.art?`<div class="bk-th" data-mini="${a.id}"></div>`:`<div class="bk-th art" aria-hidden="true"><span>${s.emoji}</span></div>`;
  return `<a class="bk-card${grande?" big":""}${studiato(a.id)?" done":""}" href="#biblioteca/a/${a.id}" data-id="${a.id}" style="--sc:var(--c-${s.c})">
    ${th}<span class="bk-flags">${u?`<em title="C'è la lezione nella Scuola">📘</em>`:""}${salvato(a.id)?`<em title="Salvato">🔖</em>`:""}${studiato(a.id)?`<em class="ok" title="Studiato">✓</em>`:""}</span>
    <span class="bk-cb"><b>${esc(a.titolo)}</b><span class="bk-lv">${pips(a.livello)} ${nomeLivello(a.livello)}</span></span></a>`;
}
function schedaPartita(p){
  const e=epocaDi(p.anno);
  return `<a class="bk-card gm" href="#biblioteca/partita/${p.id}" data-g="${p.id}" style="--sc:var(--c-oro)">
    <div class="bk-th" data-mini="g:${p.id}"></div>
    <span class="bk-cb"><b>${esc(p.titolo)}</b><span class="bk-who">${esc(p.bianco)} – ${esc(p.nero)}</span><span class="bk-lv">${e?e.emoji+" ":""}${esc(p.luogo)}, ${p.anno}</span></span></a>`;
}
/* Miniature pigre + finestra di anteprima al passaggio del mouse. */
function animaSchede(radice,D){
  pulisci(pigro(radice,box=>{const k=box.dataset.mini,p=k.startsWith("g:")?D.anteprime.par[k.slice(2)]:D.anteprime.arg[k]?.p;if(p)box.innerHTML=miniatura(p)}));
  if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
  const pop=radice.closest(".bk")?.querySelector(".bk-pop")||radice.querySelector(".bk-pop");if(!pop)return;
  let t=null,ferma=null,card=null;
  const chiudi=()=>{clearTimeout(t);if(ferma)ferma();ferma=null;card=null;pop.classList.remove("on")};
  const apri=c=>{
    const a=c.dataset.id&&D.per[c.dataset.id],g=c.dataset.g&&trovaPartita(c.dataset.g);
    let p,testo;
    if(a){const s=trovaSezione(a.sez),pv=D.anteprime.arg[a.id]||{},u=unitaDi(a);p=pv.p;
      const n=(pv.pos?.length||0)+(pv.lic?.length||0),np=pv.par?.length||0;
      testo=`<span class="bk-pk">${s.emoji} ${esc(s.nome)}</span><b>${esc(a.titolo)}</b><span class="bk-lv">${pips(a.livello)} ${nomeLivello(a.livello)}</span>
        <p>${esc(a.descrizione)}</p><span class="bk-pn">${u?"<em>📘 Lezione</em>":""}${n?`<em>🧩 ${n} da risolvere</em>`:""}${np?`<em>📜 ${np} ${np>1?"partite":"partita"}</em>`:""}${studiato(a.id)?"<em class=ok>✓ Studiato</em>":""}</span>`}
    else if(g){p=D.anteprime.par[g.id];testo=`<span class="bk-pk">📜 ${esc(g.luogo)}, ${g.anno}</span><b>${esc(g.titolo)}</b><span class="bk-who">${esc(g.bianco)} – ${esc(g.nero)}</span><p>${esc(g.intro)}</p>`}
    else return;
    pop.style.setProperty("--sc",getComputedStyle(c).getPropertyValue("--sc"));
    pop.innerHTML=`${p?`<div class="bk-pb"></div>`:""}<div class="bk-pt">${testo}</div>`;
    if(p)ferma=anima(pop.querySelector(".bk-pb"),p);
    const r=c.getBoundingClientRect(),W=Math.min(360,innerWidth-24);pop.style.width=W+"px";pop.classList.add("on");
    const H=pop.offsetHeight,x=r.right+12+W<innerWidth?r.right+12:r.left-12-W>0?r.left-12-W:Math.max(12,r.left+(r.width-W)/2);
    const y=Math.min(Math.max(12,r.top+(r.height-H)/2),innerHeight-H-12);pop.style.left=x+"px";pop.style.top=y+"px";
  };
  const su=e=>{const c=e.target.closest?.(".bk-card");if(!c||c===card)return;chiudi();card=c;t=setTimeout(()=>apri(c),380)};
  const via=e=>{const c=e.target.closest?.(".bk-card");if(c&&!c.contains(e.relatedTarget))chiudi()};
  radice.addEventListener("pointerover",su);radice.addEventListener("pointerout",via);
  addEventListener("scroll",chiudi,{passive:true,capture:true});
  pulisci(()=>{chiudi();removeEventListener("scroll",chiudi,{capture:true})});
}

/* ---------- Panoramica ---------- */
function panoramica(el,D){
  const st=studiati(),rec=recenti().map(id=>D.per[id]).filter(Boolean);
  const scaffale=s=>{const v=D.A.filter(a=>a.sez===s.id).sort(perLivello);
    return `<div class="bk-shelf" style="--sc:var(--c-${s.c})"><div class="bk-sh"><a href="#biblioteca/s/${s.id}"><i aria-hidden="true">${s.emoji}</i><h2>${esc(s.nome)}</h2></a><span class="muted">${fatti(D,s)?`${fatti(D,s)} di ${v.length} studiati`:`${v.length} argomenti`}</span><a class="bk-all" href="#biblioteca/s/${s.id}">Vedi tutti</a></div>
     <div class="bk-row">${v.slice(0,12).map(a=>scheda(a,D)).join("")}</div></div>`};
  const consigliato=D.A.filter(a=>!st.includes(a.id)&&a.prerequisiti.every(p=>st.includes(p))).sort(perLivello)[0];
  const main=guscio(el,D,"home",`
   <header class="bk-hero"><h1>Biblioteca</h1>
    <label class="bk-search"><span aria-hidden="true">🔎</span><input id="q" type="search" placeholder="Cerca: inchiodatura, Lucena, Morphy…" autocomplete="off"></label>
    <div class="bk-meter"><span><b>${st.length}</b> di ${D.A.length} argomenti studiati</span><i style="--p:${Math.round(st.length/D.A.length*100)}%"></i></div>
   </header>
   <div id="ris"></div>
   <div id="scaffali">
    <div class="bk-tiles" aria-label="Sezioni">${SEZIONI.map(s=>`<a href="#biblioteca/s/${s.id}" style="--sc:var(--c-${s.c})"><i aria-hidden="true">${s.emoji}</i><b>${esc(s.nome)}</b><small>${conta(D,s)}</small></a>`).join("")}
     <a href="#biblioteca/mappa" style="--sc:var(--c-lavanda)"><i aria-hidden="true">🕸️</i><b>Mappa</b><small>tutto</small></a><a href="#biblioteca/partite" style="--sc:var(--c-oro)"><i aria-hidden="true">📜</i><b>Partite</b><small>${D.partite.length}</small></a></div>
    ${rec.length||consigliato?`<div class="bk-shelf"><div class="bk-sh"><span><i aria-hidden="true">${rec.length?"⏯️":"✨"}</i><h2>${rec.length?"Riprendi da qui":"Da dove cominciare"}</h2></span></div>
      <div class="bk-row">${(rec.length?rec:[consigliato,...D.A.filter(a=>a.livello===consigliato.livello&&a.id!==consigliato.id&&!st.includes(a.id)).slice(0,7)]).map(a=>scheda(a,D)).join("")}</div></div>`:""}
    ${SEZIONI.map(scaffale).join("")}
    <div class="bk-shelf" style="--sc:var(--c-oro)"><div class="bk-sh"><a href="#biblioteca/partite"><i aria-hidden="true">📜</i><h2>Partite dei maestri</h2></a><span class="muted">${D.partite.length} partite</span><a class="bk-all" href="#biblioteca/partite">Vedi tutte</a></div>
     <div class="bk-row">${D.partite.filter(p=>Object.keys(p.note||{}).length>2).slice(0,12).map(schedaPartita).join("")}</div></div>
   </div>`,{striscia:false});
  animaSchede(main,D);
  const q=main.querySelector("#q"),ris=main.querySelector("#ris"),sc=main.querySelector("#scaffali");
  const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
  q.addEventListener("input",()=>{const t=norm(q.value.trim());
    if(t.length<2){ris.innerHTML="";sc.hidden=false;return}
    const a=D.A.filter(a=>norm(a.titolo+" "+a.descrizione).includes(t)).sort((x,y)=>(norm(y.titolo).includes(t)-norm(x.titolo).includes(t))||perLivello(x,y));
    const g=D.partite.filter(p=>norm(`${p.titolo} ${p.bianco} ${p.nero} ${p.luogo} ${p.anno}`).includes(t));
    sc.hidden=true;
    ris.innerHTML=a.length+g.length?`${a.length?`<h2 class="bk-rt">Argomenti <small>${a.length}</small></h2><div class="bk-grid">${a.map(x=>scheda(x,D)).join("")}</div>`:""}${g.length?`<h2 class="bk-rt">Partite <small>${g.length}</small></h2><div class="bk-grid">${g.slice(0,40).map(schedaPartita).join("")}</div>`:""}`:`<p class="muted">Nessun risultato per «${esc(q.value)}».</p>`;
    animaSchede(ris,D)});
}

/* ---------- Sezione ---------- */
function sezione(el,D,s){
  const v=D.A.filter(a=>a.sez===s.id).sort(perLivello),liv=[...new Set(v.map(a=>a.livello))];
  const n=fatti(D,s);
  const main=guscio(el,D,s.id,`
   <header class="ahead bk-sec" style="--sc:var(--c-${s.c})"><i class="bk-big" aria-hidden="true">${s.emoji}</i><div><h1>${esc(s.nome)}</h1><p>${esc(s.d)}</p>
    <div class="bk-meter"><span><b>${n}</b> di ${v.length} studiati</span><i style="--p:${Math.round(n/v.length*100)}%"></i></div></div></header>
   <div class="bk-bar"><div class="seg" role="tablist"><button role="tab" data-vista="schede" aria-selected="true">🗂️ Schede</button><button role="tab" data-vista="mappa" aria-selected="false">🕸️ Mappa</button></div>
    ${liv.length>1?`<div class="bk-chips" id="lv"><button data-l="t" class="on">Tutti</button>${liv.map(l=>`<button data-l="${l}">${nomeLivello(l)}</button>`).join("")}</div>`:""}</div>
   <div id="vista"></div>`);
  main.style.setProperty("--sc",`var(--c-${s.c})`);
  let vista="schede",L="t";
  const disegna=()=>{const box=main.querySelector("#vista");
    main.querySelectorAll("[data-vista]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.vista===vista)));
    const lv=main.querySelector("#lv");if(lv)lv.hidden=vista!=="schede";
    if(vista==="mappa"){box.innerHTML="";pulisci(disegnaMappa(box,D,{sezione:s,incorporata:true}));return}
    box.innerHTML=liv.filter(l=>L==="t"||l===+L).map(l=>`<h2 class="bk-rt">${pips(l)} ${nomeLivello(l)}</h2><div class="bk-grid">${v.filter(a=>a.livello===l).map(a=>scheda(a,D,{grande:true})).join("")}</div>`).join("");
    animaSchede(box,D)};
  main.querySelector(".seg").addEventListener("click",e=>{const b=e.target.closest("[data-vista]");if(b){vista=b.dataset.vista;disegna()}});
  main.querySelector("#lv")?.addEventListener("click",e=>{const b=e.target.closest("[data-l]");if(!b)return;L=b.dataset.l;main.querySelectorAll("#lv button").forEach(x=>x.classList.toggle("on",x===b));disegna()});
  disegna();
}

/* ---------- Mappa dello scibile ---------- */
function mappa(el,D,id){
  const s=trovaSezione(id);
  const main=guscio(el,D,"mappa",`<header class="ahead bk-sec" style="--sc:var(--c-${s?s.c:"lavanda"})"><i class="bk-big" aria-hidden="true">${s?s.emoji:"🕸️"}</i><div><h1>${s?esc(s.nome):"Mappa dello scibile"}</h1>
    <p>${s?esc(s.d):"Tutto quello che c'è da sapere sugli scacchi, in categorie. Aprine una per vedere i suoi argomenti e come si collegano."}</p></div></header><div id="vista"></div>`);
  pulisci(disegnaMappa(main.querySelector("#vista"),D,{sezione:s||null}));
}

/* ---------- I miei argomenti ---------- */
function miei(el,D){
  const sal=salvati().map(id=>D.per[id]).filter(Boolean),st=studiati().map(id=>D.per[id]).filter(Boolean),rec=recenti().map(id=>D.per[id]).filter(Boolean);
  const blocco=(em,t,v,vuoto)=>`<h2 class="bk-rt">${em} ${t} <small>${v.length}</small></h2>${v.length?`<div class="bk-grid">${v.map(a=>scheda(a,D,{grande:true})).join("")}</div>`:`<p class="muted">${vuoto}</p>`}`;
  const main=guscio(el,D,"salvati",`<header class="ahead bk-sec" style="--sc:var(--c-oliva)"><i class="bk-big" aria-hidden="true">🔖</i><div><h1>I miei argomenti</h1></div></header>
   ${blocco("🔖","Salvati per dopo",sal,"Nessun argomento salvato. Dentro ogni argomento c'è il pulsante «Salva».")}
   ${blocco("⏯️","Visti di recente",rec,"Non hai ancora aperto nessun argomento.")}
   ${blocco("✓","Studiati",st,"Quando finisci un argomento, segnalo come studiato: lo ritrovi qui.")}`);
  animaSchede(main,D);
}

/* ---------- Archivio delle partite ---------- */
function archivio(el,D,epoca){
  const main=guscio(el,D,"partite",`<header class="bk-hero"><h1>Partite dei maestri</h1></header>
   <div class="bk-bar"><div class="bk-chips" id="ep"><button data-e="" class="${epoca?"":"on"}">Tutte</button>${EPOCHE.map(e=>`<button data-e="${e.id}" class="${epoca===e.id?"on":""}">${e.emoji} ${e.nome} <small>${e.da?e.da:"…"}–${e.a<3000?e.a:"oggi"}</small></button>`).join("")}</div>
    <label class="bk-search sm"><span aria-hidden="true">🔎</span><input id="q" type="search" placeholder="Giocatore, luogo o anno" autocomplete="off"></label></div>
   <div id="vista"></div>`);
  let E=epoca||"";
  const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
  const disegna=()=>{const t=norm(main.querySelector("#q").value.trim());
    const v=D.partite.filter(p=>(!E||epocaDi(p.anno)?.id===E)&&(!t||norm(`${p.titolo} ${p.bianco} ${p.nero} ${p.luogo} ${p.anno}`).includes(t))).sort((a,b)=>a.anno-b.anno);
    const box=main.querySelector("#vista");
    box.innerHTML=v.length?`<div class="bk-grid">${v.map(schedaPartita).join("")}</div>`:`<p class="muted">Nessuna partita con questi filtri.</p>`;animaSchede(box,D)};
  main.querySelector("#ep").addEventListener("click",e=>{const b=e.target.closest("[data-e]");if(!b)return;E=b.dataset.e;main.querySelectorAll("#ep button").forEach(x=>x.classList.toggle("on",x===b));disegna()});
  main.querySelector("#q").addEventListener("input",disegna);
  disegna();
}

/* ---------- Una partita ---------- */
function vediPartita(el,p,D){
  const g=new Chess(),fens=[g.fen()],sans=[],ucis=[],cattura=[];
  for(const m of p.mosse.split(" ")){const r=g.move(m);sans.push(r.san);ucis.push(r.from+r.to+(r.promotion||""));cattura.push(!!r.captured);fens.push(g.fen())}
  const pgn=`[White "${p.bianco}"]\n[Black "${p.nero}"]\n[Site "${p.luogo}"]\n[Date "${p.anno}.??.??"]\n\n${p.mosse} *`;
  const arg=p.argomento&&D.per[p.argomento];let da=null;try{da=sessionStorage.getItem("biblioteca.da")}catch(e){}
  const indietro=da&&D.per[da]?{h:"#biblioteca/a/"+da,t:D.per[da].titolo}:{h:"#biblioteca/partite",t:"Partite dei maestri"};
  let pos=0;
  el.innerHTML=`<section class="bib game">
   <p><a class="back" href="${indietro.h}">&larr; ${esc(indietro.t)}</a></p>
   <div class="lesson">
    <div><div class="boardbox" id="bb"></div>
     <div class="underboard"><span id="turno" class="turn"></span>
      <span class="ctrl"><button class="btn" id="ini" aria-label="Inizio">&#8676;</button><button class="btn" id="ind" aria-label="Mossa precedente">&larr;</button><button class="btn pri" id="avanti" aria-label="Mossa successiva">&rarr;</button><button class="btn" id="fine" aria-label="Fine">&#8677;</button></span></div></div>
    <div class="sidecol">
     <div class="panel"><span class="kind">${epocaDi(p.anno)?.emoji||""} ${p.anno}</span><h2>${esc(p.titolo)}</h2>
      <p class="muted" style="margin:0 0 6px">${esc(p.bianco)} – ${esc(p.nero)} · ${esc(p.luogo)}, ${p.anno}</p>
      <p>${esc(p.intro)}</p>
      ${arg?`<p class="bk-tema">Argomento: <a href="#biblioteca/a/${arg.id}">${trovaSezione(arg.sez).emoji} ${esc(arg.titolo)}</a></p>`:""}
      <div class="moves" id="mv" role="group" aria-label="Mosse"></div>
      <div class="comment" id="cm" aria-live="polite"></div>
      <div class="actions"><button class="btn why" id="perche" disabled aria-label="Perché questa mossa?"><b>?</b> Perché questa mossa</button>
       <button class="btn" id="analizza">Analizza con Stockfish</button><button class="btn" id="gioca">Gioca da qui</button></div>
      <div class="whybox" id="box"></div>
     </div></div></div></section>`;
  const $=s=>el.querySelector(s);
  const board=new Board($("#bb"),{fen:fens[0],onRender:b=>{const t=b.game.turn();$("#turno").innerHTML=`<i style="background:${t==="w"?"#fbfaf6":"#1b1d1c"}"></i>Muove il ${t==="w"?"Bianco":"Nero"}`}});
  const sp=creaSpiegatore();pulisci(()=>sp.chiudi());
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
  document.addEventListener("keydown",tasti);pulisci(()=>document.removeEventListener("keydown",tasti));
  disegna();
}
