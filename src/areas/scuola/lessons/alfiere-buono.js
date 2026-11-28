/* Unità «Alfiere buono e cattivo» (livello 4). */
const F='r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 2 5';
const SL='rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq - 0 5';
const CK='rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4';
export default {id:'alfiere-buono',livello:4,titolo:'Alfiere buono e cattivo',temi:['middlegame','bishopEndgame'],
 copertina:{fen:F,hl:['c8'],arrows:[['c8','a6']]},
 passi:[
 {kind:'Teoria',title:'Alfiere buono e cattivo',type:'theory',fen:F,hl:['c8','d5','e6'],arrows:[['c8','e6'],['c8','d7']],
  html:`<p>Ogni Alfiere resta sempre sullo stesso colore di case. Se i tuoi pedoni stanno sulle case dello stesso colore del tuo Alfiere, l'Alfiere ha poco spazio: è un <span class="term">Alfiere cattivo</span>. Se i pedoni sono sull'altro colore, l'Alfiere è <b>buono</b>.</p>
  <p>Qui il Nero ha i pedoni e6 e d5 sulle case chiare, come il suo Alfiere di c8: è chiuso dentro la catena. Il suo problema è come farlo uscire.</p>
  <div class="callout">Regola pratica: posiziona i pedoni sul colore opposto a quello dell'Alfiere. E se l'Alfiere resta cattivo, scambialo o portalo fuori dalla catena.</div>`},
 {kind:'Teoria',title:'Come migliorarlo',type:'theory',fen:SL,hl:['c8','f5'],arrows:[['c8','f5']],
  html:`<p>Tre rimedi per un Alfiere cattivo:</p>
  <ul><li><b>Sviluppalo prima</b> di chiudere la catena di pedoni: nella Slava e nella Caro-Kann il Nero mette l'Alfiere in f5 <i>prima</i> di giocare e6.</li>
  <li><b>Scambialo</b> con un Alfiere o un Cavallo avversario, per esempio in a6 o d7.</li>
  <li><b>Cambia struttura</b> con una spinta di pedone che apre le diagonali.</li></ul>
  <div class="callout">Un Alfiere cattivo ma ben piazzato è meglio di uno buono mal piazzato: l'attività conta più della teoria.</div>`},
 {kind:'Riconosci',title:'Dov\'è l\'Alfiere cattivo?',type:'click',fen:F,answer:'c8',skill:'riconoscere un Alfiere cattivo',
  html:`<p>Muove il Nero. Tocca l'Alfiere nero che i propri pedoni chiudono.</p>`,
  ok:'Esatto: l\'Alfiere di c8. I pedoni e6 e d5 sono sulle sue stesse case e lo chiudono.',hint:'È l\'Alfiere che sta sulle case chiare, come i pedoni d5 ed e6.'},
 {kind:'Esercizio guidato',title:'Sviluppa l\'Alfiere nella Slava',type:'play',orient:'b',fen:SL,line:['c8f5'],skill:'sviluppare l\'Alfiere esterno',
  html:`<p>Muove il Nero. Sviluppa l'Alfiere di Donna <b>prima</b> di giocare e6: così non rimarrà chiuso.</p>`,
  hints:['L\'Alfiere deve uscire dalla catena.','Alfiere in f5, fuori dai pedoni.'],hintSq:'c8',
  ok:'Bene: Af5. Ora l\'Alfiere è fuori e il pedone e6 non lo chiuderà.'},
 {kind:'Esercizio guidato',title:'La stessa idea nella Caro-Kann',type:'play',orient:'b',fen:CK,line:['c8f5'],skill:'sviluppare l\'Alfiere esterno',
  html:`<p>Muove il Nero. Stessa idea: Alfiere fuori prima di e6.</p>`,
  hints:['Quale Alfiere deve uscire?','Alfiere in f5.'],hintSq:'c8',
  ok:'Bene: Af5. È la mossa tipica della Caro-Kann.'},
 {kind:'Attenzione',title:'Non scambiare il tuo Alfiere buono',type:'theory',fen:F,hl:['f8'],arrows:[['f8','b4']],
  html:`<p>Nella stessa posizione, l'Alfiere nero di f8 (case scure) è <b>buono</b>: i pedoni neri sono sulle case chiare. Non scambiarlo per il Cavallo avversario senza motivo. Spesso conviene tenere l'Alfiere buono e scambiare quello cattivo.</p>
  <p>E quando tocca a te cambiare, scegli lo scambio che migliora la tua struttura: cambia l'Alfiere cattivo con un Cavallo o con l'Alfiere buono avversario.</p>`},
 {kind:'Esempio commentato',title:'La Difesa Slava',type:'replay',
  meta:'La linea principale della Slava: l\'Alfiere di Donna esce prima dei pedoni.',
  moves:['d4','d5','c4','c6','Nf3','Nf6','Nc3','dxc4','a4','Bf5','e3','e6','Bxc4','Bb4','O-O','Nbd7'],
  note:{1:'Pedone di Donna.',2:'Il Nero risponde allo stesso modo.',3:'Il Gambetto di Donna.',4:'La Slava: il pedone c6 sostiene d5.',5:'Sviluppo.',6:'Sviluppo.',7:'Il Cavallo attacca d5.',8:'Il Nero prende il pedone.',9:'Il Bianco impedisce b5.',10:'Il Nero porta l\'Alfiere fuori dalla catena.',11:'Il Bianco prepara la ripresa.',12:'Ora il Nero può giocare e6: l\'Alfiere è già fuori.',13:'Il Bianco riprende il pedone.',14:'Inchiodatura sul Cavallo.',15:'Il Bianco arrocca.',16:'Il Nero sviluppa l\'altro Cavallo: la posizione è equilibrata.'},
  html:`<p>Il Nero ha un solo problema ricorrente: l'Alfiere di c8. La Slava lo risolve sviluppandolo fuori dalla catena, prima di giocare e6.</p>`},
 {kind:'Giocala tu',title:'Gioca la Slava',type:'play',orient:'b',fen:'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1',line:['d7d5','c2c4','c7c6','g1f3','g8f6','b1c3','d5c4','a2a4','c8f5','e2e3','e7e6'],libera:true,skill:'sviluppare l\'Alfiere esterno',
  html:`<p>Giochi col Nero. Dopo 1.d4: d5, c6, Cf6, dxc4 e soprattutto <b>Af5</b> prima di e6.</p>`,
  replies:{'c2c4':'2.c4','g1f3':'3.Cf3','b1c3':'4.Cc3','a2a4':'5.a4','e2e3':'6.e3'},
  hints:['Pedone d5.','Pedone c6.','Cavallo f6.','Prendi in c4.','Alfiere in f5.','Ora e6.'],
  ok:'Bene: hai sviluppato l\'Alfiere prima di e6.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'riconoscere un Alfiere cattivo',q:'Quando un Alfiere è cattivo?',opts:['Quando i propri pedoni stanno sulle sue stesse case','Quando è lontano dal Re','Quando ha meno di 3 punti'],answer:0,ok:'Esatto.',bad:'Quando i propri pedoni stanno sulle case dello stesso colore.'},
   {type:'click',fen:F,answer:'c8',skill:'riconoscere un Alfiere cattivo',q:'Tocca l\'Alfiere cattivo.',ok:'Giusto.',bad:'È l\'Alfiere di c8.'},
   {type:'play',orient:'b',fen:CK,line:['c8f5'],skill:'sviluppare l\'Alfiere esterno',q:'Muove il Nero: sviluppa l\'Alfiere fuori dalla catena.',ok:'Af5.',bad:'L\'Alfiere va in f5.'},
   {type:'mc',skill:'sviluppare l\'Alfiere esterno',q:'Nella Slava, quando si sviluppa l\'Alfiere di Donna?',opts:['Prima di giocare e6','Dopo e6','Mai'],answer:0,ok:'Esatto.',bad:'Prima di giocare e6, altrimenti rimane chiuso.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
