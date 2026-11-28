/* Primo avvio: chi apre il link per la prima volta entra da solo (nome facoltativo);
   chi ha già dei progressi inserisce il codice del salvataggio automatico per ritrovarli. */
import {store} from "./store.js";
import * as S from "./sinc.js";
import {img3d} from "./icons.js";

const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

export function benvenuto(){
  if(store.get("profilo.benvenuto",false)||S.attivo())return;
  if(location.hash.startsWith("#profilo/sinc/")||location.hash.startsWith("#profilo/salva"))return;
  if((store.get("scuola.progress",{done:[]}).done||[]).length||store.get("profilo.nome",""))return;
  const d=document.createElement("div");d.className="bv";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","bvT");
  const online=S.disponibile();
  const chiudi=()=>{store.set("profilo.benvenuto",true);d.remove()};
  const prima=()=>{
    d.innerHTML=`<div class="bv-box">${img3d("scuola","bv-i")}<h1 id="bvT">Benvenuto nella Scuola di scacchi</h1>
      <p>Si impara dalle basi, a piccoli passi, e si ripassa al momento giusto. È gratis e funziona anche senza Internet.</p>
      <form id="bvF"><label for="bvN">Come ti chiami? <span class="muted">(facoltativo)</span></label><input id="bvN" autocomplete="given-name" maxlength="30" placeholder="Il tuo nome">
      ${online?`<label class="bv-sp"><input type="checkbox" id="bvO" checked><span>Salva i miei progressi online, così li ritrovo su un altro telefono o computer. Niente password: ricevi un codice.</span></label>`:""}
      <button class="btn pri big" type="submit">Inizia</button></form>
      <p class="bv-gia"><button type="button" class="bv-link" id="bvC">Ho già un codice di salvataggio</button></p></div>`;
    d.querySelector("#bvN").focus();
    d.querySelector("#bvF").onsubmit=async e=>{e.preventDefault();
      const n=d.querySelector("#bvN").value.trim();if(n)store.set("profilo.nome",n);
      const on=d.querySelector("#bvO");
      if(on&&on.checked){try{await S.attiva()}catch(x){}}
      chiudi();location.hash="#home";location.reload()};
    d.querySelector("#bvC").onclick=codice;
  };
  const codice=()=>{
    d.innerHTML=`<div class="bv-box"><h1 id="bvT">Ritrova i tuoi progressi</h1>
      <p>Scrivi il codice che trovi nel Profilo, su un altro dispositivo, in <b>Salva e trasferisci</b>. Sono 16 caratteri, per esempio ABCD-EFGH-JKMN-PQRS.</p>
      <form id="bvF"><label for="bvK">Codice</label><input id="bvK" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH-JKMN-PQRS">
      <div class="fb bad" id="bvE" hidden></div>
      <button class="btn pri big" type="submit">Collega</button></form>
      <p class="bv-gia"><button type="button" class="bv-link" id="bvI">Indietro</button></p></div>`;
    d.querySelector("#bvK").focus();
    d.querySelector("#bvI").onclick=prima;
    d.querySelector("#bvF").onsubmit=async e=>{e.preventDefault();const er=d.querySelector("#bvE");er.hidden=true;
      try{await S.collega(d.querySelector("#bvK").value);chiudi();location.hash="#home";location.reload()}
      catch(x){er.textContent=x.message||"Non riesco a collegarmi. Controlla il codice e la connessione.";er.hidden=false}};
  };
  prima();document.body.appendChild(d);
}
