/* Area «Scuola»: il percorso guidato. #scuola = i capitoli in ordine con le lezioni numerate; #scuola/<unita> = lezione a 10 passi.
   Cosa fare oggi (lezione da riprendere, piano per il tempo disponibile) sta nella pagina Oggi (area home). */
import {LUCCHETTO} from "../../core/icons.js";
import {store} from "../../core/store.js";
import {CAPITOLI,TUTTE} from "./curriculum.js";
import {disponibile,carica} from "./lessons/index.js";
import {startLesson} from "./lesson.js";
import {proponi} from "../allenamento/api.js";
import {partitaDaRivedere} from "../gioca/api.js";
import {sbloccato,superata,haVerifica,completo,verificaPronta,leggi as leggiVerifiche,componi,capitolo,SOGLIA,QUESTE} from "./verifiche.js";
export {verificaPronta};

export function mount(el,ctx){
  const mv=/^verifica-(\d+)$/.exec(ctx.sub||"");
  if(mv){apriVerifica(el,+mv[1]);return}
  const info=TUTTE.find(x=>x.id===ctx.sub);
  if(info&&disponibile(info.id)){apriLezione(el,info);return}
  renderMap(el);
}
async function apriLezione(el,info){
  const unit=await carica(info.id);
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  const prossima=prossimaUnita(progress,info.id);
  startLesson(el,unit,{prossima,info});
}
async function apriVerifica(el,n){
  const c=capitolo(n),progress=store.get("scuola.progress",{done:[],reviews:{}});
  if(!c||!haVerifica(c)||!sbloccato(c,progress)){location.hash="#scuola";return}
  el.innerHTML='<p class="muted carica" style="padding:24px">Preparo la verifica…</p>';
  const unit=await componi(n);
  if(!unit||!el.isConnected)return;
  startLesson(el,unit,{prossima:null,rifai:()=>apriVerifica(el,n)});
}
/* prima unità disponibile non ancora completata, nell'ordine del percorso (saltando `salta`) */
export function prossimaUnita(progress,salta){
  const u=TUTTE.find(x=>x.id!==salta&&disponibile(x.id)&&!progress.done.includes(x.id)&&sbloccato(capitolo(x.cap),progress));
  return u?{id:u.id,titolo:u.nome,num:u.num,cap:u.cap,capitolo:u.capitolo}:null;
}
export function unmount(){}

/* Compone la sessione in base ai minuti disponibili.
   La Scuola aggiunge la lezione e, con tempo abbondante, la partita; il resto (test d'ingresso, ripasso FSRS,
   puzzle sui temi deboli) lo sceglie l'area Allenamento con proponi(minuti). La partita arriva dall'area Gioca. */
