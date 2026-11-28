/* Area «Biblioteca»: solo consultazione. Ogni argomento ha una pagina con spiegazione ed esempi.
   #biblioteca            panoramica: ricerca e sezioni
   #biblioteca/s/<sez>    una sezione
   #biblioteca/a/<id>     pagina di un argomento
   #biblioteca/fonti      catalogo delle fonti
   #biblioteca/fonte/<id> scheda bibliografica
   #biblioteca/salvati    argomenti salvati, visti e studiati
   Le partite dei maestri sono nell'area Partite (#partite). */
import {nomeLivello,pips} from "../../core/livelli.js";
import {SEZIONI,trovaSezione} from "./sezioni.js";
import {carica,studiati,salvati,recenti} from "./dati.js";
import {paginaArgomento} from "./argomento.js";
import {scheda,animaSchede as anima_,esc} from "./schede.js";
import {percorso,vistaCatalogo,vistaFonte} from "./fonti.js";
import "./biblioteca.css";

let pulizia=[];
const pulisci=f=>pulizia.push(f);
const animaSchede=(r,D)=>anima_(r,D,pulisci);
export async function mount(el,ctx){
  const [pagina,id]=(ctx.sub||"").split("/");
  /* vecchi indirizzi: le partite ora hanno un'area propria */
  if(pagina==="partite")return location.replace("#partite"+(id?"/"+id:""));
  if(pagina==="partita")return location.replace("#partite/p/"+id);
  if(pagina==="mappa"||pagina==="argomenti")return location.replace(id?"#biblioteca/s/"+id:"#biblioteca");
  el.innerHTML=`<section class="bib"><p class="muted">Apro la biblioteca…</p></section>`;
  let D;
  try{D=await carica()}catch(e){el.innerHTML=`<section class="bib"><h1>Biblioteca</h1><p class="muted">Impossibile caricare la biblioteca. Controlla la connessione e riprova.</p></section>`;return}
  if(!el.isConnected)return;
  if(pagina==="a"&&D.per[id]&&trovaSezione(D.per[id].sez))return pulisci(await paginaArgomento(el,D.per[id],D));
  if(pagina==="s"&&trovaSezione(id))return sezione(el,D,trovaSezione(id));
  if(pagina==="salvati")return miei(el,D);
  if(pagina==="fonti")return vistaCatalogo(guscio(el,D,"fonti",""),D,id);
  if(pagina==="fonte"&&D.fontiPerId[id])return vistaFonte(guscio(el,D,"fonti",""),D,D.fontiPerId[id]);
  panoramica(el,D);
}
export function unmount(){pulizia.forEach(f=>{try{f()}catch(e){}});pulizia=[]}

const conta=(D,s)=>D.A.filter(a=>a.sez===s.id).length;
const fatti=(D,s)=>{const st=studiati();return D.A.filter(a=>a.sez===s.id&&st.includes(a.id)).length};
const perLivello=(x,y)=>x.livello-y.livello||x.titolo.localeCompare(y.titolo,"it");

/* ---------- Guscio: menu delle sezioni a sinistra (PC) o striscia scorrevole (telefono) ---------- */
function guscio(el,D,attivo,corpo,{striscia=true}={}){
  try{sessionStorage.removeItem("biblioteca.da")}catch(e){}
  const voce=(href,em,nome,n,on,c)=>`<a href="${href}" class="${on?"on":""}" style="--sc:var(--c-${c||"oliva"})"${on?' aria-current="page"':""}><i aria-hidden="true">${em}</i><span>${esc(nome)}</span>${n!=null?`<small>${n}</small>`:""}</a>`;
  const side=`<nav class="bk-side" aria-label="Sezioni della biblioteca">
     ${voce("#biblioteca","🏠","Panoramica",null,attivo==="home")}
     ${voce("#biblioteca/salvati","🔖","I miei argomenti",salvati().length||null,attivo==="salvati")}
     ${D.fonti.length?voce("#biblioteca/fonti","📚","Catalogo delle fonti",null,attivo==="fonti"):""}
     <p class="bk-sg">Argomenti</p>
     ${SEZIONI.map(s=>voce("#biblioteca/s/"+s.id,s.emoji,s.nome,conta(D,s),attivo===s.id,s.c)).join("")}
   </nav>`;
  const strip=striscia?`<nav class="bk-strip" aria-label="Sezioni">${[["#biblioteca","🏠","Panoramica","home"],...(D.fonti.length?[["#biblioteca/fonti","📚","Catalogo delle fonti","fonti"]]:[]),...SEZIONI.map(s=>["#biblioteca/s/"+s.id,s.emoji,s.nome,s.id,s.c])]
     .map(([h,e,n,id,c])=>`<a href="${h}" class="${attivo===id?"on":""}" style="--sc:var(--c-${c||"oliva"})">${e} ${esc(n)}</a>`).join("")}</nav>`:"";
  el.innerHTML=`<section class="bib bk">${side}<div class="bk-main">${strip}${corpo}</div><div class="bk-pop" aria-hidden="true"></div></section>`;
  const on=el.querySelector(".bk-strip .on");if(on)on.scrollIntoView({inline:"center",block:"nearest"});
  return el.querySelector(".bk-main");
}

