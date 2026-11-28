/* Area «Scuola». #scuola = pagina «Oggi»; #scuola/mappa = mappa dei livelli; #scuola/<unita> = lezione. */
import {store} from "../../core/store.js";
import {Board} from "../../core/board.js";
import {LEVELS,TRACKS} from "./curriculum.js";
import {startLesson} from "./lesson.js";
import {proponi} from "../allenamento/api.js";

export function mount(el,ctx){
  if(ctx.sub==='inchiodatura'){startLesson(el);return}
  if(ctx.sub==='mappa'){renderMap(el);return}
  renderHome(el);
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
function unitaFatte(l,progress){return l.u.filter(([,st])=>st===1||(st==='live'&&progress.done.includes('inchiodatura'))).length}

function renderHome(app){
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  const due=Object.values(progress.reviews).filter(r=>r<=Date.now()).length;
  const h=new Date().getHours();
  const saluto=h<5?'Buonanotte':h<13?'Buongiorno':h<18?'Buon pomeriggio':'Buonasera';
  let data=new Date().toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});data=data[0].toUpperCase()+data.slice(1);
  const giorni=serie();
  const passo=store.get("scuola.passo.inchiodatura",0);
  const finita=progress.done.includes('inchiodatura');
  const pct=finita?100:Math.round(passo/9*100);
  const totU=LEVELS.reduce((a,l)=>a+l.u.length,0),fatteU=LEVELS.reduce((a,l)=>a+unitaFatte(l,progress),0);
  app.innerHTML=`<div class="dash">
   <header class="dhead"><div><p class="muted">${data}</p><h1>${saluto}, Saverio</h1></div>
    <div class="pill" title="Giorni consecutivi in cui hai aperto la scuola"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/></svg><span>${giorni} ${giorni===1?'giorno':'giorni'} di fila</span></div></header>
   <div class="dgrid">
    <div class="dcol">
     <section class="card cont">
      <div class="miniboard boardbox" id="mini" aria-hidden="true"></div>
      <div class="contbody">
       <p class="eyebrow">${finita?'Ripeti':'Continua'} · Livello 2</p>
       <h2>L'inchiodatura</h2>
       <p class="muted">10 passi · teoria, esercizi, partita storica, verifica</p>
       <div class="bar"><i style="width:${pct}%"></i></div>
       <a class="btn pri big" href="#scuola/inchiodatura">${finita?'Ripeti la lezione':(passo>0?'Riprendi la lezione':'Inizia la lezione')}</a>
      </div>
     </section>
     <section>
      <div class="rowh"><h2>Il tuo percorso</h2><a href="#scuola/mappa">Apri la mappa</a></div>
      <p class="muted" style="margin:0 0 12px">${fatteU} unità su ${totU}</p>
      <div class="lvgrid">${LEVELS.map(l=>{const f=unitaFatte(l,progress),p=Math.round(f/l.u.length*100);return `<a class="lvcard" href="#scuola/mappa"><span class="lv">Livello ${l.n}</span><b>${l.t}</b><span class="muted">${f}/${l.u.length} unità</span><div class="bar"><i style="width:${p}%"></i></div></a>`}).join('')}</div>
     </section>
    </div>
    <div class="dcol">
     <section>
      <div class="rowh"><h2>Quanto tempo hai?</h2><span class="muted" id="tot"></span></div>
      <div class="tempo" role="group" aria-label="Minuti a disposizione">
       ${[10,20,30,45,60].map(m=>`<button type="button" class="tchip" data-m="${m}">${m} min</button>`).join('')}
       <label class="tlib">Altro <input id="tmin" type="number" min="5" max="180" step="5" inputmode="numeric" aria-label="Minuti"> min</label>
      </div>
      <div class="card plan" id="piano"></div>
      <p class="muted" style="margin:10px 0 0;font-size:14px">La sessione si compone da sola in base al tempo, a ciò che devi ripassare e a dove sei arrivato.</p>
     </section>
    </div>
   </div></div>`;
  const b=new Board(app.querySelector('#mini'),{fen:'3r2k1/pp4pp/8/3q4/2B5/1P6/5PPP/6K1 b - - 1 1'});
  b.arrows=[['c4','g8']];b.hl=['d5'];b.render();
  const pianoEl=app.querySelector('#piano'),totEl=app.querySelector('#tot'),inp=app.querySelector('#tmin');
  const mostra=()=>{
    const m=store.get('scuola.minuti',30);
    app.querySelectorAll('.tchip').forEach(c=>{const on=+c.dataset.m===m;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)});
    if(![10,20,30,45,60].includes(m))inp.value=m;else inp.value='';
    const blocchi=componiSessione(m,{lezioneFinita:finita,passo});
    totEl.textContent=`${blocchi.reduce((a,x)=>a+x.min,0)} min in tutto`;
    pianoEl.innerHTML=blocchi.map(x=>`<a href="${x.href}"><span class="ic">${ico(x.icon)}</span><span class="tx"><b>${x.titolo}</b><span>${x.nota}</span></span><span class="muted">${x.min} min</span></a>`).join('');
  };
  app.querySelectorAll('.tchip').forEach(c=>c.onclick=()=>{store.set('scuola.minuti',+c.dataset.m);mostra()});
  inp.onchange=()=>{const v=Math.max(5,Math.min(180,Math.round(+inp.value||0)));if(v){store.set('scuola.minuti',v)}mostra()};
  mostra();
}

