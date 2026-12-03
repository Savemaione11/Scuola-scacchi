/* Unità «Profilassi» (livello 5). */
const SL='rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 5';
const IT='r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 2 7';
export default {id:'profilassi',livello:5,titolo:'Profilassi',temi:['middlegame','quietMove'],
 copertina:{fen:SL,hl:['b5','a4'],arrows:[['a2','a4']]},
 passi:[
 {kind:'Teoria',title:'Che cosa vuole l\'avversario?',type:'theory',fen:SL,hl:['b7','b5'],arrows:[['b7','b5']],
  html:`<p>La <span class="term">profilassi</span> è l'arte di <b>prevenire</b>: prima di giocare la tua mossa, ti chiedi <i>che cosa vuole l'avversario</i> e se puoi impedirglielo con una mossa che migliora anche la tua posizione.</p>
  <p>Qui il Nero ha preso in c4 e vuole difendere il pedone con ...b5. Una mossa di profilassi è <b>a4</b>: impedisce ...b5 e permette al Bianco di riprendere il pedone in c4 con comodo.</p>
  <div class="callout">La profilassi non è passività: la buona mossa preventiva migliora la tua posizione e peggiora i piani dell'avversario.</div>`},
 {kind:'Teoria',title:'Il metodo',type:'theory',fen:IT,hl:['g4','h3'],arrows:[['c8','g4']],
  html:`<p>Il metodo ha tre domande: <b>1)</b> Qual è la mossa che l'avversario vorrebbe fare? <b>2)</b> Sarebbe un problema per me? <b>3)</b> Posso impedirla senza perdere tempo?</p>
  <p>Qui il Nero vuole giocare ...Ag4, inchiodando il Cavallo f3. Il Bianco ha la mossa preventiva <b>h3</b>: se l'Alfiere va in g4, h3xg4 o l'Alfiere deve ritirarsi.</p>
  <p>Una mossa di profilassi tipica del Bianco nel Giuoco Piano: <b>h3</b>, <b>a4</b>, <b>Cbd2</b>.</p>`},
 {kind:'Riconosci',title:'Che cosa vuole il Nero?',type:'click',fen:SL,answer:'b7',skill:'riconoscere i piani dell\'avversario',
  html:`<p>Il Nero ha preso in c4. Tocca il pedone nero che vorrebbe spingere per difendere il pedone catturato.</p>`,
  ok:'Esatto: il pedone b7 vorrebbe spingere in b5. La mossa preventiva del Bianco è a4.',hint:'Quale pedone nero può proteggere c4 avanzando?'},
 {kind:'Esercizio guidato',title:'Prevenire ...b5',type:'play',fen:SL,line:['a2a4'],skill:'prevenire un piano',
  html:`<p>Muove il Bianco. Impedisci il piano del Nero senza perdere tempo.</p>`,
  hints:['Quale pedone può guardare b5?','Pedone a2 in a4.'],hintSq:'a2',
  ok:'Bene: a4. Ora ...b5 è impossibile e il pedone c4 sarà ripreso.'},
 {kind:'Esercizio guidato',title:'Prevenire l\'inchiodatura',type:'play',fen:IT,line:['h2h3'],skill:'prevenire un piano',
  html:`<p>Muove il Bianco. Il Nero minaccia di giocare ...Ag4 e inchiodare il Cavallo. Prevenilo con una mossa di pedone.</p>`,
  hints:['Quale pedone può controllare g4?','Pedone h2 in h3.'],hintSq:'h2',
  ok:'Bene: h3. L\'Alfiere nero non può più andare in g4 a inchiodare il Cavallo senza essere preso.'},
 {kind:'Attenzione',title:'Profilassi non è passività',type:'theory',fen:IT,hl:['h3'],
  html:`<p>Una mossa preventiva ha senso solo se <b>risolve un problema concreto</b>. Giocare h3 quando il Nero non ha nessuna minaccia può essere un tempo perso. La profilassi è una mossa utile e intelligente, non un modo per rimandare le decisioni.</p>
  <p>Chiediti sempre: se faccio questa mossa, l'avversario ha un'altra buona idea? Se sì, la profilassi non basta: devi anche agire.</p>`},
 {kind:'Esempio commentato',title:'Il Giuoco Piano con profilassi',type:'replay',
  meta:'Un\'apertura calma, tutta basata su mosse preventive e di manovra.',
  moves:['e4','e5','Nf3','Nc6','Bc4','Bc5','c3','Nf6','d3','d6','O-O','O-O','h3','a5','Re1','Ba7'],
  note:{1:'Il Bianco occupa il centro.',2:'Il Nero risponde allo stesso modo.',3:'Il Cavallo attacca e5.',4:'Il Nero difende.',5:'L\'Alfiere punta su f7.',6:'Il Nero fa lo stesso.',7:'Il Bianco prepara d4 e crea una casa per l\'Alfiere.',8:'Il Nero attacca e4.',9:'Difesa solida e protezione di e4.',10:'Il Nero difende e5.',11:'Il Bianco arrocca.',12:'Il Nero arrocca.',13:'Profilassi: toglie la casa g4 all\'Alfiere nero.',14:'Il Nero sistema la sua posizione: a5 evita b4 e ritira l\'Alfiere.',15:'La Torre si sistema sulla colonna e.',16:'L\'Alfiere si ritira in sicurezza e mantiene la diagonale.'},
  html:`<p>Questa apertura si chiama «Giuoco Pianissimo»: nessuna fretta, tante piccole mosse che migliorano la posizione e impediscono i piani dell'avversario.</p>`},
 {kind:'Giocala tu',title:'Gioca il Giuoco Pianissimo',type:'play',fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',line:['e2e4','e7e5','g1f3','b8c6','f1c4','f8c5','c2c3','g8f6','d2d3','d7d6','e1g1','e8g8','h2h3'],skill:'prevenire un piano',
  html:`<p>Gioca col Bianco. Sviluppa con calma e finisci con la mossa preventiva <b>h3</b>.</p>`,
  replies:{'e7e5':'1…e5','b8c6':'2…Cc6','f8c5':'3…Ac5','g8f6':'4…Cf6','d7d6':'5…d6','e8g8':'6…O-O'},
  hints:['e4.','Cf3.','Ac4.','c3.','d3.','O-O.','h3: prevenire Ag4.'],
  ok:'Bene: hai applicato la profilassi.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'prevenire un piano',q:'Qual è la domanda chiave della profilassi?',opts:['Che cosa vuole fare l\'avversario?','Come attacco il Re?','Quanti pezzi ho?'],answer:0,ok:'Esatto.',bad:'Che cosa vuole fare l\'avversario, e posso impedirglielo?'},
   {type:'click',fen:SL,answer:'b7',skill:'riconoscere i piani dell\'avversario',q:'Tocca il pedone che vorrebbe spingere per difendere il pedone c4.',ok:'Giusto.',bad:'È il pedone b7.'},
   {type:'play',fen:IT,line:['h2h3'],skill:'prevenire un piano',q:'Muove il Bianco: previeni ...Ag4.',ok:'h3.',bad:'Il pedone h2 controlla g4 da h3.'},
   {type:'mc',skill:'prevenire un piano',q:'Una mossa preventiva va giocata…',opts:['Solo se risolve un problema concreto','Sempre','Mai'],answer:0,ok:'Esatto.',bad:'Solo se esiste una minaccia reale.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