/* ---------- Panoramica: ricerca, «riprendi da qui» e le sezioni in riquadri grandi ---------- */
function panoramica(el,D){
  const st=studiati(),rec=recenti().map(id=>D.per[id]).filter(a=>a&&trovaSezione(a.sez)).slice(0,8);
  const main=guscio(el,D,"home",`
   <header class="bk-hero"><h1>Biblioteca</h1>
    <label class="bk-search"><span aria-hidden="true">🔎</span><input id="q" type="search" placeholder="Cerca un argomento: inchiodatura, Lucena, pedone isolato…" autocomplete="off"></label>
    <div class="bk-meter"><span><b>${st.length}</b> di ${D.A.length} argomenti studiati</span><i style="--p:${Math.round(st.length/D.A.length*100)}%"></i></div>
   </header>
   <div id="ris"></div>
   <div id="scaffali">
    ${D.fonti.length?`<a class="bk-catalogo-link" href="#biblioteca/fonti"><span aria-hidden="true">📚</span><b>Catalogo delle fonti</b><small>${D.fonti.length} opere e risorse</small><span aria-hidden="true">→</span></a>`:""}
    ${rec.length?`<div class="bk-shelf"><div class="bk-sh"><span><i aria-hidden="true">⏯️</i><h2>Riprendi da qui</h2></span></div>
      <div class="bk-row">${rec.map(a=>scheda(a,D)).join("")}</div></div>`:""}
    <div class="bk-tiles big" aria-label="Sezioni">${SEZIONI.map(s=>{const n=conta(D,s),f=fatti(D,s);return `<a href="#biblioteca/s/${s.id}" style="--sc:var(--c-${s.c})"><i aria-hidden="true">${s.emoji}</i><b>${esc(s.nome)}</b><span>${esc(s.d)}</span><small>${f?`${f} di ${n} studiati`:`${n} argomenti`}</small></a>`}).join("")}</div>
   </div>`,{striscia:false});
  animaSchede(main,D);
  const q=main.querySelector("#q"),ris=main.querySelector("#ris"),sc=main.querySelector("#scaffali");
  const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  q.addEventListener("input",()=>{const t=norm(q.value.trim());
    if(t.length<2){ris.innerHTML="";sc.hidden=false;return}
    const a=D.A.filter(a=>norm(a.titolo+" "+a.descrizione).includes(t)).sort((x,y)=>(norm(y.titolo).includes(t)-norm(x.titolo).includes(t))||perLivello(x,y));
    sc.hidden=true;
    ris.innerHTML=a.length?`<h2 class="bk-rt">Argomenti <small>${a.length}</small></h2><div class="bk-grid">${a.map(x=>scheda(x,D)).join("")}</div>`:`<p class="muted">Nessun argomento per «${esc(q.value)}». Le partite si cercano in <a href="#partite">Partite</a>.</p>`;
    animaSchede(ris,D)});
}

/* ---------- Sezione ---------- */
function sezione(el,D,s){
  const v=D.A.filter(a=>a.sez===s.id).sort(perLivello),liv=[...new Set(v.map(a=>a.livello))];
  const n=fatti(D,s);
  const main=guscio(el,D,s.id,`
   <header class="ahead bk-sec" style="--sc:var(--c-${s.c})"><i class="bk-big" aria-hidden="true">${s.emoji}</i><div><h1>${esc(s.nome)}</h1><p>${esc(s.d)}</p>
    <div class="bk-meter"><span><b>${n}</b> di ${v.length} studiati</span><i style="--p:${Math.round(n/v.length*100)}%"></i></div></div></header>
   ${percorso(D,s)}
   ${liv.length>1?`<div class="bk-bar"><div class="bk-chips" id="lv"><button data-l="t" class="on">Tutti</button>${liv.map(l=>`<button data-l="${l}">${nomeLivello(l)}</button>`).join("")}</div></div>`:""}
   <div id="vista"></div>`);
  main.style.setProperty("--sc",`var(--c-${s.c})`);
  let L="t";
  const disegna=()=>{const box=main.querySelector("#vista");
    box.innerHTML=liv.filter(l=>L==="t"||l===+L).map(l=>`<h2 class="bk-rt">${pips(l)} ${nomeLivello(l)}</h2><div class="bk-grid">${v.filter(a=>a.livello===l).map(a=>scheda(a,D,{grande:true})).join("")}</div>`).join("");
    animaSchede(box,D)};
  main.querySelector("#lv")?.addEventListener("click",e=>{const b=e.target.closest("[data-l]");if(!b)return;L=b.dataset.l;main.querySelectorAll("#lv button").forEach(x=>x.classList.toggle("on",x===b));disegna()});
  disegna();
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
