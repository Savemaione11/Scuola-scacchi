/* Controllo dei contenuti dell'app: fonti rimaste per errore, doppioni, ordine progressivo, diagrammi.
   node strumenti/controllo-contenuti.mjs            riepilogo numerico
   node strumenti/controllo-contenuti.mjs --dettagli elenco di ogni segnalazione
   node strumenti/controllo-contenuti.mjs --json     riepilogo in JSON (per confronti prima/dopo)
   Esce con codice 1 se trova errori bloccanti (FEN non valide, mosse illegali, id inesistenti, link rotti). */
import fs from "node:fs";
import path from "node:path";
import {pathToFileURL} from "node:url";
import {Chess} from "chess.js";
import {blocchi,leggiDiagramma} from "../src/areas/biblioteca/testo.js";
import {problemiFen} from "./re-sotto-scacco.mjs";

const R=new URL("..",import.meta.url).pathname;
const leggi=f=>JSON.parse(fs.readFileSync(path.join(R,f),"utf8"));
const dettagli=process.argv.includes("--dettagli"),comeJson=process.argv.includes("--json");
const S={};const D={};
const segnala=(cat,msg)=>{S[cat]=(S[cat]||0)+1;(D[cat]=D[cat]||[]).push(msg)};
const conta=(cat,n)=>{S[cat]=n};

/* ---------- dati ---------- */
const A=leggi("public/dati/biblioteca/argomenti.json");
const P=leggi("public/dati/biblioteca/posizioni.json");
const G=leggi("public/dati/biblioteca/partite.json");
const O=leggi("public/dati/biblioteca/ordine.json");
const SCH=leggi("public/dati/aperture/schede.json");
const IDEE=leggi("public/dati/aperture/idee.json");
const imp=f=>import(pathToFileURL(path.join(R,f)).href);
const {CAPITOLI,TUTTE}=await imp("src/areas/scuola/curriculum.js");
const {SEZIONI,sezioneDi,FUORI}=await imp("src/areas/biblioteca/sezioni.js");
const LEZ={};
for(const f of fs.readdirSync(path.join(R,"src/areas/scuola/lessons")).filter(f=>f.endsWith(".js")&&f!=="index.js")){
  try{LEZ[f.slice(0,-3)]=(await imp("src/areas/scuola/lessons/"+f)).default}catch(e){segnala("lezioni non caricabili",`${f}: ${e.message}`)}
}
const per=Object.fromEntries(A.map(a=>[a.id,a]));
conta("voci Biblioteca",A.length);conta("posizioni",P.length);conta("partite",G.length);conta("lezioni",Object.keys(LEZ).length);

/* ---------- testi da controllare: [dove, testo] ---------- */
const testi=[];
const T=(dove,t)=>{if(t&&typeof t==="string")testi.push([dove,t])};
const tuttiTesti=(dove,x)=>{if(typeof x==="string")T(dove,x);else if(Array.isArray(x))x.forEach((y,i)=>tuttiTesti(dove,y));else if(x&&typeof x==="object")for(const k in x){if(k==="fonte")continue;tuttiTesti(dove,x[k])}};
A.forEach(a=>tuttiTesti("biblioteca/"+a.id,{t:a.titolo,d:a.descrizione,s:a.spiegazione}));
P.forEach(p=>tuttiTesti("posizione/"+p.id,{t:p.titolo,s:p.spiegazione}));
G.forEach(g=>tuttiTesti("partita/"+g.id,{t:g.titolo,i:g.intro,n:g.note}));
tuttiTesti("aperture/schede",SCH);tuttiTesti("aperture/idee",IDEE);
for(const [id,l] of Object.entries(LEZ))tuttiTesti("lezione/"+id,l);
for(const f of ["src/areas/allenamento/finali-dati.js","src/areas/gioca/posizioni.js","src/areas/scuola/curriculum.js","src/areas/scuola/extra.js"])
  T(f,fs.readFileSync(path.join(R,f),"utf8").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,""));

