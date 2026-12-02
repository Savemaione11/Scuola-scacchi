/* «Il tuo piano personale» nella pagina Oggi: i tre punti deboli del momento, ricavati dagli errori registrati
   (partite rivedute, puzzle sbagliati, verifiche delle lezioni, punteggio dei temi), con un percorso breve per ciascuno:
   capire l'idea (lezione o voce della Biblioteca), allenarla (puzzle del tema), metterla alla prova (i propri errori o una partita).
   Tutto calcolato nel browser dai dati salvati: niente server, niente costi. */
import {store} from "../../core/store.js";
import {TUTTE} from "../scuola/curriculum.js";
import {disponibile} from "../scuola/lessons/index.js";
import {temiDeboli,erroriDaRipassare} from "../gioca/api.js";
import {TEMI as TEMI_PARTITA} from "../gioca/temi.js";
import {leggiProfilo,leggiCarte,debolezze,TEMI} from "../allenamento/api.js";

/* Tema dei puzzle → lezione della Scuola e voce della Biblioteca che lo spiegano meglio. */
const DOVE={
  fork:["doppio-attacco","doppio-attacco","Il doppio attacco"],
  pin:["inchiodatura","inchiodatura","L'inchiodatura"],
  skewer:["infilata","infilata","L'infilata"],
  discoveredAttack:["scoperta","scacco-scoperta","Scacco di scoperta"],
  doubleCheck:["scoperta","scacco-doppio","Lo scacco doppio"],
  hangingPiece:["valore-pezzi","pezzi-in-presa","Pezzi indifesi e pezzi in presa"],
  trappedPiece:[null,"pezzo-intrappolato","Il pezzo intrappolato"],
  capturingDefender:[null,"attacco-al-difensore","Eliminare il difensore"],
  deflection:[null,"deviazione","La deviazione"],
  attraction:[null,"attrazione","L'attrazione"],
  intermezzo:[null,"mossa-intermedia","La mossa intermedia"],
  clearance:[null,"sgombero","Lo sgombero"],
  interference:[null,"interferenza","L'interferenza"],
  xRayAttack:[null,"raggi-x","Il raggio X"],
  sacrifice:["combinazioni-due","combinazioni-due-mosse","Combinazioni a due mosse"],
  mateIn1:["scacco-matto","scacco-matto","Scacco e scaccomatto"],
  mateIn2:["combinazioni-due","matto-in-due","Matto in due mosse"],
  mateIn3:["calcolo","matto-in-tre","Matto in tre mosse"],
  mateIn4:["calcolo","matto-in-tre","Matto in tre mosse"],
  mateIn5:["calcolo","matto-in-tre","Matto in tre mosse"],
  backRankMate:["matto-torre","matto-del-corridoio","Il matto del corridoio"],
  smotheredMate:[null,"matto-soffocato","Il matto soffocato"],
  anastasiaMate:[null,"matti-con-un-nome","I matti con un nome"],
  arabianMate:[null,"matti-con-un-nome","I matti con un nome"],
  hookMate:[null,"matti-con-un-nome","I matti con un nome"],
  bodenMate:[null,"matti-con-un-nome","I matti con un nome"],
  dovetailMate:[null,"matti-con-un-nome","I matti con un nome"],
  doubleBishopMate:[null,"matti-con-un-nome","I matti con un nome"],
  attackingF2F7:[null,"attacco-re-base","Attaccare il Re arroccato"],
  exposedKing:["debolezze-re-arroccato","attacco-re-base","Attaccare il Re arroccato"],
  kingsideAttack:["attacco-arrocchi-opposti","attacco-con-sacrificio","Attacco al Re con sacrificio"],
  queensideAttack:[null,"attacco-di-minoranza","L'attacco di minoranza"],
  pawnEndgame:["opposizione","quadrato-opposizione","Regola del quadrato e opposizione"],
  advancedPawn:["quadrato","pedone-passato","Il pedone passato"],
  promotion:["quadrato","pedone-passato","Il pedone passato"],
  rookEndgame:["finali-torre-pratici","finali-torre-pratici","Finali di Torre pratici"],
  cambioTorri:["finali-torre-pratici","finali-torre-pratici","Finali di Torre pratici"],
  queenEndgame:[null,"finali-donna","Finali di Donna"],
  bishopEndgame:["alfiere-buono","finali-cavallo-alfiere","Finali di Cavallo e di Alfiere"],
  knightEndgame:["cavallo-contro-alfiere-finale","finali-cavallo-alfiere","Finali di Cavallo e di Alfiere"],
  endgame:["re-attivo-centralizzato","finali-pedoni-avanzati","Finali di pedoni avanzati"],
  zugzwang:["opposizione","zugzwang","Lo zugzwang"],
  quietMove:["profilassi","profilassi","La profilassi"],
  defensiveMove:["difesa-attiva","difesa-attiva","Difendersi bene"],
  difesaPeggiore:["difesa-attiva","difendere-posizione-peggiore","Difendere una posizione peggiore"],
  pianoCarlsbad:["carlsbad","carlsbad","La struttura Carlsbad"],
  calcoloMisto:[null,"calcolo-misto","Che cosa giocheresti e perché?"],
  middlegame:["strutture-pedonali","medio-gioco-piano","Fare un piano nel medio gioco"],
  advantage:["conversione-vantaggio","conversione-vantaggio","Convertire un vantaggio"],
  crushing:["conversione-vantaggio","conversione-vantaggio","Convertire un vantaggio"],
  equality:["difesa-attiva","risorse-di-patta","Le risorse di patta"],
  opening:["sviluppo-centro","trappole-apertura","Gambetti e trappole d'apertura"],
  erroreApertura:["sviluppo-centro","trappole-apertura","Gambetti e trappole d'apertura"],
  teoriaMossa:[null,"repertorio-base","Il primo repertorio"],
  teoriaLinea:[null,"repertorio-base","Il primo repertorio"],
  riconosciApertura:[null,"famiglie-di-apertura","Le famiglie di aperture"],
  long:["calcolo","tecnica-calcolo","Tecnica del calcolo"],
  veryLong:["dvoretsky","calcolo-profondo","Calcolo profondo"],
  enPassant:["mosse-speciali","mosse-speciali","Arrocco, en passant, promozione"],
  underPromotion:["mosse-speciali","mosse-speciali","Arrocco, en passant, promozione"],  pillsburysMate:[null,"matti-con-un-nome","I matti con un nome"],
  operaMate:[null,"matti-con-un-nome","I matti con un nome"],
  epauletteMate:[null,"matti-con-un-nome","I matti con un nome"],
  cornerMate:[null,"matti-con-un-nome","I matti con un nome"],
  swallowstailMate:[null,"matti-con-un-nome","I matti con un nome"],
  triangleMate:[null,"matti-con-un-nome","I matti con un nome"],
  morphysMate:[null,"matti-con-un-nome","I matti con un nome"],
  blindSwineMate:[null,"matti-con-un-nome","I matti con un nome"],
  killBoxMate:[null,"matti-con-un-nome","I matti con un nome"],
  vukovicMate:[null,"matti-con-un-nome","I matti con un nome"],
  balestraMate:[null,"matti-con-un-nome","I matti con un nome"],
  discoveredCheck:["scoperta","scacco-scoperta","Scacco di scoperta"],
  castling:["mosse-speciali","mosse-speciali","Arrocco, en passant, promozione"],
  queenRookEndgame:[null,"finali-donna","Finali di Donna"],
  short:["combinazioni-due","combinazioni-due-mosse","Combinazioni a due mosse"],
};
/* temi troppo larghi per dire che cosa si sbaglia: contano solo se non c'è niente di più preciso */
const LARGHI=new Set(["advantage","crushing","equality","middlegame","endgame","short","long","veryLong","master","superGM","opening"]);
const GIORNO=864e5;
const oggi=()=>new Date().toISOString().slice(0,10);

