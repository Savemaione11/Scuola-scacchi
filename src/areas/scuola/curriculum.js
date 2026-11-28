import {EXTRA} from './extra.js';
/* Curriculum. LEVELS è un dato interno (la difficoltà di partenza di ogni unità, usata per generare le unità):
   chi usa l'app vede solo il percorso a capitoli più sotto. «u» = [nome, id]. «u» = [nome, id]. Un'unità è disponibile se esiste lessons/<id>.js. */
export const LEVELS=[
 {n:0,t:'Principiante',d:'Scacchiera, movimento dei pezzi, scacco, matto e patta.',u:[['La scacchiera','scacchiera'],['Come si muovono i pezzi','movimento'],['Scacco e scaccomatto','scacco-matto'],['Arrocco, en passant, promozione','mosse-speciali']]},
 {n:1,t:'Apprendista',d:'Valore dei pezzi, matti elementari, principi d\'apertura.',u:[['Valore dei pezzi','valore-pezzi'],['Matto con Donna e Re','matto-donna'],['Matto con Torre e Re','matto-torre'],['Sviluppo e centro','sviluppo-centro']]},
 {n:2,t:'Allievo',d:'I motivi tattici di base e i primi finali di pedone.',u:[['Il doppio attacco','doppio-attacco'],['L\'inchiodatura','inchiodatura'],['L\'infilata','infilata'],['Scacco di scoperta','scoperta'],['Regola del quadrato','quadrato'],['L\'opposizione','opposizione']]},
 {n:3,t:'Giocatore di circolo',d:'Circa 1200–1500. Combinazioni, Lucena e Philidor, primo repertorio.',u:[['Combinazioni a due mosse','combinazioni-due'],['Posizione di Lucena','lucena'],['Posizione di Philidor','philidor'],['Strutture pedonali: introduzione','strutture-pedonali']]},
 {n:4,t:'Intermedio',d:'Circa 1500–1800. Strategia, calcolo, finali pratici.',u:[['Case deboli e avamposti','case-deboli'],['Colonne aperte','colonne-aperte'],['Alfiere buono e cattivo','alfiere-buono'],['Tecnica del calcolo','calcolo']]},
 {n:5,t:'Avanzato',d:'Circa 1800–2100. Profilassi, strutture tipiche, dinamica.',u:[['Il pedone isolato','pedone-isolato'],['Struttura Carlsbad','carlsbad'],['Profilassi','profilassi'],['Finali di Torre teorici','finali-torre']]},
 {n:6,t:'Esperto',d:'Oltre 2100. Calcolo profondo, studi, preparazione, autoanalisi.',u:[['Calcolo alla Dvoretsky','dvoretsky'],['Studi artistici','studi'],['Analisi delle proprie partite','autoanalisi']]}
];
for(const l of LEVELS)for(const u of (EXTRA[l.n]||[]))if(!l.u.some(x=>x[1]===u[1]))l.u.push(u);
export const TRACKS=['Tutti','Tattica','Strategia','Finali','Aperture','Calcolo','Partite magistrali','Psicologia','Storia'];
const PER_LIVELLO=LEVELS.flatMap(l=>l.u.map(([nome,id])=>({id,nome,livello:l.n})));

/* Il percorso della Scuola: capitoli in ordine di difficoltà, ognuno con le sue lezioni in ordine di studio.
   Le unità non elencate qui finiscono in coda all'ultimo capitolo, così nessuna resta fuori. */
