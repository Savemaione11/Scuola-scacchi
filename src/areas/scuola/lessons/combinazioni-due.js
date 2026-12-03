/* Unità «Combinazioni a due mosse» (livello 3). */
const LT0='rn3rk1/pbppq1pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R w KQ - 6 11';
export default {id:'combinazioni-due',livello:3,titolo:'Combinazioni a due mosse',temi:['mateIn2','sacrifice'],
 copertina:{fen:'3r3k/p4p1p/1p3Pp1/2p5/7P/1P2Q1P1/P3RK2/7q w - - 5 46',arrows:[['e3','e8']],hl:['e8']},
 passi:[
 {kind:'Teoria',title:'Che cos\'è una combinazione',type:'theory',fen:'3r3k/p4p1p/1p3Pp1/2p5/7P/1P2Q1P1/P3RK2/7q w - - 5 46',arrows:[['e3','e8'],['e2','e8']],hl:['e8'],
  html:`<p>Una <span class="term">combinazione</span> è una sequenza di mosse forzate, di solito con un <b>sacrificio</b>, che porta a un guadagno concreto: un matto o un pezzo.</p>
  <p>Qui il Bianco gioca <b>Dxe8+!</b>, dando la Donna. Il Nero deve riprendere (<b>Txe8</b>) e il Bianco dà matto con la Torre: <b>Txe8#</b>. Il sacrificio ha attirato il difensore e liberato la casa.</p>
  <div class="callout">Ogni mossa della combinazione è forzata: scacco, cattura obbligatoria o minaccia di matto. Se il Nero ha una scelta, la combinazione va ricontrollata.</div>`},
 {kind:'Teoria',title:'Come si cerca',type:'theory',fen:'r6k/ppq3pp/8/4n3/1PB1n3/2P5/P4QPb/R4R1K w - - 0 22',arrows:[['f2','f8']],hl:['f8','h8'],
  html:`<p>Per trovare una combinazione si usa un metodo: <b>1)</b> guarda il Re avversario e conta le sue case di fuga; <b>2)</b> cerca i suoi difensori: pezzi che proteggono le case chiave; <b>3)</b> chiediti: se tolgo quel difensore, che cosa succede?; <b>4)</b> controlla scacchi e catture, in ordine.</p>
  <p>Qui il Re nero in h8 non ha case di fuga (i suoi pedoni g7 e h7 lo chiudono). L'unico difensore della prima traversa è la Torre in a8. Un sacrificio di Donna su f8 la attira via: <b>Df8+ Txf8 Txf8#</b>.</p>`},
 {kind:'Riconosci',title:'Dove si sacrifica?',type:'click',fen:'3r3k/p4p1p/1p3Pp1/2p5/7P/1P2Q1P1/P3RK2/7q w - - 5 46',answer:'e8',casaVuota:true,skill:'trovare il sacrificio',
  html:`<p>Muove il Bianco. Il Re nero è chiuso dai suoi pedoni. Tocca la casa in cui la Donna si sacrifica per costringere la Torre a lasciare l'ultima traversa.</p>`,
  ok:'Esatto: Dxe8+. La Torre d8 è l\'unica difesa della traversa; se prende, la Torre bianca dà matto in e8.',hint:'Cerca una casa sull\'ultima traversa che attacchi la Torre e dia scacco.',arrowsAfter:[['e3','e8']]},
 {kind:'Esercizio guidato',title:'Sacrificio di Donna',type:'play',fen:'3r3k/p4p1p/1p3Pp1/2p5/7P/1P2Q1P1/P3RK2/7q w - - 5 46',line:['e3e8','d8e8','e2e8'],matto:true,libera:true,skill:'sacrificio di Donna',
  html:`<p>Realizza la combinazione: sacrifica la Donna per aprire la colonna e dai matto. <b>Matto in due.</b></p>`,
  replies:{'d8e8':'1…Txe8 Il Nero deve prendere: è l\'unica mossa.'},
  hints:['La Donna va in e8 con scacco.','Dopo la presa, la Torre in e2 sale in e8.'],hintSq:'e3',
  ok:'Matto: Txe8#. Un sacrificio per attirare l\'unico difensore.'},
 {kind:'Esercizio guidato',title:'Sacrificio sulla traversa',type:'play',fen:'r6k/ppq3pp/8/4n3/1PB1n3/2P5/P4QPb/R4R1K w - - 0 22',line:['f2f8','a8f8','f1f8'],matto:true,libera:true,skill:'sacrificio di Donna',
  html:`<p>Il Re nero non ha vie di fuga. <b>Matto in due</b> con un sacrificio.</p>`,
  replies:{'a8f8':'1…Txf8 Il Nero prende la Donna.'},
  hints:['Cerca una casa sull\'ottava che attacchi la Torre e dia scacco.','Donna in f8 con scacco.'],hintSq:'f2',
  ok:'Matto: Txf8#.'},
 {kind:'Attenzione',title:'Ignora la minaccia',type:'play',fen:'2k2r2/pppn2b1/8/5q2/4RB2/3P4/PPP2PPP/4R1K1 w - - 5 24',line:['e4e8','f8e8','e1e8'],matto:true,libera:true,skill:'non farsi distrarre',
  html:`<p>Il Nero ha una Donna attiva e due pezzi che ti minacciano. Ma tu muovi: <b>quando hai un matto forzato, le minacce dell'avversario non contano</b>. Matto in due.</p>`,
  replies:{'f8e8':'1…Txe8 Il Nero deve prendere.'},
  hints:['Cerca uno scacco sull\'ultima traversa con sacrificio.','Torre in e8 con scacco: la Torre nera deve riprendere.'],hintSq:'e4',
  ok:'Matto: Te8#. Il matto vale più di tutto il materiale.'},
 {kind:'Partita storica',title:'Il matto di Lasker',type:'replay',start:LT0,
  meta:'Emanuel Lasker contro Sir George Thomas, Londra 1912. Il finale parte dalla posizione dopo 10…De7.',
  moves:['Qxh7+','Kxh7','Nxf6+','Kh6','Neg4+','Kg5','h4+','Kf4','g3+','Kf3','Be2+','Kg2','Rh2+','Kg1','Kd2#'],
  note:{1:'Sacrificio di Donna! Il Re nero deve prendere.',2:'Il Re è costretto a portarsi in h7.',3:'Il Cavallo prende l\'Alfiere con scacco: il Re deve uscire.',4:'Il Re va in h6.',5:'Altro scacco di Cavallo: il Re va in avanti.',6:'Il Re va in g5.',7:'Scacco di pedone: il Re è sempre più esposto.',8:'Il Re nero continua ad avanzare.',9:'Altro scacco di pedone.',10:'Il Re va in f3.',11:'Scacco dell\'Alfiere.',12:'Il Re va in g2.',13:'Scacco di Torre.',14:'Il Re va in g1.',15:'Scacco matto: il Re bianco in d2 toglie le ultime case di fuga. Un Re nero a piedi al centro della scacchiera!'},
  segni:{1:'!!',15:'#'},
  html:`<p>La partita più famosa sulle combinazioni: il Bianco dà la Donna e poi, con scacchi continui, porta il Re nero dall'ottava all'ultima traversa del Bianco, fino al matto. Ogni mossa è <b>forzata</b>.</p>`},
 {kind:'Giocala tu',title:'Gioca come Lasker',type:'play',fen:LT0,line:['h5h7','g8h7','e4f6','h7h6','e5g4','h6g5','h2h4','g5f4','g2g3','f4f3','d3e2','f3g2','h1h2','g2g1','e1d2'],matto:true,libera:true,skill:'combinazione con scacchi',
  html:`<p>Ripeti la combinazione dalla posizione dopo 10…De7. Sono otto mosse, tutte con scacco: segui il Re nero.</p>`,
  replies:{'g8h7':'11…Rxh7','h7h6':'12…Rh6','h6g5':'13…Rg5','g5f4':'14…Rf4','f4f3':'15…Rf3','f3g2':'16…Rg2','g2g1':'17…Rg1'},
  hints:['Donna in h7 con scacco.','Cavallo in f6 con scacco.','Cavallo in g4 con scacco.','Pedone in h4 con scacco.','Pedone in g3 con scacco.','Alfiere in e2 con scacco.','Torre in h2 con scacco.','Re in d2: matto.'],
  ok:'Scacco matto: hai ripetuto la combinazione di Lasker.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'combinazione con scacchi',q:'Che cosa caratterizza una combinazione?',opts:['Mosse forzate, di solito con un sacrificio','Mosse lente e prudenti','Uno scambio di pezzi alla pari'],answer:0,ok:'Esatto.',bad:'Una combinazione è una sequenza forzata, di solito con sacrificio.'},
   {type:'click',fen:'3r3k/p4p1p/1p3Pp1/2p5/7P/1P2Q1P1/P3RK2/7q w - - 5 46',answer:'e8',casaVuota:true,skill:'trovare il sacrificio',q:'Tocca la casa del sacrificio di Donna.',ok:'Giusto: e8.',bad:'Sull\'ultima traversa, con scacco.'},
   {type:'play',fen:'2r3k1/p3Rp1p/bp3Pp1/3p4/8/P1r5/2P3PP/4R1K1 w - - 2 27',line:['e7e8','c8e8','e1e8'],matto:true,libera:true,skill:'sacrificio di Torre',q:'Matto in due.',ok:'Te8+ Txe8 Txe8#.',bad:'Sacrifica una Torre in e8 e dai matto con l\'altra.'},
   {type:'mc',skill:'non farsi distrarre',q:'Hai un matto forzato in due ma l\'avversario ti minaccia un pezzo. Che cosa fai?',opts:['Difendo il pezzo','Gioco il matto','Chiedo patta'],answer:1,ok:'Esatto: il matto finisce la partita.',bad:'Il matto vale più di qualunque pezzo.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
