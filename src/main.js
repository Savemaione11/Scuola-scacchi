import {Z} from "./core/scala.js"; /* per primo: imposta la scala prima che le pagine si misurino */
/* caratteri inclusi nel sito (licenza OFL), così funzionano anche senza Internet */
import "@fontsource/noto-sans/400.css";
import "@fontsource/noto-sans/400-italic.css";
import "@fontsource/noto-sans/700.css";
import "./styles/tokens.css";
import "./styles/app.css";
import * as home from "./areas/home/index.js";
import * as scuola from "./areas/scuola/index.js";
import * as allenamento from "./areas/allenamento/index.js";
import * as gioca from "./areas/gioca/index.js";
import * as biblioteca from "./areas/biblioteca/index.js";
import * as profilo from "./areas/profilo/index.js";
import * as impostazioni from "./areas/impostazioni/index.js";
import * as aperture from "./areas/aperture/index.js";
import "./styles/tema.css";
import "./styles/scuro.css";
import "./styles/identita.css";
import "./styles/testata.css";
import "./styles/stati.css";
import "./styles/impaginazione.css";
import "./styles/senza-riquadri.css";
import "./styles/colori.css";
import "./styles/moto-icone.css";
import "./styles/zona-sicura.css";
import "./styles/caratteri.css";
import "./styles/frecce.css";
import "./styles/chimuove.css";
import {icoLinea,ICONE_LINEA,LENTE} from "./core/icons.js";
import {initMenu} from "./core/menu.js";
import {apertura} from "./core/apertura.js";
import {logoSvg} from "./core/logo.js";
import {avviaOffline} from "./core/offline.js";
import {preparaArrivoPgn} from "./core/pgnarrivo.js";
import {avviso} from "./core/avviso.js";
import {avviaSinc} from "./core/sinc.js";
import {benvenuto} from "./core/benvenuto.js";
import {store} from "./core/store.js";
import {applicaTesto} from "./core/testo.js";
import {applicaAspetto} from "./core/aspetto.js";
import {applicaScuro,scambiaTema,tastoHtml} from "./core/scuro.js";
import {avviaRicerca} from "./core/ricerca.js";
import {avviaMovimento} from "./core/movimento.js";
import {avviaSincPartite} from "./areas/gioca/sincpartite.js";
import {puoUscire} from "./core/uscita.js";

applicaTesto();
applicaScuro();
applicaAspetto();

/* Scorciatoia sempre visibile nella barra laterale (PC): la prossima lezione, da qualunque pagina. */
const sideNext=document.createElement("a");sideNext.className="side-next";sideNext.hidden=true;
document.querySelector(".sidebar").appendChild(sideNext);
function aggiornaProssima(key){
  const prog=store.get("scuola.progress",{done:[]});
  const p=scuola.prossimaUnita(prog),v=p?null:scuola.verificaPronta(prog);
  sideNext.hidden=(!p&&!v)||key==="home"||key==="scuola";
  if(v){sideNext.href="#scuola/"+v.id;sideNext.innerHTML=`<span class="sn-k">Ora tocca a te</span><b>${v.titolo}</b><span class="sn-n">Fine del capitolo <span aria-hidden="true">→</span></span>`;return}
  if(!p)return;
  const avviata=store.get("scuola.passo."+p.id,0)>0;
  sideNext.href="#scuola/"+p.id;
  sideNext.innerHTML=`<span class="sn-k">${avviata?"Riprendi":"Ora tocca a te"}</span><b>${p.titolo.replace(/[&<>]/g,"")}</b><span class="sn-n">Lezione ${p.num} <span aria-hidden="true">→</span></span>`;
}

let ultimoHash=null;
/* Registro delle aree: ognuna esporta mount(el, ctx) e unmount(). */
/* Revisione: pagina propria nel menu, codice di Gioca (stesso motore e stesse partite salvate) */
const revisione={mount:gioca.mountRevisione,unmount:gioca.unmount};
const AREAS={home,scuola,allenamento,gioca,revisione,biblioteca,profilo,impostazioni};
const app=document.querySelector("#app");
let current=null;

/* Voci del menu: barra laterale su PC, barra in basso su telefono. Ogni voce ha un ruolo solo:
   Oggi = cosa fare adesso · Gioca = partite contro il computer e con gli amici · Revisione = le tue partite, analisi e importazione · Scuola = il percorso a lezioni ·
   Allenati = tutti i puzzle ed esercizi: errori e ripasso, per argomento, su misura, del giorno, test d'ingresso ·
   Biblioteca = consultare un argomento (in fondo le partite dei maestri) · Profilo = progressi, nome e immagine.
   Impostazioni (con i Salvataggi) ha un tasto suo in fondo alla barra laterale e in «Altro». */
