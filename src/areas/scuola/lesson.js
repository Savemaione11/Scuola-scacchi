/* Motore delle lezioni: esegue i passi di una unità (teoria, riconosci, guidato, partita, verifica, riepilogo). */
import {Chess} from "chess.js";
import {Board} from "../../core/board.js";
import {Sound} from "../../core/sound.js";
import {store} from "../../core/store.js";
import {it} from "../../core/notation.js";
import {STEPS} from "./lessons/inchiodatura.js";
import {img3d} from "../../core/icons.js";
import {registraUnita} from "../allenamento/api.js";
const $=s=>document.querySelector(s);
let app=null;
let progress=null;
let L=null; // stato lezione
const RUY='r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4';

export function startLesson(el){
  app=el;progress=store.get("scuola.progress",{done:[],reviews:{}});
  L={i:0,results:{},board:null};
  app.innerHTML=`<div class="lhead"><a class="back" href="#scuola/mappa">&larr; Percorso</a><div><div class="eyebrow">Livello 2 · Fondamenti tattici</div><h1>L'inchiodatura</h1></div></div>
   <div class="lesson"><div><div class="boardbox" id="board"></div><div class="underboard"><span class="turn" id="turn"></span><span id="bmeta"></span><button class="btn" id="snd" aria-pressed="${Sound.on}" style="padding:4px 10px;font-size:13px">${Sound.on?'Suoni attivi':'Suoni spenti'}</button></div></div>
   <div class="sidecol"><div class="steps" id="steps"></div><div class="panel" id="panel"></div></div></div>`;
  L.board=new Board($('#board'),{fen:RUY,onRender:b=>{const t=b.game.turn();$('#turn').innerHTML=`<i style="background:${t==='w'?'#fbfaf6':'#1b1d1c'}"></i>Muove il ${t==='w'?'Bianco':'Nero'}`}});
  $('#snd').onclick=e=>{Sound.on=!Sound.on;store.set('scuola.suoni',Sound.on);e.target.textContent=Sound.on?'Suoni attivi':'Suoni spenti';e.target.setAttribute('aria-pressed',Sound.on);if(Sound.on)Sound.play('move')};
  showStep(0);
}
function stepNav(){
  $('#steps').innerHTML=STEPS.map((s,i)=>`<button class="${i===L.i?'on':(L.results[i]!==undefined?'ok':'')}" data-i="${i}" aria-label="Passo ${i+1}: ${s.title}">${i+1}. ${s.kind}</button>`).join('');
  $('#steps').querySelectorAll('button').forEach(b=>b.onclick=()=>showStep(+b.dataset.i));
}
function resetBoard(fen,orient){const b=L.board;b.orient=orient||'w';b.arrows=[];b.hl=[];b.interactive=false;b.onMove=null;b.onClick=null;b.setFen(fen)}
function nextBtn(label){return `<button class="btn pri" id="next">${label||'Avanti'} &rarr;</button>`}
function bindNext(){const n=$('#next');if(n)n.onclick=()=>showStep(L.i+1)}
function showStep(i){
  L.i=i;store.set('scuola.passo.inchiodatura',i);const s=STEPS[i];stepNav();$('#bmeta').textContent='';
  const P=$('#panel');const head=`<span class="kind">${s.kind}</span><h2>${s.title}</h2>`;
  if(s.type==='theory'){
    resetBoard(s.fen);L.board.arrows=s.arrows;L.board.hl=s.hl;L.board.render();
    P.innerHTML=head+s.html+`<div class="actions">${i>0?'<button class="btn" id="prev">&larr; Indietro</button>':''}${nextBtn()}</div>`;
    L.results[i]=L.results[i]??true;
    const pv=$('#prev');if(pv)pv.onclick=()=>showStep(i-1);bindNext();
  }
  else if(s.type==='click')clickTask(s,P,head,(first)=>{L.results[i]=first;stepNav()});
  else if(s.type==='play')playTask(s,P,head,(first)=>{L.results[i]=first;stepNav()});
  else if(s.type==='replay')replay(s,P,head);
  else if(s.type==='verify')verify(s,P,head);
  else summary(P,head);
}
function clickTask(s,P,head,done,opts){
  opts=opts||{};resetBoard(s.fen);let first=true,solved=false;
  P.innerHTML=head+(s.html||`<p>${s.q}</p>`)+`<div id="fb"></div><div class="actions">${opts.inline?'':'<button class="btn" id="hint">Suggerimento</button>'}<span id="nx"></span></div>`;
  const h=$('#hint');if(h)h.onclick=()=>{first=false;$('#fb').innerHTML=`<div class="fb info">${s.hint}</div>`};
  L.board.onClick=sq=>{
    if(solved)return;
    if(sq===s.answer){solved=true;L.board.onClick=null;L.board.hl=[sq];L.board.arrows=s.arrowsAfter||[];L.board.render();
      $('#fb').innerHTML=`<div class="fb ok">${s.ok}</div>`;done(first);
      if(!opts.inline){$('#nx').innerHTML=nextBtn();bindNext()}else opts.after(first)}
    else{first=false;L.board.flashSq(sq,'flashbad');$('#fb').innerHTML=`<div class="fb bad">${s.bad||'Non è quello. Riprova.'}</div>`}
  };
  L.board.render();
}
function playTask(s,P,head,done,opts){
  opts=opts||{};resetBoard(s.fen,s.orient);const b=L.board;let k=0,first=true,hintN=0;
  P.innerHTML=head+(s.html||`<p>${s.q}</p>`)+`<div id="fb"></div><div class="actions">${opts.inline?'':'<button class="btn" id="hint">Suggerimento</button><button class="btn" id="retry">Ricomincia</button>'}<span id="nx"></span></div>`;
  const fb=(c,t)=>$('#fb').innerHTML=`<div class="fb ${c}">${t}</div>`;
  const userIdx=()=>Math.floor(k/2);
  const h=$('#hint');if(h)h.onclick=()=>{first=false;hintN++;const hs=s.hints||[];const t=hs[userIdx()]||hs[0];
    if(hintN>=2&&k===0&&s.hintSq){b.hl=[s.hintSq];b.render()}fb('info',t)};
  const r=$('#retry');if(r)r.onclick=()=>playTask(s,P,head,done,opts);
  b.interactive=true;b.render();
  b.onMove=(from,to,mv)=>{
    const exp=s.line[k];const uci=from+to;
    if(uci===exp.slice(0,4)){
      b.hl=[];b.play(exp);k++;
      if(k>=s.line.length){b.interactive=false;b.render();fb('ok',s.ok);done(first);
        if(opts.inline)opts.after(first);else{$('#nx').innerHTML=nextBtn();bindNext()}return}
      fb('ok','Bene, continua…');b.interactive=false;b.render();
      setTimeout(()=>{const rep=s.line[k];const m=b.play(rep);k++;
        fb('info',(s.replies&&s.replies[rep])||('Il '+(m.color==='w'?'Bianco':'Nero')+' risponde '+it(m.san)+'. Tocca a te.'));
        b.interactive=true;b.render()},650);
    }else{
      first=false;const tmp=new Chess(b.game.fen());const m=tmp.move({from,to,promotion:'q'});
      b.flashSq(to,'flashbad');fb('bad',(opts.inline&&s.bad)||`${m?it(m.san):'Questa mossa'} non è la migliore qui. Riprova, oppure chiedi un suggerimento.`);
    }
  };
}
function replay(s,P,head){
  resetBoard('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  const g=new Chess();const sans=s.moves.map(m=>{const r=g.move(m);return r});const fens=[new Chess().fen()];const gg=new Chess();sans.forEach(m=>{gg.move(m.san);fens.push(gg.fen())});
  let pos=0;
  P.innerHTML=head+`<p class="src">${s.meta}</p>`+s.html+`<div class="moves" id="mv"></div><div class="comment" id="cm"></div>
   <div class="actions"><button class="btn" id="first" aria-label="Inizio">&#8676;</button><button class="btn" id="bk" aria-label="Indietro">&larr;</button><button class="btn pri" id="fw">Mossa successiva &rarr;</button><button class="btn" id="last" aria-label="Fine">&#8677;</button></div>
   <div class="actions" id="nx"></div>`;
  $('#bmeta').textContent='Légal – Saint Brie';
  function draw(){
    const b=L.board;b.game=new Chess(fens[pos]);b.last=pos?[sans[pos-1].from,sans[pos-1].to]:null;
    b.arrows=pos===6?[['g4','d1']]:[];b.hl=pos===6?['f3']:(pos===13?['e7']:[]);b.render();
    let h='';sans.forEach((m,i)=>{if(i%2===0)h+=`<span class="n">${i/2+1}.</span>`;h+=`<button class="${i+1===pos?'on':''}" data-p="${i+1}">${it(m.san)}${i===8?'!!':(i===7||i===9?'?':'')}</button>`});
    $('#mv').innerHTML=h;$('#mv').querySelectorAll('button').forEach(x=>x.onclick=()=>{pos=+x.dataset.p;draw()});
    $('#cm').textContent=pos?s.comments[pos-1]:'Premi «Mossa successiva» per seguire la partita.';
    $('#fw').disabled=pos>=sans.length;$('#bk').disabled=pos===0;
    if(pos>=sans.length&&!$('#next')){L.results[L.i]=true;stepNav();$('#nx').innerHTML=nextBtn('Giocala tu');bindNext()}
  }
  $('#first').onclick=()=>{pos=0;draw()};$('#bk').onclick=()=>{pos=Math.max(0,pos-1);draw()};
  $('#fw').onclick=()=>{if(pos<sans.length){pos++;Sound.play(sans[pos-1].captured?'capture':'move')}draw()};$('#last').onclick=()=>{pos=sans.length;draw()};
  draw();
}
function verify(s,P,head){
  let j=0;const res=[];
  function bar(){return `<div class="vprog">${s.items.map((_,x)=>`<span class="${x<res.length?(res[x]?'ok':'bad'):(x===j?'cur':'')}"></span>`).join('')}</div>`}
  function after(first){res.push(first);setTimeout(()=>{const a=$('#nx');a.innerHTML=j<s.items.length-1?'<button class="btn pri" id="vn">Domanda successiva &rarr;</button>':nextBtn('Vedi il risultato');
    if(j<s.items.length-1)$('#vn').onclick=()=>{j++;run()};else{L.results[L.i]=res.every(Boolean);L.verify=res;stepNav();bindNext()}},0)}
  function run(){
    const it_=s.items[j];const hd=head+bar()+`<p class="src">Domanda ${j+1} di ${s.items.length}. Nessun suggerimento: conta il primo tentativo.</p>`;
    if(it_.type==='click')clickTask(it_,P,hd,()=>{},{inline:true,after});
    else if(it_.type==='play')playTask(it_,P,hd,()=>{},{inline:true,after});
    else{
      P.innerHTML=hd+`<p><b>${it_.q}</b></p><div class="mc">${it_.opts.map((o,x)=>`<button data-x="${x}">${o}</button>`).join('')}</div><div id="fb"></div><div class="actions"><span id="nx"></span></div>`;
      let answered=false;
      P.querySelectorAll('.mc button').forEach(btn=>btn.onclick=()=>{if(answered)return;answered=true;const x=+btn.dataset.x;const ok=x===it_.answer;
        btn.classList.add(ok?'right':'wrong');if(!ok)P.querySelector(`.mc button[data-x="${it_.answer}"]`).classList.add('right');
        $('#fb').innerHTML=`<div class="fb ${ok?'ok':'bad'}">${ok?it_.ok:it_.bad}</div>`;after(ok)});
    }
  }
  run();
}
function summary(P,head){
  const practice=[2,3,4,5,7].map(x=>L.results[x]);const pOk=practice.filter(Boolean).length;
  const v=L.verify||[];const vOk=v.filter(Boolean).length;
  const mastery=Math.round(((pOk/practice.length)*.4+(v.length?vOk/v.length:0)*.6)*100);
  /* il ripasso dilazionato (FSRS) lo gestisce l'area Allenamento: registra l'esito e restituisce la prossima scadenza */
  let scad;try{scad=registraUnita('inchiodatura',['pin'],mastery/100)}catch(e){scad=Date.now()+(mastery>=90?4:mastery>=60?2:1)*864e5}
  const days=Math.max(1,Math.round((scad-Date.now())/864e5));
  if(!progress.done.includes('inchiodatura'))progress.done.push('inchiodatura');
  progress.reviews.inchiodatura=scad;store.set('scuola.progress',progress);
  resetBoard('3r2k1/pp4pp/8/3q4/2B5/1P6/5PPP/6K1 b - - 1 1');L.board.arrows=[['c4','g8']];L.board.hl=['d5'];L.board.render();
  const weak=[];if(!L.results[5])weak.push('controllare se un\'inchiodatura relativa può essere rotta');if(!L.results[3]||!L.results[4])weak.push('sfruttare il pezzo inchiodato');if(v.length&&!v[2])weak.push('le regole del pezzo inchiodato');
  P.innerHTML=head+`<div class="done">${img3d('trofeo','i3d md')}<p>Hai completato l'unità sull'inchiodatura.</p></div>
   <div class="summary"><div><b>${mastery}%</b><span>padronanza stimata</span></div><div><b>${pOk}/${practice.length}</b><span>esercizi al primo colpo</span></div><div><b>${vOk}/${v.length||3}</b><span>verifica</span></div></div>
   <div class="callout"><b>Prossimo ripasso tra ${days} ${days===1?'giorno':'giorni'}.</b> ${weak.length?'Da rinforzare: '+weak.join('; ')+'. Il ripasso partirà da qui.':'Nessun punto debole emerso: il ripasso sarà breve.'}</div>
   <p class="src">Nell'app completa ora si aprirebbero 20 puzzle Lichess sul tema «pin» della tua difficoltà, e la lezione successiva: l'infilata.</p>
   <div class="actions"><a class="btn pri" href="#scuola" style="text-decoration:none">Torna al percorso</a><button class="btn" id="again">Ripeti la lezione</button></div>`;
  $('#again').onclick=()=>startLesson(app);
}

