/* Motore delle lezioni: esegue i passi di una unità (teoria, riconosci, guidato, partita, verifica, riepilogo).
   Una unità è un oggetto {id, livello, titolo, temi, copertina, passi[]} (vedi lessons/index.js e ARCHITECTURE.md).
   Tipi di passo: theory, click, play, replay, verify, summary. */
import {Chess} from "chess.js";
import {Board} from "../../core/board.js";
import {Sound} from "../../core/sound.js";
import {store} from "../../core/store.js";
import {it} from "../../core/notation.js";
import {img3d} from "../../core/icons.js";
import {seguiEsito} from "../../core/esito.js";
import {rigaChiMuove,scriviChiMuove} from "../../core/chimuove.js";
import {registraUnita} from "../allenamento/api.js";
import {menu as tendina} from '../../core/menu.js';
import {registra as registraVerifica,SOGLIA,capitolo} from "./verifiche.js";
import {TUTTE} from "./curriculum.js";
import {disponibile} from "./lessons/index.js";
import {frecce} from "../../core/frecce.js";
import {Z} from "../../core/scala.js";
const $=s=>document.querySelector(s);
const INIZIO='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
let app=null;
let progress=null;
let U=null; // unità in corso
let X=null; // contesto: {prossima:{id,titolo,num}|null, info:{num,cap,capitolo}}
let L=null; // stato lezione
let STEPS=[];

export function startLesson(el,unit,ctx={}){
  app=el;U=unit;X=ctx;STEPS=unit.passi;progress=store.get("scuola.progress",{done:[],reviews:{}});
  L={i:0,results:{},board:null};
  const primo=STEPS.find(s=>s.fen)||{fen:INIZIO};
  app.innerHTML=`<div class="lhead"><a class="back" href="#scuola">&larr; Scuola</a><div>${U.verifica?`<div class="eyebrow">Verifica · Capitolo ${U.verifica.cap}</div>`:X.info?`<div class="eyebrow">Lezione ${X.info.num} · Capitolo ${X.info.cap}, ${X.info.capitolo}</div>`:''}<h1>${U.titolo}</h1></div></div>
   <div class="lesson sl"><div><div class="boardbox" id="board"></div><div class="underboard"><span id="bmeta"></span></div></div>${rigaChiMuove('id="turn"')}
   <div class="sidecol"><div class="steps" id="steps"></div><div class="stp-mini" id="stpm"></div><div class="panel" id="panel"></div></div></div>`;
  L.board=new Board($('#board'),{fen:primo.fen,onRender:b=>scriviChiMuove($('#turn'),b.game.turn())});
  seguiEsito($('#panel'));
  /* lezione lasciata a metà: si riparte dal passo in cui eri, con gli esiti già ottenuti (non per le verifiche di capitolo né per le lezioni già finite) */
  let da=0;
  if(!U.verifica&&!progress.done.includes(U.id)){
    const n=+store.get('scuola.passo.'+U.id,0);
    if(n>0&&n<STEPS.length-1){da=n;const r=store.get('scuola.ris.'+U.id,null);if(r&&r.results)L.results=r.results;if(r&&r.verify)L.verify=r.verify}
  }
  showStep(da);
}
function stepNav(){
  $('#steps').innerHTML=STEPS.map((s,i)=>`<button class="${i===L.i?'on':(L.results[i]!==undefined?'ok':'')}" data-i="${i}" aria-label="Passo ${i+1}: ${s.title}">${i+1}. ${s.kind}</button>`).join('');
  /* telefono: una barra di avanzamento e un menu a comparsa con tutti i passi */
  const voci=STEPS.map((s,i)=>`<button type="button" class="${i===L.i?'on':''}" data-i="${i}">${i+1}. ${s.kind}${L.results[i]!==undefined?' ✓':''}</button>`).join('');
  $('#stpm').innerHTML=`<div class="stp-bar" aria-hidden="true">${STEPS.map((s,i)=>`<i class="${i===L.i?'on':(L.results[i]!==undefined||i<L.i?'ok':'')}"></i>`).join('')}</div>
    <div class="stp-row"><span class="stp-t">Passo ${L.i+1} di ${STEPS.length} · <b>${STEPS[L.i].kind}</b></span>${tendina('Passi',voci,'dx')}</div>`;
  app.querySelectorAll('#steps button,#stpm .mnu-l button').forEach(b=>b.onclick=()=>showStep(+b.dataset.i));
}
function resetBoard(fen,orient){const b=L.board;b.orient=orient||'w';b.arrows=[];b.hl=[];b.interactive=false;b.onMove=null;b.onClick=null;b.setFen(fen)}
function nextBtn(label){return `<button class="btn pri" id="next">${label||'Avanti'} &rarr;</button>`}
function bindNext(){const n=$('#next');if(n)n.onclick=()=>showStep(L.i+1)}
function showStep(i){
  L.i=i;store.set('scuola.passo.'+U.id,i);if(!U.verifica)store.set('scuola.ris.'+U.id,{results:L.results,verify:L.verify||null});const s=STEPS[i];stepNav();$('#bmeta').textContent='';app.querySelectorAll('.underboard>.frecce').forEach(x=>x.remove());
  const P=$('#panel');const head=`<span class="kind">${s.kind}</span><h2>${s.title}</h2>`;
  if(s.type==='theory'){
    resetBoard(s.fen,s.orient);L.board.arrows=s.arrows||[];L.board.hl=s.hl||[];L.board.render();
    P.innerHTML=head+s.html+`<div class="actions">${i>0?'<button class="btn" id="prev">&larr; Indietro</button>':''}${nextBtn()}</div>`;
    L.results[i]=L.results[i]??true;
    const pv=$('#prev');if(pv)pv.onclick=()=>showStep(i-1);bindNext();
  }
  else if(s.type==='click')clickTask(s,P,head,(first)=>{L.results[i]=first;stepNav()});
  else if(s.type==='play')playTask(s,P,head,(first)=>{L.results[i]=first;stepNav()});
  else if(s.type==='replay')replay(s,P,head);
  else if(s.type==='verify')verify(s,P,head);
  else summary(P,head);
  if(s.type!=='verify')adatta(peggiore(s));
}