const NAV=[
  {id:"home",label:"Oggi",short:"Oggi"},
  {id:"gioca",label:"Gioca",short:"Gioca"},
  {id:"revisione",label:"Revisione",short:"Revisione"},
  {id:"scuola",label:"Scuola",short:"Scuola"},
  {id:"allenamento",label:"Allenati",short:"Allenati"},
  {id:"biblioteca",label:"Biblioteca",short:"Biblioteca"},
  {id:"profilo",label:"Profilo",short:"Profilo"}
];
const voce=(n,short)=>`<a href="#${n.id}" data-v="${n.id}" data-area="${n.id}">${icoLinea(n.id)}<span>${short?n.short:n.label}</span></a>`;
document.querySelector("#sidenav").innerHTML=NAV.map(n=>voce(n,false)).join("");
/* Telefono: cinque voci in basso (Oggi, Gioca, Revisione, Scuola, Allenati), il resto dentro «Altro» (un foglio che si apre sopra la barra). */
const IN_BASSO=["home","gioca","revisione","scuola","allenamento"],IN_ALTRO=NAV.filter(n=>!IN_BASSO.includes(n.id));
const PUNTI=`<span class="ni"><svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg></span>`;
const bn=document.querySelector("#bottomnav");
bn.innerHTML=IN_BASSO.map(id=>voce(NAV.find(n=>n.id===id),true)).join("")+
  `<button type="button" class="bn-altro" aria-expanded="false" aria-controls="bn-foglio">${PUNTI}<span>Altro</span></button>`;
/* Impostazioni (con i Salvataggi): in fondo alla barra laterale e in «Altro», sopra il tasto rapido del tema */
const INGRANAGGIO=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>`;
const tastoImp=`<a href="#impostazioni" class="imp-l" data-v="impostazioni">${INGRANAGGIO}<span>Impostazioni</span></a>`;
bn.insertAdjacentHTML("afterend",`<div id="bn-foglio" class="bn-foglio" hidden>${IN_ALTRO.map(n=>voce(n,false)).join("")}<button type="button" class="rc-apri">${LENTE}<span>Cerca</span></button>${tastoImp}<button type="button" class="scuro-t">${tastoHtml()}</button></div>`);
document.querySelector(".sidebar").insertAdjacentHTML("beforeend",`<div class="side-giu">${tastoImp}<button type="button" class="scuro-t">${tastoHtml()}</button></div>`);
document.addEventListener("click",e=>{if(e.target.closest(".scuro-t"))scambiaTema()});
const bnAltro=bn.querySelector(".bn-altro"),bnFoglio=document.querySelector("#bn-foglio");
const chiudiAltro=()=>{bnFoglio.hidden=true;bnAltro.setAttribute("aria-expanded","false")};
bnAltro.addEventListener("click",e=>{e.stopPropagation();const apri=bnFoglio.hidden;bnFoglio.hidden=!apri;bnAltro.setAttribute("aria-expanded",String(apri))});
document.addEventListener("click",e=>{if(!bnFoglio.hidden&&!bnFoglio.contains(e.target))chiudiAltro()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")chiudiAltro()});
window.addEventListener("hashchange",chiudiAltro);
bnFoglio.addEventListener("click",e=>{if(e.target.closest(".rc-apri"))chiudiAltro()});

/* Indicatore della voce attiva: un riquadro che scivola da una voce all'altra (barra laterale e barra in basso). */
const indicatori=["#sidenav","#bottomnav"].map(s=>{
  const nav=document.querySelector(s),i=document.createElement("i");
  i.className="nav-ind";i.setAttribute("aria-hidden","true");nav.prepend(i);return {nav,i,primo:true};
});
function posizionaIndicatori(){
  indicatori.forEach(o=>{
    const a=o.nav.querySelector(":scope>.on");
    if(!a||!a.offsetWidth){o.i.style.opacity="0";return}
    o.i.style.width=a.offsetWidth+"px";o.i.style.height=a.offsetHeight+"px";
    o.i.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop}px)`;
    o.i.style.opacity="1";
    if(o.primo){o.primo=false;o.i.classList.add("pronto")}
  });
}
window.addEventListener("resize",posizionaIndicatori);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(posizionaIndicatori);

let osserva=null;
/* Titolo della pagina principale di ogni sezione: la stessa icona del menu, nel colore della sezione (Saverio 02/12: «⚔ Gioca»).
   Oggi ha già il calendarietto accanto al saluto. Alcune aree disegnano la pagina dopo un caricamento: si guarda per qualche secondo. */
