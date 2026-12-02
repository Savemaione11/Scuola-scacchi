/* Impostazioni (voce propria, #impostazioni): TUTTE le scelte dell'app in un posto solo, divise in gruppi;
   l'ultimo gruppo è Salvataggi (salvataggi.js). Nome e immagine stanno nel Profilo (#profilo/nome), ma il codice è qui.
   PC: menu dei gruppi a sinistra e il gruppo scelto a destra. Telefono: elenco dei gruppi (con la scelta attuale)
   che apre una pagina per gruppo (#impostazioni/<gruppo>), con «‹ Impostazioni» per tornare.
   Le chiavi salvate sono quelle di sempre (profilo.*, scuola.suoni*, gioca.*, aperture.*): niente da migrare.
   Le caselle in partita (Gioca) e il tasto del tema nella barra cambiano le stesse chiavi: sono scorciatoie. */
import {logoOrigine} from "../../core/loghi.js";
import {store} from "../../core/store.js";
import {pezzoUrl,SET_PEZZI,setPezzi} from "../../core/pezzi.js";
import {Board} from "../../core/board.js";
import * as A from "../../core/aspetto.js";
import * as Z from "../../core/scuro.js";
import {Sound} from "../../core/sound.js";
import {DIMENSIONI,dimensioneTesto,impostaTesto} from "../../core/testo.js";
import {avviso} from "../../core/avviso.js";
import * as O from "../../core/offline.js";
import {scelta} from "../../core/menu.js";
import {tablebaseAccesa,accendiTablebase} from "../gioca/tablebase.js";
import * as SP from "../gioca/sincpartite.js";
import {salvataggiHtml,legaSalvataggi,statoSalvataggi,smontaSalvataggi} from "./salvataggi.js";

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mb=b=>(b/1048576).toLocaleString("it-IT",{maximumFractionDigits:1})+" MB";
const MINUTI=[10,15,20,30,45,60,90,120];

/* interruttori semplici: [chiave, predefinito, etichetta, inverti?] (inverti: acceso = valore false salvato) */
const INTERRUTTORI={
  premove:["gioca.premove",true,"Mossa anticipata mentre pensa l'avversario"],
  valuta:["gioca.mostraValutazione",false,"Barra di valutazione"],
  live:["gioca.analisiLive",true,"Analisi delle mie mosse durante la partita"],
  devia:["aperture.senzaDeviazioni",false,"Nel ripasso l'avversario può deviare dalla linea",true],
};
const leggiSw=id=>{const [k,d,,inv]=INTERRUTTORI[id];const v=store.get(k,d)!==false;return inv?!v:v};

const nomeDi=(elenco,id)=>(elenco.find(x=>x[0]===id)||[,id])[1];
export const GRUPPI=[
  ["scacchiera","Scacchiera e pezzi",()=>`${nomeDi(A.SCACCHIERE,A.scacchiera())} · ${nomeDi(SET_PEZZI,setPezzi())}`],
  ["schermo","Schermo e testo",()=>`Tema ${nomeDi(Z.TEMI,Z.temaScelto()).toLowerCase()} · testo ${nomeDi(DIMENSIONI,dimensioneTesto()).toLowerCase()}`],
  ["suoni","Suoni",()=>Sound.on||Sound.esiti?`Accesi · volume ${Math.round(Sound.volume*100)}%`:"Spenti"],
  ["partite","Partite",()=>[leggiSw("live")&&"analisi",leggiSw("premove")&&"mossa anticipata",leggiSw("valuta")&&"barra"].filter(Boolean).join(", ").replace(/^./,c=>c.toUpperCase())||"Senza aiuti"],
  ["allenamento","Allenamento",()=>`${store.get("scuola.minuti",30)} minuti al giorno`],
  ["app","App e Internet",()=>O.installata()?"App installata":"Uso senza Internet, installazione"],
  ["salvataggi","Salvataggi",statoSalvataggi],
];
export const gruppoValido=g=>GRUPPI.some(x=>x[0]===g);

