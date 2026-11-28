/* Area «Scuola»: il percorso guidato. #scuola = i livelli con le loro unità; #scuola/<unita> = lezione a 10 passi.
   Cosa fare oggi (lezione da riprendere, piano per il tempo disponibile) sta nella pagina Oggi (area home). */
import {store} from "../../core/store.js";
import {LEVELS,TRACKS,TUTTE} from "./curriculum.js";
import {disponibile,carica} from "./lessons/index.js";
import {startLesson} from "./lesson.js";
import {proponi} from "../allenamento/api.js";
import {scelta} from "../../core/menu.js";
import {pips} from "../../core/livelli.js";

export function mount(el,ctx){
  const info=TUTTE.find(x=>x.id===ctx.sub);
  if(info&&disponibile(info.id)){apriLezione(el,info);return}
  renderMap(el);
}
async function apriLezione(el,info){
  const unit=await carica(info.id);
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  const prossima=prossimaUnita(progress,info.id);
  startLesson(el,unit,{prossima,livelloNome:info.livelloNome});
}
/* prima unità disponibile non ancora completata, nell'ordine del percorso (saltando `salta`) */
export function prossimaUnita(progress,salta){
  const u=TUTTE.find(x=>x.id!==salta&&disponibile(x.id)&&!progress.done.includes(x.id));
  return u?{id:u.id,titolo:u.nome,livello:u.livello}:null;
}
export function unmount(){}

function unitaFatte(l,progress){return l.u.filter(([,id])=>progress.done.includes(id)).length}

/* Compone la sessione in base ai minuti disponibili.
   La Scuola aggiunge la lezione e, con tempo abbondante, la partita; il resto (test d'ingresso, ripasso FSRS,
   puzzle sui temi deboli) lo sceglie l'area Allenamento con proponi(minuti). La partita arriva dall'area Gioca. */
export function componiSessione(minuti,{lezioneFinita=false,passo=0,unita={id:'inchiodatura',nome:"L'inchiodatura"}}={}){
  const arr=n=>Math.max(1,Math.round(n));
  const lezione=lezioneFinita||minuti<8?0:Math.min(20,Math.max(6,arr(minuti*0.4)));
  const partita=minuti>=40?15:0;
  const resto=minuti-lezione-partita;
  let allena=[];
  try{allena=resto>=5?proponi(resto):[]}catch(e){allena=[]}
  const ICONA={ingresso:'puzzle',ripasso:'ripasso',puzzle:'puzzle'};
  const out=allena.map(x=>({icon:ICONA[x.tipo]||'puzzle',min:x.min,titolo:x.titolo,nota:x.nota,href:x.href,tipo:x.tipo}));
  const ripassi=out.filter(x=>x.tipo==='ingresso'||x.tipo==='ripasso');
  const puzzle=out.filter(x=>!(x.tipo==='ingresso'||x.tipo==='ripasso'));
  const blocchi=[...ripassi];
  if(lezione)blocchi.push({icon:'lezione',min:lezione,titolo:(passo>0&&!lezioneFinita?'Riprendi: ':'Lezione: ')+unita.nome,nota:lezione>=14?'Spiegazione, esempi ed esercizi':'Qualche passo, poi continui domani',href:'#scuola/'+unita.id});
  blocchi.push(...puzzle);
  if(partita)blocchi.push({icon:'partita',min:partita,titolo:'Partita di allenamento',nota:'Contro Maia, poi analisi guidata',href:'#gioca'});
  if(!blocchi.length)blocchi.push({icon:'puzzle',min:minuti,titolo:'Puzzle su misura',nota:'Scelti sui temi che hai provato meno',href:'#allenamento/allenati'});
  /* i minuti arrotondati dei blocchi devono sommare al tempo indicato: l'ultimo blocco assorbe la differenza */
  const diff=minuti-blocchi.reduce((a,x)=>a+x.min,0);
  if(diff!==0){const u=blocchi[blocchi.length-1];u.min=Math.max(1,u.min+diff)}
  return blocchi;
}

const MINUTI=[10,15,20,30,45,60,90,120];
const vociTempo=m=>(MINUTI.includes(m)?MINUTI:[...MINUTI,m].sort((a,b)=>a-b)).map(x=>({v:String(x),nome:x+' minuti'}));

