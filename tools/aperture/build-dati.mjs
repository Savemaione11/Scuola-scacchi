// Costruisce public/dati/aperture/eco.json dal dataset lichess-org/chess-openings (CC0).
// Uso: node build-dati.mjs <cartella con a.tsv…e.tsv> <file di uscita>
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
let Chess;
try{Chess=require('chess.js').Chess}catch(e){Chess=require('./package/chess.js').Chess}
const [,, dir, out]=process.argv;

// nomi in italiano: sostituzioni di parole intere, poi nomi di famiglia
const FAM=[
 ['Sicilian Defense','Difesa Siciliana'],['Ruy Lopez','Partita Spagnola'],['French Defense','Difesa Francese'],
 ["Queen's Gambit Declined","Gambetto di Donna rifiutato"],["Queen's Gambit Accepted","Gambetto di Donna accettato"],["Queen's Gambit","Gambetto di Donna"],
 ['Italian Game','Partita Italiana'],['English Opening','Apertura Inglese'],["King's Gambit Accepted","Gambetto di Re accettato"],["King's Gambit Declined","Gambetto di Re rifiutato"],["King's Gambit","Gambetto di Re"],
 ["King's Indian Defense","Difesa Indiana di Re"],["King's Indian Attack","Attacco Indiano di Re"],['Caro-Kann Defense','Difesa Caro-Kann'],['Nimzo-Indian Defense','Difesa Nimzo-Indiana'],
 ["Queen's Pawn Game","Partita di Pedone di Donna"],["Queen's Pawn","Pedone di Donna"],['Semi-Slav Defense','Difesa Semislava'],['Slav Defense','Difesa Slava'],['Dutch Defense','Difesa Olandese'],
 ['Benoni Defense','Difesa Benoni'],['Grünfeld Defense','Difesa Grünfeld'],["Queen's Indian Defense","Difesa Indiana di Donna"],['Alekhine Defense','Difesa Alekhine'],['Scotch Game','Partita Scozzese'],
 ['Indian Defense','Difesa Indiana'],["Petrov's Defense",'Difesa Russa (Petrov)'],['Four Knights Game','Partita dei Quattro Cavalli'],['Scandinavian Defense','Difesa Scandinava'],
 ['Philidor Defense','Difesa Philidor'],['Nimzowitsch Defense','Difesa Nimzowitsch'],['Vienna Game','Partita Viennese'],["Bishop's Opening","Apertura dell'Alfiere"],['Modern Defense','Difesa Moderna'],
 ["King's Pawn Game","Partita di Pedone di Re"],["King's Pawn Opening","Apertura di Pedone di Re"],['Catalan Opening','Apertura Catalana'],['Pirc Defense','Difesa Pirc'],['Bird Opening','Apertura Bird'],
 ['Tarrasch Defense','Difesa Tarrasch'],['Polish Opening','Apertura Polacca'],['Bogo-Indian Defense','Difesa Bogo-Indiana'],['Hungarian Opening','Apertura Ungherese'],['Center Game','Partita del Centro'],
 ['Latvian Gambit','Gambetto Lettone'],['Ponziani Opening','Apertura Ponziani'],['London System','Sistema Londra'],['Trompowsky Attack','Attacco Trompowsky'],['Benko Gambit','Gambetto Benko'],
 ['Danish Gambit','Gambetto Danese'],['Englund Gambit','Gambetto Englund'],['Torre Attack','Attacco Torre'],['Colle System','Sistema Colle'],['Nimzo-Larsen Attack','Attacco Nimzo-Larsen'],
 ['Réti Opening','Apertura Réti'],['Zukertort Opening','Apertura Zukertort'],['Old Indian Defense','Difesa Vecchia Indiana'],['Blackmar-Diemer Gambit','Gambetto Blackmar-Diemer'],
 ['Richter-Veresov Attack','Attacco Richter-Veresov'],['Three Knights Opening','Apertura dei Tre Cavalli'],['Elephant Gambit','Gambetto dell\'Elefante'],['Amazon Attack','Attacco Amazzone'],["King's Knight Opening",'Apertura del Cavallo di Re'],['Van Geet Opening','Apertura Van Geet'],['Pterodactyl Defense','Difesa Pterodattilo'],['Neo-Grünfeld Defense','Difesa Neo-Grünfeld']
];
const W=[[/\bDefense\b/g,'Difesa'],[/\bOpening\b/g,'Apertura'],[/\bGambit\b/g,'Gambetto'],[/\bAttack\b/g,'Attacco'],[/\bVariation\b/g,'Variante'],[/\bLine\b/g,'Linea'],[/\bAccepted\b/g,'accettato'],[/\bDeclined\b/g,'rifiutato'],[/\bGame\b/g,'Partita'],[/\bSystem\b/g,'Sistema'],[/\bCountergambit\b/g,'Controgambetto'],[/\bwith\b/g,'con'],[/\bIndian\b/g,'Indiana'],[/\bMain\b/g,'principale'],[/\bClassical\b/g,'Classica'],[/\bModern\b/g,'Moderna'],[/\bOpen\b/g,'Aperta'],[/\bClosed\b/g,'Chiusa'],[/\bExchange\b/g,'dei Cambi'],[/\bAdvance\b/g,'d\'Avanzamento'],[/\bFianchetto\b/g,'Fianchetto'],[/\bSymmetrical\b/g,'Simmetrica'],[/\band\b/g,'e'],[/\bSpanish\b/g,'Spagnola'],[/\bAccelerated\b/g,'Accelerato'],[/\bDragon\b/g,'del Drago'],[/\bBerlin\b/g,'di Berlino'],[/\bHungarian\b/g,'Ungherese'],[/\bGambit\b/g,'Gambetto']];
const SUF={Variation:'Variante',Attack:'Attacco',Gambit:'Gambetto',Defense:'Difesa',System:'Sistema',Line:'Linea',Countergambit:'Controgambetto',Opening:'Apertura',Counterattack:'Contrattacco'};
const ADJ={Classical:'Classica',Closed:'Chiusa',Open:'Aperta',Modern:'Moderna',Main:'principale',Exchange:'dei Cambi',Advance:"d'Avanzamento",Symmetrical:'Simmetrica',Accepted:'accettato',Declined:'rifiutato',Accelerated:'accelerato',Dragon:'del Drago',Berlin:'di Berlino',Spanish:'Spagnola',Hungarian:'Ungherese',Indian:'Indiana',Old:'Vecchia',New:'Nuova',Fianchetto:'Fianchetto',Sidelines:'linee minori',Normal:'normale',Defensive:'difensivo',Countergambit:'Controgambetto',Declined:'rifiutato',Other:'altre',with:'con',and:'e'};
function piece(p){
  const m=p.match(/^(.*?)\s+(Variation|Attack|Gambit|Defense|System|Line|Countergambit|Counterattack|Opening)(s?)(.*)$/);
  let out=p;
  const PL={Variante:'Varianti',Attacco:'Attacchi',Gambetto:'Gambetti',Difesa:'Difese',Sistema:'Sistemi',Linea:'Linee'};
  const suf=m?SUF[m[2]]:'';
  if(m&&m[1]){out=suf+' '+m[1]+m[4]}
  else if(m){out=suf+m[4]}
  return out.replace(/\b[A-Za-z]+\b/g,w=>ADJ[w]||w);
}
function nameIt(n){
  const [fam,...rest]=n.split(': ');
  let f=fam,hit=false;
  for(const [en,it] of FAM){if(fam.startsWith(en)){f=it+fam.slice(en.length).replace(/, with /,', con ');hit=true;break}}
  if(!hit)f=piece(fam);
  return [f,...rest.map(r=>r.split(', ').map(piece).join(', '))].join(': ');
}
const entries=[];
for(const f of 'abcde'){
  const rows=fs.readFileSync(`${dir}/${f}.tsv`,'utf8').trim().split('\n').slice(1);
  for(const r of rows){
    const [eco,name,pgn]=r.split('\t');
    const g=new Chess();
    const sans=pgn.replace(/\d+\.(\.\.)?/g,' ').trim().split(/\s+/);
    for(const s of sans){if(!g.move(s)){throw new Error('mossa illegale '+pgn)}}
    // posizione senza contatori di mosse (quarta parte compresa en passant come in EPD)
    const epd=g.fen().split(' ').slice(0,4).join(' ');
    entries.push({e:eco,n:name,i:nameIt(name),m:sans.join(' '),p:epd});
  }
}
fs.writeFileSync(out,JSON.stringify({licenza:'CC0 – lichess-org/chess-openings',voci:entries.map(x=>[x.e,x.n,x.i,x.m,x.p])}));
console.log(entries.length,'voci',(fs.statSync(out).size/1024|0)+' KB');