const sw=(id,etichetta,acceso,extra="")=>`<div class="pf-set"><span id="${id}L">${etichetta}</span><button type="button" class="pf-sw" id="${id}" role="switch" aria-labelledby="${id}L" aria-checked="${acceso}"${extra}><i></i></button></div>`;
const seg=(attr,etichetta,voci,cur)=>`<div class="pf-seg" role="radiogroup" aria-label="${etichetta}">${voci.map(([v,n])=>`<button type="button" role="radio" data-${attr}="${v}" aria-checked="${v===cur}">${n}</button>`).join("")}</div>`;
const riga=(titolo,corpo)=>`<div class="im-r"><h3>${titolo}</h3>${corpo}</div>`;

/* ---------------- HTML ---------------- */
export function impostazioniHtml(g){
  const dentro=gruppoValido(g),cur=dentro?g:GRUPPI[0][0];
  const menu=`<nav class="im-menu" aria-label="Gruppi di impostazioni">${GRUPPI.map(([id,nome,ora])=>`<a href="#impostazioni/${id}"${id===cur?' class="on" aria-current="true"':""}><b>${nome}</b></a>`).join("")}</nav>`;
  const titolo=nomeDi(GRUPPI,cur);
  return `<div class="im ${dentro?"im-in":"im-root"}">${menu}
   <div class="im-corpo"><a class="im-su" href="#impostazioni">‹ Impostazioni</a><h2>${titolo}</h2>${CORPI[cur]()}</div></div>`;
}

