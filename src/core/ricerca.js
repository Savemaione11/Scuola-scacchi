/* Ricerca unica: un pannello a comparsa che cerca insieme lezioni della Scuola, argomenti della Biblioteca,
   aperture (varianti del catalogo, in Esplora) e partite dei maestri (anche per epoca e per tema).
   Si apre dalla casella «Cerca» della barra laterale (PC), dalla lente in alto (telefono), con «/» o Ctrl+K.
   Tutto in locale: i dati sono gli stessi file JSON delle aree, già salvati per l'uso senza rete. */
import {TUTTE,CAPITOLI} from "../areas/scuola/curriculum.js";
import {disponibile} from "../areas/scuola/lessons/index.js";
import {LENTE} from "./icons.js";
import {trovaDubbio,SICURA,domanda} from "./dubbi.js";
import {vuota,radice} from "./parole.js";
import {partitePerRicerca} from "../areas/gioca/api.js";

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s??"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g," ");
/* testo lungo senza i segni di formattazione (grassetto, titoletti, riquadri) e senza i diagrammi */
const pulito=s=>String(s??"").split(/\n\s*\n/).filter(p=>!p.trim().startsWith("@ ")).join(" ").replace(/(^|\n)\s*(!?>|##|-)\s/g," ").replace(/\[([^\]]+)\]\((?:p:)?[a-z0-9_-]+(?:@\d+)?\)/g,"$1").replace(/[*_`]+/g,"").replace(/\s+/g," ").trim();
const SPUNTI=["Quando sacrifico la Torre?","Come si para un'inchiodatura?","siciliana","Morphy","Lucena","pedone isolato"];
/* sotto questa somiglianza la domanda più vicina non si mostra nemmeno come «la più vicina» */
const VICINA=.58;

/* Gruppi nell'ordine in cui compaiono i risultati */
const GRUPPI=[["revisione","Le tue partite"],["scuola","Lezioni della Scuola"],["biblioteca","Biblioteca"],["aperture","Varianti d’apertura"],["partite","Partite dei maestri"],["impostazioni","Impostazioni"]];
const PER_GRUPPO=4;
const IMPOSTAZIONI=[
  ["aspetto","Aspetto","aspetto scacchiera colori case pezzi set coordinate lettere numeri legno marmo cristallo calcio"],
  ["schermo","Schermo e testo","tema scuro chiaro notte modalità testo grande caratteri dimensione"],
  ["suoni","Suoni","suoni suono volume audio silenzio musica"],
  ["partite","Partite","mosse possibili puntini aiuti mossa anticipata premove barra valutazione analisi tablebase nome utente lichess chess.com amici"],
  ["allenamento","Allenamento","minuti tempo piano di oggi ripasso aperture deviazioni"],
  ["profilo","Nome e immagine","nome immagine avatar foto figurina profilo"],
  ["salvataggi","Salvataggi","salva salvataggio automatico trasferisci progressi altro dispositivo codice file link carica azzera statistiche livello ricomincia reset"],
  ["app","App e Internet","offline senza internet installa app scarica tutto"],
];

let indice=null,catalogo=null;
/* le tue partite cambiano (Sincronizza, nuove partite): si leggono a ogni ricerca, fuori dall'indice fisso */
const partiteSalvate=()=>{try{return partitePerRicerca().map(p=>({g:"revisione",emoji:"♟️",t:p.t,s:p.s,href:p.href,f:[[norm(p.t),9],[norm(p.testo),4]]}))}catch(e){return []}};
/* Ogni voce: {g:gruppo, t:titolo, s:sottotitolo, href, emoji, f:[[testo normalizzato, peso], …], d:descrizione da mostrare, corpo:testo lungo} */
function costruisciIndice(){
  if(indice)return indice;
  indice=(async()=>{
    const V=[];
    const capD=Object.fromEntries(CAPITOLI.map(c=>[c.n,c.d]));
    /* i gruppi di Impostazioni (e nome e immagine del Profilo), trovabili anche con le parole delle singole scelte */
    /* la pagina Revisione (le tue partite, analisi, importazione) */
    V.push({g:"revisione",emoji:"📈",t:"Revisione",s:"Le tue partite, analisi con Stockfish, errori ricorrenti",href:"#revisione",
      f:[[norm("revisione le tue partite"),10],[norm("analisi analizza rivedi stockfish errori ricorrenti precisione sincronizza lichess chess.com posizioni da studiare"),5]]});
    V.push({g:"revisione",emoji:"📥",t:"Analizza un'altra partita",s:"PGN, file, Lichess o Chess.com",href:"#revisione/importa",
      f:[[norm("importa pgn file"),10],[norm("analizza partita incolla lichess chess.com carica"),4]]});
    for(const [id,t,parole] of IMPOSTAZIONI)V.push({g:"impostazioni",emoji:"⚙️",t,s:id==="profilo"?"Profilo":"Impostazioni",href:id==="profilo"?"#profilo/nome":"#impostazioni/"+id,f:[[norm(t),10],[norm(parole),5]]});
    for(const u of TUTTE)if(disponibile(u.id))V.push({g:"scuola",emoji:"🎓",t:u.nome,s:`Lezione ${u.num} · ${u.capitolo}`,href:"#scuola/"+u.id,
      f:[[norm(u.nome),10],[norm(u.capitolo),3],[norm(capD[u.cap]),1]]});
    const [bib,schede]=await Promise.all([
      import("../areas/biblioteca/api.js").then(async m=>({m,D:await m.carica()})).catch(()=>null),
      fetch(import.meta.env.BASE_URL+"dati/aperture/schede.json").then(r=>r.json()).catch(()=>null)
    ]);
    if(bib){
      const {m,D}=bib;
      /* le voci sulle aperture si trovano anche per slogan e stile della loro scheda (gambetto, tattica, solida…) */
      const sch=new Map((schede?.schede||[]).map(x=>[x.id,x]));
      for(const a of D.A){
        const sez=m.trovaSezione(a.sez);
        const corpo=pulito(a.spiegazione);
        V.push({g:"biblioteca",emoji:sez?.emoji||"📚",t:a.titolo,s:sez?.nome||"",href:"#biblioteca/a/"+a.id,d:a.descrizione,corpo,
          f:[[norm(a.titolo),10],[norm(a.unita),4],[norm(a.descrizione),3],[norm((a.temi||[]).join(" ")),3],[norm(corpo),1],
            ...(sch.has(a.apertura)?[[norm([sch.get(a.apertura).slogan,...(sch.get(a.apertura).stile||[])].join(" ")),2]]:[])]});
      }
      for(const e of m.EPOCHE){
        const n=D.partite.filter(p=>m.epocaDi(p.anno)===e).length;
        V.push({g:"partite",emoji:e.emoji,t:"Partite: "+e.nome,s:`${n} partite`,href:"#biblioteca/partite/"+e.id,d:D.per[e.arg]?.descrizione,
          f:[[norm(e.nome+" epoca"),8],[norm(D.per[e.arg]?.titolo),6],[norm(D.per[e.arg]?.descrizione),2]]});
      }
      const temi=[...new Set(D.partite.map(p=>p.argomento).filter(Boolean))].map(id=>D.per[id]).filter(a=>a&&!/^storia-/.test(a.id));
      for(const a of temi){
        const n=D.partite.filter(p=>p.argomento===a.id).length;
        V.push({g:"partite",emoji:"🗂️",t:"Partite sul tema: "+a.titolo,s:`${n} ${n===1?"partita":"partite"}`,href:"#biblioteca/partite/tema/"+a.id,
          f:[[norm(a.titolo),8],[norm(a.descrizione),1]]});
      }
      for(const p of D.partite){
        const chi=[p.bianco,p.nero].filter(Boolean).join(" – ");
        V.push({g:"partite",emoji:"♟️",t:p.titolo,s:[norm(chi)===norm(p.titolo)?"":chi,[p.luogo,p.anno].filter(Boolean).join(" ")].filter(Boolean).join(" · "),href:"#biblioteca/partite/p/"+p.id,d:p.intro,
          f:[[norm(p.titolo),10],[norm(chi),9],[norm(p.luogo+" "+p.anno),5],[norm((p.temi||[]).join(" ")),4],[norm(p.intro),2]]});
      }
    }
    return V;
  })().catch(e=>{indice=null;throw e});
  return indice;
}
/* Il catalogo completo delle varianti (oltre 3000) si carica solo quando serve. */
function caricaVarianti(){
  if(!catalogo)catalogo=import("../areas/aperture/catalogo.js").then(m=>m.caricaCatalogo().then(cat=>({m,cat}))).catch(e=>{catalogo=null;throw e});
  return catalogo;
}

/* Punteggio: ogni parola cercata deve comparire; conta di più nel titolo e all'inizio di una parola. */
function punteggio(v,q){
  let tot=0;
  for(const w of q){
    let best=0;
    for(const [txt,peso] of v.f){
      if(!txt)continue;
      const i=txt.indexOf(w);
      if(i<0)continue;
      const inizio=i===0||/[^a-z0-9]/.test(txt[i-1]);
      const s=peso*(inizio?1:.5)+(peso>=8&&i===0?4:0);
      if(s>best)best=s;
    }
    if(!best)return 0;
    tot+=best;
  }
  return tot;
}
/* frase del testo lungo in cui compare la prima parola cercata (se non è già nel titolo o nella descrizione) */
function estratto(v,q){
  const vis=norm(v.t+" "+(v.d||""));
  if(!v.corpo||q.every(w=>vis.includes(w)))return v.d||"";
  const n=norm(v.corpo),w=q.find(w=>!vis.includes(w))||q[0],i=n.indexOf(w);
  if(i<0)return v.d||"";
  const a=Math.max(0,n.lastIndexOf(" ",Math.max(0,i-60))),b=Math.min(v.corpo.length,i+110);
  return (a>0?"… ":"")+v.corpo.slice(a,b).trim()+(b<v.corpo.length?" …":"");
}
/* evidenzia le parole cercate (confronto senza accenti, mantenendo il testo originale) */
function evidenzia(testo,q){
  const t=String(testo??""),n=norm(t);
  if(n.length!==t.length)return esc(t);
  const segni=new Array(t.length).fill(false);
  for(const w of q){let i=n.indexOf(w);while(i>=0){for(let k=i;k<i+w.length;k++)segni[k]=true;i=n.indexOf(w,i+w.length)}}
  let out="",on=false;
  for(let k=0;k<t.length;k++){if(segni[k]!==on){out+=on?"</mark>":"<mark>";on=segni[k]}out+=esc(t[k])}
  return out+(on?"</mark>":"");
}

let ov=null,ultimo="",aperti=new Set(),focusPrima=null;
function pannello(){
  if(ov)return ov;
  ov=document.createElement("div");
  ov.className="rc-ov";ov.hidden=true;
  ov.innerHTML=`<div class="rc-pan" role="dialog" aria-modal="true" aria-label="Cerca">
    <div class="rc-top"><label class="rc-campo">${LENTE}<input id="rc-q" type="search" placeholder="Cerca o fai una domanda: quando sacrifico la Torre?" autocomplete="off" enterkeyhint="search" aria-controls="rc-ris"></label>
    <button type="button" class="rc-chiudi" aria-label="Chiudi la ricerca">Chiudi</button></div>
    <div class="rc-ris" id="rc-ris" aria-live="polite"></div></div>`;
  document.body.appendChild(ov);
  const q=ov.querySelector("#rc-q");
  q.addEventListener("input",()=>{aperti.clear();cerca(q.value)});
  q.addEventListener("keydown",e=>{
    const voci=[...ov.querySelectorAll(".rc-v")];
    if(e.key==="Enter"){const a=ov.querySelector(".rc-v.sel")||voci[0];if(a){e.preventDefault();a.click()}}
    else if(e.key==="ArrowDown"||e.key==="ArrowUp"){
      e.preventDefault();if(!voci.length)return;
      let i=voci.findIndex(a=>a.classList.contains("sel"));
      i=e.key==="ArrowDown"?Math.min(voci.length-1,i+1):Math.max(0,i-1);
      voci.forEach((a,k)=>a.classList.toggle("sel",k===i));voci[i].scrollIntoView({block:"nearest"});
    }
  });
  ov.addEventListener("click",e=>{
    if(e.target===ov||e.target.closest(".rc-chiudi"))return chiudi();
    const sp=e.target.closest("[data-spunto]");
    if(sp){q.value=sp.dataset.spunto;cerca(q.value);q.focus();return}
    const piu=e.target.closest("[data-piu]");
    if(piu){aperti.add(piu.dataset.piu);cerca(q.value);return}
    const meno=e.target.closest("[data-meno]");
    if(meno){aperti.delete(meno.dataset.meno);cerca(q.value);return}
    if(e.target.closest("a[href]"))chiudi(true);
  });
  ov.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();chiudi()}});
  return ov;
}
export function apriRicerca(testo){
  pannello();
  focusPrima=document.activeElement;
  ov.hidden=false;document.body.classList.add("rc-on");
  const q=ov.querySelector("#rc-q");
  if(typeof testo==="string")q.value=testo;
  cerca(q.value);
  q.focus();q.select();
}
function chiudi(navigando){
  if(!ov||ov.hidden)return;
  ov.hidden=true;document.body.classList.remove("rc-on");
  if(!navigando&&focusPrima&&focusPrima.focus)focusPrima.focus();
}

