/* Area «Impostazioni» (#impostazioni/<gruppo>): voce propria nella barra laterale (PC) e in «Altro» (telefono).
   Tutte le scelte dell'app a gruppi (gruppi.js) e, come ultimo gruppo, i Salvataggi (salvataggi.js):
   salvataggio automatico, file e link di trasferimento, azzeramento di statistiche e livello.
   Il Profilo mostra solo la persona: progressi, nome e immagine. */
import "../profilo/profilo.css";
import {impostazioniHtml,legaImpostazioni,smonta as smontaGruppi} from "./gruppi.js";
import {riceviCodice,proponiCollegamento} from "./salvataggi.js";
import {avviso} from "../../core/avviso.js";

let el=null,vivo=false,gruppoOra="";

export function mount(e,ctx){
  el=e;vivo=true;
  const sub=ctx.sub||"";
  /* link di trasferimento o di collegamento aperti su questo dispositivo: si va ai Salvataggi e si chiede conferma */
  if(sub.startsWith("ricevi/")){
    history.replaceState(null,"","#impostazioni/salvataggi");
    disegna("salvataggi");
    riceviCodice(sub.slice(7)).then(()=>{if(vivo)disegna("salvataggi")}).catch(err=>{if(vivo)avviso(err.message)});
    return;
  }
  if(sub.startsWith("sinc/")){
    proponiCollegamento(sub.slice(5));
    history.replaceState(null,"","#impostazioni/salvataggi");
    disegna("salvataggi");
    return;
  }
  /* il gruppo «Scacchiera e pezzi» ora si chiama Aspetto (02/12/2026): il vecchio indirizzo porta lì */
  let g=sub.split("/")[0];
  if(g==="scacchiera"){g="aspetto";history.replaceState(null,"","#impostazioni/aspetto")}
  disegna(g);
  try{if(sessionStorage.getItem("profilo.caricato")){sessionStorage.removeItem("profilo.caricato");avviso("Progressi caricati su questo dispositivo.")}}catch(x){}
}
export function unmount(){vivo=false;el=null;smontaGruppi()}

function disegna(gruppo=gruppoOra){
  if(!el)return;
  gruppoOra=gruppo||"";
  el.innerHTML=`<section class="area prog pf-imp"><h1 class="im-tit">Impostazioni</h1>${impostazioniHtml(gruppoOra)}</section>`;
  legaImpostazioni(el,gruppoOra,{attivo:()=>vivo,disegna:()=>disegna()});
}