/* nome sotto la miniatura senza ripetere il gruppo («Marmo › Verde», non «Marmo › Marmo verde») */
const BREVE={marmo:"Bianco e nero",marmoverde:"Verde",marmorosa:"Rosso",torneo:"Da torneo",biliardo:"Verde",panno:"Blu"};
const FEN_PROVA="r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4";
const CORPI={
  scacchiera(){
    const sc=A.scacchiera(),pz=setPezzi();
    const quadri=(l,d)=>`<svg viewBox="0 0 4 4" aria-hidden="true" shape-rendering="crispEdges"><rect width="4" height="4" fill="${l}"/><path d="M1 0h1v1H1zM3 0h1v1H3zM0 1h1v1H0zM2 1h1v1H2zM1 2h1v1H1zM3 2h1v1H3zM0 3h1v1H0zM2 3h1v1H2z" fill="${d}"/></svg>`;
    /* una riga per gruppo: nome del gruppo a sinistra, miniature piccole tutte della stessa misura col nome intero sotto */
    /* i gruppi corti stanno affiancati sulla stessa riga (stesse colonne): l'ordine mette vicini quelli che insieme fanno una riga piena */
    const gruppi=(voci,gi,html,ordine=[])=>{const g=[];for(const x of voci){if(!g.length||g[g.length-1][0]!==x[gi])g.push([x[gi],[]]);g[g.length-1][1].push(x)}
      const pos=n=>{const i=ordine.indexOf(n);return i<0?99:i};g.sort((a,b)=>pos(a[0])-pos(b[0]));
      return g.map(([n,xs])=>`<div class="as-g" role="group" aria-label="${esc(n)}" style="--n:${xs.length}"><span class="as-gr" aria-hidden="true">${esc(n)}</span><div class="as-row">${xs.map(html).join("")}</div></div>`).join("")};
    const scac=gruppi(A.SCACCHIERE,4,([id,nome,l,d,,tr])=>`<button type="button" role="radio" class="as-o" data-sc="${id}" aria-checked="${id===sc}" title="${esc(nome)}">${tr?`<span class="as-tw"><img class="as-tm" src="scacchiere/${id}-m.jpg" alt="" loading="lazy">${A.CALCIO.has(id)?`<img class="as-ts" src="scacchiere/stemma-${id}.png" alt="" loading="lazy">`:""}</span>`:quadri(l,d)}<span>${esc(BREVE[id]||nome)}</span></button>`,["Legno","Marmo","Vetro e metallo","Pietra","Carta","Panno e vinile","Calcio","Tinta unita"]);
    const pezzi=gruppi(SET_PEZZI,4,([id,nome])=>`<button type="button" role="radio" class="as-o as-op" data-pz="${id}" aria-checked="${id===pz}"><span class="as-pp" data-set="${id}"><i><b style="background-image:url(&quot;${pezzoUrl("w","n",id)}&quot;)"></b></i><i><b style="background-image:url(&quot;${pezzoUrl("b","q",id)}&quot;)"></b></i></span><span>${esc(nome)}</span></button>`);
    return `<div class="as">
     <div class="as-prev"><div class="boardbox as-b" id="asBoard"></div></div>
     <div class="as-opz">
      ${riga("Scacchiera",`<div class="as-grid as-sc" role="radiogroup" aria-label="Scacchiera">${scac}</div>`)}
      ${riga("Pezzi",`<div class="as-grid as-pz" role="radiogroup" aria-label="Pezzi">${pezzi}</div>`)}
      ${riga("Coordinate",seg("co","Coordinate",A.COORDINATE,A.coordinate()))}
      ${riga("Aiuti",sw("asMosse","Mostra le mosse possibili quando tocchi un pezzo",A.mosseLegali()))}
      <details class="info"><summary>Autori dei pezzi</summary><div><p>Tutti i set hanno una licenza libera. Le trame delle scacchiere e i pezzi 3D di materiale sono disegnati apposta per Chess.o.</p><ul>${SET_PEZZI.map(([,n,a,l])=>`<li><b>${esc(n)}</b>: ${esc(a)} (${esc(l)})</li>`).join("")}</ul></div></details>
     </div></div>`;
  },
  schermo(){
    return `${riga("Tema",seg("tema","Tema dell'app",Z.TEMI,Z.temaScelto()))}
     ${riga("Dimensione del testo",seg("testo","Dimensione del testo",DIMENSIONI,dimensioneTesto()))}
     <p class="muted pf-small">Il testo più grande non cambia scacchiere e pulsanti.</p>`;
  },
  suoni(){
    const no=Sound.on||Sound.esiti?"":" disabled";
    return `<div class="pf-box">
      ${sw("pfSnd","Mosse e catture",Sound.on)}
      ${sw("pfMat","Suono del materiale della scacchiera (pietra, vetro, metallo, calcio…)",Sound.materiale)}
      ${sw("pfEsi","Puzzle risolti, errori e fine partita",Sound.esiti)}
      <div class="pf-set"><label for="pfVol">Volume</label><input type="range" id="pfVol" min="0" max="1" step="0.05" value="${Sound.volume}"${no}><button type="button" class="btn" id="pfProva"${no}>Prova</button></div>
     </div>`;
  },
  partite(){
    return `${riga("Contro il computer",`<div class="pf-box">${sw("swlive",INTERRUTTORI.live[2],leggiSw("live"),' data-sw="live"')}${sw("swvaluta",INTERRUTTORI.valuta[2],leggiSw("valuta"),' data-sw="valuta"')}${sw("swpremove",INTERRUTTORI.premove[2],leggiSw("premove"),' data-sw="premove"')}${sw("swtb","Risultato della tablebase nei finali con pochi pezzi",tablebaseAccesa())}</div>`)}
     ${riga("I tuoi nomi",`<div class="pf-box im-nomi">
       <label class="im-campo"><span>Nome nelle partite con gli amici</span><input class="pf-in" data-nome="gioca.nomeOnline" maxlength="20" autocomplete="nickname" value="${esc(store.get("gioca.nomeOnline",""))}" placeholder="Come ti vedono gli altri"></label>
       <label class="im-campo"><span>${logoOrigine("Lichess")}Nome utente su Lichess</span><input class="pf-in" data-nome="gioca.utente.lichess" autocomplete="off" spellcheck="false" value="${esc(store.get("gioca.utente.lichess",""))}" placeholder="per importare le tue partite"></label>
       <label class="im-campo"><span>${logoOrigine("Chess.com")}Nome utente su Chess.com</span><input class="pf-in" data-nome="gioca.utente.chesscom" autocomplete="off" spellcheck="false" value="${esc(store.get("gioca.utente.chesscom",""))}" placeholder="per importare le tue partite"></label>
     </div>`)}
     ${riga("Le tue partite da Lichess e Chess.com",`<div class="pf-box">${sw("swsincp","Scaricale da sole quando apri l'app",SP.autoAccesa())}
       <div class="pf-row im-sinc"><button type="button" class="btn" id="imSincOra"${SP.haNomi()?"":" disabled"}>Sincronizza ora</button><span class="muted pf-small" id="imSincSt" aria-live="polite">${esc(SP.haNomi()?SP.statoTesto():"Scrivi qui sopra almeno un nome utente.")}</span></div>
       <p class="muted pf-small">Le trovi in <a href="#revisione">Revisione</a>. Stockfish le analizza sul dispositivo: gli errori diventano esercizi in Allenamento › I tuoi errori.</p></div>`)}`;
  },
  allenamento(){
    const m=store.get("scuola.minuti",30);
    const voci=(MINUTI.includes(m)?MINUTI:[...MINUTI,m].sort((a,b)=>a-b)).map(x=>({v:String(x),nome:x+" minuti"}));
    return `${riga("Tempo per il piano di Oggi",scelta("imMin",voci,String(m)))}
     ${riga("Ripasso delle aperture",`<div class="pf-box">${sw("swdevia",INTERRUTTORI.devia[2],leggiSw("devia"),' data-sw="devia"')}</div>`)}
     <p class="muted pf-small">Per azzerare livello e statistiche vai in <a href="#impostazioni/salvataggi">Salvataggi</a>.</p>`;
  },
  salvataggi:()=>salvataggiHtml(),
};