function iconaTitolo(key,sub){
  if(osserva){osserva.disconnect();osserva=null}
  if(key==="home"||!ICONE_LINEA[key]||(sub&&!["profilo","impostazioni"].includes(key)&&!(key==="revisione"&&sub==="importa")))return;
  const metti=()=>{
    const h1=app.querySelector("h1");
    if(!h1)return false;
    if(!h1.closest(".ahead,.lhead")&&!h1.querySelector(".h1-ic"))h1.insertAdjacentHTML("afterbegin",`<span class="h1-ic" data-area="${key}">${ICONE_LINEA[key]}</span>`);
    return true;
  };
  if(metti())return;
  osserva=new MutationObserver(()=>{if(metti()){osserva.disconnect();osserva=null}});
  osserva.observe(app,{childList:true,subtree:true});
  setTimeout(()=>{if(osserva){osserva.disconnect();osserva=null}},4000);
}

/* Misura quanto in basso comincia la scacchiera, così le schermate con scacchiera stanno nell'altezza della finestra. */
let misuraInCorso=false;
function misuraLezione(){
  /* scacchiera appena comparsa: si misura subito, così il primo disegno ha già la misura giusta (niente scacchiera che cresce) */
  if(!app.style.getPropertyValue("--lt")){const l=app.querySelector(".lesson");if(l)app.style.setProperty("--lt",Math.round((l.getBoundingClientRect().top+window.scrollY)/Z())+"px")}
  if(misuraInCorso)return;
  misuraInCorso=true;
  requestAnimationFrame(()=>{
    misuraInCorso=false;
    const l=app.querySelector(".lesson");
    if(l)app.style.setProperty("--lt",Math.round((l.getBoundingClientRect().top+window.scrollY)/Z())+"px");
    else app.style.removeProperty("--lt");
    aggiornaFade();
  });
}
/* colonna di destra della lezione: dissolvenza in basso solo se c'è ancora da scorrere */
function aggiornaFade(){
  const c=app.querySelector(".lesson>:last-child");
  if(c)c.classList.toggle("fade",c.scrollHeight-c.clientHeight>4&&c.scrollTop+c.clientHeight<c.scrollHeight-4);
}
app.addEventListener("scroll",aggiornaFade,true);
new MutationObserver(misuraLezione).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});
window.addEventListener("resize",misuraLezione);