const CAP=[
 ['Le regole','Scacchiera, movimento dei pezzi, scacco, matto e mosse speciali.','scacchiera movimento scacco-matto mosse-speciali'],
 ['I primi passi','Quanto valgono i pezzi, i primi matti e come si comincia una partita.','valore-pezzi matto-donna matto-torre sviluppo-centro'],
 ['La tattica di base','I motivi che fanno vincere materiale e il calcolo per verificarli.','doppio-attacco inchiodatura infilata scoperta combinazioni-due calcolo'],
 ['I primi finali','Re e pedoni, le posizioni da conoscere e i finali di Torre pratici.','quadrato opposizione lucena philidor finali-torre-pratici re-attivo-centralizzato'],
 ['La struttura dei pedoni','Come i pedoni decidono il piano: deboli, forti, in catena.','strutture-pedonali pedone-isolato pedoni-sospesi pedoni-doppiati pedone-arretrato pedone-passato-protetto maggioranze-pedonali catene-di-pedoni isole-di-pedoni strutture-simmetriche carlsbad'],
 ['Case deboli e avamposti','Trovare le case che l\'avversario non può più difendere.','case-deboli complessi-di-colore dominio-casa-centrale buco-in-d5 cavallo-su-avamposto manovre-del-cavallo pezzo-dominato debolezze-permanenti-temporanee'],
 ['Alfieri e Cavalli','Scegliere il pezzo leggero giusto e valorizzarlo.','alfiere-buono coppia-alfieri cavallo-contro-alfiere-cattivo alfieri-colore-opposto-mediogioco alfiere-contro-cavallo scambi-pezzi-leggeri pezzo-cattivo-avversario due-pezzi-leggeri-contro-torre lunghe-diagonali'],
 ['Torri e Donna','Linee aperte, settima traversa e pezzi pesanti.','colonne-aperte colonne-semiaperte settima-traversa torri-raddoppiate-batterie torre-attiva-contro-passiva donna-al-centro donna-contro-torre-pezzo donna-contro-due-torri qualita-in-piu scambio-qualita'],
 ['Il centro','Occupare, tenere, rompere e aprire il centro.','centro-classico vantaggio-di-sviluppo centro-ridotto centro-chiuso centro-mobile tensione-centrale aprire-o-chiudere rotture-centrali rotture-laterali centro-a-distanza contrattacco-centrale attacco-base-catena'],
 ['Piani e valutazione','Valutare la posizione e trasformare i vantaggi in un piano.','profilassi iniziativa dinamica-statica fissare-le-debolezze conversione-vantaggio eliminare-il-difensore-strategia sovraprotezione due-debolezze provocare-debolezze semplificazione-favorevole cambiare-piano quali-pezzi-scambiare gioco-su-due-ali vantaggio-di-spazio attivita-coordinazione-pezzi blocco-pedone-passato'],
 ['Strutture tipiche','Le strutture che nascono dalle aperture e i loro piani.','morsa-maroczy struttura-riccio struttura-stonewall catena-francese centro-indiana-di-re strutture-benoni struttura-scheveningen struttura-boleslavsky centro-spagnola-chiusa'],
 ['Il Re sotto attacco','Attaccare e difendere il Re, con arrocchi dalla stessa parte o opposti.','sicurezza-del-re debolezze-re-arroccato attacco-arrocchi-opposti tempesta-di-pedoni pedone-h-ariete re-al-centro sacrificio-di-pedone fortezze-difensive dalla-difesa-al-contrattacco difesa-attiva case-di-un-colore'],
 ['Finali avanzati','Torre, pezzi leggeri e zugzwang nei finali più fini.','finali-torre maggioranze-nel-finale cavallo-contro-alfiere-finale alfieri-colore-opposto-finale dominio-e-zugzwang'],
 ['Maestria','Calcolo profondo, studi e analisi delle proprie partite.','dvoretsky studi autoanalisi']
];
const NOMI=Object.fromEntries(PER_LIVELLO.map(x=>[x.id,x.nome]));
export const CAPITOLI=(()=>{
  const usati=new Set();
  const cap=CAP.map(([t,d,ids],i)=>({n:i+1,t,d,u:ids.split(' ').filter(id=>NOMI[id]&&!usati.has(id)&&usati.add(id)).map(id=>[NOMI[id],id])}));
  cap[cap.length-1].u.push(...PER_LIVELLO.filter(x=>!usati.has(x.id)).map(x=>[x.nome,x.id]));
  return cap.filter(c=>c.u.length).map((c,i)=>({...c,n:i+1}));
})();
/* tutte le unità nell'ordine del percorso, con numero di lezione (1, 2, 3…) e capitolo */
export const TUTTE=CAPITOLI.flatMap(c=>c.u.map(([nome,id])=>({id,nome,cap:c.n,capitolo:c.t,livello:PER_LIVELLO.find(x=>x.id===id).livello})))
  .map((x,i)=>({...x,num:i+1}));