/* ---------- 1. nomi di fonti ----------
   Autori e titoli dei libri e dei siti usati per scrivere i contenuti, più le parole che rimandano a una fonte.
   I nomi dei giocatori, delle aperture e della storia (Capablanca in una partita, Difesa Tarrasch, Lucena) restano. */
const FONTI=[
  /\bSande\b/,/\bMason\b/,/\bMurray\b/,/\bPearson\b/,/\bOstrovsk/i,/\bZnosko/i,/\bKling\b/,/\bChadwick\b/,/\bCarpenter\b/,
  /\bO'?Donnell\b/,/\bGianutio\b/,/\bAsperling\b/,/\bL[oö]wenthal\b/,/\bFiske\b/,/\bEllis\b/,/\bYoung\b/,
  /Chess in Schools/i,/\bCSC\b/,/Wiki(books|livres|pedia)/i,/Educachess/i,/learningchess/i,/Schach lernen/i,/Gubbio/i,/chess\.com/i,/ChessBase/i,
  /Chess Fundamentals/i,/Common Sense in Chess/i,/Modern Chess Instructor/i,/Chess Sparks/i,/Middle Game in Chess/i,/Art of Chess/i,
  /Chess Euclid/i,/Minor Tactics/i,/Text-?Book/i,/Chess Made Easy/i,/Teaching Manual/i,/Workbook/i,/Strategic Themes/i,
  /Basic (Checkmates|Tactics|Endgames)/i,/Brilliant Moves/i,/Tower of Hercules/i,/Tales Between/i,/Simple Scandinavian/i,/My System/i,
  /\bpag\.\s*\d/i,/\bpp?\.\s*\d/,/\bvol\.\s*\d/i,/\bcap\.\s*\d/i,/\bfonti?\b/i,/\bRiferimenti\b/,/\bBibliografia\b/i,
  /\btratt[oaie] da\b/i,/\bsecondo il (libro|manuale|testo)\b/i,/\bnel (libro|manuale)\b/i,/\bl'autore\b/i,/\bil curatore\b/i,/\bcommentatore\b/i,
  /\b(libro|libri|atti) d(el|ei) torne/i,/\bdiagramma \d+/i,/\besercizio \d+ del/i,/\bposizione \d+ del/i,/\butente Lichess\b/i,/\bin Hastings\b/,
  /\bcome (scrive|insegna|spiega|consiglia|diceva|scriveva|suggerisce)\b/i,/\b(scrive|insegna|spiega|scriveva) [A-Z][a-z]+\b/
];
/* usi legittimi: «fonte» nel senso comune, nomi di giocatori nelle partite */
const LEGITTIMI=[/fonte di (molte|gioco|controgioco|guai|debolezz|forza|vantaggi|problemi|errori|idee|pericolo|attività)/i,/fonte (principale|continua|costante) di/i,/Paul Morphy/];
for(const [dove,t] of testi){
  for(const re of FONTI){
    const g=new RegExp(re.source,re.flags.includes("g")?re.flags:re.flags+"g");let m;
    while((m=g.exec(t))){
      const ctx=t.slice(Math.max(0,m.index-60),m.index+m[0].length+60).replace(/\s+/g," ");
      if(LEGITTIMI.some(l=>l.test(ctx)))continue;
      segnala("1. possibili nomi di fonti",`${dove} [${re.source.slice(0,28)}]: «…${ctx}…»`);
    }
  }
}
/* file privati o testi grezzi dei libri nel repository */
const tracciati=fs.readdirSync(R,{recursive:true}).filter(f=>!/^(node_modules|dist|\.git)\b/.test(f));
for(const f of tracciati)if(/\.(pdf|epub|djvu|zip)$/i.test(f)||/(^|\/)(libri|privato|testo2?)\//.test(f))segnala("1. file privati nel repo",f);

/* ---------- 2. doppioni ---------- */
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\b(il|lo|la|i|gli|le|un|una|di|del|della|dei|delle|e|a|in)\b/g," ").replace(/\s+/g," ").trim();
const parole=s=>new Set(norm(s).split(" ").filter(w=>w.length>3));
const jac=(a,b)=>{let n=0;for(const x of a)if(b.has(x))n++;return n/(a.size+b.size-n||1)};
/* voci con lo stesso titolo o titolo quasi uguale */
for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
  const x=A[i],y=A[j];
  if(norm(x.titolo)===norm(y.titolo))segnala("2. voci con lo stesso titolo",`${x.id} = ${y.id} («${x.titolo}»)`);
  else{const s=jac(parole(x.spiegazione),parole(y.spiegazione));if(s>0.45)segnala("2. voci molto simili",`${x.id} ~ ${y.id} (${s.toFixed(2)})`)}
}
/* sezioni ripetute dentro una voce e paragrafi ripetuti */
const paragrafi=new Map();
for(const a of A){
  const b=blocchi(a.spiegazione),tit=b.filter(x=>x.t==="h").map(x=>norm(x.x));
  tit.forEach((t,i)=>{if(tit.indexOf(t)!==i)segnala("2. sezioni ripetute in una voce",`${a.id}: «${t}»`)});
  const ps=b.filter(x=>x.t==="p"||x.t==="box"||x.t==="warn").map(x=>x.x);
  for(let i=0;i<ps.length;i++){
    const k=norm(ps[i]);if(k.length>60){if(!paragrafi.has(k))paragrafi.set(k,[]);paragrafi.get(k).push(a.id)}
    for(let j=i+1;j<ps.length;j++){const s=jac(parole(ps[i]),parole(ps[j]));if(s>0.6&&parole(ps[i]).size>8)segnala("2. paragrafi quasi uguali nella stessa voce",`${a.id}: «${ps[i].slice(0,70)}…» (${s.toFixed(2)})`)}
  }
  /* diagrammi uguali nella stessa voce */
  const dia=b.filter(x=>x.t==="dia").map(x=>x.x.fen.split(" ").slice(0,4).join(" ")+"|"+x.x.mosse.map(m=>m.san).join(" "));
  dia.forEach((d,i)=>{if(dia.indexOf(d)!==i)segnala("2. diagrammi ripetuti in una voce",`${a.id}: ${d.slice(0,60)}`)});
}
for(const [k,ids] of paragrafi)if(ids.length>1)segnala("2. paragrafi identici in voci diverse",`${[...new Set(ids)].join(", ")}: «${k.slice(0,70)}…»`);
/* posizioni duplicate (stessa disposizione, stesso tratto) */
const chiave=f=>f.split(" ").slice(0,2).join(" ");
const perFen=new Map();P.forEach(p=>{const k=chiave(p.fen);if(!perFen.has(k))perFen.set(k,[]);perFen.get(k).push(p.id)});
for(const [k,ids] of perFen)if(ids.length>1)segnala("2. posizioni duplicate",`${ids.join(", ")} (${k})`);
const spiegaz=new Map();P.forEach(p=>{const k=String(p.spiegazione).trim();if(k.length>40){if(!spiegaz.has(k))spiegaz.set(k,[]);spiegaz.get(k).push(p.id)}});
for(const [k,ids] of spiegaz)if(ids.length>1)segnala("2. (informativo) posizioni con spiegazione identica",`${ids.join(", ")}: «${k.slice(0,60)}…»`);
/* partite duplicate */
const perMosse=new Map();G.forEach(g=>{const k=g.mosse.trim();if(!perMosse.has(k))perMosse.set(k,[]);perMosse.get(k).push(g.id)});
for(const [,ids] of perMosse)if(ids.length>1)segnala("2. partite duplicate",ids.join(", "));
/* puzzle duplicati tra i file dei temi: lo stesso puzzle può stare in più temi (va bene), ma non due volte nello stesso */
const PZ=path.join(R,"public/dati/allenamento/puzzle");
const temiPZ=fs.readdirSync(PZ).filter(f=>(f.endsWith(".json")&&f!=="indice.json"&&f!=="fasce.json")||fs.statSync(path.join(PZ,f)).isDirectory());
for(const f of temiPZ){
  const dir=path.join(PZ,f),righe=fs.statSync(dir).isDirectory()?fs.readdirSync(dir).flatMap(x=>JSON.parse(fs.readFileSync(path.join(dir,x)))):JSON.parse(fs.readFileSync(dir));const visti=new Set();
  for(const r of righe){const id=Array.isArray(r)?r[0]:r.id;if(visti.has(id))segnala("2. puzzle ripetuti nello stesso tema",`${f}: ${id}`);visti.add(id)}
}
/* lezioni con lo stesso titolo */
const titLez=new Map();for(const [id,l] of Object.entries(LEZ)){const k=norm(l.titolo||id);if(!titLez.has(k))titLez.set(k,[]);titLez.get(k).push(id)}
for(const [,ids] of titLez)if(ids.length>1)segnala("2. lezioni con lo stesso titolo",ids.join(", "));

