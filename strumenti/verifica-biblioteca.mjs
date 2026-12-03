/* Controlla i diagrammi degli articoli della Biblioteca.
   node strumenti/verifica-biblioteca.mjs [id ...] [--motore]
   - sempre: FEN valida e possibile in partita (Re senza tratto non sotto scacco, pedoni, arrocco, en passant, pezzi), mosse legali scritte in SAN esatta (si ferma con errore se qualcosa non va)
   - con --motore (serve «stockfish» nel PATH): valutazione all'inizio e alla fine di ogni diagramma,
     e la mossa migliore del motore, da confrontare con il testo. */
import fs from "node:fs";
import {spawn} from "node:child_process";
import {Chess} from "chess.js";
import {blocchi,leggiDiagramma} from "../src/areas/biblioteca/testo.js";
import {problemiFen} from "./re-sotto-scacco.mjs";

const args=process.argv.slice(2),motore=args.includes("--motore"),ids=args.filter(a=>!a.startsWith("--"));
const A=JSON.parse(fs.readFileSync(new URL("../public/dati/biblioteca/argomenti.json",import.meta.url)));
let errori=0;const lavori=[];
for(const a of A){
  if(ids.length&&!ids.includes(a.id))continue;
  for(const b of blocchi(a.spiegazione)){
    if(b.t!=="dia")continue;
    const v=new Chess().validate_fen(b.x.fen);
    if(!v.valid){console.error(`✗ ${a.id}: FEN non valida (${v.error}) ${b.x.fen}`);errori++;continue}
    {const e=problemiFen(b.x.fen);if(e.length){console.error(`✗ ${a.id}: posizione impossibile (${e.join("; ")}) ${b.x.fen}`);errori++;continue}}
    try{(b.x.varianti||[0]).forEach((_,v)=>{const s=leggiDiagramma(b.x,v);
      /* la mossa scritta deve essere la SAN esatta: scacco +, matto #, niente lettere di troppo, giudizi (! ?) nel commento */
      const scritte=b.x.varianti?b.x.varianti[v]:b.x.mosse;s.pos.slice(1).forEach((p,i)=>{if(scritte[i]&&scritte[i].san!==p.san){console.error(`✗ ${a.id}: «${scritte[i].san}» va scritta «${p.san}»`);errori++}});
      lavori.push({id:a.id,d:b.x,fine:s.finale.fen(),san:s.pos.slice(1).map(p=>p.san).join(" ")})})}
    catch(e){console.error(`✗ ${a.id}: ${e.message}`);errori++}
  }
}
console.log(`${lavori.length} diagrammi controllati, ${errori} errori`);
if(errori)process.exit(1);

if(motore){
  const sf=spawn("stockfish");let buf="",attesa=null;
  sf.stdout.on("data",d=>{buf+=d;const r=buf.match(/bestmove (\S+)/);if(r&&attesa){const info=[...buf.matchAll(/score (cp|mate) (-?\d+).*? pv (\S+)/g)].pop();buf="";const f=attesa;attesa=null;f({best:r[1],score:info?(info[1]==="mate"?"#"+info[2]:(info[2]/100).toFixed(2)):"?"})}});
  const analizza=(fen,ms=1500)=>new Promise(res=>{attesa=res;buf="";sf.stdin.write(`position fen ${fen}\ngo movetime ${ms}\n`)});
  sf.stdin.write("uci\nsetoption name Threads value 4\nisready\n");
  for(const l of lavori){
    const g=new Chess(l.fine);
    const a=await analizza(l.d.fen),b=g.game_over()?{score:g.in_checkmate()?"matto":"fine",best:"-"}:await analizza(l.fine);
    console.log(`${l.id}\n  inizio ${a.score} (best ${a.best}) | ${l.san||"-"} | fine ${b.score} (best ${b.best})`);
  }
  sf.stdin.write("quit\n");
}
