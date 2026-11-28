import {EXTRA} from './extra.js';
/* Curriculum: livelli e unità. «u» = [nome, id]. Un'unità è disponibile se esiste lessons/<id>.js. */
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
export const TUTTE=LEVELS.flatMap(l=>l.u.map(([nome,id])=>({id,nome,livello:l.n,livelloNome:l.t})));
