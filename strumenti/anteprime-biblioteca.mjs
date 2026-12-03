/* Prepara public/dati/biblioteca/anteprime.json: per ogni argomento le posizioni e le partite d'esempio
   e una breve sequenza di mosse per l'anteprima animata; per ogni partita la sua anteprima.
   Uso: node strumenti/anteprime-biblioteca.mjs */
import fs from "node:fs";
import ChessMod from "chess.js";
import {PARTITE} from "../src/areas/biblioteca/partite.js";
import {sezioneDi,epocaDi} from "../src/areas/biblioteca/sezioni.js";
import {blocchi,leggiDiagramma} from "../src/areas/biblioteca/testo.js";
import {reSenzaTrattoSottoScacco} from "./re-sotto-scacco.mjs";
const Chess=ChessMod.Chess||ChessMod;
const D="public/dati/biblioteca/";
const A=JSON.parse(fs.readFileSync(D+"argomenti.json","utf8"));
const X=JSON.parse(fs.readFileSync(D+"posizioni.json","utf8"));
const SCHEDE=Object.fromEntries(JSON.parse(fs.readFileSync("public/dati/aperture/schede.json","utf8")).schede.map(s=>[s.id,s]));
const P=[...PARTITE,...JSON.parse(fs.readFileSync(D+"partite.json","utf8")).filter(p=>!PARTITE.some(x=>x.id===p.id))];

/* Partite senza «argomento» nei dati: a quali argomenti fanno da esempio. */
const EXTRA_PARTITE={
  "legal-saint-brie-1750":["trappole-apertura","inchiodatura","matti-miniatura"],
  "morphy-brunswick-1858":["vantaggio-di-sviluppo","inchiodatura","aperture-prime"],
  "anderssen-kieseritzky-1851":["attacco-con-sacrificio","trappole-apertura"],
  "anderssen-dufresne-1852":["attacco-con-sacrificio","scacco-doppio"],
  "byrne-fischer-1956":["scacco-scoperta","combinazioni-due-mosse"],
  "reti-tartakower-1910":["matti-miniatura","attacco-re-base"],
  "lasker-thomas-1912":["attacco-con-sacrificio","attrazione"],
  "rotlewi-rubinstein-1907":["attacco-con-sacrificio","lunghe-diagonali"],
  "fischer-spassky-1972-6":["medio-gioco-piano","repertorio-base"],
  "kasparov-topalov-1999":["calcolo-profondo","re-al-centro"]
};