async function renderMap(app){
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  const done=progress.done.length, due=Object.values(progress.reviews).filter(r=>r<=Date.now()).length;
  /* filone di ogni unità, dalla mappa degli argomenti (se non arriva, la mappa funziona lo stesso, senza raggruppare) */
  const FIL={};try{(await (await fetch(import.meta.env.BASE_URL+'dati/biblioteca/argomenti.json')).json()).forEach(a=>{FIL[a.id]=a.filone==='Tutti'?'Generale':a.filone})}catch(e){}
  if(!app.isConnected)return;
  const ORD=['Generale',...TRACKS.slice(1)];
  const filoni=ORD.filter(f=>Object.values(FIL).includes(f));
  const prossimoId=(LEVELS.flatMap(l=>l.u).find(([,id])=>disponibile(id)&&!progress.done.includes(id))||[])[1];
  const telefono=matchMedia('(max-width:900px)').matches;
  const curN=(LEVELS.find(l=>l.u.some(([,id])=>disponibile(id)&&!progress.done.includes(id)))||{}).n;
  const unita=([name,id])=>{
    const d=progress.done.includes(id);
    /* solo la prossima da fare è piena di colore; le altre sono sobrie, così la mappa si legge */
    if(disponibile(id)){const nx=id===prossimoId;return `<a class="unit ${d?'done':nx?'live next':'live'}" href="#scuola/${id}"><span class="dot"></span>${name}<small>${d?'ripeti':nx?'prossima':''}</small></a>`}
    return `<span class="unit soon" title="In preparazione"><span class="dot"></span>${name}</span>`;
  };
  const disegna=(fl)=>{
    let h='',soon=false;
    LEVELS.forEach(l=>{
      const us=l.u.filter(([,id])=>fl==='t'||(FIL[id]||'Generale')===fl);
      if(!us.length)return;
      us.forEach(([,id])=>{if(!disponibile(id))soon=true});
      let corpo;
      if(fl==='t'&&filoni.length&&l.u.length>10){
        corpo=ORD.map(f=>{const g=us.filter(([,id])=>(FIL[id]||'Generale')===f);if(!g.length)return '';const ap=g.length<=12||g.some(([,id])=>id===prossimoId);return `<details class="fil"${ap?' open':''}><summary><h4>${f}<small>${g.filter(([,id])=>progress.done.includes(id)).length}/${g.length}</small></h4></summary><div class="units">${g.map(unita).join('')}</div></details>`}).join('');
      }else corpo=`<div class="units">${us.map(unita).join('')}</div>`;
      const cur=l.n===curN;
      h+=`<details class="level${cur?' cur':''}"${cur||!telefono||fl!=='t'?' open':''}><summary><span class="lvt"><span class="lv">${pips(l.n)}</span><h3>${l.t}</h3><p>${l.d}</p></span><small>${unitaFatte(l,progress)}/${l.u.length}</small></summary>${corpo}</details>`;
    });
    app.querySelector('#livelli').innerHTML=h||'<p class="muted">Nessuna unità con questo filtro.</p>';
    app.querySelector('#soon').hidden=!soon;
  };
  const prossima=prossimaUnita(progress),passo=prossima?store.get("scuola.passo."+prossima.id,0):0;
  app.innerHTML=`<section class="hero"><div><h1>Scuola</h1>
   ${prossima?`<a class="btn pri big" href="#scuola/${prossima.id}">${passo>0?'Riprendi':'Prossima lezione'}: ${prossima.titolo}</a>`:''}</div>
   <div class="stat"><div><b>${done}/${LEVELS.reduce((a,l)=>a+l.u.length,0)}</b><span>unità completate</span></div><div><b>${due}</b><span>ripassi di oggi</span></div></div></section>
   <details class="info"><summary>Come funziona il percorso</summary><div><p>Sette livelli, dal primo movimento dei pezzi al gioco da maestro. Ogni livello è fatto di <b>unità</b> brevi: teoria, esercizi guidati, una partita storica e una verifica.</p><p>L'unità colorata è la <b>prossima</b> da fare; quelle con il pallino verde sono già completate e puoi ripeterle. Quelle grigie sono in preparazione.</p><p>Quello che sbagli torna nel <b>ripasso</b> al momento giusto.</p></div></details>
   ${filoni.length?`<div class="bfilt mapfil">${scelta("fl",[{v:"t",nome:"Tutti i filoni"},...filoni.map(f=>({v:f,nome:f}))],"t")}</div>`:''}
   <div class="levels" id="livelli"></div><p class="src" id="soon" style="margin-top:18px" hidden>Le unità grigie sono in preparazione.</p>`;
  disegna('t');
  const m=app.querySelector('#fl');if(m)m.addEventListener('change',()=>disegna(m.dataset.v));
}
