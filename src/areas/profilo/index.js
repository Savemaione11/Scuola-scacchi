/* Area «Profilo»: chi sei e come vai (Progressi), come salvare e spostare i progressi (Salva),
   suoni e uso senza Internet (Impostazioni). Tutto resta sul dispositivo: nessun account, nessun server. */
import "./profilo.css";
import {store} from "../../core/store.js";
import {menu} from "../../core/menu.js";
import {pezzoUrl,SET_PEZZI,setPezzi} from "../../core/pezzi.js";
import {Board} from "../../core/board.js";
import * as A from "../../core/aspetto.js";
import * as Z from "../../core/scuro.js";
import {Sound} from "../../core/sound.js";
import {DIMENSIONI,dimensioneTesto,impostaTesto} from "../../core/testo.js";
import {avviso} from "../../core/avviso.js";
import * as B from "../../core/backup.js";
import * as O from "../../core/offline.js";
import * as S from "../../core/sinc.js";
import {TEMI,debolezze} from "../allenamento/profilo.js";
import {leggiProfilo,leggiCarte} from "../allenamento/archivio.js";
import {TUTTE,CAPITOLI} from "../scuola/curriculum.js";
import {disponibile} from "../scuola/lessons/index.js";
import {apriAzzera} from "../allenamento/azzera.js";
import {andamento,temiDeboli} from "../gioca/api.js";

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const giorni=ms=>{const d=Math.ceil((ms-Date.now())/864e5);return d<=0?"da ripassare ora":d===1?"domani":`tra ${d} giorni`};
const fa=ms=>{const d=Math.floor((Date.now()-ms)/864e5);return d<=0?"oggi":d===1?"ieri":`${d} giorni fa`};
const dataIt=d=>d.toLocaleDateString("it-IT",{day:"numeric",month:"long",year:"numeric"});
const mb=b=>(b/1048576).toLocaleString("it-IT",{maximumFractionDigits:1})+" MB";
const SCHEDE=[["","Progressi"],["aspetto","Aspetto"],["salva","Salva e trasferisci","Salva"],["impostazioni","Impostazioni"]];

let el=null,vivo=false,ricevuto=null,codiceLink=null,togliSinc=null;