async function cerca(testo){
  ultimo=testo;
  const box=ov.querySelector("#rc-ris");
  /* per una domanda («quando sacrifico la Torre?») si cercano solo le parole che contano, ridotte alla radice */
  const tutte=norm(testo).replace(/[^a-z0-9]+/g," ").trim().split(/\s+/).filter(Boolean);
  const piene=tutte.filter(w=>w.length>1&&!vuota(w)).map(w=>w.length>5?radice(w):w);
  const q=domanda(testo)&&piene.length?piene:norm(testo).trim().split(/\s+/).filter(Boolean);
  if(!q.length){
    box.innerHTML=`<div class="rc-vuoto"><p>Scrivi una parola o fai una domanda: rispondo in breve e ti indico dove approfondire nelle lezioni, nella Biblioteca, nelle aperture e nelle partite dei maestri.</p>
      <p class="rc-spunti">${SPUNTI.map(s=>`<button type="button" class="rc-sp" data-spunto="${esc(s)}">${esc(s)}</button>`).join("")}</p></div>`;
    return;
  }
  let V;
  try{V=[...await costruisciIndice(),...partiteSalvate()]}catch(e){if(ultimo===testo)box.innerHTML=`<p class="rc-vuoto">Non riesco a caricare i dati per la ricerca. Controlla la connessione e riprova.</p>`;return}
  let dub=null;try{dub=await trovaDubbio(testo)}catch(e){}
  let varianti=[];
  if(q.join("").length>=3){try{const {m,cat}=await caricaVarianti();varianti=m.cerca(cat,testo,40)}catch(e){}}
  if(ultimo!==testo)return;
  const per={};
  for(const v of V){const s=punteggio(v,q);if(s)(per[v.g]=per[v.g]||[]).push([s,v])}
  for(const g in per)per[g].sort((a,b)=>b[0]-a[0]||a[1].t.localeCompare(b[1].t,"it"));
  /* varianti del catalogo (in Esplora), senza ripetere quelle che hanno già una voce della Biblioteca con lo stesso nome */
  const nomiSchede=new Set((per.biblioteca||[]).map(([,v])=>norm(v.t)));
  const extra=varianti.filter(x=>!nomiSchede.has(norm(x.it))).map(x=>[0,{g:"aperture",emoji:"🌳",t:x.it,s:`${x.codice} · ${x.mosse.length} semimosse · in Esplora`,href:"#aperture/esplora/"+x.mosse.join(",")}]);
  if(extra.length)per.aperture=[...(per.aperture||[]),...extra];
  const tot=GRUPPI.reduce((n,[g])=>n+(per[g]?.length||0),0);
  const titoli=new Map(V.filter(v=>v.g==="biblioteca").map(v=>[v.href,v.t]));
  const risp=risposta(dub,testo,titoli);
  if(!tot){box.innerHTML=risp+(risp&&dub?.punti>=VICINA?"":`<p class="rc-vuoto">Nessun risultato per «${esc(testo.trim())}». Prova con una parola sola o con un sinonimo.</p>`);return}
  box.innerHTML=risp+GRUPPI.filter(([g])=>per[g]).map(([g,nome])=>{
    const l=per[g],vis=aperti.has(g)?l:l.slice(0,PER_GRUPPO);
    return `<section class="rc-g"><h2>${nome} <small>${l.length}</small></h2>
      ${vis.map(([,v])=>{const d=estratto(v,q);return `<a class="rc-v" href="${esc(v.href)}"><i aria-hidden="true">${v.emoji}</i><span><b>${evidenzia(v.t,q)}</b>${v.s?`<small>${esc(v.s)}</small>`:""}${d?`<em>${evidenzia(d,q)}</em>`:""}</span></a>`}).join("")}
      ${l.length>vis.length?`<button type="button" class="rc-piu" data-piu="${g}">Mostra tutti (${l.length})</button>`:l.length>PER_GRUPPO?`<button type="button" class="rc-piu" data-meno="${g}">Mostra meno</button>`:""}</section>`;
  }).join("");
}