/* ---------- Tutto in una schermata su PC ----------
   Il passo si prova con il testo più lungo che può comparire (riscontro, commento della partita, «Avanti»):
   così scacchiera e testo hanno già la misura giusta e non saltano mentre si gioca.
   Prima si stringe un po' la scacchiera (la colonna del testo si allarga), poi si riduce il testo;
   la barra di scorrimento resta solo come ultima risorsa. */
const PC=matchMedia('(min-width:901px)');
function piuLungo(arr){return arr.filter(x=>typeof x==='string').reduce((a,x)=>x.length>a.length?x:a,'')}
function peggiore(s){
  if(!s)return {};
  if(s.type==='click'||s.type==='play')return {fb:piuLungo([s.ok,s.bad,s.hint,...(s.hints||[]),...Object.values(s.errori||{}),...Object.values(s.replies||{})]),nx:true};
  if(s.type==='replay')return {cm:piuLungo([...Object.values(s.note||{}),...(s.comments||[])]),nx:true};
  return {};
}
let ultimoPeggiore={};
function adatta(pg){
  ultimoPeggiore=pg||{};
  const les=app&&app.querySelector('.lesson.sl');if(!les)return;
  const col=les.lastElementChild,P=$('#panel');
  if(!PC.matches){les.style.removeProperty('--bd');les.style.removeProperty('--lk');col.classList.remove('trabocca');return}
  /* contenuto provvisorio del caso peggiore, tolto subito dopo la misura */
  const fb=P.querySelector('#fb'),cm=P.querySelector('#cm'),nx=P.querySelector('#nx');
  const salva={fb:fb&&fb.innerHTML,cm:cm&&cm.textContent,nx:nx&&nx.innerHTML};
  if(fb&&pg.fb&&!fb.textContent.trim())fb.innerHTML=`<div class="fb ok">${pg.fb}</div>`;
  if(cm&&pg.cm&&pg.cm.length>cm.textContent.length)cm.textContent=pg.cm;
  if(nx&&pg.nx&&!nx.innerHTML.trim())nx.innerHTML=nextBtn();
  col.classList.remove('trabocca');
  const top=les.getBoundingClientRect().top+window.scrollY;
  const sotto=les.firstElementChild.lastElementChild.offsetHeight+12; /* riga sotto la scacchiera */
  const H=Math.floor((window.innerHeight-top)/Z()-24); /* px «disegnati» (core/scala.js) */
  const B=Math.max(300,Math.min(640,H-sotto));
  const minB=Math.max(300,Math.round(B*.72));
  const prova=(bd,lk)=>{les.style.setProperty('--bd',bd+'px');les.style.setProperty('--lk',lk);return col.scrollHeight<=H};
  let ok=false;
  for(let n=0;n<14&&!ok;n++){
    const bd=Math.max(minB,B-n*Math.round((B-minB)/8));
    const lk=Math.max(.84,1-Math.max(0,n-2)*.02);
    ok=prova(bd,lk);
  }
  if(!ok){les.style.setProperty('--sh',H+'px');col.classList.add('trabocca')}
  if(fb)fb.innerHTML=salva.fb;if(cm)cm.textContent=salva.cm;if(nx)nx.innerHTML=salva.nx;
}
addEventListener('resize',()=>{if(app&&app.querySelector('.lesson.sl'))adatta(ultimoPeggiore)});
PC.addEventListener('change',()=>{if(app&&app.querySelector('.lesson.sl'))adatta(ultimoPeggiore)});
function clickTask(s,P,head,done,opts){
  opts=opts||{};resetBoard(s.fen,s.orient);let first=true,solved=false;
  const resp=Array.isArray(s.answer)?s.answer:[s.answer];
  P.innerHTML=head+(s.html||`<p>${s.q}</p>`)+`<div id="fb"></div><div class="actions">${opts.inline?'':'<button class="btn" id="hint">Suggerimento</button>'}<span id="nx"></span></div>`;
  const h=$('#hint');if(h)h.onclick=()=>{first=false;$('#fb').innerHTML=`<div class="fb info">${s.hint}</div>`};
  L.board.onClick=sq=>{
    if(solved)return;
    if(resp.includes(sq)){solved=true;L.board.onClick=null;L.board.hl=[sq];L.board.arrows=s.arrowsAfter||[];L.board.render();
      $('#fb').innerHTML=`<div class="fb ok">${s.ok}</div>`;done(first);
      if(!opts.inline){$('#nx').innerHTML=nextBtn();bindNext()}else opts.after(first)}
    else{first=false;L.board.flashSq(sq,'flashbad');$('#fb').innerHTML=`<div class="fb bad">${s.bad||'Non è quello. Riprova.'}</div>`}
  };
  L.board.render();
}
function playTask(s,P,head,done,opts){
  opts=opts||{};resetBoard(s.fen,s.orient);const b=L.board;let k=0,first=true,hintN=0;
  if(s.arrows){b.arrows=s.arrows}
  if(s.hl){b.hl=s.hl}
  P.innerHTML=head+(s.html||`<p>${s.q}</p>`)+`<div id="fb"></div><div class="actions">${opts.inline?'':'<button class="btn" id="hint">Suggerimento</button><button class="btn" id="retry">Ricomincia</button>'}<span id="nx"></span></div>`;
  const fb=(c,t)=>$('#fb').innerHTML=`<div class="fb ${c}">${t}</div>`;
  const userIdx=()=>Math.floor(k/2);
  const h=$('#hint');if(h)h.onclick=()=>{first=false;hintN++;const hs=s.hints||[];const t=hs[userIdx()]||hs[0]||'Guarda bene la posizione: quali pezzi sono attaccati o indifesi?';
    if(hintN>=2&&k===0&&s.hintSq){b.hl=[s.hintSq];b.render()}fb('info',t)};
  const r=$('#retry');if(r)r.onclick=()=>playTask(s,P,head,done,opts);
  b.interactive=true;b.render();
  b.onMove=(from,to,mv)=>{
    const exp=s.line[k];const uci=from+to;
    const alt=(s.alternative&&k===0)?s.alternative:[];/* mosse equivalenti accettate alla prima mossa */
    const pezzoOk=exp.length<5||!mv||!mv.promotion||mv.promotion===exp[4];/* promozione: conta anche il pezzo scelto */
    /* ogni matto vale, anche se diverso da quello previsto (come nei puzzle di Allenati) */
    const prova=new Chess(b.game.fen());const pm=prova.move({from,to,promotion:(mv&&mv.promotion)||'q'});const matto=!!pm&&prova.in_checkmate();
    if((uci===exp.slice(0,4)&&pezzoOk)||alt.includes(uci)||matto){
      b.hl=[];b.arrows=[];b.play(exp.slice(0,4)===uci&&pezzoOk?exp:uci+(mv&&mv.promotion||''));k=matto?s.line.length:k+1;
      if(k>=s.line.length){b.interactive=false;b.render();fb('ok',s.ok);done(first);
        if(opts.inline)opts.after(first);else{$('#nx').innerHTML=nextBtn();bindNext()}return}
      fb('ok','Bene, continua…');b.interactive=false;b.render();
      setTimeout(()=>{const rep=s.line[k];const m=b.play(rep);k++;
        fb('info',(s.replies&&s.replies[rep])||('Il '+(m.color==='w'?'Bianco':'Nero')+' risponde '+it(m.san)+'. Tocca a te.'));
        if(k>=s.line.length){b.interactive=false;b.render();fb('ok',s.ok);done(first);
          if(opts.inline)opts.after(first);else{$('#nx').innerHTML=nextBtn();bindNext()}return}
        b.interactive=true;b.render()},650);
    }else{
      first=false;const tmp=new Chess(b.game.fen());const m=tmp.move({from,to,promotion:'q'});
      b.flashSq(to,'flashbad');fb('bad',(opts.inline&&s.bad)||(s.errori&&s.errori[uci])||`${m?it(m.san):'Questa mossa'} non è la migliore qui. Riprova, oppure chiedi un suggerimento.`);
    }
  };
}
function replay(s,P,head){
  const inizio=s.start||INIZIO;
  resetBoard(inizio,s.orient);
  const g=new Chess(inizio);const sans=s.moves.map(m=>g.move(m));const fens=[inizio];const gg=new Chess(inizio);sans.forEach(m=>{gg.move(m.san);fens.push(gg.fen())});
  const note=s.note||{};const segni=s.segni||{};const marks=s.marks||{};
  const testo=n=>note[n]??(s.comments?s.comments[n-1]:'')??'';
  let pos=0;
  P.innerHTML=head+(s.meta?`<p class="src">${s.meta}</p>`:'')+s.html+`<div class="moves" id="mv"></div><div class="comment" id="cm"></div>
   <div class="actions" id="nx"></div>`;
  /* frecce sotto la scacchiera, come in tutte le altre scacchiere dell'app (src/core/frecce.js) */
  $('#bmeta').parentElement.insertAdjacentHTML('afterbegin',frecce({attr:{ini:'id="first"',ind:'id="bk"',av:'id="fw"',fine:'id="last"'}}));
  $('#bmeta').textContent=s.etichetta||'';
  const off=sans.length>0?(new Chess(inizio).turn()==='b'?1:0):0;
  function draw(){
    const b=L.board;b.game=new Chess(fens[pos]);b.last=pos?[sans[pos-1].from,sans[pos-1].to]:null;
    const mk=marks[pos]||{};b.arrows=mk.arrows||[];b.hl=mk.hl||[];b.render();
    let h='';sans.forEach((m,i)=>{const num=Math.floor((i+off)/2)+1;
      if(i===0&&off===1)h+=`<span class="n">${num}…</span>`;else if((i+off)%2===0)h+=`<span class="n">${num}.</span>`;
      h+=`<button class="${i+1===pos?'on':''}" data-p="${i+1}">${it(m.san)}${segni[i+1]||''}</button>`});
    $('#mv').innerHTML=h;$('#mv').querySelectorAll('button').forEach(x=>x.onclick=()=>{pos=+x.dataset.p;draw()});
    $('#cm').textContent=pos?testo(pos):'Premi la freccia → sotto la scacchiera per seguire la partita.';
    $('#fw').disabled=$('#last').disabled=pos>=sans.length;$('#bk').disabled=$('#first').disabled=pos===0;
    if(pos>=sans.length&&!$('#next')){L.results[L.i]=true;stepNav();$('#nx').innerHTML=nextBtn(s.avanti||'Avanti');bindNext()}
  }
  $('#first').onclick=()=>{pos=0;draw()};$('#bk').onclick=()=>{pos=Math.max(0,pos-1);draw()};
  $('#fw').onclick=()=>{if(pos<sans.length){pos++;Sound.play(sans[pos-1].captured?'capture':'move')}draw()};$('#last').onclick=()=>{pos=sans.length;draw()};
  draw();
}
function verify(s,P,head){
  let j=0;const res=[];
  function bar(){return `<div class="vprog">${s.items.map((_,x)=>`<span class="${x<res.length?(res[x]?'ok':'bad'):(x===j?'cur':'')}"></span>`).join('')}</div>`}
  function after(first){res.push(first);setTimeout(()=>{const a=$('#nx');a.innerHTML=j<s.items.length-1?`<button class="btn pri" id="vn">${U.verifica?'Esercizio successivo':'Domanda successiva'} &rarr;</button>`:nextBtn('Vedi il risultato');
    if(j<s.items.length-1)$('#vn').onclick=()=>{j++;run()};else{L.results[L.i]=res.every(Boolean);L.verify=res;stepNav();bindNext()}},0)}
  function run(){
    const it_=s.items[j];const hd=head+bar()+`<p class="src">${U.verifica?'Esercizio':'Domanda'} ${j+1} di ${s.items.length}. Nessun suggerimento: conta il primo tentativo.</p>`;
    if(it_.type==='click')clickTask(it_,P,hd,()=>{},{inline:true,after});
    else if(it_.type==='play'){playTask(it_,P,hd,()=>{},{inline:true,after});if(U.verifica)soluzione(it_)}
    else{
      if(it_.fen){resetBoard(it_.fen,it_.orient);L.board.render()}/* domanda a scelta su una posizione */
      P.innerHTML=hd+`<p><b>${it_.q}</b></p><div class="mc">${it_.opts.map((o,x)=>`<button data-x="${x}">${o}</button>`).join('')}</div><div id="fb"></div><div class="actions"><span id="nx"></span></div>`;
      let answered=false;
      P.querySelectorAll('.mc button').forEach(btn=>btn.onclick=()=>{if(answered)return;answered=true;const x=+btn.dataset.x;const ok=x===it_.answer;
        btn.classList.add(ok?'right':'wrong');if(!ok)P.querySelector(`.mc button[data-x="${it_.answer}"]`).classList.add('right');
        $('#fb').innerHTML=`<div class="fb ${ok?'ok':'bad'}">${ok?it_.ok:it_.bad}</div>`;after(ok)});
    }
    adatta(it_.type==='click'||it_.type==='play'?{...peggiore(it_),nx:true}:{fb:piuLungo([it_.ok,it_.bad]),nx:true});
  }
  /* verifica di capitolo: chi non trova la mossa può vedere la soluzione spiegata (l'esercizio conta come sbagliato) */
  function soluzione(it_){
    const nx=$('#nx');if(!nx)return;nx.innerHTML='<button class="btn" id="sol">Mostrami la soluzione</button>';
    $('#sol').onclick=()=>{nx.innerHTML='';resetBoard(it_.fen,it_.orient);const b=L.board;b.render();let k=0;
      const passo=()=>{if(k<it_.line.length){b.play(it_.line[k++]);b.render();setTimeout(passo,700);return}
        $('#fb').innerHTML=`<div class="fb info">${it_.ok.replace(/^Giusto: /,'Soluzione: ')}</div>`;after(false)};
      setTimeout(passo,300)};
  }
  run();
}
function summary(P,head){
  if(U.verifica)return riepilogoVerifica(P,head);
  const idx=STEPS.map((s,i)=>[s,i]).filter(([s])=>s.type==='click'||s.type==='play');
  const practice=idx.map(([,i])=>L.results[i]);const pOk=practice.filter(Boolean).length;
  const ver=STEPS.find(s=>s.type==='verify');
  const v=L.verify||[];const vOk=v.filter(Boolean).length;
  const mastery=Math.round(((practice.length?pOk/practice.length:1)*.4+(v.length?vOk/v.length:0)*.6)*100);
  /* il ripasso dilazionato (FSRS) lo gestisce l'area Allenamento: registra l'esito e restituisce la prossima scadenza */
  let scad;try{scad=registraUnita(U.id,U.temi||[],mastery/100)}catch(e){scad=Date.now()+(mastery>=90?4:mastery>=60?2:1)*864e5}
  const days=Math.max(1,Math.round((scad-Date.now())/864e5));
  if(!progress.done.includes(U.id))progress.done.push(U.id);
  progress.reviews[U.id]=scad;store.set('scuola.progress',progress);
  const c=U.copertina||{};resetBoard(c.fen||INIZIO,c.orient);L.board.arrows=c.arrows||[];L.board.hl=c.hl||[];L.board.render();
  const weak=[];
  idx.forEach(([s,i])=>{if(L.results[i]===false&&s.skill&&!weak.includes(s.skill))weak.push(s.skill)});
  if(ver)ver.items.forEach((q,x)=>{if(v[x]===false&&q.skill&&!weak.includes(q.skill))weak.push(q.skill)});
  const tema=(U.temi||[])[0];
  P.innerHTML=head+`<div class="done">${img3d('trofeo','i3d md')}<p>Hai completato la lezione «${U.titolo}».</p></div>
   <div class="summary"><div><b>${mastery}%</b><span>padronanza stimata</span></div><div><b>${pOk}/${practice.length}</b><span>esercizi al primo colpo</span></div><div><b>${vOk}/${ver?ver.items.length:0}</b><span>verifica</span></div></div>
   <div class="callout"><b>Prossimo ripasso tra ${days} ${days===1?'giorno':'giorni'}.</b> ${weak.length?'Da rinforzare: '+weak.join('; ')+'. Il ripasso partirà da qui.':'Nessun punto debole emerso: il ripasso sarà breve.'}</div>
   <div class="actions">${X.prossima?`<a class="btn pri" href="#scuola/${X.prossima.id}" style="text-decoration:none">Lezione ${X.prossima.num}: ${X.prossima.titolo}</a>`:`<a class="btn pri" href="#scuola" style="text-decoration:none">Torna alla Scuola</a>`}
    ${tema?`<a class="btn" href="#allenamento/tema/${tema}" style="text-decoration:none">Puzzle su questo tema</a>`:''}
    <button class="btn" id="again">Ripeti la lezione</button></div>`;
  $('#again').onclick=()=>startLesson(app,U,X);
}

