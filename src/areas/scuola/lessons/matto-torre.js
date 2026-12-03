/* Unità «Matto con Torre e Re» (livello 1). */
const R0='8/8/8/8/k7/8/2K5/7R w - - 0 1';
export default {id:'matto-torre',livello:1,titolo:'Matto con Torre e Re',temi:['mateIn1','mateIn2'],
 copertina:{fen:'R3k3/8/4K3/8/8/8/8/8 b - - 0 1',arrows:[['a8','e8']],hl:['e8']},
 passi:[
 {kind:'Teoria',title:'Il matto sul bordo',type:'theory',fen:'R3k3/8/4K3/8/8/8/8/8 b - - 0 1',arrows:[['a8','e8']],hl:['e8'],
  html:`<p>Anche con Torre e Re contro il Re si vince sempre, ma la tecnica è più lunga di quella con la Donna. Il matto si dà sul bordo: qui la Torre in a8 dà scacco sull'ultima traversa e il Re in e6 toglie le case d7, e7, f7.</p>
  <p>Il Re bianco deve guidare: va in <span class="term">opposizione</span> al Re nero (uno di fronte all'altro con una casa in mezzo) e la Torre dà scacco appena possibile.</p>`},
 {kind:'Teoria',title:'Il taglio a distanza',type:'theory',fen:'4k3/8/3K4/8/8/R7/8/8 w - - 0 1',arrows:[['a3','f3'],['f3','f8']],hl:['f3'],
  html:`<p>Per spingere il Re avversario verso il bordo si «taglia» la scacchiera con la Torre: la Torre sta <b>lontana</b> dal Re nemico (almeno un'intera colonna di distanza), perché se sta accanto può essere catturata. Qui la Torre, portata in f3, impedisce al Re di passare dalla colonna f.</p>
  <p>Alterna: una mossa di Torre per restringere, una mossa di Re per avvicinarsi. Non dimenticare che una Torre troppo vicina al Re nemico va persa.</p>
  <div class="callout">Controlla sempre che la Torre non sia attaccata dal Re avversario prima di muoverla.</div>`},
 {kind:'Riconosci',title:'Dov\'è il matto?',type:'click',fen:'4k3/8/4K3/8/8/8/8/R7 w - - 0 1',answer:'a8',casaVuota:true,skill:'trovare il matto',
  html:`<p>Il Re nero è in e8, il Re bianco in e6. Tocca la casa in cui la Torre dà matto.</p>`,
  ok:'Esatto: Ta8#. Il Re bianco toglie d7, e7, f7; la Torre toglie d8 e f8 e dà scacco.',hint:'Cerca uno scacco sull\'ultima traversa.',arrowsAfter:[['a1','a8']]},
 {kind:'Esercizio guidato',title:'Il taglio in una mossa',type:'play',fen:'4k3/8/3K4/8/8/R7/8/8 w - - 0 1',line:['a3f3','e8d8','f3f8'],matto:true,libera:true,skill:'tagliare il Re',
  html:`<p>Il Re nero è in e8 e il tuo Re è in d6. Una mossa di Torre toglie tutto il resto dello spazio. Poi dai il matto. <b>Matto in due.</b></p>`,
  replies:{'e8d8':'1…Rd8 Unica mossa.'},
  hints:['Porta la Torre su una colonna lontana dal Re nero.','Torre in f3: il Re nero va solo in d8.','Dopo Rd8 la Torre in f8 dà scacco: il Re in d6 toglie c7, d7, e7.'],
  ok:'Matto: Tf8#.'},
 {kind:'Esercizio guidato',title:'L\'opposizione',type:'play',fen:'8/8/2R5/8/8/3K4/8/3k4 w - - 0 1',line:['d3e3','d1e1','c6c1'],matto:true,libera:true,skill:'usare l\'opposizione',
  html:`<p>Il Re nero è sul bordo inferiore, la Torre ti ha già «tagliato» sulla colonna c. Porta il Re in <b>opposizione</b>, poi dai il matto.</p>`,
  replies:{'d1e1':'1…Re1 Unica mossa.'},
  hints:['Il Re bianco si mette di fronte al Re nero, con una casa in mezzo.','Re in e3: al Nero resta solo e1.','Poi la Torre scende in c1: scacco e matto.'],
  ok:'Matto: Tc1#.'},
 {kind:'Attenzione',title:'Attento allo stallo',type:'play',fen:'k7/8/K7/8/8/8/8/3R4 w - - 0 1',line:['d1d8'],matto:true,libera:true,skill:'evitare lo stallo',
  errori:{d1b1:'Stallo! Il Nero non ha mosse legali e non è sotto scacco: patta. Prima di una mossa di Torre «di blocco», conta le case libere del Re nero.'},
  html:`<p>Una tentazione: chiudere il Re con una mossa di Torre che non dà scacco. Trova il matto in una mossa.</p>`,
  hints:['Dai scacco sull\'ultima traversa.','Torre in d8.'],hintSq:'d1',
  ok:'Matto: Td8#. Con Tb1 sarebbe stato stallo.'},
 {kind:'Esempio commentato',title:'Dal bordo al matto',type:'replay',start:R0,
  meta:'Il Nero ha il Re in a4, il Bianco Re in c2 e Torre in h1.',
  moves:['Rh5','Kb4','Kd3','Kb3','Rb5+','Ka4','Kc4','Ka3','Kc3','Ka2','Ra5+','Kb1','Ra3','Kc1','Ra1#'],
  note:{1:'La Torre in h5 chiude la quinta traversa da lontano: il Re nero non può salire.',2:'Il Re nero tenta di avvicinarsi.',3:'Il Re bianco si avvicina, tenendo la Torre protetta dal bordo.',4:'Il Nero si sposta.',5:'La Torre dà scacco sulla colonna b.',6:'Il Re nero va sul bordo.',7:'Il Re bianco avanza, controllando b3 e b4.',8:'Il Re nero a3.',9:'Opposizione quasi completa.',10:'Il Nero va in a2.',11:'Scacco con la Torre sulla colonna a.',12:'Il Re nero è forzato.',13:'La Torre in a3 toglie al Nero la colonna a e prepara il matto.',14:'Unica mossa.',15:'Scacco matto: la Torre in a1 dà scacco sulla prima traversa, il Re in c3 controlla b2, c2, d2.'},
  segni:{15:'#'},
  html:`<p>Osserva il metodo: la Torre sta lontana dal Re nero e lo costringe sul bordo, il Re bianco si avvicina un passo alla volta, poi il matto sul bordo.</p>`},
 {kind:'Giocala tu',title:'Gioca il matto',type:'play',fen:R0,line:['h1h5','a4b4','c2d3','b4b3','h5b5','b3a4','d3c4','a4a3','c4c3','a3a2','b5a5','a2b1','a5a3','b1c1','a3a1'],matto:true,libera:true,skill:'tagliare il Re',
  html:`<p>Rigioca la sequenza dall'inizio: Torre in h5, poi avvicina il Re e infine dai matto.</p>`,
  replies:{'a4b4':'1…Rb4','b4b3':'2…Rb3','b3a4':'3…Ra4','a4a3':'4…Ra3','a3a2':'5…Ra2','a2b1':'6…Rb1','b1c1':'7…Rc1'},
  hints:['Torre in h5.','Re in d3.','Torre in b5 con scacco.','Re in c4.','Re in c3.','Torre in a5 con scacco.','Torre in a3.','Torre in a1: matto.'],
  ok:'Scacco matto con Torre e Re.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'tagliare il Re',q:'La Torre, per restringere il Re avversario, dove deve stare?',opts:['Accanto al Re avversario','Lontana dal Re avversario','Davanti al proprio Re'],answer:1,ok:'Esatto: lontana, per non essere catturata.',bad:'Una Torre vicina al Re nemico può essere catturata: tienila lontana.'},
   {type:'click',fen:'4k3/8/4K3/8/8/8/8/R7 w - - 0 1',answer:'a8',casaVuota:true,skill:'trovare il matto',q:'Tocca la casa dove la Torre dà scacco matto.',ok:'Giusto: a8.',bad:'Cerca lo scacco sull\'ultima traversa.'},
   {type:'play',fen:'k7/8/K7/8/8/8/8/3R4 w - - 0 1',line:['d1d8'],matto:true,libera:true,skill:'evitare lo stallo',q:'Matto in una mossa, evitando lo stallo.',ok:'Td8#.',bad:'Attenzione allo stallo con Tb1.'},
   {type:'mc',skill:'usare l\'opposizione',q:'Che cos\'è l\'opposizione?',opts:['I due Re si fronteggiano con una casa in mezzo','I due Re sono su case di colore diverso','Un Re cattura l\'altro'],answer:0,ok:'Esatto.',bad:'È la situazione in cui i due Re stanno uno di fronte all\'altro con una sola casa in mezzo.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