/* La risposta breve in cima ai risultati: scritta apposta per quella domanda (raccolta in core/dubbi.js), con i rimandi alle voci.
   Se la ricerca è una domanda ma nella raccolta non c'è nulla di abbastanza vicino, lo dice e propone domande simili. */
function risposta(dub,testo,titoli){
  const chip=l=>l.length?`<p class="rc-simili"><span>${dub&&dub.punti>=VICINA?"Altre domande":"Forse cercavi"}</span>${l.map(d=>`<button type="button" class="rc-sp" data-spunto="${esc(d)}">${esc(d.charAt(0).toUpperCase()+d.slice(1))}</button>`).join("")}</p>`:"";
  if(dub&&dub.migliore&&dub.punti>=VICINA){
    const x=dub.migliore,vicina=dub.punti<SICURA;
    const link=x.v.map(id=>"#biblioteca/a/"+id).filter(h=>titoli.has(h)).slice(0,3);
    return `<section class="rc-risp"><p class="rc-k">${vicina?`Risposta alla domanda più vicina: «${esc(x.d[0])}»`:"Risposta breve"}</p><p class="rc-rt">${esc(x.r)}</p>
      ${link.length?`<p class="rc-vai"><span>Approfondisci</span>${link.map(h=>`<a href="${h}">${esc(titoli.get(h))}</a>`).join("")}</p>`:""}${chip(dub.simili)}</section>`;
  }
  if(!domanda(testo))return "";
  return `<section class="rc-risp vuota"><p class="rc-rt">Non ho una risposta precisa a questa domanda: ecco dove guardare.</p>${chip(dub?dub.simili:[])}</section>`;
}

