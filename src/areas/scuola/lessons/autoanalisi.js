/* Unità «Analisi delle proprie partite» (livello 6). */
const A='2r2rk1/5pp1/p3p2p/1p2P3/7Q/PP4R1/1P4PP/2q1R2K b - - 4 31';
export default {id:'autoanalisi',livello:6,titolo:'Analisi delle proprie partite',temi:['backRankMate','hangingPiece'],
 copertina:{fen:A,arrows:[['c1','e1']],hl:['e1']},
 passi:[
 {kind:'Teoria',title:'Perché analizzare le proprie partite',type:'theory',fen:A,arrows:[['c1','e1']],hl:['e1'],
  html:`<p>Giocare molto non basta: si migliora <b>analizzando</b>. Ogni partita contiene due o tre momenti decisivi. Se li capisci, non li ripeti.</p>
  <p>Il metodo è semplice e dura dieci minuti:</p>
  <ol><li>Rigioca la partita da solo, <b>senza motore</b>.</li><li>Segna i momenti in cui eri incerto.</li><li>Poi usa il motore per controllare.</li><li>Scrivi una frase per ogni errore: <b>«Ho sbagliato perché…»</b>.</li></ol>`},
 {kind:'Teoria',title:'Che tipo di errore era?',type:'theory',fen:A,arrows:[['c1','e1']],hl:['e1'],
  html:`<p>Ogni errore ha una causa. Impara a riconoscerla:</p>
  <ul><li><b>Svista tattica</b>: un pezzo lasciato in presa, un matto non visto.</li>
  <li><b>Errore di calcolo</b>: hai visto la tattica ma non l'hai calcolata fino in fondo.</li>
  <li><b>Errore strategico</b>: pezzi mal piazzati, piani confusi.</li>
  <li><b>Apertura</b>: mosse a memoria che non hai capito.</li>
  <li><b>Tempo e nervi</b>: hai giocato di fretta.</li></ul>
  <div class="callout">Quasi tutti gli errori da principiante sono svista tattica: controlla sempre scacchi, catture e minacce.</div>`},
 {kind:'Riconosci',title:'La svista da scoprire',type:'click',orient:'b',fen:A,answer:'e1',casaVuota:true,skill:'trovare la svista',
  html:`<p>Il Bianco ha giocato Te1. Muove il Nero: tocca la casa dove la Donna <b>dà matto</b>.</p>`,
  ok:'Esatto: Dxe1#. Il Bianco ha lasciato scoperto il Re.',hint:'Il Re bianco è in h1 e non ha case libere.'},
 {kind:'Esercizio guidato',title:'Matto in una',type:'play',orient:'b',fen:A,line:['c1e1'],matto:true,libera:true,skill:'trovare la svista',
  html:`<p>Muove il Nero. Cerca la mossa che il Bianco non ha previsto.</p>`,
  hints:['Una cattura con scacco matto.'],hintSq:'c1',
  ok:'Matto: Dxe1#.'},
 {kind:'Esercizio guidato',title:'Pezzo in presa',type:'play',fen:'rn2r1k1/ppq2ppp/4b3/1Q1p4/8/2P1B3/PKP2PPP/3R1B1R w - - 5 16',line:['b5e8'],matto:true,libera:true,skill:'pezzo in presa',
  html:`<p>Muove il Bianco. La Torre nera in e8 è debole: <b>prendila e dai scacco matto</b>.</p>`,
  hints:['Prendi la Torre.'],hintSq:'b5',
  ok:'Matto: Dxe8#.'},
 {kind:'Attenzione',title:'Non fidarti solo del motore',type:'theory',fen:A,arrows:[['c1','e1']],hl:['e1'],
  html:`<p>Il motore ti dice <b>che cosa</b> era meglio, non <b>perché</b> l'hai sbagliato. Se lo guardi subito, impari poco.</p>
  <ul><li>Prima prova a trovare tu la mossa migliore.</li><li>Poi guarda il motore e chiediti: perché non l'ho vista?</li><li>Tieni un <b>quaderno degli errori</b>: dopo qualche settimana vedrai sempre gli stessi.</li></ul>`},
 {kind:'Esempio commentato',title:'Un momento decisivo',type:'replay',start:'2r2rk1/5pp1/p3p2p/1p2P3/7Q/PP4R1/1P4PP/2q1R2K b - - 4 31',
  meta:'Un momento critico: il Bianco ha appena commesso una svista.',
  moves:['Qxe1#'],
  note:{1:'Il Bianco ha giocato Te1, ma la Donna nera lo cattura con matto: la Torre g3 non difende la prima traversa.'},
  segni:{1:'#'},
  html:`<p>Un errore da una mossa: il Bianco non ha controllato le <b>minacce dell'avversario</b> prima di muovere. Capita a tutti: per questo analizziamo.</p>`},
 {kind:'Giocala tu',title:'Trova il matto',type:'play',orient:'b',fen:'7k/p5p1/5n2/2p5/P2R3P/6p1/6P1/4rR1K b - - 2 32',line:['e1f1'],matto:true,libera:true,skill:'trovare la svista',
  html:`<p>Muove il Nero. Il Bianco ha lasciato il Re in h1 senza difese.</p>`,
  hints:['Cattura con scacco.'],hintSq:'e1',
  ok:'Matto: Txf1#.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'metodo di analisi',q:'Qual è la prima cosa da fare dopo una partita?',opts:['Rigiocarla senza motore','Accendere il motore','Cancellare la partita'],answer:0,ok:'Esatto.',bad:'Prima pensa tu, poi il motore.'},
   {type:'mc',skill:'metodo di analisi',q:'Quale errore è il più frequente tra i principianti?',opts:['Svista tattica','Errore di apertura','Errore strategico'],answer:0,ok:'Esatto.',bad:'Le sviste tattiche.'},
   {type:'play',orient:'b',fen:A,line:['c1e1'],matto:true,libera:true,skill:'trovare la svista',q:'Muove il Nero: matto in una.',ok:'Dxe1#.',bad:'Cattura con scacco matto.'},
   {type:'mc',skill:'metodo di analisi',q:'A che cosa serve il quaderno degli errori?',opts:['A vedere gli errori che ripeti','A copiare le aperture','A contare le vittorie'],answer:0,ok:'Esatto.',bad:'Mostra gli errori ricorrenti.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