/* Nome e immagine: si cambiano dal Profilo (#profilo/nome) */
export function nomeImmagineHtml(){
    const av=A.avatar(),sf=A.sfondo()[0],ft=A.foto();
    const figure=(ft?`<button type="button" role="radio" class="as-a" data-av="foto" aria-checked="${av==="foto"}" aria-label="La tua foto"><span class="av av-foto"><img src="${ft}" alt=""></span></button>`:"")
      +A.AVATAR.map(a=>`<button type="button" role="radio" class="as-a" data-av="${a}" aria-checked="${a===av}" aria-label="Figurina"><span class="av" style="--avb:${A.sfondo()[2]}"><img src="${A.figuraUrl(a)}" alt="" loading="lazy"></span></button>`).join("");
    const sfondi=A.SFONDI.map(([id,nome,c])=>`<button type="button" role="radio" class="as-s" data-sf="${id}" aria-checked="${id===sf}" aria-label="${esc(nome)}" title="${esc(nome)}" style="--c0:${c}"></button>`).join("");
    return `${riga("Nome",`<form class="pf-nf" id="imNome"><input class="pf-in" maxlength="30" autocomplete="nickname" placeholder="Come ti chiami?" value="${esc(store.get("profilo.nome",""))}" aria-label="Il tuo nome"><button class="btn pri">Salva</button></form>`)}
     ${riga("Immagine",`<div class="as-grid as-av" role="radiogroup" aria-label="Immagine del profilo">${figure}</div>`)}
     ${riga("Sfondo della figurina",`<div class="as-sf" role="radiogroup" aria-label="Sfondo della figurina">${sfondi}</div>`)}
     ${riga("Foto",`<div class="pf-row"><label class="btn pf-file">${ft?"Cambia la foto":"Usa una tua foto"}<input type="file" id="asFoto" accept="image/*"></label>${ft?`<button type="button" class="btn" id="asNoFoto">Togli la foto</button>`:""}</div>
       <p class="muted pf-small">La foto resta solo su questo dispositivo: non va online e non entra nei salvataggi.</p>`)}`;
}
Object.assign(CORPI,{
  app(){
    return `<div class="pf-box" id="pfOff"><h3>Senza Internet</h3><p class="muted carica">Controllo cosa è già sul dispositivo…</p></div>
     <div class="pf-box" id="pfApp"></div>
     <details class="info"><summary>Come funziona</summary><div>
      <p>La Scuola funziona anche <b>senza Internet</b>: la prima volta che la apri salva sul dispositivo lezioni, aperture, biblioteca e motore di analisi. Puzzle e avversari Maia si salvano quando li usi, oppure tutti insieme con <b>Scarica tutto</b>.</p>
      <p>Internet serve solo per importare le tue partite da Lichess o Chess.com e per le tabelle dei finali. Gli aggiornamenti arrivano da soli quando sei online.</p>
      <p>Se la <b>installi</b>, la trovi tra le app con la sua icona e si apre a schermo intero.</p>
     </div></details>`;
  },
});

