/* Impostazioni › Salvataggi: salvataggio automatico, file e link per passare i progressi su un altro dispositivo,
   tornare al salvataggio di prima, azzerare statistiche o livello. Prima stava in Profilo (fino al 02/12/2026). */
import {menu} from "../../core/menu.js";
import {avviso} from "../../core/avviso.js";
import * as B from "../../core/backup.js";
import * as O from "../../core/offline.js";
import * as S from "../../core/sinc.js";
import {apriAzzera} from "../allenamento/azzera.js";

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fa=ms=>{const d=Math.floor((Date.now()-ms)/864e5);return d<=0?"oggi":d===1?"ieri":`${d} giorni fa`};
const dataIt=d=>d.toLocaleDateString("it-IT",{day:"numeric",month:"long",year:"numeric"});

let el=null,vivo=()=>false,ridisegna=()=>{},ricevuto=null,codiceLink=null,togliSinc=null;

/* riassunto nel menu dei gruppi */
export function statoSalvataggi(){
  const i=S.disponibile()&&S.info();
  if(i)return i.ultima?`Salvato ${S.quando(i.ultima)}`:"Salvataggio automatico acceso";
  const ult=B.ultimoSalvataggio();
  return ult?`Ultimo file ${fa(ult)}`:"Progressi non salvati";
}
/* link di trasferimento o di collegamento aperti su questo dispositivo */
export function riceviCodice(codice){
  ricevuto=null;
  return B.leggiCodice(codice).then(b=>{ricevuto=b;return true});
}
export function proponiCollegamento(codice){codiceLink=S.normalizza(codice)}
export function smontaSalvataggi(){el=null;if(togliSinc){togliSinc();togliSinc=null}}

function righe(r){
  const x=[];
  x.push(`${r.unita} ${r.unita===1?"lezione":"lezioni"}`);x.push(`${r.esercizi} esercizi`);
  if(r.aperture)x.push(`${r.aperture} linee di repertorio`);
  if(r.partite)x.push(`${r.partite} partite`);
  return x.join(" · ");
}
export function salvataggiHtml(){
  const ult=B.ultimoSalvataggio(),qui=B.riassunto(B.raccogli()),copia=B.copiaPrecedente();
  const conferma=ricevuto?(()=>{const r=B.riassunto(ricevuto);return `<div class="pf-box pf-conf" id="pfConf">
     <h3>Caricare questi progressi?</h3>
     <p>Salvataggio${r.data?` del ${dataIt(r.data)}`:""}: <b>${righe(r)}</b>.</p>
     <p class="muted">Prenderanno il posto di quelli di questo dispositivo (${righe(qui)}). Se cambi idea puoi tornare indietro.</p>
     <div class="pf-row"><button type="button" class="btn pri" id="pfSi">Carica questi progressi</button><button type="button" class="btn" id="pfNo">Lascia stare</button></div></div>`})():"";
  const voci=`${B.puoCondividereFile()?`<button type="button" data-az="condividi"><b>Invia il file</b></button>`:""}
    <button type="button" data-az="file"><b>Scarica il file</b></button>
    <button type="button" data-az="link"><b>Copia il link</b></button>`;
  return `<div class="im-sv">${conferma}
  <div class="pf-box" id="pfSinc">${sincHtml()}</div>
  <details class="pf-box pf-alt"${ricevuto?" open":""}><summary><b>File o link</b></summary>
    <p class="muted">Una copia da tenere o da aprire su un altro dispositivo. ${ult?`Ultimo file ${fa(ult)}.`:""}</p>
    <div class="pf-row">${menu("Salva",voci,"pf-save")}<label class="btn pf-file">Carica un file<input type="file" id="pfFile" accept=".json,application/json"></label><button type="button" class="btn" id="pfIncolla">Incolla un link</button></div>
    <div class="pf-link" id="pfLink" hidden><p class="muted">Link copiato.</p><textarea readonly rows="3" aria-label="Link di trasferimento"></textarea></div>
    <form class="pf-paste" id="pfPaste" hidden><textarea rows="3" placeholder="Incolla qui il link o il codice" aria-label="Link o codice"></textarea><button class="btn pri">Leggi</button></form>
  </details>
  ${copia?`<div class="pf-box"><h3>Tornare a prima?</h3><p class="muted">Prima dell'ultimo caricamento qui c'erano: ${righe(B.riassunto(copia))}.</p><div class="pf-row"><button type="button" class="btn" id="pfUndo">Ripristina i progressi di prima</button></div></div>`:""}
   <div class="pf-box pf-azz"><div><h3>Ricominciare da zero</h3><p class="muted">Livello, statistiche, ripassi: scegli tu cosa. Le lezioni restano.</p></div><button type="button" class="btn" id="pfAzz">Azzera</button></div></div>`;
}

