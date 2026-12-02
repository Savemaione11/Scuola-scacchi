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
  if(i)return "Salvataggio automatico acceso";
  const ult=B.ultimoSalvataggio();
  return ult?`Ultimo salvataggio ${fa(ult)}`:"Salva, trasferisci o azzera";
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
    <button type="button" data-az="link"><b>Copia il link di trasferimento</b></button>`;
  return `<div class="im-sv">${conferma}
  <div class="pf-box" id="pfSinc">${sincHtml()}</div>
  <details class="info"><summary>Come funziona</summary><div>
    <p>Senza il salvataggio automatico non serve nessun account: i progressi stanno solo su questo dispositivo, nel browser. Con il <b>salvataggio automatico</b> (facoltativo) si copiano da soli online e si uniscono fra i dispositivi; il file e il link qui sotto restano sempre utili come copia di sicurezza.</p>
    <p><b>Per passarli su un altro dispositivo</b>: qui premi <b>Salva i progressi</b> e mandati il file o il link (WhatsApp, mail, Drive...). Sull'altro dispositivo apri la Scuola, vai in <b>Impostazioni › Salvataggi</b> e premi <b>Carica i progressi</b>. Se apri direttamente il link, la Scuola ti chiede solo di confermare.</p>
    <p><b>Su iPhone</b> l'app aggiunta alla schermata Home ha un archivio suo, separato da Safari: lì usa <b>Incolla link o codice</b> oppure il file.</p>
    <p>Caricare un salvataggio <b>sostituisce</b> i progressi presenti, non li somma. La copia di prima resta qui sotto finché non ne carichi un altro.</p>
  </div></details>
  <div class="pf-box">
    <h3>Salva i progressi</h3>
    <p class="muted">Su questo dispositivo: ${righe(qui)}. ${ult?`Ultimo salvataggio ${fa(ult)}.`:"Non li hai ancora salvati."}</p>
    <div class="pf-row">${menu("Salva i progressi",voci,"pf-save")}</div>
    <div class="pf-link" id="pfLink" hidden><p class="muted">Il link è copiato: incollalo dove vuoi e aprilo sull'altro dispositivo.</p><textarea readonly rows="3" aria-label="Link di trasferimento"></textarea></div>
  </div>
  <div class="pf-box">
    <h3>Carica i progressi</h3>
    <p class="muted">Da un file salvato o da un link o codice copiato su un altro dispositivo.</p>
    <div class="pf-row"><label class="btn pri pf-file">Scegli il file<input type="file" id="pfFile" accept=".json,application/json"></label><button type="button" class="btn" id="pfIncolla">Incolla link o codice</button></div>
    <form class="pf-paste" id="pfPaste" hidden><textarea rows="3" placeholder="Incolla qui il link o il codice" aria-label="Link o codice"></textarea><button class="btn pri">Leggi</button></form>
  </div>
  ${copia?`<div class="pf-box"><h3>Tornare a prima?</h3><p class="muted">Prima dell'ultimo caricamento qui c'erano: ${righe(B.riassunto(copia))}.</p><div class="pf-row"><button type="button" class="btn" id="pfUndo">Ripristina i progressi di prima</button></div></div>`:""}
   <div class="pf-box pf-azz"><div><h3>Ricominciare da zero</h3><p class="muted">Azzera il livello, le statistiche dei puzzle, i ripassi, i finali o il calcolo alla cieca: scegli tu cosa. Le lezioni della Scuola restano.</p></div><button type="button" class="btn" id="pfAzz">Azzera statistiche o livello</button></div></div>`;
}

/* ---- salvataggio automatico ---- */
function sincHtml(){
  if(!S.disponibile())return `<h3>Salvataggio automatico</h3><p class="muted">Non ancora disponibile: serve collegare il server gratuito (vedi server/LEGGIMI.md nel progetto). Intanto puoi salvare i progressi con il file o il link qui sotto.</p>`;
  const i=S.info();
  if(!i){
    const prop=codiceLink?`<div class="pf-conf-i"><p><b>Collegare questo dispositivo?</b> Il codice nel link è <b class="pf-cod">${esc(codiceLink)}</b>. I progressi di qui e quelli già salvati si uniscono: per ogni cosa vale la modifica più recente.</p><div class="pf-row"><button type="button" class="btn pri" id="pfCollegaLink">Collega</button><button type="button" class="btn" id="pfNoLink">Non ora</button></div></div>`:"";
    return `<h3>Salvataggio automatico</h3>
      <p class="muted">Facoltativo e gratuito. I progressi si copiano da soli su un archivio online protetto da un codice segreto e si uniscono fra telefono e computer. Se il browser cancella i dati del sito, li ritrovi.</p>
      ${prop}
      <div class="pf-row"><button type="button" class="btn pri" id="pfSincOn">Attiva il salvataggio automatico</button><button type="button" class="btn" id="pfSincHave">Ho già un codice</button></div>
      <form class="pf-paste" id="pfSincForm" hidden><input id="pfSincIn" class="pf-in" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH-JKMN-PQRS" aria-label="Codice di salvataggio"><button class="btn pri">Collega questo dispositivo</button></form>`;
  }
  const stato=i.errore?`<p class="pf-st"><i class="wait"></i>${esc(i.errore)}</p>`
    :i.inCorso?`<p class="pf-st"><i class="wait"></i>Salvataggio in corso…</p>`
    :i.ultima?`<p class="pf-st"><i class="ok"></i>Salvato ${i.inAttesa?"(ci sono modifiche in attesa)":"e aggiornato"} · ${esc(fa(i.ultima))}, alle ${new Date(i.ultima).toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"})}</p>`
    :`<p class="pf-st"><i class="wait"></i>Primo salvataggio in corso…</p>`;
  return `<h3>Salvataggio automatico: acceso</h3>
    ${stato}
    <p class="muted">Il tuo codice è <b class="pf-cod" id="pfCod">${esc(i.codice)}</b>. È la chiave dei tuoi progressi: chi lo conosce può leggerli, quindi tienilo per te. Per collegare un altro dispositivo apri lì <b>Impostazioni › Salvataggi</b> e scrivi il codice, oppure apri il link.</p>
    <div class="pf-row"><button type="button" class="btn" id="pfCopCod">Copia il codice</button><button type="button" class="btn" id="pfCopLink">Copia il link di collegamento</button><button type="button" class="btn" id="pfOra">Sincronizza ora</button></div>
    <details class="pf-small"><summary>Spegni o cancella</summary><div class="pf-row"><button type="button" class="btn" id="pfOff1">Scollega questo dispositivo</button><button type="button" class="btn" id="pfDel">Cancella i dati online</button></div><p class="muted pf-small">Scollegare lascia i progressi qui e online. Cancellare toglie quelli online per tutti i dispositivi collegati (restano su ciascuno).</p></details>`;
}
function legaSinc(){
  const box=el&&el.querySelector("#pfSinc");if(!box)return;
  const rifai=()=>{if(!vivo()||!el)return;const b=el.querySelector("#pfSinc");if(b){b.innerHTML=sincHtml();legaSinc()}};
  const $=s=>box.querySelector(s);
  const fai=async(f)=>{try{await f()}catch(err){avviso(err.message)}rifai()};
  if(!togliSinc)togliSinc=S.ascolta(()=>{if(vivo()&&el&&!el.querySelector("#pfSincIn:focus"))rifai()});
  if($("#pfSincOn"))$("#pfSincOn").onclick=()=>fai(async()=>{await S.attiva();avviso("Salvataggio automatico acceso. Scrivi il codice da qualche parte al sicuro.")});
  if($("#pfSincHave"))$("#pfSincHave").onclick=()=>{const f=$("#pfSincForm");f.hidden=!f.hidden;if(!f.hidden)f.querySelector("input").focus()};
  if($("#pfSincForm"))$("#pfSincForm").onsubmit=e=>{e.preventDefault();const v=$("#pfSincIn").value;fai(async()=>{await S.collega(v);vaiOggi()})};
  if($("#pfCollegaLink"))$("#pfCollegaLink").onclick=()=>{const c=codiceLink;codiceLink=null;fai(async()=>{await S.collega(c);vaiOggi()})};
  if($("#pfNoLink"))$("#pfNoLink").onclick=()=>{codiceLink=null;rifai()};
  const copia=async(t,ok)=>{try{await navigator.clipboard.writeText(t);avviso(ok)}catch(x){avviso("Non riesco a copiare: selezionalo a mano.")}};
  if($("#pfCopCod"))$("#pfCopCod").onclick=()=>copia(S.info().codice,"Codice copiato.");
  if($("#pfCopLink"))$("#pfCopLink").onclick=()=>copia(S.link(),"Link copiato: aprilo sull'altro dispositivo.");
  if($("#pfOra"))$("#pfOra").onclick=()=>fai(async()=>{const ok=await S.sincronizza("manuale");if(ok)avviso("Tutto aggiornato.")});
  if($("#pfOff1"))$("#pfOff1").onclick=()=>{S.scollega();avviso("Dispositivo scollegato.");rifai()};
  if($("#pfDel"))$("#pfDel").onclick=()=>{if(confirm("Cancellare i progressi online? Resteranno su ogni dispositivo, ma non si uniranno più."))fai(()=>S.eliminaOnline())};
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
      box.querySelector("p").textContent=ok?"Il link è copiato: incollalo dove vuoi e aprilo sull'altro dispositivo.":"Copia il link qui sotto e aprilo sull'altro dispositivo.";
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