/* Raccoglie gli indizi di debolezza, tema per tema, con un peso e una frase che spiega da dove vengono. */
function indizi(adesso=Date.now()){
  const m=new Map();
  const add=(tema,peso,perche)=>{
    if(!tema||!TEMI[tema])return;
    const x=m.get(tema)||{tema,peso:0,perche:[]};
    x.peso+=peso;if(perche)x.perche.push([peso,perche]);m.set(tema,x);
  };
  /* 1. le partite rivedute: l'indizio più forte, sono errori veri */
  let partite=[];try{partite=temiDeboli(6)}catch(e){partite=[]}
  for(const x of partite)if(x.puzzle)add(x.puzzle,4*x.n,`Nelle tue partite: ${x.n===1?"un errore":`${x.n} errori`} di questo tipo`);
  /* 2. i puzzle sbagliati ancora nel ripasso (un tema per puzzle: il più preciso) */
  const carte=leggiCarte(),sbagli=new Map(),quanti=new Map();
  for(const [k,c] of Object.entries(carte)){
    if(!k.startsWith("p:")||!c.err||!c.pz)continue;
    const ts=(c.pz.temi||[]).filter(t=>TEMI[t]);
    const t=ts.find(t=>!LARGHI.has(t))||ts[0];if(!t)continue;
    const recente=adesso-c.ultima<21*GIORNO?1.5:1;
    sbagli.set(t,(sbagli.get(t)||0)+c.err*recente);quanti.set(t,(quanti.get(t)||0)+1);
  }
  for(const [t,n] of sbagli){const k=quanti.get(t);add(t,2*n,k===1?"Un puzzle sbagliato di questo tema":`${k} puzzle sbagliati di questo tema`)}
  /* 3. le verifiche delle lezioni andate male */
  for(const [k,c] of Object.entries(carte)){
    if(!k.startsWith("u:")||!c.err)continue;
    const id=k.slice(2),tema=Object.keys(DOVE).find(t=>DOVE[t][0]===id&&!LARGHI.has(t));
    const u=TUTTE.find(x=>x.id===id);
    if(tema&&u)add(tema,3*c.err,`Verifica della lezione «${u.nome}» da rifare`);
  }
  /* 4. il punteggio dei temi: sotto la media, e lo sappiamo con abbastanza tentativi */
  const p=leggiProfilo();
  for(const x of debolezze(p)){
    if(x.n<4||x.dist<40)continue;
    const giusti=x.recenti==null?null:Math.round(x.recenti*Math.min(x.n,10));
    add(x.tema,x.dist/25*(0.4+0.6*x.fiducia),giusti!=null?`Negli ultimi ${Math.min(x.n,10)} puzzle: ${giusti} giusti`:`${Math.round(x.dist)} punti sotto la tua media`);
  }
  return [...m.values()];
}