/* ---------- 3. ordine progressivo e collegamenti ---------- */
for(const a of A){
  for(const q of a.prerequisiti||[]){
    if(!per[q]){segnala("3. prerequisiti inesistenti",`${a.id} → ${q}`);continue}
    if(q===a.id)segnala("3. prerequisiti circolari",`${a.id} richiede se stessa`);
    if(per[q].livello>a.livello)segnala("3. prerequisito di livello più alto",`${a.id} (liv. ${a.livello}) → ${q} (liv. ${per[q].livello})`);
  }
  if(a.apertura&&!SCH.some?.(s=>s.id===a.apertura)&&!(SCH.schede||[]).some(s=>s.id===a.apertura))segnala("3. scheda di apertura inesistente",`${a.id} → ${a.apertura}`);
}
/* cicli */
const stato={};const visita=(id,pila)=>{if(stato[id]===2)return;if(stato[id]===1){segnala("3. prerequisiti circolari",[...pila,id].join(" → "));return}
  stato[id]=1;for(const q of per[id]?.prerequisiti||[])if(per[q])visita(q,[...pila,id]);stato[id]=2};
A.forEach(a=>visita(a.id,[]));
/* ordine nella sezione: lo stesso calcolo di src/areas/biblioteca/dati.js */
A.forEach(a=>{a.sez=sezioneDi(a)});
const posizione={};
for(const s of [...SEZIONI.map(s=>s.id),FUORI]){
  const g=A.filter(a=>a.sez===s),fatto=new Set(),out=[];
  (O[s]||[]).map(id=>per[id]).filter(a=>a&&a.sez===s).forEach(a=>{if(!fatto.has(a.id)){fatto.add(a.id);out.push(a)}});
  const vis=a=>{if(fatto.has(a.id))return;fatto.add(a.id);(a.prerequisiti||[]).map(id=>per[id]).filter(b=>b&&b.sez===s&&b.livello<=a.livello).sort((x,y)=>x.livello-y.livello).forEach(vis);out.push(a)};
  [...g].sort((x,y)=>x.livello-y.livello).forEach(vis);
  out.forEach((a,i)=>posizione[a.id]=[s,i]);
}
for(const a of A)for(const q of a.prerequisiti||[]){
  const pa=posizione[a.id],pq=posizione[q];
  if(pa&&pq&&pa[0]===pq[0]&&pq[1]>pa[1])segnala("3. voce prima del suo prerequisito (stessa sezione)",`${a.id} (n. ${pa[1]+1}) prima di ${q} (n. ${pq[1]+1})`);
}
for(const [s,ids] of Object.entries(O)){
  ids.forEach((id,i)=>{if(!per[id])segnala("3. id inesistenti in ordine.json",`${s}: ${id}`);else if(per[id].sez!==s)segnala("3. voci di ordine.json in un'altra sezione",`${s}: ${id} (è in ${per[id].sez})`);if(ids.indexOf(id)!==i)segnala("3. id ripetuti in ordine.json",`${s}: ${id}`)});
}
for(const s of SEZIONI)for(const id of s.ids)if(!per[id])segnala("3. id inesistenti in sezioni.js",`${s.id}: ${id}`);
/* collegamenti tra voci dentro i testi (#biblioteca/a/<id>, #scuola/<id>) */
for(const [dove,t] of testi){
  for(const m of t.matchAll(/#biblioteca\/a\/([a-z0-9-]+)/g))if(!per[m[1]])segnala("3. link rotti",`${dove} → #biblioteca/a/${m[1]}`);
  for(const m of t.matchAll(/#scuola\/([a-z0-9-]+)/g))if(!LEZ[m[1]]&&!/^verifica-\d+$/.test(m[1]))segnala("3. link rotti",`${dove} → #scuola/${m[1]}`);
}
/* Scuola: ogni lezione nel percorso esiste, nessuna ripetuta; collegamenti voce → lezione */
const nelPercorso=TUTTE.map(x=>x.id);
nelPercorso.forEach((id,i)=>{if(!LEZ[id])segnala("3. lezioni del percorso senza file",id);if(nelPercorso.indexOf(id)!==i)segnala("3. lezioni ripetute nel percorso",id)});
for(const id of Object.keys(LEZ))if(!nelPercorso.includes(id))segnala("3. lezioni fuori dal percorso",id);
conta("lezioni nel percorso",nelPercorso.length);conta("capitoli",CAPITOLI.length);
/* una lezione viene dopo le lezioni che sono prerequisiti della voce con lo stesso id */
const numLez=Object.fromEntries(TUTTE.map(x=>[x.id,x.num]));
for(const x of TUTTE)for(const q of per[x.id]?.prerequisiti||[])
  if(numLez[q]&&numLez[q]>x.num)segnala("3. lezione prima del suo prerequisito",`${x.num}. ${x.id} prima di ${numLez[q]}. ${q}`);
/* livello delle lezioni lungo il percorso: segnala salti all'indietro di 2 o più */
for(let i=1;i<TUTTE.length;i++){const a=TUTTE[i-1],b=TUTTE[i];if(a.livello-b.livello>=2)segnala("3. (informativo) lezioni più facili dopo più difficili",`${b.num}. ${b.id} (liv. ${b.livello}) dopo ${a.num}. ${a.id} (liv. ${a.livello})`)}

/* ---------- 4. diagrammi, mosse e testi brevi ---------- */
/* FEN che non possono nascere in partita: Re senza tratto sotto scacco, pedoni in 1ª/8ª, arrocco o en passant incoerenti, troppi pezzi */
const valida=(fen,dove)=>{const e=problemiFen(fen);if(e.length){segnala("4. FEN non valide",`${dove}: ${fen} (${e.join("; ")})`);return false}return true};
let nDia=0;
for(const a of A)for(const b of blocchi(a.spiegazione))if(b.t==="dia"){nDia++;if(!valida(b.x.fen,"biblioteca/"+a.id))continue;try{(b.x.varianti||[0]).forEach((_,v)=>leggiDiagramma(b.x,v))}catch(e){segnala("4. mosse illegali",`biblioteca/${a.id}: ${e.message}`)}}
conta("diagrammi Biblioteca",nDia);
/* rimandi [testo](id) tra voci: l'id deve esistere e non puntare alla voce stessa */
{const ids=new Set(A.map(a=>a.id));const idp=new Set(G.map(p=>p.id));let nl=0;
for(const a of A)for(const m of a.spiegazione.matchAll(/\[([^\]]+)\]\(((?:p:)?[a-z0-9_-]+)(?:@\d+)?\)/g)){nl++;if(m[2].startsWith("p:")){if(!idp.has(m[2].slice(2)))segnala("4. rimandi a partite inesistenti",`${a.id}: ${m[2]}`);continue}if(!ids.has(m[2]))segnala("4. rimandi a voci inesistenti",`${a.id}: ${m[2]}`);else if(m[2]===a.id)segnala("4. rimandi alla voce stessa",a.id)}
conta("rimandi tra voci",nl)}
const uci=(g,u)=>g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
for(const p of P){
  if(!valida(p.fen,"posizione/"+p.id))continue;
  const g=new Chess(p.fen);
  for(const u of String(p.soluzione||"").split(/\s+/).filter(Boolean))if(!uci(g,u)){segnala("4. mosse illegali",`posizione/${p.id}: ${u}`);break}
  for(const u of p.mosse_giuste||[])if(!uci(new Chess(p.fen),u))segnala("4. mosse illegali",`posizione/${p.id} (mosse_giuste): ${u}`);
}
for(const g of G){const c=new Chess();for(const m of g.mosse.trim().split(/\s+/).filter(x=>!/^\d+\.+$/.test(x))){if(!c.move(m.replace(/^\d+\.+/,""),{sloppy:true})){segnala("4. mosse illegali",`partita/${g.id}: ${m}`);break}}}
/* FEN nelle lezioni e nei dati JS */
let nFenLez=0;
for(const [id,l] of Object.entries(LEZ))JSON.stringify(l).replace(/"fen":"([^"]+)"/g,(_,f)=>{nFenLez++;valida(f,"lezione/"+id);return ""});
for(const f of ["src/areas/allenamento/finali-dati.js","src/areas/gioca/posizioni.js"])
  for(const m of fs.readFileSync(path.join(R,f),"utf8").matchAll(/['"`]((?:[pnbrqkPNBRQK1-8]+\/){7}[pnbrqkPNBRQK1-8]+ [wb] [KQkq-]+ [a-h1-8-]+ \d+ \d+)['"`]/g)){nFenLez++;valida(m[1],f)}
/* ogni altra FEN scritta nel codice e nei dati (anteprime, aperture, Gioca, server) */
for(const f of [...fs.readdirSync(path.join(R,"src"),{recursive:true}).map(x=>"src/"+x),...fs.readdirSync(path.join(R,"server")).filter(x=>!x.startsWith("prova")).map(x=>"server/"+x),"public/dati/biblioteca/anteprime.json","public/dati/aperture/eco.json"]){
  if(!/\.(js|mjs|json)$/.test(f)||f.includes("/lessons/")||/finali-dati|gioca\/posizioni/.test(f))continue;
  for(const m of fs.readFileSync(path.join(R,f),"utf8").matchAll(/((?:[pnbrqkPNBRQK1-8]+\/){7}[pnbrqkPNBRQK1-8]+ [wb] [KQkq-]+ (?:[a-h][36]|-) \d+ \d+)/g)){nFenLez++;valida(m[1],f)}
}
conta("FEN lezioni e dati JS",nFenLez);
/* verifiche di capitolo (campo.json): FEN e linee legali */
const CAMPO=leggi("src/areas/scuola/campo.json");let nCampo=0;
for(const [cap,l] of Object.entries(CAMPO))l.forEach((x,i)=>{nCampo++;if(!valida(x.fen,`campo/${cap}/${i+1}`))return;const g=new Chess(x.fen);
  for(const u of x.line)if(!uci(g,u)){segnala("4. mosse illegali",`campo/${cap}/${i+1}: ${u}`);break}
  for(const u of x.alternative||[])if(!uci(new Chess(x.fen),u))segnala("4. mosse illegali",`campo/${cap}/${i+1} (alternative): ${u}`)});
conta("esercizi delle verifiche di capitolo",nCampo);
/* puzzle di apertura generati: FEN e mosse legali */
for(const t of ["erroreApertura","teoriaMossa","teoriaLinea","riconosciApertura"])for(const x of leggi(`public/dati/allenamento/puzzle/${t}.json`)){
  if(!valida(x.fen,`${t}/${x.id}`))continue;const g=new Chess(x.fen);for(const u of x.mosse)if(!uci(g,u)){segnala("4. mosse illegali",`${t}/${x.id}: ${u}`);break}}
/* schede delle aperture: ogni linea «m» legale dalla posizione iniziale e in SAN esatta */
{const cammina=(x,dove)=>{if(Array.isArray(x))x.forEach((y,i)=>cammina(y,dove+"/"+i));else if(x&&typeof x==="object")for(const k in x){
  if(k==="m"&&typeof x[k]==="string"){const g=new Chess();for(const t of x[k].split(/\s+/).filter(t=>t&&!/^\d+\.+$/.test(t)).map(t=>t.replace(/^\d+\.+/,""))){const r=g.move(t,{sloppy:true});if(!r){segnala("4. mosse illegali",`${dove}: ${t}`);break}if(r.san!==t)segnala("4. mosse in SAN non esatta",`${dove}: «${t}» va scritta «${r.san}»`)}}
  else cammina(x[k],dove+"/"+(x.id||k))}};
cammina(SCH.schede||SCH,"aperture/schede");cammina(IDEE,"aperture/idee")}
/* lezioni: partite commentate in SAN esatta */
for(const [id,l] of Object.entries(LEZ))for(const [i,p] of (l.passi||[]).entries()){
  if(p.type!=="replay"||!p.moves)continue;const g=new Chess(p.start||undefined);
  for(const t of p.moves){const r=g.move(t,{sloppy:true});if(!r){segnala("4. mosse illegali",`lezione/${id} passo ${i+1}: ${t}`);break}if(r.san!==t)segnala("4. mosse in SAN non esatta",`lezione/${id} passo ${i+1}: «${t}» va scritta «${r.san}»`)}}
/* posizioni: «matto in N» nella spiegazione coerente con la soluzione, e la soluzione che finisce davvero col matto */
{const NUM={una:1,uno:1,due:2,tre:3,quattro:4,cinque:5};
for(const p of P){const m=String(p.spiegazione).match(/[Mm]atto in (\d|una|due|tre|quattro|cinque)\b/);if(!m||!/^mateIn/.test(p.tema))continue;
  const n=NUM[m[1]]||+m[1],sol=String(p.soluzione).split(/\s+/).filter(Boolean),g=new Chess(p.fen);sol.forEach(u=>uci(g,u));
  if((sol.length+1)/2!==n||!g.in_checkmate())segnala("4. matto dichiarato diverso dalla soluzione",`posizione/${p.id}: «${m[0]}», soluzione di ${(sol.length+1)/2} mosse${g.in_checkmate()?"":" senza matto finale"}`);
  if(p.tema!=="mateIn"+((sol.length+1)/2))segnala("4. matto dichiarato diverso dalla soluzione",`posizione/${p.id}: tema ${p.tema}, soluzione di ${(sol.length+1)/2} mosse`)}}
/* lezioni: mosse delle linee legali */
for(const [id,l] of Object.entries(LEZ))for(const [i,p] of (l.passi||l.steps||[]).entries()){
  if(!p.fen||!p.line)continue;if(new Chess().validate_fen(p.fen).valid===false)continue;
  const g=new Chess(p.fen);for(const u of p.line)if(!uci(g,u)&&!g.move(u,{sloppy:true})){segnala("4. mosse illegali",`lezione/${id} passo ${i+1}: ${u}`);break}
}
/* voci vuote o brevi */
const nParole=s=>String(s||"").replace(/^@ .*$/gm,"").split(/\s+/).filter(Boolean).length;
for(const a of A){const n=nParole(a.spiegazione);if(n===0)segnala("4. voci vuote",a.id);else if(n<150)segnala("4. voci brevi (<150 parole)",`${a.id} (${n})`);if(!a.descrizione||a.descrizione.length<30)segnala("4. descrizioni mancanti o brevi",a.id)}
for(const p of P)if(String(p.spiegazione||"").length<40)segnala("4. posizioni senza spiegazione",p.id);
for(const g of G)if(String(g.intro||"").length<40)segnala("4. partite senza presentazione",g.id);

/* ---------- uscita ---------- */
const BLOCCANTI=["4. FEN non valide","4. mosse illegali","4. mosse in SAN non esatta","4. matto dichiarato diverso dalla soluzione","3. prerequisiti inesistenti","3. link rotti","3. id inesistenti in ordine.json","3. id inesistenti in sezioni.js","3. lezioni del percorso senza file","3. prerequisiti circolari","1. file privati nel repo"];
if(comeJson)console.log(JSON.stringify(S,null,1));
else{
  for(const [k,v] of Object.entries(S).sort())console.log(`${String(v).padStart(6)}  ${k}`);
  if(dettagli)for(const [k,l] of Object.entries(D).sort()){console.log(`\n== ${k} (${l.length})`);l.forEach(x=>console.log("  "+x))}
}
if(BLOCCANTI.some(k=>S[k]))process.exitCode=1;