/* Compone la sessione in base ai minuti disponibili.
   La Scuola aggiunge la lezione e, con tempo abbondante, la partita; il resto (test d'ingresso, ripasso FSRS,
   puzzle sui temi deboli) lo sceglie l'area Allenamento con proponi(minuti). La partita arriva dall'area Gioca. */
export function componiSessione(minuti,{lezioneFinita=false,passo=0}={}){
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
  if(lezione)blocchi.push({icon:'lezione',min:lezione,titolo:passo>0&&!lezioneFinita?"Riprendi: L'inchiodatura":"Lezione: L'inchiodatura",nota:lezione>=14?'Spiegazione, esempi ed esercizi':'Qualche passo, poi continui domani',href:'#scuola/inchiodatura'});
  blocchi.push(...puzzle);
  if(partita)blocchi.push({icon:'partita',min:partita,titolo:'Partita di allenamento',nota:'Contro Maia, poi analisi guidata',href:'#gioca'});
  if(!blocchi.length)blocchi.push({icon:'puzzle',min:minuti,titolo:'Puzzle su misura',nota:'Scelti sui temi che hai provato meno',href:'#allenamento/allenati'});
  /* i minuti arrotondati dei blocchi devono sommare al tempo indicato: l'ultimo blocco assorbe la differenza */
  const diff=minuti-blocchi.reduce((a,x)=>a+x.min,0);
  if(diff!==0){const u=blocchi[blocchi.length-1];u.min=Math.max(1,u.min+diff)}
  return blocchi;
}

function renderMap(app){
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  const done=progress.done.length, due=Object.values(progress.reviews).filter(r=>r<=Date.now()).length;
  let h=`<p style="margin:0 0 14px"><a class="back" href="#scuola">&larr; Oggi</a></p><section class="hero"><div><div class="eyebrow">Il tuo percorso</div><h1>Dalla prima mossa al gioco da maestro</h1>
   <p class="lead">Sette livelli, ognuno fatto di unità brevi: teoria, esercizi guidati, partite storiche e verifica. Ciò che sbagli torna in ripasso al momento giusto.</p></div>
   <div class="stat"><div><b>${2+done}/${LEVELS.reduce((a,l)=>a+l.u.length,0)}</b><span>unità completate</span></div><div><b>${due}</b><span>ripassi di oggi</span></div></div></section>
   <div class="tracks" aria-label="Filoni">${TRACKS.map((t,i)=>`<span class="chip${i===0?' on':''}">${t}</span>`).join('')}</div>
   <div class="levels">`;
  LEVELS.forEach(l=>{
    h+=`<div class="level${l.n===2?' cur':''}"><div><div class="lv">Livello ${l.n}</div><h3>${l.t}</h3><p>${l.d}</p></div><div class="units">`;
    l.u.forEach(([name,st])=>{
      if(st==='live'){const d=progress.done.includes('inchiodatura');h+=`<a class="unit live" href="#scuola/inchiodatura"><span class="dot"></span>${name}<small>${d?'ripeti':'disponibile'}</small></a>`}
      else if(st===1)h+=`<span class="unit done"><span class="dot"></span>${name}</span>`;
      else h+=`<span class="unit soon" title="In preparazione"><span class="dot"></span>${name}</span>`;
    });
    h+='</div></div>';
  });
  h+=`</div><p class="src" style="margin-top:18px">Prototipo: è disponibile solo l'unità «L'inchiodatura». Le unità verdi sono segnate come completate a titolo d'esempio.</p>`;
  app.innerHTML=h;
}
