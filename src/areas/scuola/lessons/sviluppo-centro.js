/* Unità «Sviluppo e centro» (livello 1). */
const INIZIO='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const ITA='r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';
export default {id:'sviluppo-centro',livello:1,titolo:'Sviluppo e centro',temi:['opening'],
 copertina:{fen:ITA,hl:['e4','d4','e5','d5']},
 passi:[
 {kind:'Teoria',title:'Le tre regole dell\'apertura',type:'theory',fen:ITA,hl:['e4','e5','d4','d5'],
  html:`<p>Nelle prime mosse si segue un piano semplice:</p>
  <ol><li><b>Occupa il centro</b> (e4, d4, e5, d5) con i pedoni: da lì i tuoi pezzi controllano più case.</li>
  <li><b>Sviluppa i pezzi leggeri</b>: prima i Cavalli e gli Alfieri, portandoli fuori dalla prima traversa.</li>
  <li><b>Metti il Re al sicuro</b> arroccando presto, e collega le Torri.</li></ol>
  <p>Qui il Bianco ha un pedone in e4, il Cavallo in f3 e l'Alfiere in c4: tre mosse, tre pezzi in gioco. Il Nero ha risposto con simmetria.</p>
  <div class="callout">Ogni mossa dovrebbe fare qualcosa di utile: sviluppare un pezzo, controllare il centro o preparare l'arrocco. Evita di muovere due volte lo stesso pezzo senza motivo.</div>`},
 {kind:'Teoria',title:'Perché non uscire presto con la Donna',type:'theory',fen:'r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq - 2 3',arrows:[['h5','e5'],['h5','f7']],hl:['h5'],
  html:`<p>La Donna è il pezzo più forte, ma proprio per questo si fa cacciare facilmente: ogni volta che il Nero la attacca con un pezzo da 3, il Bianco perde un tempo. Qui la Donna in h5 minaccia sì il pedone e5, ma il Nero risponde sviluppando un pezzo e guadagna mosse utili.</p>
  <div class="callout">Prima i pezzi leggeri, poi la Donna. Nelle partite tra principianti, la Donna in giro nelle prime mosse fa più danni a chi la muove.</div>`},
 {kind:'Riconosci',title:'Chi non è ancora in gioco?',type:'click',fen:ITA,answer:['c1','b1'],skill:'sviluppare i pezzi',
  html:`<p>Il Bianco ha già mosso il Cavallo di Re e l'Alfiere di Re. Tocca uno dei pezzi leggeri che deve ancora <b>svilupparsi</b>.</p>`,
  ok:'Giusto: l\'Alfiere in c1 e il Cavallo in b1 sono ancora a casa.',hint:'Guarda la prima traversa: due pezzi leggeri non sono ancora usciti.'},
 {kind:'Esercizio guidato',title:'Sviluppa e arrocca',type:'play',fen:'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',line:['f1c4','f8c5','e1g1'],libera:true,skill:'sviluppare i pezzi',
  html:`<p>Hai già pedone e4 e Cavallo f3. Ora sviluppa l'Alfiere di Re e <b>arrocca</b> per mettere il Re al sicuro.</p>`,
  replies:{'f8c5':'3…Ac5 Il Nero risponde allo stesso modo.'},
  hints:['L\'Alfiere di f1 va in una diagonale attiva: c4.','Dopo l\'Alfiere, il Re può arroccare corto.'],hintSq:'f1',
  ok:'Bene: Ac4 e O-O. Due mosse, due obiettivi raggiunti.'},
 {kind:'Esercizio guidato',title:'Il pedone al centro',type:'play',fen:'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5',line:['d2d4'],libera:true,skill:'occupare il centro',
  html:`<p>Con c3 il Bianco si è preparato a spingere il pedone di Donna. <b>Occupa il centro con d4.</b></p>`,
  hints:['Il pedone d2 avanza di due case.','Va in d4, attaccando e5.'],hintSq:'d2',
  ok:'Bene: d4. Il Bianco ha ora un centro con due pedoni e attacca il pedone e5.'},
 {kind:'Attenzione',title:'Attacco prematuro: il Fegato fritto',type:'play',orient:'b',fen:'r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4',line:['d7d5','e4d5','c6a5'],libera:true,skill:'rispondere a un attacco prematuro',
  html:`<p>1.e4 e5 2.Cf3 Cc6 3.Ac4 Cf6 4.Cg5. Il Bianco muove di nuovo lo stesso Cavallo, attaccando f7. Tu giochi col Nero: reagisci al centro con <b>4…d5</b>, poi dopo 5.exd5 <b>non riprendere con il Cavallo</b>: 5…Cxd5? 6.Cxf7! è la trappola del «Fegato fritto». Trova la mossa giusta.</p>`,
  replies:{'e4d5':'5.exd5'},
  hints:['Contrattacca al centro con un pedone.','Dopo exd5, riprendi con un altro pezzo o sposta il Cavallo in a5: attacca l\'Alfiere in c4.'],hintSq:'c6',
  ok:'Bene: 5…Ca5! Evita 5…Cxd5? 6.Cxf7. Ora il Bianco deve spostare l\'Alfiere e il Nero recupera il pedone.'},
 {kind:'Esempio commentato',title:'Il Giuoco Piano',type:'replay',
  meta:'Una delle aperture più antiche: sviluppo rapido, centro, arrocco.',
  moves:['e4','e5','Nf3','Nc6','Bc4','Bc5','c3','Nf6','d4','exd4','cxd4','Bb4+','Bd2','Bxd2+','Nbxd2','d5','exd5','Nxd5','Qb3','Nce7','O-O','O-O'],
  note:{1:'Pedone di Re: occupa il centro e libera la Donna e l\'Alfiere.',2:'Il Nero fa lo stesso.',3:'Primo pezzo in gioco, attacca e5.',4:'Il Nero difende e5 con un pezzo.',5:'L\'Alfiere punta f7.',6:'Il Nero fa lo stesso.',7:'Prepara il pedone d4 per prendere il centro.',8:'Il Nero sviluppa il Cavallo e attacca e4.',9:'Il Bianco prende il centro.',10:'Il Nero cattura.',11:'Il Bianco ricostruisce il centro.',12:'Scacco: il Nero guadagna un tempo.',13:'Il Bianco para sviluppando.',14:'Il Nero scambia gli Alfieri.',15:'Il Cavallo di Donna si sviluppa riprendendo.',16:'Il Nero contrattacca il centro.',17:'Il Bianco cattura.',18:'Il Nero riprende con il Cavallo.',19:'La Donna attacca d5 e b7.',20:'Il Cavallo difende d5.',21:'Il Bianco arrocca.',22:'Il Nero arrocca: tutto sviluppato, Re al sicuro.'},
  html:`<p>Osserva come ogni mossa ha uno scopo semplice: un pedone al centro, un pezzo fuori, un arrocco. Alla fine entrambe le parti hanno completato lo sviluppo.</p>`},
 {kind:'Giocala tu',title:'Sviluppa come nel Giuoco Piano',type:'play',fen:INIZIO,line:['e2e4','e7e5','g1f3','b8c6','f1c4','f8c5','c2c3','g8f6','d2d4','e5d4','c3d4','c5b4','c1d2'],libera:true,skill:'sviluppare i pezzi',
  html:`<p>Ripeti la strategia: pedone al centro, Cavalli, Alfiere, poi c3 e d4. Il Nero risponderà da solo.</p>`,
  replies:{'e7e5':'1…e5','b8c6':'2…Cc6','f8c5':'3…Ac5','g8f6':'4…Cf6','e5d4':'5…exd4','c5b4':'6…Ab4+ Scacco.'},
  hints:['Pedone di Re in e4.','Cavallo di Re in f3.','Alfiere in c4.','Pedone in c3.','Pedone in d4.','Riprendi con il pedone c.','Para lo scacco con l\'Alfiere di Donna.'],
  ok:'Ottimo: hai sviluppato i pezzi e preso il centro.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'sviluppare i pezzi',q:'Qual è la prima cosa da fare nelle prime mosse?',opts:['Muovere la Donna per attaccare','Occupare il centro e sviluppare i pezzi leggeri','Muovere tutti i pedoni laterali'],answer:1,ok:'Esatto.',bad:'Centro e pezzi leggeri: sono le due priorità.'},
   {type:'click',fen:ITA,answer:['c1','b1'],skill:'sviluppare i pezzi',q:'Tocca un pezzo bianco che non è ancora sviluppato.',ok:'Giusto.',bad:'Guarda la prima traversa.'},
   {type:'play',fen:'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',line:['f1c4'],libera:true,skill:'sviluppare i pezzi',q:'Sviluppa l\'Alfiere di Re su una diagonale attiva.',ok:'Bene: Ac4.',bad:'L\'Alfiere va in c4, puntando f7.'},
   {type:'mc',skill:'arroccare presto',q:'Perché si arrocca presto?',opts:['Per mettere il Re al sicuro e portare in gioco la Torre','Per attaccare subito','Perché il regolamento lo impone'],answer:0,ok:'Esatto.',bad:'Serve a proteggere il Re e a collegare le Torri.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
