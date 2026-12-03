/* Controlla col motore le mosse che chi risolve deve trovare: posizioni della Biblioteca/Allenati, esercizi delle lezioni,
   verifiche di capitolo (campo.json) e puzzle «Punisci l'errore» delle aperture.
   node strumenti/verifica-soluzioni.mjs [--tempo 400] [--solo posizioni|lezioni|campo|errori]
   Serve «stockfish» nel PATH (apt-get install stockfish, finisce in /usr/games).
   Segnala:
   - mossa attesa che il motore giudica nettamente peggiore della migliore (vantaggio perso, vittoria buttata);
   - testi con «l'unica mossa», «ogni altra mossa», «le altre mosse…» quando un'altra mossa vale quasi lo stesso;
   - altri matti nello stesso numero di mosse non accettati alla prima mossa (nelle lezioni ogni matto immediato vale già).
   Le segnalazioni vanno lette: una linea storica o un'idea didattica possono non essere la prima scelta del motore. */
import fs from "node:fs";import path from "node:path";import {pathToFileURL} from "node:url";import {spawn} from "node:child_process";
import {Chess} from "chess.js";
const R=new URL("..",import.meta.url).pathname;
const arg=(n,d)=>{const i=process.argv.indexOf(n);return i>0?process.argv[i+1]:d};
const TEMPO=+arg("--tempo",400),SOLO=arg("--solo",null);
const leggi=f=>JSON.parse(fs.readFileSync(path.join(R,f),"utf8"));
const togli=t=>String(t||"").replace(/<[^>]+>/g," ").replace(/&#39;/g,"'").replace(/\s+/g," ");

/* esercizi: {dove, fen, mosse (uci), da (indice della prima mossa di chi risolve), accettate, testo} */
const E=[];
if(!SOLO||SOLO==="posizioni")for(const p of leggi("public/dati/biblioteca/posizioni.json"))
  E.push({dove:"posizione/"+p.id,fen:p.fen,mosse:String(p.soluzione).split(/\s+/).filter(Boolean),da:0,accettate:p.mosse_giuste||[],testo:p.titolo+" "+p.spiegazione});
if(!SOLO||SOLO==="lezioni")for(const f of fs.readdirSync(path.join(R,"src/areas/scuola/lessons")).filter(f=>f.endsWith(".js")&&f!=="index.js")){
  const l=(await import(pathToFileURL(path.join(R,"src/areas/scuola/lessons",f)).href)).default;
  const add=(p,d)=>{if(p.type==="play"&&p.line)E.push({dove:d,fen:p.fen,mosse:p.line,da:0,accettate:p.alternative||[],testo:togli([p.title,p.html,p.q,p.ok].join(" "))})};
  l.passi.forEach((p,i)=>{add(p,`lezione/${f.slice(0,-3)}/${i+1}`);(p.items||[]).forEach((x,j)=>add(x,`lezione/${f.slice(0,-3)}/${i+1}.${j+1}`))});
}
if(!SOLO||SOLO==="campo")for(const [c,l] of Object.entries(leggi("src/areas/scuola/campo.json")))l.forEach((x,i)=>E.push({dove:`campo/${c}/${i+1}`,fen:x.fen,mosse:x.line,da:0,accettate:x.alternative||[],testo:x.q+" "+x.ok}));
if(!SOLO||SOLO==="errori")for(const x of leggi("public/dati/allenamento/puzzle/erroreApertura.json"))E.push({dove:"errore/"+x.id,fen:x.fen,mosse:x.mosse,da:1,accettate:[],testo:togli(x.spiegazione)});

/* motore: multipv 2 sulla posizione, più la mossa attesa se non è fra le due */
const sf=spawn("stockfish");let buf="",attesa=null;
sf.stdout.on("data",d=>{buf+=d;if(attesa&&/bestmove/.test(buf)){const t=buf;buf="";const f=attesa;attesa=null;f(t)}});
const uci=c=>new Promise(r=>{attesa=r;buf="";sf.stdin.write(c+"\n")});
sf.stdin.write("uci\nsetoption name Threads value 4\nsetoption name Hash value 128\nisready\n");
const punti=(t,pv)=>{const righe={};for(const m of t.matchAll(/multipv (\d+) .*?score (cp|mate) (-?\d+).*? pv (\S+)/g))righe[m[1]]={m:m[4],s:m[2]==="mate"?(+m[3]>0?100000-+m[3]:-100000-+m[3]):+m[3]};return Object.values(righe).sort((a,b)=>b.s-a.s).slice(0,pv)};
const scrivi=s=>s>50000?`#${100000-s}`:s<-50000?`#-${100000+s}`:(s/100).toFixed(2);
const UNICA=/\bunic[ao]\b|ogni altra mossa|le altre mosse|tutte le altre|nessun'altra/i;
let n=0,seg=0;
for(const e of E){
  const g=new Chess(e.fen);
  for(let k=0;k<e.mosse.length;k++){
    const u=e.mosse[k];
    if(k>=e.da&&(k-e.da)%2===0&&!g.game_over()){
      n++;sf.stdin.write("setoption name MultiPV value 2\n");
      const rr=punti(await uci(`position fen ${g.fen()}\ngo movetime ${TEMPO}`),2);
      let att=rr.find(x=>x.m===u)?.s;
      if(att===undefined){sf.stdin.write("setoption name MultiPV value 1\n");att=punti(await uci(`position fen ${g.fen()}\ngo movetime ${TEMPO} searchmoves ${u}`),1)[0]?.s}
      const best=rr[0].s,san=x=>{const c=new Chess(g.fen());return c.move({from:x.slice(0,2),to:x.slice(2,4),promotion:x[4]})?.san||x};
      const grave=(best>50000&&att<400)||(best>=250&&att<100)||(best>-150&&best<250&&best-att>=150)||(best-att>=400&&att<600);
      if(grave&&u!==rr[0].m){seg++;console.log(`✗ ${e.dove} [${k}]: attesa ${san(u)} ${scrivi(att)}, migliore ${san(rr[0].m)} ${scrivi(best)}`)}
      if(k===e.da){
        const altra=rr.find(x=>x.m.slice(0,4)!==u.slice(0,4)&&!e.accettate.some(a=>a.slice(0,4)===x.m.slice(0,4)));
        if(altra&&UNICA.test(e.testo)&&((att>50000&&altra.s>50000)||(att<50000&&att>=200&&altra.s>=att-150)||(att<50000&&att<200&&Math.abs(altra.s-att)<60))){seg++;console.log(`? ${e.dove}: il testo dice che conta solo ${san(u)} (${scrivi(att)}), ma ${san(altra.m)} vale ${scrivi(altra.s)}`)}
        if(altra&&att>50000&&altra.s===att){const c=new Chess(g.fen());c.move({from:altra.m.slice(0,2),to:altra.m.slice(2,4),promotion:altra.m[4]});if(!c.in_checkmate()){seg++;console.log(`= ${e.dove}: anche ${san(altra.m)} dà matto in ${100000-att} e non è fra le mosse accettate`)}}
      }
    }
    if(!g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]})){console.log(`✗ ${e.dove}: mossa illegale ${u}`);seg++;break}
  }
}
sf.stdin.write("quit\n");
console.log(`${E.length} esercizi, ${n} mosse controllate, ${seg} segnalazioni`);
