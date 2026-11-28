/* Curriculum: livelli, unità e filoni. «u» = [nome, stato] con stato 1 = completata (esempio), 0 = in preparazione, "live" = disponibile. */
export const LEVELS=[
 {n:0,t:'Le regole',d:'Scacchiera, movimento dei pezzi, scacco, matto e patta.',u:[['La scacchiera',1],['Come si muovono i pezzi',1],['Scacco e scaccomatto',1],['Arrocco, en passant, promozione',1]]},
 {n:1,t:'Primi passi',d:'Valore dei pezzi, matti elementari, principi d\'apertura.',u:[['Valore dei pezzi',1],['Matto con Donna e Re',1],['Matto con Torre e Re',0],['Sviluppo e centro',0]]},
 {n:2,t:'Fondamenti tattici',d:'I motivi tattici di base e i primi finali di pedone.',u:[['Il doppio attacco',0],['L\'inchiodatura','live'],['L\'infilata',0],['Scacco di scoperta',0],['Regola del quadrato',0],['L\'opposizione',0]]},
 {n:3,t:'Giocatore di circolo',d:'Circa 1200–1500. Combinazioni, Lucena e Philidor, primo repertorio.',u:[['Combinazioni a due mosse',0],['Posizione di Lucena',0],['Posizione di Philidor',0],['Strutture pedonali: introduzione',0]]},
 {n:4,t:'Intermedio',d:'Circa 1500–1800. Strategia, calcolo, finali pratici.',u:[['Case deboli e avamposti',0],['Colonne aperte',0],['Alfiere buono e cattivo',0],['Tecnica del calcolo',0]]},
 {n:5,t:'Avanzato',d:'Circa 1800–2100. Profilassi, strutture tipiche, dinamica.',u:[['Il pedone isolato',0],['Struttura Carlsbad',0],['Profilassi',0],['Finali di Torre teorici',0]]},
 {n:6,t:'Esperto',d:'Oltre 2100. Calcolo profondo, studi, preparazione, autoanalisi.',u:[['Calcolo alla Dvoretsky',0],['Studi artistici',0],['Analisi delle proprie partite',0]]}
];
export const TRACKS=['Tutti','Tattica','Strategia','Finali','Aperture','Calcolo','Partite magistrali','Psicologia'];
