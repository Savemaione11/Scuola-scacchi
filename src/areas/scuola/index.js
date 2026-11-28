/* Area «Scuola». #scuola = pagina «Oggi»; #scuola/mappa = mappa dei livelli; #scuola/<unita> = lezione. */
import {store} from "../../core/store.js";
import {Board} from "../../core/board.js";
import {LEVELS,TRACKS,TUTTE} from "./curriculum.js";
import {disponibile,carica} from "./lessons/index.js";
import {startLesson} from "./lesson.js";
import {img3d} from "../../core/icons.js";
import {proponi} from "../allenamento/api.js";
import {scelta} from "../../core/menu.js";
import {nomeLivello,pips} from "../../core/livelli.js";

export function mount(el,ctx){
  const info=TUTTE.find(x=>x.id===ctx.sub);
  if(info&&disponibile(info.id)){apriLezione(el,info);return}
  if(ctx.sub==='mappa'){renderMap(el);return}
  renderHome(el);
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

const ICONE={
  ripasso:'<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 21v-5h5"/>',
  lezione:'<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z"/><path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
  puzzle:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  partita:'<path d="M7 5l12 7-12 7z"/>'
};
const ico=k=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONE[k]}</svg>`;
const oggi=()=>new Date().toISOString().slice(0,10);

/* giorni di fila: registra la visita di oggi e conta a ritroso */
function serie(){
  const giorni=store.get("scuola.giorni",[]);
  if(!giorni.includes(oggi())){giorni.push(oggi());store.set("scuola.giorni",giorni.slice(-400))}
  let n=0;const d=new Date();
  while(giorni.includes(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}
  return n;
}
function unitaFatte(l,progress){return l.u.filter(([,id])=>progress.done.includes(id)).length}

function renderHome(app){
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  const due=Object.values(progress.reviews).filter(r=>r<=Date.now()).length;
  const h=new Date().getHours();
  const saluto=h<5?'Buonanotte':h<13?'Buongiorno':h<18?'Buon pomeriggio':'Buonasera';
  let data=new Date().toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});data=data[0].toUpperCase()+data.slice(1);
  const giorni=serie();
  const prossima=prossimaUnita(progress);
  const corrente=prossima?TUTTE.find(u=>u.id===prossima.id):null;
  const passo=corrente?store.get("scuola.passo."+corrente.id,0):0;
  const finita=!corrente;
  const pct=Math.round(passo/9*100);
  const totU=LEVELS.reduce((a,l)=>a+l.u.length,0),fatteU=LEVELS.reduce((a,l)=>a+unitaFatte(l,progress),0);
  app.innerHTML=`<div class="dash">
   <header class="dhead"><div><p class="muted">${data}</p><h1>${saluto}, Saverio</h1></div>
    <div class="pill" title="Giorni consecutivi in cui hai aperto la scuola">${img3d("fuoco","i3d sm")}<span>${giorni} ${giorni===1?'giorno':'giorni'} di fila</span></div></header>
   <div class="dgrid">
    <div class="dcol">
     <section class="card cont">
      <div class="miniboard boardbox" id="mini" aria-hidden="true"></div>
      <div class="contbody">
       <p class="eyebrow">${corrente?(passo>0?'Continua':'Prossima lezione')+' · '+nomeLivello(corrente.livello):'Percorso completato'}</p>
       <h2>${corrente?corrente.nome:'Hai finito le unità disponibili'}</h2>
       <p class="muted">${corrente?'10 passi · teoria, esercizi, partita storica, verifica':'Nuove unità arriveranno: intanto ripassa e allenati.'}</p>
       <div class="bar"><i style="width:${pct}%"></i></div>
       ${corrente?`<a class="btn pri big" href="#scuola/${corrente.id}">${passo>0?'Riprendi la lezione':'Inizia la lezione'}</a>`:'<a class="btn pri big" href="#allenamento">Vai ad Allenati</a>'}
      </div>
     </section>
     <section>
      <div class="rowh"><h2>Il tuo percorso</h2><a href="#scuola/mappa">Apri la mappa</a></div>
      <p class="muted" style="margin:0 0 12px">${fatteU} unità su ${totU}</p>
      <div class="lvgrid">${LEVELS.map(l=>{const f=unitaFatte(l,progress),p=Math.round(f/l.u.length*100);return `<a class="lvcard" href="#scuola/mappa"><span class="lv">${pips(l.n)}</span><b>${l.t}</b><span class="muted">${f}/${l.u.length} unità</span><div class="bar"><i style="width:${p}%"></i></div></a>`}).join('')}</div>
     </section>
    </div>
    <div class="dcol">
     <section>
      <div class="rowh"><h2>Quanto tempo hai?</h2><span class="muted" id="tot"></span></div>
      <div class="tempo">${scelta("tmenu",vociTempo(store.get('scuola.minuti',30)),String(store.get('scuola.minuti',30)))}</div>
      <div class="card plan" id="piano"></div>
      <p class="muted" style="margin:10px 0 0;font-size:14px">La sessione si compone da sola in base al tempo, a ciò che devi ripassare e a dove sei arrivato.</p>
     </section>
    </div>
   </div></div>`;
  const mb=new Board(app.querySelector('#mini'),{fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'});
  if(corrente)carica(corrente.id).then(u=>{const c=u.copertina||{};if(c.fen)mb.setFen(c.fen);mb.arrows=c.arrows||[];mb.hl=c.hl||[];mb.render()});
  const pianoEl=app.querySelector('#piano'),totEl=app.querySelector('#tot');
  const mostra=()=>{
    const m=store.get('scuola.minuti',30);
    const blocchi=componiSessione(m,{lezioneFinita:finita,passo,unita:corrente});
    totEl.textContent=`${blocchi.reduce((a,x)=>a+x.min,0)} min in tutto`;
    pianoEl.innerHTML=blocchi.map(x=>`<a href="${x.href}"><span class="ic">${ico(x.icon)}</span><span class="tx"><b>${x.titolo}</b><span>${x.nota}</span></span><span class="muted">${x.min} min</span></a>`).join('');
  };
  app.querySelector('#tmenu').addEventListener('change',e=>{store.set('scuola.minuti',+e.currentTarget.dataset.v);mostra()});
  mostra();
}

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

function renderMap(app){
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  const done=progress.done.length, due=Object.values(progress.reviews).filter(r=>r<=Date.now()).length;
  let h=`<p style="margin:0 0 14px"><a class="back" href="#scuola">&larr; Oggi</a></p><section class="hero"><div><div class="eyebrow">Il tuo percorso</div><h1>Dalla prima mossa al gioco da maestro</h1>
   <p class="lead">Sette livelli, dalle regole al gioco da maestro. Tocca un livello per aprirlo.</p></div>
   <div class="stat"><div><b>${done}/${LEVELS.reduce((a,l)=>a+l.u.length,0)}</b><span>unità completate</span></div><div><b>${due}</b><span>ripassi di oggi</span></div></div></section>
   <details class="info"><summary>Come funziona il percorso</summary><div><p>Sette livelli, dal primo movimento dei pezzi al gioco da maestro. Ogni livello è fatto di <b>unità</b> brevi: teoria, esercizi guidati, una partita storica e una verifica.</p><p>L'unità colorata è la <b>prossima</b> da fare; quelle con il pallino verde sono già completate e puoi ripeterle. Quelle grigie sono in preparazione.</p><p>Quello che sbagli torna nel <b>ripasso</b> al momento giusto.</p></div></details>
   <div class="levels">`;
  const telefono=matchMedia('(max-width:900px)').matches;
  let prossimaVista=false,inPreparazione=false;
  LEVELS.forEach(l=>{
    const cur=l.u.some(([,id])=>disponibile(id)&&!progress.done.includes(id))&&!LEVELS.slice(0,l.n).some(m=>m.u.some(([,id])=>disponibile(id)&&!progress.done.includes(id)));
    h+=`<details class="level${l.u.some(([,id])=>disponibile(id)&&!progress.done.includes(id))&&!LEVELS.slice(0,l.n).some(m=>m.u.some(([,id])=>disponibile(id)&&!progress.done.includes(id)))?' cur':''}"${cur||!telefono?' open':''}><summary><span class="lvt"><span class="lv">${pips(l.n)}</span><h3>${l.t}</h3><p>${l.d}</p></span><small>${unitaFatte(l,progress)}/${l.u.length}</small></summary><div class="units">`;
    l.u.forEach(([name,id])=>{
      const d=progress.done.includes(id);
 /* solo la prossima da fare è piena di colore; le altre sono sobrie, così la mappa si legge */
      if(disponibile(id)){const nx=!d&&!prossimaVista;if(nx)prossimaVista=true;h+=`<a class="unit ${d?'done':nx?'live next':'live'}" href="#scuola/${id}"><span class="dot"></span>${name}<small>${d?'ripeti':nx?'prossima':''}</small></a>`}
      else{inPreparazione=true;h+=`<span class="unit soon" title="In preparazione"><span class="dot"></span>${name}</span>`}
    });
    h+='</div></details>';
  });
  h+=`</div>${inPreparazione?'<p class="src" style="margin-top:18px">Le unità grigie sono in preparazione.</p>':''}`;
  app.innerHTML=h;
}