const haDaRivedere=()=>{try{return !!partitaDaRivedere()}catch(e){return false}};
export function componiSessione(minuti,{lezioneFinita=false,passo=0,unita={id:'inchiodatura',nome:"L'inchiodatura"}}={}){
  const arr=n=>Math.max(1,Math.round(n));
  const lezione=lezioneFinita||minuti<8?0:Math.min(20,Math.max(6,arr(minuti*0.4)));
  const partita=minuti>=40?15:0;
  const resto=minuti-lezione-partita-(minuti>=15&&haDaRivedere()?5:0);
  let allena=[];
  try{allena=resto>=5?proponi(resto):[]}catch(e){allena=[]}
  const ICONA={ingresso:'puzzle',ripasso:'ripasso',puzzle:'puzzle',errori:'puzzle'};
  const out=allena.map(x=>({icon:ICONA[x.tipo]||'puzzle',min:x.min,titolo:x.titolo,nota:x.nota,href:x.href,tipo:x.tipo}));
  const prima=x=>x.tipo==='ingresso'||x.tipo==='ripasso'||x.tipo==='errori';
  const ripassi=out.filter(prima);
  const puzzle=out.filter(x=>!prima(x));
  const blocchi=[];
  /* una partita giocata e non ancora rivista: guardarla a mente fresca vale più di qualsiasi esercizio */
  let daRivedere=null;try{daRivedere=minuti>=15?partitaDaRivedere():null}catch(e){daRivedere=null}
  if(daRivedere){const avv=daRivedere.mio==='b'?daRivedere.bianco:daRivedere.nero;blocchi.push({icon:'partita',min:5,titolo:'Rivedi la tua ultima partita',nota:`Contro ${avv}: Stockfish trova gli errori e i momenti chiave`,href:'#revisione/partita/'+encodeURIComponent(daRivedere.id),tipo:'rivedi'})}
  blocchi.push(...ripassi);
  if(lezione)blocchi.push({icon:'lezione',min:lezione,titolo:(passo>0&&!lezioneFinita?'Riprendi: ':'Lezione: ')+unita.nome,nota:lezione>=14?'Spiegazione, esempi ed esercizi':'Qualche passo, poi continui domani',href:'#scuola/'+unita.id});
  blocchi.push(...puzzle);
  if(partita)blocchi.push({icon:'partita',min:partita,titolo:'Partita di allenamento',nota:'Contro Maia, poi analisi guidata',href:'#gioca'});
  if(!blocchi.length)blocchi.push({icon:'puzzle',min:minuti,titolo:'Puzzle su misura',nota:'Scelti sui temi che hai provato meno',href:'#allenamento/allenati'});
  /* i minuti arrotondati dei blocchi devono sommare al tempo indicato: l'ultimo blocco assorbe la differenza */
  const diff=minuti-blocchi.reduce((a,x)=>a+x.min,0);
  if(diff!==0){const u=blocchi[blocchi.length-1];u.min=Math.max(1,u.min+diff)}
  return blocchi;
}

