/* Genera le unità a 10 passi per gli argomenti strategici (livelli 4-6) a partire dai dati della Biblioteca:
   spiegazione (testo nostro) + partite di maestri collegate (argomento). Le posizioni da risolvere sono prese
   dalle partite e controllate col motore: la mossa del maestro deve essere tra le prime due scelte del motore.
   Uso: SF=<sf.cjs> node tools/lezioni/genera.mjs [id ...]   → scrive src/areas/scuola/lessons/<id>.js e src/areas/scuola/extra.js */
import {readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {Chess} from 'chess.js';
import {it} from '../../src/core/notation.js';
const R=p=>new URL('../../'+p,import.meta.url);
const ARG=JSON.parse(readFileSync(R('public/dati/biblioteca/argomenti.json')));
const PAR=JSON.parse(readFileSync(R('public/dati/biblioteca/partite.json')));
const DIR='src/areas/scuola/lessons/';
const SALTA=new Set(['colonne-aperte-penetrazione']);
const esiste=readdirSync(R(DIR)).filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3));
const solo=process.argv.slice(2);
const tutti=ARG.filter(a=>a.livello>=4&&!a.unita&&a.spiegazione&&!SALTA.has(a.id)&&PAR.some(g=>g.argomento===a.id));

let proc,buf='',wait;
function avvia(){proc=spawn('node',[process.env.SF]);proc.stdout.on('data',d=>{buf+=d;if(wait&&/bestmove/.test(buf)){const w=wait;wait=null;w()}});proc.stdin.write('uci\nsetoption name MultiPV value 3\n')}
async function top(fen){buf='';proc.stdin.write(`position fen ${fen}\ngo depth 14\n`);await new Promise(r=>wait=r);
  const best={};for(const l of buf.split('\n')){const m=/ depth (\d+) .*multipv (\d+) score (cp|mate) (-?\d+).* pv (\S+)/.exec(l);if(m)best[m[2]]={cp:m[3]==='mate'?(m[4]>0?1:-1)*(10000-Math.abs(+m[4])):+m[4],uci:m[5]}}
  return [1,2,3].map(k=>best[k]).filter(Boolean)}
const pezzi=g=>g.fen().split(' ')[0].replace(/[^a-zA-Z]/g,'').length;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const J=x=>JSON.stringify(x);