/* ---- salvataggio automatico ---- */
const ora=ms=>new Date(ms).toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"});
function sincHtml(){
  if(!S.disponibile())return `<h3>Salvataggio automatico</h3><p class="muted">Non disponibile su questo browser: usa il file o il link.</p>`;
  const i=S.info();
  const sw=`<div class="pf-set"><span id="pfSwL"><b>Salvataggio automatico</b></span><button type="button" class="pf-sw" id="pfSw" role="switch" aria-labelledby="pfSwL" aria-checked="${!!i}"><i></i></button></div>`;
  if(!i){
    const prop=codiceLink?`<div class="pf-conf-i"><p><b>Collegare questo dispositivo al codice ${esc(codiceLink)}?</b> I progressi si uniscono, per ogni cosa vale il più recente.</p><div class="pf-row"><button type="button" class="btn pri" id="pfCollegaLink">Collega</button><button type="button" class="btn" id="pfNoLink">Non ora</button></div></div>`:"";
    return `${sw}${prop}
      <p class="muted">Spento: i progressi restano solo qui. <button type="button" class="pf-lk" id="pfSincHave">Ho già un codice</button></p>
      <form class="pf-paste" id="pfSincForm" hidden><input id="pfSincIn" class="pf-in" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH-JKMN-PQRS" aria-label="Codice di salvataggio"><button class="btn pri">Collega</button></form>`;
  }
  const st=i.inCorso?`<p class="pf-st"><i class="wait"></i>Salvataggio…</p>`
    :i.offline?`<p class="pf-st"><i class="wait"></i>Senza connessione: salvo appena torna.</p>`
    :i.errore?`<p class="pf-st"><i class="wait"></i>${esc(i.errore)} Riprovo da solo.</p>`
    :i.ultima?`<p class="pf-st"><i class="ok"></i>Salvato ${S.quando(i.ultima)}</p>`
    :`<p class="pf-st"><i class="wait"></i>Primo salvataggio…</p>`;
  const NOMI_GRANDI={"gioca.revisioni":"le analisi delle partite","gioca.partite":"le partite"};
  const grandi=[...new Set((i.troppoGrandi||[]).map(k=>NOMI_GRANDI[k]||"alcuni dati"))];
  const avvGrandi=grandi.length?`<p class="pf-st"><i class="wait"></i>${esc(grandi.join(" e ").replace(/^./,c=>c.toUpperCase()))}: troppo grandi per il salvataggio online, restano solo su questo dispositivo.</p>`:"";
  return `${sw}${st}${avvGrandi}
    <p class="muted">Codice <b class="pf-cod" id="pfCod">${esc(i.codice)}</b>: scrivilo su un altro dispositivo per ritrovare tutto. Tienilo per te.</p>
    <div class="pf-row"><button type="button" class="btn" id="pfCopCod">Copia il codice</button><button type="button" class="btn" id="pfCopLink">Copia il link</button><button type="button" class="pf-lk pf-lk-m" id="pfDel">Cancella i dati online</button></div>`;
}
function legaSinc(){
  const box=el&&el.querySelector("#pfSinc");if(!box)return;
  const rifai=()=>{if(!vivo()||!el)return;const b=el.querySelector("#pfSinc");if(b){b.innerHTML=sincHtml();legaSinc()}};
  const $=s=>box.querySelector(s);
  const fai=async(f)=>{try{await f()}catch(err){avviso(err.message)}rifai()};
  if(!togliSinc)togliSinc=S.ascolta(()=>{if(vivo()&&el&&!el.querySelector("#pfSincIn:focus"))rifai()});
  if($("#pfSw"))$("#pfSw").onclick=()=>{if(S.attivo()){S.scollega();rifai()}else fai(()=>S.accendi())};
  if($("#pfSincHave"))$("#pfSincHave").onclick=()=>{const f=$("#pfSincForm");f.hidden=!f.hidden;if(!f.hidden)f.querySelector("input").focus()};
  if($("#pfSincForm"))$("#pfSincForm").onsubmit=e=>{e.preventDefault();const v=$("#pfSincIn").value;fai(async()=>{await S.collega(v);vaiOggi()})};
  if($("#pfCollegaLink"))$("#pfCollegaLink").onclick=()=>{const c=codiceLink;codiceLink=null;fai(async()=>{await S.collega(c);vaiOggi()})};
  if($("#pfNoLink"))$("#pfNoLink").onclick=()=>{codiceLink=null;rifai()};
  const copia=async(t,ok)=>{try{await navigator.clipboard.writeText(t);avviso(ok)}catch(x){avviso("Non riesco a copiare: selezionalo a mano.")}};
  if($("#pfCopCod"))$("#pfCopCod").onclick=()=>copia(S.info().codice,"Codice copiato.");
  if($("#pfCopLink"))$("#pfCopLink").onclick=()=>copia(S.link(),"Link copiato: aprilo sull'altro dispositivo.");
  if($("#pfDel"))$("#pfDel").onclick=()=>{if(confirm("Cancellare i progressi online? Restano su ogni dispositivo, ma non si uniscono più."))fai(()=>S.eliminaOnline())};
}