/* Pulsanti: casella nella barra laterale (PC) e lente in alto a destra (telefono). */
export function avviaRicerca(){
  const side=document.querySelector(".sidebar .brand");
  if(side)side.insertAdjacentHTML("afterend",`<button type="button" class="rc-apri rc-side" aria-label="Cerca (tasto /)">${LENTE}<span>Cerca</span><kbd>/</kbd></button>`);
  document.body.insertAdjacentHTML("beforeend",`<button type="button" class="rc-apri rc-fab" aria-label="Cerca">${LENTE}</button>`);
  document.addEventListener("click",e=>{if(e.target.closest(".rc-apri"))apriRicerca()});
  document.addEventListener("keydown",e=>{
    const t=e.target,scrive=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if((e.key==="k"||e.key==="K")&&(e.ctrlKey||e.metaKey)){e.preventDefault();apriRicerca();return}
    if(e.key==="/"&&!scrive&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();apriRicerca()}
  });
  window.addEventListener("hashchange",()=>{chiudi(true);document.body.classList.remove("rc-giu")});
  /* telefono: la lente si fa da parte mentre si scorre verso il basso (copriva testi e interruttori a destra)
     e torna appena si risale o si arriva in fondo */
  let y0=window.scrollY;
  window.addEventListener("scroll",()=>{
    const y=window.scrollY,fondo=y+innerHeight>=document.documentElement.scrollHeight-8;
    if(Math.abs(y-y0)<12&&!fondo)return;
    document.body.classList.toggle("rc-giu",y>y0&&y>80&&!fondo);y0=y;
  },{passive:true});
}
