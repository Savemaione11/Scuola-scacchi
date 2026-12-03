/* Unità «Valore dei pezzi» (livello 1). */
const INIZIO='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const IMM='rnb1k1nr/p2p1ppp/5q2/1pbN1N1P/4PBP1/3P1Q2/PPP5/R4KR1 b kq - 4 17';
const IMM2='rnb1k1nr/p2p1ppp/3B4/1p1N1N1P/4P1P1/3P1Q2/PqP5/R4Kb1 w kq - 0 19';
export default {id:'valore-pezzi',livello:1,titolo:'Valore dei pezzi',temi:['advantage'],
 copertina:{fen:INIZIO,hl:['d1','d8']},
 passi:[
 {kind:'Teoria',title:'Un punteggio per ogni pezzo',type:'theory',fen:INIZIO,hl:['d1','a1','c1','b1','a2'],
  html:`<p>Per capire se uno scambio conviene si dà ai pezzi un valore in «pedoni»:</p>
  <ul><li>Pedone = <b>1</b></li><li>Cavallo = <b>3</b></li><li>Alfiere = <b>3</b> (con la coppia dei due Alfieri, un po' di più)</li><li>Torre = <b>5</b></li><li>Donna = <b>9</b></li></ul>
  <p>Il Re non ha valore: se lo perdi, perdi la partita. Con 39 punti per parte all'inizio, chi ha più punti ha un <span class="term">vantaggio materiale</span>.</p>
  <div class="callout">Sono valori orientativi. Una posizione particolare può valere più dei numeri: lo vedrai nella trappola e nella partita.</div>`},
 {kind:'Teoria',title:'Quando conviene scambiare',type:'theory',fen:'r3k3/2n5/8/8/8/8/6B1/4K3 w - - 0 1',arrows:[['g2','a8']],hl:['a8'],
  html:`<p>Uno scambio conviene se prendi più di quanto dai. Qui l'Alfiere (3) cattura la Torre (5) in a8, difesa dal Cavallo: dopo la ripresa il Bianco ha guadagnato 2 punti. Si dice <span class="term">vincere la qualità</span>, cioè una Torre contro un pezzo leggero.</p>
  <p>Prima di catturare, conta: <b>cosa prendo, cosa perdo, chi può riprendere?</b></p>
  <div class="callout">Un pezzo leggero è l'Alfiere o il Cavallo; un pezzo pesante è la Torre o la Donna.</div>`},
 {kind:'Riconosci',title:'Il pezzo più prezioso',type:'click',fen:'4k3/3q1n2/8/8/8/8/8/3RK3 w - - 0 1',answer:'d7',skill:'contare il materiale',
  html:`<p>La Torre bianca può catturare uno dei pezzi neri: quale vale di più? Toccalo.</p>`,
  ok:'La Donna in d7 (9) vale più del Cavallo (3). Dopo Txd7 Rxd7 il Bianco ha dato una Torre (5) per una Donna (9).',hint:'Segui la colonna d: la Torre vede un pezzo nero.',arrowsAfter:[['d1','d7']]},
 {kind:'Esercizio guidato',title:'Vinci la qualità',type:'play',fen:'r3k3/2n5/8/8/8/8/6B1/4K3 w - - 0 1',line:['g2a8','c7a8'],libera:true,skill:'valutare uno scambio',
  html:`<p>Cattura la Torre con l'Alfiere. Il Cavallo riprende, ma tu hai guadagnato: <b>3 contro 5</b>.</p>`,
  hints:['L\'Alfiere va lungo la lunga diagonale.','Da g2 prende in a8.'],hintSq:'g2',
  ok:'Bene: Axa8 Cxa8. Hai dato un pezzo da 3 e ne hai preso uno da 5.'},
 {kind:'Esercizio guidato',title:'Salva il pezzo più importante',type:'play',fen:'6k1/8/8/3p4/2N1Q3/8/8/4K3 w - - 0 1',line:['e4d5'],libera:true,skill:'valutare uno scambio',
  html:`<p>Il pedone nero in d5 attacca la Donna e il Cavallo insieme. Non puoi salvare tutto muovendo a caso: <b>usa la Donna (9) per catturare il pedone</b> e annulla la minaccia.</p>`,
  hints:['Chi attacca i due pezzi? Il pedone.','La Donna cattura in d5 con scacco.'],hintSq:'e4',
  ok:'Perfetto: Dxd5+. Hai tolto l\'attaccante e hai dato scacco.'},
 {kind:'Attenzione',title:'Il matto vale più della Donna',type:'play',fen:'r5k1/5ppp/8/8/3Q4/8/5PPP/3R2K1 w - - 0 1',line:['d4d8','a8d8','d1d8'],matto:true,skill:'il valore dipende dalla posizione',
  html:`<p>Il Re nero è chiuso dai suoi pedoni. Il Bianco può sacrificare la Donna (9) ma <b>vincere la partita</b>. I punti sono una guida, non una legge: un matto vale più di tutto il materiale.</p>`,
  replies:{'a8d8':'1…Txd8 Il Nero ha preso la Donna.'},
  hints:['Porta la Donna sull\'ultima traversa con scacco.','Dopo la presa, la Torre in d1 può riprendere sulla stessa colonna.'],
  ok:'Td8#: due pezzi sacrificati o scambiati, ma la partita è finita. Valuta sempre se esiste un matto.'},
 {kind:'Partita storica',title:'L\'Immortale: il finale',type:'replay',start:IMM,
  meta:'Adolf Anderssen contro Lionel Kieseritzky, Londra 1851. Ripartiamo dalla posizione dopo 17.Cd5.',
  moves:['Qxb2','Bd6','Bxg1','e5','Qxa1+','Ke2','Na6','Nxg7+','Kd8','Qf6+','Nxf6','Be7#'],
  note:{1:'Il Nero mangia un pedone e attacca la Torre a1.',2:'Il Bianco ignora la minaccia e attacca la Torre h8.',3:'Il Nero prende la seconda Torre: ora ha già due Torri, un Alfiere e un pedone di vantaggio.',4:'Il Bianco avanza e5: apre la diagonale dell\'Alfiere d6.',5:'Il Nero prende l\'altra Torre. Il Bianco ha dato via due Torri.',6:'Unica mossa legale: il Re si sposta in e2.',7:'Il Nero sviluppa il Cavallo.',8:'Il Cavallo dà scacco e rompe il riparo del Re.',9:'Il Re nero è costretto a muoversi.',10:'La Donna si sacrifica: ecco il vero colpo.',11:'Il Nero deve prendere, poi arriva il matto.',12:'Scacco matto con l\'Alfiere e il Cavallo. Il Bianco ha dato Donna, due Torri e un Alfiere per vincere con soli tre pezzi leggeri.'},
  segni:{10:'!!',12:'#'},
  html:`<p>Il Bianco è sotto di una montagna di materiale: due Torri e una Donna rispetto al Nero. Eppure vince, perché il Re nero è esposto e i suoi pezzi sono lontani. È l'esempio perfetto di come il valore dei pezzi sia un punto di partenza, non l'ultima parola.</p>`},
 {kind:'Giocala tu',title:'Dai il matto come Anderssen',type:'play',fen:IMM2,line:['e4e5','b2a1','f1e2','b8a6','f5g7','e8d8','f3f6','g8f6','d6e7'],matto:true,libera:true,skill:'il valore dipende dalla posizione',
  html:`<p>Il Nero ha preso la seconda Torre. Muove il Bianco: sacrifica ancora e rigioca il finale della partita, cinque mosse fino al matto. Il Nero risponde come nella partita: oggi sappiamo che con la difesa migliore si sarebbe salvato.</p>`,
  replies:{'b2a1':'19…Dxa1+','b8a6':'20…Ca6','e8d8':'21…Rd8','g8f6':'22…Cxf6'},
  hints:['Avanza il pedone di Re: apre la diagonale del tuo Alfiere.','Dopo lo scacco il Re si sposta in e2.','Il Cavallo prende in g7 con scacco.','Donna in f6 con scacco: il Nero deve prenderla.','Alfiere in e7: matto.'],
  ok:'Ae7#. Hai ripetuto una delle combinazioni più famose di sempre.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'contare il materiale',q:'Quanto vale una Torre?',opts:['3 punti','5 punti','9 punti'],answer:1,ok:'Esatto: 5.',bad:'La Torre vale 5; il Cavallo 3, la Donna 9.'},
   {type:'mc',skill:'valutare uno scambio',q:'Alfiere (3) per Torre (5): è uno scambio vantaggioso?',opts:['Sì, per chi prende la Torre','No, per chi prende la Torre','È alla pari'],answer:0,ok:'Esatto: chi prende la Torre guadagna 2 punti.',bad:'Chi prende la Torre ottiene 5 e dà 3: ci guadagna.'},
   {type:'click',fen:'4k3/3q1n2/8/8/8/8/8/3RK3 w - - 0 1',answer:'d7',skill:'contare il materiale',q:'Tocca il pezzo nero di maggior valore che la Torre bianca può catturare.',ok:'Giusto: la Donna.',bad:'Quale pezzo vale 9?'},
   {type:'play',fen:'r5k1/5ppp/8/8/3Q4/8/5PPP/3R2K1 w - - 0 1',line:['d4d8','a8d8','d1d8'],matto:true,skill:'il valore dipende dalla posizione',q:'Muove il Bianco e vince con un sacrificio.',ok:'Td8#: il matto vale più della Donna.',bad:'Cerca un sacrificio che porti al matto del corridoio.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
