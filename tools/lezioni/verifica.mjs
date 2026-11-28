/* Verifica le unità della Scuola: legalità di posizioni e mosse; con SF=<percorso di stockfish .cjs> controlla anche con il motore
   che le mosse richieste all'utente non perdano più di 80 centipedoni rispetto alla migliore.
   Uso: node tools/lezioni/verifica.mjs [id-unità ...]   (SF=/percorso/sf.cjs per il controllo col motore) */
import {readdirSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {fileURLToPath,pathToFileURL as pathToUrl} from 'node:url';
import path from 'node:path';
import {Chess} from 'chess.js';
const dir=path.join(path.dirname(fileURLToPath(import.meta.url)),'../../src/areas/scuola/lessons');
const ids=process.argv.slice(2).length?process.argv.slice(2):readdirSync(dir).filter(f=>f.endsWith('.js')&&f!=='index.js'&&!f.startsWith('_')).map(f=>f.slice(0,-3));
let err=0,warn=0;const E=(id,m)=>{err++;console.log(`  ERRORE ${id}: ${m}`)},W=(id,m)=>{warn++;console.log(`  avviso ${id}: ${m}`)};

/* motore */
let proc=null,buf='',waiter=null;
function avvia(){if(!process.env.SF||proc)return;proc=spawn('node',[process.env.SF]);proc.stdout.on('data',d=>{buf+=d;if(waiter&&/bestmove/.test(buf)){const w=waiter;waiter=null;w()}});proc.stdin.write('uci\n')}
async function valuta(fen,depth=13){if(process.env.DBG)console.log("  valuta",fen);buf='';proc.stdin.write(`position fen ${fen}\ngo depth ${depth}\n`);await new Promise(r=>waiter=r);
  const m=[...buf.matchAll(/score (cp|mate) (-?\d+)/g)].pop();const best=/bestmove (\S+)/.exec(buf)[1];
  const v=m?(m[1]==='mate'?(m[2]>0?1:-1)*(10000-Math.abs(+m[2])):+m[2]):0;return {cp:v,best}}
/* valore dal punto di vista di chi muove in fen */
async function perdita(fen,uci){
  const a=await valuta(fen);const g=new Chess(fen);const mv=g.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]});if(!mv)return null;
  if(g.game_over())return {a:a.cp,b:g.in_checkmate()?10000:0,best:a.best};
  const b=await valuta(g.fen());return {a:a.cp,b:-b.cp,best:a.best}}

function fenOk(id,fen,dove){
  {const c=fen.split(' ');if(c.length>=2&&fen.includes('k')&&fen.includes('K')){c[1]=c[1]==='w'?'b':'w';c[3]='-';const h=new Chess();if(h.load(c.join(' '))&&h.in_check())E(id,`posizione illegale (${dove}): il lato che non muove è sotto scacco`)}}
  const g=new Chess();if(!g.load(fen)||g.fen().split(' ').slice(0,4).join(' ')!==fen.split(' ').slice(0,4).join(' ')&&!g.validate_fen?.(fen).valid)E(id,`FEN non valida (${dove}): ${fen}`);return g}
function quadrato(id,sq,dove){if(!/^[a-h][1-8]$/.test(sq))E(id,`casa non valida «${sq}» (${dove})`)}

async function passoGioco(id,s,dove,motore){
  if(!s.fen||!s.line){E(id,`${dove}: manca fen o line`);return}
  const g=fenOk(id,s.fen,dove);
  const orient=s.orient||(g.turn()==='w'?'w':'b');
  for(let k=0;k<s.line.length;k++){
    const u=s.line[k];const fen=g.fen();
    if(k%2===0&&motore&&proc){const r=await perdita(fen,u);if(!r)E(id,`${dove}: mossa illegale ${u}`);else if(r.a-r.b>80&&!s.libera&&!(s.alternative||[]).length)W(id,`${dove}: ${u} perde ${r.a-r.b}cp rispetto a ${r.best}`)}
    const m=g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
    if(!m){E(id,`${dove}: mossa illegale ${u} (ply ${k+1})`);return}
  }
  for(const a of s.alternative||[]){const h=new Chess(s.fen);if(!h.move({from:a.slice(0,2),to:a.slice(2,4),promotion:a[4]}))E(id,`${dove}: alternativa illegale ${a}`)}
  if(s.matto&&!g.in_checkmate())E(id,`${dove}: dichiarato matto ma non lo è`);
  if(s.hintSq)quadrato(id,s.hintSq,dove);
}
function passoClick(id,s,dove){
  fenOk(id,s.fen,dove);const risp=Array.isArray(s.answer)?s.answer:[s.answer];
  const g=new Chess(s.fen);risp.forEach(a=>{quadrato(id,a,dove);if(!g.get(a)&&!s.casaVuota)W(id,`${dove}: la risposta ${a} è una casa vuota (usa casaVuota:true se voluto)`)});
}
async function unita(id){
  const m=(await import(pathToUrl(path.join(dir,id+'.js')))).default;
  console.log(`${id}: ${m.passi.length} passi`);
  if(m.id!==id)E(id,`id «${m.id}» diverso dal nome del file`);
  if(m.passi.length!==10)W(id,`i passi sono ${m.passi.length}, lo schema ne prevede 10`);
  const tipi=m.passi.map(p=>p.type);if(tipi[tipi.length-1]!=='summary')E(id,'l\'ultimo passo non è il riepilogo');
  if(!m.copertina?.fen)E(id,'manca la copertina');else fenOk(id,m.copertina.fen,'copertina');
  const motore=!!process.env.SF;
  for(const [i,s] of m.passi.entries()){
    const d=`passo ${i+1} «${s.title}»`;
    if(s.type==='theory'){if(s.fen)fenOk(id,s.fen,d)}
    else if(s.type==='click')passoClick(id,s,d);
    else if(s.type==='play')await passoGioco(id,s,d,motore);
    else if(s.type==='replay'){const g=new Chess(s.start||undefined);let n=0;for(const mv of s.moves){if(!g.move(mv)){E(id,`${d}: mossa illegale «${mv}» (ply ${n+1})`);break}n++}
      const c=s.note?Object.keys(s.note).length:(s.comments||[]).length;if(!c)W(id,`${d}: nessun commento`);
      if(s.comments&&s.comments.length!==s.moves.length)E(id,`${d}: ${s.comments.length} commenti per ${s.moves.length} mosse`);
      for(const k of Object.keys(s.note||{}))if(+k<1||+k>s.moves.length)E(id,`${d}: nota al ply ${k} fuori intervallo`)}
    else if(s.type==='verify'){for(const [j,q] of s.items.entries()){const dd=`${d}, domanda ${j+1}`;
      if(q.type==='click')passoClick(id,q,dd);else if(q.type==='play')await passoGioco(id,q,dd,motore);
      else if(q.type==='mc'){if(q.answer<0||q.answer>=q.opts.length)E(id,`${dd}: risposta fuori dalle opzioni`)}else E(id,`${dd}: tipo ignoto`)}}
  }
}
avvia();
for(const id of ids)await unita(id);
if(proc){proc.stdin.write('quit\n');proc.kill()}
console.log(err?`\n${err} errori, ${warn} avvisi`:`\nOK (${warn} avvisi)`);process.exit(err?1:0);