/* Esempi scelti a mano: argomenti che non hanno posizioni (o partite) adatte per tema. */
const ESEMPI_POS={"mossa-intermedia":["inter-1","inter-2","inter-3","inter-4","inter-5","inter-6"],"problemistica":["prob-pea-1","prob-wil-1","prob-mer-1","prob-hea-19","prob-pea-3","prob-mer-2"],"matto-donna-re": ["ill-matto-donna-re-1", "ill-matto-donna-re-2", "ill-matto-donna-re-3"], "matto-torre-re": ["ill-matto-torre-re-1", "ill-matto-torre-re-2", "ill-matto-torre-re-3"], "matto-due-torri": ["ill-matto-due-torri-1", "ill-matto-due-torri-2", "ill-matto-due-torri-3"], "matto-due-alfieri": ["ill-matto-due-alfieri-1", "ill-matto-due-alfieri-2", "ill-matto-due-alfieri-3"], "matto-alfiere-cavallo": ["ill-matto-alfiere-cavallo-1", "ill-matto-alfiere-cavallo-2"], "patta": ["ill-patta-stallo-1", "ill-patta-stallo-2", "ill-patta-stallo-3"], "storia-origini": ["ill-matto-arabo"], "studi-artistici": ["ill-studio-reti", "ill-studio-saavedra"]};
const TEMI_ESEMPI={"valore-pezzi":["advantage"],"compensazione":["sacrifice"],"risorse-di-patta":["equality"],"valutare":["equality","advantage","crushing"],"finali-tablebase":["endgame","pawnEndgame","rookEndgame"],"problemistica":["mateIn2","mateIn3"],"notazione":["mateIn1"],"notazione-descrittiva":["mateIn1"],"glossario":["mateIn1"]};
const ESEMPI_PARTITE={
  "strutture-pedonali-intro":["botvinnik-vidmar-1936","nimzowitsch-salwe-1911","karpov-dolmatov-1980"],
  "colonne-aperte":["botvinnik-lilienthal-1936","fischer-reshevsky-1962","reshevsky-capablanca-1935"],
  "valutare":["fischer-spassky-1972-6","lasker-capablanca-1921"],
  "sviluppo-centro":["morphy-brunswick-1858","carlsen-jakovenko-2009"],
  "arrocco-sicurezza":["lasker-thomas-1912","alekhine-winter-1932"],
  "tempo-ed-errori":["geller-kotov-1955","carlsen-jakovenko-2009"],
  "psicologia-torneo":["kasparov-topalov-1999","fischer-spassky-1972-6"],
  "analisi-partite":["kasparov-topalov-1999","fischer-spassky-1972-6","rotlewi-rubinstein-1907"],
  "preparazione-aperture":["fischer-spassky-1972-6","kasparov-karpov-1990"],
  "cuneo-di-pedone":["kasparov-ivanchuk-1995","chigorin-tarrasch-1893"],
  "attacco-di-minoranza":["reshevsky-myagmarsuren-1967","zs-polgar-bonsch-1990"],
  "migliorare-pezzo-peggiore":["matulovic-marjanovic-1979","pachman-szabo-1947"],
  "alfiere-buono-finali":["keres-botvinnik-1948","tarrasch-teichmann-1912"],
  "squilibri-posizionali":["szabo-smyslov-1956","fischer-petrosian-1971"],
  "scacchi-come-lotta":["lasker-tarrasch-1923","lasker-janowsky-1909"],
  "punti-deboli-e-forti":["alekhine-yates-1922","karpov-kasparov-1985"],
  "attacco-togliere-ostacoli":["lasker-thomas-1912","rotlewi-rubinstein-1907"],
  "tre-condizioni-attacco":["anderssen-kieseritzky-1851","alekhine-winter-1932"],
  "valore-delle-case":["yates-nimzowitsch-1926","fischer-bolbochan-1962"],
  "risorse-di-patta":["em-lasker-ed-lasker-1924","kasparov-petrosian-1981"],
  "pezzi-tagliati-fuori":["samisch-nimzowitsch-1923"],
  "compensazione":["spassky-petrosian-1969","boleslavsky-flohr-1950","chernin-miles-1985"],
  "difendere-posizione-peggiore":["kasparov-petrosian-1981","spielmann-keres-1938","em-lasker-ed-lasker-1924"],
  "regole-di-torneo":["spassky-petrosian-1969"],
  "storia-nuovi-scacchi":["legal-saint-brie-1750"],
  "storia-philidor-modenesi":["legal-saint-brie-1750"],
  "storia-ottocento":["anderssen-kieseritzky-1851","anderssen-dufresne-1852","morphy-brunswick-1858","englisch-steinitz-1883"]
};
/* Temi troppo generici per scegliere posizioni d'esempio. */
const GENERICI=new Set(["middlegame","opening","advantage","crushing","equality","endgame","long","veryLong","sacrifice","quietMove","defensiveMove"]);
/* Materiale richiesto (pezzi diversi dai Re, per colore che vince) per alcuni finali. */
const MATERIALE={"matto-donna-re":"Q/","matto-torre-re":"R/","matto-due-torri":"RR/","matto-due-alfieri":"BB/","matto-alfiere-cavallo":"BN/"};