/* ---------------- Comportamento ---------------- */
let el=null,vivo=()=>false,anteprima=null,togliAscolto=null,ridisegna=()=>{};
/* il tema si può cambiare anche dal tasto nella barra: qui si aggiorna la scelta mostrata */
document.addEventListener("tema-cambiato",()=>{if(el&&vivo())el.querySelectorAll("[data-tema]").forEach(x=>x.setAttribute("aria-checked",x.dataset.tema===Z.temaScelto()))});

export function legaImpostazioni(box,g,{attivo,disegna,testaNuova}){
  el=box;vivo=attivo;ridisegna=disegna;
  const cur=gruppoValido(g)?g:GRUPPI[0][0];
  const $=s=>el.querySelector(s);
  const segna=(sel,v,attr)=>el.querySelectorAll(sel).forEach(b=>b.setAttribute("aria-checked",b.dataset[attr]===v));

  if(cur==="scacchiera"){
    anteprima=new Board($("#asBoard"),{fen:FEN_PROVA,mostra:true});anteprima.last=["f1","b5"];anteprima.sel="f3";anteprima.render();
    /* miniature dei pezzi: Cavallo bianco su casa chiara, Donna nera su casa scura, col contorno che avrebbero su questa scacchiera */
    const contorni=()=>el.querySelectorAll(".as-pp[data-set]").forEach(p=>{const a=A.aloni(p.dataset.set),[w,b]=[...p.querySelectorAll("b")];
      if(a.wl)w.dataset.alone=a.wl;else delete w.dataset.alone;if(a.bd)b.dataset.alone=a.bd;else delete b.dataset.alone});
    contorni();
    el.querySelectorAll("[data-sc]").forEach(b=>b.onclick=()=>{A.impostaScacchiera(b.dataset.sc);segna("[data-sc]",b.dataset.sc,"sc");anteprima.render();contorni()});
    el.querySelectorAll("[data-pz]").forEach(b=>b.onclick=()=>{A.impostaPezzi(b.dataset.pz);segna("[data-pz]",b.dataset.pz,"pz");anteprima.render()});
    el.querySelectorAll("[data-co]").forEach(b=>b.onclick=()=>{A.impostaCoordinate(b.dataset.co);segna("[data-co]",b.dataset.co,"co")});
    $("#asMosse").onclick=e=>{const on=!A.mosseLegali();A.impostaMosseLegali(on);e.currentTarget.setAttribute("aria-checked",on)};
  }
  if(cur==="schermo"){
    el.querySelectorAll("[data-tema]").forEach(b=>b.onclick=()=>Z.impostaTema(b.dataset.tema));
    el.querySelectorAll("[data-testo]").forEach(b=>b.onclick=()=>{impostaTesto(b.dataset.testo);segna("[data-testo]",b.dataset.testo,"testo")});
  }
  if(cur==="suoni"){
    const accendi=()=>{const no=!Sound.on&&!Sound.esiti;$("#pfVol").disabled=no;$("#pfProva").disabled=no};
    $("#pfSnd").onclick=e=>{const on=!Sound.on;Sound.attiva(on);e.currentTarget.setAttribute("aria-checked",on);accendi();if(on)Sound.play("move")};
    $("#pfEsi").onclick=e=>{const on=!Sound.esiti;Sound.attivaEsiti(on);e.currentTarget.setAttribute("aria-checked",on);accendi();if(on)Sound.esito("giusto")};
    $("#pfMat").onclick=e=>{const on=!Sound.materiale;Sound.attivaMateriale(on);e.currentTarget.setAttribute("aria-checked",on);Sound.play("capture")};
    $("#pfVol").oninput=e=>Sound.regola(+e.target.value);
    $("#pfVol").onchange=()=>{if(Sound.on)Sound.play("move");else Sound.esito("giusto")};
    $("#pfProva").onclick=()=>{Sound.play("move");setTimeout(()=>Sound.play("capture"),450);Sound.esito("giusto",1.1);Sound.esito("sbagliato",1.9);Sound.esito("fine",2.7)};
  }
  el.querySelectorAll("[data-sw]").forEach(b=>b.onclick=()=>{
    const [k,,,inv]=INTERRUTTORI[b.dataset.sw],on=!leggiSw(b.dataset.sw);
    store.set(k,inv?!on:on);b.setAttribute("aria-checked",on)});
  if($("#swtb"))$("#swtb").onclick=e=>{const on=!tablebaseAccesa();accendiTablebase(on);e.currentTarget.setAttribute("aria-checked",on)};
  el.querySelectorAll("[data-nome]").forEach(i=>i.onchange=()=>{store.set(i.dataset.nome,i.value.trim());
    if(i.dataset.nome.startsWith("gioca.utente.")){SP.nomeCambiato();aggSinc();if(i.value.trim()){SP.sincronizzaOra();return}}
    avviso("Salvato.")});
  const aggSinc=()=>{const b=$("#imSincOra"),st=$("#imSincSt");if(!b)return;const ok=SP.haNomi(),i=SP.info();b.disabled=!ok||i.inCorso;st.textContent=ok?SP.statoTesto(i):"Scrivi qui sopra almeno un nome utente."};
  if($("#swsincp")){
    $("#swsincp").onclick=e=>{const on=!SP.autoAccesa();SP.accendiAuto(on);e.currentTarget.setAttribute("aria-checked",on)};
    $("#imSincOra").onclick=()=>{SP.sincronizzaOra().then(({nuove,errore})=>{if(!errore&&!nuove)avviso("Nessuna partita nuova.",null,null,4000)})};
    if(togliAscolto)togliAscolto();
    togliAscolto=SP.ascolta(()=>{if(vivo()&&el&&el.contains($("#imSincSt")))aggSinc()});
  }
  if($("#imMin"))$("#imMin").addEventListener("change",e=>store.set("scuola.minuti",+e.currentTarget.dataset.v));

  if(cur==="salvataggi")legaSalvataggi(el,{attivo,disegna});
  if(cur==="app"){statoOffline();statoApp()}
}

