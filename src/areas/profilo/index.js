/* Area «Profilo»: solo la persona. Progressi (come vai) e, da #profilo/nome, nome e immagine.
   Le scelte dell'app e i salvataggi stanno nella voce Impostazioni (areas/impostazioni). Tutto resta sul dispositivo. */
import "./profilo.css";
import {store} from "../../core/store.js";
import * as A from "../../core/aspetto.js";
import {nomeImmagineHtml,legaNomeImmagine} from "../impostazioni/gruppi.js";
import {avviso} from "../../core/avviso.js";
import * as S from "../../core/sinc.js";
import {TEMI,debolezze} from "../allenamento/profilo.js";
import {leggiProfilo,leggiCarte} from "../allenamento/archivio.js";
import {TUTTE,CAPITOLI} from "../scuola/curriculum.js";
import {disponibile} from "../scuola/lessons/index.js";
import {andamento,temiDeboli} from "../gioca/api.js";

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const giorni=ms=>{const d=Math.ceil((ms-Date.now())/864e5);return d<=0?"da ripassare ora":d===1?"domani":`tra ${d} giorni`};
const dataIt=d=>d.toLocaleDateString("it-IT",{day:"numeric",month:"long",year:"numeric"});
let el=null,vivo=false,schedaOra="";

function serie(){
  const g=store.get("scuola.giorni",[]);let n=0;const d=new Date();
  while(g.includes(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}
  return {n,dal:g.length?g.slice().sort()[0]:null};
}

export function mount(e,ctx){
  el=e;vivo=true;
  /* i vecchi indirizzi #profilo/impostazioni, #profilo/salvataggi… li gira main.js verso #impostazioni */
  disegna((ctx.sub||"").split("/")[0]==="nome"?"nome":"");
}
export function unmount(){vivo=false;el=null}

function testa(){
  const p=leggiProfilo(),pr=store.get("scuola.progress",{done:[]}),s=serie();
  const nome=store.get("profilo.nome","");
  const bits=[];
  if(s.n)bits.push(`<span class="pf-fire"><span data-conta>${s.n}</span> ${s.n===1?"giorno":"giorni"} di fila</span>`);
  if(s.dal)bits.push(`con noi dal ${dataIt(new Date(s.dal))}`);
  return `<h1 class="pf-tit">Profilo</h1>
  <div class="pf-head">
    <a class="pf-avl" href="#profilo/nome" aria-label="Cambia l'immagine del profilo" id="pfAv">${A.avatarHtml("pf-av")}</a>
    <div class="pf-who">
      <h2 id="pfNome" class="pf-nome">${nome?esc(nome):"Il tuo profilo"}</h2>
      ${bits.length?`<p class="pf-meta">${bits.join(" · ")}</p>`:""}
      <a class="pf-lnk pf-edit" href="#profilo/nome">${nome?"Cambia nome o immagine":"Scegli nome e immagine"}</a></div>
  </div>`;
}

function disegna(scheda=schedaOra){
  if(!el)return;
  schedaOra=scheda;
  const corpo=scheda==="nome"
    ?`<div class="im-corpo pf-nome"><a class="im-su pf-su" href="#profilo">‹ Profilo</a><h2>Nome e immagine</h2>${nomeImmagineHtml()}</div>`
    :progressi();
  el.innerHTML=`<section class="area prog pr-larga${scheda==="nome"?" pf-imp":""}">${testa()}${corpo}</section>`;
  const at=el.querySelector("#pfAttiva");
  if(at)at.onclick=async()=>{at.disabled=true;await S.accendi();avviso("Salvataggio automatico attivo. Il codice è in Impostazioni › Salvataggi.");if(vivo)disegna()};
  if(scheda==="nome")legaNomeImmagine(el,{disegna:()=>disegna(),testaNuova:()=>{const a=el.querySelector("#pfAv");if(a)a.innerHTML=A.avatarHtml("pf-av")}});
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
  /* con il salvataggio automatico acceso non serve nessun avviso; spento, una riga e un tocco per accenderlo */
  const ricorda=fatte.length+p.gen.n>0&&S.disponibile()&&!S.attivo()
    ?`<div class="pf-nudge pf-corto"><b>Progressi non salvati</b><button type="button" class="btn pri" id="pfAttiva">Attiva</button></div>`:"";
  return `${ricorda}
   <div class="pr-grid">
    <div class="pr-card"><b${p.gen.n?" data-conta":""}>${p.gen.n?Math.round(p.gen.r):"–"}</b><span>${p.gen.n?`punteggio generale · ${p.gen.n} esercizi`:"punteggio"}</span>${spark()}</div>
    <div class="pr-card"><b><b data-conta>${fatte.length}</b>/${disp.length}</b><span>lezioni della Scuola completate</span></div>
   </div>
   <div class="pr-cols"><div class="pr-col">
   <h2>Livello per tema</h2>
   ${provati.length?`<div class="pr-bars">${provati.slice(0,12).map(([t,v])=>`<div class="pr-bar"><span>${esc(TEMI[t]||t)}</span><i style="--w:${Math.max(4,Math.min(100,(v.r-600)/12))}%"></i><em>${Math.round(v.r)}</em></div>`).join("")}</div>`
     :`<div class="vuoto"><span class="ve" aria-hidden="true">📊</span><p>Bastano pochi puzzle per vedere i tuoi temi.</p><a class="btn pri" href="#allenamento">Fai i primi puzzle</a></div>`}
   ${deboli.length?`<h2>Da rinforzare</h2><div class="pr-chips">${deboli.map(d=>`<a class="pr-chip" href="#allenamento">${esc(d.nome)} <em>${d.r}</em></a>`).join("")}</div>`:""}
   ${partiteHtml()}
   <h2>Prossimi ripassi</h2>
   ${scad.length?`<ul class="pr-rip">${scad.map(([id,s])=>`<li><a href="#scuola/${id}">${esc(nome(id))}</a><span>${giorni(s)}</span></li>`).join("")}</ul>`
     :`<p class="muted">Nessun ripasso in programma.</p>`}
   </div><div class="pr-col">
   <h2>Percorso della Scuola</h2>
   <div class="pr-lvls">${CAPITOLI.map(l=>{const tot=l.u.filter(([,id])=>disponibile(id)).length,ok=l.u.filter(([,id])=>fatte.includes(id)).length;
     return `<div class="pr-lv"><b>${l.n}. ${esc(l.t)}</b><div class="pr-meter"><i style="width:${tot?ok/tot*100:0}%"></i></div><span>${ok}/${tot}</span></div>`}).join("")}</div>
   </div></div>`;
}

/* Le partite rivedute in Gioca: precisione nel tempo, errori ricorrenti, ultime partite */
function partiteHtml(){
  let and=[],temi=[];
  try{and=andamento(12);temi=temiDeboli(4)}catch(e){return ""}
  if(!and.length)return `<h2>Le tue partite</h2><p class="muted">Ancora nessuna partita analizzata. <a href="#gioca">Gioca</a></p>`;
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
   <ul class="pr-rip">${and.slice(-5).reverse().map(x=>`<li><a href="#revisione/partita/${encodeURIComponent(x.id)}">Contro ${esc(x.avversario)}</a><span>${esc(esito(x))}${x.precisione!=null?` · ${x.precisione}%`:""}</span></li>`).join("")}</ul>`;
}