/* Diagrammi scritti a mano per gli argomenti di base (posizione e, se c'è, la sequenza dell'anteprima). */
const MANUALI={
  "storia-medioevo":{f:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",m:["g1f3","g8f6","b1c3","b8c6","f3e5","c6e5"]},
  "storia-automa-turco":{f:"k7/8/8/8/8/8/8/K1N5 w - - 0 1",m:["c1a2","a8b8","a2b4","b8c8","b4a6","c8d8","a6b8","d8e8","b8c6","e8f8","c6d8","f8g8","d8e6","g8h8","e6f8","h8g7","f8h7","g7g8","h7g5"]},
  "movimento-pezzi":{f:"4k3/8/8/8/3N4/8/8/4K3 w - - 0 1",m:["d4e6","e8e7","e6c5","e7d6","c5e4","d6e6"]},
  "notazione":{f:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",m:["e2e4","e7e5","g1f3","b8c6","f1b5","a7a6"]},
  "valore-delle-case":{f:"N3k3/8/8/8/4N3/8/8/4K3 w - - 0 1",m:[]},
  "regole-di-torneo":{f:"r3k2r/pppq1ppp/8/8/8/8/PPPQ1PPP/R3K2R w KQkq - 0 1",m:["e1g1","e8c8"]},
  "scacchiera":{f:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",m:[]},
  "storia-scuole-italiana-spagnola":{f:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",m:["e2e4","e7e5","g1f3","b8c6","f1c4","g8f6","f3g5","d7d5","e4d5","f6d5","g5f7"]},
  "valore-pezzi":{f:"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",m:["f3e5","c6e5","d2d4","e5c6"]},
  "patta":{f:"7k/8/6K1/8/8/8/8/5Q2 w - - 0 1",m:["f1f7"]},
  "matto-donna-re":{f:"6k1/8/6K1/8/8/8/8/3Q4 w - - 0 1",m:["d1d8"]},
  "matto-torre-re":{f:"6k1/8/6K1/8/8/8/8/R7 w - - 0 1",m:["a1a8"]},
  "matto-due-torri":{f:"6k1/R7/8/8/8/8/8/1R4K1 w - - 0 1",m:["b1b8"]},
  "matto-due-alfieri":{f:"1B5k/8/6K1/3B4/8/8/8/8 w - - 0 1",m:["b8e5"]},
  "matto-alfiere-cavallo":{f:"1B5k/4N3/6K1/8/8/8/8/8 w - - 0 1",m:["b8e5"]},
  "sviluppo-centro":{f:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",m:["e2e4","e7e5","g1f3","b8c6","f1c4","f8c5","d2d3","g8f6"]},
  "arrocco-sicurezza":{f:"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 1 5",m:["e1g1","e8g8"]},
};
/* le anteprime scritte a mano devono partire da una posizione legale */
for(const [id,x] of Object.entries(MANUALI))if(reSenzaTrattoSottoScacco(x.f))throw new Error(`anteprima ${id}: il Re del lato che non ha il tratto è già sotto scacco (${x.f})`);
/* argomenti la cui scheda usa il disegno della sezione invece della scacchiera (la posizione iniziale si ripeterebbe) */
const ARTE=new Set([]);
/* Puzzle Lichess (CC0) scelti per argomenti senza un tema Lichess nei file di Allenamento. */
const LICHESS_EXTRA=fs.existsSync(D+"esempi-lichess.json")?JSON.parse(fs.readFileSync(D+"esempi-lichess.json","utf8")):{};
const RATING=[700,900,1100,1350,1650,1950,2250];
/* temi Lichess divisi per difficoltà in <tema>/<k>.json, temi delle aperture in un file solo */
const cartellaPZ=t=>"public/dati/allenamento/puzzle/"+t;
const esisteTema=t=>fs.existsSync(cartellaPZ(t))||fs.existsSync(cartellaPZ(t)+".json");
const righeTema=t=>fs.existsSync(cartellaPZ(t))?fs.readdirSync(cartellaPZ(t)).flatMap(f=>JSON.parse(fs.readFileSync(cartellaPZ(t)+"/"+f,"utf8"))):JSON.parse(fs.readFileSync(cartellaPZ(t)+".json","utf8"));
const lichess=(tema,liv)=>{if(!esisteTema(tema))return [];
  const r=righeTema(tema).map(([id,fen,mosse,rating])=>{const g=new Chess(fen),m=mosse.split(" ");g.move({from:m[0].slice(0,2),to:m[0].slice(2,4),promotion:m[0][4]});return {id:"lc-"+id,f:g.fen(),m:m.slice(1),r:rating}});
  return r.sort((a,b)=>Math.abs(a.r-RATING[liv])-Math.abs(b.r-RATING[liv])).slice(0,4)};

/* Anteprima di un'apertura: le mosse che la definiscono (scheda dell'Allenamento), mostrate alla fine. */
const daApertura=a=>{const sc=SCHEDE[a.apertura]||SCHEDE[a.id.replace(/^ap-/,"")];if(!sc)return null;
  const g=new Chess(),m=[];for(const x of sc.m.split(" ")){const r=g.move(x,{sloppy:true});if(!r)throw new Error(a.id+" "+x);m.push(r.from+r.to+(r.promotion||""))}
  return {f:new Chess().fen(),m,k:m.length,o:"w"}};
/* Ultima risorsa: il primo diagramma dell'articolo (al massimo 8 mosse). */
const daArticolo=a=>{const d=blocchi(a.spiegazione).find(b=>b.t==="dia");if(!d)return null;
  const {pos}=leggiDiagramma(d.x),m=pos.slice(1,9).map(p=>p.ultima.join(""));
  return {f:d.x.fen,m,k:0,o:d.x.lato}};
/* Finali senza esempi adatti tra le posizioni e i puzzle (i temi generici porterebbero finali diversi): solo il diagramma dell'articolo. */
const DA_ARTICOLO=new Set(["torre-cavallo-contro-torre","donna-contro-torre-e-pedone"]);
const giocata=(p)=>{const g=new Chess(),fens=[g.fen()],u=[];for(const m of p.mosse.split(" ")){const r=g.move(m,{sloppy:true});if(!r)throw new Error(p.id+" "+m);u.push(r.from+r.to+(r.promotion||""));fens.push(g.fen())}return {fens,u}};
const pezzi=fen=>fen.split(" ")[0].replace(/[^a-zA-Z]/g,"");
const firma=fen=>{const s=pezzi(fen),w=[...s].filter(c=>/[QRBNP]/.test(c)).sort().join(""),b=[...s].filter(c=>/[qrbnp]/.test(c)).sort().join("").toUpperCase();return [w+"/"+b,b+"/"+w]};

const out={arg:{},par:{}};
const cacheG={};
for(const p of P){
  const {fens,u}=giocata(p);cacheG[p.id]={fens,u};
  const n=u.length,da=Math.max(0,n-10);
  out.par[p.id]={f:fens[da],m:u.slice(da),k:n-da,o:"w"};
}
/* momento chiave di una partita: la mossa commentata più vicina a metà partita (almeno dalla decima semimossa) */
const chiave=p=>{const n=cacheG[p.id].u.length,note=Object.keys(p.note||{}).map(Number).filter(x=>x>=10&&x<=n);
  if(!note.length)return Math.min(n,Math.max(10,Math.round(n*.6)));return note.sort((a,b)=>Math.abs(a-n*.6)-Math.abs(b-n*.6))[0]};

for(const a of A){
  const sez=sezioneDi(a);
  if(DA_ARTICOLO.has(a.id)){const d=daArticolo(a);out.arg[a.id]=d?{p:d}:{};continue}
  /* partite collegate */
  let par=P.filter(p=>p.argomento===a.id||(EXTRA_PARTITE[p.id]||[]).includes(a.id));
  const ep=["partite-romantiche","partite-classiche","partite-moderne","partite-contemporanee"].includes(a.id);
  if(ep)par=P.filter(p=>epocaDi(p.anno)?.arg===a.id).sort((x,y)=>Object.keys(y.note||{}).length-Object.keys(x.note||{}).length);
  par=[...par,...(ESEMPI_PARTITE[a.id]||[]).map(id=>P.find(p=>p.id===id)).filter(p=>p&&!par.includes(p))];
  par=par.slice(0,ep?8:6);
  /* posizioni collegate */
  const temi=TEMI_ESEMPI[a.id]||a.temi.filter(t=>!GENERICI.has(t));
  let pos=[];
  if(ESEMPI_POS[a.id])pos=ESEMPI_POS[a.id].map(id=>X.find(x=>x.id===id));
  else if(TEMI_ESEMPI[a.id]&&TEMI_ESEMPI[a.id].length>1){const per=Math.ceil(6/TEMI_ESEMPI[a.id].length);pos=TEMI_ESEMPI[a.id].flatMap(t=>X.filter(x=>x.tema===t).map(x=>({x,d:Math.abs((x.livello??a.livello)-a.livello)+(x.spiegazione?0:2)})).sort((p,q)=>p.d-q.d||p.x.id.localeCompare(q.x.id)).slice(0,per).map(o=>o.x))}
  else if(MATERIALE[a.id])pos=X.filter(x=>firma(x.fen).includes(MATERIALE[a.id]));
  else if(temi.length){
    pos=X.filter(x=>temi.includes(x.tema));
    if(sez==="finali")pos=pos.filter(x=>pezzi(x.fen).length<=12);
  }
  pos=pos.map(x=>({x,d:Math.abs((x.livello??a.livello)-a.livello)+(x.spiegazione?0:2)+(temi[0]===x.tema?0:.5)}))
    .sort((p,q)=>p.d-q.d||p.x.id.localeCompare(q.x.id)).slice(0,6).map(o=>o.x);
  const e={};
  if(pos.length)e.pos=pos.map(x=>x.id);
  if(par.length)e.par=par.map(p=>p.id);
  /* anteprima: la prima posizione (con la soluzione) oppure il momento chiave della prima partita */
  if(LICHESS_EXTRA[a.id]){e.lic=LICHESS_EXTRA[a.id].map(([id,fen,mosse,r])=>{const g=new Chess(fen),m=mosse.split(" ");g.move({from:m[0].slice(0,2),to:m[0].slice(2,4),promotion:m[0][4]});return {id:"lc-"+id,f:g.fen(),m:m.slice(1),r,t:"intermezzo"}})}
  else if(!pos.length&&!MANUALI[a.id]){const t=temi.find(esisteTema);if(t){e.lic=lichess(t,a.livello).map(x=>({...x,t}))}}
  const ap=a.id.startsWith("ap-")?daApertura(a):null;
  if(ap)e.p=ap;
  else if(MANUALI[a.id])e.p={...MANUALI[a.id],k:MANUALI[a.id].m.length,o:"w",...(ARTE.has(a.id)?{art:1}:{})};
  else if(pos.length){const x=pos[0];e.p={f:x.fen,m:String(x.soluzione||"").split(/[ ,]+/).filter(Boolean).slice(0,6),k:0}}
  else if(e.lic?.length){const x=e.lic[0];e.p={f:x.f,m:x.m.slice(0,6),k:0}}
  else if(par.length){const p=par[0],{fens,u}=cacheG[p.id],k=chiave(p),da=Math.max(0,k-8);e.p={f:fens[da],m:u.slice(da,k),k:k-da,o:"w"}}
  if(!e.p){const d=daArticolo(a);if(d)e.p=d}
  out.arg[a.id]=e;
}
/* verifica: tutte le mosse delle anteprime sono legali */
for(const v of [...Object.values(out.arg).map(e=>e.p).filter(Boolean),...Object.values(out.par)]){const g=new Chess(v.f);for(const m of v.m){if(!g.move({from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]}))throw new Error("illegale "+v.f+" "+m)}}
fs.writeFileSync(D+"anteprime.json",JSON.stringify(out));
const senza=A.filter(a=>!out.arg[a.id].p).map(a=>a.id);
console.log("argomenti",A.length,"con anteprima",A.length-senza.length,"partite",P.length,"byte",fs.statSync(D+"anteprime.json").size);
console.log("senza anteprima:",senza.join(" "));