function route(){
  /* pagina che chiede conferma prima di uscire (partita online in corso): se si resta, si rimette l'indirizzo */
  if(location.hash!==ultimoHash&&!puoUscire()){history.replaceState(null,"",ultimoHash||"#home");return}
  ultimoHash=location.hash;
  let [name,...rest]=(location.hash||"#home").slice(1).split("/");
  /* le Aperture sono una sezione dell'Allenamento: i vecchi indirizzi #aperture/... restano validi */
  if(name==="aperture"){rest=["aperture",...rest];name="allenamento"}
  /* vecchi indirizzi: le Partite sono l'ultima sezione della Biblioteca, i Puzzle hanno una voce propria */
  if(name==="partite"){history.replaceState(null,"","#biblioteca/partite"+(rest.length?"/"+rest.join("/"):""));name="biblioteca";rest=["partite",...rest]}
  /* i Puzzle ora stanno dentro «Allenati»: #puzzle/... (e il vecchio #allenamento/puzzle) portano alla stessa pagina */
  if(name==="puzzle"||(name==="allenamento"&&rest[0]==="puzzle")){
    if(name==="allenamento")rest=rest.slice(1);
    name="allenamento";history.replaceState(null,"","#allenamento"+(rest.length?"/"+rest.join("/"):""));
  }
  /* revisione delle partite e posizioni da studiare: ora stanno in Revisione */
  if(name==="gioca"&&["rivedi","studio"].includes(rest[0])&&rest[1]){
    rest=[rest[0]==="rivedi"?"partita":"studio",...rest.slice(1)];name="revisione";
    history.replaceState(null,"","#revisione/"+rest.join("/"));
  }
  /* Impostazioni e Salvataggi stavano dentro Profilo (fino al 02/12/2026): i vecchi indirizzi portano alla voce Impostazioni */
  if(name==="profilo"&&rest.length){
    const [p,...r]=rest;let nuovo=null;
    if(p==="impostazioni")nuovo=r[0]==="profilo"?"profilo/nome":["impostazioni",...r].join("/");
    else if(p==="salvataggi"||p==="salva")nuovo="impostazioni/salvataggi";
    else if(p==="aspetto")nuovo="impostazioni/aspetto";
    else if(p==="ricevi"||p==="sinc")nuovo=["impostazioni",...rest].join("/");
    if(nuovo){history.replaceState(null,"","#"+nuovo);[name,...rest]=nuovo.split("/")}
  }
  /* la mappa della Scuola ora è la pagina della Scuola */
  if(name==="scuola"&&rest[0]==="mappa"){history.replaceState(null,"","#scuola");rest=[]}
  const key=AREAS[name]?name:"home";
  const sub=key===name?rest.join("/"):"";
  document.querySelectorAll("[data-v]").forEach(a=>{const on=a.dataset.v===key;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  bnAltro.classList.toggle("on",key==="impostazioni"||IN_ALTRO.some(n=>n.id===key));
  document.body.dataset.area=key;
  posizionaIndicatori();
  /* in lezione (o altra pagina a tutto schermo) si nasconde la barra in basso su telefono */
  /* anche puzzle ed esercizi: si esce col pulsante in alto e la scacchiera resta in vista insieme al testo */
  const esercizio=key==="allenamento"&&/^(tema|mix|allenati|ingresso|giorno|ripasso\/puzzle|finali\/|cieca\/)/.test(sub);
  /* partita con un amico: scacchiera a tutto schermo sul telefono, dalla pre-lobby alla fine */
  const online=key==="gioca"&&/^online\//.test(sub);
  document.body.classList.toggle("focus",(key==="scuola"&&sub!=="")||esercizio||online);
  try{if(current&&current.unmount)current.unmount()}catch(e){console.error(e)}
  current=AREAS[key];
  app.innerHTML="";
  /* se una pagina si rompe (dati salvati strani, file mancante) non resta una pagina bianca */
  try{current.mount(app,{sub})}catch(e){console.error(e);app.innerHTML=`<section class="area"><h1>Qualcosa non ha funzionato</h1><p class="lead">Questa pagina non si è aperta. Ricarica, oppure torna a <a class="lnk" href="#home">Oggi</a>.</p></section>`}
  /* titolo di pagina di ogni area (non Scuola, non le pagine già col titolo illustrato): icona 3D dell'area.
     Alcune aree disegnano la pagina dopo un caricamento: si guarda per qualche secondo. */
  iconaTitolo(key,sub);
  aggiornaProssima(key);
  window.scrollTo(0,0);
  ultimoHash=location.hash;
}
initMenu();
avviaRicerca();
avviaMovimento(app);
avviaOffline(avviso);
/* Dopo un aggiornamento del sito una pagina rimasta aperta può chiedere file che non esistono più
   (per esempio una lezione): si ricarica da sola, una volta sola, e prende la versione nuova. */
function ricaricaPerAggiornamento(e){
  try{if(sessionStorage.getItem("ricaricata-per-aggiornamento"))return;sessionStorage.setItem("ricaricata-per-aggiornamento","1")}catch(x){return}
  e?.preventDefault?.();location.reload();
}
addEventListener("vite:preloadError",ricaricaPerAggiornamento);
addEventListener("unhandledrejection",e=>{if(/dynamically imported module|Importing a module script failed|error loading dynamically imported/i.test(String(e.reason?.message||e.reason)))ricaricaPerAggiornamento(e)});
setTimeout(()=>{try{sessionStorage.removeItem("ricaricata-per-aggiornamento")}catch(x){}},30000);
/* archivio del browser pieno: i progressi non si salvano più, lo si dice una volta */
addEventListener("archivio-pieno",()=>avviso("La memoria del browser per l'app è piena: gli ultimi progressi non si sono salvati. Togli qualche partita salvata in Revisione.",null,null,12000),{once:true});
/* salvataggio automatico (se acceso): arrivando progressi da un altro dispositivo si ridisegna la pagina */
avviaSinc((chiavi,motivo)=>{applicaScuro();applicaAspetto();avviso("Progressi aggiornati da un altro dispositivo.","Aggiorna",()=>location.reload(),12000)});
/* ogni pagina parte dall'inizio: il browser non rimette lo scorrimento della pagina di prima */
try{history.scrollRestoration="manual"}catch(e){}
window.addEventListener("hashchange",route);
{const mk=document.querySelector(".brand .mk");if(mk)mk.innerHTML=logoSvg();}
apertura();
preparaArrivoPgn();   // file .pgn aperti o condivisi con l'app: si va in Revisione › Analizza un'altra partita
route();
benvenuto();
/* i dati di Allenati (primo puzzle, puzzle del giorno) si preparano appena l'app è ferma: aprendola, la pagina compare tutta insieme; */
/* allo stesso modo l'elenco delle partenze di Gioca, gli argomenti della Biblioteca e il catalogo delle aperture: ogni pagina compare subito, senza pezzi che arrivano dopo */
(window.requestIdleCallback||(f=>setTimeout(f,1200)))(()=>{allenamento.prepara();gioca.preparaMenu();biblioteca.prepara();aperture.prepara()},{timeout:3000});
/* partite da Lichess e Chess.com: all'apertura si scaricano le nuove e Stockfish le analizza quando l'app è ferma */
avviaSincPartite();
