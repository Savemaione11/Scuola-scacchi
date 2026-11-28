/* Unità «Tecnica del calcolo» (livello 4). */
export default {id:'calcolo',livello:4,titolo:'Tecnica del calcolo',temi:['mateIn3','long'],
 copertina:{fen:'n6k/5rpp/2p1r3/8/6PP/8/1P6/3R2K1 w - - 2 41',arrows:[['d1','d8']],hl:['d8']},
 passi:[
 {kind:'Teoria',title:'Le mosse candidate',type:'theory',fen:'n6k/5rpp/2p1r3/8/6PP/8/1P6/3R2K1 w - - 2 41',arrows:[['d1','d8']],hl:['d8'],
  html:`<p>Calcolare bene significa <b>non guardare tutte le mosse</b>, ma quelle giuste. Si parte dalle <span class="term">mosse candidate</span>: in ordine, prima le mosse <b>forzanti</b>.</p>
  <ol><li><b>Scacchi</b>: l'avversario deve rispondere.</li><li><b>Catture</b>.</li><li><b>Minacce</b> (di matto o di guadagno di materiale).</li></ol>
  <p>Qui il Bianco ha una sola mossa forzante utile: <b>Td8+</b>. Se hai una mossa che dà scacco e porta a matto, calcolala per prima.</p>`},
 {kind:'Teoria',title:'L\'albero delle varianti',type:'theory',fen:'R4bk1/3n1p1p/b2p2pB/p2r4/1p6/1P3NN1/R4PPP/6K1 b - - 0 26',arrows:[['d5','d1']],hl:['d1'],
  html:`<p>Dopo ogni mossa candidata, calcola le risposte dell'avversario: <b>tutte</b> quelle sensate, ma prima quelle forzate (parare uno scacco, catturare). Si costruisce così un <span class="term">albero di varianti</span>. Non serve calcolare tutto: quando ogni ramo porta al tuo vantaggio, fermati.</p>
  <p>Ogni variante finisce in una posizione che puoi giudicare: <b>matto</b>, <b>guadagno di materiale</b> o <b>posizione migliore</b>. Se non riesci a giudicarla, la variante non è abbastanza calcolata.</p>
  <div class="callout">Qui il Nero ha un matto in tre: Td1+ Ce1 Txe1+ Cf1 Txf1#. Ogni mossa dell'avversario è obbligata.</div>`},
 {kind:'Riconosci',title:'Qual è la mossa forzante?',type:'click',orient:'b',fen:'R4bk1/3n1p1p/b2p2pB/p2r4/1p6/1P3NN1/R4PPP/6K1 b - - 0 26',answer:'d1',casaVuota:true,skill:'trovare la mossa forzante',
  html:`<p>Muove il Nero. Il Re bianco è in g1. Tocca la casa dove la Torre dà <b>scacco</b> e apre il matto.</p>`,
  ok:'Esatto: Td1+. È la mossa forzante che porta al matto.',hint:'Cerca uno scacco sull\'ultima traversa del Bianco.',arrowsAfter:[['d5','d1']]},
 {kind:'Esercizio guidato',title:'Matto in tre: la Torre',type:'play',fen:'n6k/5rpp/2p1r3/8/6PP/8/1P6/3R2K1 w - - 2 41',line:['d1d8','e6e8','d8e8','f7f8','e8f8'],matto:true,libera:true,skill:'calcolare una variante forzata',
  html:`<p>Il Re nero è chiuso dai suoi pedoni. Muove il Bianco: <b>scacco, scacco, scacco, matto</b>. Calcola le risposte forzate.</p>`,
  replies:{'e6e8':'1…Te8 Il Nero para.','f7f8':'2…Tf8 Ancora forzata.'},
  hints:['Torre in d8 con scacco.','Dopo la parata, prendi la Torre con scacco.','Dopo l\'ultima parata, la Torre prende in f8: matto.'],hintSq:'d1',
  ok:'Matto: Txf8#. Ogni risposta era forzata, e così il calcolo era semplice.'},
 {kind:'Esercizio guidato',title:'Matto in tre: la Donna',type:'play',orient:'b',fen:'3r2k1/pp3p1p/3rp1p1/2B5/8/1PP1RQ2/P4PPP/1b4K1 b - - 0 22',line:['d6d1','f3d1','d8d1','e3e1','d1e1'],matto:true,libera:true,skill:'calcolare una variante forzata',
  html:`<p>Muove il Nero. Con due Torri sulla stessa colonna si può scambiare la Donna avversaria e dare matto: <b>Td1+!</b> Calcola le risposte.</p>`,
  replies:{'f3d1':'1.Dxd1 Il Bianco ha preso la Torre con la Donna.','e3e1':'2.Te1 Il Bianco para.'},
  hints:['Torre in d1 con scacco.','Dopo la presa, riprendi con l\'altra Torre.','Dopo l\'interposizione, prendi in e1: matto.'],hintSq:'d6',
  ok:'Matto: Txe1#.'},
 {kind:'Attenzione',title:'Il matto vale più di tutto',type:'play',orient:'b',fen:'2kr1r2/p1p4p/1pPq2p1/1Q2pp2/2P5/2B2B2/P4PPP/3R2K1 b - - 0 24',line:['d6d1','f3d1','d8d1','c3e1','d1e1'],matto:true,libera:true,skill:'calcolare una variante forzata',
  html:`<p>La Donna bianca in b5 minaccia il tuo Re e hai pochi pezzi in difesa. Ma c'è un matto in tre con un sacrificio di Donna: <b>calcola prima</b> di difenderti.</p>`,
  replies:{'f3d1':'1.Axd1 L\'Alfiere ha preso la Donna.','c3e1':'2.Ae1 Il Bianco para con l\'Alfiere.'},
  hints:['Donna in d1 con scacco.','Dopo la presa, la Torre riprende.','Dopo l\'interposizione, prendi in e1.'],hintSq:'d6',
  ok:'Matto: Txe1#. Il sacrificio di Donna ha liberato la colonna.'},
 {kind:'Esempio commentato',title:'Una variante, tutte le risposte',type:'replay',start:'R4bk1/3n1p1p/b2p2pB/p2r4/1p6/1P3NN1/R4PPP/6K1 b - - 0 26',
  meta:'Come si controlla una variante: ogni mossa è seguita da risposte forzate.',
  moves:['Rd1+','Ne1','Rxe1+','Nf1','Rxf1#'],
  note:{1:'Prima mossa forzante: la Torre dà scacco sulla prima traversa. Il Re bianco non ha case libere: deve interporre un pezzo.',2:'Il Bianco interpone il Cavallo. È l\'unica parata.',3:'La Torre prende in e1 con scacco: scacco forzato.',4:'Il Bianco interpone il secondo Cavallo. Ancora l\'unica parata.',5:'La Torre prende in f1: matto! Il Re bianco è bloccato dai suoi pezzi.'},
  segni:{1:'!',5:'#'},
  html:`<p>Osserva come ogni mossa ha <b>una sola risposta</b>. Le varianti forzate si calcolano a fondo senza paura: non c'è da scegliere tra tante alternative.</p>`},
 {kind:'Giocala tu',title:'Calcola e gioca',type:'play',orient:'b',fen:'8/2k5/p1p4r/1p6/4PRB1/8/PPP5/1K6 b - - 0 38',line:['h6h1','f4f1','h1f1','g4d1','f1d1'],matto:true,libera:true,skill:'calcolare una variante forzata',
  html:`<p>Matto in tre per il Nero. Prima di muovere, calcola tutte le risposte.</p>`,
  replies:{'f4f1':'1.Tf1 Il Bianco interpone.','g4d1':'2.Ad1 Il Bianco interpone con l\'Alfiere.'},
  hints:['Torre in h1 con scacco.','Dopo l\'interposizione, prendi la Torre.','Dopo l\'ultima parata, prendi in d1: matto.'],hintSq:'h6',
  ok:'Matto: Txd1#.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'trovare la mossa forzante',q:'Quali mosse si calcolano per prime?',opts:['Scacchi, catture, minacce','Mosse di pedone','Mosse di sviluppo'],answer:0,ok:'Esatto: le mosse forzanti.',bad:'Scacchi, catture, minacce: quelle forzanti.'},
   {type:'click',orient:'b',fen:'R4bk1/3n1p1p/b2p2pB/p2r4/1p6/1P3NN1/R4PPP/6K1 b - - 0 26',answer:'d1',casaVuota:true,skill:'trovare la mossa forzante',q:'Tocca la casa dello scacco decisivo.',ok:'Giusto: d1.',bad:'Cerca lo scacco sulla prima traversa.'},
   {type:'play',fen:'2r4k/1p3R2/p2Q1p1p/B4Np1/4b3/6P1/5P1P/6K1 b - - 2 34',line:['c8c1','d6d1','c1d1','a5e1','d1e1'],matto:true,libera:true,orient:'b',skill:'calcolare una variante forzata',q:'Muove il Nero: matto in tre.',ok:'Txe1#.',bad:'Parti con lo scacco sulla prima traversa.'},
   {type:'mc',skill:'calcolare una variante forzata',q:'Quando puoi smettere di calcolare una variante?',opts:['Quando ogni ramo porta a una posizione che sai giudicare','Dopo tre mosse','Mai'],answer:0,ok:'Esatto.',bad:'Quando sai valutare la posizione a cui porta ogni ramo.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
