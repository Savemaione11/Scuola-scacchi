/* Unità «Come si muovono i pezzi» (livello 0). */
const INIZIO='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
export default {id:'movimento',livello:0,titolo:'Come si muovono i pezzi',temi:['opening'],
 copertina:{fen:'8/8/8/8/3N4/8/8/8 w - - 0 1',arrows:[['d4','b3'],['d4','b5'],['d4','c2'],['d4','c6'],['d4','e2'],['d4','e6'],['d4','f3'],['d4','f5']]},
 passi:[
 {kind:'Teoria',title:'Torre, Alfiere e Donna',type:'theory',fen:'8/8/8/8/3Q4/8/8/8 w - - 0 1',
  arrows:[['d4','d8'],['d4','d1'],['d4','a4'],['d4','h4'],['d4','a7'],['d4','g7'],['d4','a1'],['d4','g1']],hl:['d4'],
  html:`<p>Tre pezzi si muovono lungo linee e possono andare lontano, purché la strada sia libera.</p>
  <ul><li>La <b>Torre</b> si muove in orizzontale e in verticale.</li><li>L'<b>Alfiere</b> si muove in diagonale: resta sempre sulle case del suo colore.</li><li>La <b>Donna</b> unisce le due cose: è il pezzo più forte.</li></ul>
  <p>Qui la Donna in d4 controlla otto direzioni. Nessuno di questi pezzi può saltare un altro pezzo: si ferma davanti a un pezzo amico, e può catturare il primo pezzo avversario che incontra.</p>`},
 {kind:'Teoria',title:'Cavallo, Re e pedone',type:'theory',fen:'8/8/8/8/3N4/8/8/8 w - - 0 1',
  arrows:[['d4','b3'],['d4','b5'],['d4','c2'],['d4','c6'],['d4','e2'],['d4','e6'],['d4','f3'],['d4','f5']],hl:['d4'],
  html:`<ul><li>Il <b>Cavallo</b> si muove «a L»: due case in una direzione e una di lato. È l'unico che <b>salta</b> sopra gli altri pezzi.</li>
  <li>Il <b>Re</b> si muove di una casa in qualsiasi direzione, ma mai su una casa attaccata.</li>
  <li>Il <b>pedone</b> avanza di una casa (di due, alla prima mossa) ma <b>cattura in diagonale</b>, davanti a sé. Non torna mai indietro.</li></ul>
  <div class="callout">Il Cavallo in d4 ha otto mosse: sono le case segnate dalle frecce. Cambia sempre colore di casa a ogni salto.</div>`},
 {kind:'Riconosci',title:'Quale pezzo cattura?',type:'click',fen:'4k3/8/8/4p3/8/5N2/8/R3K3 w - - 0 1',answer:'f3',skill:'riconoscere i movimenti',
  html:`<p>Un solo pezzo bianco può catturare il pedone nero in e5. Toccalo.</p>`,
  ok:'Esatto: il Cavallo in f3 salta in e5. La Torre in a1 controlla la prima traversa e la colonna a, non la casa e5.',hint:'Pensa alla «L»: da quale casa vicino al pedone si arriva in e5?',arrowsAfter:[['f3','e5']]},
 {kind:'Esercizio guidato',title:'La Torre cattura',type:'play',fen:'4k3/p7/8/8/8/8/8/R3K3 w - - 0 1',line:['a1a7'],libera:true,skill:'muovere la Torre',
  html:`<p>Cattura il pedone nero con la Torre: sulla colonna a la strada è libera.</p>`,
  hints:['La Torre cattura percorrendo la colonna.','Dalla a1 va in a7.'],hintSq:'a1',
  ok:'Bene: Txa7. Per catturare si muove sulla casa del pezzo avversario e lo si toglie dalla scacchiera.'},
 {kind:'Esercizio guidato',title:'L\'Alfiere cattura',type:'play',fen:'4k3/8/8/6n1/8/8/8/2B1K3 w - - 0 1',line:['c1g5'],libera:true,skill:'muovere l\'Alfiere',
  html:`<p>Cattura il Cavallo nero con l'Alfiere. Segui la diagonale.</p>`,
  hints:['La diagonale parte da c1 verso destra e in alto.','Da c1 la diagonale passa per d2, e3, f4 e arriva in g5.'],hintSq:'c1',
  ok:'Bene: Axg5. L\'Alfiere ha percorso tutta la diagonale in una sola mossa.'},
 {kind:'Attenzione',title:'Il pedone cattura in diagonale',type:'play',fen:'4k3/8/8/3pp3/4P3/8/8/4K3 w - - 0 1',line:['e4d5'],libera:true,skill:'muovere il pedone',
  html:`<p>Il pedone bianco in e4 è bloccato: davanti c'è il pedone nero in e5 e i pedoni <b>non catturano in avanti</b>. L'errore classico è pensare di poter prendere ciò che hai davanti.</p>
  <p>Trova la sola cattura possibile: in diagonale, avanti di una casa.</p>`,
  hints:['Il pedone cattura sulle case in diagonale davanti a sé.','Dalla e4 può prendere in d5 (o in f5, vuota).'],hintSq:'e4',
  ok:'Giusto: exd5. Avanza dritto, cattura in diagonale.'},
 {kind:'Partita storica',title:'La partita dell\'Opera',type:'replay',
  meta:'Paul Morphy contro il Duca di Brunswick e il Conte Isouard, Parigi, 1858, giocata durante una rappresentazione all\'Opera.',
  moves:['e4','e5','Nf3','d6','d4','Bg4','dxe5','Bxf3','Qxf3','dxe5','Bc4','Nf6','Qb3','Qe7','Nc3','c6','Bg5','b5','Nxb5','cxb5','Bxb5+','Nbd7','O-O-O','Rd8','Rxd7','Rxd7','Rd1','Qe6','Bxd7+','Nxd7','Qb8+','Nxb8','Rd8#'],
  comments:['Il pedone di Re avanza di due case.','Risposta simmetrica.','Il Cavallo salta in f3 e attacca il pedone e5.','Il pedone d6 difende e5.','Il pedone d4 apre il centro: attacca e5 e libera l\'Alfiere di Donna.','L\'Alfiere si muove in diagonale e inchioda il Cavallo f3.','Il pedone cattura in diagonale.','L\'Alfiere cattura il Cavallo.','La Donna riprende l\'Alfiere: ha percorso la diagonale.','Il pedone riprende in diagonale.','L\'Alfiere punta su f7.','Il Cavallo nero attacca il pedone e4.','La Donna attacca contemporaneamente b7 e f7.','La Donna nera difende f7.','Il Cavallo salta in c3 e difende e4.','Il Nero difende b7 con un pedone.','L\'Alfiere inchioda la Donna nera al Re.','Il Nero attacca l\'Alfiere con il pedone, ma non ha visto il pericolo.','Il Cavallo cattura b5: sacrifica un pezzo per aprire la colonna del Re nero.','Il pedone riprende.','Alfiere in b5 con scacco!','Il Cavallo si interpone e para lo scacco.','Il Bianco arrocca lungo: il Re va in c1 e la Torre in d1.','La Torre nera si mette di fronte a quella bianca.','La Torre bianca prende il Cavallo in d7.','La Torre nera riprende.','La Torre in d1 mette pressione sulla colonna d.','La Donna nera difende il Cavallo.','L\'Alfiere cattura in d7 con scacco: sacrifica un pezzo per aprire la strada.','Il Cavallo riprende: il Nero ha un pezzo in più, ma il suo Re è scoperto.','La Donna sacrifica sé stessa: scacco in b8!','Il Cavallo nero cattura la Donna, ma ora la colonna d è libera.','La Torre bianca dà scacco matto in d8: il Re nero non ha scampo. Ogni pezzo ha collaborato: l\'Alfiere g5 protegge la Torre e controlla e7, la Torre dà matto.'],
  segni:{31:'!!',33:'#'},
  html:`<p>Una partita famosa fa vedere i movimenti in azione: ogni pezzo fa il proprio lavoro. Prova a riconoscere come si muove ciascuno. Il finale è un esempio di <b>scacco matto</b>, che vedremo meglio nella prossima lezione.</p>`},
 {kind:'Giocala tu',title:'Il finale di Morphy',type:'play',fen:'4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16',line:['b3b8','d7b8','d1d8'],libera:true,skill:'combinare i pezzi',
  html:`<p>Siamo alla mossa 16 della partita, dopo 15…Cxd7. Gioca come Morphy: sacrifica la Donna con scacco e poi dai il matto con la Torre.</p>`,
  replies:{'d7b8':'16…Cxb8 Il Nero cattura la Donna.'},
  hints:['La Donna va in b8 con scacco: lo scacco costringe a rispondere.','Dopo la presa del Cavallo, la colonna d è libera per la Torre.','Torre in d8: il Re non può scappare.'],
  ok:'Scacco matto: Td8#. Hai ripetuto il finale della partita dell\'Opera.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'click',fen:INIZIO,answer:['b1','g1'],skill:'riconoscere i movimenti',q:'Tocca un pezzo bianco che può saltare sugli altri alla prima mossa.',ok:'Giusto: i Cavalli sono gli unici a saltare.',bad:'Quale pezzo si muove «a L»?'},
   {type:'mc',skill:'riconoscere i movimenti',q:'Come cattura un pedone?',opts:['In avanti','In diagonale, davanti a sé','Come la Torre'],answer:1,ok:'Esatto: avanza dritto, cattura in diagonale.',bad:'Ricorda il pedone bloccato: cattura in diagonale, davanti a sé.'},
   {type:'play',fen:'4k3/8/8/3p4/8/8/8/3QK3 w - - 0 1',line:['d1d5'],libera:true,skill:'muovere la Donna',q:'Cattura il pedone nero con la Donna.',ok:'Bene: Dxd5.',bad:'La Donna in d1 e il pedone d5 stanno sulla stessa colonna.'},
   {type:'mc',skill:'riconoscere i movimenti',q:'Quale di questi pezzi resta sempre sulle case dello stesso colore?',opts:['La Torre','L\'Alfiere','Il Cavallo'],answer:1,ok:'Giusto: muovendosi in diagonale l\'Alfiere non cambia mai colore di casa.',bad:'Pensa a chi si muove solo in diagonale.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