async function candidati(partita,filone){
  const mosse=partita.mosse.split(' ');const g=new Chess();const C=[];const info=[];
  for(let i=0;i<mosse.length;i++){const fen=g.fen();const r=g.move(mosse[i]);if(!r)break;info.push({i,fen,r:{from:r.from,to:r.to,san:r.san,prom:r.promotion,cap:!!r.captured,pezzi:pezzi(g)}})}
  const finale=filone==='Finali';
  for(const p of info){
    if(p.i<10||p.i>info.length-3||p.i%3)continue;
    if(finale?p.r.pezzi>16:p.r.pezzi<12)continue;
    const t=await top(p.fen);if(t.length<2)continue;
    const uci=p.r.from+p.r.to+(p.r.prom||'');const k=t.findIndex(x=>x.uci===uci);
    if(k<0||k>1||t[0].cp-t[k].cp>30||Math.abs(t[0].cp)>700)continue;
    C.push({...p,uci,alt:t.filter(x=>x.uci!==uci&&t[0].cp-x.cp<=25).map(x=>x.uci)})}
  return {C,info};
}
const lato=fen=>fen.split(' ')[1]==='w'?'w':'b';
/* titolo dentro una frase: prima lettera minuscola, salvo i nomi dei pezzi («Torre attiva…», «l'Alfiere…») */
const PEZZI=/^(?:[LD]')?(Re|Donna|Donne|Torre|Torri|Alfiere|Alfieri|Cavallo|Cavalli)\b/;
const minuscola=t=>PEZZI.test(t)?(/^[LD]'/.test(t)?t[0].toLowerCase()+t.slice(1):t):t.charAt(0).toLowerCase()+t.slice(1);
const nomeLato=fen=>lato(fen)==='w'?'Bianco':'Nero';
function scegli(C,n){if(C.length<=n)return C;const o=[];for(let k=0;k<n;k++)o.push(C[Math.floor(k*(C.length-1)/(n-1))]);return [...new Set(o)]}

function unita(a,partita,pos,info){
  const par=a.spiegazione.split(/\n\n+/);const [P1,P2,P3,P4,P5,P6]=[0,1,2,3,4,5].map(k=>pos[Math.min(k,pos.length-1)]);
  const altri=ARG.filter(x=>x.id!==a.id&&x.livello>=4&&x.descrizione&&x.filone===a.filone);
  const pick=(k)=>{const o=altri.slice().sort((x,y)=>((x.id+a.id+k).split('').reduce((s,c)=>s+c.charCodeAt(0),0)%7)-((y.id+a.id+k).split('').reduce((s,c)=>s+c.charCodeAt(0),0)%7));return o.slice(0,2)};
  const mc=(q,giusta,sbagliate,ok,bad,skill)=>{const opts=[giusta,...sbagliate];const sh=(a.id.length%3);const o=opts.slice(sh).concat(opts.slice(0,sh));return {type:'mc',skill,q,opts:o,answer:o.indexOf(giusta),ok,bad}};
  const play=(p,extra={})=>({type:'play',fen:p.fen,orient:lato(p.fen),line:[p.uci],...(p.alt.length?{alternative:p.alt}:{}),skill:a.titolo,...extra});
  const frase=p=>`Muove il ${nomeLato(p.fen)}. Qual è la mossa giusta? Pensa al tema della lezione.`;
  const okp=p=>`Esatto: ${it(p.r.san)} è la scelta della partita, e il motore la mette fra le migliori.`;
  /* esempio commentato: da 4 mosse prima della mossa annotata, oppure intorno alla seconda posizione */
  const note=partita.note||{};const chiavi=Object.keys(note).map(Number).filter(n=>n>=6&&n<info.length-1);
  const centro=chiavi.length?chiavi[0]:P3.i+1;const da=Math.max(0,Math.min(centro-4,info.length-8));const fin=Math.min(info.length,da+8);
  const mv=info.slice(da,fin).map(x=>x.r.san);const nt={};
  for(let k=da+1;k<=fin;k++){if(note[k])nt[k-da]=note[k]}
  if(!Object.keys(nt).length)nt[Math.min(mv.length,centro-da)]=`Una scelta tipica del tema «${minuscola(a.titolo)}».`;
  const base=P1;
  return {
   id:a.id,livello:a.livello,titolo:a.titolo,temi:(a.temi||[]),
   copertina:{fen:base.fen,orient:lato(base.fen),arrows:[[base.r.from,base.r.to]],hl:[base.r.to]},
   passi:[
    {kind:'Teoria',title:a.titolo,type:'theory',fen:P2.fen,orient:lato(P2.fen),arrows:[[P2.r.from,P2.r.to]],hl:[P2.r.to],html:`<p>${esc(par[0])}</p>`},
    {kind:'Teoria',title:'Come si usa',type:'theory',fen:P3.fen,orient:lato(P3.fen),arrows:[[P3.r.from,P3.r.to]],hl:[P3.r.to],html:`<p>${esc(par[1]||a.descrizione)}</p><div class="callout">${esc(a.descrizione)}</div>`},
    {kind:'Riconosci',title:'Dove va il pezzo?',type:'click',orient:lato(P1.fen),fen:P1.fen,answer:P1.r.to,casaVuota:!P1.r.cap,skill:a.titolo,
     html:`<p>Muove il ${nomeLato(P1.fen)}. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>${esc(minuscola(a.titolo))}</b>.</p>`,ok:`Esatto: ${it(P1.r.san)}.`,hint:esc(a.descrizione)},
    {kind:'Esercizio guidato',title:'Prima mossa',...play(P2),html:`<p>${frase(P2)}</p>`,hints:[`Rileggi il tema: ${esc(minuscola(a.titolo))}.`],hintSq:P2.r.from,ok:okp(P2)},
    {kind:'Esercizio guidato',title:'Seconda mossa',...play(P3),html:`<p>${frase(P3)}</p>`,hints:['Guarda dove sono i pezzi meno attivi.'],hintSq:P3.r.from,ok:okp(P3)},
    {kind:'Attenzione',title:'Non è una legge',type:'theory',fen:P4.fen,orient:lato(P4.fen),arrows:[[P4.r.from,P4.r.to]],hl:[P4.r.to],
     html:`<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>`},
    {kind:'Esempio commentato',title:'Dalla partita',type:'replay',start:info[da].fen,meta:`${partita.bianco} – ${partita.nero}, ${partita.anno}. ${partita.intro||''}`,moves:mv,note:nt,segni:{},html:`<p>Guarda come il tema compare in una partita vera.</p>`},
    {kind:'Giocala tu',title:'Gioca come il maestro',...play(P4),html:`<p>${frase(P4)}</p>`,hints:['Pensa al tema e controlla le minacce.'],hintSq:P4.r.from,ok:okp(P4)},
    {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
      mc(`Quale frase descrive «${a.titolo}»?`,a.descrizione,pick(1).map(x=>x.descrizione),'Giusto.',`È «${a.titolo}»: ${minuscola(a.descrizione)}`,a.titolo),
      {...play(P5,{q:frase(P5),ok:okp(P5),bad:'Pensa al tema e alle minacce.'})},
      {type:'click',orient:lato(P6.fen),fen:P6.fen,answer:P6.r.to,casaVuota:!P6.r.cap,skill:a.titolo,q:`Muove il ${nomeLato(P6.fen)}. Tocca la casa di arrivo della mossa giusta.`,ok:`Esatto: ${it(P6.r.san)}.`,bad:'Rileggi il tema della lezione.'},
      mc(`A quale argomento corrisponde: «${a.descrizione}»?`,a.titolo,pick(2).map(x=>x.titolo),'Esatto.',`Corrisponde a «${a.titolo}».`,a.titolo)
    ]},
    {kind:'Fine',title:'Lezione completata',type:'summary'}
   ]};
}
const ser=u=>`/* Unità «${u.titolo}» (livello ${u.livello}) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */\nexport default ${JSON.stringify(u,null,1)};\n`;

avvia();
const fatti=[];const saltati=[];
for(const a of tutti){
  if(solo.length&&!solo.includes(a.id))continue;
  if(existsSync(R(DIR+a.id+'.js'))&&!solo.length){fatti.push(a);continue}
  const partite=PAR.filter(g=>g.argomento===a.id);let C=[],info,usata;
  for(const p of partite){const r=await candidati(p,a.filone);if(r.C.length>=4||!usata){if(r.C.length>=C.length){C=r.C;info=r.info;usata=p}}if(C.length>=6)break}
  if(C.length<4){saltati.push(a.id+' ('+C.length+')');continue}
  const pos=scegli(C,6);
  writeFileSync(R(DIR+a.id+'.js'),ser(unita(a,usata,pos,info)));fatti.push(a);console.log('ok',a.id,C.length)}
/* elenco per il curriculum */
const per={};for(const a of fatti)(per[a.livello]??=[]).push(a);
const ord=l=>{const L=per[l]||[];const vis=new Set(),out=[];const id=new Set(L.map(x=>x.id));
  const f=x=>{if(vis.has(x.id))return;vis.add(x.id);x.prerequisiti.forEach(r=>{const y=L.find(z=>z.id===r);if(y)f(y)});out.push(x)};
  ['Strategia','Finali','Calcolo','Aperture'].forEach(fi=>L.filter(x=>x.filone===fi).forEach(f));L.forEach(f);return out};
const extra={};for(const l of Object.keys(per))extra[l]=ord(+l).map(a=>[a.titolo,a.id]);
if(!solo.length)writeFileSync(R('src/areas/scuola/extra.js'),`/* Unità generate (livelli 4-6): [nome,id] in ordine di prerequisiti. Scritto da tools/lezioni/genera.mjs */\nexport const EXTRA=${JSON.stringify(extra,null,1)};\n`);
console.log('saltati:',saltati.join(', '));proc.kill();