/* Riepilogo della verifica di capitolo: esito, capitolo successivo e lezioni da rivedere (tornano nel ripasso). */
function riepilogoVerifica(P,head){
  const ver=STEPS.find(s=>s.type==='verify'),v=L.verify||[],su=ver.items.length,punti=v.filter(Boolean).length;
  const n=U.verifica.cap;
  if(L.esitoVerifica===undefined)L.esitoVerifica=registraVerifica(n,punti,su);
  const ok=L.esitoVerifica;
  const sbagliate={};
  ver.items.forEach((q,i)=>{if(v[i]===false)(sbagliate[q._lez]=sbagliate[q._lez]||[]).push(q)});
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  const rivedere=Object.keys(sbagliate).map(id=>{
    const info=TUTTE.find(x=>x.id===id);
    if(L.ripasso)return {id,nome:U.verifica.lezioni[id].nome,num:info&&info.num,skill:[...new Set(sbagliate[id].map(q=>q.skill).filter(Boolean))]};
    const tot=ver.items.filter(q=>q._lez===id).length,giuste=tot-sbagliate[id].length;
    let scad;try{scad=registraUnita(id,U.verifica.lezioni[id].temi,giuste/tot)}catch(e){scad=Date.now()+864e5}
    progress.reviews[id]=Math.min(scad,progress.reviews[id]||scad);
    return {id,nome:U.verifica.lezioni[id].nome,num:info&&info.num,skill:[...new Set(sbagliate[id].map(q=>q.skill).filter(Boolean))]};
  });
  L.ripasso=true;store.set('scuola.progress',progress);
  const prossimo=capitolo(n+1),primaLez=prossimo&&prossimo.u.find(([,id])=>disponibile(id));
  const c=U.copertina||{};resetBoard(c.fen||INIZIO,c.orient);L.board.arrows=[];L.board.hl=[];L.board.render();
  P.innerHTML=head+`<div class="done">${img3d('trofeo','i3d md')}<p>${ok?'Verifica superata!':'Non ci siamo ancora.'}</p></div>
   <div class="summary"><div><b>${punti}/${su}</b><span>risposte giuste al primo colpo</span></div><div><b>${Math.ceil(su*SOGLIA)}</b><span>per superarla</span></div></div>
   <div class="callout">${ok?(prossimo?`<b>Prossimo: capitolo ${prossimo.n}, ${prossimo.t}.</b>`:'<b>Hai superato anche l\'ultima verifica.</b>'):'<b>Per superarla servono almeno '+Math.ceil(su*SOGLIA)+' risposte giuste.</b> Gli esercizi cambiano a ogni tentativo.'}
    ${rivedere.length?`<br>Da rivedere (tornano nel ripasso): ${rivedere.map(r=>`<a href="#scuola/${r.id}">${r.num?'Lezione '+r.num+', ':''}${r.nome}</a>${r.skill.length?' ('+r.skill.join('; ')+')':''}`).join(' · ')}.`:'<br>Nessun errore: ottimo lavoro.'}</div>
   <div class="actions">${ok&&primaLez?`<a class="btn pri" href="#scuola/${primaLez[1]}" style="text-decoration:none">Inizia il capitolo ${prossimo.n}</a>`:`<a class="btn pri" href="#scuola" style="text-decoration:none">Torna alla Scuola</a>`}
    <button class="btn" id="again">${ok?'Rifai la verifica':'Riprova'}</button></div>`;
  $('#again').onclick=()=>X.rifai&&X.rifai();
}