export function legaNomeImmagine(box,{disegna,testaNuova}){
  el=box;ridisegna=disegna;
  const $=s=>el.querySelector(s);
  const segna=(sel,v,attr)=>el.querySelectorAll(sel).forEach(b=>b.setAttribute("aria-checked",b.dataset[attr]===v));
  {
    $("#imNome").onsubmit=ev=>{ev.preventDefault();store.set("profilo.nome",ev.target.querySelector("input").value.trim());ridisegna();avviso("Nome salvato.")};
    el.querySelectorAll("[data-av]").forEach(b=>b.onclick=()=>{store.set("profilo.avatar",b.dataset.av);segna("[data-av]",b.dataset.av,"av");testaNuova()});
    el.querySelectorAll("[data-sf]").forEach(b=>b.onclick=()=>{
      store.set("profilo.avatarSfondo",b.dataset.sf);segna("[data-sf]",b.dataset.sf,"sf");
      el.querySelectorAll(".as-a .av:not(.av-foto)").forEach(x=>x.style.setProperty("--avb",A.sfondo()[2]));
      if(A.avatar()==="foto"){const p=el.querySelector('.as-a[data-av]:not([data-av="foto"])');if(p)p.click()}
      testaNuova()});
    const f=$("#asFoto");
    if(f)f.onchange=()=>{const file=f.files&&f.files[0];if(!file)return;A.salvaFoto(file).then(()=>{ridisegna();avviso("Foto salvata su questo dispositivo.")}).catch(err=>avviso(err.message))};
    const nf=$("#asNoFoto");if(nf)nf.onclick=()=>{A.togliFoto();ridisegna()};
  }
}
export function smonta(){smontaSalvataggi();el=null;anteprima=null;if(togliAscolto){togliAscolto();togliAscolto=null}}