/* dopo il collegamento con un codice si riparte da Oggi, con i progressi uniti */
function vaiOggi(){history.replaceState(null,"","#home");location.reload()}

function ricarica(){history.replaceState(null,"","#impostazioni/salvataggi");try{sessionStorage.setItem("profilo.caricato","1")}catch(x){}location.reload()}

export function legaSalvataggi(box,{attivo,disegna}){
  el=box;vivo=attivo;ridisegna=disegna;
  const $=s=>el.querySelector(s);
  legaSinc();
  el.querySelectorAll("[data-az]").forEach(b=>b.onclick=async()=>{
    const az=b.dataset.az;
    if(az==="file"){B.scaricaFile();O.proteggiDati();avviso("File salvato nei download.");ridisegna()}
    if(az==="condividi"){const r=await B.condividiFile();if(r===true){ridisegna()}else if(r!=="annullato"){B.scaricaFile();avviso("Il browser non può inviarlo: ho scaricato il file.")}}
    if(az==="link"){
      const link=await B.creaLink();
      const box=$("#pfLink");box.hidden=false;const t=box.querySelector("textarea");t.value=link;
      let ok=false;try{await navigator.clipboard.writeText(link);ok=true}catch(x){t.focus();t.select()}
      box.querySelector("p").textContent=ok?"Link copiato: aprilo sull'altro dispositivo.":"Copia il link e aprilo sull'altro dispositivo.";
      if(link.length>60000)box.querySelector("p").textContent+=" È molto lungo: se l'app di messaggi lo taglia, usa il file.";
      B.segnaLinkCopiato();
    }
  });
  const leggi=async(prom)=>{try{ricevuto=await prom;ridisegna();el.querySelector("#pfConf")?.scrollIntoView({behavior:"smooth",block:"center"})}catch(err){avviso(err.message)}};
  $("#pfFile").onchange=e=>{const f=e.target.files[0];if(f)leggi(B.leggiFile(f))};
  $("#pfIncolla").onclick=()=>{const f=$("#pfPaste");f.hidden=!f.hidden;if(!f.hidden)f.querySelector("textarea").focus()};
  $("#pfPaste").onsubmit=e=>{e.preventDefault();leggi(B.leggiCodice(e.target.querySelector("textarea").value))};
  if($("#pfSi"))$("#pfSi").onclick=()=>{if(B.carica(ricevuto)){ricevuto=null;ricarica()}else avviso("Non c'è abbastanza spazio sul dispositivo per caricarli.")};
  if($("#pfNo"))$("#pfNo").onclick=()=>{ricevuto=null;ridisegna()};
  if($("#pfUndo"))$("#pfUndo").onclick=()=>{if(B.annullaCaricamento())ricarica()};
  const az=$("#pfAzz");if(az)az.onclick=()=>apriAzzera();
}