function serie(){
  const g=store.get("scuola.giorni",[]);let n=0;const d=new Date();
  while(g.includes(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}
  return {n,dal:g.length?g.slice().sort()[0]:null};
}

export function mount(e,ctx){
  el=e;vivo=true;ricevuto=null;
  const sub=ctx.sub||"";
  if(sub.startsWith("ricevi/")){
    /* link di trasferimento aperto su questo dispositivo: si legge il codice e si chiede conferma */
    const codice=sub.slice(7);
    history.replaceState(null,"","#profilo/salva");
    disegna("salva");
    B.leggiCodice(codice).then(b=>{if(!vivo)return;ricevuto=b;disegna("salva")})
      .catch(err=>{if(vivo)avviso(err.message)});
    return;
  }
  if(sub.startsWith("sinc/")){
    /* link di collegamento aperto su questo dispositivo: si propone di collegarlo */
    codiceLink=S.normalizza(sub.slice(5));
    history.replaceState(null,"","#profilo/salva");
    disegna("salva");
    return;
  }
  const scheda=SCHEDE.some(([s])=>s===sub)?sub:"";
  disegna(scheda);
  try{if(sessionStorage.getItem("profilo.caricato")){sessionStorage.removeItem("profilo.caricato");avviso("Progressi caricati su questo dispositivo.")}}catch(x){}
}
export function unmount(){vivo=false;el=null;anteprima=null;if(togliSinc){togliSinc();togliSinc=null}if(togliAscolto){togliAscolto();togliAscolto=null}}

function testa(){
  const p=leggiProfilo(),pr=store.get("scuola.progress",{done:[]}),s=serie();
  const nome=store.get("profilo.nome","");
  const bits=[];
  if(s.n)bits.push(`<span class="pf-fire"><span data-conta>${s.n}</span> ${s.n===1?"giorno":"giorni"} di fila</span>`);
  if(s.dal)bits.push(`con noi dal ${dataIt(new Date(s.dal))}`);
  return `<div class="pf-head">
    <a class="pf-avl" href="#profilo/aspetto" aria-label="Cambia l'immagine del profilo" id="pfAv">${A.avatarHtml("pf-av")}</a>
    <div class="pf-who">
      <h1 id="pfNome">${nome?esc(nome):"Il tuo profilo"}</h1>
      ${bits.length?`<p class="pf-meta">${bits.join(" · ")}</p>`:""}
      <button type="button" class="pf-lnk pf-edit" id="pfEdit">${nome?"Cambia nome":"Scegli il tuo nome"}</button></div>
  </div>`;
}

function schede(cur){
  return `<nav class="pf-tabs" role="tablist" aria-label="Sezioni del profilo">${SCHEDE.map(([s,t,c])=>`<a role="tab" href="#profilo${s?"/"+s:""}" aria-selected="${s===cur}"${s===cur?' class="on"':""}>${c?`<span class="pf-tl">${t}</span><span class="pf-tc">${c}</span>`:t}</a>`).join("")}</nav>`;
}

function disegna(scheda){
  if(!el)return;
  const corpo=scheda==="salva"?salva():scheda==="impostazioni"?impostazioni():scheda==="aspetto"?aspetto():progressi();
  el.innerHTML=`<section class="area prog${scheda==="salva"||scheda==="impostazioni"?"":" pr-larga"}">${testa()}${schede(scheda)}${corpo}</section>`;
  legaTesta(scheda);
  if(scheda==="salva")legaSalva();
  if(scheda==="impostazioni")legaImpostazioni();
  if(scheda==="aspetto")legaAspetto();
  const az=el.querySelector("#pfAzz");if(az)az.onclick=()=>apriAzzera();
}

function legaTesta(scheda){
  if(scheda==="aspetto")el.querySelector("#pfAv").onclick=e=>{e.preventDefault();const t=el.querySelector("#asAv");if(t)t.scrollIntoView({behavior:"smooth",block:"start"})};
  el.querySelector("#pfEdit").onclick=()=>{
    const h=el.querySelector("#pfNome"),vecchio=store.get("profilo.nome","");
    h.innerHTML=`<form class="pf-nf"><input id="pfIn" maxlength="30" autocomplete="nickname" placeholder="Come ti chiami?" value="${esc(vecchio)}" aria-label="Il tuo nome"><button class="btn pri">Salva</button></form>`;
    const f=h.querySelector("form"),i=h.querySelector("input");i.focus();i.select();
    f.onsubmit=ev=>{ev.preventDefault();store.set("profilo.nome",i.value.trim());disegna(scheda)};
  };
}

/* ---------------- Progressi ---------------- */
function progressi(){
  const p=leggiProfilo(),carte=leggiCarte();
  const pr=store.get("scuola.progress",{done:[],reviews:{}});
  const fatte=pr.done||[];
  const disp=TUTTE.filter(u=>disponibile(u.id));
  const provati=Object.entries(p.temi).filter(([,v])=>v.n>0).sort((a,b)=>b[1].r-a[1].r);
  const deboli=debolezze(p,provati.map(([t])=>t)).filter(d=>d.n>=3&&d.dist>30).slice(0,4);
  const scad=fatte.map(id=>[id,(carte["u:"+id]||{}).scad||(pr.reviews||{})[id]]).filter(([,s])=>s).sort((a,b)=>a[1]-b[1]).slice(0,5);
  const nome=id=>(TUTTE.find(u=>u.id===id)||{nome:id}).nome;
  const storia=(p.storia||[]).slice(-60).map(x=>x[1]);
  const spark=()=>{if(storia.length<2)return"";const mn=Math.min(...storia),mx=Math.max(...storia),h=mx-mn||1;
    const pts=storia.map((v,i)=>`${(i/(storia.length-1)*200).toFixed(1)},${(36-(v-mn)/h*32).toFixed(1)}`).join(" ");
    return `<svg viewBox="0 0 200 40" class="pr-spark" role="img" aria-label="Andamento del punteggio"><polyline points="${pts}" pathLength="1" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/></svg>`};
  const ult=B.ultimoSalvataggio();
  const ricorda=fatte.length+p.gen.n>0&&(!ult||Date.now()-ult>14*864e5)
    ?`<a class="pf-nudge" href="#profilo/salva"><b>${ult?`Ultimo salvataggio ${fa(ult)}`:"Non hai ancora salvato i progressi"}</b><span>Salvali in un file o in un link: servono per passare dal telefono al computer o per non perderli.</span></a>`:"";
  return `${ricorda}
   <details class="info"><summary>Come leggere i numeri</summary><div><p>Il <b>punteggio</b> è una stima della tua forza negli esercizi: sale quando risolvi puzzle difficili, scende quando sbagli quelli facili. Parte da circa 1000.</p><p>Il <b>livello per tema</b> dice dove vai forte e dove no. I temi <b>da rinforzare</b> sono quelli sotto la tua media.</p></div></details>
   <div class="pr-grid">
    <div class="pr-card"><b${p.gen.n?" data-conta":""}>${p.gen.n?Math.round(p.gen.r):"–"}</b><span>${p.gen.n?`punteggio generale · ${p.gen.n} esercizi`:"punteggio: si calcola dopo i primi esercizi"}</span>${spark()}</div>
    <div class="pr-card"><b><b data-conta>${fatte.length}</b>/${disp.length}</b><span>lezioni della Scuola completate</span></div>
   </div>
   <div class="pr-cols"><div class="pr-col">
   <h2>Livello per tema</h2>
   ${provati.length?`<div class="pr-bars">${provati.slice(0,12).map(([t,v])=>`<div class="pr-bar"><span>${esc(TEMI[t]||t)}</span><i style="--w:${Math.max(4,Math.min(100,(v.r-600)/12))}%"></i><em>${Math.round(v.r)}</em></div>`).join("")}</div>`
     :`<div class="vuoto"><span class="ve" aria-hidden="true">📊</span><p>Qui vedrai quanto sei forte in ogni tema, dalla tattica ai finali. Bastano pochi puzzle.</p><a class="btn pri" href="#puzzle">Fai i primi puzzle</a></div>`}
   ${deboli.length?`<h2>Da rinforzare</h2><div class="pr-chips">${deboli.map(d=>`<a class="pr-chip" href="#allenamento">${esc(d.nome)} <em>${d.r}</em></a>`).join("")}</div>`:""}
   ${partiteHtml()}
   <h2>Prossimi ripassi</h2>
   ${scad.length?`<ul class="pr-rip">${scad.map(([id,s])=>`<li><a href="#scuola/${id}">${esc(nome(id))}</a><span>${giorni(s)}</span></li>`).join("")}</ul>`
     :`<p class="muted">Nessun ripasso in programma.</p>`}
   </div><div class="pr-col">
   <h2>Percorso della Scuola</h2>
   <div class="pr-lvls">${CAPITOLI.map(l=>{const tot=l.u.filter(([,id])=>disponibile(id)).length,ok=l.u.filter(([,id])=>fatte.includes(id)).length;
     return `<div class="pr-lv"><b>${l.n}. ${esc(l.t)}</b><div class="pr-meter"><i style="width:${tot?ok/tot*100:0}%"></i></div><span>${ok}/${tot}</span></div>`}).join("")}</div>
   </div></div>
   <div class="pf-box pf-azz"><div><h2>Ricominciare da zero</h2><p class="muted">Azzera il livello, le statistiche dei puzzle, i ripassi, i finali o il calcolo alla cieca: scegli tu cosa. Le lezioni della Scuola restano.</p></div><button type="button" class="btn" id="pfAzz">Azzera statistiche o livello</button></div>`;
}

/* Le partite rivedute in Gioca: precisione nel tempo, errori ricorrenti, ultime partite */
function partiteHtml(){
  let and=[],temi=[];
  try{and=andamento(12);temi=temiDeboli(4)}catch(e){return ""}
  if(!and.length)return `<h2>Le tue partite</h2><p class="muted">Gioca una partita e rivedila con Stockfish: qui vedrai come cambia la tua precisione e quali errori ripeti. <a href="#gioca">Vai a Gioca</a></p>`;
  const prec=and.filter(x=>x.precisione!=null);
  const ultime=prec.slice(-5),media=ultime.length?Math.round(ultime.reduce((a,x)=>a+x.precisione,0)/ultime.length):null;
  const spark=prec.length<2?"":(()=>{const pts=prec.map((x,i)=>`${(i/(prec.length-1)*200).toFixed(1)},${(38-x.precisione/100*34).toFixed(1)}`).join(" ");
    return `<svg viewBox="0 0 200 40" class="pr-spark" role="img" aria-label="Precisione nelle ultime partite"><polyline points="${pts}" pathLength="1" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/></svg>`})();
  const esito=x=>x.risultato==="1/2-1/2"?"½":(x.risultato==="1-0")===(x.mio==="w")?"vinta":x.risultato==="*"?"":"persa";
  return `<h2>Le tue partite</h2>
   <div class="pr-grid">
    <div class="pr-card"><b>${media==null?"–":`<b data-conta>${media}</b>`}%</b><span>precisione media nelle ultime ${ultime.length} partite rivedute</span>${spark}</div>
    <div class="pr-card"><b>${and.reduce((a,x)=>a+x.errori,0)}</b><span>errori seri in ${and.length} partite · <a href="#allenamento/errori">rifalli</a></span></div>
   </div>
   ${temi.length?`<div class="pr-chips">${temi.map(t=>`<a class="pr-chip" href="${t.puzzle?"#allenamento/tema/"+t.puzzle:"#allenamento/errori"}">${esc(t.nome)} <em>${t.n}</em></a>`).join("")}</div>`:""}
   <ul class="pr-rip">${and.slice(-5).reverse().map(x=>`<li><a href="#gioca/rivedi/${encodeURIComponent(x.id)}">Contro ${esc(x.avversario)}</a><span>${esc(esito(x))}${x.precisione!=null?` · ${x.precisione}%`:""}</span></li>`).join("")}</ul>`;
}

/* ---------------- Aspetto: scacchiera, pezzi, immagine del profilo ---------------- */
let anteprima=null;
/* il tema si può cambiare anche dal tasto nella barra: qui si aggiorna la scelta mostrata */
document.addEventListener("tema-cambiato",()=>{if(el)el.querySelectorAll("[data-tema]").forEach(x=>x.setAttribute("aria-checked",x.dataset.tema===Z.temaScelto()))});
const FEN_PROVA="r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4";
function aspetto(){
  const sc=A.scacchiera(),pz=setPezzi(),av=A.avatar(),sf=A.sfondo()[0],ft=A.foto();
  const radio=(gruppo,etichetta,voci)=>`<div class="as-grid as-${gruppo}" role="radiogroup" aria-label="${etichetta}">${voci}</div>`;
  const quadri=(l,d)=>`<svg viewBox="0 0 4 4" aria-hidden="true" shape-rendering="crispEdges"><rect width="4" height="4" fill="${l}"/><path d="M1 0h1v1H1zM3 0h1v1H3zM0 1h1v1H0zM2 1h1v1H2zM1 2h1v1H1zM3 2h1v1H3zM0 3h1v1H0zM2 3h1v1H2z" fill="${d}"/></svg>`;
  const gruppi=(voci,g,html)=>{let cur=null;return voci.map(x=>{const t=x[g]!==cur?`<span class="as-gr">${esc(x[g])}</span>`:"";cur=x[g];return t+html(x)}).join("")};
  const scac=gruppi(A.SCACCHIERE,4,([id,nome,l,d,,tr])=>`<button type="button" role="radio" class="as-o" data-sc="${id}" aria-checked="${id===sc}">${tr?`<span class="as-tw"><img class="as-tm" src="scacchiere/${id}-m.jpg" alt="" loading="lazy">${A.CALCIO.has(id)?`<img class="as-ts" src="scacchiere/stemma-${id}.png" alt="" loading="lazy">`:""}</span>`:quadri(l,d)}<span>${esc(nome)}</span></button>`);
  const pezzi=gruppi(SET_PEZZI,4,([id,nome])=>`<button type="button" role="radio" class="as-o" data-pz="${id}" aria-checked="${id===pz}"><span class="as-pp"><i style="background-image:url(&quot;${pezzoUrl("w","n",id)}&quot;)"></i><i style="background-image:url(&quot;${pezzoUrl("b","q",id)}&quot;)"></i><i style="background-image:url(&quot;${pezzoUrl("w","k",id)}&quot;)"></i></span><span>${esc(nome)}</span></button>`);
  const figure=(ft?`<button type="button" role="radio" class="as-a" data-av="foto" aria-checked="${av==="foto"}" aria-label="La tua foto"><span class="av av-foto"><img src="${ft}" alt=""></span></button>`:"")
    +A.AVATAR.map(a=>`<button type="button" role="radio" class="as-a" data-av="${a}" aria-checked="${a===av}" aria-label="Figurina"><span class="av" style="--avb:${A.sfondo()[2]}"><img src="${A.figuraUrl(a)}" alt="" loading="lazy"></span></button>`).join("");
  const sfondi=A.SFONDI.map(([id,nome,c])=>`<button type="button" role="radio" class="as-s" data-sf="${id}" aria-checked="${id===sf}" aria-label="${esc(nome)}" title="${esc(nome)}" style="--c0:${c}"></button>`).join("");
  return `<div class="as">
   <div class="as-prev"><div class="boardbox as-b" id="asBoard"></div><p class="muted pf-small">Colori e pezzi valgono per tutte le scacchiere: lezioni, puzzle, partite e diagrammi.</p></div>
   <div class="as-opz">
    <h2>Tema</h2>
    <div class="pf-seg as-tema" role="radiogroup" aria-label="Tema dell'app">${Z.TEMI.map(([v,n])=>`<button type="button" role="radio" data-tema="${v}" aria-checked="${v===Z.temaScelto()}">${n}</button>`).join("")}</div>
    <h2>Scacchiera</h2>
    ${radio("sc","Colori della scacchiera",scac)}
    <h2>Pezzi</h2>
    ${radio("pz","Set di pezzi",pezzi)}
    <h2>Sulla scacchiera</h2>
    <h3>Coordinate</h3>
    <div class="pf-seg as-tema" role="radiogroup" aria-label="Coordinate">${A.COORDINATE.map(([v,n])=>`<button type="button" role="radio" data-co="${v}" aria-checked="${v===A.coordinate()}">${n}</button>`).join("")}</div>
    <div class="pf-set"><span>Mostra le mosse possibili quando tocchi un pezzo</span><button type="button" class="pf-sw" id="asMosse" role="switch" aria-checked="${A.mosseLegali()}"><i></i></button></div>
    <p class="muted pf-small">Spente, ti alleni senza aiuti: la mossa resta da trovare a te.</p>
    <h2 id="asAv">Immagine del profilo</h2>
    ${radio("av","Immagine del profilo",figure)}
    <h3>Sfondo della figurina</h3>
    <div class="as-sf" role="radiogroup" aria-label="Sfondo della figurina">${sfondi}</div>
    <div class="pf-row"><label class="btn pf-file">${ft?"Cambia la foto":"Usa una tua foto"}<input type="file" id="asFoto" accept="image/*"></label>${ft?`<button type="button" class="btn" id="asNoFoto">Togli la foto</button>`:""}</div>
    <p class="muted pf-small">La foto resta solo su questo dispositivo: non va online e non entra nei salvataggi.</p>
    <details class="info"><summary>Autori dei pezzi</summary><div><p>Tutti i set hanno una licenza libera. Le trame delle scacchiere e i pezzi 3D di materiale sono disegnati apposta per Chess.o.</p><ul>${SET_PEZZI.map(([,n,a,l])=>`<li><b>${esc(n)}</b>: ${esc(a)} (${esc(l)})</li>`).join("")}</ul></div></details>
   </div>
  </div>`;
}
function legaAspetto(){
  const box=el.querySelector("#asBoard");
  anteprima=new Board(box,{fen:FEN_PROVA,mostra:true});anteprima.last=["f1","b5"];anteprima.sel="f3";anteprima.render();
  el.querySelectorAll("[data-co]").forEach(b=>b.onclick=()=>{A.impostaCoordinate(b.dataset.co);segna("[data-co]",b.dataset.co,"co")});
  el.querySelector("#asMosse").onclick=e=>{const on=!A.mosseLegali();A.impostaMosseLegali(on);e.currentTarget.setAttribute("aria-checked",on)};
  const segna=(sel,v,attr)=>el.querySelectorAll(sel).forEach(b=>b.setAttribute("aria-checked",b.dataset[attr]===v));
  const testaNuova=()=>{const a=el.querySelector("#pfAv");if(a)a.innerHTML=A.avatarHtml("pf-av")};
  el.querySelectorAll("[data-tema]").forEach(b=>b.onclick=()=>Z.impostaTema(b.dataset.tema));
  el.querySelectorAll("[data-sc]").forEach(b=>b.onclick=()=>{A.impostaScacchiera(b.dataset.sc);segna("[data-sc]",b.dataset.sc,"sc");anteprima.render()});
  el.querySelectorAll("[data-pz]").forEach(b=>b.onclick=()=>{A.impostaPezzi(b.dataset.pz);segna("[data-pz]",b.dataset.pz,"pz");anteprima.render()});
  el.querySelectorAll("[data-av]").forEach(b=>b.onclick=()=>{store.set("profilo.avatar",b.dataset.av);segna("[data-av]",b.dataset.av,"av");testaNuova()});
  el.querySelectorAll("[data-sf]").forEach(b=>b.onclick=()=>{
    store.set("profilo.avatarSfondo",b.dataset.sf);segna("[data-sf]",b.dataset.sf,"sf");
    el.querySelectorAll(".as-a .av:not(.av-foto)").forEach(x=>x.style.setProperty("--avb",A.sfondo()[2]));
    if(A.avatar()==="foto"){const p=el.querySelector('.as-a[data-av]:not([data-av="foto"])');if(p)p.click()}
    testaNuova()});
  const f=el.querySelector("#asFoto");
  if(f)f.onchange=()=>{const file=f.files&&f.files[0];if(!file)return;A.salvaFoto(file).then(()=>{disegna("aspetto");avviso("Foto salvata su questo dispositivo.")}).catch(err=>avviso(err.message))};
  const nf=el.querySelector("#asNoFoto");if(nf)nf.onclick=()=>{A.togliFoto();disegna("aspetto")};
}

/* ---------------- Salva e trasferisci ---------------- */
function righe(r){
  const x=[];
  x.push(`${r.unita} ${r.unita===1?"lezione":"lezioni"}`);x.push(`${r.esercizi} esercizi`);
  if(r.aperture)x.push(`${r.aperture} linee di repertorio`);
  if(r.partite)x.push(`${r.partite} partite`);
  return x.join(" · ");
}
function salva(){
  const ult=B.ultimoSalvataggio(),qui=B.riassunto(B.raccogli()),copia=B.copiaPrecedente();
  const conferma=ricevuto?(()=>{const r=B.riassunto(ricevuto);return `<div class="pf-box pf-conf" id="pfConf">
     <h2>Caricare questi progressi?</h2>
     <p>Salvataggio${r.data?` del ${dataIt(r.data)}`:""}: <b>${righe(r)}</b>.</p>
     <p class="muted">Prenderanno il posto di quelli di questo dispositivo (${righe(qui)}). Se cambi idea puoi tornare indietro.</p>
     <div class="pf-row"><button type="button" class="btn pri" id="pfSi">Carica questi progressi</button><button type="button" class="btn" id="pfNo">Lascia stare</button></div></div>`})():"";
  const voci=`${B.puoCondividereFile()?`<button type="button" data-az="condividi"><b>Invia il file</b></button>`:""}
    <button type="button" data-az="file"><b>Scarica il file</b></button>
    <button type="button" data-az="link"><b>Copia il link di trasferimento</b></button>`;
  return `${conferma}
  <div class="pf-box" id="pfSinc">${sincHtml()}</div>
  <details class="info"><summary>Come funziona</summary><div>
    <p>Senza il salvataggio automatico non serve nessun account: i progressi stanno solo su questo dispositivo, nel browser. Con il <b>salvataggio automatico</b> (facoltativo) si copiano da soli online e si uniscono fra i dispositivi; il file e il link qui sotto restano sempre utili come copia di sicurezza.</p>
    <p><b>Per passarli su un altro dispositivo</b>: qui premi <b>Salva i progressi</b> e mandati il file o il link (WhatsApp, mail, Drive...). Sull'altro dispositivo apri la Scuola, vai in <b>Profilo › Salva e trasferisci</b> e premi <b>Carica i progressi</b>. Se apri direttamente il link, la Scuola ti chiede solo di confermare.</p>
    <p><b>Su iPhone</b> l'app aggiunta alla schermata Home ha un archivio suo, separato da Safari: lì usa <b>Incolla link o codice</b> oppure il file.</p>
    <p>Caricare un salvataggio <b>sostituisce</b> i progressi presenti, non li somma. La copia di prima resta qui sotto finché non ne carichi un altro.</p>
  </div></details>
  <div class="pf-box">
    <h2>Salva i progressi</h2>
    <p class="muted">Su questo dispositivo: ${righe(qui)}. ${ult?`Ultimo salvataggio ${fa(ult)}.`:"Non li hai ancora salvati."}</p>
    <div class="pf-row">${menu("Salva i progressi",voci,"pf-save")}</div>
    <div class="pf-link" id="pfLink" hidden><p class="muted">Il link è copiato: incollalo dove vuoi e aprilo sull'altro dispositivo.</p><textarea readonly rows="3" aria-label="Link di trasferimento"></textarea></div>
  </div>
  <div class="pf-box">
    <h2>Carica i progressi</h2>
    <p class="muted">Da un file salvato o da un link o codice copiato su un altro dispositivo.</p>
    <div class="pf-row"><label class="btn pri pf-file">Scegli il file<input type="file" id="pfFile" accept=".json,application/json"></label><button type="button" class="btn" id="pfIncolla">Incolla link o codice</button></div>
    <form class="pf-paste" id="pfPaste" hidden><textarea rows="3" placeholder="Incolla qui il link o il codice" aria-label="Link o codice"></textarea><button class="btn pri">Leggi</button></form>
  </div>
  ${copia?`<div class="pf-box"><h2>Tornare a prima?</h2><p class="muted">Prima dell'ultimo caricamento qui c'erano: ${righe(B.riassunto(copia))}.</p><div class="pf-row"><button type="button" class="btn" id="pfUndo">Ripristina i progressi di prima</button></div></div>`:""}`;
}

/* ---- salvataggio automatico ---- */
function sincHtml(){
  if(!S.disponibile())return `<h2>Salvataggio automatico</h2><p class="muted">Non ancora disponibile: serve collegare il server gratuito (vedi server/LEGGIMI.md nel progetto). Intanto puoi salvare i progressi con il file o il link qui sotto.</p>`;
  const i=S.info();
  if(!i){
    const prop=codiceLink?`<div class="pf-conf-i"><p><b>Collegare questo dispositivo?</b> Il codice nel link è <b class="pf-cod">${esc(codiceLink)}</b>. I progressi di qui e quelli già salvati si uniscono: per ogni cosa vale la modifica più recente.</p><div class="pf-row"><button type="button" class="btn pri" id="pfCollegaLink">Collega</button><button type="button" class="btn" id="pfNoLink">Non ora</button></div></div>`:"";
    return `<h2>Salvataggio automatico</h2>
      <p class="muted">Facoltativo e gratuito. I progressi si copiano da soli su un archivio online protetto da un codice segreto e si uniscono fra telefono e computer. Se il browser cancella i dati del sito, li ritrovi.</p>
      ${prop}
      <div class="pf-row"><button type="button" class="btn pri" id="pfSincOn">Attiva il salvataggio automatico</button><button type="button" class="btn" id="pfSincHave">Ho già un codice</button></div>
      <form class="pf-paste" id="pfSincForm" hidden><input id="pfSincIn" class="pf-in" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH-JKMN-PQRS" aria-label="Codice di salvataggio"><button class="btn pri">Collega questo dispositivo</button></form>`;
  }
  const stato=i.errore?`<p class="pf-st"><i class="wait"></i>${esc(i.errore)}</p>`
    :i.inCorso?`<p class="pf-st"><i class="wait"></i>Salvataggio in corso…</p>`
    :i.ultima?`<p class="pf-st"><i class="ok"></i>Salvato ${i.inAttesa?"(ci sono modifiche in attesa)":"e aggiornato"} · ${esc(fa(i.ultima))}, alle ${new Date(i.ultima).toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"})}</p>`
    :`<p class="pf-st"><i class="wait"></i>Primo salvataggio in corso…</p>`;
  return `<h2>Salvataggio automatico: acceso</h2>
    ${stato}
    <p class="muted">Il tuo codice è <b class="pf-cod" id="pfCod">${esc(i.codice)}</b>. È la chiave dei tuoi progressi: chi lo conosce può leggerli, quindi tienilo per te. Per collegare un altro dispositivo apri lì <b>Profilo › Salva e trasferisci</b> e scrivi il codice, oppure apri il link.</p>
    <div class="pf-row"><button type="button" class="btn" id="pfCopCod">Copia il codice</button><button type="button" class="btn" id="pfCopLink">Copia il link di collegamento</button><button type="button" class="btn" id="pfOra">Sincronizza ora</button></div>
    <details class="pf-small"><summary>Spegni o cancella</summary><div class="pf-row"><button type="button" class="btn" id="pfOff1">Scollega questo dispositivo</button><button type="button" class="btn" id="pfDel">Cancella i dati online</button></div><p class="muted pf-small">Scollegare lascia i progressi qui e online. Cancellare toglie quelli online per tutti i dispositivi collegati (restano su ciascuno).</p></details>`;
}
function legaSinc(){
  const box=el&&el.querySelector("#pfSinc");if(!box)return;
  const rifai=()=>{if(!vivo||!el)return;const b=el.querySelector("#pfSinc");if(b){b.innerHTML=sincHtml();legaSinc()}};
  const $=s=>box.querySelector(s);
  const fai=async(f)=>{try{await f()}catch(err){avviso(err.message)}rifai()};
  if(!togliSinc)togliSinc=S.ascolta(()=>{if(vivo&&el&&!el.querySelector("#pfSincIn:focus"))rifai()});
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

function ricarica(){history.replaceState(null,"","#profilo");try{sessionStorage.setItem("profilo.caricato","1")}catch(x){}location.reload()}

function legaSalva(){
  const $=s=>el.querySelector(s);
  legaSinc();
  el.querySelectorAll("[data-az]").forEach(b=>b.onclick=async()=>{
    const az=b.dataset.az;
    if(az==="file"){B.scaricaFile();O.proteggiDati();avviso("File salvato nei download.");disegna("salva")}
    if(az==="condividi"){const r=await B.condividiFile();if(r===true){disegna("salva")}else if(r!=="annullato"){B.scaricaFile();avviso("Il browser non può inviarlo: ho scaricato il file.")}}
    if(az==="link"){
      const link=await B.creaLink();
      const box=$("#pfLink");box.hidden=false;const t=box.querySelector("textarea");t.value=link;
      let ok=false;try{await navigator.clipboard.writeText(link);ok=true}catch(x){t.focus();t.select()}
      box.querySelector("p").textContent=ok?"Il link è copiato: incollalo dove vuoi e aprilo sull'altro dispositivo.":"Copia il link qui sotto e aprilo sull'altro dispositivo.";
      if(link.length>60000)box.querySelector("p").textContent+=" È molto lungo: se l'app di messaggi lo taglia, usa il file.";
      B.segnaLinkCopiato();
    }
  });
  const leggi=async(prom)=>{try{ricevuto=await prom;disegna("salva");el.querySelector("#pfConf")?.scrollIntoView({behavior:"smooth",block:"center"})}catch(err){avviso(err.message)}};
  $("#pfFile").onchange=e=>{const f=e.target.files[0];if(f)leggi(B.leggiFile(f))};
  $("#pfIncolla").onclick=()=>{const f=$("#pfPaste");f.hidden=!f.hidden;if(!f.hidden)f.querySelector("textarea").focus()};
  $("#pfPaste").onsubmit=e=>{e.preventDefault();leggi(B.leggiCodice(e.target.querySelector("textarea").value))};
  if($("#pfSi"))$("#pfSi").onclick=()=>{if(B.carica(ricevuto)){ricevuto=null;ricarica()}else avviso("Non c'è abbastanza spazio sul dispositivo per caricarli.")};
  if($("#pfNo"))$("#pfNo").onclick=()=>{ricevuto=null;disegna("salva")};
  if($("#pfUndo"))$("#pfUndo").onclick=()=>{if(B.annullaCaricamento())ricarica()};
}

/* ---------------- Impostazioni ---------------- */
function impostazioni(){
  return `<details class="info"><summary>Come funziona</summary><div>
    <p>La Scuola funziona anche <b>senza Internet</b>: la prima volta che la apri salva sul dispositivo lezioni, aperture, biblioteca e motore di analisi. Puzzle e avversari Maia si salvano quando li usi, oppure tutti insieme con <b>Scarica tutto</b>.</p>
    <p>Internet serve solo per importare le tue partite da Lichess o Chess.com e per le tabelle dei finali. Gli aggiornamenti arrivano da soli quando sei online.</p>
    <p>Se la <b>installi</b>, la trovi tra le app con la sua icona e si apre a schermo intero.</p>
  </div></details>
  <div class="pf-box">
    <h2>Testo</h2>
    <div class="pf-seg" role="radiogroup" aria-label="Dimensione del testo">${DIMENSIONI.map(([v,n])=>`<button type="button" role="radio" data-testo="${v}" aria-checked="${v===dimensioneTesto()}">${n}</button>`).join("")}</div>
    <p class="muted pf-small">Ingrandisce tutti i testi dell'app; scacchiere e pulsanti restano al loro posto.</p>
  </div>
  <div class="pf-box">
    <h2>Suoni</h2>
    <div class="pf-set"><span>Suoni delle mosse</span><button type="button" class="pf-sw" id="pfSnd" role="switch" aria-checked="${Sound.on}"><i></i></button></div>
    <div class="pf-set"><span>Suoni della scacchiera</span><button type="button" class="pf-sw" id="pfMat" role="switch" aria-checked="${Sound.materiale}"><i></i></button></div>
    <div class="pf-set"><span>Puzzle e fine partita</span><button type="button" class="pf-sw" id="pfEsi" role="switch" aria-checked="${Sound.esiti}"><i></i></button></div>
    <div class="pf-set"><label for="pfVol">Volume</label><input type="range" id="pfVol" min="0" max="1" step="0.05" value="${Sound.volume}"${Sound.on||Sound.esiti?"":" disabled"}><button type="button" class="btn" id="pfProva"${Sound.on||Sound.esiti?"":" disabled"}>Prova</button></div>
    <p class="muted pf-small">Legno registrato (Kenney, pubblico dominio). Con «Suoni della scacchiera» mosse, catture e fine partita cambiano col materiale scelto in Aspetto: pietra, cristallo, metallo, panno o calcio. Questi e i suoni dei puzzle sono creati dall'app.</p>
  </div>
  <div class="pf-box" id="pfOff"><h2>Senza Internet</h2><p class="muted carica">Controllo cosa è già sul dispositivo…</p></div>
  <div class="pf-box" id="pfApp"></div>`;
}

function legaImpostazioni(){
  const $=s=>el.querySelector(s);
  el.querySelectorAll("[data-testo]").forEach(b=>b.onclick=()=>{impostaTesto(b.dataset.testo);el.querySelectorAll("[data-testo]").forEach(x=>x.setAttribute("aria-checked",x===b))});
  const accendi=()=>{const no=!Sound.on&&!Sound.esiti;$("#pfVol").disabled=no;$("#pfProva").disabled=no};
  $("#pfSnd").onclick=e=>{const on=!Sound.on;Sound.attiva(on);e.currentTarget.setAttribute("aria-checked",on);accendi();if(on)Sound.play("move")};
  $("#pfEsi").onclick=e=>{const on=!Sound.esiti;Sound.attivaEsiti(on);e.currentTarget.setAttribute("aria-checked",on);accendi();if(on)Sound.esito("giusto")};
  $("#pfMat").onclick=e=>{const on=!Sound.materiale;Sound.attivaMateriale(on);e.currentTarget.setAttribute("aria-checked",on);Sound.play("capture")};
  $("#pfVol").oninput=e=>Sound.regola(+e.target.value);
  $("#pfVol").onchange=()=>{if(Sound.on)Sound.play("move");else Sound.esito("giusto")};
  $("#pfProva").onclick=()=>{Sound.play("move");setTimeout(()=>Sound.play("capture"),450);Sound.esito("giusto",1.1);Sound.esito("sbagliato",1.9);Sound.esito("fine",2.7)};
  statoOffline();statoApp();
}

async function statoOffline(){
  const box=el&&el.querySelector("#pfOff");if(!box)return;
  const s=await O.statoOffline(),prot=await O.datiProtetti();
  if(!vivo||!el.contains(box))return;
  let h="<h2>Senza Internet</h2>";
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
    if(vivo)statoOffline()};
  const p=box.querySelector("#pfProt");
  if(p)p.onclick=async()=>{const ok=await O.proteggiDati();avviso(ok?"Dati protetti.":"Il browser non lo ha permesso: salva i progressi in un file ogni tanto.");if(vivo)statoOffline()};
  if(s.supportato&&!s.sviluppo&&(s.inPreparazione||!s.pronto))setTimeout(()=>{if(vivo)statoOffline()},1500);
}

let togliAscolto=null;
function statoApp(){
  const box=el&&el.querySelector("#pfApp");if(!box)return;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  let h="<h2>App sul telefono o sul computer</h2>";
  if(O.installata())h+=`<p class="pf-st"><i class="ok"></i>Stai usando la Scuola installata come app.</p>`;
  else if(O.installabile())h+=`<p class="muted">Installala: avrà la sua icona e si aprirà a schermo intero, anche senza Internet.</p><div class="pf-row"><button type="button" class="btn pri" id="pfInst">Installa l'app</button></div>`;
  else if(ios)h+=`<p class="muted">Su iPhone e iPad: in Safari premi <b>Condividi</b> (il quadrato con la freccia) e poi <b>Aggiungi alla schermata Home</b>.</p>`;
  else h+=`<p class="muted">Dal menu del browser scegli <b>Installa app</b> oppure <b>Aggiungi alla schermata Home</b>.</p>`;
  box.innerHTML=h;
  const b=box.querySelector("#pfInst");if(b)b.onclick=()=>O.chiediInstallazione().then(()=>vivo&&statoApp());
  if(togliAscolto)togliAscolto();
  togliAscolto=O.suInstallabile(()=>{if(vivo)statoApp()});
}
