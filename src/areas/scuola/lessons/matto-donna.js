/* Unità «Matto con Donna e Re» (livello 1). */
const Q0='8/8/8/8/2k5/8/8/Q3K3 w - - 0 1';
export default {id:'matto-donna',livello:1,titolo:'Matto con Donna e Re',temi:['mateIn1','mateIn2'],
 copertina:{fen:'k7/1Q6/1K6/8/8/8/8/8 b - - 0 1',arrows:[['b7','a8']],hl:['a8']},
 passi:[
 {kind:'Teoria',title:'Il bersaglio: il Re sul bordo',type:'theory',fen:'k7/1Q6/1K6/8/8/8/8/8 b - - 0 1',arrows:[['b7','a8']],hl:['a8'],
  html:`<p>Con la Donna e il Re contro il solo Re si vince <b>sempre</b>, ma bisogna farlo bene. Il matto si dà soltanto quando il Re avversario è <b>sul bordo</b>: qui la Donna in b7 dà scacco, è protetta dal Re in b6 e non lascia case di fuga.</p>
  <p>Il piano ha tre tempi: <b>1)</b> spingere il Re nero verso il bordo con la Donna; <b>2)</b> avvicinare il proprio Re; <b>3)</b> dare matto, facendo attenzione allo stallo.</p>`},
 {kind:'Teoria',title:'Il salto del Cavallo',type:'theory',fen:'8/8/8/4Q3/2k5/8/8/4K3 b - - 0 1',arrows:[['e5','c3'],['e5','e1'],['e5','a5'],['e5','h5'],['e5','b2']],hl:['c4','e5'],
  html:`<p>La Donna rinchiude il Re più efficacemente quando sta <b>a distanza di una mossa di Cavallo</b> da lui. Qui la Donna in e5 controlla tutta la quinta traversa e la diagonale verso c3: il Re nero in c4 non può tornare indietro.</p>
  <p>Ogni volta, fai una mossa «da Re» per avvicinarti quando il Nero è bloccato e un passo «da Donna» per stringere la rete. Evita sempre di togliere tutte le mosse al Re senza dare scacco: sarebbe stallo.</p>
  <div class="callout">Metodo pratico: Donna a un salto di Cavallo, poi avvicina il Re, poi restringi ancora.</div>`},
 {kind:'Riconosci',title:'Dov\'è il matto?',type:'click',fen:'k7/8/1K6/8/8/8/8/3Q4 w - - 0 1',answer:'d8',casaVuota:true,skill:'trovare il matto',
  html:`<p>Il Re nero è in a8. Tocca la casa in cui la Donna in d1 dà <b>scacco matto</b>.</p>`,
  ok:'Esatto: Dd8#. Il Re bianco in b6 toglie a7 e b7, la Donna toglie b8 e dà scacco.',hint:'Cerca uno scacco sull\'ultima traversa: il Re nero non ha case libere.',arrowsAfter:[['d1','d8']]},
 {kind:'Esercizio guidato',title:'Rinchiudi e matta',type:'play',fen:'4k3/8/6K1/2Q5/8/8/8/8 w - - 0 1',line:['c5c7','e8f8','c7f7'],matto:true,libera:true,skill:'rinchiudere il Re',
  html:`<p>Il Re nero ha poche case. Con una mossa di Donna togli quasi tutto lo spazio, il Nero ha una sola risposta e poi dai matto. <b>Matto in due.</b></p>`,
  replies:{'e8f8':'1…Rf8 Unica mossa.'},
  hints:['La Donna deve controllare la settima traversa senza dare stallo.','Donna in c7: al Re nero resta solo f8.','Dopo Rf8 la Donna in f7 è protetta dal Re in g6.'],
  ok:'Matto: Df7#. Il Re bianco in g6 proteggeva la Donna.'},
 {kind:'Esercizio guidato',title:'La mossa che aspetta',type:'play',fen:'8/8/5Q2/7k/8/5K2/8/8 w - - 0 1',line:['f6g7','h5h4','g7g4'],matto:true,libera:true,skill:'rinchiudere il Re',
  html:`<p>Qui il Nero è chiuso sul bordo destro. Una mossa «silenziosa» della Donna toglie le case di fuga: dopo la risposta forzata arriva il matto. <b>Matto in due.</b></p>`,
  replies:{'h5h4':'1…Rh4 Unica mossa.'},
  hints:['La Donna deve restare a un salto di Cavallo dal Re.','Donna in g7: il Re nero può andare solo in h4.','Poi la Donna va in g4 con scacco: il Re bianco in f3 la protegge.'],
  ok:'Matto: Dg4#.'},
 {kind:'Attenzione',title:'Attento allo stallo',type:'play',fen:'8/8/8/8/8/2K5/7Q/k7 w - - 0 1',line:['h2b2'],matto:true,libera:true,skill:'evitare lo stallo',
  errori:{h2c2:'Stallo! Il Nero non è sotto scacco ma non ha mosse: patta. Prima di muovere, conta le case libere del Re avversario.'},
  html:`<p>Hai tutto per vincere ma c'è una trappola: una mossa di Donna sembra stringere ancora e invece toglie l'ultima mossa al Nero <b>senza dare scacco</b>. Trova il matto in una mossa.</p>`,
  hints:['Cerca lo scacco: il Re nero è in a1.','Donna in b2, protetta dal Re in c3.'],hintSq:'h2',
  ok:'Matto: Db2#. Dc2 sarebbe stato stallo.'},
 {kind:'Esempio commentato',title:'Dalla scacchiera libera al matto',type:'replay',start:Q0,
  meta:'Una sequenza semplice: il Re nero è in c4, il Bianco ha Donna in a1 e Re in e1.',
  moves:['Qe5','Kd3','Kd1','Kc4','Kc2','Kb4','Qd5','Ka4','Kc3','Ka3','Qb3#'],
  note:{1:'La Donna passa in e5: a un salto di Cavallo dal Re. Il Re nero non può più salire sulla quinta traversa né tornare indietro.',2:'Il Nero cerca spazio.',3:'Il Bianco porta il Re verso la lotta. Si avvicina un passo alla volta.',4:'Il Re nero torna in c4.',5:'Il Re bianco si avvicina ancora.',6:'Il Re nero va verso il bordo.',7:'Nuova mossa di Donna, di nuovo a un salto di Cavallo: il Nero è ancora più stretto.',8:'Il Re nero avanza sull\'orlo.',9:'Il Re bianco prende posizione per proteggere la Donna.',10:'Il Re nero va in a3, bordo della scacchiera.',11:'Scacco matto: la Donna in b3 è protetta dal Re in c3.'},
  segni:{11:'#'},
  html:`<p>Vedi il ritmo: ogni mossa di Donna è seguita da avvicinamenti del Re. Quando il Re nero è sul bordo e il tuo Re lo protegge, è matto.</p>`},
 {kind:'Giocala tu',title:'Gioca il matto',type:'play',fen:Q0,line:['a1e5','c4d3','e1d1','d3c4','d1c2','c4b4','e5d5','b4a4','c2c3','a4a3','d5b3'],matto:true,libera:true,skill:'rinchiudere il Re',
  html:`<p>Ripeti la sequenza dall'inizio. Il Nero risponderà da solo.</p>`,
  replies:{'c4d3':'1…Rd3','d3c4':'2…Rc4','c4b4':'3…Rb4','b4a4':'4…Ra4','a4a3':'5…Ra3'},
  hints:['Donna in e5, a un salto di Cavallo dal Re.','Avvicina il Re: d1.','Ancora il Re: c2.','Donna in d5.','Re in c3.','Donna in b3: matto.'],
  ok:'Scacco matto con Donna e Re.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'rinchiudere il Re',q:'Dove va messa la Donna per rinchiudere il Re avversario?',opts:['Accanto al Re nemico','A un salto di Cavallo dal Re','Il più lontano possibile'],answer:1,ok:'Esatto: così il Re non può avvicinarsi e la Donna è al sicuro.',bad:'A un salto di Cavallo dal Re: lo tiene ristretto senza essere catturata.'},
   {type:'click',fen:'k7/8/1K6/8/8/8/8/3Q4 w - - 0 1',answer:'d8',casaVuota:true,skill:'trovare il matto',q:'Tocca la casa dove la Donna dà scacco matto.',ok:'Giusto: d8.',bad:'Cerca la casa sull\'ultima traversa che dà scacco al Re in a8.'},
   {type:'play',fen:'8/8/8/8/8/2K5/7Q/k7 w - - 0 1',line:['h2b2'],matto:true,libera:true,skill:'evitare lo stallo',q:'Matto in una mossa, senza dare stallo.',ok:'Db2#.',bad:'Attenzione: Dc2 sarebbe stallo.'},
   {type:'mc',skill:'evitare lo stallo',q:'Il Re nero non è sotto scacco e non ha mosse legali. Cosa succede?',opts:['Il Bianco vince','La partita è patta','Il Nero salta il turno'],answer:1,ok:'Giusto: stallo, patta.',bad:'È stallo: la partita termina in parità.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
