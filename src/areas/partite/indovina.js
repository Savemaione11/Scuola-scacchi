/* «Indovina la mossa»: si rivede una partita nascondendo le mosse di un colore. Tocca a te trovare la mossa giocata.
   Una mossa diversa viene giudicata da Stockfish (nel browser): se vale quanto quella della partita è una buona alternativa.
   Punti: 2 alla prima, 1 con aiuto, secondo tentativo o buona alternativa, 0 se si svela. Il record sta in «biblioteca.indovina». */
import {Chess} from "chess.js";
import {store} from "../../core/store.js";
import {it} from "../../core/notation.js";
import {Motore} from "../gioca/api.js";

const KEY="biblioteca.indovina";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const punti=l=>l.matto!=null?(l.matto>0?10000-l.matto:-10000-l.matto):l.cp;
const prova=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
export const record=id=>store.get(KEY,{})[id]||null;

/** cfg: { p (partita), board, panel (elemento), fens, sans, ucis, note, bloccaNav(bool), fine() } → funzione per uscire */
export function avviaIndovina(cfg){
  const {p,board,panel,fens,sans,ucis,note}=cfg;
  let vivo=true,motore=null,timer=null;
  const later=(f,ms)=>{timer=setTimeout(()=>{if(vivo)f()},ms)};
  const stop=()=>{vivo=false;clearTimeout(timer);if(motore){motore.chiudi();motore=null}};
  const analizza=(fen,opz)=>{if(!motore)motore=new Motore();return prova(motore.analizza(fen,opz),20000).catch(()=>null)};

  function scelta(){
    const r=record(p.id);
    panel.innerHTML=`<span class="kind">Indovina la mossa</span><h2>Con quale colore giochi?</h2>
      <p>Le mosse dell'altro colore si vedono; le tue le devi trovare. Le prime mosse dell'apertura scorrono da sole.${r?` Il tuo record: <b>${r.pt}/${r.max}</b> punti.`:""}</p>
      <div class="actions"><button class="btn pri" data-c="w">Col Bianco</button><button class="btn pri" data-c="b">Col Nero</button><button class="btn" data-esci>Torna alla partita</button></div>`;
    panel.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>gioca(b.dataset.c));
    panel.querySelector("[data-esci]").onclick=()=>{stop();cfg.fine()};
  }

  function gioca(colore){
    const mio=colore==="w"?0:1,da=sans.length>14?6:2;
    let i=0,pt=0,max=0,indovinate=0,sbagliate=[],tent=0,aiuto=false,ultima="";
    board.orient=colore;board.interactive=false;board.arrows=[];board.hl=[];
    board.game=new Chess(fens[0]);board.last=null;board.render();
    const conta=()=>{const tot=sans.map((_,k)=>k).filter(k=>k%2===mio&&k>=da).length;return tot};
    const totale=conta();
    const testa=`<span class="kind">Indovina la mossa</span><h2>${esc(p.titolo)}</h2>
      <div class="ap-miei" aria-hidden="true">${sans.map((_,k)=>k%2===mio&&k>=da?`<span data-k="${k}"></span>`:"").join("")}</div>`;
    const msg=(t,cls="info",azioni="")=>{panel.innerHTML=testa+`<div class="fb ${cls}">${t}</div><div class="actions">${azioni}</div>`;
      sbagliate.forEach(k=>panel.querySelector(`[data-k="${k}"]`)?.classList.add("bad"));
      for(const k of fatte)panel.querySelector(`[data-k="${k}"]`)?.classList.add("ok")};
    const fatte=new Set();

    function avanti(){
      if(!vivo)return;
      if(i>=sans.length)return fine();
      const mosso=i;
      if(i%2!==mio||i<da){
        board.interactive=false;
        later(()=>{board.play(ucis[mosso]);i++;ultima=note[mosso+1]||"";avanti()},i<2?250:i<da?350:700);
        return;
      }
      tent=0;aiuto=false;
      board.interactive=true;board.arrows=[];board.hl=[];board.render();
      const prima=ultima?`<span class="muted">${esc(ultima)}</span><br>`:"";ultima="";
      msg(`${prima}Tocca a te${i===da?": da qui in poi le tue mosse sono nascoste":""}. Qual è la mossa giocata?`,"info",`<button class="btn" data-aiuto>Suggerimento</button><button class="btn" data-svela>Svela la mossa</button>`);
      const bind=()=>{
        const a=panel.querySelector("[data-aiuto]"),s=panel.querySelector("[data-svela]");
        if(a)a.onclick=()=>{aiuto=true;const f=ucis[mosso].slice(0,2),pz=board.game.get(f),nomi={k:"il Re",q:"la Donna",r:"la Torre",b:"l'Alfiere",n:"il Cavallo",p:"un pedone"};
          board.hl=[f];board.render();a.disabled=true;panel.querySelector(".fb").innerHTML=`Muove ${nomi[pz.type]}.`};
        if(s)s.onclick=()=>svela(mosso);
      };
      bind();
      board.onMove=async(from,to,mv)=>{
        const uci=from+to+(mv.promotion||"");
        if(uci.slice(0,4)===ucis[mosso].slice(0,4)&&(ucis[mosso].length<5||!mv.promotion||mv.promotion===ucis[mosso][4])){board.interactive=false;board.play(ucis[mosso]);esatta(mosso);return}
        board.interactive=false;tent++;
        board.flashSq(to,"flashbad");
        msg("Controllo la tua mossa con Stockfish…");
        const fen=fens[mosso],r=await valuta(fen,uci,ucis[mosso]);
        if(!vivo)return;
        if(r&&r.loss<=30){board.play(ucis[mosso]);alternativa(mosso,mv.san);return}
        if(tent>=2){svela(mosso);return}
        board.interactive=true;board.render();
        msg(`${it(mv.san)} non è la mossa della partita${r&&r.loss>120?" e peggiora la posizione":""}. Riprova.`,"bad",`<button class="btn" data-aiuto>Suggerimento</button><button class="btn" data-svela>Svela la mossa</button>`);
        bind();
      };
    }
    function passa(mosso,p0,testo,cls){
      pt+=p0;max+=2;if(p0>0){indovinate++;fatte.add(mosso)}else sbagliate.push(mosso);
      i=mosso+1;board.interactive=false;board.hl=[];board.arrows=[];board.render();
      const nt=note[mosso+1];
      msg(`${testo}${nt?`<br><span class="muted">${esc(nt)}</span>`:""}`,cls);
      later(avanti,nt?2600:900);
    }
    function esatta(mosso){passa(mosso,tent===0&&!aiuto?2:1,`<b>${tent===0&&!aiuto?"Giusto!":"Ora sì."}</b> ${it(sans[mosso])}.`,"ok")}
    function alternativa(mosso,san){passa(mosso,1,`<b>Buona alternativa.</b> ${it(san)} per Stockfish vale come la mossa della partita, ${it(sans[mosso])}.`,"ok")}
    function svela(mosso){
      board.interactive=false;const u=ucis[mosso];board.arrows=[[u.slice(0,2),u.slice(2,4)]];board.render();
      const nt=note[mosso+1];
      // la mossa si gioca dopo una breve pausa, così si vede la freccia
      pt+=0;max+=2;sbagliate.push(mosso);
      msg(`Nella partita fu giocata <b>${it(sans[mosso])}</b>.${nt?`<br><span class="muted">${esc(nt)}</span>`:""}`,"bad");
      later(()=>{board.play(u);i=mosso+1;board.arrows=[];board.render();later(avanti,nt?2200:700)},nt?2600:1500);
    }
    function fine(){
      board.interactive=false;
      const r=record(p.id),nuovo=!r||pt>r.pt||(pt===r.pt&&max>r.max);
      if(max>0){const t=store.get(KEY,{});if(nuovo)t[p.id]={pt,max,data:new Date().toISOString().slice(0,10)};store.set(KEY,t)}
      panel.innerHTML=`<span class="kind">Indovina la mossa</span><h2>${max?`${pt} punti su ${max}`:"Nessuna mossa da indovinare"}</h2>
        ${max?`<div class="ap-stat"><div><b>${indovinate}/${totale}</b><span>mosse trovate</span></div><div><b>${Math.round(pt/max*100)}%</b><span>dei punti</span></div></div>
        <p>${sbagliate.length?`Le mosse che ti sono sfuggite: ${sbagliate.map(k=>`${Math.floor(k/2)+1}${k%2?"…":"."}${it(sans[k])}`).join(", ")}. Rigiocala per vederle tornare.`:"Hai trovato tutte le mosse."}${nuovo&&r?" Nuovo record!":""}</p>`:""}
        <div class="actions"><button class="btn pri" data-ancora>Rigioca</button><button class="btn" data-esci>Torna alla partita</button></div>`;
      panel.querySelector("[data-ancora]").onclick=()=>scelta();
      panel.querySelector("[data-esci]").onclick=()=>{stop();cfg.fine()};
    }
    avanti();
  }

  /* perdita (in centesimi di pedone) della mossa dell'utente rispetto a quella della partita */
  async function valuta(fen,uci,giocata){
    const a=await analizza(fen,{depth:12,multipv:5});
    if(!a||!a.linee.length)return null;
    const sc=m=>{const l=a.linee.find(x=>x.mosse[0].slice(0,4)===m.slice(0,4));return l?punti(l):null};
    async function dopo(m){
      const g=new Chess(fen);g.move({from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]});
      const r=await analizza(g.fen(),{depth:12});
      return r&&r.linee.length?-punti(r.linee[0]):null;
    }
    const mia=sc(uci)??await dopo(uci),loro=sc(giocata)??await dopo(giocata);
    if(mia==null||loro==null)return null;
    return {loss:loro-mia};
  }

  scelta();
  return stop;
}