async function statoOffline(){
  const box=el&&el.querySelector("#pfOff");if(!box)return;
  const s=await O.statoOffline(),prot=await O.datiProtetti();
  if(!vivo()||!el||!el.contains(box))return;
  let h="<h3>Senza Internet</h3>";
  if(s.sviluppo)h+=`<p class="muted">Nella versione di prova (npm run dev) l'uso offline è spento: funziona nel sito pubblicato.</p>`;
  else if(!s.supportato)h+=`<p class="muted">Questo browser non permette l'uso senza Internet. Prova con Chrome, Edge, Firefox o Safari aggiornati.</p>`;
  else if(s.inPreparazione||!s.pronto)h+=`<p class="pf-st"><i class="wait"></i>Sto salvando la Scuola sul dispositivo${s.nucleo?` (${s.nucleo.fatti} di ${s.nucleo.tot} file)`:""}…</p>`;
  else{
    h+=`<p class="pf-st"><i class="ok"></i>Pronta senza Internet: lezioni, aperture, biblioteca e motore di analisi.</p>`;
    const x=s.extra;
    h+=x.mancanti.length
      ?`<p class="muted">Puzzle e avversari Maia: ${x.fatti} di ${x.tot} pacchetti salvati. Gli altri si salvano quando li usi.</p>
        <div class="pf-row"><button type="button" class="btn pri" id="pfTutto">Scarica tutto (${mb(x.byte)})</button></div><div class="pr-meter pf-prog" hidden><i style="width:0"></i></div>`
      :`<p class="pf-st"><i class="ok"></i>Anche tutti i puzzle e gli avversari Maia sono salvati.</p>`;
  }
  if(prot===false)h+=`<p class="muted pf-small">Se il dispositivo resta senza spazio, il browser potrebbe cancellare i dati del sito. <button type="button" class="pf-lnk" id="pfProt">Chiedi di proteggerli</button> e salva ogni tanto i progressi in un file.</p>`;
  box.innerHTML=h;
  const t=box.querySelector("#pfTutto");
  if(t)t.onclick=async()=>{t.disabled=true;const m=box.querySelector(".pf-prog");m.hidden=false;
    await O.scaricaTutto((f,n)=>{m.querySelector("i").style.width=(f/n*100)+"%";t.textContent=`Scarico… ${f} di ${n}`});
    if(vivo())statoOffline()};
  const p=box.querySelector("#pfProt");
  if(p)p.onclick=async()=>{const ok=await O.proteggiDati();avviso(ok?"Dati protetti.":"Il browser non lo ha permesso: salva i progressi in un file ogni tanto.");if(vivo())statoOffline()};
  if(s.supportato&&!s.sviluppo&&(s.inPreparazione||!s.pronto))setTimeout(()=>{if(vivo())statoOffline()},1500);
}

function statoApp(){
  const box=el&&el.querySelector("#pfApp");if(!box)return;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  let h="<h3>App sul telefono o sul computer</h3>";
  if(O.installata())h+=`<p class="pf-st"><i class="ok"></i>Stai usando la Scuola installata come app.</p>`;
  else if(O.installabile())h+=`<p class="muted">Installala: avrà la sua icona e si aprirà a schermo intero, anche senza Internet.</p><div class="pf-row"><button type="button" class="btn pri" id="pfInst">Installa l'app</button></div>`;
  else if(ios)h+=`<p class="muted">Su iPhone e iPad: in Safari premi <b>Condividi</b> (il quadrato con la freccia) e poi <b>Aggiungi alla schermata Home</b>.</p>`;
  else h+=`<p class="muted">Dal menu del browser scegli <b>Installa app</b> oppure <b>Aggiungi alla schermata Home</b>.</p>`;
  box.innerHTML=h;
  const b=box.querySelector("#pfInst");if(b)b.onclick=()=>O.chiediInstallazione().then(()=>vivo()&&statoApp());
  if(togliAscolto)togliAscolto();
  togliAscolto=O.suInstallabile(()=>{if(vivo())statoApp()});
}
