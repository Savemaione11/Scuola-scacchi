/* Cerca puzzle semplici per un tema (dati Lichess CC0 del repository) e li stampa pronti per le unità:
   node tools/lezioni/puzzle.mjs <tema> [ratingMax=900] [n=10] [maxMosseUtente=2] [parola-chiave-extra]
   Stampa: id, valutazione, FEN (dopo la mossa dell'avversario), mosse UCI per l'utente (con le risposte). */
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {Chess} from 'chess.js';
const [tema,rmax='900',n='10',mu='2',extra]=process.argv.slice(2);
const dir=new URL(`../../public/dati/allenamento/puzzle/${tema}/`,import.meta.url);
/* i temi Lichess sono divisi per difficoltà in <tema>/<k>.json; quelli delle aperture sono un file solo */
const d=existsSync(dir)?readdirSync(dir).flatMap(f=>JSON.parse(readFileSync(new URL(f,dir)))):JSON.parse(readFileSync(new URL(`../../public/dati/allenamento/puzzle/${tema}.json`,import.meta.url)));
const out=[];
for(const [id,fen,mosse,r,temi] of d){
  if(r>+rmax)continue;if(extra&&!temi.includes(extra))continue;
  const m=mosse.split(' ');const utente=Math.floor(m.length/2);if(utente>+mu||utente<1)continue;
  const g=new Chess(fen);const a=g.move({from:m[0].slice(0,2),to:m[0].slice(2,4),promotion:m[0][4]});if(!a)continue;
  out.push({id,r,fen:g.fen(),linea:m.slice(1),san:a.san,temi});
}
out.sort((a,b)=>a.r-b.r);
console.log(`${out.length} puzzle`);
for(const p of out.slice(+(process.env.DA||0),+(process.env.DA||0)+(+n))){
  const g=new Chess(p.fen);const sans=p.linea.map(u=>g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]})?.san);
  console.log(`${p.id} ${p.r} «${p.temi}»  dopo ${p.san}\n  ${p.fen}\n  [${p.linea.map(x=>`'${x}'`).join(',')}]  ${sans.join(' ')}`);
  if(process.env.ASCII)console.log(new Chess(p.fen).ascii())}