const STATO="scuola.aperti",PC=matchMedia('(min-width:901px)');
const FRECCIA=`<svg class="pc-fr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
const MINUTI=[10,15,20,30,45,60,90,120];
const vociTempo=m=>(MINUTI.includes(m)?MINUTI:[...MINUTI,m].sort((a,b)=>a-b)).map(x=>({v:String(x),nome:x+' minuti'}));

function renderMap(app){
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  const fatta=id=>progress.done.includes(id);
  const tot=TUTTE.length,done=TUTTE.filter(x=>fatta(x.id)).length;
  const due=Object.values(progress.reviews).filter(r=>r<=Date.now()).length;
  const prossima=prossimaUnita(progress),passo=prossima?store.get("scuola.passo."+prossima.id,0):0;
  const num=Object.fromEntries(TUTTE.map(x=>[x.id,x.num]));
  /* una riga per lezione: numero, titolo e stato. Solo la prossima è piena di colore. */
  const riga=([nome,id],bloccato)=>{
    if(bloccato)return `<li class="lz soon" title="Supera la verifica del capitolo precedente"><span class="lz-n">${LUCCHETTO}</span><span class="lz-t">${nome}</span></li>`;
    if(!disponibile(id))return `<li class="lz soon" title="In preparazione"><span class="lz-n">${num[id]}</span><span class="lz-t">${nome}</span><small>presto</small></li>`;
    const d=fatta(id),nx=prossima&&id===prossima.id;
    return `<li><a class="lz${d?' done':nx?' next':''}" href="#scuola/${id}"><span class="lz-n">${d?'✓':num[id]}</span><span class="lz-t">${nome}</span><small>${d?'ripeti':nx?(passo>0?'riprendi':'prossima'):''}</small></a></li>`;
  };
  /* Ogni capitolo è un tratto di percorso: tappe tonde a zig-zag collegate da una linea, nel colore del capitolo.
     Fatte = piene con ✓, la prossima = grande e pulsante, chiuse = grigie con il lucchetto. */
  const ZIG=[50,74,50,26],ALTO=78;
  const COLORI=["#427332","#18528d","#86611f","#a84c36","#7a4f86","#2b7270","#a05323"];/* scuri abbastanza per il testo bianco e per i numeri sul tasto chiaro (contrasto AA) */
  const tappa=([nome,id],i,bl,col)=>{
    const x=ZIG[i%ZIG.length],dx=x>55?' dx':'';
    const st=bl?'chiusa':!disponibile(id)?'presto':fatta(id)?'fatta':prossima&&id===prossima.id?'next':'aperta';
    const cerchio=st==='chiusa'?LUCCHETTO:st==='fatta'?'✓':num[id];
    const nota=st==='presto'?'<small>presto</small>':st==='next'?`<small>${passo>0?'riprendi':'tocca a te'}</small>`:'';
    const dentro=`<span class="nd-c">${cerchio}</span><span class="nd-t"><b>${nome}</b>${nota}</span>`;
    const tag=st==='chiusa'||st==='presto'?`<span class="nd ${st}" title="${st==='chiusa'?'Supera la verifica del capitolo precedente':'In preparazione'}">${dentro}</span>`
      :`<a class="nd ${st}" href="#scuola/${id}">${dentro}</a>`;
    return `<li class="${dx}" style="--x:${x}">${tag}</li>`;
  };
  const linea=(n,ok)=>{
    const pt=i=>`${ZIG[i%ZIG.length]},${i*ALTO+ALTO/2}`,tutti=[...Array(n).keys()].map(pt).join(' ');
    const fatti=ok>0?[...Array(Math.min(ok+1,n)).keys()].map(pt).join(' '):'';
    return `<svg class="pt-l" viewBox="0 0 100 ${n*ALTO}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${tutti}" class="pl-tutta"/>${fatti?`<polyline points="${fatti}" class="pl-fatta"/>`:''}</svg>`;
  };
  const capitolo=c=>{
    const ok=c.u.filter(([,id])=>fatta(id)).length,cur=prossima&&prossima.cap===c.n,tutto=ok===c.u.length;
    const bl=!sbloccato(c,progress),vs=leggiVerifiche()[c.n],succ=CAPITOLI.find(x=>x.n===c.n+1);
    const prec=CAPITOLI.find(x=>x.n===c.n-1),col=COLORI[(c.n-1)%COLORI.length];
    /* tappe fatte di fila dall'inizio: la linea piena arriva fin lì */
    let fila=0;while(fila<c.u.length&&fatta(c.u[fila][1]))fila++;
    const verifica=!haVerifica(c)?'':bl?`<p class="vf muted">Si sblocca superando la <a href="#scuola/verifica-${prec.n}">verifica del capitolo ${prec.n}</a>.</p>`
      :`<div class="vf${vs&&vs.ok?' ok':completo(c,progress)&&!vs?' pronta':''}"><span><b>Verifica del capitolo</b><small>${QUESTE} domande dalle lezioni, da ${Math.ceil(QUESTE*SOGLIA)} giuste${succ?` per sbloccare il capitolo ${succ.n}`:' per completare il percorso'}${vs?` · ${vs.ok?'superata':'ultimo tentativo'} ${vs.punti}/${vs.su}`:''}</small></span>
      <a class="btn${completo(c,progress)&&!(vs&&vs.ok)?' pri':''}" href="#scuola/verifica-${c.n}">${vs&&vs.ok?'Rifai':vs?'Riprova':'Fai la verifica'}</a></div>`;
    const ap=aperto(c.n,c.n===qui);
    return `<section class="tp${cur?' cur':''}${tutto?' fatto':''}${bl?' bloccato':''}${ap?'':' chiuso'}" style="--pc:${col}" id="cap-${c.n}">
      <header class="pc-h" data-ap="${c.n}" aria-expanded="${ap}"><span class="pc-n">${bl?LUCCHETTO:tutto?'✓':c.n}</span><span class="pc-tt"><small>Capitolo ${c.n}</small><h3>${c.t}</h3><p>${c.d}</p></span><b class="pc-c">${ok}/${c.u.length}</b>${FRECCIA}</header>
      <div class="sc-pt">${linea(c.u.length,fila)}<ol>${c.u.map((u,i)=>tappa(u,i,bl,col)).join('')}</ol></div>${verifica}</section>`;
  };
  /* Su PC la pagina è compatta: aperto solo il capitolo in corso; fatti e sbloccati chiusi in una riga,
     quelli ancora bloccati raccolti in un'unica tendina. Le scelte di chi apre e chiude restano salvate. */
  const qui=prossima?prossima.cap:verificaPronta(progress)?verificaPronta(progress).cap:0;
  const salvati=store.get(STATO,{}),aperto=(k,d)=>k in salvati?!!salvati[k]:d;
  const chiusi=CAPITOLI.filter(c=>!sbloccato(c,progress));
  const gruppo=()=>{
    const a=chiusi[0].n,z=chiusi[chiusi.length-1].n,lez=chiusi.reduce((t,c)=>t+c.u.length,0),ap=aperto('bloccati',false);
    return `<div class="tp-gr${ap?'':' chiuso'}"><header class="tp-gh" data-ap="bloccati" aria-expanded="${ap}"><span class="pc-n">${LUCCHETTO}</span><span class="pc-tt"><small>${a===z?'Capitolo '+a:`Capitoli ${a}–${z}`}</small><h3>Da sbloccare</h3></span><b class="pc-c">${lez} lezioni</b>${FRECCIA}</header>
      <div class="tp-gl">${chiusi.map(capitolo).join('')}</div></div>`;
  };
  app.innerHTML=`<section class="sc-top"><h1>Scuola</h1>
    <div class="sc-avanz"><span class="cap-bar"><i style="width:${done/tot*100}%"></i></span><span><b>${done}/${tot}</b> lezioni${due?` · <a href="#allenamento/ripasso">${due} ripass${due===1?'o':'i'} oggi</a>`:''}</span></div></section>
   ${prossima?`<a class="sc-next" href="#scuola/${prossima.id}"><span class="sc-k">${passo>0?'Riprendi':'Prossima lezione'} · Capitolo ${prossima.cap}, ${prossima.capitolo}</span>
     <span class="sc-tt"><span class="lz-n">${prossima.num}</span><b>${prossima.titolo}</b></span><span class="btn pri big">${passo>0?'Riprendi':'Inizia'} &rarr;</span></a>`
    :verificaPronta(progress)?(v=>`<a class="sc-next" href="#scuola/${v.id}"><span class="sc-k">Capitolo ${v.cap}, ${v.capitolo}</span>
     <span class="sc-tt"><b>${v.titolo}</b></span><span class="btn pri big">Inizia &rarr;</span></a>`)(verificaPronta(progress))
    :`<div class="sc-next fine"><b>Hai completato tutte le lezioni.</b></div>`}
   <div class="caps percorso">${CAPITOLI.filter(c=>sbloccato(c,progress)).map(capitolo).join('')}${chiusi.length?gruppo():''}</div>`;
  /* su PC i capitoli si aprono e chiudono toccando la testata; sul telefono restano sempre aperti */
  app.querySelectorAll('[data-ap]').forEach(h=>{
    h.tabIndex=0;h.setAttribute('role','button');
    const gira=()=>{if(!PC.matches)return;const box=h.parentElement,ap=box.classList.toggle('chiuso')===false;
      h.setAttribute('aria-expanded',ap);const st=store.get(STATO,{});st[h.dataset.ap]=ap;store.set(STATO,st)};
    h.onclick=gira;h.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();gira()}};
  });
  /* si apre sul punto del percorso dove sei arrivato */
  const inCorso=app.querySelector('.nd.next');
  if(inCorso&&done>0&&!PC.matches)requestAnimationFrame(()=>inCorso.scrollIntoView({block:'center'}));
}