/* Il percorso breve: tre passi, ognuno con la sua pagina. */
function percorso(tema,adesso=Date.now()){
  const [lez,voce,titoloVoce]=DOVE[tema]||[null,null,null];
  const nome=TEMI[tema];
  const passi=[];
  const u=lez&&disponibile(lez)?TUTTE.find(x=>x.id===lez):null;
  if(u)passi.push({k:"Lezione",t:`Rivedi «${u.nome}»`,nota:"Lezione della Scuola: idea, esempi, verifica",href:"#scuola/"+u.id,min:8});
  else if(voce)passi.push({k:"Lettura",t:`Leggi «${titoloVoce}»`,nota:"Biblioteca: la spiegazione con i diagrammi",href:"#biblioteca/a/"+voce,min:6});
  passi.push({k:"6 puzzle",t:`Sei puzzle di ${nome.toLowerCase()}`,nota:"Scelti alla tua misura",href:"#allenamento/tema/"+encodeURIComponent(tema),min:8});
  let mieErrori=0;
  try{mieErrori=erroriDaRipassare().filter(e=>TEMI_PARTITA[e.tema]?.puzzle===tema).length}catch(e){mieErrori=0}
  const carte=leggiCarte();
  const puzzleDovuti=Object.entries(carte).filter(([k,c])=>k.startsWith("p:")&&c.scad<=adesso&&(c.pz?.temi||[]).includes(tema)).length;
  if(mieErrori)passi.push({k:"I tuoi errori",t:`Rifai ${mieErrori===1?"la tua posizione":`le tue ${mieErrori} posizioni`}`,nota:"Dalle tue partite: trova la mossa che ti era sfuggita",href:"#allenamento/errori",min:5});
  else if(puzzleDovuti)passi.push({k:"Ripasso",t:`Ripassa ${puzzleDovuti===1?"il puzzle sbagliato":`i ${puzzleDovuti} puzzle sbagliati`}`,nota:puzzleDovuti===1?"Torna oggi: vedi se ora lo risolvi":"Tornano oggi: vedi se ora li risolvi",href:"#allenamento/ripasso/puzzle",min:4});
  else passi.push({k:"Una partita",t:"Mettilo alla prova in partita",nota:"Poi rivedila: se l'errore non torna, il tema è a posto",href:"#gioca",min:15});
  return passi;
}

/** I tre punti deboli del momento: [{tema, nome, perche, passi:[{t, nota, href, min, fatto}]}]. Vuoto se non ci sono dati. */
export function pianoPersonale(n=3,adesso=Date.now()){
  let lista=indizi(adesso);
  const precisi=lista.filter(x=>!LARGHI.has(x.tema));
  lista=(precisi.length>=n?precisi:lista).sort((a,b)=>b.peso-a.peso).slice(0,n);
  const fatti=fattiDiOggi();
  return lista.map(x=>({
    tema:x.tema,nome:TEMI[x.tema],
    perche:x.perche.sort((a,b)=>b[0]-a[0]).slice(0,2).map(p=>p[1]),
    passi:percorso(x.tema,adesso).map((p,i)=>({...p,fatto:fatti.includes(x.tema+":"+i)})),
  }));
}

/* I passi aperti oggi restano spuntati fino a domani. */
function fattiDiOggi(){const s=store.get("oggi.pianoPersonale",null);return s&&s.giorno===oggi()?s.fatti:[]}
export function segnaPasso(chiave){
  const fatti=fattiDiOggi();if(!fatti.includes(chiave))fatti.push(chiave);
  store.set("oggi.pianoPersonale",{giorno:oggi(),fatti});
}
